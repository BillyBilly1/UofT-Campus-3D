// Probe the packed Campus building groups, not a second instance of the
// builder. Out-of-walk-area neighbours need roof coverage and their own
// wall polygons even when free walking stops before the property line.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {load} from './access-audit.mjs';
import {annexWall} from '../src/simulation/campus/annex.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {bodyRadius as R} from '../src/simulation/barriers.js';
import {edgeHouses} from '../src/world/campus/spadina-link/beverley-ends-plan.js';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
const read=p=>fs.readFileSync(p,'utf8');
const a=load('Campus'), b=load('Chinatown');
const spans=new Map(), rows=new Map();
assert.equal(edgeHouses.length,6);
const groups=JSON.parse(read('.cache/Campus-groups.json'));
for(const [id,h,title,ring] of edgeHouses){
 const matches=groups.filter(g=>g.name==='比弗利街邻地 · '+title+' / '+id);
 assert.equal(matches.length,1,title);
 addRanges(spans,matches[0],id);
 let area=0, walls=0, street=0;
 for(let i=0;i<ring.length;i++){
   const [x,y]=ring[i],[u,v]=ring[(i+1)%ring.length], dx=u-x,dy=v-y, len=Math.hypot(dx,dy);
   const n=Math.ceil(len/.09);
   area+=(x*v-y*u)*.5;
   for(let j=0;j<n;j++){
     const t=(j+.5)/n, X=x+t*dx, Y=y+t*dy;
     // Exact base and just inside the swept collision line.
     for(const d of [0,R-.002]){
       const x1=X+dy*d/len,y1=Y-dx*d/len;
       assert(annexWall(x1,y1),[id,i,x1,y1].join('/'));
       assert(!a.pass(x1,y1),[id,i,x1,y1].join('/'));
       walls++;
     }
     if(a.pass(X+dy*.781/len,Y-dx*.781/len))street++;
   }
 }
 rows.set(id,{id,title,h,area,walls,street,roof:0,glass:0,triangles:0});
}
const shop=JSON.parse(read('.cache/Campus-market-groups.json')).filter(g=>g.name.endsWith('365 · 137098'));
assert.equal(shop.length,1);
addRanges(spans,shop[0],137098);
const edges=[];
function slice(points,z,sign){
 const out=[];
 let p=points.at(-1);
 for(const q of points){
   const h=sign*(p[2]-z),k=sign*(q[2]-z);
   if(h*k<0)out.push(p.map((x,i)=>x+h*(q[i]-x)/(h-k)));
   if(k>=0)out.push(q);
   p=q;
 }
 return out;
}
// Independent world-space sweep. At each sampled x determine where
// a 24 cm horizontal disc should stop while moving straight south.
function face(pts){
 if(pts.every(p=>p[1]<-1462.75))return;
 const clipped=slice(slice(pts,.145+.28,1),.145+1.8,-1);
 let p=clipped.at(-1);
 for(const q of clipped){
   edges.push(p[0]<=q[0]?[p,q]:[q,p]);
   p=q;
 }
}
for(const {p,indices,runs,pane,material} of campusTriangles(read,a.meta,spans)){
 for(const [id,start,end] of runs){
   const row=rows.get(id);
   for(let k=start;k<end;k+=3){
     const pts=[k,k+1,k+2].map(i=>[0,1,2].map(j=>p[indices[i]*3+j]));
     assert(pts.every(q=>q.every(Number.isFinite)));
     if(id===137098){face(pts);continue}
     row.triangles++;
     if(pane)row.glass++;
     // Drainpipe caps also reach this height.
     if(material[indices[k]]===Math.fround(.0213)&&pts.every(q=>Math.abs(q[2]-row.h)<.0001)){
       const [[x,y],[u,v],[i,j]]=pts;
       row.roof+=((u-x)*(j-y)-(v-y)*(i-x))*.5;
     }
   }
 }
}
for(const row of rows.values()){
 console.log(row.title,row.walls,'rim checks,',row.street,'within 781 mm of free walk,',row.glass,'glass triangles, roof',row.roof.toFixed(3),'of',row.area.toFixed(3),'m2');
 assert(row.glass>0&&row.triangles>row.glass);
 assert(Math.abs(row.area-row.roof)<.01,row.title);
}
assert(edges.length);
function first(x){
 let y=-Infinity;
 for(const [[l,u],[r,v]] of edges){
   if(l-x>R||x-r>R)continue;
   // Maximize the support function of a circular player over one edge.
   if(r===l){ y=Math.max(y,Math.max(u,v)+Math.sqrt(Math.max(0,R*R-(x-l)**2)));continue; }
   const slope=(v-u)/(r-l);
   const z=Math.max(l,Math.min(r,x+slope*R/Math.hypot(1,slope)));
   y=Math.max(y,u+(z-l)*slope+Math.sqrt(Math.max(0,R*R-(x-z)**2)));
 }
 return y;
}
const groups365=[['west bay',405.016,411.276],['door',411.28,413.472],['east bay',413.476,417.826]];
let failed=0;
for(const [zone,pass] of [['Campus',a.pass],['Chinatown',(x,y)=>b.pass(x-east,y-north)]]){
 for(const [name,l,r] of groups365){
   let low=Infinity,high=-Infinity,early=0,late=0,minX,maxX;
   const n=Math.ceil((r-l)/.002);
   for(let i=0;i<=n;i++){
     const x=l+(r-l)*i/n, y=first(x);
     assert(Number.isFinite(y));
     assert(pass(x,-1460.92)&&!pass(x,-1462.994),zone+' '+x);
     let lo=-1462.994,hi=-1460.92;
     for(let j=0;j<17;j++){
       const mid=(lo+hi)/2;
       if(pass(x,mid))hi=mid;else lo=mid;
     }
     const d=hi-y;
     if(d>high){high=d;maxX=x}
     if(d<low){low=d;minX=x}
     if(d<-.005)late++;
     if(d>.005)early++;
   }
   console.log(zone,name,n+1,'approaches, residual mm',(low*1000).toFixed(2),'at',minX.toFixed(4),(high*1000).toFixed(2),'at',maxX.toFixed(4),'early',early,'late',late);
   failed+=early+late;
 }
}
assert.equal(failed,0,'365 Queen full elevation, stop error over 5 mm');
