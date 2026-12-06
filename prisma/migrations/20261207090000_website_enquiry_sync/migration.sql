-- Additive migration. Existing enquiry IDs, records and intake receipts retain their identity.
CREATE TABLE "WebsiteEnquiryDay" (
  "day" TEXT NOT NULL PRIMARY KEY,
  "lastNumber" INTEGER NOT NULL CHECK ("lastNumber" >= 1)
);
CREATE TABLE "WebsiteEnquirySync" (
  "recordId" TEXT NOT NULL PRIMARY KEY,
  "reference" TEXT NOT NULL UNIQUE,
  "kind" TEXT NOT NULL CHECK ("kind" IN ('contact', 'survey')),
  "category" TEXT NOT NULL,
  "location" TEXT,
  "organization" TEXT,
  "requestedItem" TEXT,
  "state" TEXT NOT NULL DEFAULT 'PENDING' CHECK ("state" IN ('PENDING','PROCESSING','SYNCED','FAILED')),
  "crmLeadId" TEXT,
  "assignedStaff" TEXT,
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "availableAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lease" TEXT,
  "failureCode" TEXT,
  "smsState" TEXT NOT NULL DEFAULT 'PENDING' CHECK ("smsState" IN ('PENDING','SENDING','ACCEPTED','FAILED','UNCERTAIN','SKIPPED')),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX "WebsiteEnquirySync_state_availableAt_idx" ON "WebsiteEnquirySync" ("state","availableAt");
