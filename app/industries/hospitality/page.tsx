import { MaintenanceReference } from "@/components/premium/MaintenanceReference";
import type { Metadata } from "next";
import type { Language } from "@/lib/i18n/config";
import Image from "@/components/media/ReliableLocalImage";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { navigationSnapshot } from "@/lib/navigation/server";
import { destinationById, isVisible } from "@/lib/navigation/resolve";
import { navigationHref } from "@/lib/navigation/href";
import { pageMetadata, languageUrl, SITE_URL } from "@/lib/seo";
import {
  hospitalityPath,
  hospitalityMeta,
  hospitalityLinks,
  hospitalityAreas,
} from "@/lib/industries/hospitality";
import { networkingProducts } from "@/lib/catalogue/networking";
import { telephonyProducts } from "@/lib/catalogue/telephony";
import { climateProducts } from "@/lib/catalogue/air-conditioning";
import { HeroLight } from "@/components/premium/HeroLight";
import { HospitalityHeroImage } from "./HeroImage";
import { PropertyExperience } from "./PropertyExperience";
import "./hospitality.css";
type Props = { searchParams: Promise<{ lang?: string }> };
export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const lang = (await searchParams).lang === "sw" ? "sw" : "en",
    m = pageMetadata(hospitalityPath, lang, hospitalityMeta[lang]);
  const image = {
    url: "/images/hospitality/hero-detail-v2.webp",
    width: 1536,
    height: 1024,
    alt:
      lang === "sw"
        ? "Mapokezi ya lodge yenye mawe ya asili, mbao na bustani"
        : "A welcoming lodge reception with natural stone, timber and landscaped grounds",
  };
  return {
    ...m,
    title: { absolute: hospitalityMeta[lang][0] },
    openGraph: { ...m.openGraph, images: [image] },
    twitter: { ...m.twitter, images: [image.url] },
  };
}
export default async function Page({ searchParams }: Props) {
  const lang: Language = (await searchParams).lang === "sw" ? "sw" : "en",
    sw = lang === "sw",
    t = (en: string, ki: string) => (sw ? ki : en),
    links = hospitalityLinks(lang),
    { unpublished } = await navigationSnapshot();
  const visible = (id: string) => {
    const d = destinationById.get(id);
    return Boolean(d && isVisible(d, unpublished));
  };
  const related = (ids: readonly string[], label?: string) => (
    <nav
      className="ht-links"
      aria-label={
        label ||
        t("Related services and equipment", "Huduma na vifaa vinavyohusiana")
      }
    >
      {ids.map((id) => {
        const d = destinationById.get(id);
        return d && isVisible(d, unpublished) ? (
          <a key={id} href={navigationHref(d.href!, lang)}>
            {d.title[lang]} <span aria-hidden="true">↗</span>
          </a>
        ) : null;
      })}
    </nav>
  );
  const action = (scope: string, label: string) => (
    <a className="ht-textlink" href={hospitalityLinks(lang, scope).survey}>
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": languageUrl(hospitalityPath, lang) + "#service",
    name: hospitalityMeta[lang][0].split(" | ")[0],
    description: hospitalityMeta[lang][1],
    url: languageUrl(hospitalityPath, lang),
    provider: { "@id": SITE_URL + "/#business" },
    areaServed: { "@type": "Country", name: "Tanzania" },
    serviceType: t(
      "Hospitality security, communications, cooling, electrical and power-system assessment, installation and maintenance",
      "Tathmini, ufungaji na matengenezo ya mifumo ya ulinzi, mawasiliano, viyoyozi na umeme kwa hoteli",
    ),
  };
  const equipment = [
    {
      p: networkingProducts.find((p) => p.slug === "omada-eap650")!,
      catalogue: "catalogue-networking",
      path: "networking",
      use: t(
        "Guest Wi-Fi, with a wired uplink and a properly configured network.",
        "Wi-Fi ya wageni, yenye muunganisho wa waya na mipangilio sahihi ya mtandao.",
      ),
    },
    {
      p: telephonyProducts.find((p) => p.slug === "grandstream-ghp610")!,
      catalogue: "catalogue-telephony",
      path: "telephony",
      use: t(
        "A familiar room-to-reception telephone, with a compatible SIP system.",
        "Simu ya chumbani kwenda mapokezi, kwa mfumo wa SIP unaoendana nayo.",
      ),
    },
    {
      p: climateProducts.find((p) => p.slug === "hisense-freematch")!,
      catalogue: "catalogue-air-conditioning",
      path: "air-conditioning",
      use: t(
        "A multi-split family for assessed room groups—not a universal hotel design.",
        "Familia ya multi-split kwa vyumba vilivyotathminiwa; si suluhisho la kila hoteli.",
      ),
    },
  ];
  return (
    <>
      <Header lang={lang} />
      <main id="main" className="ht-main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <section className="ht-hero" aria-labelledby="ht-title" aria-describedby="ht-hero-motion-help" aria-keyshortcuts="Alt+P">
          <HospitalityHeroImage
            alt={t(
              "Guests welcomed at a contemporary Tanzanian lodge reception surrounded by landscaped gardens",
              "Wageni wakipokelewa kwenye lodge ya kisasa yenye bustani katika mazingira ya Tanzania",
            )}
          />
          <HeroLight lang={lang} variant="hospitality" />
          <div className="ht-hero-shade" />
          <div className="ht-wrap ht-hero-copy">
            <p className="ht-kicker">
              {t(
                "HOTELS · LODGES · HOSPITALITY",
                "HOTELI · LODGE · HUDUMA ZA MALAZI",
              )}
            </p>
            <h1 id="ht-title">
              {t("One engineering partner.", "Uhandisi wa pamoja.")}
              <br />
              <em>{t("Every guest experience.", "Huduma bora kwa wageni.")}</em>
            </h1>
            <p className="ht-hero-sub">
              {t(
                "Integrated technology, security & engineering for hospitality.",
                "Teknolojia, ulinzi na uhandisi kwa hoteli na lodge.",
              )}
            </p>
            <p>
              {t(
                "From the first welcome to the systems behind the scenes. Thoughtfully planned around your property, your team and your guests.",
                "Kuanzia mapokezi hadi mifumo inayowezesha huduma. Tunapanga kwa kuzingatia eneo lako, timu yako na wageni wako.",
              )}
            </p>
            <div className="ht-actions">
              <a className="ht-button" href={links.survey}>
                {t(
                  "Request a hospitality site survey",
                  "Omba tathmini ya hoteli",
                )}{" "}
                <span aria-hidden="true">↗</span>
              </a>
              <a className="ht-textlink" href="#property">
                {t("Explore our solutions", "Tazama suluhisho zetu")} ↓
              </a>
            </div>
            <span className="ht-hero-foot">
              {t(
                "GUEST COMFORT / PROPERTY PROTECTION / OPERATIONAL RELIABILITY",
                "STAREHE ZA WAGENI / ULINZI / UENDESHAJI WA KUAMINIKA",
              )}
            </span>
          </div>
        </section>
        <div className="ht-chapterbar">
          <nav
            className="ht-wrap"
            aria-label={t("On this page", "Katika ukurasa huu")}
          >
            {[
              ["property", "Your property", "Eneo lako"],
              ["connected", "Stay connected", "Mawasiliano"],
              ["comfort", "Guest comfort", "Starehe"],
              ["protection", "Protection & power", "Ulinzi na umeme"],
              ["care", "Long-term care", "Matengenezo"],
              ["hospitality-quotation", "Plan your project", "Panga mradi"],
            ].map(([id, en, ki]) => (
              <a key={id} href={"#" + id}>
                {t(en, ki)} ↗
              </a>
            ))}
          </nav>
        </div>
        <div className="ht-wrap">
          <Breadcrumbs id="hospitality" lang={lang} />
        </div>
        <section
          id="property"
          className="ht-section ht-wrap"
          aria-labelledby="ht-property-title"
        >
          <div className="ht-section-heading">
            <p className="ht-kicker">
              {t(
                "01 / ONE PROPERTY. CONNECTED SYSTEMS.",
                "01 / ENEO MOJA. MIFUMO INAYOWEZESHANA.",
              )}
            </p>
            <h2 id="ht-property-title">
              {t("Consider the whole stay.", "Fikiria huduma nzima.")}
              <br />
              <em>
                {t("Then plan every detail.", "Kisha panga kila hitaji.")}
              </em>
            </h2>
            <p>
              {t(
                "Not a collection of unrelated devices. A practical plan for the places your guests and staff use every day.",
                "Si mkusanyiko wa vifaa visivyohusiana. Ni mpango wa maeneo ambayo wageni na wafanyakazi hutumia kila siku.",
              )}
            </p>
          </div>
          <div className="ht-property-grid">
            <PropertyExperience sw={sw} />
            <div className="ht-areas">
              {hospitalityAreas.map((area, i) => (
                <details
                  key={area.id}
                  id={"ht-area-" + area.id}
                  name="hospitality-areas"
                  open={i === 0}
                >
                  <summary>
                    <span className="ht-number">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {area.title[sw ? 1 : 0]}
                    <span className="ht-plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="ht-detail-body">
                    <p>{area.text[sw ? 1 : 0]}</p>
                    {related(area.services, area.title[sw ? 1 : 0])}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section
          id="connected"
          className="ht-sand ht-section"
          aria-labelledby="ht-connected-title"
        >
          <div className="ht-wrap ht-editorial">
            <figure className="ht-image">
              <Image
                src="/images/hospitality/connectivity-portrait-v2.webp"
                alt={t(
                  "Hotel lobby with discreet ceiling-mounted Wi-Fi and a reception working area",
                  "Ukumbi wa hoteli wenye Wi-Fi ya dari na sehemu ya kazi ya mapokezi",
                )}
                width={1086}
                height={1448}
                sizes="(min-width:1484px) 606px, (max-width:760px) 89vw, 47vw"
              />
              <figcaption>
                {t(
                  "Connected rooms. Connected teams.",
                  "Vyumba vilivyounganishwa. Timu inayowasiliana.",
                )}
              </figcaption>
            </figure>
            <div className="ht-copy">
              <p className="ht-kicker">
                {t(
                  "02 / CONNECTIONS THAT FEEL EFFORTLESS",
                  "02 / MAWASILIANO YANAYORAHISISHA HUDUMA",
                )}
              </p>
              <h2 id="ht-connected-title">
                {t("A call to reception.", "Simu kwenda mapokezi.")}
                <br />
                <em>{t("A connection that works.", "Mtandao unaokufaa.")}</em>
              </h2>
              <p>
                {t(
                  "Hotel Wi-Fi installation starts with the building, occupancy and internet connection—not just another access point. Room and reception phones should fit the way your team serves guests.",
                  "Ufungaji wa Wi-Fi hotelini huanza na jengo, idadi ya watumiaji na intaneti iliyopo; si kuongeza access point tu. Simu za vyumba na mapokezi zilingane na namna timu yako inavyowahudumia wageni.",
                )}
              </p>
              <ul className="ht-checks">
                <li>
                  {t(
                    "CAT6 and fibre between the right places; organized racks and power.",
                    "CAT6 na fibre kwa maeneo yanayofaa; rack na umeme uliopangwa.",
                  )}
                </li>
                <li>
                  {t(
                    "Separate guest, staff and security networks, configured and tested.",
                    "Mitandao tofauti ya wageni, wafanyakazi na ulinzi, yenye mipangilio na majaribio.",
                  )}
                </li>
                <li>
                  {t(
                    "IP-PBX, room phones, intercoms and sensible analogue upgrades.",
                    "IP-PBX, simu za vyumbani, intercom na kuboresha simu za analogue kwa mpango.",
                  )}
                </li>
              </ul>
              <details className="ht-technical">
                <summary>
                  {t(
                    "Existing wiring, internet and hotel-software compatibility",
                    "Nyaya zilizopo, intaneti na uoanifu wa programu za hoteli",
                  )}
                </summary>
                <p>
                  {t(
                    "We inspect existing cabling, wired uplinks, power and coverage. Wi-Fi does not increase the speed purchased from your internet provider. PMS or room-status functions require confirmation of the exact PBX edition, firmware, interface, licences and hotel software; they are not included by default.",
                    "Tunakagua nyaya, miunganisho, umeme na maeneo ya mawimbi. Wi-Fi haiongezi kasi uliyonunua kwa mtoa intaneti. Kuunganisha PMS au taarifa za vyumba kunahitaji kuthibitisha toleo la PBX, firmware, interface, leseni na programu ya hoteli; hakujumuishwi moja kwa moja.",
                  )}
                </p>
                {visible("telephone-systems") ? (
                  <a
                    className="ht-textlink"
                    href={"/blog/hotel-analogue-phone-upgrade?lang=" + lang}
                  >
                    {t(
                      "Read: upgrading existing hotel room phones",
                      "Soma: kuboresha simu zilizopo hotelini",
                    )}{" "}
                    ↗
                  </a>
                ) : null}
              </details>
              {related([
                "networking",
                "telephone-systems",
                "catalogue-networking",
                "catalogue-telephony",
              ])}
              {action(
                t(
                  "Hotel Wi-Fi and telephone assessment",
                  "Tathmini ya Wi-Fi na simu za hoteli",
                ),
                t(
                  "Plan your guest connectivity",
                  "Panga mtandao na simu za hoteli",
                ),
              )}
            </div>
          </div>
        </section>
        <section
          id="comfort"
          className="ht-section ht-wrap ht-editorial ht-editorial-reverse"
          aria-labelledby="ht-comfort-title"
        >
          <div className="ht-copy">
            <p className="ht-kicker">
              {t(
                "03 / COMFORT BELONGS IN THE DESIGN",
                "03 / STAREHE HUANZA KWENYE USANIFU",
              )}
            </p>
            <h2 id="ht-comfort-title">
              {t("A good night’s stay.", "Malazi yenye starehe.")}
              <br />
              <em>{t("Carefully engineered.", "Yaliyopangwa kwa makini.")}</em>
            </h2>
            <p>
              {t(
                "Quietly considered cooling for rooms, restaurants and meeting spaces. We assess the cooling load, electrical supply, installation routes and service access before choosing a system.",
                "Viyoyozi vinavyopangwa kwa vyumba, migahawa na mikutano. Tunatathmini joto, umeme, njia za ufungaji na nafasi ya matengenezo kabla ya kuchagua mfumo.",
              )}
            </p>
            <div className="ht-options">
              {[
                [
                  "Single-split",
                  "Split ya chumba kimoja",
                  "One room and its matched outdoor unit, sized for actual use.",
                  "Chumba kimoja na kifaa chake cha nje, kulingana na matumizi.",
                ],
                [
                  "Multi-split",
                  "Multi-split",
                  "Several compatible indoor units share one outdoor unit. Check simultaneous loads, piping and combinations.",
                  "Vifaa kadhaa vya ndani hushiriki kifaa kimoja cha nje. Hakiki mizigo ya pamoja, mabomba na uoanifu.",
                ],
                [
                  "Commercial VRF",
                  "VRF ya majengo ya biashara",
                  "A more extensive refrigerant network with designed zoning and controls—not simply a larger multi-split.",
                  "Mtandao mpana wa refrigerant wenye kanda na vidhibiti vilivyosanifiwa; si multi-split kubwa tu.",
                ],
              ].map(([en, ki, body, kibody]) => (
                <details key={en}>
                  <summary>
                    {t(en, ki)} <span aria-hidden="true">↗</span>
                  </summary>
                  <p>{t(body, kibody)}</p>
                  {en === "Multi-split" && visible("air-conditioners") ? (
                    <a
                      className="ht-textlink"
                      href={
                        "/blog/multi-split-ac-for-tanzanian-buildings?lang=" +
                        lang
                      }
                    >
                      {t(
                        "Read our multi-room cooling guide",
                        "Soma mwongozo wa viyoyozi vya vyumba vingi",
                      )}{" "}
                      ↗
                    </a>
                  ) : null}
                </details>
              ))}
            </div>
            <p className="ht-fine">
              {t(
                "Gree · Hisense · LG. Wall-mounted, cassette and ducted options according to the selected system. Exact regional models, controls and capacities are confirmed in the quotation.",
                "Gree · Hisense · LG. Vifaa vya ukutani, cassette na ducted kulingana na mfumo. Modeli za soko husika, vidhibiti na uwezo huthibitishwa kwenye makadirio.",
              )}
            </p>
            {related(["air-conditioners", "catalogue-air-conditioning"])}
            {action(
              t(
                "Hotel cooling design or AC servicing",
                "Usanifu wa viyoyozi au matengenezo ya AC hotelini",
              ),
              t(
                "Discuss cooling & maintenance",
                "Jadili viyoyozi na matengenezo",
              ),
            )}
          </div>
          <figure className="ht-image ht-comfort-photo">
            <Image
              src="/images/hospitality/comfort-portrait-v2.webp"
              alt={t(
                "A comfortable guest room with discreet wall-mounted air conditioning and natural finishes",
                "Chumba chenye starehe, kiyoyozi cha ukutani na mapambo ya asili",
              )}
              width={1086}
              height={1448}
              sizes="(min-width:1484px) 606px, (max-width:760px) 89vw, 47vw"
            />
            <figcaption>
              {t(
                "From one room to a considered building system.",
                "Kutoka chumba kimoja hadi mfumo wa jengo.",
              )}
            </figcaption>
          </figure>
        </section>
        <section
          id="protection"
          className="ht-dark ht-section"
          aria-labelledby="ht-protection-title"
        >
          <div className="ht-wrap">
            <div className="ht-section-heading">
              <p className="ht-kicker">
                {t("04 / PROTECT THE EXPERIENCE", "04 / LINDA HUDUMA UNAZOTOA")}
              </p>
              <h2 id="ht-protection-title">
                {t("Behind the welcome.", "Nyuma ya mapokezi.")}
                <br />
                <em>
                  {t("A property that’s prepared.", "Eneo lililojiandaa.")}
                </em>
              </h2>
            </div>
            <div className="ht-protection-grid">
              <article>
                <span className="ht-small-number">
                  01 / {t("SECURITY", "ULINZI")}
                </span>
                <h3>
                  {t(
                    "Visible care. Respected privacy.",
                    "Ulinzi unaojali faragha.",
                  )}
                </h3>
                <p>
                  {t(
                    "CCTV for entrances, parking and suitable shared areas. Staff access control, intrusion alarms, intercoms and assessed gate or electric-fence protection.",
                    "CCTV kwenye milango, maegesho na maeneo ya pamoja yanayofaa. Udhibiti wa kuingia kwa wafanyakazi, tahadhari za uvamizi, intercom, mageti na uzio kwa tathmini.",
                  )}
                </p>
                <details className="ht-technical">
                  <summary>
                    {t(
                      "Privacy & system interfaces",
                      "Faragha na miunganisho ya mifumo",
                    )}
                  </summary>
                  <p>
                    {t(
                      "No surveillance inside guest rooms, private bathrooms or other private spaces. Camera views, retention and staff permissions need a clear policy. Integration between alarms, access and CCTV is checked model by model; a single universal platform is not assumed.",
                      "Hakuna uangalizi wa kamera ndani ya vyumba vya wageni, bafu binafsi au maeneo mengine ya faragha. Panga maeneo ya kamera, muda wa kuhifadhi na ruhusa za wafanyakazi. Uoanifu wa alarm, access control na CCTV huthibitishwa kwa kila modeli.",
                    )}
                  </p>
                </details>
                {related([
                  "cctv",
                  "access-control",
                  "electric-fence",
                  "gate-motors",
                  "hikvision",
                ])}
              </article>
              <article>
                <span className="ht-small-number">
                  02 / {t("CONTINUITY", "MWENDELEZO WA HUDUMA")}
                </span>
                <h3>
                  {t(
                    "Prioritize what must stay on.",
                    "Tanguliza vifaa muhimu.",
                  )}
                </h3>
                <p>
                  {t(
                    "Electrical installations, distribution boards, protection, earthing and testing. Generators, automatic changeover and correctly sized UPS/battery backup for reception, communications and security.",
                    "Ufungaji wa umeme, bodi za usambazaji, vifaa vya ulinzi, earthing na majaribio. Jenereta, changeover na UPS/betri zinazofaa kwa mapokezi, mawasiliano na ulinzi.",
                  )}
                </p>
                <details className="ht-technical">
                  <summary>
                    {t(
                      "Generator, UPS and solar have different jobs",
                      "Jenereta, UPS na sola zina majukumu tofauti",
                    )}
                  </summary>
                  <p>
                    {t(
                      "A generator changeover can involve an interruption; it does not replace a UPS. Define essential loads, motor starting, backup duration and safe transfer first. Solar PV, batteries and outdoor lighting are assessed against demand and site conditions—not a promise of unlimited or uninterrupted power.",
                      "Kubadilisha kwenda jenereta kunaweza kukatiza umeme; hakubadili kazi ya UPS. Tambua mizigo muhimu, kuanza kwa mota, muda wa akiba na uhamisho salama wa umeme. Sola, betri na taa za nje hutathminiwa kwa matumizi na hali ya eneo; si ahadi ya umeme usio na kikomo au kukatika.",
                    )}
                  </p>
                </details>
                {related([
                  "electrical-contracting",
                  "generators",
                  "power-backup",
                  "solar-panel-systems",
                ])}
              </article>
              <article>
                <span className="ht-small-number">
                  03 / {t("FIRE READINESS", "UTAYARI WA MOTO")}
                </span>
                <h3>
                  {t(
                    "Detection. Escape. Readiness.",
                    "Tahadhari. Njia za kutoka. Utayari.",
                  )}
                </h3>
                <p>
                  {t(
                    "Fire alarms and detection, risk-appropriate extinguishers, emergency lighting and exit signage. Include kitchens, sleeping accommodation, electrical and plant rooms in the assessment.",
                    "Utambuzi na tahadhari ya moto, vizima moto vinavyofaa, taa za dharura na alama za kutokea. Tathmini ijumuishwe jikoni, vyumba vya kulala, umeme na mitambo.",
                  )}
                </p>
                <details className="ht-technical">
                  <summary>
                    {t(
                      "Selection, inspection and preparedness",
                      "Uchaguzi, ukaguzi na maandalizi",
                    )}
                  </summary>
                  <p>
                    {t(
                      "Cooking oils, electrical equipment and ordinary combustible materials need different consideration. Equipment quantities and extinguisher types follow the assessed risks and applicable requirements. Plan inspection, maintenance and staff awareness without assuming certified training or statutory approval.",
                      "Mafuta ya kupikia, vifaa vya umeme na vitu vinavyowaka kawaida vina mahitaji tofauti. Idadi na aina ya vifaa hutegemea tathmini na masharti yanayotumika. Panga ukaguzi, matengenezo na uelewa wa wafanyakazi bila kudai mafunzo yaliyoidhinishwa au kibali cha mamlaka.",
                    )}
                  </p>
                </details>
                {related(["fire-alarm-systems", "catalogue-fire-safety", "advanced-fire"])}
              </article>
            </div>
            <div className="ht-dark-action">
              {action(
                t(
                  "Hospitality security, fire and essential power assessment",
                  "Tathmini ya ulinzi, moto na umeme muhimu hotelini",
                ),
                t("Assess the whole property", "Tathmini eneo lote"),
              )}
              <p>
                {t(
                  "One coordinated brief. Clear technical responsibilities for each system.",
                  "Mahitaji yaliyoratibiwa. Majukumu ya kiufundi yaliyo wazi kwa kila mfumo.",
                )}
              </p>
            </div>
          </div>
        </section>
        <section
          id="facilities"
          className="ht-section ht-wrap ht-facilities"
          aria-labelledby="ht-facilities-title"
        >
          <figure className="ht-image">
            <Image
              src="/images/air-conditioning/commercial-portrait-v2.webp"
              width={1086}
              height={1448}
              sizes="(max-width:760px) 89vw, 39vw"
              alt={t(
                "A well-appointed meeting room with ceiling cooling, daylight and a business discussion",
                "Chumba cha mkutano chenye mwanga wa asili, kiyoyozi cha dari na mazungumzo ya biashara",
              )}
            />
          </figure>
          <div className="ht-copy">
            <p className="ht-kicker">
              {t(
                "05 / SPACES THAT WORK FOR PEOPLE",
                "05 / MAENEO YANAYOWAFAA WATU",
              )}
            </p>
            <h2 id="ht-facilities-title">
              {t("Meet. Dine. Unwind.", "Kutana. Kula. Pumzika.")}
              <br />
              <em>{t("Make the space work.", "Eneo liendane na matumizi.")}</em>
            </h2>
            <p>
              {t(
                "Clear speech for a conference. Background music that allows conversation. Useful connectivity for meetings and a sound system suited to the room.",
                "Sauti inayoeleweka kwenye mkutano. Muziki wa taratibu unaoruhusu mazungumzo. Mtandao wa mikutano na mfumo wa sauti unaofaa chumba.",
              )}
            </p>
            <ul className="ht-checks">
              <li>
                {t(
                  "Microphones and loudspeakers selected for coverage and intelligibility.",
                  "Vipaza sauti na spika kwa usikivu na uelewa wa maneno.",
                )}
              </li>
              <li>
                {t(
                  "Independent audio zones for lounges, restaurants and event spaces.",
                  "Kanda tofauti za sauti kwa lounge, migahawa na hafla.",
                )}
              </li>
              <li>
                {t(
                  "Reception announcements and practical operator controls.",
                  "Matangazo ya mapokezi na vidhibiti rahisi kwa wahudumu.",
                )}
              </li>
            </ul>
            <p className="ht-fine">
              {t(
                "Commercial PA/background music is separate from a certified emergency voice-alarm design. Any emergency integration requires its own verified specification.",
                "PA na muziki wa kawaida ni tofauti na usanifu uliothibitishwa wa tahadhari ya dharura kwa sauti. Muunganisho wa dharura unahitaji maelekezo yake yaliyohakikiwa.",
              )}
            </p>
            {related(["pa-sound-systems", "networking", "air-conditioners"])}
            {action(
              t(
                "Hotel conference and audio systems",
                "Mifumo ya mikutano na sauti hotelini",
              ),
              t(
                "Plan a meeting or event space",
                "Panga sehemu ya mikutano au hafla",
              ),
            )}
          </div>
        </section>
        <section
          id="equipment"
          className="ht-sand ht-section"
          aria-labelledby="ht-equipment-title"
        >
          <div className="ht-wrap">
            <div className="ht-equipment-heading">
              <div>
                <p className="ht-kicker">
                  {t(
                    "EQUIPMENT WITH A PURPOSE",
                    "VIFAA VYENYE MAJUKUMU HALISI",
                  )}
                </p>
                <h2 id="ht-equipment-title">
                  {t("Chosen for the job.", "Vichaguliwe kwa kazi.")}
                  <br />
                  <em>
                    {t("Never just for the list.", "Si kuongeza orodha tu.")}
                  </em>
                </h2>
              </div>
              <p>
                {t(
                  "Explore existing BM catalogue references. Ask for equipment only or a complete installed quotation; current price, availability and exact combinations are confirmed before ordering.",
                  "Angalia rejea za katalogi ya BM. Omba vifaa pekee au makadirio ya ufungaji kamili; bei, upatikanaji na mchanganyiko wa vifaa huthibitishwa kabla ya kuagiza.",
                )}
              </p>
            </div>
            <div className="ht-equipment-grid">
              {equipment
                .filter((x) => visible(x.catalogue))
                .map(({ p, path, use }) => (
                  <article key={p.slug}>
                    <a
                      className="ht-device-photo"
                      href={`/catalogue/${path}/${p.slug}?lang=${lang}`}
                    >
                      <Image
                        src={p.images[0].src}
                        alt={t(
                          p.images[0].alt,
                          "Picha ya mtengenezaji: " + p.brand + " " + p.name,
                        )}
                        width={480}
                        height={360}
                        sizes="(max-width:760px) 80vw, 27vw"
                      />
                    </a>
                    <p className="ht-kicker">{p.brand}</p>
                    <h3>
                      <a href={`/catalogue/${path}/${p.slug}?lang=${lang}`}>
                        {p.name}
                      </a>
                    </h3>
                    <p>{use}</p>
                    <a
                      className="ht-textlink"
                      href={
                        hospitalityLinks(
                          lang,
                          t("Hospitality equipment — ", "Vifaa vya hoteli — ") +
                            p.brand +
                            " " +
                            p.name,
                          p.brand + " " + p.name,
                        ).quote
                      }
                    >
                      {t("Request current price", "Omba bei ya sasa")} ↗
                    </a>
                  </article>
                ))}
            </div>
            {related(
              [
                "catalogue-hikvision",
                "catalogue-networking",
                "catalogue-telephony",
                "catalogue-air-conditioning",
                "catalogue-fire-safety",
                "catalogue-centurion",
                "catalogue-zkteco",
              ],
              t(
                "Explore existing equipment catalogues",
                "Angalia katalogi zilizopo",
              ),
            )}
          </div>
        </section>
        <section
          id="properties"
          className="ht-section ht-wrap ht-property-types"
          aria-labelledby="ht-types-title"
        >
          <div>
            <p className="ht-kicker">
              {t(
                "DIFFERENT PROPERTIES. DIFFERENT PRIORITIES.",
                "MAENEO TOFAUTI. MAHITAJI TOFAUTI.",
              )}
            </p>
            <h2 id="ht-types-title">
              {t("Built around", "Tunaanza na")}
              <br />
              <em>{t("your kind of hospitality.", "aina ya huduma zako.")}</em>
            </h2>
            <p>
              {t(
                "From a guesthouse in Moshi to a lodge near Arusha or a coastal resort. We work from our Moshi and Arusha offices on projects across Tanzania.",
                "Iwe nyumba ya wageni Moshi, lodge karibu na Arusha au resort ya pwani. Tunahudumia miradi Tanzania kutoka ofisi zetu Moshi na Arusha.",
              )}
            </p>
          </div>
          <div className="ht-types">
            {[
              [
                "Hotels & business hotels",
                "Hoteli na hoteli za biashara",
                "Room phones, guest/staff Wi-Fi, access, cooling and reception continuity.",
                "Simu za vyumba, Wi-Fi ya wageni/wafanyakazi, udhibiti wa kuingia, viyoyozi na umeme wa mapokezi.",
              ],
              [
                "Safari lodges & camps",
                "Lodge na kambi za safari",
                "Distributed buildings, outdoor links, discreet security and assessed remote power.",
                "Majengo yaliyotawanyika, mtandao wa nje, ulinzi usiozidi na tathmini ya umeme maeneo ya mbali.",
              ],
              [
                "Resorts",
                "Resort",
                "Larger grounds, shared facilities, multiple audio/network zones and maintainable infrastructure.",
                "Maeneo makubwa, huduma za pamoja, kanda za sauti/mtandao na miundombinu inayofikika kwa matengenezo.",
              ],
              [
                "Guesthouses",
                "Nyumba za wageni",
                "Practical room-by-room upgrades and care for existing wiring and equipment.",
                "Uboreshaji wa vyumba kwa awamu na kuzingatia nyaya na vifaa vilivyopo.",
              ],
              [
                "Serviced apartments",
                "Apartments za malazi",
                "Independent room control, privacy, useful communications and clear system ownership.",
                "Vidhibiti vya vyumba, faragha, mawasiliano na uwajibikaji ulio wazi wa mifumo.",
              ],
              [
                "Conference & event facilities",
                "Maeneo ya mikutano na hafla",
                "Occupancy-led cooling, speech intelligibility, event connectivity and electrical demand.",
                "Viyoyozi kulingana na watu, sauti inayoeleweka, mtandao wa hafla na mahitaji ya umeme.",
              ],
            ].map(([en, ki, body, kibody]) => (
              <details key={en}>
                <summary>
                  {t(en, ki)} <span aria-hidden="true">+</span>
                </summary>
                <p>{t(body, kibody)}</p>
                {action(
                  t(
                    en + " engineering assessment",
                    "Tathmini ya mifumo — " + ki,
                  ),
                  t("Discuss this property type", "Jadili aina hii ya eneo"),
                )}
              </details>
            ))}
          </div>
        </section>
        <section
          id="care"
          className="ht-care ht-section"
          aria-labelledby="ht-care-title"
        >
          <div className="ht-wrap ht-editorial">
            <figure className="ht-image">
              <Image
                src="/images/air-conditioning/maintenance-portrait-v2.webp"
                width={1086}
                height={1448}
                sizes="(max-width:760px) 89vw, 45vw"
                alt={t(
                  "A technician inspecting installed air-conditioning equipment during a planned service visit",
                  "Fundi akikagua kifaa cha kiyoyozi wakati wa matengenezo yaliyopangwa",
                )}
              />
            </figure>
            <div className="ht-copy">
              <p className="ht-kicker">
                {t(
                  "06 / ALREADY OPEN? BUILDING SOMETHING NEW?",
                  "06 / UNAENDELEA NA HUDUMA? UNAJENGA?",
                )}
              </p>
              <h2 id="ht-care-title">
                {t("Care beyond", "Huduma zaidi ya")}
                <br />
                <em>{t("the installation.", "ufungaji.")}</em>
              </h2>
              <p>
                {t(
                  "A new opening needs coordinated routes and commissioning. An operating hotel needs a careful upgrade plan that respects guests, working hours and existing systems.",
                  "Hoteli mpya inahitaji njia za vifaa zilizoratibiwa na majaribio ya kukabidhi. Hoteli inayofanya kazi inahitaji mpango wa maboresho unaozingatia wageni, muda wa kazi na mifumo iliyopo.",
                )}
              </p>
              <details className="ht-technical" open>
                <summary>
                  {t(
                    "Planned maintenance & fault reporting",
                    "Matengenezo yaliyopangwa na taarifa za hitilafu",
                  )}
                </summary>
                <p>
                  {t(
                    "AC servicing; CCTV and access checks; gate/fence servicing; network troubleshooting; electrical inspection; generator and backup-power checks. Record equipment, faults, priorities and a practical maintenance plan. Response arrangements and scope are agreed—not a blanket SLA promise.",
                    "Matengenezo ya AC; ukaguzi wa CCTV na access control; mageti/uzio; kutatua hitilafu za mtandao; ukaguzi wa umeme; jenereta na umeme wa akiba. Rekodi vifaa, hitilafu, vipaumbele na ratiba. Muda na namna ya huduma hukubaliwa, si ahadi ya jumla ya SLA.",
                  )}
                </p>
              </details>
              <details className="ht-technical">
                <summary>
                  {t(
                    "Before walls and ceilings are finished",
                    "Kabla ya kumalizia kuta na dari",
                  )}
                </summary>
                <p>
                  {t(
                    "Coordinate conduits, CAT6/fibre routes, power circuits, cooling pipework, fire-system paths and safe service access early. Document what is installed, tested and handed over, with manufacturer-compatible interfaces specified separately.",
                    "Ratibu mabomba ya nyaya, CAT6/fibre, saketi za umeme, mabomba ya AC, mfumo wa moto na nafasi za matengenezo mapema. Andika kilichofungwa, kujaribiwa na kukabidhiwa; miunganisho inayooana iwekwe wazi.",
                  )}
                </p>
              </details>
              {action(
                t(
                  "Hospitality maintenance or new-build coordination",
                  "Matengenezo ya hoteli au uratibu wa ujenzi mpya",
                ),
                t(
                  "Arrange a technical assessment",
                  "Panga tathmini ya kiufundi",
                ),
              )}
            </div>
          </div>
        </section>
        <section
          id="hospitality-quotation"
          className="ht-section ht-wrap ht-quotation"
          aria-labelledby="ht-quote-title"
        >
          <div>
            <p className="ht-kicker">
              {t("LET’S PLAN A BETTER STAY", "TUPANGE HUDUMA BORA ZA MALAZI")}
            </p>
            <h2 id="ht-quote-title">
              {t("Tell us about", "Tueleze kuhusu")}
              <br />
              <em>{t("your property.", "eneo lako.")}</em>
            </h2>
            <p>
              {t(
                "Share the property type, location, approximate room count and the systems you need. We’ll help define a practical scope for supply, installation, upgrades or maintenance.",
                "Tueleze aina ya eneo, mahali, idadi ya vyumba na mifumo unayohitaji. Tutasaidia kupanga ugavi, ufungaji, maboresho au matengenezo yanayofaa.",
              )}
            </p>
          </div>
          <div className="ht-quotation-actions">
            <a className="ht-button" href={links.survey}>
              {t(
                "Request a hospitality site survey",
                "Omba tathmini ya hoteli",
              )}{" "}
              ↗
            </a>
            <a className="ht-outline" href={links.quote}>
              {t("Request a quotation", "Omba makadirio")} ↗
            </a>
            <div className="ht-contact-links">
              <a href={links.whatsapp}>WhatsApp ↗</a>
              <a href={links.call}>{t("Call our team", "Piga simu")} ↗</a>
            </div>
            <p className="ht-fine">
              {t(
                "Your requirements stay editable. Equipment, compatibility, price and delivery scope are confirmed in your quotation.",
                "Unaweza kuhariri mahitaji yako. Vifaa, uoanifu, bei na wigo wa huduma huthibitishwa kwenye makadirio.",
              )}
            </p>
          </div>
        </section>
      <MaintenanceReference lang={lang}/>
      </main>
      <Footer lang={lang} />
    </>
  );
}
