import crypto from "node:crypto";
import { prisma } from "@/lib/prisma";
import type { EnquiryInput } from "./validation";
import { receiptExpiry, RECEIPT_CLEANUP_BATCH } from "./retention";
import { allocateEnquiryReference } from "./reference";

export class EnquiryRateError extends Error {}
const hash = (value: string) => crypto.createHash("sha256").update(value).digest("hex");
/** Database locks provide cross-instance rate limiting/deduplication, not process-local memory. */
export async function persistEnquiry(kind: "contact" | "survey", input: EnquiryInput) {
 const sender = hash((input.phone.replace(/[^\d]/g,"").replace(/^0/,"255") || input.email.toLowerCase()));
 const {organization, purpose, ...intake} = input;
 const signature = Object.values(intake).map(value => value.toLowerCase());
 if (organization) signature.push(organization.toLowerCase());
 const fingerprint = hash(JSON.stringify([kind, ...signature]));
 return prisma.$transaction(async tx => {
  await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtext(${sender}))::text`;
  const since = new Date(Date.now() - 10 * 60 * 1000);
  const existing = await tx.enquirySubmission.findFirst({ where: { fingerprint, createdAt: { gt: since } } });
  if (existing) {
   const tracked = await tx.websiteEnquirySync.findUnique({where:{recordId:existing.recordId},select:{reference:true}});
   return { id: existing.recordId, reference: tracked?.reference ?? existing.recordId, isNew: false };
  }
  const recent = await tx.enquirySubmission.count({ where: { senderHash: sender, createdAt: { gt: since } } });
  if (recent >= 3) throw new EnquiryRateError("rate");
  // Bounded opportunistic expiry; never deletes ContactMessage or SiteSurveyRequest.
  // Concurrent workers may select the same expired IDs; deleteMany is idempotent.
  const expired = await tx.enquirySubmission.findMany({
   where: { createdAt: { lt: receiptExpiry() } },
   orderBy: { createdAt: "asc" }, take: RECEIPT_CLEANUP_BATCH, select: { id: true },
  });
  if (expired.length) await tx.enquirySubmission.deleteMany({
   where: { id: { in: expired.map(row => row.id) }, createdAt: { lt: receiptExpiry() } },
  });
  const record = kind === "contact" ? await tx.contactMessage.create({ data: {
   fullName: input.fullName, phone: input.phone || null, email: input.email || null,
   subject: input.subject || null, message: input.message, status: "NEW",
  } }) : await tx.siteSurveyRequest.create({ data: {
   fullName: input.fullName, phone: input.phone, email: input.email || null, location: input.location,
   message: input.message || null, serviceType: input.serviceType || null, propertyType: input.propertyType || null,
   budgetRange: input.budgetRange || null, urgency: input.urgency || null,
   preferredContactMethod: input.preferredContactMethod || null, selectedPackage: input.selectedPackage || null,
   selectedProduct: input.selectedProduct || null, status: "NEW",
  } });
  await tx.enquirySubmission.create({ data: { fingerprint, senderHash: sender, kind, recordId: record.id } });
  const reference = await allocateEnquiryReference(tx, record.createdAt);
  await tx.websiteEnquirySync.create({data:{
   recordId: record.id, reference, kind, createdAt: record.createdAt,
   category: purpose || (kind === "survey" ? "assessment" : "general"),
   organization: organization || null, location: input.location || null,
   requestedItem: (input.selectedProduct || input.selectedPackage || input.serviceType || input.subject) || null,
  }});
  return { id: record.id, reference, isNew: true };
 }, { maxWait: 5000, timeout: 10000 });
}
