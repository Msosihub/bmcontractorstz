import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const products=JSON.parse(await readFile('lib/catalogue/ladders/products.json','utf8'));
const media=JSON.parse(await readFile('lib/catalogue/ladders/media.json','utf8'));
const rights=JSON.parse(await readFile('data/ladder-equipment-images.json','utf8'));
test('every supplier record has a real local photograph with dimensions, rights and matching asset hash',async()=>{
 assert.equal(products.length,118);
 for(const p of products){
  assert.equal(p.images.length,1,p.name);
  const photo=media[p.name];assert(photo,p.name);assert.equal(p.images[0].src,photo.src);
  assert(photo.width>0&&photo.height>0);assert(['model','family'].includes(p.imageScope));
  const asset=rights.assets.find(x=>x.src===photo.src);assert(asset,p.name);assert(asset.productionApproved);assert(asset.sourcePage.startsWith('https://'));
  const bytes=await readFile('public'+photo.src);assert.equal(createHash('sha256').update(bytes).digest('hex'),asset.sha256,p.name);
  assert((await stat('public'+photo.src)).size>1000,p.name);
 }
});
test('family photographs are explicit and never cross PDF material/family boundaries',async()=>{
 for(const p of products.filter(x=>x.imageScope==='family')){
  assert.equal(p.imageStatus,'family-reference');
  const ref=products.find(x=>x.name===p.imageReference);
  if(ref){assert.equal(ref.category,p.category,p.name);assert.equal(ref.material,p.material,p.name);}
  else {assert(p.name.startsWith('KKSL')&&p.imageReference.startsWith('SL'));assert.equal(p.codeStatus,'supplier-code-discrepancy');}
 }
 const ui=await readFile('components/ladders/LadderUI.tsx','utf8');
 assert(ui.includes('Family photograph · size and configuration may vary.'));assert(ui.includes('Picha ya familia'));
 const detail=await readFile('app/catalogue/ladders/[slug]/page.tsx','utf8');assert(detail.includes('<LadderImageCaption p={item}'));
 const coverage=await readFile('docs/commercial/ladders/SOURCE-TO-CATALOGUE.csv','utf8');
 for(const p of products)assert(coverage.includes(p.images[0].src),p.name);
});
