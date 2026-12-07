"use server";

import { requireAdmin } from "@/lib/auth/admin-auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function retryWebsiteEnquiry(form: FormData) {
  await requireAdmin();
  const recordId = form.get("recordId");
  if (typeof recordId !== "string" || !/^c[a-z0-9]{24}$/i.test(recordId)) return;
  const now = new Date();
  await prisma.websiteEnquirySync.updateMany({
    where: { recordId, smsState: { in: ["PENDING", "SKIPPED"] }, OR: [
      { state: "FAILED" },
      { state: "PROCESSING", attempts: { gte: 8 }, availableAt: { lte: now } },
    ] },
    data: { state: "PENDING", attempts: 0, failureCode: null, lease: null, availableAt: now },
  });
  revalidatePath("/admin/enquiries");
}
