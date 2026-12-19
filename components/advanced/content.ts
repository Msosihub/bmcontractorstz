import type { Language } from "@/lib/i18n/config";
import { advancedCataloguePath, advancedPath, axisEN, manufacturer } from "@/lib/catalogue/advanced";
import { fireLinks } from "@/data/fire-safety";
import { pageMetadata } from "@/lib/seo";

export const advancedHero = "/images/advanced/atrium-1440.webp";
export const advancedSocial = "/images/advanced/atrium-social.jpg";
const texts = {
  en: {
    landing: ["Advanced Fire Alarm Systems Tanzania | Axis EN & AxisGo", "Plan Advanced addressable fire alarms with BM Contractors. Axis EN, AxisGo and MxPro 5 supply, installation and maintenance in Tanzania."],
    catalogue: ["Advanced Fire Panels & Detection Equipment Tanzania", "Explore Advanced addressable panels, detectors, call points, sounders and interfaces. Check compatibility and request a current equipment price."],
  },
  sw: {
    landing: ["Mifumo ya Tahadhari ya Moto ya Advanced Tanzania", "Panga mfumo wa tahadhari ya moto wa Advanced. BM Contractors hutoa ugavi, ufungaji na matengenezo ya Axis EN, AxisGo na MxPro 5 Tanzania."],
    catalogue: ["Paneli na Vifaa vya Tahadhari ya Moto vya Advanced", "Fahamu paneli, vitambuzi, vitufe na ving’ora vya Advanced. Hakiki uoanifu wa vifaa na omba bei ya sasa."],
  },
} satisfies Record<Language, Record<"landing" | "catalogue", [string, string]>>;

export function advancedMetadata(
  lang: Language,
  page: "landing" | "catalogue",
  item?: { slug: string; name: string; description: string; image?: string },
) {
  const path = page === "landing" ? advancedPath : advancedCataloguePath;
  const result = pageMetadata(
    item ? path + "/" + item.slug : path, lang,
    item ? [`Advanced ${item.name.replace(/^Advanced /, "")}`, item.description] : texts[lang][page],
  );
  const images = [item?.image || advancedSocial];
  return { ...result, openGraph: { ...result.openGraph, images }, twitter: { ...result.twitter, images } };
}

const l = (en: string, sw: string) => ({ en, sw });
const scopes = {
  system: l("New addressable system and installation", "Mfumo mpya wenye anwani pamoja na ufungaji"),
  supply: l("Equipment supply and current price", "Ugavi wa vifaa na bei ya sasa"),
  diagnostics: l("Fault investigation and diagnostics", "Uchunguzi wa hitilafu za mfumo"),
  maintain: l("Planned maintenance contract", "Mkataba wa matengenezo ya ratiba"),
  upgrade: l("System upgrade, expansion or replacement", "Kuboresha, kupanua au kubadilisha mfumo"),
};
export function advancedEnquiry(lang: Language, intent: keyof typeof scopes, model = "", facility = "") {
  return fireLinks(lang, scopes[intent][lang] + (facility ? ` · ${facility}` : ""), model ? `Advanced ${model}` : "Advanced");
}

