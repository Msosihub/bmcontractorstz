import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {renderToStaticMarkup} from 'react-dom/server';
import {bundle} from './helpers.mjs';
const products=JSON.parse(await readFile('lib/catalogue/ladders/products.json','utf8'));
const renders=JSON.parse(await readFile('lib/catalogue/ladders/renders.json','utf8'));
const prompts=JSON.parse(await readFile('docs/commercial/ladders/REALISTIC-RENDER-PROMPTS.json','utf8'));
const hash=b=>createHash('sha256').update(b).digest('hex');
test('44 distinct reviewed raster renders preserve material, configuration and pending exact-photo status',async()=>{
 const pending=products.filter(p=>p.imageScope==='pending');assert.equal(pending.length,44);assert.equal(Object.keys(renders).length,44);assert.equal(prompts.assets.length,44);const hashes=new Set();
 for(const p of pending){const r=renders[p.name],source=prompts.assets.find(a=>a.model===p.name);assert(r,p.name);assert.equal(r.configuration,p.configuration);assert.equal(r.material,p.material);assert.equal(r.photoVerified,false);assert.equal(r.scope,'realistic-model-render');assert.equal(p.images.length,0);assert.equal(p.imageStatus,'exact-model-image-pending');assert.equal(r.review.accepted,true);assert.deepEqual(r.review,source.review);assert(source.prompt.length>100);for(const ref of source.reference)await readFile(ref);
 const full=await readFile('public'+r.src),small=await readFile('public'+r.small),original=await readFile(source.original);assert.equal(hash(full),r.sha256);assert.equal(hash(small),r.smallSHA256);assert.equal(hash(original),r.originalSHA256);hashes.add(r.sha256);
 const m=await sharp(full).metadata(),t=await sharp(small).metadata();assert.equal(m.format,'webp');assert(Math.min(m.width,m.height)>=900 && m.width*m.height>=1500000);assert.equal(m.width,r.width);assert.equal(m.height,r.height);assert.equal(t.width,480);assert.equal(t.width,r.smallWidth);
 }assert.equal(hashes.size,44);assert.equal(products.filter(p=>p.imageScope==='model').length,74);
});
test('all 118 bilingual model cards have images and preserve model-specific quotation identity',async()=>{
 const {LadderCard}=await bundle('components/ladders/LadderUI.tsx',{'@/components/media/ReliableLocalImage':'import React from "react";export default function Image({preload,unoptimized,...p}){return React.createElement("img",p)}','@/components/site/Header':'export function Header(){return null}','@/components/site/Footer':'export function Footer(){return null}'});
 for(const lang of ['en','sw'])for(const p of products){const html=renderToStaticMarkup(LadderCard({p,lang}));assert(html.includes('<img'),p.name);assert(html.includes(`/${p.slug}?lang=${lang}`));assert(html.includes('purpose=equipment'));assert(!html.includes('ld-image-pending'));if(p.imageScope==='pending'){assert(html.includes(renders[p.name].src));assert(html.includes(renders[p.name].small));assert(html.includes('<picture>'));assert(html.includes(lang==='sw'?'Taswira ya bidhaa':'Product illustration'));assert(!/Model render|exact photo pending|Taswira iliyoundwa|picha halisi inahakikiwa/.test(html));assert(!html.includes('.svg'));}else assert(!html.includes('ld-render-label'));}
});
test('image-type filters preserve complete coverage, old bookmarks and language',async()=>{
 const {filterLadders,normalizeLadderQuery,ladderUrl}=await bundle('lib/catalogue/ladders/index.ts');assert.equal(filterLadders({visual:'render'}).length,44);assert.equal(filterLadders({visual:'illustration'}).length,44);assert.equal(normalizeLadderQuery({visual:'illustration'}).visual,'render');assert.equal(filterLadders({visual:'photograph'}).length,74);assert.equal(filterLadders({family:'household-steel',visual:'photograph'}).length,5);assert(ladderUrl('sw',{visual:'render',page:'2'}).includes('visual=render'));
});
