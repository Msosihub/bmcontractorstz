import { lstat, readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

// Required independently of the packager's inclusion rules: omissions must fail closed.
export const REQUIRED_RUNTIME_FILES = Object.freeze([
  "data/wd-purple-equipment-images.json",
  "public/images/wd-purple/500.webp",
  "public/images/wd-purple/1000.webp",
  "public/images/wd-purple/2000.webp",
  "public/images/wd-purple/4000.webp",
  "public/images/wd-purple/6000.webp",
  "public/images/wd-purple/8000.webp",
  "public/images/wd-purple/10000.webp",
  "public/images/wd-purple/12000.webp",
  "public/images/wd-purple/20000.webp",
  "public/images/wd-purple/22000.webp",
  "public/images/wd-purple/label.webp",
  "public/images/wd-purple/sata.webp",
  "lib/wd-purple.ts",
  "app/equipment/wd-purple/page.tsx",
  "app/equipment/wd-purple/DrivePlanner.tsx",
  "app/equipment/wd-purple/storage.css",
  "data/ladder-equipment-images.json",
  "lib/catalogue/ladders/index.ts",
  "lib/catalogue/ladders/products.json",
  "lib/catalogue/ladders/families.json",
  "lib/catalogue/ladders/media.json",
  "lib/catalogue/ladders/renders.json",
  "app/equipment/ladders/HeroImage.tsx",
  "app/equipment/ladders/ReachGuide.tsx",
  "components/ladders/HouseholdFeature.tsx",
  "components/ladders/household.css",
  "components/ladders/LadderUI.tsx",
  "app/catalogue/ladders/page.tsx",
  "app/catalogue/ladders/[slug]/page.tsx",

  "instrumentation.ts",
  "lib/content/source.mjs",
  "lib/content/bridge.mjs",
  "lib/content/reader.ts",
  "lib/content/transport.mjs",
  "lib/content/sitemap.mjs",
  "app/api/content-media/[id]/[variant]/route.ts",
  "app/admin/(protected)/projects/actions.ts",
  "next.config.ts",
  "proxy.ts",
  "package.json",
  "package-lock.json",
  "tsconfig.json",
  "postcss.config.mjs",
  "prisma.config.ts",
  "prisma/schema.prisma",
  "scripts/preview-build-preflight.mjs",
  "scripts/validate-runtime-archive.mjs",
  "lib/runtime-archive.mjs",
  "lib/equipment-media-policy.mjs",
  "data/electric-fence-product-images.json",
  "data/fire-safety-equipment-images.json",
  "data/advanced-equipment-images.json",
  "data/telephony-equipment-images.json",
  "data/air-conditioning-equipment-images.json",
  "lib/prisma.ts",
  "lib/preview-safety.mjs",
  "lib/preview-safety.d.mts",
  "lib/production-database.mjs",
  "lib/production-database.d.mts",
  "lib/preview-database.mjs",
  "lib/preview-database.d.mts",
  "lib/preview-pg-options.mjs",
  "lib/database-diagnostics.mjs",
  "lib/africasTalking.ts",
  "lib/auth/admin-auth.ts",
  "lib/auth/admin-policy.ts",
  "lib/enquiries/store.ts",
  "lib/enquiries/validation.ts",
  "lib/enquiries/retention.ts",
  "lib/enquiries/receipt.ts",
  "lib/enquiries/journey.ts",
  "lib/enquiries/funnel.ts",
  "lib/enquiries/crm-contract.ts",
  "lib/enquiries/crm-client.ts",
  "lib/enquiries/crm-worker.ts",
  "lib/enquiries/dispatch.ts",
  "lib/navigation/publication.ts",
  "lib/enquiries/reference.ts",
  "lib/enquiries/office-alert.ts",
  "app/api/internal/website-enquiries/route.ts",
  "app/admin/(protected)/enquiries/actions.ts",
  "vercel.json",
  "app/admin/login/actions.ts",
  "app/admin/(protected)/layout.tsx",
  "app/admin/(protected)/logout/actions.ts",
  "app/contact/actions.ts",
  "app/request-site-survey/actions.ts",
  "app/layout.tsx",
  "app/robots.ts",
  "app/sitemap.ts",
  "lib/seo.ts",
  "app/api/project-feedback/route.ts",
  "components/site/PreviewNotice.tsx",
  "app/preview-notifications-disabled/page.tsx",
]);
function reject(detail) {
  const error = new Error("Runtime archive rejected: " + detail);
  error.code = "ERR_RUNTIME_ARCHIVE";
  throw error;
}
export async function validateRuntimeArchive(
  root,
  { manifest, clean = false } = {},
) {
  root = path.resolve(root);
  for (const file of REQUIRED_RUNTIME_FILES) {
    const info = await lstat(path.join(root, file)).catch(() => null);
    if (!info?.isFile() || info.isSymbolicLink())
      reject("missing or non-regular required file " + file);
    if (info.size === 0) reject("empty required file " + file);
  }
  if (clean || manifest) {
    const actual = [];
    async function walk(dir = "") {
      for (const item of await readdir(path.join(root, dir), {
        withFileTypes: true,
      })) {
        const file = dir ? dir + "/" + item.name : item.name;
        if (
          item.name.startsWith(".env") ||
          [".git", ".vercel", "node_modules", ".next", ".test-cache"].includes(
            item.name,
          )
        )
          reject("forbidden upload path " + file);
        if (item.isSymbolicLink()) reject("symbolic link " + file);
        if (item.isDirectory()) await walk(file);
        else if (item.isFile()) actual.push(file);
        else reject("non-regular upload path " + file);
      }
    }
    await walk();
    if (manifest) {
      const expected = manifest.includedFiles;
      if (!Array.isArray(expected) || expected.length !== actual.length)
        reject("manifest file inventory mismatch");
      const paths = new Set(expected.map((row) => row.path));
      if (
        paths.size !== actual.length ||
        actual.some((file) => !paths.has(file))
      )
        reject("unreviewed or missing manifest path");
      for (const row of expected) {
        const hash = createHash("sha256")
          .update(await readFile(path.join(root, row.path)))
          .digest("hex");
        if (hash !== row.sha256) reject("source hash mismatch " + row.path);
      }
    }
  }
  return {
    requiredFiles: REQUIRED_RUNTIME_FILES.length,
    hashCheckedFiles: manifest?.includedFiles.length || 0,
    clean,
  };
}
