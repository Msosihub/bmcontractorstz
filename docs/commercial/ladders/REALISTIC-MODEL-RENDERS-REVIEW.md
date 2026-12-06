> Follow-up audit: see [RENDER-AUDIT-REVIEW.md](RENDER-AUDIT-REVIEW.md). Ten renders and catalogue introductory content were subsequently corrected; the earlier review below describes checkpoint 985dc01.

# Realistic ladder model renders — local review, 27 November 2026

This replaces the previous 44 configuration drawings with individually generated photorealistic studio renders. All 118 authoritative records now have a visual: 74 unchanged supplier-labelled model photographs and 44 unique reference-based renders. No new model photograph has been authenticated. Product records, source status, quotations and publication status remain unchanged; supplier originals and full specifications remain outstanding.

Owner authorized realistic creation from the existing photographs. Generated with the **built-in image_gen** tool, one asset per call, with count corrections and visual review. Rejected attempts are excluded from the final set. Complete final prompts, portable reference inputs, accepted poses and review observations are in [REALISTIC-RENDER-PROMPTS.json](REALISTIC-RENDER-PROMPTS.json). Native PNG masters: `render-originals/`. WebP delivery: `public/images/ladders/renders/`; each model has a full native-resolution asset and a 480px responsive asset, produced by `scripts/prepare-ladder-renders.mjs`. No final vector artwork remains in the catalogue.

The native images contain at least 1.5 million pixels, with a minimum short edge of 959px. No upscaling. Source hashes and responsive asset hashes are recorded in `lib/catalogue/ladders/renders.json`. All 44 final render hashes are distinct. Creation references establish colour, materials and general construction; they do not prove exact physical fittings, finishes, proportions, load rating or permitted operating configuration.

## Count and material review

Visible treads/rungs were counted against the PDF model configuration. The compact FFL47-FRP, folded-flat FFL210/212/214 and nested MEL214/216-FRP intentionally show a storage pose. Their front row counts are visible; hidden/aligned rear sections are inferred and are not independently verified. A top tool cap or hinge housing is not counted as an additional tread. These are commercial visualisations, not engineering drawings or manufacturer use instructions.

| Model | Supplier configuration | Material | Accepted visible review |
| --- | --- | --- | --- |
| FFL46-FRP | 4 x 6 STEP | fibreglass | {"sectionCounts": [6, 6, 6, 6]} |
| FFL47-FRP | 4 x 7 STEP | fibreglass | {"visibleRows": 7, "pose": "Four-section compact folded transport bundle; front rows counted, other panels partly occluded"} |
| FFL48-FRP | 4 x 8 STEP | fibreglass | {"sectionCounts": [8, 8, 8, 8]} |
| FFL210 | 2 x 10 STEP | aluminium | {"visibleRows": 10, "pose": "Two sections folded flat; front tread rows counted, rear aligned/occluded"} |
| FFL212 | 2 x 12 STEP | aluminium | {"visibleRows": 12, "pose": "Two sections folded flat; rear aligned/occluded"} |
| FFL214 | 2 x 14 STEP | aluminium | {"visibleRows": 14, "pose": "Two sections folded flat; rear aligned/occluded"} |
| TSL6 | 2.3m - 6 STEP | steel | {"front": 6} |
| TSL7 | 2.7m - 7 STEP | steel | {"front": 7} |
| TSL9 | 3.5m - 9 STEP | steel | {"front": 9} |
| TSL10 | 3.9m - 10 STEP | steel | {"front": 10} |
| TSL11 | 4.3m - 11 STEP | steel | {"front": 11} |
| IDSL6 | 6 + 6 STEP | aluminium | {"front": 6, "rear": 6} |
| TSL12 | 4.7m - 12 STEP | steel | {"front": 12} |
| IDSL7 | 7 + 7 STEP | aluminium | {"front": 7, "rear": 7} |
| TSL13 | 5.1m - 13 STEP | steel | {"front": 13} |
| TSL14 | 5.5m - 14 STEP | steel | {"front": 14} |
| TSL15 | 5.9m - 15 STEP | steel | {"front": 15} |
| TDL5 | 2.1m x 2 (4.2m - 5+5 STEP) | steel | {"front": 5, "rear": 5} |
| TDL6 | 2.5m x 2 (5.0m - 6+6 STEP) | steel | {"front": 6, "rear": 6} |
| TDL7 | 2.9m x 2 (5.8m - 7+7 STEP) | steel | {"front": 7, "rear": 7} |
| TDL8 | 3.3m x 2 (6.6m - 8+8 STEP) | steel | {"front": 8, "rear": 8} |
| TDL9 | 3.7m x 2 (7.4m - 9+9 STEP) | steel | {"front": 9, "rear": 9} |
| ISWL14 | 14 STEP | aluminium | {"front": 14} |
| LNL43 | 4 x 3 STEP | aluminium | {"sectionCounts": [3, 3, 3, 3]} |
| LNL44 | 4 x 4 STEP | aluminium | {"sectionCounts": [4, 4, 4, 4]} |
| LNL45 | 4 x 5 STEP | aluminium | {"sectionCounts": [5, 5, 5, 5]} |
| LNL46 | 4 x 6 STEP | aluminium | {"sectionCounts": [6, 6, 6, 6]} |
| MEL214-FRP | 2 x 14 STEP | fibreglass | {"visibleRows": 14, "pose": "Two extension sections nested closed; rear aligned/occluded"} |
| MEL216-FRP | 2 x 16 STEP | fibreglass | {"visibleRows": 16, "pose": "Two extension sections nested closed; rear aligned/occluded"} |
| ISL5-FRP | 5 STEP | fibreglass | {"front": 5} |
| ISL6-FRP | 6 STEP | fibreglass | {"front": 6} |
| ISL7-FRP | 7 STEP | fibreglass | {"front": 7} |
| ISL8-FRP | 8 STEP | fibreglass | {"front": 8} |
| ISL10-FRP | 10 STEP | fibreglass | {"front": 10} |
| ISL12-FRP | 12 STEP | fibreglass | {"front": 12} |
| IDSL6-FRP | 6 + 6 STEP | fibreglass | {"front": 6, "rear": 6} |
| IDSL7-FRP | 7 + 7  STEP | fibreglass | {"front": 7, "rear": 7} |
| IDSL8-FRP | 8 + 8 STEP | fibreglass | {"front": 8, "rear": 8} |
| IDSL10-FRP | 10 + 10  STEP | fibreglass | {"front": 10, "rear": 10} |
| STL6 | 6 STEP | aluminium | {"front": 6} |
| IDSL12-FRP | 12 + 12  STEP | fibreglass | {"front": 12, "rear": 12} |
| STL8 | 8 STEP | aluminium | {"front": 8} |
| IDSL14-FRP | 14 + 14  STEP | fibreglass | {"front": 14, "rear": 14} |
| STL10 | 10 STEP | aluminium | {"front": 10} |

