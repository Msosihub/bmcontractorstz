import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
const source=JSON.parse(await readFile('docs/commercial/ladders/REALISTIC-RENDER-PROMPTS.json','utf8'));
await mkdir('public/images/ladders/renders',{recursive:true});
const records={};
for(const p of source.assets){
 if(!p.review.accepted)throw Error('Unreviewed render '+p.model);
 const metadata=await sharp(p.original).metadata();
 const src=`/images/ladders/renders/${p.slug}.webp`,small=`/images/ladders/renders/${p.slug}-480.webp`;
 await sharp(p.original).webp({quality:92,effort:6}).toFile('public'+src);
 const thumb=await sharp(p.original).resize({width:480,withoutEnlargement:true}).webp({quality:88,effort:6}).toFile('public'+small);
 const hash=async path=>createHash('sha256').update(await readFile(path)).digest('hex');
 records[p.model]={src,small,width:metadata.width,height:metadata.height,smallWidth:thumb.width,configuration:p.configuration,material:p.material,scope:'realistic-model-render',photoVerified:false,review:p.review,sha256:await hash('public'+src),smallSHA256:await hash('public'+small),originalSHA256:await hash(p.original),promptSet:'docs/commercial/ladders/REALISTIC-RENDER-PROMPTS.json'};
}
if(Object.keys(records).length!==44)throw Error('Incomplete set');
await writeFile('lib/catalogue/ladders/renders.json',JSON.stringify(records,null,2)+'\n');
console.log('Prepared 44 distinct reviewed product renders, native full-resolution and 480px WebP; photo status remains pending.');
