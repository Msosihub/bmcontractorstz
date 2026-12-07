import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { bundle } from "./helpers.mjs";

const domain = await bundle("lib/enquiries/crm-contract.ts");
const crm = await bundle("lib/enquiries/crm-client.ts");
const reference = await bundle("lib/enquiries/reference.ts");
const enquiry = {
  recordId: "c000000000000000000000001", reference: "BM-261207-0001", kind: "contact", category: "installation",
  location: "Moshi, Kilimanjaro", organization: "Synthetic test organization", requestedItem: "CCTV",
};
const customer = { fullName: "Synthetic Customer", phone: null, email: "example@example.invalid", message: "Complete synthetic description.", createdAt: new Date("2026-12-06T21:05:00.000Z") };
const reply = (json, status=200) => Response.json(json, {status});
const created = { id: "a123456789abcdef", cWebsiteEnquiryId: enquiry.recordId, assignedUserId: domain.accountIds.Anna };

test("Tanzanian date and shared daily counter generate durable references", async () => {
  assert.equal(domain.enquiryDay(new Date("2026-12-06T20:59:59Z")), "261206");
  assert.equal(domain.enquiryDay(customer.createdAt), "261207");
  const db = await PGlite.create();
  try {
    await db.exec(await readFile("prisma/migrations/20261207090000_website_enquiry_sync/migration.sql", "utf8"));
    const tx = { $queryRaw: async (parts, ...values) => (await db.query(parts.reduce((sql, part, i) => sql + (i ? `$${i}` : "") + part, ""), values)).rows };
    assert.deepEqual(await Promise.all([reference.allocateEnquiryReference(tx, customer.createdAt), reference.allocateEnquiryReference(tx, customer.createdAt)]), ["BM-261207-0001", "BM-261207-0002"]);
    assert.equal(await reference.allocateEnquiryReference(tx, new Date("2026-12-07T21:00:00.000Z")), "BM-261208-0001");
  } finally { await db.close(); }
});

test("staff routing follows the approved region rules without guessing an ambiguous region", () => {
  for (const [place, name] of [["Moshi, Kilimanjaro","Anna"],["Rombo","Anna"],["Mianzini, Arusha","Eliza"],["Dar es Salaam","Eliza"],["Mwanza","Eliza"],["","Eliza"],["Moshi and Dar es Salaam","Eliza"]])
    assert.equal(domain.salesRouting(place).staff, name);
});

test("a commissioning SMS targets only its exact reserved contact without customer details", () => {
  const validFixture = {...enquiry, reference:"BM-000101-91510828564"};
  const safeCustomer = {...customer, fullName:"BM Synthetic Commissioning", email:null};
  const setting = enquiry.recordId+":+255679700590";
  assert.equal(domain.commissioningSmsRecipient(validFixture,safeCustomer,setting),"+255679700590");
  assert.equal(domain.commissioningSmsRecipient({...validFixture,recordId:"c"+"2".repeat(24)},safeCustomer,setting),undefined);
  assert.equal(domain.commissioningSmsRecipient(enquiry,safeCustomer,setting),null);
  assert.equal(domain.commissioningSmsRecipient({...validFixture,kind:"survey"},safeCustomer,setting),null);
  assert.equal(domain.commissioningSmsRecipient(validFixture,customer,setting),null);
  assert.equal(domain.commissioningSmsRecipient(validFixture,{...safeCustomer,phone:"+255700000001"},setting),null);
  assert.equal(domain.commissioningSmsRecipient(validFixture,safeCustomer,enquiry.recordId+":+19000000000"),null);
});

test("CRM retries reconcile the original id after an ambiguous create without creating again", async () => {
  let saved, posts = 0;
  const api = async (url, options) => {
    assert.equal(url.origin, "https://bmsounds.online");
    assert.equal(options.redirect, "error");
    if (options.method === "GET") {
      assert.equal(url.searchParams.get("where[0][value]"), enquiry.recordId);
      return reply({ total: Number(!!saved), list: saved ? [saved] : [] });
    }
    const lead = JSON.parse(options.body);
    assert.equal(lead.assignedUserId, domain.accountIds.Anna);
    assert.equal(lead.cWebsiteEnquirySource, "BM Contractors Website");
    assert.equal(lead.cWebsiteSubmittedAt, "2026-12-06 21:05:00");
    assert.match(lead.description, /Complete synthetic description/);
    assert.equal(lead.accountName, enquiry.organization);
    posts++;
    saved = created;
    throw new Error("Connection lost after provider saved Lead");
  };
  await assert.rejects(crm.deliverWebsiteLead(enquiry, customer, "synthetic", api), {code:"CRM_TRANSPORT", retryable:true});
  assert.deepEqual(await crm.deliverWebsiteLead(enquiry, customer, "synthetic", api), {leadId:created.id, staff:"Anna", existing:true});
  assert.equal(posts,1);
});

