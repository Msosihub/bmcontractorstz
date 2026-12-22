import "server-only";
import { cache } from "react";
import { cmsRequestHeaders } from "./bridge.mjs";
import { readPublicContent } from "./transport.mjs";
import { contentSource } from "./source.mjs";
export type ContentImage = {
  id: number;
  alt: string;
  url: string;
  mobileURL: string;
  cardURL: string;
};
export type ProjectContent = {
  id: number;
  title: string;
  slug: string;
  summary: string;
  category: string;
  industry: string;
  location: { city: string; region: string; country: string };
  completionPeriod: string;
  projectStatus: string;
  featured: boolean;
  isDemo: boolean;
  detailedCaseStudy: boolean;
  customerName: string;
  requirements: string;
  scope: string;
  solution: string;
  equipment: string;
  commissioning: string;
  outcomes: string;
  handover: string;
  relatedServices: string[];
  relatedProductPaths: { path: string }[];
  videoId?: string;
  cover: ContentImage;
  mobileCover: ContentImage | null;
  gallery: (ContentImage & { caption: string })[];
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
};
export type CredentialContent = {
  title: string;
  slug: string;
  issuer: string;
  category: string;
  reference: string;
  issuedAt?: string;
  expiresAt?: string;
  summary: string;
  publicNotes: string;
  isDemo: boolean;
};
// Metadata and page rendering share one signed result for this request only.
// Never persist CMS responses across requests or across publication changes.
export const contentRead = cache(async function contentRead(
  kind: "projects" | "credentials",
  lang: "en" | "sw",
) {
  if (contentSource() !== "payload") return { available: true, records: [] };
  return readPublicContent(
    process.env.BM_CMS_ORIGIN,
    kind,
    lang,
    fetch,
    cmsRequestHeaders("/api/public/" + kind + "?locale=" + lang),
  );
});
export async function projects(lang: "en" | "sw") {
  const r = await contentRead("projects", lang);
  return { ...r, records: r.records as ProjectContent[] };
}
export async function credentials(lang: "en" | "sw") {
  const r = await contentRead("credentials", lang);
  return { ...r, records: r.records as CredentialContent[] };
}
export const imagePath = (
  image: ContentImage,
  variant: "desktop" | "mobile" | "card" = "desktop",
) => "/api/content-media/" + image.id + "/" + variant;
