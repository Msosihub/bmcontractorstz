import { centurionProducts } from "@/lib/catalogue/provider";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GateAutomationPage } from "@/components/premium/gate-automation/Page";
import { getServiceRecord } from "@/lib/services";
import { isLanguage, type Language } from "@/lib/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
const path = "/services/gate-motors";
const copy: Record<Language, [string, string]> = {
  en: ["CENTURION Gate Motor Installation, Equipment & Repairs", "Compare CENTURION sliding and swing gate motors. Request equipment prices, repairs or site assessment in Moshi, Arusha or elsewhere in Tanzania."],
  sw: ["Ufungaji na Matengenezo ya Mota za Geti za CENTURION", "Linganisha mota za mageti ya kuteleza na yenye bawaba. Omba bei ya kifaa, matengenezo au ukaguzi wa eneo Moshi, Arusha na sehemu nyingine Tanzania."],
};
type Props = { searchParams: Promise<{ lang?: string }> };
export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const p = await searchParams,
    lang = isLanguage(p.lang) ? p.lang : "en",
    r = await getServiceRecord("gate-motors");
  if (r && !r.isPublished) return { robots: { index: false, follow: false } };
  return pageMetadata(path, lang, copy[lang]);
}
export default async function Page({ searchParams }: Props) {
  const p = await searchParams,
    lang = isLanguage(p.lang) ? p.lang : "en",
    record = await getServiceRecord("gate-motors");
  if (record && !record.isPublished) notFound();
  const products = await centurionProducts();
  return <>
    <ServiceJsonLd path={path} lang={lang} name={copy[lang][0]} description={copy[lang][1]} />
    <GateAutomationPage lang={lang} record={record} products={products} />
  </>;
}
