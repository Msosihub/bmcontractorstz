import { notFound } from "next/navigation";
import Image from "next/image";
import Scene from "@/components/media/ReliableLocalImage";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Signal } from "@/components/advanced/Signal";
import { ProjectWorkbench } from "@/components/advanced/ProjectWorkbench";
import { advancedEnquiry, advancedMetadata, applications, resources, technologies } from "@/components/advanced/content";
import { advancedCataloguePath, advancedPath, advancedProducts, manufacturer } from "@/lib/catalogue/advanced";
import media from "@/lib/catalogue/advanced/media.json";
import { getServiceRecord } from "@/lib/services";
import { languageUrl, SITE_URL } from "@/lib/seo";
import "./advanced.css";
import "./showcase.css";

type Props = { searchParams: Promise<{ lang?: string }> };
export async function generateMetadata({ searchParams }: Props) {
  return advancedMetadata((await searchParams).lang === "sw" ? "sw" : "en", "landing");
}

export default async function Page({ searchParams }: Props) {
  const [query, service] = await Promise.all([searchParams, getServiceRecord("fire-alarm-systems")]);
  if (service && !service.isPublished) notFound();
  const lang = query.lang === "sw" ? "sw" : "en";
  const sw = lang === "sw";
  const t = (en: string, ki: string) => sw ? ki : en;
  const links = advancedEnquiry(lang, "system");
  const catalogue = `${advancedCataloguePath}?lang=${lang}`;
  const modelUrl = (slug: string) => `${advancedCataloguePath}/${slug}?lang=${lang}`;
  const featuredDevices = ["axis-opx", "axis-cp", "axis-cwsv", "axis-top"];
  const flagship = advancedProducts[0];
  const panel = flagship.images[0];
  const schema = {
    "@context": "https://schema.org", "@type": "Service",
    name: t("Advanced fire detection and alarm systems", "Mifumo ya utambuzi na tahadhari ya moto ya Advanced"),
    serviceType: t("Addressable fire detection system supply, installation and maintenance", "Ugavi, ufungaji na matengenezo ya mifumo ya tahadhari ya moto yenye anwani"),
    provider: { "@id": SITE_URL + "/#business" },
    url: languageUrl(advancedPath, lang),
    areaServed: { "@type": "Country", name: "Tanzania" },
    brand: { "@type": "Brand", name: "Advanced", url: manufacturer },
  };
  const buyingRoutes = [
    { href: "#systems", title: t("Design a new system", "Panga mfumo mpya"), detail: t("Choose a starting point for your building.", "Chagua mahali pa kuanzia kwa jengo lako.") },
    { href: "#equipment", title: t("Specify or replace equipment", "Chagua au badilisha vifaa"), detail: t("Check models, devices and compatibility.", "Hakiki modeli, vifaa na uoanifu wake.") },
    { href: "#support", title: t("Assess an installed system", "Tathmini mfumo uliopo"), detail: t("Request diagnostics, upkeep or an upgrade.", "Omba uchunguzi, matengenezo au uboreshaji.") },
  ];
  const signalSteps = [
    {
      title: t("A device reports", "Kifaa kinatoa taarifa"),
      text: t("A compatible detector or manual call point sends an event to its panel.", "Kitambuzi au kitufe kinachooana hutuma taarifa kwenye paneli yake."),
    },
    {
      title: t("The panel identifies it", "Paneli inatambua kifaa"),
      text: t("The panel identifies the device address. Site labels help staff find the affected area.", "Paneli hubaini anwani ya kifaa. Majina ya maeneo husaidia wahudumu kufika sehemu husika."),
    },
    {
      title: t("The site responds", "Jengo linachukua hatua"),
      text: t("Sounders, visual alerts and approved interfaces respond according to the site's alarm strategy.", "Ving’ora, taa za tahadhari na viunganishi vilivyoidhinishwa hufuata mpango wa tahadhari wa eneo."),
    },
  ];
  return <>
    <Header lang={lang} />
    <main id="main" className="adv-main adv-showcase">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="adv-hero adv-exhibit" aria-labelledby="adv-title">
        <picture className="adv-hero-bg">
          <source media="(max-width:760px)" srcSet="/images/advanced/exhibit-mobile-480.webp 480w, /images/advanced/exhibit-mobile-720.webp 720w" sizes="100vw" />
          <img src="/images/advanced/exhibit-1440.webp" srcSet="/images/advanced/exhibit-960.webp 960w, /images/advanced/exhibit-1440.webp 1440w" sizes="100vw" width={1440} height={960} fetchPriority="high" alt="" />
        </picture>
        <div className="adv-wrap adv-exhibit-wrap">
          <Breadcrumbs id="advanced-fire" lang={lang} />
          <div className="adv-exhibit-grid">
            <div className="adv-hero-content">
              <p className="adv-brand">
                {media.logo && <Image src={media.logo} alt="Advanced" width={132} height={33} unoptimized />}
                <span>{t("Addressable fire systems", "Mifumo ya tahadhari ya moto yenye anwani")}</span>
              </p>
              <h1 id="adv-title">
                {t("Fire detection.", "Tahadhari ya moto.")}
                <em>{t("Down to the device.", "Tambua kifaa husika.")}</em>
              </h1>
              <p className="adv-lead">{t(
                "Advanced panels give site teams a clear starting point when a device raises an alarm. BM Contractors supplies, integrates and maintains systems for demanding buildings across Tanzania.",
                "Paneli za Advanced huwasaidia wahudumu kubaini kifaa kilichotoa tahadhari. BM Contractors hutoa vifaa, ufungaji na matengenezo ya mifumo hii kwa majengo kote Tanzania.",
              )}</p>
              <div className="adv-actions">
                <a className="adv-button" href="#systems">{t("Find your starting point", "Chagua mfumo wa kuanzia")} <span aria-hidden="true">↓</span></a>
                <a className="adv-text-link" href={links.quote}>{t("Request a system quotation", "Omba bei ya mfumo")} <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <figure className="adv-exhibit-stage">
              <div className="adv-exhibit-art">
                <Signal />
                {panel && <Image className="adv-exhibit-panel" src={panel.src} width={680} height={680} alt={sw ? panel.altSw ?? panel.alt : panel.alt} unoptimized loading="eager" />}
                <span className="adv-exhibit-label adv-exhibit-detect" aria-hidden="true">{t("Detection", "Utambuzi")}</span>
                <span className="adv-exhibit-label adv-exhibit-response" aria-hidden="true">{t("Response", "Mwitikio")}</span>
              </div>
              <figcaption>
                <div><strong>Axis EN</strong><span>{t("Networkable fire control platform", "Mfumo wa udhibiti unaoweza kuunganishwa")}</span></div>
                <a href={modelUrl("axis-en")} aria-label={t("View Axis EN specifications", "Angalia vipimo vya Axis EN")}>↗</a>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <nav className="adv-route-band" aria-label={t("Advanced project routes", "Njia za kuanza mradi wa Advanced")}>
        <div className="adv-wrap">
          {buyingRoutes.map((route) => <a key={route.href} href={route.href}>
            <div><strong>{route.title}</strong><span>{route.detail}</span></div><span aria-hidden="true">↘</span>
          </a>)}
        </div>
      </nav>

      <section id="systems" className="adv-section adv-wrap" aria-labelledby="adv-systems">
        <header className="adv-section-head">
          <div><p className="adv-kicker">{t("Project selector", "Chagua aina ya mradi")}</p><h2 id="adv-systems">{t("Start with the building.", "Anza na mahitaji ya jengo.")}</h2></div>
          <p>{t("Explore a starting point and see what BM needs for a useful first discussion. Final selection follows the site survey and system design.", "Angalia mfumo wa kuanzia na taarifa ambazo BM inahitaji kwa mazungumzo ya kwanza. Chaguo la mwisho hufuata ukaguzi wa eneo na usanifu.")}</p>
        </header>
        <ProjectWorkbench lang={lang} />
      </section>

      <section id="operation" className="adv-operation" aria-labelledby="adv-operation">
        <div className="adv-wrap adv-section">
          <header className="adv-section-head">
            <div><p className="adv-kicker">{t("The alarm sequence", "Mfuatano wa tahadhari")}</p><h2 id="adv-operation">{t("From first signal to site response.", "Kutoka ishara ya kwanza hadi hatua za eneo.")}</h2></div>
            <p>{t("Addressable detection helps the team find the reporting device and act on the site's approved alarm plan.", "Vitambuzi vyenye anwani husaidia timu kubaini kifaa kilichotoa taarifa na kufuata mpango wa tahadhari ulioidhinishwa.")}</p>
          </header>
          <div className="adv-sequence">
            <figure>
              <Scene src="/images/schools/campus-overview-v2.webp" width={960} height={640} sizes="(max-width:760px) 94vw, 48vw" alt={t("Separate buildings on a Tanzanian campus, showing a setting for a networked fire system", "Majengo tofauti kwenye kampasi Tanzania, mfano wa mazingira ya mfumo wa paneli zilizounganishwa")} />
              <figcaption>{t("Concept only. Connections and response depend on the approved site design.", "Mfano wa kueleza dhana. Miunganisho na mwitikio hutegemea usanifu ulioidhinishwa.")}</figcaption>
            </figure>
            <ol>
              {signalSteps.map((step) => <li key={step.title}><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section id="equipment" className="adv-section adv-wrap" aria-labelledby="adv-equipment">
        <header className="adv-section-head">
          <div><p className="adv-kicker">{t("Panels, detection and notification", "Paneli, utambuzi na vifaa vya tahadhari")}</p><h2 id="adv-equipment">{t("Specify the whole system.", "Chagua vifaa vya mfumo mzima.")}</h2></div>
          <p>{t("Match each device to the panel family, protocol and installation. For replacements, send the full model code and the existing panel details.", "Linganisha kila kifaa na familia ya paneli, itifaki na utekelezaji wa eneo. Kwa kifaa mbadala, tuma msimbo kamili wa modeli na taarifa za paneli iliyopo.")}</p>
        </header>
        <div className="adv-equipment-band">
          {featuredDevices.map((slug) => {
            const item = advancedProducts.find((product) => product.slug === slug)!;
            const photo = item.images[0];
            return <article key={slug}>
              <a href={modelUrl(slug)} className="adv-equipment-photo" aria-label={item.name}>
                {photo && <Image src={photo.src} width={560} height={560} unoptimized alt={sw ? photo.altSw ?? photo.alt : photo.alt} />}
              </a>
              <div><h3><a href={modelUrl(slug)}>{item.name} <span aria-hidden="true">↗</span></a></h3><p>{item.summary[lang]}</p></div>
            </article>;
          })}
        </div>
        <div className="adv-equipment-more">
          {["touchcontrol", "exgo", "axis-wsm"].map((slug) => {
            const item = advancedProducts.find((product) => product.slug === slug)!;
            return <a key={slug} href={modelUrl(slug)}><strong>{item.name}</strong><span aria-hidden="true">↗</span></a>;
          })}
        </div>
        <div className="adv-actions">
          <a className="adv-button" href={catalogue}>{t("Explore the complete catalogue", "Fungua katalogi kamili")} ↗</a>
          <a className="adv-text-link" href={advancedEnquiry(lang, "supply").quote}>{t("Send a parts or equipment enquiry", "Uliza kuhusu vipuri au vifaa")} ↗</a>
        </div>
      </section>

      <section className="adv-applications" aria-labelledby="adv-uses">
        <div className="adv-wrap adv-section">
          <header className="adv-section-head">
            <div><p className="adv-kicker">{t("Building applications", "Matumizi katika majengo")}</p><h2 id="adv-uses">{t("What changes from site to site.", "Mahitaji hutofautiana kwa kila eneo.")}</h2></div>
            <p>{t("From Moshi and Arusha, BM assesses projects in Kilimanjaro, Dar es Salaam and elsewhere in Tanzania.", "Kutoka ofisi za Moshi na Arusha, BM hutathmini miradi Kilimanjaro, Dar es Salaam na maeneo mengine Tanzania.")}</p>
          </header>
          <div className="adv-application-grid">
            {applications.map((app, index) => <article key={app.title.en} className={index < 3 ? "adv-application-photo" : "adv-application-note"}>
              {index < 3 && <Scene src={app.image} alt={app.alt[lang]} width={620} height={410} sizes="(max-width:640px) 94vw, 30vw" />}
              <div><h3>{app.title[lang]}</h3><p>{app.body[lang]}</p>
                {app.href && <a className="adv-text-link" href={app.href + "?lang=" + lang}>{t("Related services", "Huduma zinazohusiana")} ↗</a>}
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="support" className="adv-support" aria-labelledby="adv-maintain">
        <div className="adv-wrap adv-section adv-support-inner">
          <div className="adv-support-portrait">
            <Scene src="/images/fire-safety/maintenance.webp" alt={t("A technician checking a fire panel and service records", "Fundi akikagua paneli ya moto na kumbukumbu za matengenezo")} width={700} height={650} sizes="(max-width:760px) 94vw, 42vw" />
          </div>
          <div>
            <p className="adv-kicker">{t("Diagnostics & lifecycle support", "Uchunguzi na matengenezo")}</p>
            <h2 id="adv-maintain">{t("Know the system you rely on.", "Fahamu hali ya mfumo unaoutegemea.")}</h2>
            <p>{t("Start with the panel model, the displayed message and any service report you have. BM can assess the fault, confirm compatible replacement parts and plan the work.", "Anza na modeli ya paneli, ujumbe unaoonekana na ripoti yoyote ya matengenezo uliyonayo. BM inaweza kuchunguza hitilafu, kuthibitisha vipuri vinavyooana na kupanga kazi.")}</p>
            <div className="adv-service-links">
              <a href={advancedEnquiry(lang, "diagnostics").quote}>{t("Investigate a fault", "Chunguza hitilafu")} <span aria-hidden="true">↗</span></a>
              <a href={advancedEnquiry(lang, "maintain").quote}>{t("Discuss planned maintenance", "Jadili matengenezo ya ratiba")} <span aria-hidden="true">↗</span></a>
              <a href={advancedEnquiry(lang, "upgrade").survey}>{t("Plan an upgrade or extension", "Panga uboreshaji au upanuzi")} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>

      <section id="documents" className="adv-section adv-wrap" aria-labelledby="adv-docs">
        <header className="adv-section-head"><h2 id="adv-docs">{t("Technical desk", "Nyaraka na maelezo ya kiufundi")}</h2>
          <p>{t("Use the manufacturer’s references to confirm each selected product, hardware generation and regional configuration.", "Tumia nyaraka za mtengenezaji kuthibitisha kila kifaa, kizazi chake na usanidi wa eneo husika.")}</p></header>
        <div className="adv-technical-desk">
          <div className="adv-docs">
            {resources.map((doc) => <a key={doc.url} href={doc.url}>
              <span>{typeof doc.name === "string" ? doc.name : doc.name[lang]} <span aria-hidden="true">↗</span></span>
              <small>{doc.type[lang]}</small>
            </a>)}
          </div>
          <div className="adv-tech-list">
            {technologies.map((item) => {
              const title = typeof item.title === "string" ? item.title : item.title[lang];
              return <details key={title}><summary>{title}</summary><p>{item.body[lang]}</p></details>;
            })}
            <details><summary>{t("Project verification", "Uhakiki wa mradi")}</summary><p>{t("The project team confirms compatibility, loop loading, standby batteries, the alarm strategy, approved interfaces and commissioning against the applicable requirements in Tanzania.", "Timu ya mradi huthibitisha uoanifu, mzigo wa loop, betri za akiba, mpango wa tahadhari, viunganishi vilivyoidhinishwa na majaribio ya kukabidhi kwa mujibu wa masharti yanayotumika Tanzania.")}</p></details>
          </div>
        </div>
      </section>

      <section className="adv-close" aria-labelledby="adv-close">
        <div className="adv-wrap">
          <h2 id="adv-close">{t("Bring us your plans or device list.", "Tuletee ramani au orodha ya vifaa.")}</h2>
          <p>{t("Discuss the system, equipment and next site step with BM Contractors.", "Jadili mfumo, vifaa na hatua inayofuata na BM Contractors.")}</p>
          <div className="adv-actions">
            <a className="adv-button" href={links.quote}>{t("Request a quotation", "Omba bei")} ↗</a>
            <a className="adv-text-link" href={links.survey}>{t("Plan a site survey", "Panga ukaguzi wa eneo")} ↗</a>
            <a className="adv-text-link" href={links.whatsapp}>WhatsApp ↗</a>
          </div>
        </div>
      </section>
    </main>
    <Footer lang={lang} />
  </>;
}
