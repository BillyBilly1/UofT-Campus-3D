// Static and gameplay checks across the College and downtown ownership boundary.
// Read the actual distributed packets. No synthetic filler is a valid surface.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {controller} from '../tools/roads/footing.js';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
import {returns,returnSection} from '../src/world/campus/streets/college-returns.js';
const world=process.argv[2]||'.',read=key=>fs.readFileSync(world+'/'+key,'utf8');
const groups=JSON.parse(read('.cache/Campus-groups.json')),selected=new Map();
const names=['Horizon / College and south approach streets','College / surveyed radii, walk, coping, expansion joints',
  'UTSG / public path network, court joints and planted verges'];
for(const name of names){
  const owner=groups.find(g=>g.name===name);
  assert(owner,'missing College owner '+name);
  addRanges(selected,owner,name);
}
const {sim,load}=await controller(world,read);
const {surface}=await load('campus/grade'),{blocked}=await load('campus/scene');
const probes=[];
function check(name,x,y,kind,open=false){
  probes.push({name,x,y,kind,open,hits:[]});
}
// City parking polygons and the two real, unconnected loading aprons at
// T141703. These are OSM service stations, not inferred vehicle routes.
for(const [id,x,y]of [
  [4652066,833.4325,-439.71],[23143849,508.985,-447.9317],[23143849,537.045,-447.6183],
  [83329898,643.17,-448.74],[695649175,669.595,-443.775],[1445878273,788.1675,-440.1275],
  [1445878274,704.325,-453.28],[1445878274,711.975,-451.145],[1445878274,717.645,-449.28],
  [1467184314,751.2217,-449.625],[1467184314,765.925,-449.775],[1467184314,780.6283,-449.925],
  [1467184316,731.375,-449.415],[1467184317,719.84,-449.3]
])check('osm-'+id,x,y,'court');
check('EOR43549',543.41,-442.17,'road',true);
check('EOR31642',598.25,-454.95,'road',true);
for(const r of returns){
  for(let j=0;j<=56;j++){
    const y=-455.986+(455.976+r.y)*j/56,q=returnSection(r,y);
    for(const k of [.12,.51,.88])check(r.name,q[6].x+(q[7].x-q[6].x)*k,y,'road',true);
    check(r.name+' W',(q[2].x+q[3].x)/2,y,'walk',true);
    if(r.name!=='Henry'||y>-453.30)check(r.name+' E',(q[10].x+q[11].x)/2,y,'walk',true);
  }
}
const inspected=JSON.parse(read('.cache/Campus.json'));
const bands=new Map();
for(const test of probes){
  const k=Math.floor(test.x);
  if(!bands.has(k))bands.set(k,[]);
  bands.get(k).push(test);
}
for(const {p,material,indices,runs}of campusTriangles(read,inspected,selected)){
  for(const [owner,start,end]of runs)for(let i=start;i<end;i+=3){
    const a=3*indices[i],b=3*indices[i+1],c=3*indices[i+2];
    const y=p[a+1],v=p[b+1],n=p[c+1],lo=Math.min(y,v,n),hi=Math.max(y,v,n);
    if(hi<-456||lo>-424)continue;
    const x=p[a],u=p[b],m=p[c],l=Math.min(x,u,m),r=Math.max(x,u,m);
    if(r<350||l>845)continue;
    const area=(u-x)*(n-y)-(m-x)*(v-y);
    if(area<1e-9)continue;
    const mat=Math.round(material[indices[i]]*10000);
    for(let j=Math.floor(l);j<=r;j++)for(const test of bands.get(j)??[]){
      const {x:X,y:Y}=test;
      if(X<l||X>r||Y<lo||Y>hi)continue;
      const s=((X-x)*(n-y)-(Y-y)*(m-x))/area,t=((Y-y)*(u-x)-(X-x)*(v-y))/area;
      if(Math.min(s,t,1-s-t)<-1e-8)continue;
      const z=(1-s-t)*p[a+2]+s*p[b+2]+t*p[c+2];
      if(z>0&&z<.3)test.hits.push({z,mat,owner,interior:Math.min(s,t,1-s-t)>1e-7});
    }
  }
}
let accepted=0,maxStep=0;
const issues=[];
for(const q of probes){
  const {x,y,kind,hits}=q;
  const h=surface(x,y,.15),solid=blocked(x,y,sim.sim.boxes,h);
  const matches=hits.filter(v=>v.mat===(kind==='walk'?214:213)||kind==='court'&&v.mat===1200);
  const z=matches[0]?.z;
  const fault=!matches.length?'gap':matches.filter(v=>v.interior).length>1?'overlap':
    hits.some(v=>v.z>z+.002&&v.mat!==1200)?'obstructed':
    q.open&&solid?'blocked':!solid&&!(Math.abs(h-z)<=.04)?'grade':null;
  if(fault)issues.push({...q,h,solid,fault});
  else{accepted++;if(!solid)maxStep=Math.max(maxStep,Math.abs(h-z));}
}
console.log('College links',accepted,'of',probes.length,'max grade difference',maxStep);
if(issues.length)console.error(JSON.stringify(issues.slice(0,12)));
assert.equal(issues.length,0,'College public surface / controller mismatch');