export const resources = [
  { name: "Axis EN", type: l("System brochure (PDF)", "Brosha ya mfumo (PDF)"), url: manufacturer + "/wp-content/uploads/Axis-EN-brochure-LH.pdf" },
  { name: "AxisGo", type: l("Single-loop panel brochure (PDF)", "Brosha ya paneli ya loop moja (PDF)"), url: manufacturer + "/wp-content/uploads/AxisGo-Brochure-KC.pdf" },
  { name: "Axis EN Wireless", type: l("Wireless systems brochure (PDF)", "Brosha ya mifumo isiyo na waya (PDF)"), url: manufacturer + "/wp-content/uploads/Axis-EN-Wireless-Brochure-JK.pdf" },
  { name: l("Technical datasheets", "Karatasi za taarifa za kiufundi"), type: l("Manufacturer library, Rest of World", "Maktaba ya mtengenezaji, masoko ya kimataifa"), url: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/" },
  { name: l("Product approvals", "Idhini za bidhaa"), type: l("Check the exact variant’s documents", "Hakiki nyaraka za toleo husika"), url: axisEN },
];

export const applications = [
  {
    image: "/images/maintenance/industry-industry.webp",
    alt: l("An industrial production floor", "Eneo la uzalishaji kiwandani"),
    title: l("Factories & logistics", "Viwanda na usafirishaji"),
    body: l("Match detection to dust, processes and high spaces. Plan how production areas, warehouses and utility buildings share information.", "Chagua vitambuzi kulingana na vumbi, uzalishaji na urefu wa maeneo. Panga namna maeneo ya uzalishaji, maghala na majengo ya mitambo yanavyobadilishana taarifa."),
    href: "/services/electrical-contracting",
  },
  {
    image: "/images/fire-safety/healthcare.webp",
    alt: l("A hospital corridor in use", "Korido inayotumika hospitalini"),
    title: l("Hospitals & clinics", "Hospitali na kliniki"),
    body: l("Help staff identify the affected area quickly. Assess patient mobility, staffed points and any approved evacuation strategy.", "Wasaidie wafanyakazi kubaini eneo lililoathirika haraka. Tathmini uwezo wa wagonjwa kutembea, sehemu zenye wahudumu na mpango wa uokoaji ulioidhinishwa."),
  },
  {
    image: "/images/maintenance/industry-hotels.webp",
    alt: l("A hospitality building with a staffed reception", "Jengo la malazi lenye wahudumu mapokezi"),
    title: l("Hotels, lodges & resorts", "Hoteli, lodge na vituo vya mapumziko"),
    body: l("Connect guest rooms, corridors and back-of-house areas to a response plan your staff can use at any hour.", "Unganisha vyumba vya wageni, korido na maeneo ya wafanyakazi na mpango wa mwitikio unaotumika wakati wowote."),
    href: "/industries/hospitality",
  },
  {
    image: "/images/schools/boarding.webp",
    alt: l("A school boarding facility", "Jengo la bweni la shule"),
    title: l("Schools, boarding & campuses", "Shule, mabweni na kampasi"),
    body: l("Plan for separate dormitories, classrooms, kitchens and laboratories. Review night response and which buildings need shared monitoring.", "Panga ulinzi wa mabweni, madarasa, majiko na maabara kila kimoja. Tathmini hatua za usiku na majengo yanayohitaji ufuatiliaji wa pamoja."),
    href: "/industries/schools",
  },
  {
    image: "/images/maintenance/industry-offices.webp",
    alt: l("A multi-storey commercial building", "Jengo la biashara la ghorofa kadhaa"),
    title: l("Offices, retail & apartments", "Ofisi, biashara na majengo ya makazi"),
    body: l("One building may suit standalone control. Shared entrances, multiple floors and mixed occupancies may call for networked panels or remote indication.", "Jengo moja linaweza kufaa kwa paneli inayojitegemea. Viingilio vya pamoja, ghorofa nyingi na matumizi tofauti yanaweza kuhitaji mtandao wa paneli au ufuatiliaji kwa mbali."),
  },
];

export const technologies = [
  { title: "AlarmCalm", body: l("Plan how to assess and reduce unwanted alarms around the site’s actual conditions and approved alarm strategy.", "Panga jinsi ya kuchunguza na kupunguza tahadhari zisizo za lazima kwa kuzingatia hali halisi ya eneo na mpango ulioidhinishwa.") },
  { title: l("Networked panels", "Mtandao wa paneli"), body: l("Share event information across supported Axis EN panels, with remote terminals where appropriate.", "Shiriki taarifa za matukio kati ya paneli za Axis EN zinazooana, kwa kutumia vituo vya mbali inapofaa.") },
  { title: l("Wired, wireless & hybrid", "Waya, bila waya au mchanganyiko"), body: l("Choose the device family to suit building constraints. Wireless installations need a radio survey and matched interface and device generations.", "Chagua familia ya vifaa kulingana na hali ya jengo. Mfumo usio na waya unahitaji ukaguzi wa mawimbi, pamoja na kiunganishi na vifaa vya matoleo yanayooana.") },
  { title: "TouchControl", body: l("Present graphical zone plans at suitable staffed locations on a compatible system.", "Onyesha ramani za kanda kwenye mfumo unaooana katika maeneo yanayofaa yenye wahudumu.") },
  { title: "ServiceTool & ConfigTool", body: l("Review device history and service records with ServiceTool. Engineers use the version of ConfigTool that matches the panel and firmware for configuration.", "Pitia historia ya vifaa na kumbukumbu za matengenezo kwa ServiceTool. Wahandisi hutumia toleo la ConfigTool linalooana na paneli na firmware kufanya usanidi.") },
  { title: l("Building interfaces & expansion", "Viunganishi vya jengo na upanuzi"), body: l("Assess suitable BMS, network, I/O, power and expansion options against the panel generation and approved cause-and-effect plan. Discuss suppression or battery-room hazards separately.", "Tathmini vifaa vinavyofaa kwa BMS, mtandao, ingizo na tokeo, umeme na upanuzi kulingana na toleo la paneli na mpango wa mwitikio ulioidhinishwa. Jadili tofauti mifumo ya kuzima moto au hatari za vyumba vya betri.") },
];

export const flow = [
  l("Detect or raise the alarm", "Tambua au anzisha tahadhari"),
  l("Identify the device at the panel", "Tambua kifaa kwenye paneli"),
  l("Notify and respond as designed", "Toa tahadhari kwa mpango"),
];
