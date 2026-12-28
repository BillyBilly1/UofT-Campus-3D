// node tests/bloor-frontage.mjs after a full Campus build.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from './access-audit.mjs';
import {streetViews,closerViews} from './bloor-fronts.mjs';
import {north,south} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {storeys} from '../src/world/campus/buildings/bloor-annex/storeys.js';
import {rooftop} from '../src/world/campus/buildings/bloor-annex/roof-points.js';
import {frontage,crossFront} from '../src/world/campus/buildings/bloor/cross-front.js';
import {beyond} from '../src/world/campus/buildings/bloor/deeper.js';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';
import {scene} from '../src/engine/geometry/context.js';

// Clip city outlines against the actual shop envelope. Checking only the
// centroid failed to spot a single long city wall spanning ten shops.
function intersection(p,x,y,r,t){
  for(const [d,limit,sign]of [[0,x,1],[0,r,-1],[1,y,1],[1,t,-1]]){
    const q=[];
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length],u=(a[d]-limit)*sign,v=(b[d]-limit)*sign;
      if(u>=0)q.push(a);
      if((u>0&&v<0)||(v>0&&u<0))q.push(a.map((k,j)=>k+(b[j]-k)*u/(u-v)));
    }
    p=q;
  }
  return Math.abs(p.reduce((s,[x,y],i)=>{
    const [r,t]=p[(i+1)%p.length];return s+x*t-r*y;
  },0))*.5;
}
assert.equal(intersection([[0,0],[1,0],[1,1],[0,1]],.5,0,2,1),.5);
const lots=[...north,...south],ids=new Set(lots.map(l=>l[0]));
assert.equal(ids.size,102);
assert.equal(Object.keys(storeys).length,ids.size);
assert.equal(lots.reduce((n,r)=>n+r[10].length,0),118);
const ribbon=north.filter(([id])=>[558,560,562,564].includes(id)).sort((a,b)=>a[1]-b[1]);
assert.equal(ribbon.length,4);
for(const [i,lot]of ribbon.entries()){
  if(i)assert.equal(ribbon[i-1][2],lot[1]);
  assert.equal(lot[3],ribbon[0][3]);assert.equal(lot[5],ribbon[0][5]);
}
for(const [id,l,r,y,d,h,f,,,,shops]of lots){
  assert.ok(Math.abs(shops.reduce((n,s)=>n+s.share,0)-1)<.00001,'lease share '+id);
  assert.ok(storeys[id]&&rooftop[id]&&h>f*2.24,'bad storey record '+id);
  for(const [i,,p]of beyond){
    const area=intersection(p,l,y>630?y:y-d,r,y>630?y+d:y);
    assert.ok(area<.2,'City '+i+' covers '+id+' by '+area+' sq m');
  }
}
const groups=JSON.parse(readFileSync('docs/world.json','utf8')).filter(g=>g.zone==='Campus');
const sides=groups.filter(g=>g.name.startsWith('Bloor / side street return '));
const used=new Set(sides.map(g=>+g.name.split(' ').at(-1)));
assert.equal(sides.length,used.size);
assert.ok(!used.has(138372)&&!used.has(360133)&&!used.has(360134)&&used.has(357499));
const rings=new Set();
for(const [id,h,p] of [...backs,...beyond]){
  if(!used.has(id))continue;
  const key=JSON.stringify(p.map(a=>a.join(',')).sort());
  assert.ok(!rings.has(key),'Repeated city footprint '+id);rings.add(key);
  const {primary}=frontage(p);
  assert.ok(primary.len>0&&Number.isFinite(primary.side));
  if(id===357499){
    scene.currentCity={lights:[]};
    crossFront(id,h,p);
    const low=Array.from(scene.v).filter(({p})=>p.z<2.8);
    assert.ok(low.length>300,'Howland ground floor');
    for(const {p,n}of Array.from(scene.v))assert.ok(Number.isFinite(p.x+p.y+p.z+n.x+n.y+n.z));
  }
}
assert.equal(used.size,rings.size);
for(const shots of [streetViews(),closerViews()]){
  assert.equal(new Set(shots.map(s=>s[0])).size,shots.length);
  for(const [, ...p]of shots)assert.ok(p.every(Number.isFinite));
}
import {surface} from '../src/simulation/campus/grade.js';
import {redeemer} from '../src/simulation/campus/bloor.js';
const {pass}=load('Campus');
for(let i=0;i<redeemer.treads.length;i++){
  const y=redeemer.y+redeemer.treads[i]+.17;
  for(const x of [957.6,961.08,964.56]){
    assert.ok(pass(x,y),'Redeemer step '+[x,i]);
    assert.ok(Math.abs(surface(x,y)-(.348+i*.16))<.003,'Redeemer grade '+[x,i]);
  }
}
// 296 Brunswick. Check the sidewalk to the canopy, and the south
// passage under the hotel through to the open court at 10 cm steps.
for(let i=0;i<=100;i++){
  const y=580.6+i*.103,x=-188.4-.043*i;
  assert.ok(pass(-222.17,y),'296 court at '+y);
  assert.ok(pass(x,585.265),'296 entrance at '+x);
}
for(const x of [-409.548,-417.204,-423.383,-439.436,-432.298]){
  assert.ok(pass(x,620.67),'approach at '+x);
  assert.ok(!pass(x,618.55),'closed door at '+x);
}
// Each return and closed door must be reachable from the street, on
// the correct side of the wall. These positions belong to the new leaves.
for(const [name,x,y,side]of [
  ['461',-109.493,619.6,-1],['461A',-105.602,619.6,-1],['475',-144.821,618.77,-1],
  ['475 east',-143.628,618.77,-1],['422',-239.087,640.11,1],['522',-459.135,639.92,1]
]){
  for(const offset of [-.115,0,.115]){
    for(const d of [1.63,1.29,.96,.71])
      assert.ok(pass(x+offset,y-side*d),name+' approach '+[offset,d]);
    assert.ok(!pass(x+offset,y+side*1.06),name+' closed leaf '+offset);
  }
}
console.log('90 door and street approach samples at 461, 461A, 475, 422 and 522.');
for(const [id,x,y,dx,dy]of [
  ['501',-241.285,619.8,0,-1],['501 west',-246.949,619.8,0,-1],
  ['503',-251.347,619.83,0,-1],['507',-262.423,619.83,0,-1],
  ['Wildhearts',-271.124,596.751,1,0]
]){
  for(let i=0;i<10;i++){
    const d=.687+i*.101;
    assert.ok(pass(x-d*dx,y-d*dy),id+' pavement '+d);
  }
  assert.ok(!pass(x+dx*1.425,y+dy*1.425),id+' closed entrance');
}
console.log('55 door and pavement samples at 501, 503, 507 and Wildhearts.');
for(const [id,x,y,dx,dy]of [
  ['425 Bloor',12.052,619.94,0,-1],['425 Robert',9.026,584.805,1,0],
  ['469 restaurant',-123.724,618.8,0,-1],['469 stair',-127.955,618.8,0,-1]
]){
  for(let i=0;i<10;i++){
    const d=.687+i*.101;
    assert.ok(pass(x-d*dx,y-d*dy),id+' pavement '+d);
  }
  assert.ok(!pass(x+dx*1.425,y+dy*1.425),id+' closed entrance');
}
for(const [x,y] of [[5.926,598.54],[5.672,590.916],[6.572,594.299]])
  assert.ok(!pass(x,y),'425 deck obstacle '+[x,y]);
