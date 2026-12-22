import { NextRequest, NextResponse } from "next/server";
import { hasCleanEnglishPath } from "./lib/navigation/href";

/** Server-derived request context only; never trusts caller-supplied locale/path headers. */
export function proxy(request: NextRequest) {
  // Consolidate old English links, including indexed bookmarks. Never redirect form posts.
  const { pathname, searchParams } = request.nextUrl;
  if (
    (request.method === "GET" || request.method === "HEAD") &&
    hasCleanEnglishPath(pathname) &&
    searchParams.get("lang") === "en" &&
    searchParams.getAll("lang").length === 1
  ) {
    const canonical = request.nextUrl.clone();
    canonical.searchParams.delete("lang");
    return NextResponse.redirect(canonical, 308);
  }

  const headers = new Headers(request.headers);
  headers.set("x-bm-path", request.nextUrl.pathname);
  headers.set("x-bm-language", request.nextUrl.searchParams.get("lang") === "sw" ? "sw" : "en");
  return NextResponse.next({ request: { headers } });
}

// The layout already defaults to "/" and English. For a Kiswahili homepage
// Vercel sets the language from the query before routing. Re-derive context
// for any supplied path, conflicting language, or missing Kiswahili header
// (including local Next.js). Non-root requests keep their existing proxy.
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.[a-zA-Z0-9]+$).+)",
    { source: "/", has: [{ type: "header", key: "x-bm-path" }] },
    {
      source: "/",
      has: [{ type: "header", key: "x-bm-language" }],
      missing: [{ type: "query", key: "lang", value: "sw" }],
    },
    {
      source: "/",
      has: [{ type: "query", key: "lang", value: "sw" }],
      missing: [{ type: "header", key: "x-bm-language", value: "sw" }],
    },
  ],
};
