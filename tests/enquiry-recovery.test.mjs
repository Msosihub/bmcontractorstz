import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { bundle, form } from "./helpers.mjs";

const path = "/api/internal/website-enquiries";
const rows = new Map(), callbacks = [], texts = [], leads = [];
const crm = `
  export const crmLiveConfigured = () => globalThis.__bmTest.live;
  export class CrmDeliveryError extends Error {}
  export const deliverWebsiteLead = row => globalThis.__bmTest.deliver(row);
`;
const boundaries = {
  "@/lib/enquiries/crm-client": crm,
  "./crm-client": crm,
  "@/lib/enquiries/receipt": "export async function setEnquiryReceipt(){}",
  "@/lib/enquiries/store": `
    export class EnquiryRateError extends Error {}
    export const persistEnquiry = (...args) => globalThis.__bmTest.commit(...args);
  `,
  "@/lib/africasTalking": `
    export function notifyBmOffice() { throw Error("unexpected office alert"); }
    export const sendSms = async (_, text) => globalThis.__bmTest.send(text);
  `,
};
function item(recordId, kind = "contact") {
  return { recordId, kind, state: "PENDING", smsState: "PENDING", attempts: 0,
    availableAt: new Date(0), reference: "BM-261222-" + recordId, location: "Moshi" };
}
function matches(row, q) {
  return Object.entries(q).every(([key, v]) => {
    if (v?.in) return v.in.includes(row[key]);
    if (v?.lte) return row[key] <= v.lte;
    if (v?.lt) return row[key] < v.lt;
    return row[key] === v;
  });
}
const state = globalThis.__bmTest = {
  live: true,
  async commit(kind) {
    if (state.rollback) throw new Error("transaction failed");
    const isNew = !rows.has(kind);
    if (isNew) rows.set(kind, item(kind, kind));
    return { id: kind, reference: rows.get(kind).reference, isNew };
  },
  after(cb) {
    if (state.rejectRegistration) throw new Error("unavailable");
    callbacks.push(cb);
  },
  prisma: {
    websiteEnquirySync: {
      async findFirst({ where }) {
        const match = [...rows.values()].find(r => matches(r, where));
        return match ? { ...match } : null;
      },
      async updateMany({ where, data }) {
        const row = rows.get(where.recordId);
        if (!row || !matches(row, where)) return { count: 0 };
        const attempts = row.attempts + (data.attempts?.increment ?? 0);
        Object.assign(row, data, { attempts });
        return { count: 1 };
      },
    },
    contactMessage: { findUnique: async () => ({}) },
    siteSurveyRequest: { findUnique: async () => ({}) },
  },
  deliver(row) {
    if (state.offline) throw Error("offline");
    leads.push(row.recordId);
    return { staff: row.kind === "contact" ? "Anna" : "Eliza", leadId: "a123456789abcdef" };
  },
  send(text) {
    texts.push(text);
    if (state.uncertain) throw Error("lost reply");
    return { data: { SMSMessageData: { Recipients: [{ statusCode: 101 }] } } };
  },
};
const contact = (await bundle("app/contact/actions.ts", boundaries)).createContactMessage;
const survey = (await bundle("app/request-site-survey/actions.ts", boundaries)).createSiteSurveyRequest;
const worker = await bundle("lib/enquiries/crm-worker.ts", boundaries);
const { GET } = await bundle("app/api/internal/website-enquiries/route.ts", boundaries);
const submit = action => action({}, form({ lang: "sw", fullName: "Fixture",
  phone: "0700000001", location: "Arusha", message: "Synthetic only" }));
test("only the daily authenticated recovery route is scheduled", async () => {
  assert.deepEqual(JSON.parse(await readFile("vercel.json","utf8")).crons, [{ path, schedule: "0 5 * * *" }]);
  const before = process.env.CRON_SECRET;
  try {
    process.env.CRON_SECRET = "a".repeat(32);
    const url = "https://example.invalid" + path;
    state.live = false;
    assert.equal((await GET(new Request(url))).status, 404);
    state.live = true;
    assert.equal((await GET(new Request(url))).status, 403);
    const res = await GET(new Request(url, { headers: { authorization: "Bearer " + process.env.CRON_SECRET } }));
    assert.equal(res.status, 200);
    assert.equal((await res.json()).status, "empty");
  } finally {
    if (before === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = before;
  }
});
test("both actions schedule only committed, new IDs, never an unrelated backlog item", async () => {
  state.rollback = true;
  assert.equal((await submit(contact)).error, "unavailable");
  assert.equal(callbacks.length, 0);
  state.rollback = false;
  rows.set("older", item("older"));
  for (const action of [contact, survey]) {
    await assert.rejects(submit(action), /REDIRECT:.*success.*sw/);
    await assert.rejects(submit(action), /REDIRECT:.*success.*sw/);
  }
  assert.equal(callbacks.length, 2);
  assert.equal(leads.length, 0);
  state.offline = true;
  await callbacks.shift()();
  assert.equal(rows.get("contact").state, "PENDING");
  assert.ok(rows.get("contact").availableAt > new Date());
  assert.equal(texts.length, 0);
  state.offline = false;
  const run = callbacks.shift();
  await Promise.all([run(), run()]);
  assert.deepEqual(leads, ["survey"]);
  assert.equal(rows.get("survey").assignedStaff, "Eliza");
  assert.equal(texts.length, 1);
  assert.equal(rows.get("older").attempts, 0);
  rows.get("contact").availableAt = new Date(0);
  const result = await worker.recoverWebsiteEnquiries();
  assert.equal(result.totals.synced, 2);
  assert.equal(rows.get("contact").assignedStaff, "Anna");
  assert.equal(rows.get("contact").attempts, 2);
  assert.equal(texts.length, 3);
});
test("failed registration retains the record, uncertain SMS and live leases never replay", async () => {
  rows.clear();
  state.rejectRegistration = true;
  await assert.rejects(submit(contact), /REDIRECT:/);
  assert.equal(rows.get("contact").state, "PENDING");
  state.rejectRegistration = false;
  rows.set("held", { ...item("held"), state: "PROCESSING", availableAt: new Date(Date.now()+60000) });
  rows.set("lost", { ...item("lost"), state: "PROCESSING", lease: "expired" });
  rows.set("review", { ...item("review"), smsState: "SENDING" });
  state.uncertain = true;
  const before = texts.length;
  assert.equal((await worker.recoverWebsiteEnquiries()).totals.synced, 2);
  assert.equal(rows.get("contact").smsState, "UNCERTAIN");
  assert.equal((await worker.recoverWebsiteEnquiries()).status, "empty");
  assert.equal(texts.length, before + 2);
  assert.equal(rows.get("held").attempts, 0);
  assert.equal(rows.get("review").attempts, 0);
  state.uncertain = false;
});
test("count and time limits leave unclaimed items pending", async () => {
  rows.clear();
  for (let i=0; i<28; i++) rows.set(i, item(i));
  assert.equal((await worker.recoverWebsiteEnquiries()).totals.synced, 25);
  const now = Date.now;
  try {
    let time = now();
    Date.now = () => (time += 40000);
    assert.equal((await worker.recoverWebsiteEnquiries()).totals.synced, 1);
  } finally { Date.now = now; }
  assert.equal((await worker.recoverWebsiteEnquiries()).totals.synced, 2);
});
