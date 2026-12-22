import {contentSource} from "@/lib/content/source.mjs";
import {projects} from "@/lib/content/reader";
import {contentSitemap} from "@/lib/content/sitemap.mjs";
import { isPreview } from "@/lib/preview-safety.mjs";
import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { getServiceBySlug } from "@/data/services";
import premiumServices from "@/data/premium-services.json";
import secondaryServices from "@/data/secondary-services.json";
import { supportArticles } from "@/data/support";
import { SITE_URL, publicPages, languageUrl } from "@/lib/seo";
import { storagePath } from "@/lib/wd-purple";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (isPreview()) return [];
  const [products, packages, articles, services] = await Promise.all([
    prisma.product.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true },
    }),
    prisma.cctvPackage.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true },
    }),
    prisma.supportArticle.findMany({
      select: {
        slug: true,
        isPublished: true,
        updatedAt: true,
        titleSw: true,
        summarySw: true,
        contentSw: true,
      },
    }),
    prisma.service.findMany({
      select: {
        slug: true, isPublished: true, updatedAt: true,
        titleSw: true, descriptionSw: true, contentEn: true, contentSw: true,
      },
    }),
  ]);
  const entries: MetadataRoute.Sitemap = [];
  const add = (path: string, translated: boolean, updatedAt?: Date) => {
    const languages = {
      en: languageUrl(path, "en"),
      sw: languageUrl(path, "sw"),
      "x-default": languageUrl(path, "en"),
    };
    entries.push({
      url: languageUrl(path, "en"),
      ...(updatedAt ? { lastModified: updatedAt } : {}),
      ...(translated ? { alternates: { languages } } : {}),
    });
    if (translated)
      entries.push({
        url: languageUrl(path, "sw"),
        ...(updatedAt ? { lastModified: updatedAt } : {}),
        alternates: { languages },
      });
  };
  for (const path of Object.keys(publicPages)) {
    if (path.startsWith("/services/")) {
      const slug = path.split("/").pop()!;
      const record = services.find((service) => service.slug === slug);
      if (record && !record.isPublished) continue;
      const premium = premiumServices.find((service) => service.slug === slug);
      const service =
        record ||
        secondaryServices.find((service) => service.slug === slug) ||
        getServiceBySlug(slug);
      const translated = premium
        ? !record?.contentEn || Boolean(record.contentSw)
        : Boolean(
            service?.titleSw && service?.descriptionSw && service?.contentSw,
          );
      add(path, translated, record?.updatedAt);
    } else add(path, true);
  }
  // Only the active catalogue authority contributes published entries. Preview exits above.
  const { ladderProducts } = await import("@/lib/catalogue/ladders");
  add("/catalogue/ladders", true);
  for (const product of ladderProducts) add("/catalogue/ladders/" + product.slug, true);
  const { centurionProducts } = await import("@/lib/catalogue/provider");
  add("/catalogue/centurion", true);
  for (const product of await centurionProducts())
    add("/catalogue/centurion/" + product.slug, true);
  const { zktecoProducts } = await import("@/lib/catalogue/zkteco");
  add("/catalogue/zkteco", true);
  for (const product of zktecoProducts)
    add("/catalogue/zkteco/" + product.slug, true);
  const cctv = services.find((service) => service.slug === "cctv");
  if (!cctv || cctv.isPublished) add(storagePath, true);
  const telephonyService = services.find((service) => service.slug === "telephone-systems");
  if (!telephonyService || telephonyService.isPublished) {
    const { telephonyProducts } = await import("@/lib/catalogue/telephony");
    add("/catalogue/telephony", true);
    for (const product of telephonyProducts) add("/catalogue/telephony/" + product.slug, true);
  }
  const networkingService = services.find((service) => service.slug === "networking");
  if (!networkingService || networkingService.isPublished) {
    const { networkingProducts, networkingFamilies, networkingFamilyPath } = await import("@/lib/catalogue/networking");
    add("/catalogue/networking", true);
    for (const family of networkingFamilies) add(networkingFamilyPath(family.slug), true);
    for (const product of networkingProducts) add("/catalogue/networking/" + product.slug, true);
  }
  const climateService = services.find(service => service.slug === "air-conditioners");
  if (!climateService || climateService.isPublished) {
    const { climateProducts } = await import("@/lib/catalogue/air-conditioning");
    add("/catalogue/air-conditioning", true);
    for (const product of climateProducts) add("/catalogue/air-conditioning/" + product.slug, true);
  }
  const fireService = services.find(service => service.slug === "fire-alarm-systems");
  if (!fireService || fireService.isPublished) {
    const { fireProducts } = await import("@/lib/catalogue/fire-safety");
    const { advancedPath, advancedCataloguePath, advancedProducts } = await import("@/lib/catalogue/advanced");
    add(advancedPath, true);
    add(advancedCataloguePath, true);
    for (const product of advancedProducts) add(advancedCataloguePath + "/" + product.slug, true);
    add("/catalogue/fire-safety", true);
    for (const product of fireProducts) add("/catalogue/fire-safety/" + product.slug, true);
  }
  const { hikvisionProducts } = await import("@/lib/catalogue/hikvision");
  add("/services/hikvision", true);
  add("/catalogue/hikvision", true);
  for (const product of hikvisionProducts)
    add("/catalogue/hikvision/" + product.slug, true);
  const access = services.find((service) => service.slug === "access-control");
  if (!access || access.isPublished) {
    add("/services/access-control/time-attendance", true, access?.updatedAt);
    add("/services/access-control/smart-locks", true, access?.updatedAt);
  }
  products.forEach((p) => add("/products/" + p.slug, false, p.updatedAt));
  packages.forEach((p) => add("/cctv-packages/" + p.slug, false, p.updatedAt));
  const { blogArticles } = await import("@/lib/blog");
  add("/blog", true);
  for (const article of blogArticles) {
    const linkedService = services.find(service => service.slug === article.service);
    if (["cctv", "fire-alarm-systems", "air-conditioners", "maintenance-support"].includes(article.service) && linkedService && !linkedService.isPublished) continue;
    add("/blog/" + article.slug, true);
  }
  const articleSlugs = new Set(articles.map((a) => a.slug));
  articles
    .filter((a) => a.isPublished)
    .forEach((a) =>
      add(
        "/support/" + a.slug,
        Boolean(a.titleSw && a.summarySw && a.contentSw),
        a.updatedAt,
      ),
    );
  supportArticles
    .filter((a) => !articleSlugs.has(a.slug))
    .forEach((a) =>
      add(
        "/support/" + a.slug,
        Boolean(a.titleSw && a.summarySw && a.contentSw),
      ),
    );
  if(contentSource()==="payload")entries.push(...contentSitemap((await projects("en")).records,SITE_URL));
  return entries;
}
