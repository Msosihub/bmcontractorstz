export const CRM_ORIGIN = "https://bmsounds.online";
export const WEBSITE_SOURCE = "BM Contractors Website";

export type WebsiteEnquiry = {
  recordId: string;
  reference: string;
  kind: string;
  category: string;
  location: string | null;
  organization: string | null;
  requestedItem: string | null;
};

export const accountIds = {
  Anna: "69120b58f3b4e2d34",
  Eliza: "6874b62fac5345eb0",
} as const;

export function enquiryDay(date: Date) {
  const chunks = new Intl.DateTimeFormat("en", {
    timeZone: "Africa/Dar_es_Salaam", year: "2-digit", month: "2-digit", day: "2-digit",
  }).formatToParts(date);
  return ["year", "month", "day"].map(type => chunks.find(part => part.type === type)?.value).join("");
}

const regionLabels = [
  ["Kilimanjaro", /\b(kilimanjaro|moshi|hai|siha|rombo|mwanga|same)\b/i],
  ["Arusha", /\b(arusha|mianzini|karatu|monduli|longido|ngoro\s*ngoro|meru)\b/i],
  ["Dar es Salaam", /\b(dar\s*es\s*salaam|dar|kinondoni|ilala|ubungo|temeke|kigamboni)\b/i],
  ...["Dodoma","Tanga","Manyara","Mwanza","Mbeya","Morogoro","Singida","Shinyanga","Kagera","Kigoma","Iringa","Tabora","Geita","Ruvuma","Pwani","Lindi","Mtwara","Katavi","Rukwa","Njombe","Simiyu","Songwe","Mara","Zanzibar"].map(name => [name, new RegExp(`\\b${name}\\b`, "i")] as const),
] as const;

export function salesRouting(location?: string | null) {
  const matches = regionLabels.filter(([, pattern]) => pattern.test(location?.trim() || ""));
  const region = matches.length === 1 ? matches[0][0] : undefined;
  return { region, staff: region === "Kilimanjaro" ? "Anna" as const : "Eliza" as const };
}

export function crmLeadLink(id: string) {
  if (!/^[a-zA-Z0-9]{12,40}$/.test(id)) throw new Error("Invalid CRM lead identity");
  return CRM_ORIGIN + "/#Lead/view/" + id;
}

/** An override can only target one preverified test row. A malformed matching row sends nothing. */
export function commissioningSmsRecipient(
  enquiry: Pick<WebsiteEnquiry, "recordId" | "reference" | "kind">,
  customer: { fullName: string; phone: string | null; email: string | null },
  setting?: string,
) {
  if (!setting || setting.split(":")[0] !== enquiry.recordId) return undefined;
  const recipient = /^c[a-f0-9]{24}:(\+255[67]\d{8})$/.exec(setting)?.[1];
  if (!recipient || enquiry.kind !== "contact" || !/^BM-000101-9\d{1,12}$/.test(enquiry.reference) ||
      customer.fullName !== "BM Synthetic Commissioning" || customer.phone || customer.email) return null;
  return recipient;
}
