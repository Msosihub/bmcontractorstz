import { contentLabel } from "@/lib/content/labels";
import { navigationSnapshot } from "@/lib/navigation/server";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Photo } from "@/components/premium/Frame";
import { projects } from "@/lib/content/reader";
import { ProjectImage } from "./ProjectImage";
import "./projects.css";
export default async function ProjectsDirectory({
  lang,
  filters,
}: {
  lang: "en" | "sw";
  filters: { industry?: string; service?: string; location?: string };
}) {
  const sw = lang === "sw",
    [result, snapshot] = await Promise.all([
      projects(lang),
      navigationSnapshot(),
    ]),
    records = result.records,
    industries = [...new Set(records.map((p) => p.industry))],
    services = [
      ...new Set(
        records
          .flatMap((p) => p.relatedServices)
          .filter((s) => !snapshot.unpublished.has(s)),
      ),
    ],
    locations = [...new Set(records.filter((p) => !p.isDemo).map((p) => p.location.region))],
    shown = records.filter(
      (p) =>
        (!filters.industry || p.industry === filters.industry) &&
        (!filters.service || p.relatedServices.includes(filters.service)) &&
        (!filters.location || p.location.region === filters.location),
    ),
    featured = shown.filter((p) => p.featured),
    others = shown.filter((p) => !p.featured);
  const card = (p: (typeof records)[number]) => (
    <article className="pc-card" key={p.id}>
      <a href={"/projects/" + p.slug + "?lang=" + lang}>
        <div className="pc-card-photo">
          <ProjectImage image={p.cover} />
          {p.isDemo && (
            <span className="pc-demo">{sw ? "Mfano wa mradi" : "Demonstration project"}</span>
          )}
        </div>
        <div className="pc-card-copy" data-nosnippet={p.isDemo ? "" : undefined}>
          <p className="eyebrow">
            {contentLabel(p.industry, lang)} · {p.isDemo ? p.location.country : p.location.region}
          </p>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <span className="text-link">
            {sw ? "Angalia maelezo" : "Explore the project"} ↗
          </span>
        </div>
      </a>
    </article>
  );
  return (
    <>
      <Header lang={lang} />
      <main id="main" tabIndex={-1} className="premium-main pc-page">
        <section className="pc-hero">
          <div>
            <p className="eyebrow">
              {sw ? "MIRADI NA UFUNGAJI" : "PROJECTS & INSTALLATIONS"}
            </p>
            <h1>
              {sw ? "Kazi yenye kusudi." : "Work with purpose."}
              <em>
                {sw ? "Maelezo yenye ushahidi." : "A story with evidence."}
              </em>
            </h1>
            <p>
              {sw
                ? "Fahamu mahitaji na mifumo ya kila mradi. Tunachapisha kazi zilizotekelezwa baada ya kukagua ushahidi na kupata ruhusa ya mteja. Mifano ina alama yake."
                : "Explore the brief and systems behind each project. Completed installations are published with reviewed evidence and customer permission. Demonstrations are clearly labelled."}
            </p>
            <a
              className="button"
              href={
                "/request-site-survey?lang=" +
                lang +
                "&serviceType=Project%20assessment"
              }
            >
              {sw ? "Jadili mradi wako" : "Discuss your project"} ↗
            </a>
          </div>
          <Photo asset="engineering" lang={lang} />
        </section>
        <nav
          className="pc-breadcrumb"
          aria-label={sw ? "Njia ya ukurasa" : "Breadcrumb"}
        >
          <a href={"/?lang=" + lang}>{sw ? "Mwanzo" : "Home"}</a>
          <span>/</span>
          <span>{sw ? "Miradi" : "Projects"}</span>
        </nav>
        {records.length > 0 && (
          <section className="section pc-filter">
            <form method="get">
              <input type="hidden" name="lang" value={lang} />
              {[
                [sw ? "Sekta" : "Industry", "industry", industries],
                [sw ? "Huduma" : "Service", "service", services],
                [sw ? "Mkoa" : "Region", "location", locations],
              ].map(([label, name, values]) => (
                <label key={String(name)}>
                  {String(label)}
                  <select
                    name={String(name)}
                    defaultValue={filters[name as keyof typeof filters] || ""}
                  >
                    <option value="">{sw ? "Zote" : "All"}</option>
                    {(values as string[]).map((v) => (
                      <option key={v} value={v}>
                        {contentLabel(v, lang)}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
              <button className="button" type="submit">
                {sw ? "Chuja miradi" : "Filter projects"} ↗
              </button>
            </form>
          </section>
        )}
        {!records.length ? (
          <section className="section pc-empty">
            <p className="eyebrow">
              {sw ? "UCHAPISHAJI MAKINI" : "CAREFUL PUBLICATION"}
            </p>
            <h2>
              {!result.available
                ? sw
                  ? "Taarifa hazipatikani kwa muda."
                  : "Project records are temporarily unavailable."
                : sw
                  ? "Rekodi nzuri inaanza na ushahidi."
                  : "A good record begins with evidence."}
            </h2>
            <p>
              {sw
                ? "Tunaweka hapa kazi zilizoidhinishwa kuchapishwa. Hatutumii picha za mifano kama ushahidi wa mradi wa BM. Wasiliana nasi kuhusu mahitaji yako."
                : "Approved project records belong here. We do not use illustrative photographs as evidence of completed BM work. Talk to us about your requirements."}
            </p>
            <a className="text-link" href={"/contact?lang=" + lang}>
              {sw ? "Wasiliana nasi" : "Talk to our team"} ↗
            </a>
          </section>
        ) : (
          <>
            {featured.length > 0 && (
              <section className="section">
                <p className="eyebrow">
                  {sw ? "MIRADI ILIYOANGAZIWA" : "SELECTED WORK"}
                </p>
                <div
                  className={
                    "pc-grid pc-featured" +
                    (featured.length === 1 ? " pc-single" : "")
                  }
                >
                  {featured.map(card)}
                </div>
              </section>
            )}
            <section className="section">
              <div className="pc-grid">{others.map(card)}</div>
              {!shown.length && (
                <p>
                  {sw
                    ? "Hakuna mradi unaolingana na chaguo hili."
                    : "No projects match these filters."}{" "}
                  <a href={"/projects?lang=" + lang}>
                    {sw ? "Onyesha zote" : "Clear filters"}
                  </a>
                </p>
              )}
            </section>
          </>
        )}
        <section className="brief-band">
          <h2>
            {sw
              ? "Mahitaji yako. Mpango unaofaa."
              : "Your requirements. A considered plan."}
          </h2>
          <div>
            <p>
              {sw
                ? "Chagua mifumo kulingana na matumizi ya jengo lako."
                : "Choose systems around the way your building works."}
            </p>
            <a className="text-link" href={"/services?lang=" + lang}>
              {sw ? "Fahamu huduma zetu" : "Explore our expertise"} ↗
            </a>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
