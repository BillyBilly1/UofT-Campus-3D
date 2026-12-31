import {collegeLaneGrade,collegeBays,glasgowApron} from '../src/simulation/spadina-college-lane.js';
import {westApproaches} from '../src/world/spadina/west-approaches.js';
import assert from 'node:assert/strict';
import {courtCells,cecilExtension} from '../src/world/spadina/corridor-lots.js';
import {linkRoads,linkFloor} from '../src/simulation/spadina-corridor.js';
import {sectionAt} from '../src/simulation/spadina.js';

const roads=[...linkRoads,...westApproaches];
assert.equal(westApproaches.length,3);
const cells=new Map();
let area=0,total=0,edges=0;
for(let y=-958;y< -394;y+=47){
  for(let x=-70;x<352;x+=45){
    const rings=courtCells(x,y,x+45,y+47);
    cells.set(x+1024*y,rings);
    for(const r of rings){
      const s=r.reduce((v,[x,y],i)=>v+x*r[(i+1)%r.length][1]-y*r[(i+1)%r.length][0],0)*.5;
      assert(s>=-1e-6,'inverted pad');area+=s;total++;
    }
  }
}
function pad(x,y){
  const u=Math.floor((x+25)/45)*45-25,v=Math.floor((y+958)/47)*47-958;
  return cells.get(u+1024*v)?.some(r=>r.every(([a,b],i)=>{
    const [p,q]=r[(i+1)%r.length];
    return (p-a)*(y-b)-(q-b)*(x-a)>-1e-7;
  }));
}
for(const r of roads){
  for(let t=r.start+.045;t<r.end;t+=.093){
    if(r.north&&(t<=-883||t>=-439))continue;
    const [c,w,s]=sectionAt(r,t);
    for(const k of [-1,1]){
      for(const d of [.01,w-.031,w+s-.045]){
        const u=c+d*k,[x,y]=r.north?[u,t]:[t,u];
        assert(!pad(x,y),'surface over road '+[r.name,x,y]);edges++;
      }
    }
  }
}
for(const road of westApproaches){
  const link=linkRoads.find(r=>r.name===road.name&&r.start===road.end);
  assert.deepEqual(road.points.at(-1),link.points[0]);
  for(let t=-49.98;t<road.end;t+=.051){
    const [y,r,w]=sectionAt(road,t);
    assert(!pad(t,y),road.name+' court seals roadway '+[t,y]);
    for(const s of [-1,1])assert(pad(t,y+s*(r+w+.05)),road.name+' unsupported terrace '+[t,y]);
  }
}
for(const bay of collegeBays)for(let i=1;i<40;++i)for(let j=1;j<20;++j){
  const lerp=(a,b,k)=>a.map((p,l)=>p+(b[l]-p)*k), [a,b,c,d]=bay.ring;
  const [x,y]=lerp(lerp(a,b,j/20),lerp(d,c,j/20),i/40);
  const z=collegeLaneGrade(x,y);
  const low=bay.apron?.00199:.12899;
  assert(z>=low&&z<=.13701&&linkFloor(x,y)===z && !pad(x,y),'College service lane '+[x,y]);
}
const joined=cecilExtension ? await import('../src/simulation/campus/downtown/surfaces.js') : null;
let count=0;
for(let x=-49.84;x<326;x+=.487)for(let y=-882.96;y< -439;y+=.391){
  if(linkFloor(x,y)<.12||collegeLaneGrade(x,y)!==undefined)continue;
  if(roads.some(r=>{
    const t=r.north?y:x;
    if(t<r.start||t>r.end)return false;
    const [c,w,s]=sectionAt(r,t);
    return Math.abs((r.north?x:y)-c)<=w+s;
  }))continue;
  if(joined && x>=316.5 && y>=-552.3 && y<=-548.508 && joined.fabric(x,y)==='lane'){
    assert(!pad(x,y) && Math.abs(joined.finishZ('lane',x,y)-.116)<.001);
    count++;continue;
  }
  assert(pad(x,y),'unsupported court '+x+' '+y);count++;
}
for(const [x,y] of [[60.9,-519.85],[58.38,-519.84],[90.2,-639.11]])assert(pad(x,y));
console.log({tiles:total,area,roadSamples:edges,courtSamples:count});

