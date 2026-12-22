import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { bundle } from "./helpers.mjs";

const { destinations } = await bundle("lib/navigation/registry.ts");
const { default: Services } = await bundle("app/services/page.tsx", {
  "lucide-react": "const Icon = () => null; export {" + "AirVent ArrowDown ArrowUpRight BatteryCharging Building2 Camera Cable CircuitBoard ClipboardList DoorOpen Fence Flame House KeyRound Lightbulb MessageCircle PackageSearch PanelsTopLeft Phone Radio School ShieldCheck SolarPanel Truck Wrench Zap".split(" ").map(name => "Icon as " + name).join(",") + "};",
  "@/components/site/Header": "export function Header(){return null}",
  "@/components/site/Footer": "export function Footer(){return null}",
  "@/lib/navigation/server": "export async function navigationSnapshot(){return globalThis.__directorySnapshot}",
});
const directory = (lang, unpublished = [], degraded = false) => {
  globalThis.__directorySnapshot = { unpublished: new Set(unpublished), degraded };
  return Services({ searchParams: Promise.resolve({ lang }) }).then(renderToStaticMarkup);
};
const linked = (html) => [...html.matchAll(/data-service-destination="([^"]+)"/g)].map(m => m[1]);

test("all published canonical service routes appear once, with the flagship three first", async () => {
  const canonical = destinations.filter(d => d.status === "published" &&
    d.visibility === "public" && /^\/services\/[^/#?]+$/.test(d.href ?? ""));
  const unique = [...new Map(canonical.map(d => [d.href, d]).reverse()).values()];
  for (const lang of ["en", "sw"]) {
    const html = await directory(lang);
    const ids = linked(html);
    assert.deepEqual(ids.slice(0, 3), ["cctv", "electric-fence", "gate-motors"]);
    assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual(new Set(ids), new Set([...unique.map(d => d.id), "ladders", "equipment", "trade"]));
    for (const d of canonical) {
      const clean = lang === "en" && ["/services/cctv", "/services/electric-fence", "/services/air-conditioners"].includes(d.href);
      assert(html.includes(`href="${d.href}${clean ? "" : "?lang=" + lang}"`), d.id);
    }
    assert(!html.includes("/services/ladders"));
    assert.equal((html.match(/class="sdir-chapter"/g) ?? []).length, 8);
    const rows = [...html.matchAll(/data-service-destination="([^"]+)">([\s\S]*?)<\/a>/g)];
    assert.deepEqual(rows.map(([, id]) => id), ids);
    assert.equal((html.match(/class="sdir-service-photo"/g) ?? []).length, ids.length);
    for (const [, id, row] of rows) {
      assert.equal((row.match(/<img\b/g) ?? []).length, 1);
      assert.match(row, /loading="lazy"/);
      for (const width of [112, 224]) {
        const path = `/images/services-directory/${id}-${width}.webp`;
        assert(row.includes(path), id);
        await access(new URL(`../public${path}`, import.meta.url));
      }
    }
  }
});

test("withdrawn destinations and empty categories disappear, including related journeys", async () => {
  const html = await directory("sw", ["cctv", "air-conditioners", "fire-alarm-systems", "electrical-contracting"]);
  for (const path of ["cctv", "hikvision", "air-conditioners", "fire-alarm-systems", "electrical-contracting"])
    assert(!html.includes("/services/" + path + "?") && !html.includes("/services/" + path + "#"), path);
  assert(!html.includes('href="#climate"') && !html.includes('href="#fire-safety"'));
  assert(html.includes("/services/electric-fence?lang=sw"));
});

test("unavailable publication data preserves independent links and suppresses service-specific calls to action", async () => {
  const html = await directory("en", [], true);
  assert.deepEqual(linked(html), ["ladders", "equipment", "trade"]);
  assert(html.includes('role="status"'));
  assert(!html.includes('href="/services/'));
  for (const href of ["/products?lang=en", "/trade?lang=en", "/contact?lang=en", "/request-site-survey?lang=en", "/whatsapp?lang=en", "tel:+255760111880"])
    assert(html.includes(href), href);
});
