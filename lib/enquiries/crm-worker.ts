import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { sendSms } from "@/lib/africasTalking";
import { purposeOptions } from "./journey";
import { commissioningSmsRecipient, crmLeadLink, salesRouting } from "./crm-contract";
import { CrmDeliveryError, crmLiveConfigured, deliverWebsiteLead } from "./crm-client";

const maxAttempts = 8;
const leaseMs = 2 * 60_000;
const utcLater = (ms: number) => new Date(Date.now() + ms);

export async function processNextWebsiteEnquiry() {
  if (!crmLiveConfigured()) return "disabled";

  const now = new Date();
  const due = { state: { in: ["PENDING", "PROCESSING"] }, availableAt: { lte: now }, attempts: { lt: maxAttempts } };
  const candidate = await prisma.websiteEnquirySync.findFirst({ where: due, orderBy: { availableAt: "asc" } });
  if (!candidate) return "empty";
  const lease = randomUUID();
  const claimed = await prisma.websiteEnquirySync.updateMany({
    where: { ...due, recordId: candidate.recordId },
    data: { state: "PROCESSING", lease, availableAt: utcLater(leaseMs), attempts: { increment: 1 } },
  });
  if (!claimed.count) return "busy";

  const locked = { recordId: candidate.recordId, lease };
  // Keep provider calls outside database transactions. A retry always looks up the exact CRM id first.
  let outcome;
  let testRecipient;
  try {
    const select = { fullName: true, phone: true, email: true, message: true, createdAt: true };
    const customer = candidate.kind === "contact"
      ? await prisma.contactMessage.findUnique({ where: { id: candidate.recordId }, select })
      : await prisma.siteSurveyRequest.findUnique({ where: { id: candidate.recordId }, select });
    if (!customer) throw new CrmDeliveryError("ENQUIRY_MISSING", false);
    outcome = await deliverWebsiteLead(candidate, customer, process.env.BM_WEBSITE_CRM_API_KEY!);
    testRecipient = commissioningSmsRecipient(candidate, customer, process.env.BM_WEBSITE_CRM_TEST_SMS);
  } catch (error) {
    const attempts = candidate.attempts + 1;
    const retry = (error instanceof CrmDeliveryError ? error.retryable : true) && attempts < maxAttempts;
    await prisma.websiteEnquirySync.updateMany({
      where: locked,
      data: {
        state: retry ? "PENDING" : "FAILED", lease: null,
        availableAt: utcLater(Math.min(60, 2 ** attempts) * 60_000),
        failureCode: error instanceof CrmDeliveryError ? error.code : "SYNC_UNAVAILABLE",
      },
    });
    return retry ? "retry-pending" : "failed";
  }

  // Claim the SMS once. A crash or ambiguous provider outcome must be reviewed, never replayed automatically.
  const suppressHistoricalAlert = candidate.smsState === "SKIPPED";
  const expectedSmsState = suppressHistoricalAlert ? "SKIPPED" : "PENDING";
  const synced = await prisma.websiteEnquirySync.updateMany({
    where: { ...locked, smsState: expectedSmsState },
    data: {
      state: "SYNCED", lease: null, crmLeadId: outcome.leadId, assignedStaff: outcome.staff,
      failureCode: null, smsState: suppressHistoricalAlert ? "SKIPPED" : "SENDING",
    },
  });
  if (!synced.count) return "busy";
  if (suppressHistoricalAlert) return "synced";
  const staffRecipient = outcome.staff === "Anna" ? process.env.BM_WEBSITE_CRM_ANNA_SMS! : process.env.BM_WEBSITE_CRM_ELIZA_SMS!;
  const recipient = testRecipient === undefined ? staffRecipient : testRecipient;
  const category = purposeOptions.find(option => option.value === candidate.category)?.en ?? "Website enquiry";
  const location = salesRouting(candidate.location).region;
  const text = `${candidate.reference} | ${category}${location ? " | " + location : ""}\n${crmLeadLink(outcome.leadId)}`;
  let smsState = "FAILED";
  if (recipient) {
    smsState = "UNCERTAIN";
    try {
      const response = await sendSms(recipient, text);
      const messages = (response.data as { SMSMessageData?: { Recipients?: { statusCode?: number }[] } })?.SMSMessageData?.Recipients;
      if (messages?.length === 1) smsState = messages[0].statusCode === 101 ? "ACCEPTED" : "FAILED";
    } catch {
      // The provider request may have reached the gateway. Keep the uncertainty visible.
    }
  }
  await prisma.websiteEnquirySync.updateMany({
    where: { recordId: candidate.recordId, smsState: "SENDING" }, data: { smsState },
  });
  return "synced";
}
