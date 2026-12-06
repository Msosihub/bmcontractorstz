import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {renderToStaticMarkup} from 'react-dom/server';
import {bundle} from './helpers.mjs';
test('Ladders is discoverable from Services and Equipment through one canonical equipment route',async()=>{
 const {navigationGroups,destinations}=await bundle('lib/navigation/registry.ts');
 for(const group of ['services','equipment'])assert(navigationGroups.find(g=>g.id===group).sections.some(s=>s.items.some(i=>i.destination==='ladders')));
 assert.equal(destinations.filter(d=>d.id==='ladders').length,1);assert.equal(destinations.find(d=>d.id==='ladders').href,'/equipment/ladders');assert(!destinations.some(d=>d.href==='/services/ladders'));
});
test('ladder journal uses equipment enquiry context and retains canonical ladder exploration in both languages',async()=>{
 const {default:Page}=await bundle('app/blog/[slug]/page.tsx',{'next/navigation':'export function notFound(){throw new Error("Not found")} export function redirect(path){throw new Error(path)}','@/components/site/Header':'export function Header(){return null}','@/components/site/Footer':'export function Footer(){return null}','@/components/media/ReliableLocalImage':'import React from "react";export default function Image({preload,unoptimized,...p}){return React.createElement("img",p)}'});
 for(const lang of ['en','sw']){const html=renderToStaticMarkup(await Page({params:Promise.resolve({slug:'choosing-a-ladder-in-tanzania'}),searchParams:Promise.resolve({lang})}));assert(html.includes('purpose=equipment'));assert(html.includes(`/equipment/ladders?lang=${lang}`));assert(html.includes(`/catalogue/ladders?lang=${lang}`));assert(!html.includes('/services/ladders'));}
});
test('private pending-photo status is retained for 44 illustrated configurations without supplier identity or pricing in public UI',async()=>{
 const p=JSON.parse(await readFile('lib/catalogue/ladders/products.json','utf8'));assert.equal(p.length,118);assert.equal(new Set(p.map(x=>x.category)).size,16);assert.equal(p.filter(x=>x.imageScope==='pending').length,44);assert(p.every(x=>x.publicationState==='reference'));
 const {LadderCard}=await bundle('components/ladders/LadderUI.tsx',{'@/components/site/Header':'export function Header(){return null}','@/components/site/Footer':'export function Footer(){return null}','@/components/media/ReliableLocalImage':'import React from "react";export default function Image({preload,unoptimized,...p}){return React.createElement("img",p)}'});
 for(const lang of ['en','sw'])for(const item of p){const html=renderToStaticMarkup(LadderCard({p:item,lang}));assert.equal(html.includes('ld-product-illustration'),item.imageScope==='pending');assert(!/mepsfencing|\bMEPS\b|distributor price|supplier margin|transport assumption|exact photo pending/i.test(html));}
});
