import type { Localized } from "../types";
import type { ReferenceProduct } from "../reference-types";
import media from "./media.json";

export const advancedPath = "/brands/advanced";
export const advancedCataloguePath = "/catalogue/advanced";
export const manufacturer = "https://www.advancedco.com";
const product = (slug: string) => `${manufacturer}/product/${slug}/`;
export const axisEN = product("axis-en-fire-protection-system");

export const advancedCategories = {
  panels: { en: "Control panels", sw: "Paneli za kudhibiti" },
  detection: { en: "Detection", sw: "Vitambuzi" },
  notification: { en: "Call points & alerts", sw: "Vitufe na tahadhari" },
  interfaces: { en: "Interfaces & accessories", sw: "Viunganishi na vifaa vya ziada" },
  specialist: { en: "Specialist control", sw: "Udhibiti maalumu" },
} satisfies Record<string, Localized>;

type Category = keyof typeof advancedCategories;
type Entry = {
  slug: string;
  name: string;
  category: Category;
  source: string;
  summary: Localized;
  compatibility: Localized;
};
const l = (en: string, sw: string) => ({ en, sw });
const wired = l(
  "Confirm the Axis EN panel or AxisGo variant, device revision and documentation before specifying replacements.",
  "Hakiki toleo la paneli ya Axis EN au AxisGo, toleo la kifaa na nyaraka kabla ya kuchagua kifaa mbadala.",
);
const wireless = l(
  "Match the exact translator and radio-device generation. Confirm regional radio suitability and arrange a site survey.",
  "Hakikisha kiunganishi na vifaa vya redio ni vya matoleo yanayooana. Hakiki matumizi ya masafa nchini na panga ukaguzi wa eneo.",
);

