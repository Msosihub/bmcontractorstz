import { Suspense } from "react";
import { credentials } from "@/lib/content/reader";
import { contentSource } from "@/lib/content/source.mjs";
import "./projects.css";
type Props = { lang: "en" | "sw"; stream?: boolean };

function CredentialsLink({ lang }: Pick<Props, "lang">) {
  return (
    <a href={`/about?lang=${lang}#credentials`}>
      {lang === "sw" ? "Angalia sifa na usajili wa kampuni" : "View company credentials"}
    </a>
  );
}

export function CompanyCredentials({ lang, stream = false }: Props) {
  if (contentSource() !== "payload") return null;
  const sw = lang === "sw";
  const records = <CredentialRecords lang={lang} stream={stream} />;
  return (
    <section id="credentials" className="section">
      <p className="eyebrow">
        {sw ? "SIFA NA USAJILI WA KAMPUNI" : "COMPANY CREDENTIALS"}
      </p>
      <h2>
        {sw
          ? "Ushahidi unaofaa. Taarifa zilizopitiwa."
          : "Relevant evidence. Reviewed information."}
      </h2>
      <p>
        {sw
          ? "Tunachapisha taarifa zilizoidhinishwa tu. Nyaraka binafsi na taarifa za utambulisho haziwekwi hadharani."
          : "Only reviewed, approved information is published. Private certificates and personal identification remain confidential."}
      </p>
      {/* About renders the same records inline, including for visitors without JS. */}
      {stream ? (
        <Suspense fallback={<p><CredentialsLink lang={lang} /></p>}>
          {records}
        </Suspense>
      ) : records}
    </section>
  );
}

async function CredentialRecords({ lang, stream }: Props) {
  const { records, available } = await credentials(lang);
  const sw = lang === "sw";
  if (!available) {
    return (
      <p>
        {sw ? "Taarifa hazipatikani kwa muda." : "Credential records are temporarily unavailable."}
        {stream && <> <CredentialsLink lang={lang} /></>}
      </p>
    );
  }
  if (!records.length) {
    return (
      <p>
        {sw
          ? "Hakuna rekodi iliyoidhinishwa kuchapishwa hapa kwa sasa. Omba uthibitisho unaohitajika kwa mradi wako."
          : "No credential record is approved for display here yet. Ask for the evidence relevant to your project."}
      </p>
    );
  }
  return (
    <div className="pc-credential-list">
      {records.map((c) => (
        <article key={c.slug} className="pc-credential">
          {c.isDemo && (
            <p className="pc-demo">DEMO — NOT A REAL BM CREDENTIAL</p>
          )}
          <p className="eyebrow">{c.issuer}</p>
          <h3>{c.title}</h3>
          <p>{c.summary}</p>
          {c.reference && <p>{c.reference}</p>}
          {c.publicNotes && <p>{c.publicNotes}</p>}
          {c.expiresAt && (
            <time dateTime={c.expiresAt}>
              {sw ? "Mwisho wa uhalali" : "Valid until"}:{" "}
              {new Date(c.expiresAt).toISOString().slice(0, 10)}
            </time>
          )}
        </article>
      ))}
    </div>
  );
}
