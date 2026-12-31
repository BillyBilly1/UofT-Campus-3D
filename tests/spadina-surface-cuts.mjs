// Compare actual output in the source frame and after Float32 translation.
// Broad asphalt, sub-metre markings and discolouration all count. The
// matching colour of two abutting panels cannot hide a duplicate face.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {marketRowWalk} from '../src/world/chinatown/spadina-south/market-row.js';
import {cameron} from '../src/world/chinatown/spadina-south/cameron.js';
import {westCourtyards} from '../src/world/chinatown/spadina-south/vanauley-walk.js';
import {peterWalk} from '../src/world/chinatown/spadina-south/peter-walk.js';
import {southRoads} from '../src/simulation/spadina.js';
import {paving} from '../src/world/spadina/paving.js';
import {access} from '../src/world/chinatown/streets/access.js';

prepare('Chinatown');
beginDistrict();
// Keep the asphalt triangles in source coordinates for an independent
// area test of the complete skew crosswalk below.
paving(southRoads, false);
const deck=[];
for(let i=0;i<scene.v.length;i+=3){
  const v=scene.v.at(i);
  if(![0x565658,0x535456,0x555356,0x525253].includes(v.rgb))continue;
  const q=[v.p,scene.v.at(i+1).p,scene.v.at(i+2).p];
  if(q.some(p=>p.z<0||p.z>.006)||q.every(p=>p.y> -583)||q.every(p=>p.x<211))continue;
  deck.push(q);
}
const checks = [
  [marketRowWalk, 'Kensington and Augusta approaches', 0x7c766c, .135, 3200],
  [westCourtyards, '571 Dundas St W / Vanauley Walk', 0x636365, .144, 99],
  [cameron, 'Napanee Court / Cameron parking', 0x75716d, .14, 740],
  [peterWalk, 'Queen West and Peter Street', 0x437f54, .009, 27.13],
  [peterWalk, 'Peter Street at Richmond West', 0xe8e2d7, .012, 48.38],
  [access, 'west side of 64 m corner', 0x706c68, .15726, 4.0]
];
const side=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
function area(p) {
  let sum=0;
  for(let i=2;i<p.length;i++) sum+=side(p[0],p[i-1],p[i]);
  return sum/2;
}
// Independent half-plane intersection, including zero-width shared edges.
function intersect(triangle,clip) {
  let points=triangle;
  for(let k=0;k<3&&points.length;k++){
    const a=clip[k],b=clip[(k+1)%3],out=[];
    for(let i=0;i<points.length;i++){
      const p=points[i],q=points[(i+1)%points.length],u=side(a,b,p),v=side(a,b,q);
      if(u>=0)out.push(p);
      if(u*v<0)out.push([p[0]+(q[0]-p[0])*u/(u-v),p[1]+(q[1]-p[1])*u/(u-v)]);
    }
    points=out;
  }
  return points;
}
for(const [emit,match,rgb,z,minimum] of checks){
  const offset=scene.groups.length;
  emit();
  const index=scene.groups.findIndex(([name],k)=>k>=offset && name.includes(match));
  assert(index>=0,match);
  const [name,start]=scene.groups[index],end=scene.groups[index+1]?.[1]??scene.v.length;
  for (const packed of [false,true]) {
    const top=[];
    let coverage=0,overlap=0,pairs=0;
    const f=Math.fround;
    const xy=({x,y})=>packed?[f(f(x)+east),f(f(y)+north)]:[x+east,y+north];
    for(let i=start;i<end;i+=3){
      const a=scene.v.at(i),q=[a.p,scene.v.at(i+1).p,scene.v.at(i+2).p];
      if(q.some(p=>p.z>.225 || Math.abs(p.z-q[0].z)>1e-6))continue;
      const p=q.map(xy),size=area(p);
      if(size<=5e-9)continue;
      const x=p.map(v=>v[0]),y=p.map(v=>v[1]);
      top.push({p,z:q[0].z,l:Math.min(...x),r:Math.max(...x),b:Math.min(...y),t:Math.max(...y)});
      if(a.rgb===rgb && Math.abs(q[0].z-z)<1e-6)coverage+=size;
    }
    if(match==='Peter Street at Richmond West'){
      const supports=deck.map(p=>p.map(xy)).filter(p=>area(p)>1e-8);
      let missing=0;
      for(const a of top){
        if(Math.abs(a.z-.012)>1e-6)continue;
        const onRoad=supports.reduce((sum,p)=>sum+Math.max(0,area(intersect(a.p,p))),0);
        missing+=Math.max(0,area(a.p)-onRoad);
      }
      assert(missing<.0001,`${name} outside asphalt ${missing} m²`);
      console.log('Peter / Richmond', {packed, missing});
    }
    top.sort((a,b)=>a.l-b.l);
    for(const [i,a] of top.entries()){
      for(let j=i+1;j<top.length&&top[j].l<a.r;j++){
        const b=top[j];
        if(a.t<=b.b || b.t<=a.b || Math.abs(a.z-b.z)>.0008)continue;
        const q=intersect(a.p,b.p),size=area(q);
        pairs++;
        if(size<=0)continue;
        assert(size<.0001,`${name} duplicate ${size} m² at ${q[0]} z=${a.z},${b.z}`);
        overlap+=size;
      }
    }
    assert(coverage>=minimum,`${name} lost surface ${coverage} m²`);
    assert(overlap<.002,`${name} accumulated overlap ${overlap} m²`);
    console.log(match, {packed, faces:top.length, pairs, coverage, overlap});
  }
}
