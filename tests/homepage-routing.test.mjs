import test from "node:test";
import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import { createRequire } from "node:module";
import { bundle } from "./helpers.mjs";

globalThis.AsyncLocalStorage ??= AsyncLocalStorage;
const require = createRequire(import.meta.url);
const { unstable_doesMiddlewareMatch: matches } = require("next/experimental/testing/server");
const { config, proxy } = await bundle("proxy.ts", {
  "next/server": "export const NextResponse = { next: ({request}) => request };",
});
const { routes } = require("../vercel.json");

test("the regional page handles ordinary home visits with the correct server locale", () => {
  assert.deepEqual(routes, [{
    src: "^/$",
    has: [{ type: "query", key: "lang", value: "sw" }],
    transforms: [{ type: "request.headers", op: "set", target: { key: "x-bm-language" }, args: "sw" }],
    continue: true,
  }]);
  for (const url of ["/", "/?lang=en", "/?utm_campaign=local&lang=en"]) {
    assert.equal(matches({ config, url }), false);
  }
  const url = "/?lang=sw";
  assert.equal(matches({ config, url, headers: { "x-bm-language": "sw" } }), false);
  // Next.js alone still derives Swahili when the CDN transform isn't present.
  assert.equal(matches({ config, url }), true);
});

test("a supplied path or inconsistent language is always re-derived", () => {
  for (const [url, headers, expected] of [
    ["/", { "x-bm-path": "/admin" }, "en"],
    ["/?lang=en", { "x-bm-language": "sw" }, "en"],
    ["/?lang=sw", { "x-bm-language": "en" }, "sw"],
    ["/?lang=sw", { "x-bm-language": "sw", "x-bm-path": "/services/solar" }, "sw"],
    ["/?lang=de", { "x-bm-language": "sw" }, "en"],
  ]) {
    assert.equal(matches({ config, url, headers: { ...headers } }), true);
    const result = proxy({ headers, nextUrl: new URL(url, "https://example.invalid") });
    assert.equal(result.headers.get("x-bm-path"), "/");
    assert.equal(result.headers.get("x-bm-language"), expected);
  }
});

test("unchanged proxy coverage for other dynamic routes and asset exclusions", () => {
  for (const url of ["/services", "/services/cctv?lang=sw", "/contact", "/request-site-survey",
    "/projects", "/brands/advanced", "/admin", "/api/internal/website-enquiries"]) {
    assert.equal(matches({ config, url }), true, url);
  }
  for (const url of ["/_next/static/chunk.js", "/_next/image?url=x", "/assets/logo.svg", "/favicon.ico"]) {
    assert.equal(matches({ config, url }), false, url);
  }
});
