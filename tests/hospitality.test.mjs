import { createElement } from "react";
import test from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { readFile } from "node:fs/promises";
import { bundle } from "./helpers.mjs";
const { hospitalityLinks, hospitalityAreas } = await bundle(
    "lib/industries/hospitality.ts",
  ),
  nav = await bundle("lib/navigation/resolve.ts");
const page = await bundle("app/industries/hospitality/page.tsx", {
  "@/lib/navigation/server":
    'export async function navigationSnapshot(){if(globalThis.__hospitalityFault)throw Error("IDENTITY_REJECTED");return{unpublished:new Set(globalThis.__hospitalityWithdrawn||[])}}',
  "@/components/site/Header": "export function Header(){return null}",
  "@/components/site/Footer": "export function Footer(){return null}",
  "@/components/media/ReliableLocalImage":
    'import React from"react";export default function Image({src,alt,width,height}){return React.createElement("img",{src,alt,width,height})}',
});
const props = (lang) => ({ searchParams: Promise.resolve({ lang }) });
test("hospitality has one canonical destination while preserving Schools and security order", () => {
  const groups = nav.resolveNavigation(new Set()),
    items = groups
      .find((x) => x.id === "industries")
      .sections.flatMap((x) => x.items);
  assert.equal(items.filter((x) => x.id === "hospitality").length, 1);
  assert.equal(
    items.find((x) => x.id === "hospitality").href,
    "/industries/hospitality",
  );
  assert.equal(
    items.find((x) => x.id === "schools").href,
    "/industries/schools",
  );
  assert.deepEqual(
    groups[0].sections[0].items.slice(0, 3).map((x) => x.id),
    ["cctv", "electric-fence", "gate-motors"],
  );
});
test("existing intake carries bilingual hospitality and exact product context", () => {
  for (const lang of ["en", "sw"]) {
    const links = hospitalityLinks(
      lang,
      lang === "en" ? "Hotel room phones" : "Simu za vyumba",
      "Grandstream GHP610",
    );
    for (const kind of ["quote", "survey"]) {
      const u = new URL(links[kind], "https://www.bmcontractorstz.com");
      assert.equal(u.searchParams.get("lang"), lang);
      assert.equal(u.searchParams.get("product"), "Grandstream GHP610");
      assert(u.searchParams.get(kind === "quote" ? "subject" : "service"));
      const b = u.searchParams.get("brief");
      assert(
        b.includes(
          lang === "en"
            ? "Approximate number of guest rooms"
            : "Idadi ya vyumba",
        ),
      );
      assert(
        b.includes(lang === "en" ? "Preferred contact method" : "mawasiliano"),
      );
      assert(b.length < 3000);
    }
    assert.equal(
      new URL(links.whatsapp, "https://www.bmcontractorstz.com").pathname,
      "/whatsapp",
    );
    assert.equal(links.call, "tel:+255760111880");
  }
});
test("unique bilingual metadata preserves canonical languages and photographic social images", async () => {
  for (const lang of ["en", "sw"]) {
    const m = await page.generateMetadata(props(lang));
    assert.equal(
      m.alternates.canonical,
      "https://www.bmcontractorstz.com/industries/hospitality" +
        (lang === "sw" ? "?lang=sw" : ""),
    );
    assert(m.alternates.languages.en && m.alternates.languages.sw);
    assert(m.title.absolute.includes("BM Contractors"));
    assert.equal(m.openGraph.images[0].url, "/images/hospitality/hero-detail-v2.webp");
    assert.equal(m.twitter.images[0], m.openGraph.images[0].url);
  }
});
test("server content covers eight areas, privacy and technical boundaries in both languages", async () => {
  assert.equal(hospitalityAreas.length, 8);
  for (const lang of ["en", "sw"]) {
    const h = renderToStaticMarkup(await page.default(props(lang)));
    for (const id of [
      "property",
      "connected",
      "comfort",
      "protection",
      "facilities",
      "equipment",
      "properties",
      "care",
      "hospitality-quotation",
    ])
      assert(h.includes('id="' + id + '"'));
    assert.equal((h.match(/id="ht-area-/g) || []).length, 8);
    assert(h.includes("PMS") && h.includes("VRF") && h.includes("UPS"));
    assert(h.includes(lang === "en" ? "private bathrooms" : "bafu binafsi"));
    assert(
      h.includes(
        lang === "en"
          ? "not a certified emergency"
          : "si mfumo uliothibitishwa",
      ),
    );
    assert(!h.includes("AggregateRating"));
    assert(h.includes("https://www.bmcontractorstz.com/#business"));
    assert.equal((h.match(/"@type":"Service"/g) || []).length, 1);
    assert(!h.includes("localhost"));
  }
});
test("withdrawn service/catalogue links are hidden while identity faults propagate", async () => {
  globalThis.__hospitalityWithdrawn = [
    "networking",
    "telephone-systems",
    "air-conditioners",
    "cctv",
    "fire-alarm-systems",
  ];
  try {
    const h = renderToStaticMarkup(await page.default(props("en")));
    for (const path of [
      "/catalogue/networking",
      "/catalogue/telephony",
      "/catalogue/air-conditioning",
      "/services/cctv?",
      "/catalogue/fire-safety",
    ])
      assert(!h.includes('href="' + path));
    assert(h.includes("/request-site-survey?"));
    globalThis.__hospitalityFault = true;
    await assert.rejects(page.default(props("en")), /IDENTITY_REJECTED/);
  } finally {
    delete globalThis.__hospitalityWithdrawn;
    delete globalThis.__hospitalityFault;
  }
});
test("native scene variants exist and unreviewed optimisation policy is unchanged", async () => {
  const { responsiveLocalScene } = await import(
    "../lib/local-image-policy.mjs"
  );
  for (const name of ["hero", "hero-mobile", "property"]) {
    const s = responsiveLocalScene("/images/hospitality/" + name + ".webp");
    assert(s);
    for (const src of s.srcSet.split(", ").map((x) => x.split(" ")[0]))
      assert((await readFile("public" + src)).length > 3000);
  }
  assert.equal(responsiveLocalScene("/unreviewed-scene.webp"), null);
});
test("hospitality/Schools sitemap entries coexist in Production and Preview remains empty", async () => {
  globalThis.__hospitalityPreview = true;
  const sitemap = await bundle("app/sitemap.ts", {
    "@/lib/preview-safety.mjs":
      "export function isPreview(){return globalThis.__hospitalityPreview}",
    "@/lib/catalogue/provider":
      "export async function centurionProducts(){return []}",
    "@/lib/prisma":
      'export const prisma={product:{findMany:async q=>{if(q.where.isPublished!==true)throw Error("BAD_FILTER");return[]}},cctvPackage:{findMany:async q=>{if(q.where.isPublished!==true)throw Error("BAD_FILTER");return[]}},supportArticle:{findMany:async()=>[]},service:{findMany:async()=>[{slug:"air-conditioners",isPublished:false}]}}',
  });
  assert.deepEqual(await sitemap.default(), []);
  globalThis.__hospitalityPreview = false;
  const rows = await sitemap.default();
  assert.equal(
    rows.filter((x) => x.url.includes("/industries/hospitality")).length,
    2,
  );
  assert.equal(
    rows.filter((x) => x.url.includes("/industries/schools")).length,
    2,
  );
  assert(!rows.some((x) => /localhost|\/admin/.test(x.url)));
  assert(!rows.some((x) => x.url.includes("/services/air-conditioners")));
  delete globalThis.__hospitalityPreview;
});

test("active mega-menu group recognizes industry routes without changing existing route groups", async () => {
  const { NavigationHeader } = await bundle(
    "components/navigation/NavigationHeader.tsx",
    {
      "next/navigation":
        'export function usePathname(){return globalThis.__hospitalityPath}export function useSearchParams(){return new URLSearchParams("lang=en")}',
      "next/image":
        'import React from"react";export default function Image({src,alt,width,height}){return React.createElement("img",{src,alt,width,height})}',
    },
  );
  for (const [path, expected] of [
    ["/industries/hospitality", "industries"],
    ["/industries/schools", "industries"],
    ["/services/cctv", "services"],
    ["/catalogue/telephony", "equipment"],
    ["/about", "company"],
  ]) {
    globalThis.__hospitalityPath = path;
    const html = renderToStaticMarkup(
      createElement(NavigationHeader, {
        lang: "en",
        groups: nav.resolveNavigation(new Set()),
        quotation: {
          href: "/contact",
          title: { en: "Request a quotation", sw: "Omba makadirio" },
        },
      }),
    );
    assert(html.includes('data-group="' + expected + '" data-active="true"'));
  }
  delete globalThis.__hospitalityPath;
});
