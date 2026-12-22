import { after } from "next/server";
import { crmLiveConfigured } from "./crm-client";
import { processNextWebsiteEnquiry } from "./crm-worker";

// Call only after the intake transaction (or an authorized retry) commits.
// The queue is authoritative even if registration or execution is interrupted.
export function scheduleEnquiryDelivery(recordId: string) {
  if (!crmLiveConfigured()) return;
  try {
    after(async () => {
      try {
        await processNextWebsiteEnquiry(recordId);
      } catch {
        console.error("BM immediate enquiry delivery interrupted. Check the durable queue.");
      }
    });
  } catch {
    console.error("BM immediate delivery unavailable. Enquiry retained for daily recovery.");
  }
}
