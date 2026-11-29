# Trade supply — source audit and commercial boundaries

29 November 2026. Local-only milestone, based on released remote main5dcd0993d471ac1f3cb0053588890493ce7497a6 / tree0d308014098b793b6e9486016194d4ab345b6be6. Independent worktree trade/, branch codex/commercial-trade-supply-01. Production Hospitality and Ladders work remain separate.

## Existing architecture

No /trade page or redirect/destination existed in the released source. Existing trade calls to action appear on About, Products and Hikvision catalogue. components/premium/Frame.tsx EnquiryLink supports a trade subject prefix routed to the existing survey flow. Those existing links/routes are preserved. The new /trade page uses the same existing Contact/Survey context contract (subject/service, brief, language), plus the existing /whatsapp short URL. New models, account registration or request processors are unnecessary.

prisma/schema.prisma Product has one optional public price field and publication flag, not customer-group/wholesale/private price tables. prisma/seed/products.ts documents future technician/reseller price levels; it is not proof of an implemented pricing engine. No private CRM/ERP, supplier agreements, price groups, discounts, customer lists or internal stock were accessed. Existing technician, reseller, wholesale, retail and project buyer concepts are explanatory copy, not new permission tiers.

Typed navigation registry adds one independent published Trade destination under Equipment, one Equipment section and one active-group path condition. Five-group layout, existing /products destination and all published service/manufacturer catalogues remain intact. The sitemap already enumerates publicPages; adding /trade metadata contributes both language URLs only in eventual Production. Preview still returns an empty sitemap/disallow-all robots/noindex. Breadcrumbs reuse Home → Equipment → Trade. Trade is independent of publication queries; dependent catalogue links/references still honor withdrawn service filtering and recognized transport fallback. Identity/security faults propagate.

## Catalogue reuse

Ten published category pathways reuse existing references: CCTV/Hikvision; electric fence equipment; CENTURION gates; ZKTeco access/attendance; Fire Safety; Networking & Fibre; Telephony; Electrical supplies/panel guide; Solar/Inverters/Backup; Air Conditioning. No new product, duplicate SKU, inventory table or catalogue authority introduced. Real manufacturer images already accepted in the released reference catalogue are reused; see MEDIA-AND-TECHNICAL-REFERENCES.md.

Professional Ladders & Access is the eleventh enquiry category. Its independent catalogue is not published in this baseline; only sourcing enquiry is shown. A catalogue link is conditional on a real published catalogue-ladders navigation destination, never a guessed live URL. Ladders branches/assets remain untouched.

## Enquiry and commercial scope

Six buyer paths: technicians/installers; installation companies; retail/resellers; electrical/building contractors; hotels/schools/institutions; procurement/project teams. Buyer type, equipment category, model/specification, quantity, frequency, delivery destination and requested date remain editable message text. Mixed-item BOQs can be pasted; no new uploads. Equipment-only trade enquiries go to Contact, site assessment remains optional Survey. No checkout, order management, account approval, private price list, fixed discount/margin, credit term, stock promise, delivery guarantee or manufacturer appointment claimed.

Supply and technical support scope, exact equipment versions/accessories, price, availability, lead time, delivery and warranty remain quotation-confirmed. Offices remain Moshi and Arusha, addresses/phones inherited from the existing shared footer. No invented branch, staff identity, project, certification or supplier badge. Conceptual trade-counter/BOQ scenes are not evidence of BM premises or customers.

Payload CMS3 remains the separately selected long-term platform. The owner's brief mentions possible future group pricing; this milestone adds no Medusa/Payload backend or external integration and does not choose a new commerce architecture.
