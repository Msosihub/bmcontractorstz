import type { Language } from "@/lib/i18n/config";
import { siteConfig } from "@/data/site";
type Text = { en: string; sw: string };
export const tradePath = "/trade";
export const tradeMeta: Record<Language, [string, string]> = {
  en: ["Trade & Wholesale Equipment Supply Tanzania | BM Contractors", "Equipment sourcing for technicians, installers, resellers and project buyers. Explore CCTV, fencing, automation, ICT, electrical and power equipment. Request a quantity-based quotation from Moshi or Arusha."],
  sw: ["Vifaa vya Mafundi na Bei za Jumla | BM Contractors", "Vifaa vya CCTV, uzio wa umeme, gate motor, mitandao, umeme na nishati kwa mafundi, wauzaji na miradi. Omba makadirio kwa modeli na idadi kupitia Moshi au Arusha."],
};
/** Public enquiry context only. No customer account, price tier or private inventory is consulted. */
export function tradeLinks(lang: Language, scope = lang === "sw" ? "Bei za mafundi na wauzaji" : "Trade pricing", buyer = "") {
  const sw = lang === "sw";
  const brief = sw
    ? `Ombi la ugavi: ${scope}\nJina la biashara / fundi:\nEneo:\nAina ya mnunuzi: ${buyer}\nKundi la vifaa:\nModeli / vipimo na idadi (bandika orodha ya BOQ hapa):\nUnunuzi wa mara moja / wa mara kwa mara:\nEneo la kupeleka vifaa:\nTarehe unayohitaji / mahitaji mengine:`
    : `Trade supply request: ${scope}\nBusiness / technician name:\nLocation:\nBuyer type: ${buyer}\nEquipment category:\nModels / specifications and quantities (paste BOQ items here):\nOne-off / repeat purchasing:\nDelivery destination:\nRequired date / additional requirements:`;
  const subject = (sw ? "Ugavi wa vifaa — " : "Trade supply — ") + scope;
  return {
    quote: "/contact?" + new URLSearchParams({lang, subject: subject.slice(0,120), brief}),
    survey: "/request-site-survey?" + new URLSearchParams({lang, service: subject.slice(0,120), brief}),
    whatsapp: "/whatsapp?" + new URLSearchParams({lang, text: (sw ? "Habari BM, naomba makadirio ya ugavi wa vifaa: " : "Hello BM, please quote for trade equipment supply: ") + scope + (buyer ? " / " + buyer : "")}),
    call: "tel:" + siteConfig.sales.raw,
  };
}
export type TradeCategory = { id: string; destination: string; title: Text; description: Text };
export const tradeGroups: { id: string; title: Text; heading: Text; description: Text; images: {src:string;alt:string;destination:string}[]; categories: TradeCategory[] }[] = [
  { id: "security", title: {en:"Security & automation",sw:"Ulinzi na otomatiki"}, heading:{en:"Equipment behind a protected property.",sw:"Vifaa vya kulinda eneo."}, description:{en:"From familiar CCTV systems to perimeter protection and controlled entrances. Select by model, installation conditions and the accessories the job needs.",sw:"Kuanzia CCTV hadi ulinzi wa mipaka na milango. Chagua kwa modeli, mazingira ya ufungaji na vifaa vidogo vinavyohitajika."}, images:[{src:"/images/hikvision/ds-2cd1043g2-liu-f.webp",destination:"catalogue-hikvision",alt:"Hikvision DS-2CD1043G2-LIU(F) camera"},{src:"/images/access-control/mb360.webp",destination:"catalogue-zkteco",alt:"ZKTeco MB360 biometric terminal"}], categories:[
    {id:"cctv",destination:"catalogue-hikvision",title:{en:"CCTV & surveillance",sw:"CCTV na ufuatiliaji"},description:{en:"IP / analogue cameras, NVRs, DVRs, storage and installation accessories.",sw:"Kamera za IP / analogue, NVR, DVR, diski za kurekodia na vifaa vya ufungaji."}},
    {id:"fencing",destination:"fence-equipment",title:{en:"Electric fence equipment",sw:"Vifaa vya uzio wa umeme"},description:{en:"Energizers, wire, insulators, brackets and suitable installation materials.",sw:"Energizer, waya, insulator, bracket na vifaa vinavyofaa kwa ufungaji."}},
    {id:"gates",destination:"catalogue-centurion",title:{en:"Gate automation",sw:"Mota na otomatiki za mageti"},description:{en:"Motors, controllers, remotes, safety beams and matching accessories.",sw:"Mota, controller, rimoti, safety beam na vifaa vinavyoendana."}},
    {id:"access",destination:"catalogue-zkteco",title:{en:"Access control & attendance",sw:"Udhibiti wa kuingia na mahudhurio"},description:{en:"Biometric terminals, readers, controllers, locks and door accessories.",sw:"Mashine za biometriki, reader, controller, kufuli na vifaa vya milango."}},
    {id:"fire",destination:"catalogue-fire-safety",title:{en:"Fire safety equipment",sw:"Vifaa vya usalama wa moto"},description:{en:"Extinguishers, detection and alarm equipment, signs and accessories.",sw:"Vizima moto, vifaa vya utambuzi na tahadhari ya moto, alama na vifaa vingine."}},
  ]},
  { id:"connected",title:{en:"Networks & communications",sw:"Mitandao na mawasiliano"},heading:{en:"Connect the right equipment. Finish the whole job.",sw:"Unganisha vifaa sahihi. Kamilisha kazi vizuri."},description:{en:"Networking, fibre and business telephony. Include cable types, distances, ports and existing equipment in your request.",sw:"Mitandao, fibre na simu za biashara. Taja aina ya kebo, umbali, port na vifaa vilivyopo kwenye ombi lako."},images:[{src:"/images/networking/omada-eap650.webp",destination:"catalogue-networking",alt:"TP-Link Omada EAP650 access point"},{src:"/images/telephony/yeastar-p550.webp",destination:"catalogue-telephony",alt:"Yeastar P550 PBX equipment"}],categories:[
    {id:"networking",destination:"catalogue-networking",title:{en:"Networking & fibre",sw:"Mitandao na fibre"},description:{en:"Routers, access points, switches, CAT6, fibre and structured-cabling materials.",sw:"Router, access point, swichi, CAT6, fibre na vifaa vya upangaji wa nyaya."}},
    {id:"telephony",destination:"catalogue-telephony",title:{en:"Telephony & communication",sw:"Simu na mawasiliano"},description:{en:"IP phones, PBX equipment, intercoms and compatible interfaces.",sw:"Simu za IP, PBX, intercom na vifaa vya kuunganisha vinavyoendana."}},
  ]},
  {id:"power",title:{en:"Electrical, energy & cooling",sw:"Umeme, nishati na viyoyozi"},heading:{en:"For the loads. For the building. For the conditions.",sw:"Kwa mzigo wa umeme. Kwa jengo. Kwa mazingira."},description:{en:"Share the required ratings and application. Exact models, regional versions and installation materials are confirmed in the quotation.",sw:"Taja uwezo unaohitaji na matumizi. Modeli halisi, toleo la soko na vifaa vya ufungaji huthibitishwa kwenye makadirio."},images:[{src:"/images/power-backup/apc.webp",destination:"ups-equipment",alt:"APC UPS manufacturer equipment reference"},{src:"/images/solar-engineering/ritar.webp",destination:"solar-equipment",alt:"Ritar battery manufacturer equipment reference"}],categories:[
    {id:"electrical",destination:"panel-equipment",title:{en:"Electrical supplies",sw:"Vifaa vya umeme"},description:{en:"Selected installation materials, protection devices, lighting and associated equipment.",sw:"Vifaa vya ufungaji, vifaa vya ulinzi wa umeme, taa na vifaa vinavyohusiana."}},
    {id:"solar",destination:"solar-equipment",title:{en:"Solar, inverters & backup",sw:"Sola, inverter na umeme wa akiba"},description:{en:"Solar equipment, inverters, batteries, UPS and appropriate accessories.",sw:"Vifaa vya sola, inverter, betri, UPS na vifaa vingine vinavyofaa."}},
    {id:"cooling",destination:"catalogue-air-conditioning",title:{en:"Air conditioning equipment",sw:"Vifaa vya viyoyozi"},description:{en:"AC units and suitable installation materials, subject to supplier availability.",sw:"Viyoyozi na vifaa vinavyofaa vya ufungaji, kulingana na upatikanaji kwa msambazaji."}},
  ]},
];
export const tradeBuyers: {id:string;title:Text;description:Text}[] = [
  {id:"technician",title:{en:"Technicians & installers",sw:"Mafundi na wafungaji"},description:{en:"Models, accessories and quantities for the next installation or repair.",sw:"Modeli, vifaa vidogo na idadi kwa ufungaji au matengenezo yanayofuata."}},
  {id:"installer-company",title:{en:"Installation companies",sw:"Kampuni za ufungaji"},description:{en:"Coordinated equipment schedules, compatibility questions and repeat requirements.",sw:"Orodha za vifaa, maswali ya ulinganifu na mahitaji ya mara kwa mara."}},
  {id:"reseller",title:{en:"Retail shops & resellers",sw:"Maduka na wauzaji"},description:{en:"An item list for resale, quantities and the products your customers ask for.",sw:"Orodha ya bidhaa za kuuza tena, idadi na vifaa vinavyohitajika na wateja wako."}},
  {id:"contractor",title:{en:"Electrical & building contractors",sw:"Wakandarasi wa umeme na ujenzi"},description:{en:"A BOQ, specifications and a supply schedule matched to project stages.",sw:"BOQ, vipimo na mpangilio wa ugavi kulingana na hatua za mradi."}},
  {id:"institution",title:{en:"Hotels, schools & institutions",sw:"Hoteli, shule na taasisi"},description:{en:"Equipment replacement, upgrades or a mixed list for an operating property.",sw:"Kubadilisha vifaa, kuboresha mifumo au orodha mchanganyiko kwa jengo linalotumika."}},
  {id:"procurement",title:{en:"Procurement & project teams",sw:"Timu za manunuzi na miradi"},description:{en:"Model references, requested quantities, destination and required dates.",sw:"Modeli, idadi inayohitajika, eneo la kupeleka na tarehe za mahitaji."}},
];
