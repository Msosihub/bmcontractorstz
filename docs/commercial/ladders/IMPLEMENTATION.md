# Current implementation

The editorial redesign supersedes the original landing presentation below. See [EDITORIAL-REDESIGN.md](EDITORIAL-REDESIGN.md) and [VALIDATION.md](VALIDATION.md) for the current design, verification and authorization boundary. The source coverage and catalogue contracts described below remain in effect.

## Original catalogue milestone (historical)

# Professional Ladders & Access Equipment — local review

## Result and routes

- `/equipment/ladders?lang=en|sw`: premium equipment landing, six visual discovery groups, complete native family directory, three featured references, task guidance, material comparison and existing quotation handoff.
- `/catalogue/ladders?lang=en|sw`: server-rendered GET filters for broad group, 16 specific families, material, model search and verification status; 12 records per page. Combined filters and pagination preserve context and language; no JavaScript requirement.
- `/catalogue/ladders/[slug]?lang=en|sw`: one canonical record per supplier model. Unknown models return 404.
- `/blog/choosing-a-ladder-in-tanzania?lang=en|sw`: original short selection guide in the existing editorial architecture.
- Equipment mega-menu gains Ladders & access equipment and Complete ladder catalogue. Equipment directory contextual navigation links both destinations. The five groups and existing behavior remain intact.
- Shared bilingual SEO helpers, language switcher, breadcrumbs, sitemap preview safeguards and canonical handling are retained. Product structured offers/prices/availability/certification claims are deliberately absent.

## Coverage and publishing

The PDF has 118 unique models, all mapped exactly once in `lib/catalogue/ladders/products.json`. `SOURCE-TO-CATALOGUE.csv` accounts for every row. The 16 family/material filters include two/three-section extensions separately and both two/four-section folding aluminium configurations in one family.

All 118 are visible **supplier references**, not BM-confirmed saleable product records. No model is silently promoted to a confirmed product. Confirmed-product filter currently returns zero. Material and supplier configuration are verified against the PDF; exact dimensions, manufacturer-rated load, permitted working configurations, instructions, included items and commercial availability await supplier confirmation.

50 records have supplier-labelled individual-model images. 68 await exact-model image verification. IDSL images show group compositions or construction details, so they are used only for broad discovery and are not attached to exact SKU records. MEPS `SL` and PDF `KKSL` equivalence is explicitly unresolved for all eight Kazi Kazi models. No SL duplicate records were created. FFL47-FRP, MEL214-FRP, additional FFL2 configurations and other PDF-only models remain represented even when MEPS lacks matching material.

## Photography and quality boundary

Owner explicitly confirmed supplier image reuse on 27 November 2026. `MEDIA-PROVENANCE.json` records 66 original MEPS files, source pages, original URLs and measured native dimensions. Native files are copied unchanged; no PDF screenshot crops, fabricated exact-model AI imagery, or upscaled thumbnails are used. Site assets total approximately 3.6 MB, loaded on demand. Hero uses a 1400 × 1400 supplier original; the five photographed shopping groups use 922–1600 pixel originals. Aspect ratio, contain fitting and mobile crops preserve the complete product.

**Outstanding visual gate:** the authorized sources do not provide a suitable high-resolution telescopic steel photograph. Its visible, functional card is labelled as awaiting photography. High-resolution, exact-model originals are also needed for PDF-only families and the 68 pending records. The PDF's tiny embedded images are unsuitable for this owner's quality requirement. Do not claim every family/model has final photography or substitute another material's ladder.

## Confidentiality and enquiry workflow

The distributor PDF, extracted text, raw supplier web pages and private prices remain outside the checkout in local working files. No price conversion, margin, transport assumption or supplier PDF asset was added to public code, data, metadata or APIs. Catalogue price fields remain null. No live inventory, cart, payment flow, database schema, migration or new application dependency.

Quotation links and GET brief form use existing `/contact` parameters: lang, subject, product and editable brief. Advice prompts cover task, material, working reach, quantity and delivery location. The existing contact journey remains responsible for validation, persistence and notifications. No real message is sent by testing.

## Validation and release recommendation

See `VALIDATION.md` for exact results and verification limits. No production data/credentials or hosted infrastructure are used. No push, merge, deployment or hosted Preview was performed.

**HOLD for protected Preview acceptance under the complete high-quality imagery requirement.** Local functionality can be reviewed now. Resolve the telescopic category photograph and obtain model specifications/image confirmations listed in the checklist before treating the range as fully verified. Owner authorization remains required before any remote publication or deployment.
