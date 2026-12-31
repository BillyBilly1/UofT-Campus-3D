// Independent on-foot tests of the 22 lots added for the 17th revision.
// The street-side cameras are for the original owner lots. Give the new
// facades their own register instead of overwriting their neighbours.
import fs from 'node:fs';
import {join} from 'node:path';
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
import {shops} from '../src/world/campus/spadina-link/market-limits.js';
import {load} from './access-audit.mjs';
import {sweep} from '../src/simulation/barriers.js';
const d=process.env.EVIDENCE||'qa/spadina-adversary/facades17',dir=join(d,'market');
fs.mkdirSync(dir,{recursive:true});
const read=k=>JSON.parse(fs.readFileSync(join(d,k+'.json'))),save=(k,q)=>fs.writeFileSync(join(dir,k+'.json'),JSON.stringify(q,null,2)+'\n');
const version=Number(d.match(/facades(\d+)$/)?.[1]||17),expected=version>=19?73:version>=18?67:65,lotCount=version>=19?25:22;
const photos=read('more').filter(p=>p.id.startsWith('r'+version+'-')&&/^r\d+-\w+-\d{6}-(?:EXILE|courtyard|\d+[BD]?)-(?:crest|door|wall)$/.test(p.id));
const q3=x=>+x.toFixed(4),entries=[],inventory=[];
for(const [s,[h,ring]] of Object.entries(marketLots)){
 const id=+s,key='m'+id,pieces=[];
 const x0=ring.map(t=>t[0]),y0=ring.map(t=>t[1]),box=[Math.min(...x0),Math.min(...y0),Math.max(...x0),Math.max(...y0)];
 for(const [n,segments] of Object.entries(shops[id])){
  // R18 separates the cantilever footprint and the recessed shopfront.
  // Keep the surveyed ring for aerial registration. Recover only the
  // missing wall endpoints here, independently of the navigation mask.
  const i=+n,porch=version>=18&&id===140346&&i===17,bow=version>=18&&id===140609&&i===7;
  const [x,y]=porch?[ring[16][0],ring[0][1]]:ring[i],[u,v]=ring[porch?0:bow?17:(i+1)%ring.length],w=Math.hypot(u-x,v-y),ux=(u-x)/w,uy=(v-y)/w,nx=uy,ny=-ux;
  for(const [no,a,b,t,width,depth] of segments){
   const z=a+(b-a)*t,px=x+z*(u-x),py=y+z*(v-y),centre=(a+b)/2;
   const name=key+'-'+no,shots=photos.filter(q=>q.id.includes('-'+id+'-'+no+'-'));
   if(shots.length!==3||shots.some(t=>Math.hypot(t.view[3]-px,t.view[4]-py)>.001))throw Error('Door axis or camera mismatch '+name+' '+shots.length);
   const road=[140912,140913,140105].includes(id)||id===140602&&+no>=185?'Baldwin Street':id>=141269?'Heydon Park':id===140251||id===140264||id===140269||id===140284||id===140357||id===140359?'Nassau Street':[140207,140346,140384,140448].includes(id)?'Oxford Street':'Kensington Avenue';
   const label=road+' · '+no;
   pieces.push({key:name,road,x:x+centre*(u-x),y:y+centre*(v-y),ux,uy,nx,ny,w:w*(b-a),entries:[{offset:w*(z-centre),width,depth}],name:label,i});
   entries.push({key:name,owner:key,no,x:px-depth*nx,y:py-depth*ny,depth,nx,ny,width,road,label,wall:[px,py],views:shots.map(v=>v.id),parent:shots[0].key});
  }
 }
 const first=pieces[0],face={...first,key,name:first.road};
 inventory.push({id,key,h,ring,box,base:0,zone:'Campus',source:'Market',label:first.road+' / '+id,pieces,face});
}
if(new Set(entries.map(t=>t.key)).size!==expected||inventory.length!==lotCount||photos.length!==expected*3)throw Error('Expected '+expected+' openings in 22 lots with three views each');
save('inventory',inventory);save('doors',entries);
console.log(inventory.length,'lots',entries.length,'doors',photos.length,'views');
if(process.argv.includes('--freeze'))process.exit();
const {pass,height,sim}=load('Campus');
function walk(q,lateral,start,diagonal){
 const {x,y,nx,ny,depth}=q;
 const point=(t,s)=>({x:x+t*nx-s*ny,y:y+t*ny+s*nx});
 let prev=null,tallest=0;
 const marks=[],obstructions=[];
 for(let r=start+depth;r>=-.14;r-=.005){
   const s=lateral+diagonal*Math.max(0,(r-.38)/(start+depth-.38)),u=point(r,s);
   u.z=height(u.x,u.y);
   if(!prev||Math.abs(u.z-prev.z)>.04)marks.push([q3(r),q3(u.z)]);
   const hit=!pass(u.x,u.y)?'blocked':prev&&sweep(prev,u,sim.sim.boxes)?'swept':null;
   if(hit){obstructions.push({hit,gap:q3(r),x:q3(u.x),y:q3(u.y),z:q3(u.z)});break;}
   if(prev)tallest=Math.max(tallest,Math.abs(u.z-prev.z));
   prev=u;
 }
 const gap=obstructions[0]?.gap??-1;
 return {start,diagonal,lateral,tallest:q3(tallest),obstructions,marks,gap,free:gap>=.16&&gap<.589&&tallest<.27};
}
const out=entries.map(q=>{
 const paths=[];
 for(const l of [-.14,0,.14])for(const start of [1,2.2,3.5])paths.push(walk(q,l,start,0));
 for(const side of [-.88,.88])paths.push(walk(q,0,2.2,side));
 const views=q.views.map(id=>{const {view:[x,y,z]}=photos.find(t=>t.id===id);return {id,pass:pass(x,y),z:q3(z-height(x,y))};});
 return {key:q.key,paths,views};
});
save('walk',out);
for(const k of [1,2.2,3.5]){
 const runs=out.flatMap(q=>q.paths.filter(p=>p.start===k).map(p=>({key:q.key,...p})));
 const bad=runs.filter(q=>!q.free);
 console.log(k,runs.length,bad.length,bad.filter(q=>!q.lateral&&!q.diagonal).map(q=>[q.key,q.gap]));
}
console.log('Invalid camera locations',out.flatMap(t=>t.views).filter(t=>!t.pass).map(v=>v.id));
