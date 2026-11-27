# Validation evidence

Story: Equipment mega-menu / ladder landing → broad group → specific family/material/model filters → authoritative model reference → existing contact journey with editable product context.

## Passed locally

- Production-mode `npm run build`, using the unchanged preflight, `CI=true` and the existing allowed local Preview identity. Database was empty synthetic PGlite over loopback, named `bm_preview_ci`, under `bm_preview_runtime_ci`; notifications disabled. No hosted database connection or credentials.
- `npx tsc --noEmit` after Prisma generation: passed.
- Full `npm run lint`: passed.
- `git diff --check`: passed.
- Coverage tests compare all 118 models against an independent PDF range transcription, including full TDL4 configuration. Unique records, all 16 families, broad-group memberships, combined filters, status handling, code discrepancies, price privacy and existing quotation URL contracts checked.
- Final automated suite: **336 passed, 0 failed**, across 287 top-level tests (16.97 seconds).
- Chrome visual review: EN and SW at 1440px desktop and 390px mobile; screenshots saved under `screenshots/`. Desktop category cards and SW mobile cards display full products. Observed image decoding and no horizontal overflow. The five photographed groups use native original sources; telescopic is explicitly pending.
- Browser navigation: telescopic group returns 15 references; household steel filter returns 5; SW stick aluminium returns 4; FFL43 detail resolves correctly.
- Existing contact journey: product `Fundi FFL43`, subject and multiline initial brief reach stage 3. Edited brief survives Back / Continue. Only synthetic `example.invalid` identity used; form reset after verification. No POST, office notification or external message.
- Browser metadata: correct SW document language, catalogue canonical excluding family facets, reciprocal en/sw/x-default, Preview noindex/nofollow. Source and unit inspection confirms reduced-motion override and server-rendered GET filters; JavaScript-disabled browser mode was not separately exercised.
- Price audit: no PDF formatted distributor prices in ladder application/data/component files; all catalogue prices null; no supplier PDF in public assets. Only supplier image files were copied into public assets, unchanged.
- React review: server components for reference content and filtering; no new hydration state/effects/listeners/dependencies; shared language types; native labelled forms, named links, heading hierarchy, focus styles, bounded CSS motion and image dimensions.

## Limits and outstanding acceptance

- Empty PGlite is a local functional fixture, not the restricted hosted Preview database. It logged connection-close warnings during unrelated service prerenders while the production build still completed. It does not establish full hosted-database or service-page runtime acceptance.
- Fresh Chrome headless automation did not start reliably on this Mac and was stopped. Visual and interactive evidence was collected through the connected Chrome browser instead. Screenshots and BROWSER-QA.json are the actual completed browser checks.
- No final enquiry submission/persistence was exercised in the browser because backend contracts were unchanged. Existing automated enquiry integration/regression tests cover those contracts.
- No hosted Preview/production acceptance, deployment, push, merge or external messaging was performed. Local servers were stopped after checks.
- Supplier references remain distinct from BM-confirmed products. 50 supplier-labelled individual images; 68 exact-model photographs await verification; complete model specification confirmation remains pending.
- High-quality photography requirement is not fully met until a suitable original telescopic steel category image and missing family/model originals are supplied/authorized and checked. Do not promote a low-resolution PDF crop or an invented exact-model rendering.

**Recommendation: HOLD for full protected Preview acceptance until the image/specification gaps are resolved. Local source and screenshots are ready for owner review.**
