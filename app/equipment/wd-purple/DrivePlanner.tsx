"use client";

import { useState } from "react";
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

export default function DrivePlanner({
  lang,
  initial,
}: {
  lang: Language;
  initial: Choice;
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
            {sw ? "Mfano" : "Reference"} · {drive.model}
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
  );
}
