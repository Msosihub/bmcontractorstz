import { notFound } from "next/navigation";
import Image from "next/image";
import Scene from "@/components/media/ReliableLocalImage";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Signal } from "@/components/advanced/Signal";
import { advancedEnquiry, advancedHero, advancedMetadata, applications, flow, resources, technologies } from "@/components/advanced/content";
import { advancedCataloguePath, advancedPath, advancedProducts, manufacturer } from "@/lib/catalogue/advanced";
import media from "@/lib/catalogue/advanced/media.json";
import { getServiceRecord } from "@/lib/services";
import { languageUrl, SITE_URL } from "@/lib/seo";
import "./advanced.css";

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
  const maintenance = advancedEnquiry(lang, "maintain");
  const catalogue = `${advancedCataloguePath}?lang=${lang}`;
  const modelUrl = (slug: string) => `${advancedCataloguePath}/${slug}?lang=${lang}`;
  const [flagship, ...others] = advancedProducts.slice(0, 5);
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

  return <>
    <Header lang={lang} />
    <main id="main" className="adv-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="adv-hero" aria-labelledby="adv-title">
        <picture className="adv-hero-bg">
          <source media="(max-width:760px)" srcSet="/images/advanced/atrium-mobile-480.webp 480w, /images/advanced/atrium-mobile-720.webp 720w" sizes="100vw" />
          {/* Native responsive art direction reserves the desktop and mobile hero independently. */}
          <img src={advancedHero} srcSet={`/images/advanced/atrium-960.webp 960w, ${advancedHero} 1440w`} sizes="100vw" width={1440} height={960} fetchPriority="high" alt="" />
        </picture>
        <div className="adv-wrap adv-hero-inner">
          <div className="adv-hero-content">
            <Breadcrumbs id="advanced-fire" lang={lang} />
            <p className="adv-brand">
              {media.logo && <Image src={media.logo} alt="Advanced" width={120} height={28} unoptimized />}
              <span>{t("Addressable fire systems", "Mifumo ya tahadhari ya moto yenye anwani")}</span>
            </p>
            <h1 id="adv-title">{t("Intelligent fire protection.", "Ulinzi mahiri dhidi ya moto.")} <em>{t("Engineered for demanding buildings.", "Kwa majengo yenye mahitaji makubwa.")}</em></h1>
            <p className="adv-lead">{t(
              "Advanced addressable fire systems for commercial, institutional and industrial buildings in Tanzania. BM Contractors helps you select equipment, plan installation and maintain your system.",
              "Mifumo ya Advanced kwa majengo ya biashara, taasisi na viwanda Tanzania. BM Contractors hukusaidia kuchagua vifaa, kupanga ufungaji na kutunza mfumo wako.",
            )}</p>
            <div className="adv-actions">
              <a className="adv-button" href={links.quote}>{t("Request a system quotation", "Omba bei ya mfumo")} <span aria-hidden="true">↗</span></a>
              <a className="adv-text-link" href={links.survey}>{t("Plan a site survey", "Panga ukaguzi wa eneo")} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <figure className="adv-hero-feature">
            <div className="adv-hero-art">
              <Signal />
              {panel && <Image className="adv-hero-panel" src={panel.src} width={360} height={360} alt={t(panel.alt, "Paneli ya kudhibiti moto ya Advanced Axis EN")} sizes="(max-width:760px) 145px, 250px" unoptimized loading="eager" />}
            </div>
            <figcaption>
              <div><strong>Axis EN</strong><span>{t("Detection → panel → zone response", "Utambuzi → paneli → mwitikio wa kanda")}</span></div>
              <a href={modelUrl(flagship.slug)} aria-label={t("View Axis EN reference", "Angalia taarifa za Axis EN")}>↗</a>
            </figcaption>
          </figure>
        </div>
      </section>
      <nav className="adv-jump" aria-label={t("Explore Advanced systems", "Chunguza mifumo ya Advanced")}>
        <div className="adv-wrap">
          <a href="#systems">{t("System families", "Familia za mifumo")}</a>
          <a href="#operation">{t("How it works", "Jinsi inavyofanya kazi")}</a>
          <a href={catalogue}>{t("Equipment catalogue", "Katalogi ya vifaa")}</a>
          <a href="#support">{t("Maintenance", "Matengenezo")}</a>
          <a href="#documents">{t("Technical documents", "Nyaraka za kiufundi")}</a>
        </div>
      </nav>

      <section id="systems" className="adv-section adv-wrap" aria-labelledby="adv-systems">
        <header className="adv-section-head">
          <h2 id="adv-systems">{t("From one building to a connected estate.", "Kuanzia jengo moja hadi eneo lenye majengo yaliyounganishwa.")}</h2>
          <p>{t("Choose the control platform around the site, its device protocol and the way staff need to respond.", "Chagua paneli kulingana na eneo, itifaki ya vifaa na namna wafanyakazi wanavyohitaji kushughulikia tahadhari.")}</p>
        </header>
        <article className="adv-flagship">
          {panel && <div className="adv-product-art"><Image src={panel.src} width={600} height={600} alt={t(panel.alt, "Paneli ya Advanced Axis EN")} loading="lazy" unoptimized /></div>}
          <div className="adv-flagship-copy">
            <p className="adv-kicker">{t("Networkable addressable platform", "Mfumo wenye anwani unaoweza kuunganishwa")}</p>
            <h3>Axis EN</h3>
            <p>{flagship.summary[lang]}</p>
            <details><summary>{t("Compatibility and approvals", "Uoanifu na idhini")}</summary><p>{flagship.compatibility[lang]}</p></details>
            <a className="adv-text-link" href={modelUrl(flagship.slug)}>{t("Explore Axis EN", "Chunguza Axis EN")} ↗</a>
          </div>
        </article>
        <div className="adv-systems-list">
          {others.map((item) => <article key={item.slug}>
            {item.images[0] && <div className="adv-system-photo"><Image src={item.images[0].src} width={340} height={340} loading="lazy" alt={`${item.name} — ${t("manufacturer photograph", "picha ya mtengenezaji")}`} unoptimized /></div>}
            <div><h3><a href={modelUrl(item.slug)}>{item.name} <span aria-hidden="true">↗</span></a></h3><p>{item.summary[lang]}</p></div>
          </article>)}
        </div>
      </section>

      <section id="operation" className="adv-operation" aria-labelledby="adv-operation">
        <div className="adv-wrap adv-section">
          <header className="adv-section-head">
            <h2 id="adv-operation">{t("See where an alarm starts.", "Fahamu ilipoanzia tahadhari.")}</h2>
            <p>{t("An addressable panel identifies the reporting device. The building response follows the approved alarm plan.", "Paneli yenye anwani hutambua kifaa kilichotoa taarifa. Hatua zinazofuata hufuata mpango ulioidhinishwa wa tahadhari ya jengo.")}</p>
          </header>
          <div className="adv-architecture">
            <figure>
              <div className="adv-campus-photo">
              <Scene src="/images/schools/campus-overview-v2.webp" width={900} height={670} sizes="(max-width:760px) 93vw, 54vw" alt={t("A campus with several separate buildings, used to illustrate a networked system", "Mfano wa kampasi yenye majengo tofauti unaoonyesha matumizi ya mtandao wa paneli")} />
              <span className="adv-campus-pin adv-campus-pin-one" aria-hidden="true">01</span>
              <span className="adv-campus-pin adv-campus-pin-two" aria-hidden="true">02</span>
              <span className="adv-campus-pin adv-campus-pin-three" aria-hidden="true">03</span>
              </div>
              <ol>{flow.map((step, i) => <li key={step.en}><span aria-hidden="true">0{i + 1}</span>{step[lang]}</li>)}</ol>
              <figcaption>{t("Concept illustration. An installation requires a site-specific design.", "Mchoro wa kueleza dhana. Ufungaji unahitaji usanifu wa eneo husika.")}</figcaption>
            </figure>
            <div className="adv-scenario">
              <h3>{t("Choose a building type", "Chagua aina ya jengo")}</h3>
              {applications.map((application, index) => <details key={application.title.en} name="advanced-environments" open={index === 0}>
                <summary>{application.title[lang]}</summary>
                <p>{application.body[lang]}</p>
                <a className="adv-text-link" href={advancedEnquiry(lang, "system", "", application.title[lang]).survey}>{t("Plan this site", "Panga ukaguzi wa eneo hili")} ↗</a>
              </details>)}
              <details>
                <summary>{t("What the network can connect", "Vifaa vinavyoweza kuunganishwa")}</summary>
                <p>{t("A compatible detector or manual call point reports to the panel. The configured system may activate sounders and visual alarms, share events with other Axis EN panels or provide approved signals to building systems.", "Kitambuzi au kitufe kinachooana hutuma taarifa kwenye paneli. Mfumo uliosanidiwa unaweza kuwasha ving’ora na taa za tahadhari, kushiriki taarifa na paneli nyingine za Axis EN au kutuma ishara zilizoidhinishwa kwa mifumo ya jengo.")}</p>
              </details>
            </div>
          </div>
        </div>
      </section>

      <section className="adv-section adv-wrap" aria-labelledby="adv-device-heading">
        <header className="adv-section-head">
          <h2 id="adv-device-heading">{t("Specify the devices as a system.", "Chagua vifaa kama sehemu za mfumo mmoja.")}</h2>
          <p>{t("Detectors, manual call points, audible and visual alarms, isolating devices and interfaces each have a specific role.", "Vitambuzi, vitufe, ving’ora, taa za tahadhari, vitenganishi na viunganishi kila kimoja kina kazi yake.")}</p>
        </header>
        <div className="adv-device-strip">
          {advancedProducts.filter(({ slug }) => ["axis-opx", "axis-cp", "axis-cwsv", "axis-wsm"].includes(slug)).map(item => <a href={modelUrl(item.slug)} key={item.slug}>
            {item.images[0] && <Image src={item.images[0].src} width={210} height={180} loading="lazy" unoptimized alt={`${item.name} — ${t("manufacturer photograph", "picha ya mtengenezaji")}`} />}
            <strong>{item.name} <span aria-hidden="true">↗</span></strong>
            <p>{item.summary[lang]}</p>
          </a>)}
        </div>
        <div className="adv-actions">
          <a className="adv-button" href={catalogue}>{t("View all equipment references", "Angalia rejea zote za vifaa")} ↗</a>
          <a className="adv-text-link" href={advancedEnquiry(lang, "supply").quote}>{t("Enquire about equipment supply", "Uliza kuhusu ugavi wa vifaa")} ↗</a>
        </div>
      </section>

      <section className="adv-capabilities" aria-labelledby="adv-tech">
        <div className="adv-wrap adv-section">
          <header className="adv-section-head"><h2 id="adv-tech">{t("More insight for the team that maintains it.", "Taarifa zaidi kwa timu inayotunza mfumo.")}</h2>
          <p>{t("Selected tools and options for engineers, consultants and site teams.", "Zana na machaguo kwa wahandisi, washauri na timu za eneo.")}</p></header>
          <div className="adv-tech-list">{technologies.map((item) => {
            const title = typeof item.title === "string" ? item.title : item.title[lang];
            return <details key={title}><summary>{title}</summary><p>{item.body[lang]}</p></details>;
          })}</div>
        </div>
      </section>

      <section className="adv-section adv-wrap" aria-labelledby="adv-uses">
        <header className="adv-section-head">
          <h2 id="adv-uses">{t("Different buildings. Different priorities.", "Kila aina ya jengo ina vipaumbele vyake.")}</h2>
          <p>{t("From Moshi and Arusha, we discuss projects in Kilimanjaro, Dar es Salaam and elsewhere in Tanzania.", "Kutoka ofisi za Moshi na Arusha, tunajadili miradi Kilimanjaro, Dar es Salaam na maeneo mengine Tanzania.")}</p>
        </header>
        <div className="adv-industries">{applications.map((app) => <article key={app.title.en}>
          <Scene src={app.image} alt={app.alt[lang]} width={620} height={400} sizes="(max-width:520px) 94vw, (max-width:1000px) 46vw, 29vw" />
          <div><h3>{app.title[lang]}</h3><p>{app.body[lang]}</p>
            {app.href && <a className="adv-text-link" href={app.href + "?lang=" + lang}>{t("Explore related services", "Angalia huduma zinazohusiana")} ↗</a>}
          </div>
        </article>)}</div>
      </section>

      <section id="support" className="adv-support" aria-labelledby="adv-maintain">
        <div className="adv-wrap adv-section adv-support-inner">
          <Scene src="/images/fire-safety/maintenance.webp" alt={t("A technician reviewing a fire panel and service records", "Fundi akikagua paneli ya moto na kumbukumbu za matengenezo")} width={700} height={650} sizes="(max-width:760px) 94vw, 48vw" />
          <div><h2 id="adv-maintain">{t("Already running an Advanced system?", "Tayari unatumia mfumo wa Advanced?")}</h2>
            <p>{t("Tell us the panel model if known, the fault or service requirement and the facility location. We can assess the existing system and plan the next step.", "Tueleze modeli ya paneli ikiwa unaijua, hitilafu au huduma unayohitaji pamoja na eneo la jengo. Tunaweza kutathmini mfumo uliopo na kupanga hatua inayofuata.")}</p>
            <ul>
              <li>{t("Fault investigation, diagnostic review and service reporting", "Uchunguzi wa hitilafu, mapitio ya taarifa na ripoti ya huduma")}</li>
              <li>{t("Routine servicing and replacement of verified compatible components", "Matengenezo ya ratiba na ubadilishaji wa vifaa vilivyothibitishwa kuoana")}</li>
              <li>{t("Expansion, panel modernization and maintenance contracts", "Upanuzi, uboreshaji wa paneli na mikataba ya matengenezo")}</li>
            </ul>
            <div className="adv-actions">
              <a className="adv-button" href={advancedEnquiry(lang, "diagnostics").quote}>{t("Request diagnostics", "Omba uchunguzi wa hitilafu")} ↗</a>
              <a className="adv-text-link" href={maintenance.quote}>{t("Discuss a maintenance contract", "Jadili mkataba wa matengenezo")} ↗</a>
              <a className="adv-text-link" href={advancedEnquiry(lang, "upgrade").survey}>{t("Plan an upgrade or replacement", "Panga uboreshaji au ubadilishaji")} ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section id="documents" className="adv-section adv-wrap" aria-labelledby="adv-docs">
        <header className="adv-section-head"><h2 id="adv-docs">{t("Technical resources", "Nyaraka za kiufundi")}</h2>
          <p>{t("Consult official references for the exact panel, device generation and regional configuration.", "Tumia nyaraka rasmi za paneli husika, kizazi cha kifaa na usanidi unaofaa katika eneo lako.")}</p></header>
        <div className="adv-docs">
          {resources.map((doc) => <a key={doc.url} href={doc.url}>
            <span>{typeof doc.name === "string" ? doc.name : doc.name[lang]} <span aria-hidden="true">↗</span></span>
            <small>{doc.type[lang]}</small>
          </a>)}
        </div>
        <details className="adv-design-note"><summary>{t("What a project engineer still needs to confirm", "Mambo ambayo mhandisi wa mradi anapaswa kuthibitisha")}</summary>
          <p>{t("Review device quantities, compatibility, loop loading, standby batteries, alarm strategy, approved interfaces, commissioning and applicable Tanzanian requirements. Product approvals apply to specified equipment and configurations. Installation compliance requires a separate project assessment.", "Hakiki idadi na uoanifu wa vifaa, mzigo wa loop, betri za akiba, mpango wa tahadhari, viunganishi vilivyoidhinishwa, majaribio ya kukabidhi na masharti yanayotumika Tanzania. Idhini za bidhaa zinahusu vifaa na usanidi uliotajwa. Uzingatiaji wa masharti ya ufungaji unahitaji tathmini ya mradi.")}</p>
        </details>
      </section>

      <section className="adv-close" aria-labelledby="adv-close">
        <div className="adv-wrap">
          <h2 id="adv-close">{t("Plan your Advanced fire system.", "Panga mfumo wako wa Advanced.")}</h2>
          <p>{t("Share the facility type, location and the equipment or work you need.", "Tueleze aina ya jengo, lilipo na vifaa au kazi unayohitaji.")}</p>
          <div className="adv-actions">
            <a className="adv-button" href={links.quote}>{t("Request a quotation", "Omba bei")} ↗</a>
            <a className="adv-text-link" href={links.survey}>{t("Request a site survey", "Omba ukaguzi wa eneo")} ↗</a>
            <a className="adv-text-link" href={links.whatsapp}>WhatsApp ↗</a>
          </div>
        </div>
      </section>
    </main>
    <Footer lang={lang} />
  </>;
}
