import { ArrowDown, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { siteConfig } from "@/data/site";
import { navigationHref } from "@/lib/navigation/href";
import { destinationById, isVisible } from "@/lib/navigation/resolve";
import { navigationSnapshot } from "@/lib/navigation/server";
import { directoryGroups, directoryJourneys } from "./directory";
import "./directory.css";

function directoryVisibility(unpublished: ReadonlySet<string>, degraded: boolean) {
  return (id: string) => {
    const destination = destinationById.get(id);
    if (!destination || (degraded && destination.serviceSlugs.length)) return undefined;
    // Preserve the directory’s existing CCTV dependency for the Hikvision solution.
    if (id === "hikvision" && unpublished.has("cctv")) return undefined;
    return isVisible(destination, unpublished) ? destination.href ?? undefined : undefined;
  };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = (await searchParams).lang === "sw" ? "sw" : "en";
  const t = (en: string, sw: string) => lang === "sw" ? sw : en;
  const { unpublished, degraded } = await navigationSnapshot();
  const visibleHref = directoryVisibility(unpublished, degraded);
  const groups = directoryGroups.map(group => ({
    ...group,
    entries: group.entries.flatMap(entry => {
      const href = visibleHref(entry.id);
      return href ? [{ ...entry, href: navigationHref(href, lang) }] : [];
    }),
  })).filter(group => group.entries.length > 0);
  const journeys = directoryJourneys.flatMap(entry => {
    const href = visibleHref(entry.id);
    return href ? [{ ...entry, href: navigationHref(href, lang) }] : [];
  });
  const subject = t("Engineering services enquiry", "Ombi la huduma za uhandisi");
  const brief = t(
    "Property type:\nLocation:\nSystem or service needed:\nProject stage or timing:",
    "Aina ya jengo au eneo:\nMahali:\nMfumo au huduma inayohitajika:\nHatua ya mradi au muda unaotarajiwa:",
  );
  const quote = "/contact?" + new URLSearchParams({ lang, subject, brief });
  const survey = "/request-site-survey?" + new URLSearchParams({ lang, service: subject, brief });
  const whatsapp = "/whatsapp?" + new URLSearchParams({
    lang,
    text: t("Hello BM. I’d like help choosing an engineering service for my project.", "Habari BM. Naomba msaada wa kuchagua huduma ya uhandisi kwa mradi wangu."),
  });

  return (
    <>
      <Header lang={lang} />
      <main id="main" className="premium-main bm-service-directory">
        <Breadcrumbs id="services" lang={lang} />
        <section className="sdir-hero" aria-labelledby="sdir-heading">
          <div className="sdir-hero-copy">
            <p className="sdir-eyebrow">{t("Engineering services across Tanzania", "Huduma za uhandisi kote Tanzania")}</p>
            <h1 id="sdir-heading">
              {t("One engineering partner.", "Mshirika mmoja wa uhandisi.")}
              <em>{t("Many solutions.", "Suluhisho mbalimbali.")}</em>
            </h1>
            <p className="sdir-intro">{t(
              "Security, safety, electrical engineering, technology and technical support for homes, businesses and institutions across Tanzania.",
              "Ulinzi, usalama, uhandisi wa umeme, teknolojia na msaada wa kiufundi kwa nyumba, biashara na taasisi kote Tanzania.",
            )}</p>
            <div className="sdir-actions">
              <a className="sdir-button sdir-button-gold" href="#division-navigation">
                {t("Explore our services", "Angalia huduma zetu")}
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <a className="sdir-button sdir-button-outline" href={quote}>
                {t("Discuss your project", "Jadili mradi wako")}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="sdir-hero-image">
            {/* Approved local renditions are served directly to keep this page independent of optimizer availability. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hikvision/building-640.webp"
              srcSet="/images/hikvision/building-384.webp 384w, /images/hikvision/building-640.webp 640w, /images/hikvision/building-960.webp 960w, /images/hikvision/building-1280.webp 1280w"
              sizes="(max-width: 45rem) 100vw, (max-width: 83rem) 52vw, 690px"
              width={960}
              height={541}
              fetchPriority="high"
              alt={t("A contemporary building entrance in a Tanzanian setting", "Mlango wa jengo la kisasa katika mandhari ya Tanzania")}
            />
          </div>
        </section>

        <div className="sdir-wrap">
          <nav id="division-navigation" className="sdir-index" aria-labelledby="sdir-index-title">
            <div className="sdir-index-heading">
              <h2 id="sdir-index-title">{t("Find a service", "Tafuta huduma")}</h2>
              <p>{t("Choose a category to jump to its services.", "Chagua kundi ili ufikie huduma zake moja kwa moja.")}</p>
            </div>
            <ul>
              {groups.map(({ id, icon: Icon, short }) => (
                <li key={id}>
                  <a href={"#" + id}><Icon size={18} aria-hidden="true" />{short[lang]}<ArrowDown className="sdir-index-arrow" size={15} aria-hidden="true" /></a>
                </li>
              ))}
            </ul>
          </nav>

          {degraded && (
            <section className="sdir-status" role="status" aria-labelledby="sdir-status-title">
              <h2 id="sdir-status-title">{t("We can still help with your project", "Bado tunaweza kukusaidia kwa mradi wako")}</h2>
              <p>{t(
                "We couldn’t check the full service list just now. Browse equipment or tell our team what you need.",
                "Kwa sasa hatujaweza kuthibitisha orodha kamili ya huduma. Angalia vifaa au eleza mahitaji yako kwa timu yetu.",
              )}</p>
              <a href={quote}>{t("Contact our team", "Wasiliana nasi")} <ArrowUpRight size={16} aria-hidden="true" /></a>
            </section>
          )}

          <div className="sdir-chapters">
            {groups.map(({ id, title, summary, tone, entries, icon: GroupIcon }) => (
              <section id={id} className="sdir-chapter" data-tone={tone} key={id} aria-labelledby={id + "-title"}>
                <header className="sdir-chapter-header">
                  <GroupIcon size={30} strokeWidth={1.55} aria-hidden="true" />
                  <div>
                    <h2 id={id + "-title"}>{title[lang]}</h2>
                    <p>{summary[lang]}</p>
                  </div>
                </header>
                {id === "climate" && <span id="support-supply" className="sdir-legacy-anchor" />}
                <ul className="sdir-entries">
                  {entries.map(({ id, title, description, icon: Icon, photo, href }) => (
                    <li key={id} className={photo ? "sdir-feature" : "sdir-service"}>
                      <a href={href} data-service-destination={id}>
                        {photo && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img src={"/images/services-directory/" + photo + "-400.webp"}
                            srcSet={"/images/services-directory/" + photo + "-400.webp 400w, /images/services-directory/" + photo + "-720.webp 720w"}
                            sizes="(max-width: 45rem) 92vw, 31vw" width={720} height={400}
                            loading="lazy" decoding="async" alt=""
                          />
                        )}
                        <div className="sdir-service-copy">
                          <Icon className="sdir-item-icon" size={23} strokeWidth={1.65} aria-hidden="true" />
                          <div>
                            <h3>{title[lang]}</h3>
                            <p>{description[lang]}</p>
                          </div>
                          <ArrowUpRight className="sdir-arrow" size={19} strokeWidth={1.65} aria-hidden="true" />
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <section className="sdir-guide" aria-labelledby="sdir-guide-title">
            <div className="sdir-guide-copy">
              <h2 id="sdir-guide-title">{t("Not sure which solution you need?", "Huna uhakika ni huduma gani unahitaji?")}</h2>
              <p>{t("Start with the type of property or work you have in mind.", "Anza na aina ya eneo au kazi unayopanga.")}</p>
            </div>
            <ul>
              {journeys.map(({ id, title, description, icon: Icon, href }) => (
                <li key={id}><a href={href}><Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                  <div><h3>{title[lang]}</h3><p>{description[lang]}</p></div>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a></li>
              ))}
            </ul>
          </section>

          <section className="sdir-enquiry" aria-labelledby="sdir-enquiry-title">
            <div>
              <h2 id="sdir-enquiry-title">{t("Let’s scope your project.", "Tupange mradi wako pamoja.")}</h2>
              <p>{t("Tell us where the work is, what needs to work better and whether you need equipment, installation or support.", "Tueleze eneo la kazi, unachotaka kuboresha na kama unahitaji vifaa, ufungaji au msaada wa kiufundi.")}</p>
            </div>
            <div className="sdir-contact-actions">
              <a className="sdir-button sdir-button-gold" href={quote}>{t("Request a quotation", "Omba nukuu ya bei")} <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="sdir-button sdir-button-outline" href={survey}>{t("Request a site survey", "Omba ukaguzi wa eneo")} <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className="sdir-contact-link" href={"tel:" + siteConfig.sales.raw}><Phone size={17} aria-hidden="true" /> {siteConfig.sales.label}</a>
              <a className="sdir-contact-link" href={whatsapp}><MessageCircle size={18} aria-hidden="true" /> WhatsApp</a>
            </div>
          </section>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
