import { credentials } from "@/lib/content/reader";
import { contentSource } from "@/lib/content/source.mjs";
import "./projects.css";
export async function CompanyCredentials({ lang }: { lang: "en" | "sw" }) {
  if (contentSource() !== "payload") return null;
  const { records, available } = await credentials(lang),
    sw = lang === "sw";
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
      {!records.length ? (
        <p>
          {available
            ? sw
              ? "Hakuna rekodi iliyoidhinishwa kuchapishwa hapa kwa sasa. Omba uthibitisho unaohitajika kwa mradi wako."
              : "No credential record is approved for display here yet. Ask for the evidence relevant to your project."
            : sw
              ? "Taarifa hazipatikani kwa muda."
              : "Credential records are temporarily unavailable."}
        </p>
      ) : (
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
      )}
    </section>
  );
}
