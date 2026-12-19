import { notFound } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { ReferenceCatalogue } from "@/components/catalogue/ReferenceCatalogue";
import { advancedEnquiry, advancedMetadata } from "@/components/advanced/content";
import { advancedCataloguePath, advancedCategories, advancedPath, advancedProducts } from "@/lib/catalogue/advanced";
import { getServiceRecord } from "@/lib/services";
import "@/components/premium/access-control/access.css";
import "@/app/brands/advanced/advanced.css";

type Props = { searchParams: Promise<{ lang?: string; category?: string }> };
export async function generateMetadata({ searchParams }: Props) {
  return advancedMetadata((await searchParams).lang === "sw" ? "sw" : "en", "catalogue");
}

export default async function Page({ searchParams }: Props) {
  const [query, service] = await Promise.all([searchParams, getServiceRecord("fire-alarm-systems")]);
  if (service && !service.isPublished) notFound();
  const lang = query.lang === "sw" ? "sw" : "en";
  const t = (en: string, sw: string) => lang === "sw" ? sw : en;
  return <>
    <Header lang={lang} />
    <main id="main" className="premium-main ac-main adv-main adv-catalogue">
      <header className="adv-catalogue-head adv-wrap">
        <Breadcrumbs id="catalogue-advanced" lang={lang} />
        <h1>{t("Advanced fire equipment", "Vifaa vya tahadhari ya moto vya Advanced")}</h1>
        <p>{t("Compare manufacturer references for panels, detection and notification. Ask BM Contractors to check compatibility, current pricing and availability before ordering.", "Linganisha rejea za paneli, vitambuzi na vifaa vya tahadhari. Omba BM Contractors ihakiki uoanifu, bei ya sasa na upatikanaji kabla ya kuagiza.")}</p>
        <div className="adv-actions">
          <a className="adv-button" href={advancedEnquiry(lang, "supply").quote}>{t("Enquire about equipment supply", "Uliza kuhusu ugavi wa vifaa")} ↗</a>
          <a className="adv-text-link" href={advancedPath + "?lang=" + lang}>{t("Explore Advanced systems", "Chunguza mifumo ya Advanced")} ↗</a>
        </div>
      </header>
      <noscript><style>{".adv-catalogue .rc-category-tabs,.adv-catalogue .rc-filters,.adv-catalogue .rc-check,.adv-catalogue [role=status]{display:none}"}</style></noscript>
      <section className="adv-wrap adv-section" aria-label={t("Advanced equipment references", "Rejea za vifaa vya Advanced")}>
        <ReferenceCatalogue
          products={advancedProducts}
          categories={advancedCategories}
          namespace={advancedCataloguePath}
          lang={lang}
          initialCategory={query.category}
          comparisonShortcut
          searchExample={{ en: "Try Axis EN, AxisGo, optical…", sw: "Mfano: Axis EN, AxisGo, optiki…" }}
          quoteLinks={Object.fromEntries(advancedProducts.map((p) => [p.slug, advancedEnquiry(lang, "supply", p.name).quote]))}
        />
      </section>
    </main>
    <Footer lang={lang} />
  </>;
}
