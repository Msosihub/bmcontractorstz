import Image from "next/image";
import type { Language } from "@/lib/i18n/config";
import { advancedCataloguePath, advancedProducts } from "@/lib/catalogue/advanced";
import { advancedEnquiry } from "./content";

const tracks = [
  {
    id: "standalone", model: "axisgo", intent: "system",
    en: {
      title: "One building", description: "Start with AxisGo",
      summary: "A standalone, single-loop panel is a starting point when the site needs one control point. The device schedule and operating plan determine the fit.",
      inputs: ["Floor plan and building use", "Device schedule or outline scope", "Wired, wireless or hybrid constraints"],
      diagram: ["Addressable devices", "AxisGo panel", "Local notification"],
    },
    sw: {
      title: "Jengo moja", description: "Anza na AxisGo",
      summary: "Paneli inayojitegemea yenye loop moja inaweza kufaa kwa jengo linalohitaji sehemu moja ya udhibiti. Orodha ya vifaa na mpango wa uendeshaji husaidia kuthibitisha chaguo.",
      inputs: ["Ramani na matumizi ya jengo", "Orodha ya vifaa au muhtasari wa kazi", "Masharti ya kutumia waya, mawimbi au vyote"],
      diagram: ["Vifaa vyenye anwani", "Paneli ya AxisGo", "Tahadhari ndani ya jengo"],
    },
  },
  {
    id: "networked", model: "axis-en", intent: "system",
    en: {
      title: "Connected buildings", description: "Start with Axis EN",
      summary: "For a campus or a complex building, assess where the panels, staffed control points and any approved building interfaces belong.",
      inputs: ["Site plan and building list", "Staffed monitoring locations", "Alarm strategy and interface requirements"],
      diagram: ["Local Axis EN panels", "Shared event information", "Staffed monitoring"],
    },
    sw: {
      title: "Majengo yaliyounganishwa", description: "Anza na Axis EN",
      summary: "Kwa kampasi au jengo lenye mifumo mingi, tathmini maeneo ya paneli, sehemu zenye wahudumu na viunganishi vya jengo vilivyoidhinishwa.",
      inputs: ["Ramani ya eneo na orodha ya majengo", "Sehemu zenye wahudumu wa ufuatiliaji", "Mpango wa tahadhari na mahitaji ya viunganishi"],
      diagram: ["Paneli za Axis EN", "Taarifa za pamoja", "Ufuatiliaji wa wahudumu"],
    },
  },
  {
    id: "upgrade", model: "mxpro-5", intent: "upgrade",
    en: {
      title: "Existing system", description: "Survey the installed equipment",
      summary: "Identify the panel generation and detector protocol before pricing a change. A documented review helps determine what can be retained.",
      inputs: ["Existing panel and device model numbers", "Available drawings and service history", "Areas to retain, extend or modernize"],
      diagram: ["Installed panel and devices", "Compatibility review", "Phased work proposal"],
    },
    sw: {
      title: "Mfumo uliopo", description: "Kagua vifaa vilivyofungwa",
      summary: "Baini kizazi cha paneli na itifaki ya vitambuzi kabla ya kupanga gharama za mabadiliko. Tathmini iliyoandikwa husaidia kubaini vifaa vinavyoweza kubaki.",
      inputs: ["Modeli za paneli na vifaa vilivyopo", "Michoro na historia ya matengenezo", "Maeneo ya kubaki, kupanuliwa au kuboreshwa"],
      diagram: ["Paneli na vifaa vilivyopo", "Ukaguzi wa uoanifu", "Pendekezo la kazi kwa awamu"],
    },
  },
] as const;

export function ProjectWorkbench({ lang }: { lang: Language }) {
  const sw = lang === "sw";
  return (
    <fieldset className="adv-workbench">
      <legend className="sr-only">{sw ? "Chagua aina ya mradi" : "Choose a project type"}</legend>
      <div className="adv-workbench-options">
        {tracks.map((track, index) => (
          <label className="adv-track-option" key={track.id}>
            <input type="radio" name="advanced-project" value={track.id} defaultChecked={index === 0} />
            <span>{track[lang].title}</span>
          </label>
        ))}
      </div>
      {tracks.map((track) => {
        const item = advancedProducts.find(({ slug }) => slug === track.model)!;
        const image = item.images[0];
        const copy = track[lang];
        const selectedModel = track.intent === "upgrade" ? "" : item.name;
        return (
          <div className="adv-track-panel" data-track={track.id} key={track.id}>
            <div className="adv-track-illustration">
              <div className="adv-track-photo">
                {image && <Image src={image.src} width={450} height={450} unoptimized alt={sw ? image.altSw ?? image.alt : image.alt} />}
                <p>{track.intent === "upgrade" ? (sw ? "Mfano wa paneli · MxPro 5" : "Reference panel · MxPro 5") : item.name}</p>
              </div>
              <ol className="adv-track-flow" aria-label={sw ? "Muhtasari wa hatua" : "Process overview"}>
                {copy.diagram.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </div>
            <div className="adv-track-copy">
              <h3>{copy.description}</h3>
              <p>{copy.summary}</p>
              <h4>{sw ? "Andaa taarifa hizi" : "What to bring to the survey"}</h4>
              <ul>{copy.inputs.map((input) => <li key={input}>{input}</li>)}</ul>
              <div className="adv-actions">
                <a className="adv-button" href={advancedEnquiry(lang, track.intent, selectedModel, copy.title).survey}>
                  {sw ? "Panga ukaguzi wa eneo" : "Plan a site survey"} <span aria-hidden="true">↗</span>
                </a>
                <a href={`${advancedCataloguePath}/${item.slug}?lang=${lang}`} className="adv-text-link">
                  {sw ? "Tazama" : "View"} {item.name} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </fieldset>
  );
}
