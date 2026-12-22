import { cache } from "react";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { RecordImage } from "@/components/premium/RecordImage";
import { EnquiryLink } from "@/components/premium/Frame";
import { pageMetadata } from "@/lib/seo";
import { specificationEntries } from "@/lib/product-specifications.mjs";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

import { prisma } from "@/lib/prisma";
import { isLanguage, type Language } from "@/lib/i18n/config";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
  searchParams: Promise<{
    lang?: string;
  }>;
};

const publishedProduct = cache(async (slug: string) =>
  prisma.product.findFirst({
    where: { slug, isPublished: true },
    include: { category: true },
  }),
);

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lang = (await searchParams).lang === "sw" ? "sw" : "en";
  const product = await publishedProduct(slug);
  const title = product?.name || (lang === "sw" ? "Bidhaa" : "Product");
  const description =
    lang === "sw"
      ? "Ulizia bei, upatikanaji na maelezo ya " +
        title +
        " kutoka BM Contractors."
      : product?.description ||
        "Ask BM Contractors for product prices and availability.";
  // Product model has no translated description field yet. Keep SW accessible and self-canonical,
  // but do not advertise an incomplete translation in hreflang or index it.
  return pageMetadata("/products/" + slug, lang, [title, description], false);
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: PageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;

  const lang: Language = isLanguage(resolvedSearchParams.lang)
    ? resolvedSearchParams.lang
    : "en";

  const product = await publishedProduct(resolvedParams.slug);

  if (!product) {
    notFound();
  }
  const related = product.categoryId
    ? await prisma.product.findMany({
        where: {
          isPublished: true,
          categoryId: product.categoryId,
          id: { not: product.id },
        },
        orderBy: { createdAt: "desc" },
        take: 3,
      })
    : [];
  const sw = lang === "sw";
  const entries = specificationEntries(product.specifications);
  return (
    <>
      <Header lang={lang} />
      <main id="main" className="premium-main">
        <Breadcrumbs id="equipment" lang={lang} leaf={{title:product.name,href:"/products/"+product.slug}}/>
        <section className="product-detail section">
          <div>
            <p className="eyebrow">{sw?product.category?.nameSw||product.category?.nameEn:product.category?.nameEn}</p>
            <RecordImage kind="product" record={product} lang={lang} />
            <h1>{product.name}</h1>
            <p className="lead">{product.brand}</p>
            {sw && product.description && (
              <p className="scope-note">
                Maelezo ya bidhaa hii bado yako kwa Kiingereza; modeli
                haijatafsiriwa.
              </p>
            )}
            <p>{product.description}</p>
            <div className="product-price">
              {product.price !== null
                ? "TZS " + product.price.toLocaleString("en-US")
                : sw
                  ? "Omba bei na upatikanaji"
                  : "Request price & availability"}
            </div>
            <EnquiryLink
              lang={lang}
              subject={product.name}
              product={product.slug}
            />
          </div>
          <aside className="spec-sheet">
            <p className="eyebrow">
              {sw ? "TAARIFA ZA BIDHAA" : "PRODUCT RECORD"}
            </p>
            <h2>
              {sw
                ? "Vipimo vinavyoongoza uchaguzi."
                : "Details that guide the choice."}
            </h2>
            <dl>
              <div>
                <dt>{sw ? "Jina / modeli" : "Name / model"}</dt>
                <dd>{product.name}</dd>
              </div>
              <div>
                <dt>{sw ? "Chapa" : "Brand"}</dt>
                <dd>
                  {product.brand || (sw ? "Ithibitishwe" : "To be confirmed")}
                </dd>
              </div>
              {entries.map(([key, value], index) => (
                <div key={key + index}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {!entries.length && (
              <p className="scope-note">
                {sw
                  ? "Vipimo vya modeli hii bado havijaongezwa. Omba datasheet iliyo sahihi kabla ya kuagiza."
                  : "Model specifications have not yet been added. Request the correct datasheet before ordering."}
              </p>
            )}
            <p className="scope-note">
              {sw
                ? "Upatikanaji, dhamana, vifaa vinavyoambatana na bidhaa na gharama za ufungaji vithibitishwe kwenye nukuu."
                : "Confirm availability, warranty, included accessories and installation costs in the quotation."}
            </p>
          </aside>
        </section>
        {related.length > 0 && (
          <section className="section">
            <p className="eyebrow">
              {sw ? "VIFAA VINAVYOHUSIANA" : "RELATED EQUIPMENT"}
            </p>
            <h2>{sw ? "Kutoka kundi hili" : "In the same category"}</h2>
            <div className="record-grid">
              {related.map((x) => (
                <article key={x.id}>
                  <RecordImage kind="product" record={x} lang={lang} />
                  <h3>
                    <a href={"/products/" + x.slug + "?lang=" + lang}>
                      {x.name} ↗
                    </a>
                  </h3>
                </article>
              ))}
            </div>
          </section>
        )}
        <section className="brief-band">
          <div>
            <h2>
              {sw
                ? "Unanunua kwa jumla\nau kwa taasisi?"
                : "Buying for trade\nor an institution?"}
            </h2>
          </div>
          <div>
            <p>
              {sw
                ? "Ongeza idadi, BOQ na mahitaji ya uwasilishaji."
                : "Include quantities, BOQ and delivery requirements."}
            </p>
            <EnquiryLink
              lang={lang}
              subject={product.name}
              product={product.slug}
              trade
            />
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
