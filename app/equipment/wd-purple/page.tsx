import Image from "next/image";
import { notFound } from "next/navigation";
import type { Language } from "@/lib/i18n/config";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ServiceJsonLd } from "@/components/seo/ServiceJsonLd";
import { navigationHref } from "@/lib/navigation/href";
import { pageMetadata } from "@/lib/seo";
import { getPublicService } from "@/lib/services";
import {
  selection,
  storageGuide,
  storageLinks,
  storagePath,
  type StorageParams,
} from "@/lib/wd-purple";
import DrivePlanner from "./DrivePlanner";
import "./storage.css";

type Props = { searchParams: Promise<StorageParams> };
const scene = "/assets/cctv-commercial/equipment";
const meta: Record<Language, [string, string]> = {
  en: [
    "WD Purple CCTV Hard Drives & Installation",
    "Buy or replace a Western Digital surveillance hard drive in Tanzania. Estimate recording time, check DVR or NVR compatibility and ask for a supply or installation price.",
  ],
  sw: [
    "Diski za CCTV za WD Purple na Ufungaji",
    "Nunua au badili diski ya Western Digital kwa kamera za CCTV Tanzania. Kadiria muda wa kuhifadhi video na uombe bei ya diski pekee au pamoja na ufungaji.",
  ],
};

export async function generateMetadata({ searchParams }: Props) {
  if (!(await getPublicService("cctv")))
    return { robots: { index: false, follow: false } };
  const lang = (await searchParams).lang === "sw" ? "sw" : "en";
  const m = pageMetadata(storagePath, lang, meta[lang]);
  const images = [scene + "-1440.webp"];
  return {
    ...m,
    openGraph: { ...m.openGraph, images },
    twitter: { ...m.twitter, images },
  };
}

function Gallery({ sw }: { sw: boolean }) {
  const photos = [
    [
      "side",
      sw ? "Pembeni" : "Angle",
      sw
        ? "Diski ya WD Purple ya TB 2 ikionekana kwa pembeni"
        : "Angled view of the 2 TB WD Purple sample",
    ],
    [
      "label",
      sw ? "Lebo" : "Label",
      sw
        ? "Lebo ya diski ya TB 2 yenye masharti ya soko la China"
        : "2 TB sample label with China-only sale and warranty terms",
    ],
    [
      "sata",
      sw ? "Viunganishi" : "Connectors",
      sw
        ? "Sehemu ya chini ya diski ikionyesha viunganishi vya SATA"
        : "Underside showing the SATA power and data connectors",
    ],
  ];
  return (
    <figure className="wd-gallery">
      <fieldset>
        <legend className="wd-sr">
          {sw ? "Chagua picha ya diski" : "Choose a drive view"}
        </legend>
        <div className="wd-views">
          {photos.map(([key, title, alt], i) => (
            <label key={key}>
              <input
                type="radio"
                name="view"
                defaultChecked={i === 0}
                aria-label={title}
              />
              <span>{title}</span>
              <Image
                src={"/images/wd-purple/" + key + ".webp"}
                alt={alt}
                width={960}
                height={960}
                unoptimized
                loading="lazy"
              />
            </label>
          ))}
        </div>
      </fieldset>
      <figcaption>
        {sw
          ? "Picha ya mfano wa TB 2 kwa soko la China pekee. Modeli na dhamana kwenye lebo hii hazihusu diski zote tunazouza Tanzania."
          : "2 TB sample for the Chinese market. Its label and China-only warranty do not describe the drive quoted for Tanzania."}
      </figcaption>
      <details>
        <summary>
          {sw ? "WD Purple au WD Purple Pro?" : "WD Purple or WD Purple Pro?"}
        </summary>
        <p>
          {sw
            ? "WD Purple inafaa kwa DVR na NVR za kawaida. Kwa mifumo yenye kamera nyingi au uchambuzi wa video, tunakagua kama WD Purple Pro inafaa. Usichague kwa ukubwa wa diski pekee."
            : "WD Purple is designed for everyday DVR and NVR recording. For heavier workloads or video analytics, we check whether your recorder supports WD Purple Pro. Capacity alone cannot establish compatibility."}
        </p>
      </details>
      <details>
        <summary>
          {sw
            ? "Umeona diski Amazon au eBay?"
            : "Comparing a drive on Amazon or eBay?"}
        </summary>
        <p>
          {sw
            ? "Angalia namba ya modeli, nchi ambako dhamana inatumika na kama diski ni mpya, imetumika au imekarabatiwa. Tuma namba ya modeli tukusaidie kuilinganisha na kinasa video chako."
            : "Check the model number, warranty region and whether the disk is new, used or refurbished. Send us the model number to compare it with your recorder before ordering."}
        </p>
      </details>
    </figure>
  );
}

