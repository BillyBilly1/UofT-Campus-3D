// Grosvenor joins three separately generated groups. Include the neighbouring
// gardens and the actual downhill ramp, which a top-only raster cannot see.
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { inputs } from '../tools/source.js';
import { supply } from '../src/engine/geometry/input.js';
import { scene } from '../src/engine/geometry/context.js';
import { parkLevel, surreyCut, surreyProfile } from '../src/simulation/campus/quad-park.js';
import { junction } from '../src/simulation/campus/grosvenor.js';
import { asphalt, clipToTriangle, paint, roadFace } from '../tools/roads/contacts.js';
import { appendProfiles } from '../tools/roads/profile.js';

for (const [key,data] of inputs('Campus')) supply(key,key.endsWith('.gz')?gunzipSync(data):data);
const { beginDistrict } = await import('../src/world/campus/core/district.js');
const { crescent,gardens,precinct } = await import('../src/world/campus/buildings/park-east/crescent.js');
const { forecourt } = await import('../src/world/campus/buildings/park-east/grenville.js');
const { bayApproach } = await import('../src/world/campus/buildings/bay-east/grosvenor.js');
const { grosvenorSouth } = await import('../src/world/campus/buildings/quad/park/hepburn-court.js');
const { surreySite } = await import('../src/world/campus/buildings/quad/park/surrey-site.js');
const { frostNorthCourt } = await import('../src/world/campus/buildings/quad/park/frost-court.js');
const { hospitalSite } = await import('../src/world/campus/buildings/quad/park/wch-site.js');
beginDistrict();
for(const fn of [crescent,gardens,precinct,grosvenorSouth,forecourt,bayApproach,surreySite,frostNorthCourt,hospitalSite]) fn();

const lane=[],stone=[],ink=[],drive=[];
const point=p=>[p.x,p.y,p.z].map(Math.fround);
for(let i=0;i<scene.v.length;i+=3){
  const u=scene.v[i],a=u.p,b=scene.v[i+1].p,c=scene.v[i+2].p;
  if(Math.min(a.z,b.z,c.z)>.33 || Math.max(a.y,b.y,c.y)<-321 ||
    Math.min(a.y,b.y,c.y)>-165 || Math.min(a.x,b.x,c.x)>1289 || Math.max(a.x,b.x,c.x)<1052)continue;
  const m=Math.round(u.gloss*1e4),col=u.rgb&0xffffff;
  const f=roadFace(i,m,col,point(a),point(b),point(c));
  if(!f)continue;
  if(asphalt(m,col,a.x,a.y))lane.push(f);
  if(col===0x978e84&&m===214&&f.hi<.18)drive.push(f);
  if(f.hi>=.144&&m===214&&f.hi<=.26)stone.push(f);
  if(m===1210&&paint(m,col)&&f.l>1057&&f.r<1175&&f.d>-227&&f.t<-202)ink.push(f);
}
const area=p=>Math.abs(p.reduce((s,[x,y],i)=>{
  const [u,v]=p[(i+1)%p.length];return s+x*v-y*u;
},0))*.5;
function overlap(a,b){
  if(a.r<=b.l||a.l>=b.r||a.t<=b.d||a.d>=b.t)return 0;
  return area(clipToTriangle(a.p,b.p)??[]);
}
const road=lane.filter(f=>f.mat===222&&f.col===0x656466&&f.lo>.1419&&f.hi<.1421);
const size=road.reduce((s,f)=>s+f.area,0);
assert(Math.abs(size-area(junction))<.005,'Grosvenor junction changed: '+size);
function pairs(rows){
  let s=0;
  for(let i=0;i<rows.length;i++)for(let j=0;j<i;j++)s+=overlap(rows[i],rows[j]);
  return s;
}
assert(pairs(road)<.0001,'duplicate junction');
let encroached=0;
for(const a of road)for(const b of stone)encroached+=overlap(a,b);
assert(encroached<.005,'stone across carriageway: '+encroached);
assert(ink.length>=20&&pairs(ink)<.0001,'paint missing or duplicated');
for(const f of ink){
  const area=road.reduce((s,r)=>s+overlap(f,r),0);
  assert(Math.abs(f.area-area)<.0001&&f.lo>.147&&f.hi<.149,'paint support at '+f.p[0]);
}

function contains(f,x,y){
  if(x<f.l||x>f.r||y<f.d||y>f.t)return false;
  return f.p.every(([u,v],i)=>{
    const [r,s]=f.p[(i+1)%3];
    return (r-u)*(y-v)-(s-v)*(x-u)>=-1e-8;
  });
}
let count=0;
function sample(rows,x,y,id,want=parkLevel(x,y)){
  const hits=rows.filter(f=>contains(f,x,y));
  const label=id+' at '+[x,y,want];
  assert(hits.length===1,'panel count '+hits.length+' '+label);
  const f=hits[0],[u,v,z]=f.p[0],h=z+f.dx*(x-u)+f.dy*(y-v);
  assert(Math.abs(h-want)<.001,'grade '+h+' '+label);
  count++;
}
appendProfiles((id,name,points)=>{
  if(!['profile-surrey-place','profile-grosvenor-west'].includes(id))return;
  for(let i=1;i<points.length;i++){
    const [x,y,w]=points[i-1],[u,v,r]=points[i],d=Math.hypot(u-x,v-y),n=Math.ceil(d/.2);
    for(let k=0;k<n;k++)for(const side of [-.68,0,.68]){
      const t=(k+.417)/n,offset=side*(w+t*(r-w))/d;
      const a=x+(u-x)*t-(v-y)*offset,b=y+(v-y)*t+(u-x)*offset;
      // The Crescent takes the west side of this diagonal normal.
      if(id==='profile-grosvenor-west'&&a<1061.6)continue;
      sample(lane,a,b,id,a>1288.42?.142:parkLevel(a,b));
    }
  }
});
const {west,east,mouth,back}=surreyCut;
for(let y=mouth+.018;y<back-.54;y+=.093)for(const x of [west+1.35,(west+east)/2,east-1.35]){
  assert(Math.abs(parkLevel(x,y)-surreyProfile(y-mouth))<.0001,'garage grade at '+[x,y]);
  sample(drive,x,y,'garage');
}
assert(count>6000,'missing alignment');
console.log({street:'Grosvenor / Surrey',area:size,ink:ink.length,encroached,count});