## Customer experience and sources

English/Kiswahili captions clearly distinguish model renders from exact photographs. The image-type filter exposes all 44 renders separately, and the old illustration filter is accepted as a compatibility alias. All 16 families, household red ladder chapter, selection chapter, shared Header/Footer, navigation and quotation/site-survey workflows are preserved. The supplier name is absent from customer-facing content. No prices, distributor margins, transport assumptions or unverified specifications were added.

Primary model reference: **LADDERS TRADE PRICES 2026.pdf**. Existing authorized source photographs were used as construction/material references; internal source: https://mepsfencing.com/collections/ladders. Per-asset input paths are in the prompt set and original photograph provenance remains in the earlier audit/provenance files. This is not a manufacturer partnership claim. `SOURCE-TO-CATALOGUE.csv` now links each new render while preserving its pending photographic status; `EXACT-PHOTOS-REQUIRED.csv` remains the 44-original checklist.

## Verification

- Focused suite: `node --test --test-concurrency=1 tests/ladders*.test.mjs`: **16 passed, 0 failed**. Covers 118 cards in both languages, hashes/decode/resolution, distinct assets, material/configuration metadata, pending exact-photo status, source inputs, filters and quote identity. These tests verify the delivery contract; actual visible rung counts were reviewed visually, not inferred from metadata tests.
- Production build including TypeScript: passed. Empty loopback fixture emitted service-query connection-close warnings during static generation; build completed. Scoped ESLint and `git diff --check`: passed.
- Browser: all 44 raster images decoded across four filtered pages, **12/12 + 12/12 + 12/12 + 8/8**. Twelve EN/SW observations at **320/375/390/820/1440/1920px**: no horizontal overflow, render labels present, correct filter selection, first image loaded, no supplier name in main content. Native GET filters returned **74 photos / 44 renders** and retained Kiswahili. SW detail loaded, retained model/equipment purpose/multiline quotation context. No submission.
- Four representative actual browser screenshots and JSON observations are in `realistic-render-review/`. Native PNG masters were also inspected individually during generation, then all 44 reviewed on three contact sheets retained in the local output folder.
- Reused unchanged full regression evidence: **353 passed / 0 failed**, 295 top-level tests, 15666.397209ms, documented in HOUSEHOLD-AND-EXACT-IMAGES.md. Existing 74-photo decode evidence reused because photos and records are unchanged. No new backend, schema, auth, dependency or provider changes.
- Actual JavaScript-disabled/reduced-motion browser emulation and whole-site accessibility certification were not performed. New images use server-rendered native picture markup and static local files; filters remain native GET navigation without client JavaScript.

Local catalogue: http://127.0.0.1:3078/catalogue/ladders?lang=en&visual=render#catalogue-models

Local implementation only. No push, PR, deploy, merge, migration, live messages or Production data access. Recommend owner visual review, followed by one separately authorized protected Preview with the established identity and notification safeguards. Exact supplier originals, hidden geometry and unconfirmed dimensions/fittings still require verification before treating these renders as exact-product evidence.
