import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { sendSms } from "@/lib/africasTalking";
import { purposeOptions } from "./journey";
import { crmLeadLink, salesRouting } from "./crm-contract";
import { CrmDeliveryError, crmLiveConfigured, deliverWebsiteLead } from "./crm-client";

const maxAttempts = 8;
const leaseMs = 2 * 60_000;
const utcLater = (ms: number) => new Date(Date.now() + ms);

export async function processNextWebsiteEnquiry(recordId?: string) {
  if (!crmLiveConfigured()) return "disabled";

  const now = new Date();
  const due = {
    ...(recordId === undefined ? {} : { recordId }),
    state: { in: ["PENDING", "PROCESSING"] },
    smsState: { in: ["PENDING", "SKIPPED"] },
    availableAt: { lte: now },
    attempts: { lt: maxAttempts },
  };
  const candidate = await prisma.websiteEnquirySync.findFirst({ where: due, orderBy: [{ availableAt: "asc" }, { recordId: "asc" }] });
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
  try {
    const select = { fullName: true, phone: true, email: true, message: true, createdAt: true };
    const customer = candidate.kind === "contact"
      ? await prisma.contactMessage.findUnique({ where: { id: candidate.recordId }, select })
      : await prisma.siteSurveyRequest.findUnique({ where: { id: candidate.recordId }, select });
    if (!customer) throw new CrmDeliveryError("ENQUIRY_MISSING", false);
    outcome = await deliverWebsiteLead(candidate, customer, process.env.BM_WEBSITE_CRM_API_KEY!);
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
  const recipient = outcome.staff === "Anna" ? process.env.BM_WEBSITE_CRM_ANNA_SMS! : process.env.BM_WEBSITE_CRM_ELIZA_SMS!;
  const category = purposeOptions.find(option => option.value === candidate.category)?.en ?? "Website enquiry";
  const location = salesRouting(candidate.location).region;
  const text = `${candidate.reference} | ${category}${location ? " | " + location : ""}\n${crmLeadLink(outcome.leadId)}`;
  let smsState = "UNCERTAIN";
  let failureCode: string | null = "SMS_PROVIDER_UNCERTAIN";
  try {
    const response = await sendSms(recipient, text);
    const messages = (response.data as { SMSMessageData?: { Recipients?: { statusCode?: unknown }[] } })?.SMSMessageData?.Recipients;
    const status = Array.isArray(messages) && messages.length === 1 ? messages[0]?.statusCode : undefined;
    const code = typeof status === "number" || typeof status === "string" ? String(status) : "";
    // Africa's Talking accepts 100 (processed), 101 (sent) and 102 (queued). Handset delivery is separate.
    if (["100", "101", "102"].includes(code)) {
      smsState = "ACCEPTED";
      failureCode = null;
    } else if (/^[45]\d{2}$/.test(code)) {
      smsState = "FAILED";
      failureCode = `SMS_PROVIDER_${code}`;
    }
  } catch {
    // The provider request may have reached the gateway. Keep the uncertainty visible.
  }
  await prisma.websiteEnquirySync.updateMany({
    where: { recordId: candidate.recordId, smsState: "SENDING" }, data: { smsState, failureCode },
  });
  return "synced";
}

// One 08:00 EAT recovery invocation. Leave 45s of the 120s function budget
// for an in-flight item (up to three 6.5s CRM calls, 10s SMS and DB work).
// Backoff starts at two minutes, so a retry cannot loop within this window.
export async function recoverWebsiteEnquiries() {
  const deadline = Date.now() + 75_000;
  const totals = { synced: 0, failed: 0, "retry-pending": 0, busy: 0 };
  for (let i = 0; i < 25 && Date.now() < deadline; i++) {
    const status = await processNextWebsiteEnquiry();
    if (status === "empty" || status === "disabled") return { status, totals };
    totals[status]++;
  }
  return { status: "bounded", totals };
}
