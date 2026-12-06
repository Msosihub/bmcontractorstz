import { createHmac } from "node:crypto";
import { contentSource } from "./source.mjs";
/** @returns {Record<string, string>} */
export function cmsRequestHeaders(path, env = process.env) {
  if (
    contentSource(env) !== "payload" ||
    !/^\/api\/(?:public\/(?:projects\?locale=(?:en|sw)|credentials\?locale=(?:en|sw)|media\/\d+\/(?:desktop|mobile|card))|project-feedback)$/.test(
      path,
    )
  )
    throw Error("CMS bridge path rejected");
  if (env.BM_CONTENT_SOURCE === "payload-local") return {};
  const headers = {};
  if (env.BM_CONTENT_SOURCE === "payload-preview")
    headers["x-vercel-protection-bypass"] = env.BM_CMS_PROTECTION_TOKEN;
  if (path.startsWith("/api/public/")) {
    const time = String(Date.now());
    headers["x-bm-content-time"] = time;
    headers["x-bm-content-signature"] = createHmac(
      "sha256",
      env.BM_CMS_READ_KEY,
    )
      .update(time + ".GET." + path)
      .digest("hex");
  }
  return headers;
}
export async function cmsFetch(
  path,
  init = {},
  env = process.env,
  request = fetch,
) {
  const headers = cmsRequestHeaders(path, env);
  return request(env.BM_CMS_ORIGIN + path, {
    ...init,
    headers: { ...headers, ...init.headers },
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
}