const entries: Entry[] = [
  {
    slug: "axis-en", name: "Axis EN", category: "panels", source: axisEN,
    summary: l("Advanced’s current-generation addressable platform for a single building or a network of panels. Available in one-, two-, four- and eight-loop formats.", "Mfumo wa kisasa wa Advanced wa kutambua kila kifaa, kwa jengo moja au mtandao wa paneli. Una matoleo yenye loop moja, mbili, nne au nane."),
    compatibility: l("Confirm the current order code, loop hardware, protocol, panel generation and firmware. Advanced lists EN 54 Parts 2 and 4 for the panel family. Check the specific declaration and the installation requirements separately.", "Hakiki msimbo wa kuagiza, vifaa vya loop, itifaki, kizazi cha paneli na firmware. Advanced hutaja EN 54 Sehemu ya 2 na 4 kwa familia hii. Hakiki nyaraka za toleo husika na masharti ya ufungaji kila kimoja kivyake."),
  },
  {
    slug: "axisgo", name: "AxisGo", category: "panels", source: product("axisgo"),
    summary: l("Standalone, single-loop addressable control for smaller premises. Supports selected wired, wireless or hybrid arrangements, with AlarmCalm and service tools.", "Paneli inayojitegemea yenye loop moja kwa majengo madogo. Inatumia vifaa vilivyochaguliwa vya waya, visivyo na waya au mchanganyiko, pamoja na AlarmCalm na zana za matengenezo."),
    compatibility: l("AxisGo is intended for standalone installations. Confirm the Axis-Go or Axis-Go+ variant, permitted addresses and supported accessories.", "AxisGo imetengenezwa kwa mifumo inayojitegemea. Hakiki toleo la Axis-Go au Axis-Go+, idadi ya anwani na vifaa vinavyotumika."),
  },
  {
    slug: "mxpro-5", name: "MxPro 5", category: "panels", source: product("advanced-mxpro-5"),
    summary: l("A multi-protocol addressable panel family for suitable projects and existing-system upgrades. Its diagnostic tools help trace issues and review service history.", "Familia ya paneli yenye itifaki kadhaa kwa miradi inayofaa na uboreshaji wa mifumo iliyopo. Zana zake husaidia kuchunguza hitilafu na historia ya matengenezo."),
    compatibility: l("Advanced lists Apollo, Argus, Hochiki and Nittan options. Match the ordering variant, loop card, devices and firmware. AdvancedLive is listed for the UK and Ireland only.", "Advanced hutaja machaguo ya Apollo, Argus, Hochiki na Nittan. Hakiki toleo la kuagiza, kadi ya loop, vifaa na firmware. AdvancedLive imeorodheshwa kwa Uingereza na Ireland pekee."),
  },
  {
    slug: "touchcontrol", name: "TouchControl", category: "interfaces", source: product("touchcontrol-touchscreen-fire-alarm-panel"),
    summary: l("A remote touchscreen terminal and repeater that can present site maps, zone plans and event information on a supported network.", "Skrini ya kugusa ya kufuatilia mfumo kwa mbali, inayoweza kuonyesha ramani za eneo, mipango ya kanda na taarifa za matukio kwenye mtandao unaooana."),
    compatibility: l("Verify the panel family, network generation, graphics requirements and access levels before including a terminal.", "Hakiki familia ya paneli, toleo la mtandao, mahitaji ya ramani na ruhusa za watumiaji kabla ya kuichagua."),
  },
  {
    slug: "exgo", name: "ExGo", category: "specialist", source: product("exgo-gas-suppression-system"),
    summary: l("A dedicated extinguishing-control platform for assessed specialist applications such as switchrooms or data rooms.", "Paneli maalumu ya kudhibiti mfumo wa kuzima moto kwenye maeneo yaliyotathminiwa, kama vyumba vya swichi au seva."),
    compatibility: l("Confirm the exact panel approvals, suppression design and approved fire-alarm interface with the specialist responsible for the system.", "Thibitisha idhini za paneli, usanifu wa kuzima moto na kiunganishi kilichoidhinishwa na mtaalamu anayehusika na mfumo."),
  },
  {
    slug: "axis-opx", name: "AXIS-OPX", category: "detection",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-intelligent-devices-wired/intelligent-detectors/axis-en-intelligent-optical-smoke-detector/",
    summary: l("Addressable optical smoke detector with integrated short-circuit isolation.", "Kitambuzi cha moshi cha optiki chenye anwani na kitenga mzunguko mfupi ndani yake."), compatibility: wired,
  },
  {
    slug: "axis-htx", name: "AXIS-HTX", category: "detection",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-intelligent-devices-wired/intelligent-detectors/axis-en-intelligent-heat-detector/",
    summary: l("Addressable heat detector with integrated isolation for areas where heat detection is specified.", "Kitambuzi cha joto chenye anwani na kitenga mzunguko mfupi kwa maeneo ambayo usanifu unahitaji utambuzi wa joto."), compatibility: wired,
  },
  {
    slug: "axis-ohx", name: "AXIS-OHX", category: "detection",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-intelligent-devices-wired/intelligent-detectors/axis-en-intelligent-multicriteria-detector/",
    summary: l("An addressable multi-criteria detector that combines optical smoke and heat sensing, with an integral isolator.", "Kitambuzi chenye anwani kinachopima moshi kwa optiki na pia joto, kikiwa na kitenga mzunguko mfupi ndani yake."), compatibility: wired,
  },
  {
    slug: "axis-cp", name: "AXIS-CP", category: "notification",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-intelligent-devices-wired/intelligent-call-points/axis-en-manual-call-point/",
    summary: l("An addressable manual call point for raising an alarm, with a resettable operating element and built-in isolation.", "Kitufe chenye anwani cha kuanzisha tahadhari kwa mkono, chenye sehemu inayoweza kurudishwa katika hali yake na kitenga hitilafu ndani yake."), compatibility: wired,
  },
  {
    slug: "axis-s2mb", name: "AXIS-S2MB", category: "notification",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-intelligent-devices-wired/intelligent-sounder-sbeacon-bases/axis-en-intelligent-sounder-base/",
    summary: l("An intelligent sounder base for audible notification in an assessed Axis EN arrangement.", "Besi yenye king’ora kwa tahadhari ya sauti katika mfumo wa Axis EN uliotathminiwa."), compatibility: wired,
  },
  {
    slug: "axis-cwsv", name: "AXIS-CWSV", category: "notification",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-conventional-devices/conventional-sounders-beacons-axis-en/conventional-wall-sounder-visual-alarm-device/",
    summary: l("Conventional wall sounder with a visual alarm device. Advanced documents AXIS-WSM as an interface option for the intelligent loop.", "King’ora cha ukutani cha conventional chenye mwanga wa tahadhari. Advanced inaorodhesha AXIS-WSM kama kiunganishi cha loop yenye anwani."), compatibility: wired,
  },
  {
    slug: "axis-wsm", name: "AXIS-WSM", category: "interfaces",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-intelligent-devices-wired/intelligent-sounder-sbeacon-bases/axis-en-intelligent-wall-sounder-interface-module/",
    summary: l("A loop interface for specified conventional wall sounders or sounder beacons, with integrated isolation.", "Kiunganishi cha loop kwa ving’ora maalumu vya ukutani vya conventional, vyenye mwanga au bila mwanga, chenye kitenga hitilafu ndani yake."), compatibility: wired,
  },
  {
    slug: "axis-top", name: "Axis-TOP", category: "detection",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-intelligent-devices-wireless/wireless-detectors-call-points/axis-en-wireless-optical-detector/",
    summary: l("Wireless optical smoke detector for the documented Axis-T wireless family.", "Kitambuzi cha moshi cha optiki kisicho na waya kwa familia ya vifaa vya Axis-T."), compatibility: wireless,
  },
  {
    slug: "axis-wireless-translator", name: "Axis EN wireless translator", category: "interfaces",
    source: "https://datasheets.advancedco.com/advancedco/english/rest-of-world/axis-en/axis-en-intelligent-devices-wireless/wireless-modules-accessories/axis-en-wireless-translator-module/",
    summary: l("Connects a supported Axis EN wired loop to the matching wireless device family.", "Huunganisha loop ya waya ya Axis EN inayotumika na familia yake ya vifaa visivyo na waya."), compatibility: wireless,
  },
];

