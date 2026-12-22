"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { Language } from "@/lib/i18n/config";
import {
  bitrates,
  cameraCounts,
  drives,
  retention,
  selection,
  sizeLabel,
  storageLinks,
  storagePath,
} from "@/lib/wd-purple";

type Choice = ReturnType<typeof selection>;

function Gallery({ sw, drive }: { sw: boolean; drive: Choice["drive"] }) {
  const size = sizeLabel(drive.gb);
  const item = drive.family + " " + size;
  const drawing = drive.gb === 20000;
  const main = [
    String(drive.gb),
    size,
    drawing
      ? sw
        ? "Mchoro wa kiufundi wa WD Purple Pro PR20 ya TB 20"
        : "WD Purple Pro PR20 technical illustration for 20 TB"
      : sw
        ? "Diski ya CCTV ya " + item
        : item + " surveillance hard drive",
  ];
  const photos =
    drive.gb === 2000
      ? [
          [
            "side",
            sw ? "Diski" : "Drive",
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
          [main[0], sw ? "Picha ya WD" : "WD image", main[2]],
        ]
      : [main];
  return (
    <>
      {photos.length === 1 ? (
        <div className="wd-views wd-single">
          <Image
            key={drive.gb}
            src={"/images/wd-purple/" + main[0] + ".webp"}
            alt={main[2]}
            width={960}
            height={960}
            unoptimized
            loading="lazy"
          />
          <span>
            {drive.family}
            <strong>{size}</strong>
          </span>
        </div>
      ) : (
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
      )}
      <figcaption>
        {drive.gb === 2000
          ? sw
            ? "Lebo ya diski hii ya TB 2 inaonyesha kuwa mauzo na dhamana ni kwa China pekee. Tutathibitisha modeli na masharti ya dhamana kwa Tanzania tunapokupa bei."
            : "This 2 TB sample is labelled for sale and warranty in China only. We’ll confirm the exact model and warranty terms for Tanzania in your quote."
          : drawing
            ? sw
              ? "Mchoro wa kiufundi wa WD Purple Pro PR20 kutoka Western Digital. Tutathibitisha modeli ya TB 20 kabla ya kuagiza."
              : "Western Digital’s technical drawing of the PR20. We’ll confirm the 20 TB model before ordering."
            : sw
              ? "Mfano wa " +
                item +
                ". Lebo inaweza kutofautiana kulingana na modeli. Tutathibitisha modeli tunapokupa bei."
              : item +
                " capacity reference. Labels vary by model. We’ll confirm the exact drive in your quote."}
      </figcaption>
    </>
  );
}

export default function DrivePlanner({
  lang,
  initial,
  children,
}: {
  lang: Language;
  initial: Choice;
  children: ReactNode;
}) {
  const [choice, setChoice] = useState(initial);
  const { drive, cameras, mbps } = choice;
  const sw = lang === "sw";
  const links = storageLinks(lang, drive);
  const size = sizeLabel(drive.gb);
  const hint =
    drive.gb === 500
      ? sw
        ? "Modeli ya zamani. Tutaangalia kama inapatikana au kupendekeza mbadala."
        : "Older model. Ask us to check availability or suggest a replacement."
      : drive.gb === 20000
        ? sw
          ? "Hii ni familia ya diski. Tuthibitishe modeli na upatikanaji kabla ya kuagiza."
          : "Family reference. We’ll confirm the exact model and sourcing before you order."
        : sw
          ? "Tuthibitishe modeli ya kinasa video na uwezo wa kila nafasi ya diski."
          : "Check the recorder model and its capacity limit per drive bay.";

  return (
    <>
      <figure className="wd-gallery">
        <Gallery key={drive.gb} sw={sw} drive={drive} />
        {children}
      </figure>
      <div className="wd-planner">
        <form action={storagePath + "#choose"} method="get">
          {sw && <input type="hidden" name="lang" value="sw" />}
          <fieldset>
            <legend>{sw ? "Uwezo wa diski moja" : "Capacity per drive"}</legend>
            <div className="wd-sizes">
              {drives.map((d) => (
                <label key={d.gb}>
                  <input
                    type="radio"
                    name="gb"
                    value={d.gb}
                    checked={drive.gb === d.gb}
                    onChange={() => setChoice({ ...choice, drive: d })}
                  />
                  <span>{sizeLabel(d.gb)}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="wd-match" aria-live="polite">
            <strong>
              {drive.family} · {size}
            </strong>
            <span>
              {sw ? "Mfano" : "Example"} · {drive.model}
            </span>
            <p>{hint}</p>
          </div>
          <div className="wd-meter">
            <div className="wd-inputs">
              <label>
                {sw ? "Idadi ya kamera" : "Cameras"}
                <select
                  name="cameras"
                  value={cameras}
                  onChange={(e) =>
                    setChoice({ ...choice, cameras: Number(e.target.value) })
                  }
                >
                  {cameraCounts.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {sw ? "Kasi kwa kila kamera" : "Average per camera"}
                <select
                  name="mbps"
                  value={mbps}
                  onChange={(e) =>
                    setChoice({ ...choice, mbps: Number(e.target.value) })
                  }
                >
                  {bitrates.map((n) => (
                    <option key={n} value={n}>
                      {n} Mbps
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <noscript>
              <button type="submit">
                {sw ? "Tumia chaguo langu" : "Apply my selection"}
              </button>
            </noscript>
            <div className="wd-reading">
              <span>
                {sw ? "Makadirio ya muda wa video" : "Estimated recording time"}
              </span>
              <output aria-live="polite">
                {retention(drive.gb, cameras, mbps, lang)}
              </output>
            </div>
            <details>
              <summary>
                {sw
                  ? "Hesabu hii inamaanisha nini?"
                  : "What does this estimate include?"}
              </summary>
              <p>
                {sw
                  ? "Haya ni makadirio ya kurekodi video saa 24 kwa siku. Kwa kila Mbps 1, kamera hutumia takriban GB 10.8 kwa siku. Angalia wastani wa kasi ya video kwenye DVR au NVR yako. Sauti, nafasi ya mfumo na mabadiliko ya kasi huathiri muda halisi."
                  : "Continuous video for 24 hours a day uses about 10.8 GB per Mbps each day. Use the average recording bitrate shown on your DVR or NVR. This estimate assumes the full drive is available for video. Audio, system space and changes in bitrate affect the actual time."}
              </p>
            </details>
          </div>
        </form>
        <div className="wd-actions">
          <a className="wd-button" href={links.supply}>
            {sw ? "Omba bei ya " : "Request price for "}
            {size} <span aria-hidden="true">↗</span>
          </a>
          <a className="wd-link" href={links.install}>
            {sw ? "Bei pamoja na ufungaji" : "Include installation"}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="wd-fine">
          {sw
            ? "Tutathibitisha modeli, hali ya diski, upatikanaji na masharti ya dhamana kwa Tanzania tunapokupa bei."
            : "We confirm the exact drive, condition, availability and warranty terms for Tanzania in your quotation."}
        </p>
      </div>
    </>
  );
}
