import {test} from 'node:test';import assert from 'node:assert/strict';import {bundle} from './helpers.mjs';
let rows=[];const mock='export const prisma=globalThis.__sitemapFixtures;';
globalThis.__sitemapFixtures={product:{findMany:async()=>[]},cctvPackage:{findMany:async()=>[]},service:{findMany:async()=>rows.filter(x=>x.type==='service')},supportArticle:{findMany:async()=>rows.filter(x=>x.type==='support')}};
const {default:sitemap}=await bundle('app/sitemap.ts',{'@/lib/catalogue/provider':'export async function centurionProducts(){return [{slug:"d6-smart-plus"}]}','@/lib/prisma':mock,'@/lib/preview-safety.mjs':'export const isPreview=()=>false;'});
test('all 17 fallback specialists have EN/SW sitemap entries without CMS rows',async()=>{rows=[];const map=await sitemap();const {readdir}=await import('node:fs/promises');for(const d of (await readdir('app/services',{withFileTypes:true})).filter(x=>x.isDirectory()))for(const tail of ['', '?lang=sw'])assert(map.some(x=>x.url==='https://www.bmcontractorstz.com/services/'+d.name+tail),d.name+tail);assert(map.some(x=>x.url.endsWith('/support/ip-vs-analog-cctv?lang=sw')))});
test('explicit withdrawals override static service and guide fallbacks; partial translation stays EN only',async()=>{rows=[{type:'service',slug:'cctv',isPublished:false},{type:'support',slug:'ip-vs-analog-cctv',isPublished:false},{type:'support',slug:'how-to-request-site-survey',isPublished:true,titleSw:null,summarySw:null,contentSw:null},{type:'service',slug:'telephone-systems',isPublished:true,contentEn:'Fixture',contentSw:null}];const map=await sitemap();assert(!map.some(x=>x.url.includes('/services/cctv')));assert(!map.some(x=>x.url.includes('/support/ip-vs-analog-cctv')));assert(map.some(x=>x.url.endsWith('/support/how-to-request-site-survey')));assert(!map.some(x=>x.url.endsWith('/support/how-to-request-site-survey?lang=sw')));assert(!map.some(x=>x.url.endsWith('/services/telephone-systems?lang=sw')))});

test('approved catalogue namespace gets reciprocal EN/SW sitemap entries',async()=>{rows=[];const map=await sitemap();assert(map.some(x=>x.url.endsWith('/catalogue/centurion/d6-smart-plus?lang=sw')));assert(map.some(x=>x.url.endsWith('/catalogue/centurion')))});

test("Advanced hub, catalogue and model alternates follow Fire Safety publication", async () => {
  const root = "https://www.bmcontractorstz.com";
  const paths = ["/brands/advanced", "/catalogue/advanced", "/catalogue/advanced/axis-en"];
  rows = [];
  const current = await sitemap();
  for (const path of paths) {
    const en = root + path;
    const sw = en + "?lang=sw";
    for (const url of [en, sw]) {
      const entry = current.find((candidate) => candidate.url === url);
      assert.deepEqual(entry?.alternates?.languages, { en, sw, "x-default": en });
    }
  }
  rows = [{ type: "service", slug: "fire-alarm-systems", isPublished: false }];
  const withdrawn = await sitemap();
  assert(!withdrawn.some(({ url }) => paths.some((path) => url.startsWith(root + path))));
  rows = [];
});

test("CCTV storage and its buying guide share the CCTV publication gate", async () => {
  const root = "https://www.bmcontractorstz.com";
  const paths = ["/equipment/wd-purple", "/blog/how-many-days-of-cctv-recording"];
  rows = [];
  const current = await sitemap();
  for (const path of paths) {
    const en = root + path, sw = en + "?lang=sw";
    for (const url of [en, sw]) {
      const entries = current.filter(x => x.url === url);
      assert.equal(entries.length, 1);
      assert.deepEqual(entries[0].alternates.languages, { en, sw, "x-default": en });
    }
  }
  rows = [{type:"service",slug:"cctv",isPublished:false}];
  const hidden = await sitemap();
  assert(!hidden.some(({url}) => paths.some(path => url.startsWith(root+path))));
  rows = [];
});
