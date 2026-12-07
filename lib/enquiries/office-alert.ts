import { notifyBmOffice } from "@/lib/africasTalking";
import { purposeOptions } from "./journey";
import { crmLiveConfigured } from "./crm-client";
import { salesRouting } from "./crm-contract";
import type { EnquiryInput } from "./validation";

export async function notifyWebsiteEnquiry(kind: "contact" | "survey", reference: string, input: EnquiryInput) {
  if (crmLiveConfigured()) return;
  const category = purposeOptions.find(option => option.value === input.purpose)?.en ||
    (kind === "survey" ? "Site survey" : "Website enquiry");
  const location = salesRouting(input.location).region;
  const path = new URL("/admin/enquiries", "https://www.bmcontractorstz.com");
  path.searchParams.set("ref", reference);
  await notifyBmOffice(`${reference} | ${category}${location ? " | " + location : ""}\n${path.href}`);
}