for(let i=0;i<=56;i++){
  const y=584.805+i*.59;
  assert.ok(pass(8.27,y),'425 window walk '+y);
}
for(let j=-1;j<=1;j++){
  const x=-353.045+j*.124;
  for(let i=0;i<=32;i++){
    const y=639.421+i*.112;
    assert.ok(pass(x,y),'482 passage '+[x,y]);
    if(y>640.73)assert.ok(Math.abs(surface(x,y)-.364)<.003,'482 step '+y);
  }
  assert.ok(!pass(x,643.314),'482 closed inner entrance');
}
console.log('206 route and doorway samples at 425, 469 and 482.');
for(const [id,x,y]of [
  ['410',-224.694,640.11],['412 bike',-230.473,640.14],['412 office',-231.646,640.14],
  ['416',-233.293,640.1],['422',-239.087,640.11],['424',-246.055,640.16],
  ['424 stair',-247.231,640.16],['430',-249.759,640.16],['428',-248.547,640.16]
]){
  for(let i=0;i<12;i++)assert.ok(pass(x,y-.507-i*.103),id+' outward approach '+i);
  assert.ok(!pass(x,y+1.7),id+' closed shop');
}
console.log('117 approach samples at nine entrances from 410 to 430.');
for(const x of [-265.139,-264.93,-264.713]){
  for(let j=0;j<7;j++){
    const y=621.253-(j+.5)*.226;
    assert.ok(pass(x,y),'509 iron tread '+[x,j]);
    assert.ok(Math.abs(surface(x,y)-(.341+j*.163))<.002,'509 restaurant grade '+j);
    for(const side of [-1,1])assert.ok(!pass(-264.93+side*.541,y),'509 rail '+side);
  }
  assert.ok(pass(x,619.614)&&!pass(x,619.351),'509 restaurant landing and closed door');
}
console.log('509 restaurant entrance, both rails and all seven tread elevations passed.');
for(const x of [-442.1,-443.04,-444.36])for(let j=0;j<=40;j++)
  assert.ok(pass(x,610+j*.25),'Loretto at '+x+','+(610+j*.25));
