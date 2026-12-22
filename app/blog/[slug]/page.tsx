import { storagePath } from "@/lib/wd-purple";
import { navigationHref } from "@/lib/navigation/href";
import { ladderLinks } from "@/lib/catalogue/ladders";
import { maintenanceLinks } from "@/lib/maintenance";
import Image from "@/components/media/ReliableLocalImage";
import { notFound } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { climateLinks } from "@/lib/catalogue/air-conditioning/links";
import { getBlogArticle } from "@/lib/blog";
import { pageMetadata, languageUrl, SITE_URL } from "@/lib/seo";
import { solutionLinks } from "@/components/catalogue/links";
import type { Language } from "@/lib/i18n/config";
import "@/components/blog/blog.css";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};
export async function generateMetadata({ params, searchParams }: Props) {
  const article = getBlogArticle((await params).slug),
    lang: Language = (await searchParams).lang === "sw" ? "sw" : "en";
  if (!article) return { robots: { index: false, follow: false } };
  if (["cctv", "air-conditioners", "maintenance-support"].includes(article.service)) { const {getServiceRecord} = await import("@/lib/services"); const record = await getServiceRecord(article.service); if (record && !record.isPublished) return {robots:{index:false,follow:false}}; }
  const m = pageMetadata("/blog/" + article.slug, lang, [
    article.title[lang],
    article.summary[lang],
  ]);
  return {
    ...m,
    openGraph: { ...m.openGraph, type: "article", images: [article.image] },
    twitter: { ...m.twitter, images: [article.image] },
  };
}
export default async function Page({ params, searchParams }: Props) {
  const a = getBlogArticle((await params).slug);
  if (!a) notFound();
  if (["cctv", "air-conditioners", "maintenance-support"].includes(a.service)) { const {getServiceRecord} = await import("@/lib/services"); const record = await getServiceRecord(a.service); if (record && !record.isPublished) notFound(); }
  const lang: Language = (await searchParams).lang === "sw" ? "sw" : "en",
    sw = lang === "sw",
    url = languageUrl("/blog/" + a.slug, lang),
    links = a.service === "ladders" ? ladderLinks(lang, a.title[lang]) : a.service === "maintenance-support" ? maintenanceLinks(lang, a.title[lang]) : a.service === "air-conditioners" ? climateLinks(lang, a.title[lang]) : solutionLinks(lang, a.title[lang]);
  const structured = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: a.title[lang],
        description: a.summary[lang],
        inLanguage: sw ? "sw-TZ" : "en-TZ",
        mainEntityOfPage: url,
        url,
        image: SITE_URL + a.image,
        author: a.service === "maintenance-support" ? { "@id": SITE_URL + "/#business" } : {
          "@type": "Organization",
          name: "BM Engineering Contractors Limited",
          url: SITE_URL,
        },
        publisher: a.service === "maintenance-support" ? { "@id": SITE_URL + "/#business" } : {
          "@type": "Organization",
          name: "BM Engineering Contractors Limited",
          url: SITE_URL,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: sw ? "Mwanzo" : "Home",
            item: languageUrl("/", lang),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: sw ? "Makala" : "Journal",
            item: languageUrl("/blog", lang),
          },
          { "@type": "ListItem", position: 3, name: a.title[lang], item: url },
        ],
      },
    ],
  };
  return (
    <>
      <Header lang={lang} />
      <main id="main" tabIndex={a.service === "maintenance-support" ? -1 : undefined} className="premium-main bm-blog">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structured).replace(/</g, "\\u003c"),
          }}
        />
        <article>
          <header className="bm-blog-header">
            <a href={`/blog?lang=${lang}`}>
              ← {sw ? "Makala za BM" : "The BM journal"}
            </a>
            <p className="eyebrow">{a.category[lang]}</p>
            <h1>{a.title[lang]}</h1>
            <p className="lead">{a.summary[lang]}</p>
          </header>
          <div
            className={
              "bm-blog-hero" +
              (a.image.includes("zk-d180") ? " bm-guide-product" : "")
            }
          >
            <Image src={a.image} alt={a.alt[lang]} fill priority sizes="88vw" />
          </div>
          <div className="bm-blog-reading">
            {a.sections.map((s) => (
              <section key={s.title.en}>
                <h2>{s.title[lang]}</h2>
                <p>{s.text[lang]}</p>
              </section>
            ))}
            <aside className="bm-blog-cta">
              <h2>
                {sw ? "Tupange suluhisho lako." : "Let’s plan your solution."}
              </h2>
              <p>{a.cta[lang]}</p>
              <a className="button light" href={links.quote}>
                {sw ? "Omba ushauri na nukuu" : "Ask BM for advice & a quote"}{" "}
                ↗
              </a>
              <a href={links.survey}>
                {sw ? "Omba tathmini ya eneo" : "Request a site survey"} ↗
              </a>
            </aside>
            <p className="bm-blog-source">
              <a href={a.service === "maintenance-support" ? `/services/maintenance-support?lang=${lang}` : a.source} rel="noopener noreferrer" target={a.service === "maintenance-support" ? undefined : "_blank"}>
                {sw
                  ? a.service === "ladders" ? "Mwongozo wa matumizi ya ngazi" : a.service === "maintenance-support" ? "Wigo na tathmini ya matengenezo" : "Rejea ya vifaa kutoka kwa mtengenezaji"
                  : a.service === "ladders" ? "Ladder use guidance" : a.service === "maintenance-support" ? "Maintenance scope & assessment" : "Manufacturer equipment reference"}{" "}
                ↗
              </a>
            </p>
            <nav aria-label={sw ? "Endelea kusoma" : "Continue exploring"}>
              <a href={navigationHref(a.service === "ladders" ? "/equipment/ladders" : "/services/" + a.service, lang)}>
                {a.service === "ladders" ? (sw ? "Ngazi na vifaa vya kufikia juu" : "Ladders & access equipment") : (sw ? "Huduma na suluhisho" : "Explore the service")} ↗
              </a>
              {" · "}
              <a
                href={a.service === "cctv" ? navigationHref(storagePath,lang) : a.service === "ladders" ? `/catalogue/ladders?lang=${lang}` : a.service === "maintenance-support" ? `/services/maintenance-support?lang=${lang}#systems` : a.service === "air-conditioners" ? `/catalogue/air-conditioning?lang=${lang}` : a.service === "power-backup" ? `/services/power-backup?lang=${lang}#equipment` : a.service === "solar-panel-systems" ? `/services/solar-panel-systems?lang=${lang}#equipment` : a.service === "generators" ? `/services/generators?lang=${lang}#equipment` : `/catalogue/${a.service === "hikvision" ? "hikvision" : "zkteco"}?lang=${lang}`}
              >
                {a.service === "cctv" ? (sw ? "Diski za WD Purple" : "WD Purple hard drives") : a.service === "ladders" ? (sw ? "Katalogi ya ngazi" : "Ladder catalogue") : a.service === "maintenance-support" ? sw ? "Mifumo inayohudumiwa" : "Systems we maintain" : a.service === "air-conditioners"
                  ? sw ? "Vifaa vya viyoyozi" : "Air conditioning equipment"
                  : a.service === "power-backup"
                  ? sw ? "Vifaa vya UPS na backup" : "UPS & backup equipment"
                  : a.service === "solar-panel-systems"
                  ? sw ? "Vifaa vya sola na mifumo mseto" : "Solar & hybrid equipment"
                  : a.service === "generators"
                  ? sw ? "Vifaa vya jenereta na vidhibiti" : "Generator equipment & controls"
                  : a.service === "hikvision"
                  ? sw
                    ? "Katalogi ya Hikvision"
                    : "Hikvision catalogue"
                  : sw
                    ? "Katalogi ya ZKTeco"
                    : "ZKTeco catalogue"}{" "}
                ↗
              </a>
            </nav>
          </div>
        </article>
      </main>
      <Footer lang={lang} imageNotice={false} />
    </>
  );
}
