import assert from 'node:assert/strict';
import fs from 'node:fs';
import {caps,atCellBoundary} from '../tools/roads/checks.js';
import {applySurvey,recuts,linework} from '../tools/roads/survey.js';
import {exception} from '../tools/roads/exceptions.js';
import {harbordGrade,harbordStart,harbordEnd,crossing} from '../src/simulation/campus/grade.js';
import {V} from '../src/engine/geometry/math.js';
import {trim} from '../src/world/spadina/road-ribbons.js';

const read=k=>JSON.parse(fs.readFileSync('assets/Campus/survey/'+k+'.json'));
const surfaces=read('surfaces');
const count=()=>surfaces[12].polygons.flatMap(q=>q.flatMap(r=>[...caps(r)])).length;
const original=count();
assert(original>0);
applySurvey(surfaces);
// Clipping the 2019 service road must not also remove its entire
// right-of-way down to the -179 mm substrate. Use the complete polygon
// (including holes) even if its vertices lie outside the probe window.
const {inside:inRing}=await import('../src/simulation/campus/axis.js');
let border=0;
for(const [l,b,u,t] of [[1150.841,77.203,1237.99,83.09],[1294.806,127.107,1299.91,152.30]]){
  const owner=surfaces.slice(1,14).flatMap((layer,i)=>layer.polygons
    .filter(([q])=>q.some(p=>p[0]>=l)&&q.some(p=>p[0]<=u)&&q.some(p=>p[1]>=b)&&q.some(p=>p[1]<=t))
    .map(([q,...holes])=>({road:i===11,q,holes})));
  for(let x=l;x<u;x+=.1373)for(let y=b;y<t;y+=.1293){
    const layers=owner.filter(({q,holes})=>inRing(x,y,q,0)&&!holes.some(h=>inRing(x,y,h,0)));
    assert(layers.length,'St Basil uncovered at '+[x,y]);
    assert(!layers.some(o=>o.road)||layers.length===1,'St Basil road overlaps at '+[x,y]);
    border++;
  }
}
console.log('St Basil coverage',border);
assert.equal(count(),0);
assert(recuts.caps.length>=original);
for(const name of ['lines','curbs']){
  const q=linework(name,read(name));
  for(const [x,y,u,v] of q)assert(Number.isFinite(x+y+u+v)&&Math.hypot(x-u,y-v)>0);
}
for(const n of [6,8,12,16,24,32]){
  const oval=Array.from({length:n+1},(_,j)=>[35+3*Math.cos(j*Math.PI/n),41+5*Math.sin(j*Math.PI/n)]);
  assert.equal([...caps(oval)].length,1);
  assert.equal([...caps(oval.reverse())].length,0);
}
assert.equal([...caps([[1,0],[1,1],[0,1],[0,0]])].length,0);
assert(atCellBoundary(-.013,7,.036,7));
assert(!atCellBoundary(-1,-1,-63.9,-63.93));
assert(exception('tree-on-road',150.9,-602));
assert(!exception('duplicate-face',150.9,-602));
assert(!exception('tree-on-road',160,-602));
assert(Math.abs(harbordGrade(harbordStart,.002)-.002)<1e-7);
assert(Math.abs(harbordGrade(harbordEnd,.002)-.179)<1e-7);
for(let y=harbordStart;y<harbordEnd;y+=.25)
  assert(Math.abs(crossing(137,y)-harbordGrade(y,.002))<1e-7);
// Crossings, T, Y, acute and chained joins. Compare the clipped geometry
// with independent point-in-polygon membership, including its grade.
function inside(p,poly){
  return poly.every(([x,y],i)=>{
    const [u,v]=poly[(i+1)%poly.length];
    return (u-x)*(p[1]-y)-(v-y)*(p[0]-x)>=-1e-9;
  });
}
const bar=(angle,start=-16,end=16)=>[[start,-1.9],[end,-1.9],[end,1.9],[start,1.9]].map(([x,y])=>
  [x*Math.cos(angle)-y*Math.sin(angle),x*Math.sin(angle)+y*Math.cos(angle)]);
let samples=0;
for(const cuts of [[bar(Math.PI/2)],[bar(Math.PI/2,0)],[bar(.87,0),bar(-.87,0)],
  [bar(.31)],[bar(-.57),bar(1.53),bar(.58,0)]]){
  const faces=[];
  trim([[-8,-4],[8,-4],[8,4],[-8,4]].map(([x,y])=>new V(x,y,.01*x+.02*y+.13)),
    cuts.map(poly=>({l:-20,r:20,b:-20,t:20,poly})),q=>{
      for(const {x,y,z} of q)assert(Math.abs(z-.01*x-.02*y-.13)<1e-6);
      faces.push(q.slice(0,3).map(v=>[v.x,v.y]));
    });
  for(let x=-7.963117;x<8;x+=.137)for(let y=-3.930243;y<4;y+=.131){
    const point=[x,y];
    assert.equal(faces.filter(t=>inside(point,t)).length,cuts.some(t=>inside(point,t))?0:1,JSON.stringify({point,cuts}));
    samples++;
  }
}
console.log('Road topology',samples,'probes, original regular caps',original,'remaining',count());

import {fans} from '../tools/roads/registration.js';
import {interiorMask} from '../tools/roads/checks.js';
import {verge,raisedCrossing,south,north} from '../src/simulation/campus/ursula.js';
import {sussexHeight} from '../src/simulation/campus/sussex.js';
{
  const set=fans(),hits=[];
  const p=i=>[3*Math.cos(Math.PI*i/12),4*Math.sin(Math.PI*i/12)];
  for(let i=23;i>=0;i--)set.edge('road-test',0,0,...p(i),...p(i+1));
  set.audit((...args)=>hits.push(args));
  assert.equal(hits.length,1);
  assert.equal(hits[0][0],'radial-mesh');
  const outer=[[-2,-2],[6,-2],[6,6],[-2,6]],island=[[1,1],[1,3],[3,3],[3,1]];
  const city=interiorMask([[outer,island]],0,0,10,10);
  assert.equal(city.reduce((a,b)=>a+b),84);
  assert.equal(city[44],0);
  assert.equal(city[64],1);
}
for(let y=south;y<north;y+=.16){
  const x=verge(y);
  assert.equal(raisedCrossing(x-.01,y),undefined);
  assert.equal(raisedCrossing(x,y),.002);
  assert.equal(raisedCrossing(221,y),.137);
  assert(Math.abs(raisedCrossing(226.30,y)-.021)<1e-8);
  for(let s=x;s<226.24;s+=.05)
    assert(Math.abs(raisedCrossing(s,y)-raisedCrossing(s+.05,y))<.003);
}
for(const y of [296.21,487.21]){
  assert(sussexHeight(162.77,y)<.164);
  assert(sussexHeight(162.77,y)>.129);
}

// The first surface spans a ramp across the cell boundary. The following
// controls change only the exposed top, the upper material or the support.
import {travellingHeight} from '../tools/roads/checks.js';
for(const [kind,z,expected] of [[3,.149,.002],[6,.148,.003],[3,.015,.136],
    [1,.149,.151],[2,.151,.151],[4,.151,.151],[3,.48,.151]]){
  const a=travellingHeight(1000,1000+4000*z,kind);
  const b=travellingHeight(1604,1604,1);
  assert(Math.abs((b-a)/4000-expected)<1e-7,'apron grade sample '+kind);
}
assert.equal(travellingHeight(0,1604,3),0);
