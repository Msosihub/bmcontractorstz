import { FooterContacts } from "@/components/premium/OfficeContacts";
import { navigationHref } from "@/lib/navigation/href";
import { siteConfig } from "@/data/site";
import navigation from "@/data/footer-navigation.json";
import Image from "next/image";
import type { Language } from "@/lib/i18n/config";

const socialLinks = [
  { name: "YouTube", href: siteConfig.social.youtube, mark: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></> },
  { name: "Instagram", href: siteConfig.social.instagram, mark: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></> },
  { name: "Facebook", href: siteConfig.social.facebook, mark: <path d="M14 21v-8h3l.5-3H14V8.3c0-1 .3-1.3 1.4-1.3H18V4.3a17 17 0 0 0-2.6-.3C12.6 4 11 5.6 11 8.5V10H8v3h3v8" /> },
];

export function Footer({
  lang,
  imageNotice = true,
}: {
  lang: Language;
  imageNotice?: boolean;
}) {
  const sw = lang === "sw";
  return (
    <footer
      className="premium-footer"
      data-content-owner="siteConfig + reviewed footer navigation"
    >
      <div className="footer-introduction">
        <div>
          <a className="brand" href={"/?lang=" + lang}>
            <Image
              src="/assets/official-logo.png"
              width={42}
              height={46}
              alt="BM Contractors"
            />
            <span>
              BM CONTRACTORS
              <small>
                {sw
                  ? "Usalama. Uhandisi. Teknolojia."
                  : "Security. Engineering. Technology."}
              </small>
            </span>
          </a>
          <p>
            {sw
              ? "Vifaa vya ulinzi na uhandisi. Ugavi, ufungaji na huduma za kiufundi."
              : "Security and engineering equipment. Supply, installation and technical support."}
          </p>
        </div>
        <a className="footer-enquiry" href={"/contact?lang=" + lang}>
          {sw ? "Omba bei" : "Request a quotation"}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="footer-directory">
        {navigation.map((group) => {
          const visibleCount = group.id === "core" ? 4 : 3;
          const links = group.links.map((link) => {
            const href =
              "query" in link
                ? "/products?" +
                  new URLSearchParams({ lang, q: link.query }).toString()
                : navigationHref(link.href, lang);
            return (
              <li key={href}>
                <a href={href}>{link[lang]}</a>
              </li>
            );
          });
          return (
            <nav key={group.id} aria-labelledby={"footer-" + group.id}>
              <h2 id={"footer-" + group.id}>{group[lang]}</h2>
              <ul>{links.slice(0, visibleCount)}</ul>
              {links.length > visibleCount && (
                <details className="footer-more">
                  <summary>
                    {sw ? "Zaidi" : "More"} <span aria-hidden="true">+</span>
                  </summary>
                  <ul>{links.slice(visibleCount)}</ul>
                </details>
              )}
            </nav>
          );
        })}
      </div>
      <FooterContacts lang={lang} />
      <nav
        className="footer-shortcuts"
        aria-label={
          sw
            ? "Njia fupi za mawasiliano na huduma"
            : "Contact and service shortcuts"
        }
      >
        <a href="/whatsapp">WhatsApp · {siteConfig.whatsapp.label} ↗</a>
        <a href="/huduma" lang="sw">
          Huduma kwa Kiswahili ↗
        </a>
        <a href="#main">{sw ? "Rudi juu" : "Back to top"} ↑</a>
      </nav>
      <nav className="footer-social" aria-label={sw ? "BM kwenye mitandao ya kijamii" : "BM social profiles"}>
        {socialLinks.map(({ name, href, mark }) => (
          <a key={name} href={href} aria-label={sw ? `BM kwenye ${name}` : `BM on ${name}`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{mark}</svg>
          </a>
        ))}
      </nav>
      <p className="disclosure">
        {imageNotice
          ? sw
            ? "Modeli, bei, upatikanaji na mahitaji ya kiufundi huthibitishwa kwenye makadirio ya gharama."
            : "Models, prices, availability and technical requirements are confirmed in the quotation."
          : sw
            ? "Modeli, bei, upatikanaji na mahitaji ya kiufundi huthibitishwa kwenye makadirio."
            : "Models, prices, availability and technical requirements are confirmed in your quotation."}
      </p>
      <div className="footer-bottom">
        <span>© 2026 BM Engineering Contractors Limited</span>
        <div>
          <a href={"/privacy-policy?lang=" + lang}>
            {sw ? "Faragha" : "Privacy"}
          </a>
          <a href={"/terms?lang=" + lang}>{sw ? "Masharti" : "Terms"}</a>
        </div>
      </div>
    </footer>
  );
}
