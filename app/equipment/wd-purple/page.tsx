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

export default async function StoragePage({ searchParams }: Props) {
  if (!(await getPublicService("cctv"))) notFound();
  const params = await searchParams;
  const sw = params.lang === "sw";
  const lang = sw ? "sw" : "en";
  const links = storageLinks(lang);
  const initial = selection(params);
  const scenarios = sw
    ? [
        [
          "Unaona picha za moja kwa moja tu?",
          "Tunakagua ratiba ya kurekodi na hali ya diski, kisha tunajaribu kutazama video zilizorekodiwa na kila kamera.",
        ],
        [
          "Kinasa video kinalia au kinaonyesha “HDD Error”?",
          "Tunakagua diski na nyaya zake kabla ya kupendekeza diski mpya. Kama unahitaji video za zamani, usifomati diski.",
        ],
        [
          "Hupati video ya tukio la wiki iliyopita?",
          "Tunaangalia video zinakaa kwa muda gani kabla ya kufutwa. Tunakushauri kama kubadili mipangilio kunatosha au unahitaji diski kubwa zaidi.",
        ],
        [
          "Unaongeza kamera au unafunga mfumo mpya?",
          "Tunakadiria nafasi unayohitaji na kuhakiki uwezo wa DVR au NVR yako. Nunua diski pekee au tukufungie na kuhakikisha unaweza kurekodi na kutazama video.",
        ],
      ]
    : [
        [
          "Live pictures but no playback?",
          "We check the recording schedule and drive status, then try playing back footage from each camera.",
        ],
        [
          "Recorder beeping or showing “HDD Error”?",
          "We check the drive and its connections before recommending a replacement. If you need older footage, leave the drive unformatted.",
        ],
        [
          "Can’t replay last week’s incident?",
          "We check how soon new recordings overwrite older ones and whether changing the settings or adding storage would help.",
        ],
        [
          "Adding cameras or fitting a new system?",
          "We calculate the space you need and check your recorder’s limits. Buy the drive alone or have us fit it and test recording and playback.",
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
              WD Purple · {sw ? "Diski za CCTV" : "CCTV hard drives"}
            </p>
            <h1>
              {sw ? "Kamera zako zinafanya kazi." : "Your cameras are working."}{" "}
              <em>{sw ? "Je, zinarekodi?" : "But are they recording?"}</em>
            </h1>
            <p>
              {sw
                ? "Kama huwezi kutazama video za jana, tunakagua DVR au NVR yako. Pia tunauza, tunafunga na kubadili diski za WD Purple."
                : "If you can’t play back yesterday’s footage, we’ll check your DVR or NVR. We supply, fit and replace WD Purple hard drives."}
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
                ? "Video zinakaa siku tatu tu? Chagua idadi ya kamera na kasi ya kurekodi, kisha linganisha diski. Makadirio haya ni ya kurekodi saa 24 kwa siku."
                : "Only getting three days of footage? Set your camera count and average bitrate, then compare drive sizes for continuous recording."}
            </p>
          </div>
          <DrivePlanner
            key={[lang, initial.drive.gb, initial.cameras, initial.mbps].join(
              "-",
            )}
            lang={lang}
            initial={initial}
          >
            <details>
              <summary>
                {sw
                  ? "WD Purple au WD Purple Pro?"
                  : "WD Purple or WD Purple Pro?"}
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
          </DrivePlanner>
        </section>
        <section className="wd-service">
          <div className="wd-wrap">
            <div className="wd-scene">
              <picture>
                {/* The desktop image fills the height of the recorder checks, including on narrow tablets. */}
                <source
                  type="image/webp"
                  sizes="(max-width:760px) 89vw, 1440px"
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
                {sw ? "Ukaguzi wa DVR na NVR" : "DVR & NVR checks"}
              </p>
              <h2>
                {sw ? (
                  <>
                    Unahitaji <em>diski mpya?</em>
                  </>
                ) : (
                  <>
                    Do you need <em>a new drive?</em>
                  </>
                )}
              </h2>
              {scenarios.map(([title, body], i) => (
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
