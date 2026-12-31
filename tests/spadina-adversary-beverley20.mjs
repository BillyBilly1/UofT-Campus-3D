// Keep a dedicated record for each door even where multiple shops share
// a single municipal massing outline and the same wide shot.
import fs from 'node:fs';
import {join} from 'node:path';
import {peterDoors} from '../src/world/chinatown/spadina-south/peter20-plan.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {beverleyDoors} from '../src/world/campus/spadina-link/beverley-plan.js';
import {linkFloor,southernStreet} from '../src/simulation/spadina-corridor.js';
import {blocked} from '../src/simulation/campus/scene.js';
const root=process.env.EVIDENCE||'qa/spadina-adversary/facades20';
const dir=join(root,'beverley');
fs.mkdirSync(dir,{recursive:true});
const read=k=>JSON.parse(fs.readFileSync(k,'utf8'));
const southern=read(join(root,'../south10/more20.json'));
const inspector={},fmt=q=>+q.toFixed(5);
const doors=beverleyDoors.map(p=>{
 const [x,y]=p.at(p.s,p.d),key=p.id+'-'+p.no;
 const at=(d,offset,h)=>{
   const u=x+p.b*d+p.a*offset,v=y-p.a*d+p.b*offset;
   if(!southernStreet(u,v)||blocked(u,v,[]))return;
   const z=linkFloor(u,v);
   if(!Number.isFinite(z))return;
   return [u,v,z+1.655,x,y,p.h+h].map(fmt);
 };
 const suffix='-h141267-'+key;
 let wide='south20'+suffix,near='bv20'+suffix+'-near';
 if(!southern[wide]){
   wide='bv20'+suffix+'-front';
   for(const r of [9.16,7.33,5.26,11.55,4.32]){
    const q=at(r,.393,2.649);
    if(q){inspector[wide]=q;break;}
   }
 }
 for(const r of [p.d+p.out+1.081,3.716,4.415,2.197,5.21,6.18]){
  for(const l of [-1.182,1.182,-.717,.717,-.42,.42]){
    const q=at(r,l,.946);
    if(q){inspector[near]=q;break}
  }
  if(inspector[near])break;
 }
 if(!inspector[near]||!(southFor(wide)||inspector[wide]))throw Error('Incomplete '+key);
 return {key:'bv'+key,id:p.id,no:p.no,x,y,nx:p.b,ny:-p.a,depth:p.d,stairs:p.n?[p.n,.152,.282,p.landing+.282]:null,half:p.width*.5+.105,height:p.h,out:p.out,width:p.width,views:[wide,near]};
});
function southFor(k){return southern[k]}
if(doors.length!==65||Object.keys(inspector).length!==103)throw Error('Changed door count');
const all=read(join(root,'more.json')),lookup=new Map(all.map(a=>[a.id,a.view]));
for(const q of Object.values(peterDoors)){
 const id=q.id,no=q.no,x=q.x+east,y=q.y+north;
 const views=all.filter(t=>t.id.startsWith('r20-h'+id+'-peter-'+no+'-')||t.id.startsWith('south20-h'+id+'-'+no+'-')).map(t=>t.id);
 if(views.length!==7)throw Error(no+' Peter cameras '+views.length);
 doors.push({key:'p'+id+'-'+no,id,no,x,y,nx:q.s,ny:-q.c,width:q.w,depth:q.d,stairs:q.n?[q.n,q.rise,q.tread,q.pad]:null,height:q.z,half:q.half,out:q.run,views});
}
for(const q of doors)for(const id of q.views){
 const v=lookup.get(id);
 if(!v||Math.hypot(v[3]-q.x,v[4]-q.y)>.001)throw Error('Old axis '+id);
}
fs.writeFileSync(join(dir,'doors.json'),JSON.stringify(doors,null,2)+'\n');
fs.writeFileSync(join(dir,'views.json'),JSON.stringify(inspector,null,2)+'\n');
console.log(doors.length,Object.keys(inspector).length);
