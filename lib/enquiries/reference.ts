import type { Prisma } from "@prisma/client";
import { enquiryDay } from "./crm-contract";

export async function allocateEnquiryReference(db: Prisma.TransactionClient, at: Date) {
  const day = enquiryDay(at);
  // A single row per Tanzanian date serializes allocation across both forms.
  const [counter] = await db.$queryRaw<{ lastNumber: number }[]>`
    INSERT INTO "WebsiteEnquiryDay" ("day", "lastNumber") VALUES (${day}, 1)
    ON CONFLICT ("day") DO UPDATE SET "lastNumber" = "WebsiteEnquiryDay"."lastNumber" + 1
    RETURNING "lastNumber"
  `;
  return `BM-${day}-${String(counter.lastNumber).padStart(4, "0")}`;
}
