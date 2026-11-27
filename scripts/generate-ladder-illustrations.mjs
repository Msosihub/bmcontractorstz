import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const products=JSON.parse(await readFile('lib/catalogue/ladders/products.json','utf8'));
await mkdir('public/images/ladders/configurations',{recursive:true});
const records={};
for(const p of products.filter(p=>p.imageScope==='pending')){
 const nums=p.configuration.match(/\d+/g).map(Number);
 const family=p.category;
 let sections=1,steps=nums[0];
 if(/folding|ndovu|extension/.test(family)){[sections,steps]=nums;}
 else if(family.includes('telescopic'))steps=Number(p.name.match(/\d+/)[0]);
 else if(family.includes('dual-step')){sections=2;steps=nums[0];}
 if(family.includes('telescopic-double'))sections=2;
 const a=[];
 const line=(x1,y1,x2,y2,stroke,width=8,extra='')=>a.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`);
 const circle=(x,y,r,fill)=>a.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`);
 const rail=p.material==='fibreglass'?'url(#frp)':'url(#metal)';
 const tread=(x1,y1,x2,y2)=>{line(x1,y1+3,x2,y2+3,'#53635f',7);line(x1,y1,x2,y2,'url(#metal)',9);line(x1,y1-2,x2,y2-2,'#f9faf5',1.2);};
 const foot=(x,y)=>{line(x-7,y,x+7,y,'#253b37',15,'stroke-linecap="round"');};
 const hinge=(x,y)=>{circle(x,y,12,'#53655f');circle(x,y,9,'url(#metal)');circle(x,y,3,'#344c45');};
 const straight=(left,top,width,height,n,telescopic=false)=>{
  const gap=height/(n+1);
  line(left,top,left,top+height,rail,12);line(left+width,top,left+width,top+height,rail,12);
  for(let i=1;i<=n;i++){
   const y=top+i*gap;tread(left+4,y,left+width-4,y);
   a.push(`<g data-section-rung="${i}"/>`);
   if(telescopic){line(left-1,y+7,left+1,y+gap*.7,'#344b43',15);line(left+width-1,y+7,left+width+1,y+gap*.7,'#344b43',15);circle(left+9,y+4,2,'#d2ad70');circle(left+width-9,y+4,2,'#d2ad70');}
  }
  foot(left,top+height);foot(left+width,top+height);
 };
 const afr=(count,split=false,rearTreads=true,telescopic=false)=>{
  const height=Math.min(690,290+count*22),top=790-height;
  const tx=410,tw=115,bx=235,bw=205;
  const rx=tx,rw=tw,rbx=635,rbw=180;
  line(rx,top,rbx,790,rail,13);line(rx+rw,top,rbx+rbw,790,rail,13);
  if(rearTreads)for(let i=1;i<=count;i++){const t=i/(count+1),y=top+t*height;tread(rx+(rbx-rx)*t,y,rx+rw+(rbx+rbw-rx-rw)*t,y);a.push(`<g data-section-rung="${i}"/>`);}
  else{line(rx+(rbx-rx)*.55,top+height*.55,rx+rw+(rbx+rbw-rx-rw)*.7,top+height*.7,'#708279',4);line(rx+rw+(rbx+rbw-rx-rw)*.55,top+height*.55,rx+(rbx-rx)*.7,top+height*.7,'#708279',4);}
  foot(rbx,790);foot(rbx+rbw,790);
  line(tx,top,bx,790,rail,16);line(tx+tw,top,bx+bw,790,rail,16);
  for(let i=1;i<=count;i++){
   const t=i/(count+1),y=top+t*height,x=tx+(bx-tx)*t,w=tw+(bw-tw)*t;tread(x+5,y,x+w-5,y);a.push(`<g data-section-rung="${i}"/>`);
   if(telescopic){line(x,y+5,x-3,y+height/(count+1)*.7,'#344b43',18);line(x+w,y+5,x+w+3,y+height/(count+1)*.7,'#344b43',18);}
  }
  line(bx+45,790-height*.46,rbx+85,790-height*.46,'#536b62',5);
  foot(bx,790);foot(bx+bw,790);
  if(split){for(const [x1,x2] of [[tx,bx],[tx+tw,bx+bw],[rx,rbx],[rx+rw,rbx+rbw]])hinge((x1+x2)/2,top+height/2);}
  hinge(tx,top);hinge(tx+tw,top);line(tx-12,top-7,rx+rw+12,top-7,'#2b443c',14);
 };
 if(family.includes('extension')){
  const h=Math.min(530,280+steps*13),y=100;
  straight(505,y,140,h,steps);straight(355,y+185,180,h,steps);
 }else if(/folding|ndovu/.test(family)){afr(sections===4?steps*2:steps,sections===4);}
 else if(family.includes('dual-step'))afr(steps,false,true);
 else if(family.includes('single-step'))afr(steps,false,false);
 else if(family.includes('telescopic-double'))afr(steps,false,true,true);
 else if(family.includes('telescopic-single')){const h=Math.min(690,280+steps*25);straight(400,790-h,200,h,steps,true);}
 else{const h=Math.min(690,280+steps*25);straight(395,790-h,family.includes('wide')?230:180,h,steps);}
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000" role="img" aria-labelledby="title desc"><title id="title">${p.name} configuration illustration</title><desc id="desc">${p.configuration}; ${p.material}. Schematic interpretation of the supplier configuration, not a verified photograph, scale drawing or assembly instruction. Exact appearance, dimensions and fittings await confirmation.</desc><metadata>${JSON.stringify({model:p.name,family,sections,steps,photoVerified:false})}</metadata><defs><linearGradient id="metal" gradientUnits="userSpaceOnUse" x1="250" x2="800"><stop stop-color="#697d75"/><stop offset=".2" stop-color="#e1e7df"/><stop offset=".48" stop-color="#abbcb1"/><stop offset=".65" stop-color="#f6f7f0"/><stop offset="1" stop-color="#778d82"/></linearGradient><linearGradient id="frp" gradientUnits="userSpaceOnUse" x1="250" x2="800"><stop stop-color="#6f3029"/><stop offset=".28" stop-color="#bd5643"/><stop offset=".7" stop-color="#d77a59"/><stop offset="1" stop-color="#873a31"/></linearGradient><radialGradient id="paper"><stop stop-color="#faf9f2"/><stop offset="1" stop-color="#eeeee3"/></radialGradient><radialGradient id="shadow"><stop stop-color="#334a3d" stop-opacity=".16"/><stop offset="1" stop-color="#334a3d" stop-opacity="0"/></radialGradient></defs><rect width="1000" height="1000" fill="url(#paper)"/><ellipse cx="510" cy="809" rx="350" ry="40" fill="url(#shadow)"/>${a.join('')}<path d="M100 900h800" stroke="#c5cdbb" stroke-width="1"/><text x="100" y="945" font-family="Arial,sans-serif" font-size="22" fill="#304b43" letter-spacing="2">${p.name}</text><text x="900" y="945" text-anchor="end" font-family="Arial,sans-serif" font-size="20" fill="#637b6b">${p.configuration.replaceAll('&','&amp;')}</text></svg>`;
 const src=`/images/ladders/configurations/${p.slug}.svg`;
 await writeFile('public'+src,svg);
 records[p.name]={src,width:1000,height:1000,sections,stepsPerSection:steps,configuration:p.configuration,material:p.material,scope:'configuration-illustration',photoVerified:false,sha256:createHash('sha256').update(svg).digest('hex')};
}
await writeFile('lib/catalogue/ladders/illustrations.json',JSON.stringify(records,null,2)+'\n');
console.log(`${Object.keys(records).length} individual configuration illustrations; exact photo status unchanged.`);