export default async function StoragePage({ searchParams }: Props) {
  if (!(await getPublicService("cctv"))) notFound();
  const params = await searchParams;
  const sw = params.lang === "sw";
  const lang = sw ? "sw" : "en";
  const links = storageLinks(lang);
  const initial = selection(params);
  const steps = sw
    ? [
        [
          "Nunua diski pekee",
          "Tuma modeli ya DVR au NVR na idadi ya diski. Tutaangalia nafasi zilizopo na ukubwa wa diski unaokubalika kwa kila nafasi.",
        ],
        [
          "Ongeza muda wa kuhifadhi video",
          "Taja idadi ya kamera na siku unazohitaji. Tutalinganisha uwezo wa diski na mipangilio ya kurekodi kabla ya kupendekeza diski mpya.",
        ],
        [
          "Badili diski yenye hitilafu",
          "Kama video za zamani ni muhimu, usifomati diski. Tujulishe kabla ya kuibadili. Baada ya ufungaji tunajaribu kurekodi na kutazama video.",
        ],
      ]
    : [
        [
          "Buy just the drive",
          "Send the DVR or NVR model and quantity. We check how many bays are available and how much storage each one supports.",
        ],
        [
          "Keep more days of footage",
          "Tell us how many cameras you have and how far back you need to see. We check the recording settings before recommending an upgrade.",
        ],
        [
          "Replace a faulty disk",
          "If you need older footage, leave the disk unformatted and tell us before replacement. After fitting the new drive we test recording and playback.",
        ],
      ];

  return (
    <>
      <Header lang={lang} />
      <main id="main" className="premium-main wd-page">
        <ServiceJsonLd
          path={storagePath}
          lang={lang}
          name={meta[lang][0]}
          description={meta[lang][1]}
        />
        <Breadcrumbs id="wd-purple" lang={lang} />
        <section className="wd-hero">
          <picture>
            <source
              type="image/webp"
              sizes="(max-width:760px) 100vw, 68vw"
              srcSet={[640, 960, 1440]
                .map((w) => scene + "-" + w + ".webp " + w + "w")
                .join(", ")}
            />
            <Image
              src={scene + "-960.webp"}
              alt={
                sw
                  ? "Kamera, kinasa video na diski ya CCTV"
                  : "CCTV cameras, recorder and hard drive"
              }
              width={960}
              height={540}
              unoptimized
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <div className="wd-wrap">
            <p className="wd-kicker">
              Western Digital ·{" "}
              {sw ? "Mauzo na ufungaji" : "Supply & installation"}
            </p>
            <h1>
              WD Purple <em>{sw ? "Diski za CCTV" : "CCTV hard drives"}</em>
            </h1>
            <p>
              {sw
                ? "Unahitaji kutazama video za wiki iliyopita au mwezi mzima? Tunakusaidia kuchagua, kufunga na kubadili diski ya DVR au NVR yako."
                : "Need to see last week’s footage, or the whole month? We supply, fit and replace surveillance drives for your DVR or NVR."}
            </p>
            <div className="wd-actions">
              <a className="wd-button" href="#choose">
                {sw ? "Chagua diski" : "Choose a drive"}{" "}
                <span aria-hidden="true">↓</span>
              </a>
              <a className="wd-link" href={links.survey}>
                {sw ? "Omba ukaguzi" : "Check my recorder"}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
        <section id="choose" className="wd-wrap wd-choose">
          <div className="wd-intro">
            <p className="wd-kicker">
              {sw ? "Kadiria muda wa kurekodi" : "Recording planner"}
            </p>
            <h2>
              {sw ? (
                <>
                  Video za <em>siku ngapi?</em>
                </>
              ) : (
                <>
                  How far back <em>can you see?</em>
                </>
              )}
            </h2>
            <p>
              {sw
                ? "Chagua uwezo wa diski, idadi ya kamera na kasi ya kurekodi video. Makadirio haya ni ya kamera zinazorekodi saa 24 kwa siku."
                : "Choose a drive size, camera count and average bitrate to estimate how many days of continuous video one disk could hold."}
            </p>
          </div>
          <Gallery sw={sw} />
          <DrivePlanner
            key={[lang, initial.drive.gb, initial.cameras, initial.mbps].join(
              "-",
            )}
            lang={lang}
            initial={initial}
          />
        </section>
        <section className="wd-service">
          <div className="wd-wrap">
            <div className="wd-scene">
              <picture>
                <source
                  type="image/webp"
                  sizes="(max-width:760px) 100vw, 44vw"
                  srcSet="/assets/cctv-applications/shop-640.webp 640w, /assets/cctv-applications/shop-960.webp 960w, /assets/cctv-applications/shop-1440.webp 1440w"
                />
                <Image
                  src="/assets/cctv-applications/shop-960.webp"
                  alt={
                    sw
                      ? "Kamera ya CCTV ndani ya duka"
                      : "CCTV camera overlooking a shop counter"
                  }
                  width={960}
                  height={640}
                  unoptimized
                  loading="lazy"
                />
              </picture>
              <div aria-hidden="true" className="wd-playback">
                <span>08:00</span>
                <i />
                <span>18:00</span>
              </div>
            </div>
            <div>
              <p className="wd-kicker">
                {sw ? "Huduma za CCTV" : "Recorder services"}
              </p>
              <h2>
                {sw ? (
                  <>
                    Diski mpya au <em>matengenezo?</em>
                  </>
                ) : (
                  <>
                    New system or <em>replacement?</em>
                  </>
                )}
              </h2>
              {steps.map(([title, body], i) => (
                <div key={title} className="wd-step">
                  <span aria-hidden="true">0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
              <a
                className="wd-link"
                href={navigationHref("/blog/" + storageGuide, lang)}
              >
                {sw
                  ? "Soma mwongozo wa kuhifadhi video"
                  : "Read the CCTV storage guide"}{" "}
                ↗
              </a>
            </div>
          </div>
        </section>
        <section className="wd-end">
          <div className="wd-wrap">
            <div>
              <p className="wd-kicker">Moshi · Arusha · Tanzania</p>
              <h2>
                {sw ? (
                  <>
                    Hujui diski <em>inayofaa?</em>
                  </>
                ) : (
                  <>
                    Unsure which <em>drive fits?</em>
                  </>
                )}
              </h2>
              <p>
                {sw
                  ? "Tuma namba ya modeli ya kinasa video, idadi ya kamera na siku unazotaka kuhifadhi video. Usitume nywila au video zako."
                  : "Share your recorder model, camera count and target number of days. No passwords or private recordings needed."}
              </p>
            </div>
            <div className="wd-end-links">
              <a className="wd-button" href={links.install}>
                {sw ? "Omba bei pamoja na ufungaji" : "Get an installed quote"}{" "}
                ↗
              </a>
              <a className="wd-link" href={links.whatsapp}>
                {sw ? "Uliza kupitia WhatsApp" : "Ask on WhatsApp"} ↗
              </a>
              <a
                className="wd-link"
                href={navigationHref("/services/cctv", lang)}
              >
                {sw ? "Ufungaji wa mfumo wa CCTV" : "Explore CCTV installation"}{" "}
                ↗
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
