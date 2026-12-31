// Keep the original camera IDs to prove when they look into a neighbour.
// Survey geometry for rays and door tests is always the current footprint.
import fs from 'node:fs';
const dir='qa/spadina-adversary/facades12/';
const read=k=>JSON.parse(fs.readFileSync(dir.replace('12','11')+k+'.json'));
const save=(k,v)=>fs.writeFileSync(dir+k+'.json',JSON.stringify(v,null,2)+'\n');
const inv=read('inventory'), jobs=read('jobs'), changed={};
for (const o of inv) {
 if(o.key==='alink140657'){
  for(const p of o.pieces.filter(f=>f.key.includes('s5u'))){
   p.name=p.key.endsWith('0')?'8 KA CHI':'6 SAIGON LOTUS';
   changed[p.key]={label:p.name,target:[p.x,p.y],reason:'门牌记录原先互换，核查 One Address 锚点与实际字样'};
   jobs.find(q=>q.key===p.key).label=p.name;
  }
  continue;
 }
 let reason;
 if(o.key==='hNcontextw76'){
  Object.assign(o,{id:140629,h:7.274,ring:[[-85.44,4.61],[-75.1,4.75],[-75.17,9.13],[-63.83,9.35],[-63.62,35.52],[-85.9,35.48]],label:'WOK THEORY · Dundas W'});
  o.face.i=0;reason='旧瞄准点已落入东邻 K-ONE KTV，改查 al12-hNcontextw76-return';
 }else if(o.key==='hNcontextw67'){
  Object.assign(o,{id:140632,h:10.451,ring:[[-75.1,4.75],[-63.87,4.9],[-63.83,9.35],[-75.17,9.13]],label:'K-ONE KTV · Dundas W'});
  o.face.i=0;reason='旧瞄准点已落入东侧通道口，改查 al12-hNcontextw67-return';
 }else if([140122,140184,140633,140634].includes(+o.id)){
  o.ring=o.ring.map(([x,y])=>[x,y<=1.55?y+3.06:y]);reason='前檐按邻栋对齐，临街折点北移 3.06 m，后墙沿用调查位置';
 }else continue;
 const xs=o.ring.map(p=>p[0]),ys=o.ring.map(p=>p[1]);o.box=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
 const f=o.face,[a,b]=o.ring[f.i],[c,d]=o.ring[f.i+1],w=Math.hypot(c-a,d-b);
 Object.assign(f,{x:(a+c)/2,y:(b+d)/2,w,ux:(c-a)/w,uy:(d-b)/w,nx:(d-b)/w,ny:(a-c)/w,dist:(b+d)/2+5});
 changed[o.key]={label:o.label,target:[152.17+f.x,-961.01+f.y],reason};
 jobs.find(q=>q.key===o.key).label=o.label;
}
save('jobs',jobs);save('retargeted',changed);save('inventory',inv);
