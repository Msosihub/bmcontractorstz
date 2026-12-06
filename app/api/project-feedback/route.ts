import { createHash, createHmac, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { cmsFetch } from "@/lib/content/bridge.mjs";
import { contentSource, websiteFeedbackOrigin } from "@/lib/content/source.mjs";

const cookieName = "bm-project-feedback";
const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex",
};
async function handle(req: Request, write: boolean) {
  if (contentSource() !== "payload" || !process.env.BM_CMS_FEEDBACK_KEY)
    return NextResponse.json(
      { error: "Unavailable" },
      { status: 404, headers },
    );
  const url = new URL(req.url);
  // Next production-mode localhost can normalize Request.url to localhost.
  // Use the independently pinned local origin, never a caller-controlled Host as authority.
  const origin = websiteFeedbackOrigin();
  if (req.headers.get("host") !== new URL(origin).host)
    return NextResponse.json({ error: "Forbidden" }, { status: 403, headers });
  if (
    write &&
    (req.headers.get("origin") !== origin ||
      req.headers.get("sec-fetch-site") === "cross-site")
  )
    return NextResponse.json({ error: "Forbidden" }, { status: 403, headers });
  let project = Number(url.searchParams.get("project")),
    choice: number | undefined,
    lang = "en";
  let native = false;
  if (write) {
    if (Number(req.headers.get("content-length") || 0) > 1024)
      return NextResponse.json(
        { error: "Too large" },
        { status: 413, headers },
      );
    const text = await req.text();
    if (text.length > 1024)
      return NextResponse.json(
        { error: "Too large" },
        { status: 413, headers },
      );
    try {
      native =
        req.headers
          .get("content-type")
          ?.startsWith("application/x-www-form-urlencoded") === true;
      const data = native
        ? Object.fromEntries(new URLSearchParams(text))
        : JSON.parse(text);
      project = Number(data.project);
      choice = Number(data.choice);
      lang = data.lang === "sw" ? "sw" : "en";
    } catch {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400, headers },
      );
    }
  }
  if (
    !Number.isSafeInteger(project) ||
    project < 1 ||
    (write && ![-1, 0, 1].includes(choice!))
  )
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400, headers },
    );
  const jar = await cookies();
  const existing = jar.get(cookieName)?.value;
  const token =
    existing && /^[a-f0-9]{64}$/.test(existing)
      ? existing
      : randomBytes(32).toString("hex");
  const visitor = createHash("sha256").update(token).digest("hex");
  const body = JSON.stringify({
    project,
    visitor,
    ...(write ? { choice } : {}),
  });
  const time = Date.now().toString();
  const signature = createHmac("sha256", process.env.BM_CMS_FEEDBACK_KEY)
    .update(time + "." + body)
    .digest("hex");
  let result: NextResponse;
  try {
    const upstream = await cmsFetch("/api/project-feedback", {
      method: "POST",
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
      headers: {
        "Content-Type": "application/json",
        "x-bm-feedback-time": time,
        "x-bm-feedback-signature": signature,
      },
      body,
    });
    if (!upstream.ok)
      result = NextResponse.json(
        {
          error: "Feedback unavailable",
          uncertain: write && upstream.status >= 500,
        },
        { status: upstream.status, headers },
      );
    else {
      const data = await upstream.json();
      if (
        !Number.isSafeInteger(data.likes) ||
        !Number.isSafeInteger(data.dislikes) ||
        ![-1, 0, 1].includes(data.selected)
      )
        throw Error("Invalid feedback response");
      if (native) {
        // Resolve only the published project; never accept a user-controlled return URL.
        const r = await cmsFetch("/api/public/projects?locale=" + lang);
        if (!r.ok) throw Error("Project response unavailable");
        const p = (await r.json()).projects?.find(
          (p: { id: number }) => p.id === project,
        );
        if (!p || !/^[a-z0-9-]+$/.test(p.slug))
          throw Error("Project unavailable");
        result = NextResponse.redirect(
          new URL(
            `/projects/${p.slug}?lang=${lang}&feedback=saved#project-feedback`,
            origin,
          ),
          303,
        );
      } else result = NextResponse.json(data, { headers });
    }
  } catch {
    // A lost response may have committed: never retry it automatically.
    result = NextResponse.json(
      {
        error: "Feedback unavailable; refresh to check your selection",
        uncertain: write,
      },
      { status: 503, headers },
    );
  }
  result.headers.set("Cache-Control", "private, no-store");
  result.cookies.set(cookieName, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: origin.startsWith("https:"),
    path: "/api/project-feedback",
    maxAge: 60 * 60 * 24 * 180,
  });
  return result;
}
export const GET = (req: Request) => handle(req, false);
export const POST = (req: Request) => handle(req, true);
