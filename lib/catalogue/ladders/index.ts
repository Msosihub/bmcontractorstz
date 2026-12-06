import records from "./products.json";
import families from "./families.json";
import media from "./media.json";
import renders from "./renders.json";
import type { CatalogueProduct, Localized } from "../types";
import type { Language } from "@/lib/i18n/config";
import { siteConfig } from "@/data/site";
export type LadderProduct = CatalogueProduct & { material: string; groups: string[]; configuration: string; publicationState: "reference" | "published"; specificationStatus: string; imageStatus: string; imageScope: "model" | "family" | "pending"; imageReference: string; codeStatus: string };
/** One authoritative record per PDF model, shared by all discovery routes. No inventory claims. */
export const ladderProducts = records as LadderProduct[];
export const ladderFamilies = families;
export const ladderImageCoverage = { matched: ladderProducts.filter(p => p.imageScope === "model" && p.images.length > 0).length, pending: ladderProducts.filter(p => p.imageScope === "pending").length };
export const ladderMedia = media as Record<string, {src:string;alt:string;width:number;height:number}>;
export const ladderRenders = renders as Record<string, {src:string;small:string;width:number;height:number;smallWidth:number;configuration:string;material:string;scope:string;photoVerified:boolean}>;
export const ladderPath = "/equipment/ladders";
export const ladderCataloguePath = "/catalogue/ladders";
export const ladderGroups: {id:string;title:Localized;description:Localized;model:string}[] = [
 {id:"folding",title:{en:"Multipurpose folding",sw:"Ngazi za kukunja"},description:{en:"Fundi aluminium, fibreglass & Little Ndovu",sw:"Fundi za alumini, fibreglass na Little Ndovu"},model:"FFL43"},
 {id:"extension",title:{en:"Extension ladders",sw:"Ngazi za kurefusha"},description:{en:"Two & three-section aluminium; fibreglass",sw:"Alumini sehemu mbili na tatu; fibreglass"},model:"MEL39"},
 {id:"fibreglass",title:{en:"Fibreglass ladders",sw:"Ngazi za fibreglass"},description:{en:"Folding, extension, single & dual-step",sw:"Za kukunja, kurefusha, upande mmoja na pande mbili"},model:"FFL48-FRP"},
 {id:"steps",title:{en:"Step & dual-step",sw:"Ngazi za hatua"},description:{en:"Imara, Nyumba & household steel",sw:"Imara, Nyumba na chuma za nyumbani"},model:"IDSL5"},
 {id:"telescopic",title:{en:"Telescopic steel",sw:"Ngazi za chuma za kurefusha"},description:{en:"Single & double telescopic families",sw:"Familia za upande mmoja na pande mbili"},model:"TDL5"},
 {id:"general",title:{en:"Household & general purpose",sw:"Ngazi za nyumbani na kazi za kawaida"},description:{en:"Nyumba, single-wide, Kazi Kazi, household & stick",sw:"Nyumba, pana, Kazi Kazi, chuma na za fimbo"},model:"NSL5"},
];
export function ladderUrl(lang:Language, values:Record<string,string> = {}) { return ladderCataloguePath+"?"+new URLSearchParams({lang,...values}); }
export function ladderLinks(lang:Language, product = "") {
 const sw=lang==="sw";
 const brief=sw ? "Kazi inayohitaji ngazi:\nNyenzo inayopendekezwa:\nUrefu wa kufikia unaohitajika:\nIdadi:\nEneo la kupeleka:\nNahitaji ushauri kuhusu:" : "Task requiring a ladder:\nPreferred material:\nRequired working reach:\nQuantity:\nDelivery location:\nAdvice needed:";
 return {quote:"/contact?"+new URLSearchParams({lang,purpose:"equipment",subject:sw?"Ngazi na vifaa vya kufikia juu":"Ladders & access equipment",product,brief}),brief,survey:"/request-site-survey?"+new URLSearchParams({lang,service:sw?"Tathmini ya ufikivu na uchaguzi wa ngazi":"Access assessment and ladder selection",product,brief}),whatsapp:"/whatsapp?"+new URLSearchParams({text:(sw?"Habari BM, naomba ushauri na bei ya ngazi. Modeli: ":"Hello BM, please advise and quote for a ladder. Model: ")+product+(sw?". Eneo: ":". Location: ")}),call:"tel:"+siteConfig.sales.raw};
}
export function filterLadders(q: {family?:string;group?:string;material?:string;q?:string;status?:string;visual?:string}) {
 const needle=(q.q||"").trim().toLowerCase().slice(0,100);
 return ladderProducts.filter(p=>(!q.family||p.category===q.family)&&(!q.group||p.groups.includes(q.group))&&(!q.material||p.material===q.material)&&(!q.status||p.publicationState===q.status)&&(!q.visual||(q.visual==="photograph"?p.imageScope==="model":(q.visual==="render"||q.visual==="illustration")?p.imageScope==="pending":false))&&(!needle||`${p.brand} ${p.name} ${p.configuration} ${p.summary.en} ${p.summary.sw}`.toLowerCase().includes(needle)));
}

export function normalizeLadderQuery(input: Record<string, unknown>) { return Object.fromEntries(["lang","family","group","material","q","page","status","visual"].map(key=>[key,key==="visual"&&input[key]==="illustration"?"render":typeof input[key]==="string"?(input[key] as string).slice(0,100):""])) as Record<string,string>; }
