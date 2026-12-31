// Walkable seam controls. Use the same indices and collision code as the
// player. No bypass around the actual building/furniture bins is allowed.
import assert from 'node:assert/strict';
import { yongeBlocked, inYonge, yongeSurface } from '../src/simulation/campus/yonge.js';
import { seamProfiles, seamLevel } from '../src/simulation/campus/yonge-seams.js';
import { shaftOffset, bridge } from '../src/world/campus/streets/platform.js';
import { armFrame } from '../src/world/campus/streets/yonge/ownership.js';
import { intersections, rise, armContains, armTaper } from '../src/simulation/campus/yonge-profile.js';
import { returnGrade } from '../src/world/campus/streets/returns.js';
import { sussexHeight } from '../src/simulation/campus/sussex.js';
import { axisAt,curbAt } from '../src/simulation/campus/bloor-road.js';
import { crown } from '../src/simulation/campus/site-levels.js';
import {axisBlocked} from '../src/simulation/campus/axis.js';
import {avenueReturns, junctions, profile, axisHeight, crossY} from '../src/simulation/campus/axis-profile.js';
const near=(a,b,id,tolerance=.0002)=>assert(Math.abs(a-b)<=tolerance,id+' '+a+' / '+b);
let probes=0;
for (const [name,x,y] of [
  ['O’Keefe south',1629.57,-855],['O’Keefe north',1627,-695],
  ['Aylmer',1600.54,1225],['St Joseph',1464.213,146.943],
  ['Shaftesbury',1666,2002],['Harry Barberian',1503.32,-813.7]
]) {
  assert(inYonge(x,y) && !yongeBlocked(x,y),name+' is obstructed at '+[x,y]);
  near(yongeSurface(x,y),rise(y)+.201,name);
  probes++;
}
for (const [x,y] of [[1657,-1060],[1452.25,-401.56],[1464.1,146.89]]) {
  assert(inYonge(x,y)&&!yongeBlocked(x,y),'blocked end taper at '+[x,y]);
  near(yongeSurface(x,y),.201,'normal transfer '+[x,y]);
}
for (const j of intersections) for (const a of j.arms) {
  const {length,taper,plan}=armFrame(j,a);
  near(armTaper(j,a),taper,a.name);
  if (!taper) continue;
  for (let i=0;i<=24;i++) for(const side of [-.8,0,.8]){
    const {x,y}=plan(length+taper*i/24,side*a.r);
    assert(armContains(j,a,x,y),'broken end at '+[a.name,x,y]);
    probes++;
  }
}
assert(yongeBlocked(1535,587),'store at Bloor must remain solid');
for (const [id,name,rows] of seamProfiles) {
  const college=id==='college-bay';
  const j=intersections.find(j=>j.arms.some(a=>a.name===(college?'College St':'Dundas Sq')));
  const arm=j.arms.find(a=>a.s===(college?-1:1));
  const {length,taper,plan}=armFrame(j,arm),end=rows.at(college?-1:0);
  for (const s of [-1,1]) {
    const q=plan(length+taper,s*arm.r);
    const [x,y]=s>0 ? end.north : end.south;
    near(q.x,x,id+' X'); near(q.y,y,id+' Y');
  }
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1],b=rows[i];
    for (let n=0;n<=64;n++) for (const k of [.2,.5,.8]){
      const at=(r,t)=>r.south[t]*(1-k)+r.north[t]*k;
      const lerp=t=>at(a,t)+(at(b,t)-at(a,t))*n/64;
      const x=lerp(0),y=lerp(1),h=a.z+(b.z-a.z)*n/64;
      near(seamLevel(x,y)??yongeSurface(x,y),h,name+' '+[x,y],.001);
      probes++;
    }
  }
}
for(const y of [217.38,237]) {
  near(shaftOffset(-1,y),14.545,'west span');
  near(144.711+shaftOffset(1,y),162.50,'east span');
  near(bridge(162.50,y).z,6.789,'portal contact span');
}
for(const x of [119,125,132]) {
  near(sussexHeight(x,613.76),.164,'Sussex approach');
  near(sussexHeight(x,axisAt(x)-curbAt(x)),crown(curbAt(x)),'Bloor crown');
}
for (const [x,y,h] of [[544,-456,.116],[695,-456,.105],[1336,-456,.105],[1268,-424.401,.105],
                       [695,-408.74,.174],[1336,-409.6,.174],[1268,-404.74,.174]]) {
  near(returnGrade(x,y,-1),h,'College '+[x,y]);
}
let avenueLinks=0;
for (const arm of avenueReturns) {
  const j=junctions.find(q=>q[1]===arm.name);
  if(!j || arm.north || !j[2])continue;
  const origin=profile(j[0])[0];
  if (arm.id === 6406) {
    // Orthophoto and EOR 6406. The street ends before Avenue.
    // Test walking across the return, with a curb and planted closure.
    near(arm.end,909.0256,arm.name);
    const y=arm.points.at(-1)[1];
    for (const [d,z] of [[-.2,.112],[.11,.196],[.65,.192],[1.62,.169]]) {
      near(axisHeight(arm.end+d,y),z,arm.name+' end');
      assert(!axisBlocked(arm.end+d,y),arm.name+' blocked');
      ++probes;
    }
    continue;
  }
  near(arm.end,origin-j[2],arm.name);
  for (let i=-12;i<=30;++i) for(let k=-4;k<=4;++k) {
    const x=arm.end+i*.05, y=crossY(j,x-origin)+k*.2*j[4];
    assert(!axisBlocked(x,y),arm.name+' wall at '+[x,y]);
    near(axisHeight(x,y),.112,arm.name+' threshold');
    ++probes;
  }
  ++avenueLinks;
}
assert(avenueLinks>=7 && axisBlocked(930,1436),'protect the northern perimeter');
// Victoria must continue within the surveyed road. Adjacent Queen
// construction and the perimeter must stay shut.
for(const x of [1684,1687,1689.5,1599.2,1600.5,1601.7]) {
  let last;
  for(let i=0;i<=1000;++i) {
    const y=x<1650?1218+i/100:-1448-i*.059;
    assert(!yongeBlocked(x,y),'unmarked barrier at '+[x,y]);
    const h=yongeSurface(x,y);
    assert(Number.isFinite(h) && (last==null||Math.abs(h-last)<.03),'return curb '+[x,y,last,h]);
    last=h;
    ++probes;
  }
}
assert(yongeBlocked(1707.5,-1443) && yongeBlocked(1687,-1510));
import {bayApproachZ} from '../src/simulation/campus/college-bay.js';
for(const x of [1327.21,1329,1333,1336,1343]){
  near(bayApproachZ(x,-392.41-(x-1327)*.62/26),.174,'College through');
  near(bayApproachZ(x,-382.61),.134,'Bay north');
  let last=.174;
  for(let i=0;i<=960;++i) {
    const y=-392.41-(x-1327)*.62/26;
    const h=bayApproachZ(x,y+(-382.61-y)*i/960);
    assert(h<=last+.0001&&h>=.13399&&Math.abs(h-last)<.003,x+' bay '+h);
    last=h;
    ++probes;
  }
}
// The former x=1349 'approach' was actually the walk. Keep the
// previous station in the regression and verify the measured POLE.
near(bayApproachZ(1349,-382.61),.166,'800 Bay walk');
for(let j=0;j<96;j++){
  const x=1350.643+.35*Math.sin(j*Math.PI/48),y=-392.569+.35*Math.cos(j*Math.PI/48);
  near(bayApproachZ(x,y),.182,'signal 138290 needs a real landing');
}
console.log({interfaces:probes});

// The ground-level hoarding must not leak on either side of the
// excavation. The elevated gallery has its own grade-dependent test.
import {queenWorks} from '../src/simulation/campus/queen-works.js';
let wallSamples=0;
for(const {walls,drums} of queenWorks) {
  for(const [x,y]of drums)assert(yongeBlocked(x,y),'Queen work drum '+[x,y]);
  for(const {centre:[x,y],width,dir:[u,v]}of walls) {
    for(let d=-width/2;d<=width/2;d+=.031) {
      const a=x+d*u,b=y+d*v;
      assert(yongeBlocked(a,b),'Queen hoarding '+[a,b]);
      wallSamples++;
    }
  }
}
assert(wallSamples>12000 && !yongeBlocked(1586.05,-1443.39));
console.log('Queen hoarding contacts',wallSamples);
