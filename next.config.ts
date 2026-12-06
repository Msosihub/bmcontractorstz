import { assertPreviewEnvironment, isPreview } from "./lib/preview-safety.mjs";
assertPreviewEnvironment();
import type { NextConfig } from "next";
import { businessWhatsApp } from "./data/site";

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  distDir:
    process.env.BM_CONTENT_SOURCE === "payload-rehearsal"
      ? ".next-cms-preview"
      : ".next",
  env: { NEXT_PUBLIC_BM_PREVIEW: isPreview() ? "1" : "0" },
  async headers() {
    return isPreview()
      ? [
          {
            source: "/:path*",
            headers: [
              { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
            ],
          },
        ]
      : [];
  },
  async redirects() {
    return [
      {
        source: "/whatsapp",
        destination: isPreview()
          ? "/preview-notifications-disabled"
          : businessWhatsApp.url,
        permanent: false,
      },
      {
        source: "/huduma",
        destination: "/services?lang=sw",
        permanent: true,
      },
      {
        source: "/products/cat6-outdoor-cable",
        destination: "/catalogue/networking/families/cat6-cabling",
        permanent: true,
      },
      {
        source: "/products/electric-fence-energizer",
        destination: "/services/electric-fence#equipment",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