const loopLabel = l("Loop configuration", "Mpangilio wa loop");
const specsBySlug: Record<string, { label: Localized; value: Localized }[]> = {
  "axis-en": [
    { label: loopLabel, value: l("1, 2, 4 or 8 loops", "Loop 1, 2, 4 au 8") },
    { label: l("Panel networking", "Mtandao wa paneli"), value: l("Standalone or networked", "Inayojitegemea au kuunganishwa kwenye mtandao") },
  ],
  axisgo: [
    { label: loopLabel, value: l("1 loop · standalone", "Loop 1 · paneli inayojitegemea") },
    { label: l("Manufacturer address limits", "Kikomo cha anwani kwa mujibu wa mtengenezaji"), value: l("Axis-Go: 50 · Axis-Go+: 240", "Axis-Go: 50 · Axis-Go+: 240") },
  ],
  "mxpro-5": [
    { label: loopLabel, value: l("1, 2, 4 or 8 loops", "Loop 1, 2, 4 au 8") },
    { label: l("Protocol options", "Machaguo ya itifaki"), value: l("Apollo, Argus, Hochiki or Nittan, depending on configuration", "Apollo, Argus, Hochiki au Nittan, kulingana na usanidi") },
  ],
  touchcontrol: [{ label: l("Display", "Skrini"), value: l("10-inch remote touchscreen", "Skrini ya kugusa ya inchi 10 kwa ufuatiliaji wa mbali") }],
  exgo: [{ label: l("Control application", "Matumizi ya udhibiti"), value: l("Specialist single-area extinguishing control", "Udhibiti maalumu wa kuzima moto katika eneo moja") }],
};

export type AdvancedProduct = ReferenceProduct & { category: Category };
const images = media.products as Partial<Record<string, { src: string; alt: string }>>;
export const advancedProducts: AdvancedProduct[] = entries.map((item) => {
  const image = images[item.slug];
  return {
    ...item, brand: "Advanced", price: null, classification: "current",
    generation: "Manufacturer reference",
    availability: "Confirm revision, sourcing and lead time in quotation",
    images: image ? [{ ...image, altSw: `Picha ya kifaa cha Advanced ${item.name}` }] : [],
    specs: specsBySlug[item.slug] ?? [{ label: l("Function", "Kazi"), value: item.summary }],
    variants: [item.slug === "axisgo" ? "Axis-Go / Axis-Go+" : item.slug === "axis-wireless-translator" ? "Axis-TMT" : item.name], related: [],
    documents: [{ label: l("Official manufacturer documentation", "Nyaraka rasmi za mtengenezaji"), url: item.source }],
  };
});
