import Image from "@/components/media/ReliableLocalImage";
import { ladderProducts, ladderUrl, ladderLinks, ladderCataloguePath } from "@/lib/catalogue/ladders";
import type { Language } from "@/lib/i18n/config";
import "./household.css";

export function HouseholdFeature({ lang, compact = false }: { lang: Language; compact?: boolean }) {
  const sw = lang === "sw";
  const models = ladderProducts.filter(p => p.category === "household-steel");
  return <section id="household-steel" className={`hlh-section${compact ? " hlh-compact" : ""}`} aria-labelledby="household-title">
    <div className="hlh-wrap">
      <div className="hlh-photo"><Image src="/images/ladders/household-living.webp" width={1536} height={1024} sizes="(max-width:760px) 89vw, 50vw" alt={sw ? "Mwanamke mzima akiwa sakafuni kando ya ngazi nyekundu ya chuma katika nyumba yenye mwanga wa asili" : "An adult woman standing beside a red household steel step ladder in a sunlit home"}/></div>
      <div className="hlh-copy">
        <p className="hlh-kicker">{sw ? "NGAZI NYEKUNDU ZA CHUMA ZA NYUMBANI" : "HOUSEHOLD STEEL RED LADDERS"}</p>
        <h2 id="household-title">{sw ? "Hatua ndogo." : "A little lift."}<em>{sw ? "Kwa shughuli za nyumbani." : "For everyday living."}</em></h2>
        <p>{sw ? "Kwa makabati, rafu na shughuli za kawaida za nyumbani. Chagua hatua 2 hadi 6 kulingana na kazi, nafasi na mahali pa kuhifadhi." : "For cupboards, shelves and the everyday care of your home. Explore two to six steps, then choose for the task, space and storage."}</p>
        <nav className="hlh-models" aria-label={sw ? "Modeli za ngazi nyekundu za nyumbani" : "Household red ladder models"}>{models.map(p => <a key={p.slug} href={`${ladderCataloguePath}/${p.slug}?lang=${lang}`}><strong>{p.name}</strong><span>{p.configuration.replace(/STEP/i, sw ? "hatua" : "steps")}</span></a>)}</nav>
        <div className="hlh-actions"><a className="hlh-button" href={ladderUrl(lang, { family: "household-steel" })}>{sw ? "Chunguza ngazi zote nyekundu" : "Explore household red ladders"}<span aria-hidden="true">↗</span></a><a className="hlh-link" href={ladderLinks(lang, "Household steel red ladders · HSL2–HSL6").quote}>{sw ? "Omba bei ya sasa" : "Request current price"}</a></div>
        <p className="hlh-note">{sw ? "Hakiki kufunga kwa ngazi, sakafu na maelekezo ya modeli kabla ya matumizi." : "Check the locking mechanism, floor and exact model’s instructions before use."}</p>
      </div>
    </div>
  </section>;
}
