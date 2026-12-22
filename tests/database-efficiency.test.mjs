import { test } from "node:test";
import assert from "node:assert/strict";
import { bundle, form } from "./helpers.mjs";

test("navigation shares only slug exclusions, expires on publication writes, and never saves failed reads", async () => {
  const before = process.env;
  process.env = { ...before, VERCEL: "1", VERCEL_DEPLOYMENT_ID: "fixture-1" };
  const originalNow = Date.now;
  let time = 1_800_000, reads = 0, published = true, fail = false;
  Date.now = () => time;
  const entries = new Map();
  globalThis.__bmTest = {
    cache: (read, key, { tags, revalidate }) => async () => {
      assert.equal(revalidate, 300);
      const id = JSON.stringify(key);
      if (!entries.has(id)) entries.set(id, { value: await read(), tags });
      return entries.get(id).value;
    },
    expire: tag => {
      for (const [key, entry] of entries) if (entry.tags.includes(tag)) entries.delete(key);
    },
    prisma: { service: {
      async findMany(args) {
        reads++;
        assert.deepEqual(args, { where: { isPublished: false }, select: { slug: true } });
        if (fail) throw Error("transport");
        return published ? [] : [{slug:"cctv"}];
      },
      async update({data}) { published = data.isPublished; },
    } },
  };
  const mocks = {
    "next/cache": "export const unstable_cache = globalThis.__bmTest.cache, updateTag = globalThis.__bmTest.expire; export function revalidatePath(){}",
    "@/lib/auth/admin-auth": "export async function requireAdmin(){}",
  };
  try {
    const { readWithdrawnSlugs: read } = await bundle("lib/navigation/publication.ts", mocks);
    const admin = await bundle("app/admin/(protected)/services/actions.ts", mocks);
    const publish = value => admin.toggleServicePublished(form({serviceId:"test",nextValue:value}));
    assert.deepEqual(await read(), []);
    assert.deepEqual(await read(), []);
    assert.equal(reads, 1);
    await publish(false);
    assert.deepEqual(await read(), ["cctv"]);
    await publish(true);
    assert.deepEqual(await read(), []);
    assert.equal(reads, 3);
    process.env.VERCEL_DEPLOYMENT_ID = "fixture-2";
    await read();
    assert.equal(reads, 4);
    time += 300_000;
    fail = true;
    await assert.rejects(read(), /transport/);
    fail = false;
    assert.deepEqual(await read(), []);
    assert.equal(reads, 6);
  } finally { process.env = before; Date.now = originalNow; }
});

test("signed CMS results share a request by language and kind, never across requests", async () => {
  let reads = 0, visible = true;
  globalThis.__bmTest = { records: () => {
    reads++;
    return { available: true, records: visible ? [{id:1}] : [] };
  }};
  const request = () => bundle("lib/content/reader.ts", {
    react: `export const cache = fn => {
      const seen = new Map();
      return (...args) => {
        const k = JSON.stringify(args);
        if (!seen.has(k)) seen.set(k, fn(...args));
        return seen.get(k);
      };
    }`,
    "./source.mjs": "export const contentSource = () => 'payload'",
    "./bridge.mjs": "export const cmsRequestHeaders = () => ({})",
    "./transport.mjs": "export const readPublicContent = globalThis.__bmTest.records",
  });
  const r = await request();
  await Promise.all([r.projects("sw"), r.projects("sw"), r.projects("en"), r.credentials("sw")]);
  assert.equal(reads, 3);
  visible = false;
  assert.deepEqual((await (await request()).projects("sw")).records, []);
  assert.equal(reads, 4);
});
