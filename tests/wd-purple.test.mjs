import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import { bundle } from "./helpers.mjs";

const {
  drives,
  selection,
  sizeLabel,
  retention,
  storageLinks,
  storagePath,
  storageGuide,
} = await bundle("lib/wd-purple.ts");

test("all ten capacity choices preserve drive family, buying scope and language", () => {
  assert.deepEqual(
    drives.map((d) => d.gb),
    [500, 1000, 2000, 4000, 6000, 8000, 10000, 12000, 20000, 22000],
  );
  for (const drive of drives) {
    assert.equal(selection({ gb: String(drive.gb) }).drive, drive);
    for (const lang of ["en", "sw"]) {
      const { supply, install, survey, whatsapp } = storageLinks(lang, drive);
      assert.notEqual(supply, install);
      const origin = "https://www.bmcontractorstz.com";
      for (const href of [supply, install, survey]) {
        const u = new URL(href, origin);
        assert.equal(u.origin, origin);
        assert.equal(
          u.pathname,
          href === survey ? "/request-site-survey" : "/contact",
        );
        assert.equal(u.searchParams.get("lang"), lang);
        const scope = u.searchParams.get(
          href === survey ? "service" : "subject",
        );
        assert(
          scope.includes(drive.family + " " + sizeLabel(drive.gb)) &&
            scope.length <= 100,
        );
        assert(u.searchParams.get("brief").includes("\n"));
      }
      assert.equal(new URL(whatsapp, origin).pathname, "/whatsapp");
    }
  }
});

test("continuous recording uses decimal capacities and explicit planning assumptions", () => {
  assert.equal(retention(2000, 4, 2, "en"), "23.1 days");
  assert.equal(retention(2000, 8, 2, "sw"), "Siku 11.6");
  assert.equal(retention(500, 64, 16, "en"), "1.1 hours");
  assert.equal(retention(500, 64, 16, "sw"), "Saa 1.1");
  assert.deepEqual(
    selection({ gb: "<x>", cameras: "0", mbps: "-1" }),
    selection({}),
  );
});

test("an explicitly withdrawn CCTV record hides both the storage page and journal guide", async () => {
  const mocks = {
    "next/navigation": "export function notFound(){throw Error('WITHDRAWN')}",
    "@/components/site/Header": "export function Header(){return null}",
    "@/components/site/Footer": "export function Footer(){return null}",
    "@/lib/services":
      "export async function getPublicService(){return null};export async function getServiceRecord(){return {isPublished:false}}",
    "next/image": "export default function Image(){return null}",
  };
  const props = {
    params: Promise.resolve({ slug: storageGuide }),
    searchParams: Promise.resolve({ lang: "sw" }),
  };
  for (const file of [
    "app/equipment/wd-purple/page.tsx",
    "app/blog/[slug]/page.tsx",
  ]) {
    const route = await bundle(file, mocks);
    assert.equal((await route.generateMetadata(props)).robots.index, false);
    await assert.rejects(() => route.default(props), /WITHDRAWN/);
  }
  const nav = await bundle("lib/navigation/resolve.ts");
  const destination = nav.destinationById.get("wd-purple");
  assert.equal(destination.href, storagePath);
  assert.equal(nav.isVisible(destination, new Set(["cctv"])), false);
});

test("each capacity has a distinct approved image and the three supplied images are intact", async () => {
  const { assets } = JSON.parse(
    await readFile("data/wd-purple-equipment-images.json", "utf8"),
  );
  // The supplied angled view is the primary 2 TB image. Label and SATA are extra views.
  assert.equal(assets.length, drives.length + 2);
  assert.equal(new Set(assets.map((a) => a.path)).size, assets.length);
  assert.equal(
    new Set(assets.map((a) => a.localSha256)).size,
    assets.length,
  );
  assert.deepEqual(
    assets
      .filter((a) => a.source.startsWith("Owner attachment"))
      .map((a) => a.path.split("/").at(-1))
      .sort(),
    ["2000.webp", "label.webp", "sata.webp"],
  );
  for (const d of drives) {
    const photo = assets.find(
      (a) => a.path === "/images/wd-purple/" + d.gb + ".webp",
    );
    assert.ok(photo?.model.includes(sizeLabel(d.gb)));
    assert.ok(photo.model.startsWith(d.family));
    assert.ok(photo.model.includes(d.model));
    if (d.gb === 20000) assert.match(photo.model, /PR20.*illustration/);
  }
  for (const asset of assets) {
    const hash = createHash("sha256")
      .update(await readFile("public" + asset.path))
      .digest("hex");
    if (asset.source.startsWith("Owner attachment"))
      assert.equal(hash, asset.originalSha256);
    assert.equal(asset.productionApproved, true);
    assert.ok(asset.permissionEvidence);
    assert.equal(hash, asset.localSha256);
  }
});
