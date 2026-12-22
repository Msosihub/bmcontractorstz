import type { Language } from "@/lib/i18n/config";

// These service pages default to English and publish a query-free English canonical.
export function hasCleanEnglishPath(pathname: string) {
  return pathname === "/services/cctv" ||
    pathname === "/services/electric-fence" ||
    pathname === "/services/air-conditioners";
}

/** Retain filters and anchors; only local published destinations are allowed. */
export function navigationHref(href: string, lang: Language) {
  if (!href.startsWith("/") || href.startsWith("//")) throw Error("Invalid local navigation destination");
  const url = new URL(href, "https://www.bmcontractorstz.com");
  if (lang === "en" && hasCleanEnglishPath(url.pathname)) url.searchParams.delete("lang");
  else url.searchParams.set("lang", lang);
  return url.pathname + url.search + url.hash;
}