for(const [x,y,ok,building] of [
  [-222.17,592.25,false,'296 planter'],[-193.91,584.12,false,'296 closed hotel wall'],
  [961.08,645.17,true,'Redeemer landing'],[961.08,646.01,false,'Redeemer door'],
  [-524.15,638.74,true,'562 window approach'],[-524.15,640.69,false,'562 counter'],
  [-518.31,639.34,true,'560 double door approach'],[-518.31,641.94,false,'560 stock'],
  [-88.65,607.51,true,'Major narrowest garden bypass'],
  [-121.82,637.386,true,'386 patio bypass'],
  [-169.96,619.37,true,'481 cut corner'],[-169.06,618.24,false,'481 interior'],
  [111.07,640.29,true,'334 chamfer'],[109.95,641.38,false,'334 door'],
  [-588,596,false,'Mirvish wall'],[-589.33,596,true,'Markham sidewalk'],
  [-550.3,640.6,false,'570 stair door'],[-550.3,638.48,true,'570 frontage'],
  [-508,641.3,false,'558 window'],[-381,617.65,false,'537 inside'],
  [-382.36,641.21,true,'494 diagonal'],[-381.2,642,false,'494 wall'],
  [-383.7,614,false,'537 patio'],[-386.1,614,true,'Lippincott sidewalk'],
  [-591,717,true,'Markham west return'],[-336.54,585,true,'Croft through parked row'],[-598,689,true,'Markham junction']
])assert.equal(pass(x,y),ok,building);
console.log(lots.length,'fronts,',used.size,'distinct side rings,',streetViews().length,'pairs and',closerViews().length,'close cameras. Corners and ground floors passed.');

// Use the same full-area floor samples as the player after regenerating Campus.
import {woojooSteps as woo} from '../src/simulation/campus/bloor.js';
for(let j=0;j<woo.n;j++){
  const y=woo.lip-(j+.5)*woo.run;
  for(const x of [woo.x-.24,woo.x,woo.x+.24]){
    assert.ok(Math.abs(surface(x,y)-(woo.base+(j+1)*woo.rise))<.004,'417 stair grade '+[x,y]);
    assert.ok(pass(x,y),'417 stair access '+[x,y]);
  }
}
for(let j=0;j<=60;j++)assert.ok(pass(woo.x,619.37-j*.048),'417 path '+j);
assert.ok(!pass(woo.x,615.56),'417 closed door');
assert.ok(!pass(47.21,618.64),'417 patio railing');
for(let j=0;j<=645;j++)assert.ok(pass(-187.52-j*.1,579.18),'296 passage west '+j);
for(let j=0;j<=117;j++)assert.ok(pass(-222.17,579.18+j*.1),'296 passage north '+j);
console.log('417 stair, railing and closed door. 764 passage samples in the south lane and hotel court.');
