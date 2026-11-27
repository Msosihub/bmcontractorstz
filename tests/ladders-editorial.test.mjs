import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {bundle} from './helpers.mjs';
const read=p=>readFile(p,'utf8');
test('ladder editorial links extend the existing enquiry fields without losing model or multiline brief',async()=>{
 const {ladderLinks}=await bundle('lib/catalogue/ladders/index.ts');
 for(const lang of ['en','sw']){
  const links=ladderLinks(lang,'Marangi MEL39');
  for(const kind of ['quote','survey']){const u=new URL(links[kind],'https://example.test');assert.equal(u.searchParams.get('product'),'Marangi MEL39');assert.equal(u.searchParams.get('lang'),lang);assert(u.searchParams.get('brief').includes('\n'));}
  assert.equal(new URL(links.survey,'https://example.test').pathname,'/request-site-survey');
  assert.equal(new URL(links.whatsapp,'https://example.test').pathname,'/whatsapp');assert.equal(links.call,'tel:+255760111880');
 }
});
test('all family discovery remains independent of the new editorial composition',async()=>{
 const {ladderFamilies,ladderGroups,filterLadders}=await bundle('lib/catalogue/ladders/index.ts');
 assert.equal(ladderFamilies.length,16);assert.equal(ladderGroups.length,6);
 const page=await read('app/equipment/ladders/page.tsx');assert(page.includes('ladderFamilies.map'));assert(page.includes('ladderGroups.slice(0,2)'));assert(page.includes('ladderGroups.slice(2)'));
 for(const f of ladderFamilies)assert(filterLadders({family:f.slug}).length);
});
test('native technical visual exposes all concepts without client JavaScript or continuous animation',async()=>{
 const jsx=await read('app/equipment/ladders/ReachGuide.tsx'),css=await read('app/equipment/ladders/editorial.css');
 assert(!jsx.includes('use client'));
 for(const id of ['la-task','la-load','la-ground']){assert(jsx.includes(`id="${id}"`));assert(css.includes(`#${id}:checked`));}
 assert(css.includes('prefers-reduced-motion'));assert(!css.includes('infinite'));assert(jsx.includes('manufacturer’s marked rating'));assert(jsx.includes('si maelekezo'));
});
test('art-directed hero registers desktop/mobile native responsive originals and required media guard',async()=>{
 const {responsiveLocalScene,directProductImage}=await import('../lib/local-image-policy.mjs');
 for(const name of ['editorial-hero','editorial-mobile','editorial-library']){
  const scene=responsiveLocalScene('/images/ladders/'+name+'.webp');assert(scene);assert(scene.width>=1000);assert(scene.srcSet.includes('384w'));assert((await readFile('public'+scene.fallback)).length>1000);
 }
 assert(directProductImage('/images/ladders/ffl27.webp'));assert(!directProductImage('/images/ladders/unreviewed.webp'));
 const preflight=await read('scripts/preview-build-preflight.mjs');assert(preflight.includes('data/ladder-equipment-images.json'));
});
