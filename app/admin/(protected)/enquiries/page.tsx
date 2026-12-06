import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/auth/admin-auth";
import { prisma } from "@/lib/prisma";
import { crmLeadLink } from "@/lib/enquiries/crm-contract";
import { retryWebsiteEnquiry } from "./actions";

export default async function WebsiteEnquiriesPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  await requireAdminPage();
  const raw = (await searchParams).ref;
  const term = typeof raw === "string" ? raw.trim() : "";
  const publicRef = /^BM-\d{6}-\d{4,}$/.test(term.toUpperCase());
  const legacyRef = /^c[a-z0-9]{24}$/i.test(term);
  const tracked = publicRef || legacyRef
    ? await prisma.websiteEnquirySync.findUnique({ where: publicRef ? { reference: term.toUpperCase() } : { recordId: term.toLowerCase() } })
    : null;
  const id = tracked?.recordId ?? (legacyRef ? term.toLowerCase() : undefined);
  const [contact, survey, recent] = await Promise.all([
    id && tracked?.kind !== "survey" ? prisma.contactMessage.findUnique({ where: { id } }) : null,
    id && tracked?.kind !== "contact" ? prisma.siteSurveyRequest.findUnique({ where: { id } }) : null,
    term ? [] : prisma.websiteEnquirySync.findMany({ take: 40, orderBy: { createdAt: "desc" }, select: {
      recordId: true, reference: true, category: true, state: true, smsState: true, availableAt: true, attempts: true,
    } }),
  ]);
  const enquiry = contact ?? survey;
  const canRetry = tracked && ["PENDING", "SKIPPED"].includes(tracked.smsState) && (tracked.state === "FAILED" ||
    (tracked.state === "PROCESSING" && tracked.attempts >= 8 && tracked.availableAt <= new Date()));
  return <AdminShell title="Website Enquiries" subtitle="Search an enquiry reference and review its BmPlatform delivery.">
    <form action="/admin/enquiries" className="mb-5 flex flex-wrap items-end gap-3">
      <label>Enquiry reference
        <input className="ml-3 rounded border px-3 py-2" name="ref" defaultValue={term} maxLength={30} placeholder="BM-YYMMDD-NNNN" />
      </label>
      <button className="rounded bg-amber-100 px-4 py-2 text-slate-950">Find enquiry</button>
    </form>
    {term && !enquiry && <p>No enquiry matches that reference.</p>}
    {enquiry && <section className="space-y-3 rounded-xl bg-white p-5 text-slate-950">
      <h2 className="text-xl font-bold">{tracked?.reference ?? enquiry.id}</h2>
      <p>{enquiry.fullName}{tracked?.organization ? ` · ${tracked.organization}` : ""}</p>
      <p>{[enquiry.phone, enquiry.email].filter(Boolean).join(" · ")}</p>
      <p>{[tracked?.requestedItem, tracked?.location ?? survey?.location].filter(Boolean).join(" · ")}</p>
      <p>Status {enquiry.status} · {enquiry.createdAt.toLocaleString("en-GB", { timeZone: "Africa/Dar_es_Salaam" })}</p>
      <p className="whitespace-pre-wrap break-words">{enquiry.message}</p>
      <p>CRM {tracked?.state ?? "Not tracked"} · SMS {tracked?.smsState ?? "Not tracked"}</p>
      {tracked?.failureCode && <p>Delivery issue {tracked.failureCode}</p>}
      {tracked?.assignedStaff && <p>Assigned to {tracked.assignedStaff}</p>}
      {tracked?.crmLeadId && <a className="underline" href={crmLeadLink(tracked.crmLeadId)}>Open in BmPlatform</a>}
      {canRetry && <form action={retryWebsiteEnquiry}><input type="hidden" name="recordId" value={enquiry.id} /><button className="rounded border px-4 py-2">Retry CRM delivery</button></form>}
    </section>}
    {!term && <ul className="space-y-2">
      {recent.map(row => <li key={row.recordId}><a className="underline" href={`/admin/enquiries?ref=${row.reference}`}>{row.reference}</a> · CRM {row.state} · SMS {row.smsState}</li>)}
    </ul>}
  </AdminShell>;
}
