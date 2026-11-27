import Image from "@/components/media/ReliableLocalImage";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ladderCataloguePath, ladderFamilies, ladderLinks, ladderMedia, ladderIllustrations, ladderProducts, type LadderProduct } from "@/lib/catalogue/ladders";
import type { Language } from "@/lib/i18n/config";
import type { ReactNode } from "react";
export function LadderFrame({lang,children}:{lang:Language;children:ReactNode}) {return <><Header lang={lang}/><main id="main" className="ld-main">{children}</main><Footer lang={lang}/></>;}
export function LadderPhoto({model,priority=false,categoryReference=false,lang="en"}:{model:string;priority?:boolean;categoryReference?:boolean;lang?:Language}) {
 const product=ladderProducts.find(p=>p.name===model);
 const photo=product?.imageScope === "pending" && !categoryReference ? undefined : ladderMedia[model];
 const illustration=ladderIllustrations[model];
 if(!photo && illustration) return <Image src={illustration.src} width={illustration.width} height={illustration.height} alt={`${model} · ${illustration.configuration} · ${lang==="sw"?"Mchoro wa mpangilio; mwonekano halisi unahitaji uthibitisho":"Configuration illustration; exact appearance awaits verification"}`} preload={priority} unoptimized/>;
 return photo ? <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width:640px) 90vw, (max-width:1000px) 45vw, 30vw" preload={priority} unoptimized/> : null;
}
export function LadderCard({p,lang}:{p:LadderProduct;lang:Language}) {
 const sw=lang==="sw",f=ladderFamilies.find(f=>f.slug===p.category)!;
 return <article className="ld-product"><a className="ld-product-image" href={`${ladderCataloguePath}/${p.slug}?lang=${lang}`} aria-label={`${p.brand} ${p.name}`}>
 <LadderPhoto model={p.name} lang={lang}/>
 </a>{p.imageScope==="pending"&&<p className="ld-illustration-label">{sw?"Mchoro wa mpangilio · picha halisi inahakikiwa":"Configuration illustration · exact photo pending"}</p>}<div className="ld-product-copy"><p className="ld-kicker">{p.brand} · {p.specs[0].value[lang]}</p><h3><a href={`${ladderCataloguePath}/${p.slug}?lang=${lang}`}>{p.name}</a></h3><p>{f.title[lang]}</p><p className="ld-config">{p.configuration}</p><p className="ld-status">{p.publicationState==="published"?(sw?"Bidhaa iliyothibitishwa":"Verified product"):(sw?"Rejea ya msambazaji · vipimo zaidi vinahakikiwa":"Supplier reference · further specifications pending")}</p><a className="ld-textlink" href={ladderLinks(lang,p.brand+" "+p.name).quote}>{sw?"Omba nukuu":"Request quotation"}</a></div></article>;
}
export function LadderRequest({lang,product=""}:{lang:Language;product?:string}) {
 const sw=lang==="sw";
 return <section className="ld-request ld-section" id="request"><div className="ld-wrap ld-split"><div><p className="ld-kicker">{sw?"TUCHAGUE PAMOJA":"LET’S GET THE REACH RIGHT"}</p><h2>{sw?"Ngazi inayofaa.\nKwa kazi yako.":"The right ladder.\nFor your work."}</h2><p>{sw?"Tueleze kazi, urefu unaohitaji kufikia na eneo lako. Tutakusaidia kuthibitisha modeli na maelezo kabla ya kuagiza.":"Tell us the task, the reach you need and where you work. We’ll help confirm the model and specification before you order."}</p></div><form action="/contact" method="get" className="ld-brief"><input type="hidden" name="lang" value={lang}/><input type="hidden" name="purpose" value="equipment"/><input type="hidden" name="subject" value={sw?"Ushauri na nukuu ya ngazi":"Ladder advice & quotation"}/><label>{sw?"Modeli au familia (si lazima)":"Model or family (optional)"}<input name="product" maxLength={200} defaultValue={product} placeholder="FFL44, Little Ndovu…"/></label><label>{sw?"Mahitaji yako":"Your requirements"}<textarea name="brief" maxLength={3000} rows={7} defaultValue={ladderLinks(lang).brief}/></label><button className="ld-button">{sw?"Endelea kuomba nukuu":"Continue to quotation"}</button><p className="ld-note">{sw?"Unaweza kuhariri ujumbe wako kwenye hatua inayofuata.":"You can edit your brief in the next step."}</p></form></div></section>;
}
