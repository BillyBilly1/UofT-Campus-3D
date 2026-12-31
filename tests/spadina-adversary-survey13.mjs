// Snapshot measured frontages for both the detailed subset and the complete
// recessed-door sweep. The old camera locations stay untouched.
import fs from 'node:fs';
import {baysByWall,linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {sites} from '../src/world/campus/spadina-link/survey.js';
import {fronts} from '../src/world/chinatown/spadina-south/frontages.js';
import {edgeLots} from '../src/world/campus/dupont/edge-lots.js';
const dir=(process.env.EVIDENCE||'qa/spadina-adversary/facades13')+'/',read=(k,d='facades12')=>JSON.parse(fs.readFileSync('qa/spadina-adversary/'+d+'/'+k+'.json'));
const save=(k,v)=>fs.writeFileSync(dir+k+'.json',JSON.stringify(v,null,2)+'\n');
const inv=read('inventory'),jobs=read('jobs'),changed={},full=read('inventory','recheck'),moves=[];
for(const q of full){
 if(q.source!=='Link')continue;
 for(const f of q.pieces){
  const [,id,i,j]=f.key.match(/^alink(\d+)s(\d+)u(\d+)$/);
  const r=sites[id][1],[x,y]=r[i],[a,b]=r[(Number(i)+1)%r.length];
  const w=Math.hypot(a-x,b-y),ux=(a-x)/w,uy=(b-y)/w;
  const {cells,start,end,no,store,han}=baysByWall.get(id+'/'+i)[j];
  const s=(start+end)/2;
  const combined=/facades(?:1[56789]|2[0-9])\/$/.test(dir)&&f.key==='alink141141s0u0';
  const current={...f,x:x+s*ux,y:y+s*uy,w:end-start,ux,uy,nx:uy,ny:-ux,name:combined?'439 PUUFFY / 441':[no,store,han].filter(Boolean).join(' '),
    entries:cells.filter(c=>c.depth>0).map(({a,b,depth})=>({offset:(a+b)/2-s,depth,width:b-a}))};
  for(const e of current.entries){
    const px=current.x+e.offset*ux+.705*uy,py=current.y+e.offset*uy-.705*ux;
    if(!linkEntries.some(t=>t.id===Number(id)&&t.no===(combined&&e===current.entries[1]?'439':no)&&Math.hypot(px-t.x,py-t.y)<.001))throw Error(f.key);
  }
  const moved=Math.hypot(f.x-current.x,f.y-current.y)>.001||f.entries.length!==current.entries.length||
    current.entries.some((e,i)=>Math.abs(f.entries[i].offset-e.offset)>.001||Math.abs(f.entries[i].depth-e.depth)>.001||Math.abs(f.entries[i].width-e.width)>.001);
  const obs=inv.find(t=>t.key===q.key)?.pieces.find(p=>p.key===f.key);
  if(moved||f.name!==current.name){
   const detail=p=>({name:p.name,centre:[p.x,p.y],doors:p.entries.map(e=>[p.x+e.offset*p.ux-e.depth*p.nx,p.y+e.offset*p.uy-e.depth*p.ny,e.width])});
   moves.push({key:f.key,moved,old:detail(f),now:detail(current)});
   if(obs){
    changed[f.key]={label:current.name,target:[current.x,current.y],reason:moved?'本轮重新计算实体门轴，按当前墙面分格复测':'核正铺位名称或门牌'};
    jobs.find(t=>t.key===f.key).label=current.name;
   }
  }
  if(obs)Object.assign(obs,current);
  Object.assign(f,current);
 }
}
if(/facades(?:1[456789]|2[0-9])\/$/.test(dir)){
 const south=read('south14',dir.split('/').at(-2));
 const o=inv.find(t=>t.key==='h136623');
 for (const [key,door] of Object.entries(south)){
  const j=jobs.find(t=>t.key===key); if(j)j.label=door.label;
  changed[key]={label:door.label,target:door.campus,reason:'实门位用 116 当前七开间，按新内退和外法线测量。旧主角度仍保留'};
  const p=o.pieces.find(t=>t.key===key);
  const f=p||o.face;
  const offset=(door.local[0]-f.x)*f.ux+(door.local[1]-f.y)*f.uy;
  if(p)p.name=door.label;
  f.entries=[{offset,depth:door.doorSetback}];
 }
}
if(/facades(?:1[56789]|2[0-9])\/$/.test(dir)){
 for(const job of jobs){
  const m=job.key.match(/^h(\d+)s(\d+)u(\d+)$/);
  if(!m)continue;
  const f=fronts[m[1]+'/'+m[2]]?.[+m[3]];
  if(!f||changed[job.key])continue;
  const label=f.slice(1,4).filter(Boolean).join(' ');
  if(label===job.label)continue;
  const ob=inv.find(q=>q.key==='h'+m[1])?.pieces.find(q=>q.key===job.key);
  if(!ob)throw Error(job.key);
  changed[job.key]={label,target:[152.17+ob.x,-961.01+ob.y],reason:'按当前 frontages 门牌表和本轮实机修订旧标签 '+job.label+'。不据此推定现时租户'};
  job.label=label;ob.name=label;
 }
 for(const [key,label] of Object.entries({
   h136506:'497 Queen W',h136506s3u0:'497 Queen W · 租户待核',h136553:'499 Yes Electric / 501 Queen W',
 })){
  const job=jobs.find(t=>t.key===key),owner=inv.find(t=>t.key===key||t.pieces?.some(p=>p.key===key));
  const ob=owner.pieces?.find(q=>q.key===key)||owner.face;
  changed[key]={label,target:[152.17+ob.x,-961.01+ob.y],reason:'上轮 497、499 租户归属不准。本轮据模型、街面照片及南段组 survey15.md 核正。未确认 505 现时门位'};
  job.label=label;
 }
 const real=full.flatMap(q=>q.pieces).filter(q=>['alink141141s0u0','alink141141s0u1','alink141245s0u1','alink140656s2u0'].includes(q.key));
 const shopDoors=real.flatMap(q=>q.entries.map((a,i)=>{
  const no=q.key==='alink141141s0u0'?['441','439'][i]:q.name.split(' ')[0];
  const [x,y]=[q.x+a.offset*q.ux-a.depth*q.nx,q.y+a.offset*q.uy-a.depth*q.ny];
  return {key:q.key,no,label:q.name,x,y,nx:q.nx,ny:q.ny,width:a.width,depth:a.depth};
 }));
 if(shopDoors.length!==5)throw Error('Unmatched 437/439/441, 351 or 368');
 save('shop-doors',shopDoors);
}
const box=r=>[Math.min(...r.map(q=>q[0])),Math.min(...r.map(q=>q[1])),Math.max(...r.map(q=>q[0])),Math.max(...r.map(q=>q[1]))];
const face=(r,i)=>{const [a,b]=r[i],[c,d]=r[(i+1)%r.length],w=Math.hypot(c-a,d-b);return {i,x:(a+c)/2,y:(b+d)/2,w,ux:(c-a)/w,uy:(d-b)/w,nx:(d-b)/w,ny:(a-c)/w}};
for (const o of inv) {
 const r=o.key==='hNcontextw76'?[[-85.44,1.55],[-75.1,1.69],[-75.17,6.07],[-63.83,6.29],[-63.62,35.52],[-74.76,35.5],[-85.9,35.48]]:
    o.key==='hNcontextw67'?[[-75.1,1.69],[-63.87,1.84],[-63.83,6.29],[-75.17,6.07]]:null;
 const depth={140184:1.586,140633:1.23,140634:1.416}[o.id];
 if(!r&&!depth)continue;
 o.ring=r||read('inventory','facades11').find(t=>t.key===o.key).ring;
 const f=face(o.ring,o.face.i);o.box=box(o.ring);o.face={...o.face,...f,dist:f.y+5};
 o.recess=depth||1.23;
 const [x,y]=[f.x,f.y+o.recess];
 changed[o.key]={label:o.label,target:[152.17+x,-961.01+y],reason:'市政数据按檐口轮廓复测。首层玻璃进深 '+o.recess+' 米，旧角度可能落在邻店或院口'};
 o.storefront=[x,y];
}
const dp=read('retakes13','dupont12'),newLots=[357856,357814,357834,359994].map(id=>{
 const key='a'+id,[h,ring]=edgeLots[id],i={357856:1,357814:4,357834:5,359994:3}[id];
 const f=face(ring,i),roads=dp.filter(q=>q.key===key);
 return {key,id,h,ring,label:roads[0].label,base:0,source:'Dupont',zone:'Campus',box:box(ring),pieces:[],face:{...f,road:'Dupont St'},group:roads[0].label,pose:roads[0].pose};
});
fs.mkdirSync(dir+'dupont',{recursive:true});
if(!/facades(?:1[456789]|2[0-9])\/$/.test(dir)){save('dupont/inventory',newLots);save('dupont/paths',read('dupont-paths',dir.split('/').at(-2)));}
if(/facades(?:1[6789]|2[0-9])\/$/.test(dir)){
 const lot=inv.find(t=>t.key==='h141068');
 lot.historicalOnly=true;
 changed[lot.key]={label:'106 D’Arcy · 原房屋已拆除',target:[340.33,-840.685],reason:'保留历史轮廓用于残留几何和碰撞回归。旧门轴和旧屋面高度不再作为验收目标。'};
 for(const [key,label]of [['h141068','106 D’Arcy · 拆除后的地块'],['h141303','141303 · Huron 东侧后翼']]){
   jobs.find(t=>t.key===key).label=label;
   const site=inv.find(t=>t.key===key);
   site.label=label;
   if(key==='h141303')changed[key]={label,target:[336.565,-931.18],reason:'75 至 81 号新商铺另列八个上下门，不能以新增前楼代替后翼单元的验收。'};
 }
}
save('jobs',jobs);save('retargeted',changed);save('inventory',inv);
save('link-moved',moves);save('full-entries',full.filter(q=>q.pieces.some(f=>f.entries?.length)));
console.log('new',moves.length,'moved',moves.filter(q=>q.moved).map(q=>q.key+' '+q.now.name).join(', '));
console.log('352',JSON.stringify(moves.find(q=>q.key==='alink140654s2u1')));
