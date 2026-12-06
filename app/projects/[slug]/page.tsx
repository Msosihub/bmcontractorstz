import { contentLabel } from "@/lib/content/labels";
import { navigationSnapshot } from "@/lib/navigation/server";
import { notFound } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { projects } from "@/lib/content/reader";
import { contentSource } from "@/lib/content/source.mjs";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import { ProjectGallery } from "@/components/content/ProjectGallery";
import { ProjectFeedback } from "@/components/content/ProjectFeedback";
import { ProjectImage } from "@/components/content/ProjectImage";
import { ProjectVideo } from "@/components/content/ProjectVideo";
import "@/components/content/projects.css";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string; feedback?: string }>;
};
async function record(props: Props) {
  const { slug } = await props.params,
    lang: "en" | "sw" = (await props.searchParams).lang === "sw" ? "sw" : "en";
  if (contentSource() !== "payload") return { p: null, lang };
  const r = await projects(lang);
  return { p: r.records.find((p) => p.slug === slug), lang };
}
export async function generateMetadata(props: Props) {
  const { p, lang } = await record(props);
  if (!p) return { robots: { index: false, follow: false } };
  const meta = pageMetadata(
    "/projects/" + p.slug,
    lang,
    [p.seoTitle, p.seoDescription],
    true,
  );
  return {
    ...meta,
    ...(p.isDemo ? { robots: { index: false, follow: false, noimageindex: true } } : {}),
    openGraph: {
      ...meta.openGraph,
      images: [
        {
          url: SITE_URL + "/api/content-media/" + p.cover.id + "/desktop",
          alt: p.cover.alt,
        },
      ],
    },
  };
}
export default async function Page(props: Props) {
  const { p, lang } = await record(props);
  if (!p) notFound();
  const { unpublished } = await navigationSnapshot();
  const relatedServices = p.relatedServices.filter((s) => !unpublished.has(s));
  const sw = lang === "sw",
    path = "/projects/" + p.slug,
    brief = sw
      ? "Ningependa kujadili mfumo unaofanana na: " + p.title
      : "Please discuss a similar system to: " + p.title,
    url = (kind: string) =>
      "/" +
      kind +
      "?" +
      new URLSearchParams({
        lang,
        subject: "Project enquiry: " + p.title,
        serviceType: p.relatedServices[0] || "Project assessment",
        brief,
      });
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: sw ? "Mwanzo" : "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: sw ? "Miradi" : "Projects",
        item: SITE_URL + "/projects",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: p.title,
        item: SITE_URL + path,
      },
    ],
  };
  return (
    <>
      <Header lang={lang} />
      <main id="main" tabIndex={-1} className="premium-main pc-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\u003c"),
          }}
        />
        <nav
          className="pc-breadcrumb"
          aria-label={sw ? "Njia ya ukurasa" : "Breadcrumb"}
        >
          <a href={"/?lang=" + lang}>{sw ? "Mwanzo" : "Home"}</a>
          <span>/</span>
          <a href={"/projects?lang=" + lang}>{sw ? "Miradi" : "Projects"}</a>
        </nav>
        <header className="pc-case-hero">
          <p className="eyebrow">
            {contentLabel(p.industry, lang)} · {contentLabel(p.category, lang)}
          </p>
          {p.isDemo && (
            <p className="pc-demo">
              {sw ? "Mfano wa kuonyesha mfumo. Hakuna kazi iliyotekelezwa kwa mteja." : "Demonstration project. Illustrative scenario and photography."}
            </p>
          )}
          <h1>{p.title}</h1>
          <p className="lead">{p.summary}</p>
          <div className="pc-case-meta">
            <span>{p.isDemo ? p.location.country : [p.location.city, p.location.region, p.location.country].join(", ")}</span>
            {!p.isDemo && <span>{p.completionPeriod}</span>}
            {!p.isDemo && p.customerName && <span>{p.customerName}</span>}
          </div>
        </header>
        <div className="pc-case-photo">
          <ProjectImage image={p.cover} mobile={p.mobileCover} priority />
        </div>
        <div className="pc-detail">
          {p.detailedCaseStudy &&
            (
              [
                ["requirements", sw ? "Mahitaji" : "The brief"],
                ["scope", sw ? "Wigo wa kazi" : "Scope of work"],
                ["solution", sw ? "Suluhisho" : "Engineering approach"],
                ["equipment", sw ? "Vifaa na mifumo" : p.isDemo ? "Proposed systems" : "Installed systems"],
                [
                  "commissioning",
                  sw ? "Ufungaji na majaribio" : "Installation & commissioning",
                ],
                [
                  "outcomes",
                  p.isDemo ? (sw ? "Matokeo yanayotarajiwa" : "Intended outcomes") : (sw ? "Matokeo yaliyothibitishwa" : "Documented outcomes"),
                ],
                [
                  "handover",
                  sw ? "Makabidhiano na matengenezo" : "Handover & maintenance",
                ],
              ] as const
            ).map(
              ([key, title]) =>
                p[key] && (
                  <section className="section" key={key}>
                    <p className="eyebrow">
                      {sw ? "MAELEZO YA MRADI" : "PROJECT RECORD"}
                    </p>
                    <h2>{title}</h2>
                    <p>{p[key]}</p>
                  </section>
                ),
            )}
          <ProjectGallery images={p.gallery.length ? [{ ...p.cover, caption: p.cover.alt }, ...p.gallery.filter(image => image.id !== p.cover.id)] : []} lang={lang} />
          {p.videoId && /^[A-Za-z0-9_-]{11}$/.test(p.videoId) && (
            <>
              {p.isDemo && <p>{sw ? "Video rejea kutoka BM Contractors. Inaonyesha kazi katika eneo tofauti na mfano huu." : "Related footage from BM Contractors, filmed at a different site from this example."}</p>}
              <ProjectVideo videoId={p.videoId} lang={lang}
                poster={<ProjectImage image={{ ...p.cover, alt: "" }} mobile={p.mobileCover} />}
              />
            </>
          )}
          <section className="section">
            <h2>{sw ? "Huduma zinazohusiana" : "Related expertise"}</h2>
            <div className="pc-case-meta">
              {relatedServices.map((s) => (
                <a
                  className="text-link"
                  key={s}
                  href={"/services/" + s + "?lang=" + lang}
                >
                  {contentLabel(s, lang)} ↗
                </a>
              ))}
              {p.relatedProductPaths.map((x) => (
                <a
                  className="text-link"
                  key={x.path}
                  href={x.path + "?lang=" + lang}
                >
                  {sw ? "Vifaa vinavyohusiana" : "Related equipment"} ↗
                </a>
              ))}
            </div>
          </section>
        </div>
        <ProjectFeedback project={p.id} lang={lang} saved={(await props.searchParams).feedback === "saved"} />
        <section className="brief-band">
          <h2>
            {sw
              ? "Tuangalie mahitaji ya eneo lako."
              : "Let’s consider your site."}
          </h2>
          <div>
            <a className="button" href={url("contact")}>
              {sw ? "Omba makadirio" : "Request a quotation"} ↗
            </a>
            <a className="text-link" href={url("request-site-survey")}>
              {sw ? "Omba ukaguzi wa eneo" : "Request a site survey"} ↗
            </a>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
