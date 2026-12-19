import { notFound } from "next/navigation";
import Image from "next/image";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { advancedEnquiry, advancedMetadata } from "@/components/advanced/content";
import { advancedCataloguePath, advancedCategories, advancedProducts } from "@/lib/catalogue/advanced";
import { getServiceRecord } from "@/lib/services";
import { languageUrl, SITE_URL } from "@/lib/seo";
import "@/app/brands/advanced/advanced.css";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> };
export async function generateMetadata({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const item = advancedProducts.find((product) => product.slug === slug);
  if (!item) return { robots: { index: false, follow: false } };
  const lang = query.lang === "sw" ? "sw" : "en";
  return advancedMetadata(lang, "catalogue", { slug, name: item.name, description: item.summary[lang], image: item.images[0]?.src });
}
export default async function Page({ params, searchParams }: Props) {
  const [{ slug }, query, service] = await Promise.all([params, searchParams, getServiceRecord("fire-alarm-systems")]);
  const item = advancedProducts.find((product) => product.slug === slug);
  if (!item || (service && !service.isPublished)) notFound();
  const lang = query.lang === "sw" ? "sw" : "en";
  const t = (en: string, sw: string) => lang === "sw" ? sw : en;
  const photo = item.images[0], path = advancedCataloguePath + "/" + slug;
  const equipment = advancedEnquiry(lang, "supply", item.name);
  const installation = advancedEnquiry(lang, "system", item.name);
  const schema = {
    "@context": "https://schema.org", "@type": "Product",
    name: "Advanced " + item.name, description: item.summary[lang],
    url: languageUrl(path, lang), brand: { "@type": "Brand", name: "Advanced" },
    ...(photo ? { image: [SITE_URL + photo.src] } : {}),
  };
  return <>
    <Header lang={lang} />
    <main id="main" className="adv-main adv-model">
      <div className="adv-wrap">
        <Breadcrumbs id="catalogue-advanced" lang={lang} leaf={{ title: item.name, href: path }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
        <div className="adv-model-grid">
          {photo && <div className="adv-product-art"><Image src={photo.src} width={640} height={640} unoptimized preload alt={`${item.name} — ${t("Advanced manufacturer photograph", "picha ya mtengenezaji Advanced")}`} /></div>}
          <article className="adv-model-copy">
            <p className="adv-kicker">{advancedCategories[item.category][lang]}</p>
            <h1>{item.name}</h1>
            <p>{item.summary[lang]}</p>
            <dl className="adv-model-specs">{item.specs.map(({label,value}) => (
              <div key={label.en}><dt>{label[lang]}</dt><dd>{value[lang]}</dd></div>
            ))}</dl>
            <details open><summary>{t("Check compatibility before ordering", "Hakiki uoanifu kabla ya kuagiza")}</summary><p>{item.compatibility[lang]}</p>
              <a className="adv-text-link" href={item.source}>{t("Manufacturer documentation", "Nyaraka za mtengenezaji")} ↗</a>
            </details>
            <div className="adv-actions">
              <a className="adv-button" href={equipment.quote}>{t("Request current price", "Omba bei ya sasa")} ↗</a>
              <a className="adv-text-link" href={installation.survey}>{t("Plan this equipment in a system", "Panga matumizi ya kifaa kwenye mfumo")} ↗</a>
              <a className="adv-text-link" href={equipment.whatsapp}>WhatsApp ↗</a>
            </div>
            <a className="adv-text-link" href={advancedCataloguePath + "?lang=" + lang}>{t("All Advanced equipment", "Vifaa vyote vya Advanced")} ↗</a>
          </article>
        </div>
      </div>
    </main>
    <Footer lang={lang} />
  </>;
}
