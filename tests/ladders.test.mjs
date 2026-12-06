import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {bundle} from './helpers.mjs';
const rows=JSON.parse(await readFile('lib/catalogue/ladders/products.json','utf8'));
const families=JSON.parse(await readFile('lib/catalogue/ladders/families.json','utf8'));
// Independent transcription of the PDF's model ranges, not derived from catalogue records.
const seq=(prefix,steps,suffix='')=>steps.map(n=>prefix+n+suffix);
const expected=[...seq('FFL4',[2,3,4,5,6,7,8,9,10]),...seq('FFL4',[3,4,5,6,7,8],'-FRP'),...seq('FFL2',[6,7,8,9,10,12,14,16]),...seq('IDSL',[2,3,4,5,6,7,8,9,10,12,14]),...seq('ISWL',[6,8,10,12,14]),...seq('MEL2',[8,10,12,14,16,20],'-FRP'),...seq('ISL',[4,5,6,7,8,10,12],'-FRP'),...seq('IDSL',[4,5,6,7,8,10,12,14],'-FRP'),...seq('NSL',[3,4,5,6,7,8,9,10]),...seq('MEL2',[6,8,10,12,14,16,18,20]),...seq('MEL3',[7,9,10,12,14,16]),...seq('TSL',[6,7,9,10,11,12,13,14,15]),...seq('TDL',[4,5,6,7,8,9]),...seq('LNL4',[3,4,5,6]),...seq('KKSL',[6,8,10,12,14,16,18,20]),...seq('HSL',[2,3,4,5,6]),...seq('STL',[6,8,10,26])];
test('all 118 PDF models have exactly one record and a coverage checklist row',async()=>{
 assert.equal(expected.length,118);assert.deepEqual(rows.map(p=>p.name).sort(),expected.sort());assert.equal(new Set(rows.map(p=>p.slug)).size,118);
 assert.equal(rows.find(p=>p.name==='TDL4').configuration,'1.7m x 2 (3.4m - 4+4 STEP)');
 const checklist=await readFile('docs/commercial/ladders/SOURCE-TO-CATALOGUE.csv','utf8');assert.equal(checklist.trim().split('\n').length,119);
 for(const code of expected)assert(checklist.includes(','+code+','));
});
test('all 16 family/material variants are discoverable through broad groups and exact filters',async()=>{
 const {filterLadders,ladderGroups}=await bundle('lib/catalogue/ladders/index.ts');assert.equal(families.length,16);
 for(const f of families){assert(filterLadders({family:f.slug}).length>0);assert(f.groups.length>0);for(const g of f.groups)assert(ladderGroups.some(x=>x.id===g));}
 assert.equal(filterLadders({group:'fibreglass'}).length,27);assert.equal(filterLadders({q:'Little Ndovu'}).length,4);
 assert.equal(filterLadders({family:'telescopic-single-steel',material:'aluminium'}).length,0);
 assert.equal(filterLadders({status:'published'}).length,0);
});
test('public reference records contain no trade pricing, speculative dimensions or stock claims',()=>{
 for(const p of rows){assert.equal(p.price,null);assert.equal(p.publicationState,'reference');assert.equal(p.specs.length,2);assert(!/KES|KSh|20\.7|30,000|40,000|margin|in stock/i.test(JSON.stringify(p)));}
 for(const p of rows.filter(x=>x.name.startsWith('KKSL'))) {assert.equal(p.codeStatus,'supplier-code-discrepancy');assert.equal(p.images.length,1);}
});
test('quotation links use established editable brief, product and equipment-purpose fields',async()=>{
 const {ladderLinks}=await bundle('lib/catalogue/ladders/index.ts');
 for(const lang of ['en','sw']){const u=new URL(ladderLinks(lang,'Fundi FFL44').quote,'https://example.test');assert.equal(u.pathname,'/contact');assert.equal(u.searchParams.get('product'),'Fundi FFL44');assert.equal(u.searchParams.get('purpose'),'equipment');assert.equal(u.searchParams.get('lang'),lang);assert(u.searchParams.get('brief').includes('\n'));}
});
