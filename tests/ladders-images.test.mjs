import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {bundle} from './helpers.mjs';
import {renderToStaticMarkup} from 'react-dom/server';
const products=JSON.parse(await readFile('lib/catalogue/ladders/products.json','utf8'));
const media=JSON.parse(await readFile('lib/catalogue/ladders/media.json','utf8'));
const rights=JSON.parse(await readFile('data/ladder-equipment-images.json','utf8'));
test('model cards never reuse a family photograph or present unresolved originals as exact',async()=>{
 assert.equal(products.length,118);const hashes=new Map();
 for(const p of products){
  assert(['model','pending'].includes(p.imageScope),p.name);
  if(p.imageScope==='pending'){assert.equal(p.images.length,0,p.name);assert.equal(p.imageReference,'');assert.equal(p.imageStatus,'exact-model-image-pending');continue;}
  assert.equal(p.images.length,1,p.name);assert.equal(p.imageReference,p.name);
  const photo=media[p.name];assert.equal(p.images[0].src,photo.src);assert(photo.width>0&&photo.height>0);
  const asset=rights.assets.find(x=>x.src===photo.src);assert(asset,p.name);assert(asset.productionApproved);assert(asset.sourcePage.startsWith('https://'));
  const bytes=await readFile('public'+photo.src);const hash=createHash('sha256').update(bytes).digest('hex');assert.equal(hash,asset.sha256,p.name);
  assert(!hashes.has(hash),`Repeated photo: ${p.name} / ${hashes.get(hash)}`);hashes.set(hash,p.name);assert((await stat('public'+photo.src)).size>1000);
 }
 assert(hashes.size>=57,'Retain the prior model-specific references');
});
test('the five household steel models have distinct photos, correct codes and separate records',()=>{
 const household=products.filter(x=>x.category==='household-steel');assert.deepEqual(household.map(x=>x.name),['HSL2','HSL3','HSL4','HSL5','HSL6']);
 assert.equal(new Set(household.map(x=>x.images[0]?.src)).size,5);
 for(const p of household){assert.equal(p.imageScope,'model');assert.equal(p.material,'steel');assert.equal(p.configuration,p.name.slice(3)+' STEP');}
});
test('household editorial feature retains bilingual family/model/quotation paths without fabricated exact lifestyle identity',async()=>{
 const {HouseholdFeature}=await bundle('components/ladders/HouseholdFeature.tsx',{'@/components/media/ReliableLocalImage':'import React from "react";export default function Image(p){return React.createElement("img",p)}'});
 for(const lang of ['en','sw']){
  const html=renderToStaticMarkup(HouseholdFeature({lang,compact:true}));assert(html.includes('household-steel'));assert(html.includes('woman')||html.includes('Mwanamke'));
  for(const p of products.filter(x=>x.category==='household-steel'))assert(html.includes(`/catalogue/ladders/${p.slug}?lang=${lang}`));
  assert(html.includes('family=household-steel'));assert(html.includes('purpose=equipment'));assert(!/MEPS|mepsfencing|in stock|150.?kg/.test(html));
 }
});
test('customer-facing ladder source contains no supplier company name or outgoing supplier links',async()=>{
 for(const file of ['app/equipment/ladders/page.tsx','app/catalogue/ladders/page.tsx','app/catalogue/ladders/[slug]/page.tsx','components/ladders/LadderUI.tsx','components/ladders/HouseholdFeature.tsx'])assert(!/MEPS|mepsfencing/.test(await readFile(file,'utf8')),file);
});
test('normalized image review rejects resized or reencoded copies across different models',async()=>{
 const {default:sharp}=await import('sharp');const hashes=[];
 for(const p of products.filter(x=>x.images.length)){
  const b=await sharp('public'+p.images[0].src).flatten({background:'#fff'}).resize(33,32,{fit:'contain',background:'#fff'}).greyscale().raw().toBuffer();const bits=[];
  for(let y=0;y<32;y++)for(let x=0;x<32;x++)bits.push(b[y*33+x]>b[y*33+x+1]);
  for(const other of hashes){const difference=bits.reduce((n,v,i)=>n+(v!==other.bits[i]),0);assert(difference>=12,`${p.name} visually repeats ${other.model}; verify the exact source instead of changing the filename`);}
  hashes.push({model:p.name,bits});
 }
});
