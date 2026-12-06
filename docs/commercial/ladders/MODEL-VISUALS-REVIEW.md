> Superseded locally by [realistic model renders](REALISTIC-MODEL-RENDERS-REVIEW.md). The drawing checkpoint below is historical; its SVG assets/generator have been removed from the current candidate.

# Individual ladder visuals — local review, 27 November 2026

Latest owner instruction authorizes designing missing visuals from existing references. This checkpoint implements a visual for every authoritative record while keeping photograph verification truthful: 118 records, 74 matched supplier-labelled photographs, 44 individually generated native SVG configuration illustrations. It does **not** establish 44 new exact-model photographs or verified physical dimensions/fittings.

## Research

Fresh public reads covered the primary supplier collection, ECA's five catalogue pages (118 image candidates), Little Ndovu LNL43 at Kenya Tech Store and STL8 at Supreme Networks. ECA repeats the same image for several different step counts and overlays retailer watermarks. The inspected folding 4x6/4x7/4x8 candidates repeat the same composition; likewise folding 2x10/2x12/2x14. The new external LNL43 image is a rendering of a multi-section ladder, and STL8 needs step-count/source-rights confirmation. None was promoted as a verified supplier original. No watermark was removed. No retailer image was installed as a BM model photo.

Internal research URLs (never customer-facing):
- https://mepsfencing.com/collections/ladders
- https://ecanetworks.com/category/ladders (pages 1–5)
- https://www.kenya-tech-store.co.ke/product/little-ndovu-lnl43-4-x-3-step-aluminum-ladder/
- https://supremenetworks.co.ke/product/stick-aluminum-ladder-stl8-8-step/

## Implementation

Each pending record receives a separate vector file in public/images/ladders/configurations. The deterministic generator is scripts/generate-ladder-illustrations.mjs; manifest/hashes and material/configuration are in lib/catalogue/ladders/illustrations.json. The existing products.json remains unchanged: pending photos stay pending and are not falsely recorded as images or published/stock-confirmed items.

Geometry expresses supplier section/tread counts, with material-toned rails, numbered model and configuration footer, and scalable vector detail. These are schematic interpretations, not assembly instructions, scale drawings or guarantees of exact colour, profile, hinge/lock construction or accessories. No unverified dimensions, load ratings or certifications were added. Each catalogue card explicitly says Configuration illustration / Mchoro wa mpangilio. Model pages explain that actual appearance/dimensions/fittings need confirmation. English and Kiswahili retain all quotation context and language. A native GET Image type filter separates the 74 photographs from the 44 illustrations; pagination preserves it. No second product record, route, inventory or backend.

SOURCE-TO-CATALOGUE.csv now includes the illustration path alongside the original photographic status. EXACT-PHOTOS-REQUIRED.csv remains the accurate 44-original request list. Earlier exact-photo audit counts remain historical and are not overwritten as complete.

## Verification and boundary

Focused ladder tests verify 118 cards render images in both languages, every pending model has individual hashed art, drawn section/rung counts match its configuration, all 44 photographic statuses remain pending, all 74 photos remain unchanged, no active/external SVG content, and photograph/illustration filters preserve canonical records and language. Native SVG/GET navigation works without client code; no new effects/timers/motion were added. Existing reduced-motion and no-JS architecture preserved.

See external local handover for final test/build/browser evidence, screenshots, commit/tree and archive identity. No live submission, supplier email, Production data access, push, PR, deploy, merge, migration or provider change. Recommend owner review of illustration treatment locally; exact-photo acceptance stays open until supplier originals are obtained. A protected Preview requires separate explicit authorization. AC, shared shell, landing composition and other workstreams remain unchanged.

### Final evidence

- Production build (including TypeScript): passed. The empty fixture logged service-query connection-close warnings during static generation; 64 static pages and the build completed. Local server started with verified loopback identity and notification suppression.
- Focused suite: 16 passed / 0 failed, 2316.924856ms; scoped ESLint and git diff --check passed.
- Browser: all 118 cards present across ten catalogue pages; 44 labelled illustrations. All 44 new SVGs separately decoded in four filtered pages (12/12, 12/12, 12/12, 8/8). The first quick all-page scroll sampled lazy-loaded photos and is not a claim that all 118 decoded in that pass; prior 74-photo decode evidence is reused because those files/records did not change. An overlong per-card scrolling check was interrupted and not counted as completed evidence.
- Twelve EN/SW responsive checks at 320/375/390/820/1440/1920px: no overflow; image-type selection and pagination language/filter persist.
- Native GET form selection returned 74 photographs, then 44 illustrations. SW model page photo loaded at native 1000px, no overflow, preserved language/equipment purpose/model and multiline quotation brief. No enquiry was submitted.
- Desktop EN and mobile SW screenshots saved here. Actual JS-disabled/reduced-motion browser emulation and whole-site accessibility certification were not performed. New feature consists of server markup, local static SVGs and native GET navigation; no JavaScript is required for art or filtering.
