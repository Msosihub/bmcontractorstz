import { CRM_ORIGIN, WEBSITE_SOURCE, accountIds, crmLeadLink, salesRouting, type WebsiteEnquiry } from "./crm-contract";

export const CRM_ORIGIN_API = `${CRM_ORIGIN}/api/v1/`;

export class CrmDeliveryError extends Error {
  constructor(public readonly code: string, public readonly retryable: boolean) { super(code); }
}

type Customer = {
  fullName: string;
  phone: string | null;
  email: string | null;
  message: string | null;
  createdAt: Date;
};

export function crmLeadPayload(enquiry: WebsiteEnquiry, customer: Customer) {
  const route = salesRouting(enquiry.location);
  const parts = customer.fullName.trim().split(/\s+/);
  const lastName = parts.pop()!.slice(0, 100);
  const firstName = parts.join(" ").slice(0, 100);
  return {
    firstName: firstName || undefined,
    lastName,
    accountName: enquiry.organization || undefined,
    phoneNumber: customer.phone || undefined,
    emailAddress: customer.email || undefined,
    addressCity: route.region ? enquiry.location?.slice(0, 100) : undefined,
    addressState: route.region,
    addressCountry: "Tanzania",
    description: [
      WEBSITE_SOURCE, `Reference: ${enquiry.reference}`,
      `Name: ${customer.fullName}`,
      enquiry.location ? `Location: ${enquiry.location}` : "",
      enquiry.requestedItem ? `Requested: ${enquiry.requestedItem}` : "",
      customer.message || "",
    ].filter(Boolean).join("\n\n"),
    source: "Web Site",
    cWebsiteEnquiryId: enquiry.recordId,
    cWebsiteEnquiryReference: enquiry.reference,
    cWebsiteEnquirySource: WEBSITE_SOURCE,
    cWebsiteSubmittedAt: customer.createdAt.toISOString().slice(0,19).replace("T"," "),
    assignedUserId: accountIds[route.staff],
  };
}

export async function deliverWebsiteLead(
  enquiry: WebsiteEnquiry, customer: Customer, apiKey: string, request: typeof fetch = fetch,
) {
  const payload = crmLeadPayload(enquiry, customer);
  const headers = { "X-Api-Key": apiKey, "Content-Type": "application/json", Accept: "application/json" };
  const entry = new URL("Lead", CRM_ORIGIN_API);
  const search = new URL(entry);
  search.searchParams.set("where[0][type]", "equals");
  search.searchParams.set("where[0][attribute]", "cWebsiteEnquiryId");
  search.searchParams.set("where[0][value]", enquiry.recordId);
  search.searchParams.set("select", "id,cWebsiteEnquiryId,assignedUserId");
  search.searchParams.set("maxSize", "2");

  async function send(url: URL, body?: typeof payload) {
    try {
      return await request(url, {
        method: body ? "POST" : "GET", headers, body: body ? JSON.stringify(body) : undefined,
        redirect: "error", cache: "no-store", signal: AbortSignal.timeout(6500),
      });
    } catch { throw new CrmDeliveryError("CRM_TRANSPORT", true); }
  }
  async function json(response: Response) {
    if (!response.ok) throw new CrmDeliveryError(`CRM_HTTP_${response.status}`, response.status === 429 || response.status >= 500);
    return response.json().catch(() => { throw new CrmDeliveryError("CRM_INVALID_RESPONSE", false); });
  }
  function result(row: Record<string, unknown>, existing: boolean) {
    if (typeof row.id !== "string" || row.cWebsiteEnquiryId !== enquiry.recordId)
      throw new CrmDeliveryError("CRM_ORIGINAL_ID_MISMATCH", false);
    crmLeadLink(row.id);
    const assigned = Object.entries(accountIds).find(([, id]) => id === row.assignedUserId)?.[0];
    if (!assigned || (!existing && row.assignedUserId !== payload.assignedUserId))
      throw new CrmDeliveryError("CRM_ASSIGNMENT_UNVERIFIED", false);
    return { leadId: row.id, staff: assigned as keyof typeof accountIds, existing };
  }
  async function lookup() {
    const found = await json(await send(search));
    if (!Array.isArray(found?.list)) throw new CrmDeliveryError("CRM_LOOKUP_INVALID", false);
    if (found.list.length > 1 || found.total > 1) throw new CrmDeliveryError("CRM_DUPLICATES_FOUND", false);
    return found.list[0] ? result(found.list[0], true) : undefined;
  }

  const existing = await lookup();
  if (existing) return existing;
  const created = await send(entry, payload);
  if (created.status === 409) {
    const exactMatch = await lookup();
    if (exactMatch) return exactMatch;
  }
  return result(await json(created), false);
}

export function crmLiveConfigured(env = process.env) {
  return env.VERCEL_ENV === "production" && env.BM_CLEAN_PRODUCTION === "1" &&
    env.BM_DISABLE_NOTIFICATIONS !== "1" && env.BM_ISOLATED_PREVIEW !== "1" &&
    env.BM_WEBSITE_CRM_CONTRACT_VERIFIED === "1" &&
    Boolean(env.BM_WEBSITE_CRM_API_KEY && (env.CRON_SECRET?.length ?? 0) >= 32) &&
    /^\+255\d{9}$/.test(env.BM_WEBSITE_CRM_ANNA_SMS || "") &&
    /^\+255\d{9}$/.test(env.BM_WEBSITE_CRM_ELIZA_SMS || "");
}
