import { languageUrl, SITE_URL } from "@/lib/seo";
import type { Language } from "@/lib/i18n/config";

export function ServiceJsonLd({ path, lang, name, description }: {
  path: string;
  lang: Language;
  name: string;
  description: string;
}) {
  const url = languageUrl(path, lang);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name,
    description,
    areaServed: { "@type": "Country", name: "Tanzania" },
    provider: { "@id": `${SITE_URL}/#business` },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