// Follow each Oxford opening perpendicular to its own surveyed wall and
// along a straight garden path. The two door axes cross near the curb.
import {annexWall} from '../src/simulation/campus/annex.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {gardenWells} from '../src/simulation/spadina-corridor.js';
import {gardenRails} from '../src/world/campus/spadina-link/gardens.js';
import {scene} from '../src/engine/geometry/context.js';
import {V} from '../src/engine/geometry/math.js';
import {Front} from '../src/world/campus/buildings/context-skin.js';
import {verticalProfile} from '../src/world/campus/buildings/profiles.js';
import {courtGround} from '../src/world/spadina/corridor-lots.js';

const oxford=linkEntries.filter(e=>[140196,140124,140460].includes(e.id));
assert.equal(oxford.length,9);
let foot=0;
for(const {id,x,y,yaw,no} of oxford){
  const end=id===140124?-533.04:-522.066;
  for(const a of [yaw*Math.PI/180,id===140124?-Math.PI/2:Math.PI/2]){
    const steps=Math.ceil(Math.abs((end-y)/Math.sin(a))/.025);
    for(let i=0;i<=steps;i++)for(const s of [-.289,0,.289]){
      const t=(end-y)*i/steps,p=x+t/Math.tan(a)+s,q=y+t;
      assert(!annexWall(p,q),'Oxford '+no+' gate '+p+' '+q);
      for(const [u,v] of gardenWells)assert(Math.hypot(p-u,q-v)>.239,'tree in entrance '+no);
      foot++;
    }
  }
}
for(const [a,b,y] of gardenRails)assert(annexWall((a+b)*.5,y));
assert.deepEqual(linkEntries.filter(e=>e.id===141162&&e.no).map(e=>e.no),['144','146','148','150','152']);
const ming=linkEntries.find(e=>e.id===140654&&e.no==='352');
assert(ming&&Math.abs(ming.y+779.13)<.08);

scene.currentCity={lights:[]};
verticalProfile(new Front(new V(95.49,-319.02,0),new V(126.59,-319,0)),139579,0,4.65,1);
const start=scene.v.length;
assert(start>500);
for(let i=0;i<start;i++){
  const {x,y,z}=scene.v[i].p;
  assert(!(x>126&&y< -319.475&&z<2.4),'486 Spadina plinth overrun');
}
courtGround(20,-535,65,-488);
let support=0;
for(let i=start;i<scene.v.length;i++){
  const {x,y,z}=scene.v[i].p;
  assert(Number.isFinite(x+y+z));
  assert(z<=.138);
  if(Math.abs(z-.137)<.001)support++;
}
assert(support>8);
console.log({foot,rails:gardenRails.length,profile:start,support});

const glasgow=linkRoads.find(r=>r.name==='Glasgow St');
const [t,c,r]=glasgow.points.at(-1);
const [a,b,z]=glasgowApron.at(-1);
assert(Math.abs(a[0]-(c-r))<1e-6&&Math.abs(b[0]-(c+r))<1e-6&&a[1]===t&&b[1]===t);
for(let x=c-r+.05;x<c+r;x+=.071) {
  assert(Math.abs(linkFloor(x,t-.002)-z)<.001);
  assert(Math.abs(linkFloor(x,t+.002)-z)<.001);
}

// EOR 43552. Measured lane edges, including the widened east mouth.
// Probe both grades along the exact shared x=316.500 return.
const cecil=linkRoads.find(r=>r.name==='Ln N Cecil E Huron');
assert.equal(cecil.end,316.5);
for(const [x,lo,hi] of [[307.795,-551.4095,-547.4091],[308.838,-551.339,-547.809],
  [309.951,-551.264,-548.119],[311.085,-551.187,-548.336],[312.447,-551.095,-548.471],
  [316.5,-552.300,-548.508]]) {
  const [c,w]=sectionAt(cecil,x);
  assert(Math.abs(c-w-lo)<.003 && Math.abs(c+w-hi)<.003,'43552 width drift '+x);
  for(let y=lo+.02;y<hi-.01;y+=.041) {
    assert(!pad(x-.001,y),'43552 court covers lane '+[x,y]);
    if(x>309.9)assert(Math.abs(linkFloor(x,y)-(.004+.112*(x-309)/7.5))<.001);
    if(x===316.5){
      assert.equal(!!pad(x+.01,y),!cecilExtension);
      if(joined)assert.equal(joined.fabric(x+.01,y),'lane');
    }
  }
}
for(let x=309.99;x<316.501;x+=.023){
  const [c,w]=sectionAt(cecil,x);
  for(const side of [-1,1]){
    assert(!pad(x,c+side*(w-.002)));
    assert(pad(x,c+side*(w+.002)));
    assert(Math.abs(linkFloor(x,c+side*(w+.002))-.137)<.001);
  }
}