test("CRM refuses ambiguous identity, mismatched assignment and unverified configuration", async () => {
  await assert.rejects(crm.deliverWebsiteLead(enquiry, customer, "synthetic", async () => reply({total:2,list:[created,created]})), {code:"CRM_DUPLICATES_FOUND",retryable:false});
  await assert.rejects(crm.deliverWebsiteLead(enquiry, customer, "synthetic", async (url, opts) =>
    opts.method === "GET" ? reply({total:0,list:[]}) : reply({...created, assignedUserId:domain.accountIds.Eliza})
  ), {code:"CRM_ASSIGNMENT_UNVERIFIED",retryable:false});
  for (const VERCEL_ENV of ["production","preview","development"])
    assert.equal(crm.crmLiveConfigured({VERCEL_ENV}), false);
  assert.equal(domain.crmLeadLink(created.id), "https://bmsounds.online/#Lead/view/a123456789abcdef");
});

test("worker records bounded CRM failures and sends only one assignee alert with a protected link", async () => {
  const row = { ...enquiry, attempts: 0 };
  const updates = [], messages = [];
  const originalTest = globalThis.__bmTest;
  const originalRecipient = process.env.BM_WEBSITE_CRM_ANNA_SMS;
  process.env.BM_WEBSITE_CRM_ANNA_SMS = "+255700000001";
  try {
    globalThis.__bmTest = {
      fail: true,
      prisma: {
        websiteEnquirySync: {
          findFirst: async () => row,
          updateMany: async (args) => { updates.push(args); return {count:1}; },
        },
        contactMessage: {findUnique:async () => customer},
      },
      sms: async (to, text) => {
        messages.push({to,text});
        return {data:{SMSMessageData:{Recipients:[{statusCode:101}]}}};
      },
    };
    const worker = await bundle("lib/enquiries/crm-worker.ts", {
      "./crm-client": `export class CrmDeliveryError extends Error {
        constructor(code,retryable) {super(code); this.code = code; this.retryable = retryable;}
      }
      export const crmLiveConfigured=()=>true;
      export async function deliverWebsiteLead() {
        if(globalThis.__bmTest.fail) throw new CrmDeliveryError("CRM_TRANSPORT",true);
        return {leadId:"a123456789abcdef",staff:"Anna"};
      }`,
      "@/lib/africasTalking": "export const sendSms=(...args)=>globalThis.__bmTest.sms(...args);",
    });
    assert.equal(await worker.processNextWebsiteEnquiry(),"retry-pending");
    assert.equal(updates[1].data.failureCode,"CRM_TRANSPORT");
    assert.equal(messages.length,0);
    globalThis.__bmTest.fail = false;
    assert.equal(await worker.processNextWebsiteEnquiry(),"synced");
    assert.equal(updates[3].data.smsState,"SENDING");
    assert.equal(updates[4].data.smsState,"ACCEPTED");
    assert.equal(messages.length,1);
    assert.equal(messages[0].to,"+255700000001");
    assert.match(messages[0].text,/BM-261207-0001.*Installation.*Kilimanjaro/);
    assert.match(messages[0].text,/https:\/\/bmsounds.online\/#Lead\/view\/a123456789abcdef/);
    assert.doesNotMatch(messages[0].text,/Synthetic|example.invalid|description/);
    row.smsState = "SKIPPED";
    assert.equal(await worker.processNextWebsiteEnquiry(),"synced");
    assert.equal(updates.at(-1).data.smsState,"SKIPPED");
    assert.equal(messages.length,1,"historical reconciliation must not send another SMS");
  } finally {
    if (originalRecipient === undefined) delete process.env.BM_WEBSITE_CRM_ANNA_SMS;
    else process.env.BM_WEBSITE_CRM_ANNA_SMS = originalRecipient;
    globalThis.__bmTest = originalTest;
  }
});
