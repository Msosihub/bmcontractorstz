import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {renderToStaticMarkup} from 'react-dom/server';
import {bundle} from './helpers.mjs';
const products=JSON.parse(await readFile('lib/catalogue/ladders/products.json','utf8'));
const illustrations=JSON.parse(await readFile('lib/catalogue/ladders/illustrations.json','utf8'));
test('all unresolved models have individually authored configuration art without altering photographic verification',async()=>{
 const pending=products.filter(p=>p.imageScope==='pending');assert.equal(pending.length,44);assert.equal(Object.keys(illustrations).length,44);const hashes=new Set();
 for(const p of pending){const r=illustrations[p.name];assert(r,p.name);assert.equal(r.configuration,p.configuration);assert.equal(r.material,p.material);assert.equal(r.photoVerified,false);assert.equal(p.images.length,0);assert.equal(p.imageStatus,'exact-model-image-pending');
 const svg=await readFile('public'+r.src,'utf8');assert(svg.includes(p.name));assert(svg.includes('not a verified photograph'));assert(!/<script|foreignObject|https?:\/\/(?!www.w3.org)/.test(svg));assert.equal(createHash('sha256').update(svg).digest('hex'),r.sha256);hashes.add(r.sha256);
 assert.equal((svg.match(/data-section-rung=/g)||[]).length,r.sections*r.stepsPerSection,p.name+' step configuration');
 }assert.equal(hashes.size,44);assert.equal(products.filter(p=>p.imageScope==='model').length,74);
});
test('bilingual model cards distinguish illustration from photograph and preserve quotation identity',async()=>{
 const {LadderCard}=await bundle('components/ladders/LadderUI.tsx',{'@/components/media/ReliableLocalImage':'import React from "react";export default function Image({preload,...p}){return React.createElement("img",p)}','@/components/site/Header':'export function Header(){return null}','@/components/site/Footer':'export function Footer(){return null}'});
 for(const lang of ['en','sw'])for(const p of products){const html=renderToStaticMarkup(LadderCard({p,lang}));assert(html.includes('<img'),p.name);assert(html.includes(`/${p.slug}?lang=${lang}`));assert(html.includes('purpose=equipment'));assert(!html.includes('ld-image-pending'));if(p.imageScope==='pending'){assert(html.includes(illustrations[p.name].src));assert(html.includes(lang==='sw'?'Mchoro wa mpangilio':'Configuration illustration'));}else assert(!html.includes('ld-illustration-label'));}
});
test('image-type filters keep canonical records and language through pagination',async()=>{
 const {filterLadders,normalizeLadderQuery,ladderUrl}=await bundle('lib/catalogue/ladders/index.ts');assert.equal(filterLadders({visual:'illustration'}).length,44);assert.equal(filterLadders({visual:'photograph'}).length,74);assert.equal(filterLadders({family:'household-steel',visual:'photograph'}).length,5);assert.equal(normalizeLadderQuery({visual:'illustration'}).visual,'illustration');assert(ladderUrl('sw',{visual:'illustration',page:'2'}).includes('visual=illustration'));
});
