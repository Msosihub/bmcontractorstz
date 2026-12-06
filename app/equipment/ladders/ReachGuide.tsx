import Image from "@/components/media/ReliableLocalImage";
import { ladderLinks, ladderUrl } from "@/lib/catalogue/ladders";

/** Server-rendered selection advice with native technical disclosures. */
export function ReachGuide({ sw }: { sw: boolean }) {
  const lang = sw ? "sw" : "en";
  const t = (en: string, ki: string) => sw ? ki : en;
  const criteria = [
    {
      title: t("Match the ladder to the task", "Chagua kulingana na kazi"),
      body: t("Consider the working position, floor, available support and time on the job. A platform or another access method may be more suitable.", "Zingatia mahali pa kufanyia kazi, sakafu, sehemu ya kuegemeza na muda wa kazi. Baadhi ya kazi zinahitaji jukwaa au njia nyingine ya kufikia juu."),
    },
    {
      title: t("Specify the reach and load", "Ainisha urefu wa kufikia na uzito"),
      body: t("Give the height of the work point and the combined weight of the user, tools and materials. Confirm the exact model’s marked load rating and permitted working position.", "Eleza urefu wa sehemu ya kufanyia kazi na uzito wa mtu, zana na vifaa kwa pamoja. Hakiki kiwango cha kubeba na nafasi ya matumizi iliyoruhusiwa kwa modeli husika."),
    },
    {
      title: t("Choose for the environment", "Chagua kulingana na mazingira"),
      body: t("Account for electrical hazards, weather, handling and storage. Check the material and manufacturer’s instructions before ordering.", "Zingatia hatari za umeme, hali ya hewa, kubeba na kuhifadhi. Hakiki nyenzo na maelekezo ya mtengenezaji kabla ya kuagiza."),
    },
  ];
  return <div className="la-selection">
    <figure className="la-selection-photo">
      <Image src="/images/ladders/selection-maintenance.webp" width={1122} height={1402} sizes="(max-width:760px) 89vw, (max-width:1100px) 580px, 45vw" alt={t("A fully opened red fibreglass step ladder on a clear stone floor in a building-maintenance setting", "Ngazi nyekundu ya hatua ya fibreglass iliyofunguliwa kikamilifu kwenye sakafu tambarare katika mazingira ya matengenezo ya jengo")}/>
    </figure>
    <div className="la-selection-copy">
      <p className="la-kicker">{t("SELECTION & SPECIFICATION", "UCHAGUZI NA VIPIMO")}</p>
      <h2>{t("Choose the right ladder.", "Chagua ngazi inayofaa.")}<em>{t("For the work ahead.", "Kwa kazi iliyo mbele yako.")}</em></h2>
      <p className="la-selection-lead">{t("Tell us the task, where you need access and the point you need to reach. We’ll help narrow the ladder type and confirm the model.", "Tueleze kazi, mazingira yake na sehemu unayotaka kufikia. Tutakusaidia kuchagua aina ya ngazi na kuthibitisha modeli inayofaa.")}</p>
      <div className="la-selection-criteria">{criteria.map((item, index) => <details key={index} open={index === 0}>
        <summary><span className="la-selection-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item.title}</summary>
        <p>{item.body}</p>
        {index === 0 && <nav className="la-selection-types" aria-label={t("Compare access types", "Linganisha aina za ngazi")}><a href={ladderUrl(lang, {group:"steps"})}>{t("Step ladders", "Ngazi za hatua")} ↗</a><a href={ladderUrl(lang, {group:"extension"})}>{t("Extension ladders", "Ngazi za kurefusha")} ↗</a></nav>}
      </details>)}</div>
      <div className="la-actions"><a className="la-button" href={ladderLinks(lang, t("Ladder selection advice", "Ushauri wa kuchagua ngazi")).quote}>{t("Get selection advice", "Pata ushauri wa kuchagua")}</a><a className="la-link" href={ladderUrl(lang)}>{t("Compare the range", "Linganisha modeli")}</a></div>
      <p className="la-caption la-selection-note">{t("Working reach and ladder length are different measurements. Confirm the exact model before ordering.", "Urefu wa kufikia na urefu wa ngazi ni vipimo tofauti. Thibitisha modeli husika kabla ya kuagiza.")}</p>
    </div>
  </div>;
}
