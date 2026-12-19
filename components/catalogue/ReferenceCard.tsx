import Image from "@/components/media/ReliableLocalImage";
import type { Language } from "@/lib/i18n/config";
import type { ReferenceProduct } from "@/lib/catalogue/reference-types";
import { referenceStatus } from "@/lib/catalogue/reference-types";
import { solutionLinks } from "./links";
export function ReferenceCard({
  p,
  lang,
  namespace,
  quoteHref,
}: {
  p: ReferenceProduct;
  lang: Language;
  namespace: string;
  quoteHref?: string;
}) {
  const sw = lang === "sw";
  const photo = p.images[0];
  return (
    <article className="rc-card">
      {photo && (
        <a href={`${namespace}/${p.slug}?lang=${lang}`} className="rc-photo">
          <Image
            src={photo.src}
            width={640}
            height={640}
            sizes="(max-width:650px) 85vw, (max-width:1000px) 42vw, 28vw"
            alt={sw ? photo.altSw ?? photo.alt : photo.alt}
          />
          <span aria-hidden="true">↗</span>
        </a>
      )}
      <div className="rc-card-copy">
        <p className="eyebrow">{referenceStatus[p.classification][lang]}</p>
        <h3>
          <a href={`${namespace}/${p.slug}?lang=${lang}`}>{p.name}</a>
        </h3>
        <p>{p.summary[lang]}</p>
        <a
          className="ac-textlink"
          href={
            quoteHref ?? solutionLinks(
              lang,
              p.brand +
                " " +
                p.name +
                (p.category === "software"
                  ? sw
                    ? " — leseni na usanidi"
                    : " — licence & deployment"
                  : sw
                    ? " — bei ya vifaa"
                    : " — equipment price"),
            ).quote
          }
        >
          {sw ? "Omba bei ya sasa" : "Request Current Price"} ↗
        </a>
      </div>
    </article>
  );
}
