// Project the actual pre-pack geometry at seven positions across each
// carriageway. Independent of collision boxes and analytical walk grade.
import assert from 'node:assert/strict';
import { prepare } from '../tools/source.js';
import { scene } from '../src/engine/geometry/context.js';
import { beginDistrict } from '../src/world/chinatown/core/district.js';
import { northRoads, southRoads, sectionAt, asphalt, joinHeight, northGrade, pavementHeight } from '../src/simulation/spadina.js';
import { linkRoads, linkFloor } from '../src/simulation/spadina-corridor.js';
import { east, north } from '../src/simulation/spadina-origin.js';
import { paving } from '../src/world/spadina/paving.js';
import { crossing } from '../src/world/spadina/furniture.js';
import { southStreet } from '../src/world/chinatown/streets/china-street.js';
import { northServiceLane } from '../src/world/chinatown/spadina-south/dundas-west.js';
import { westCourtyards } from '../src/world/chinatown/spadina-south/vanauley-walk.js';
import { princeArthurStreet } from '../src/world/campus/buildings/bloor-central/north.js';
import { peterWalk } from '../src/world/chinatown/spadina-south/peter-walk.js';
import { southRails } from '../src/world/spadina/rail.js';

prepare('Chinatown');
beginDistrict();
const tones = new Set([0x565658,0x535456,0x555356,0x525253]);
const failures = [];
let count = 0, paint = 0, obstructions = 0, madison = 0, peter = 0;
for (const [label, roads] of [['Annex', northRoads], ['Kensington', linkRoads], ['South', southRoads]]) {
  const campus = roads === northRoads;
  const first = scene.v.length, firstObstacle = scene.obstacles.length;
  paving(roads,campus,true);
  const stop = scene.v.length;
  for (const j of roads[0].cuts) if (j.w) crossing(roads[0],j,campus);
  if (campus) crossing(roads[0],{t:772.47,r:1.12,name:'SPADINA RD'},true);
  const end = scene.v.length;
  const cells = new Map(), localPaint = [];
  const issue = (name, type, x, y) => {
    if (failures.length < 20) failures.push({label,name,type,
      x:x+(roads===southRoads ? east : 0), y:y+(roads===southRoads ? north : 0)});
    count++;
  };
  const key = (x,y) => x*10000+y;
  function hit(x,y) {
    let height = -Infinity, lanes = 0;
    for (const t of cells.get(key(Math.floor(x/4),Math.floor(y/4))) ?? []) {
      const dx=x-t.x,dy=y-t.y;
      const u=(dx*t.m-dy*t.l)/t.det, v=(dy*t.u-dx*t.v)/t.det;
      if (u < -1e-8 || v < -1e-8 || u+v > 1+1e-8) continue;
      height = Math.max(height,t.z+u*t.dz+v*t.ez);
      if (t.road && u>1e-8 && v>1e-8 && u+v<1-1e-8) lanes++;
    }
    return {height,lanes};
  }
  for (let i=first;i<end;i+=3) {
    const A=scene.v.at(i), a=A.p, b=scene.v.at(i+1).p, c=scene.v.at(i+2).p;
    const n=b.sub(a).cross(c.sub(a)), det=n.z;
    if (i >= stop) {
      if (A.rgb !== 0xe4e0d9 || Math.max(a.z,b.z,c.z)>.08) continue;
      const x=(a.x+b.x+c.x)/3, y=(a.y+b.y+c.y)/3;
      const {height}=hit(x,y);
      const dz=(a.z+b.z+c.z)/3-height;
      if (!(height>=0 && dz>0 && dz<=.012)) issue(roads[0].name,'paint off road',x,y);
      paint++;
      continue;
    }
    if (A.rgb===0xe4e0d9 || A.rgb===0x40836d) {
      localPaint.push({x:(a.x+b.x+c.x)/3,y:(a.y+b.y+c.y)/3,z:(a.z+b.z+c.z)/3});
      if (det<=0) issue(label,'reversed marking',a.x,a.y);
      continue;
    }
    if (!(n.len()>1e-9) || det < -.5*n.len()) issue(label,'invalid triangle',a.x,a.y);
    if (Math.abs(det)<1e-10) continue;
    const tri={x:a.x,y:a.y,z:a.z,u:b.x-a.x,v:b.y-a.y,l:c.x-a.x,m:c.y-a.y,dz:b.z-a.z,ez:c.z-a.z,det,road:tones.has(A.rgb)};
    const min=(a,b,c)=>Math.floor(Math.min(a,b,c)/4),max=(a,b,c)=>Math.floor(Math.max(a,b,c)/4);
    for(let x=min(a.x,b.x,c.x);x<=max(a.x,b.x,c.x);x++)
      for(let y=min(a.y,b.y,c.y);y<=max(a.y,b.y,c.y);y++){
        const k = key(x,y);
        if (!cells.has(k)) cells.set(k,[]);
        cells.get(k).push(tri);
      }
  }
  for (const box of scene.obstacles.slice(firstObstacle)){
    const x=(box.left+box.right)/2,y=(box.bottom+box.top)/2;
    if (asphalt(roads,x,y)) issue(roads[0].name,'mast in carriageway',x,y);
    obstructions++;
  }
  for (const {x,y,z} of localPaint) {
    const {height,lanes}=hit(x,y);
    if (!(lanes===1 && z>height && z-height<=.012)) issue(label,'approach paint off road',x,y);
    paint++;
  }
  if (roads===southRoads) {
    assert(localPaint.some(p=>p.x< -85 && p.y> -483),'Cameron north crossing');
    assert(localPaint.some(p=>p.x>18 && p.y< -590),'Richmond westbound lane');
  }
  if (campus) {
    // A previous backdrop continued Madison as a raised road all the way
    // to 827.884, followed by a 246 mm strip of turf across the lane.
    const offset=scene.v.length;
    princeArthurStreet();
    const covers=[];
    for (let i=offset;i<scene.v.length;i+=3) {
      const a=scene.v.at(i).p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
      if (Math.min(a.x,b.x,c.x)>225 || Math.max(a.x,b.x,c.x)<215 ||
          Math.max(a.y,b.y,c.y)<750.66 || Math.min(a.y,b.y,c.y)>828.2) continue;
      if (b.sub(a).cross(c.sub(a)).z>1e-9) covers.push([a,b,c]);
    }
    const street=northRoads.find(q=>q.name==='Madison Ave');
    for(let t=750.679;t<829;t+=.079){
      const [c,r]=sectionAt(street,t);
      for(const f of [-.96,-.52,-.08,.55,.96]){
        const x=c+f*r;
        const side=(a,b)=>(b.x-a.x)*(t-a.y)-(b.y-a.y)*(x-a.x);
        if (covers.some(([a,b,c])=>side(a,b)>=0 && side(b,c)>=0 && side(c,a)>=0))
          issue(street.name,'Prince Arthur backdrop over Madison',x,t);
        const {height}=hit(x,t);
        if (!(Math.abs(height-northGrade(x,t))<.02)) issue(street.name,'Madison grade discontinuity',x,t);
        madison++;
      }
    }
  }
  if (roads===southRoads) {
    // Peter at Queen: the 2025 Toronto orthophoto shows a green waiting
    // box, not a duplicate asphalt slab. Require its exact material,
    // profile and separation from the carriageway.
    const offset=scene.v.length;
    peterWalk();
    for (let i=offset;i<scene.v.length;i+=3) {
      if (scene.v.at(i).rgb!==0x437f54) continue;
      const a=scene.v.at(i).p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
      const area=b.sub(a).cross(c.sub(a)).z/2;
      assert(area>0);
      peter+=area;
      for (const p of [a,b,c]) {
        const {height}=hit(p.x,p.y);
        if (!(p.x>222.8 && p.x<228.7 && p.y> -507.3 && p.y< -500.8 &&
          Math.abs(p.z-height-.007)<.001)) issue('Peter St','bike box off road',p.x,p.y);
      }
    }
    assert(peter>27 && peter<28,'Peter bike box area '+peter);
  }
  let probes=0;
  for (const road of roads) for (let t=road.start+.0717;t<road.end;t+=.2121){
    const [c,w,walk]=sectionAt(road,t);
    for(const f of [-.974,-.802,-.408,-.013,.277,.702,.976]){
      const x=road.north ? c+w*f : t, y=road.north ? t : c+w*f;
      const {height,lanes}=hit(x,y);
      if (!Number.isFinite(height) || !lanes) issue(road.name,'hole',x,y);
      if (lanes>1) issue(road.name,'duplicate asphalt',x,y);
      const rise=.183*joinHeight(road,t);
      if (height>.058+rise || Math.abs(height-pavementHeight(roads,x,y)-rise)>.04)
        issue(road.name,'raised pavement',x,y);
      probes++;
    }
    if (!walk && road.cuts.every(j=>Math.abs(t-j.t)>j.r+2.4))
      for(const s of [-1,1]) if(hit(t,c+s*(w+.814)).lanes) issue(road.name,'alley widened',t,c+s*(w+.814));
  }
  console.log(label, roads.length, 'roads', probes, 'probes');
}
assert.equal(count,0,JSON.stringify({count,failures},null,2));
assert(paint>1100 && obstructions>40);

// Old sidewalk sheets used to run across three approaches in the
// assembled city. Test these emitters even when the streets render alone.
const start=scene.v.length;
southStreet();
northServiceLane();
westCourtyards();
const approaches = [];
for (let y=4.02;y<25.02;y+=.23) {
  const [c,r]=sectionAt(linkRoads[2],y+north);
  for (const f of [-.91,0,.91]) {
    const x=c+r*f;
    assert(linkFloor(x,y+north)<.02, 'Kensington grade '+[x,y+north]);
    approaches.push([x-east,y]);
  }
}
for (let x=140;x<147;x+=.23) {
  const [c,r]=sectionAt(southRoads.find(r=>r.name==='Grange Ave'),x);
  for (const f of [-.91,0,.91]) approaches.push([x,c+r*f]);
}
// Public footway and the SQ2 courtyard meet on the south side of Paul Lane.
const paul=southRoads.find(r=>r.name==='Paul Lane Gdns');
for (let x=-214.5;x< -210.8;x+=.23) {
  const [c,r]=sectionAt(paul,x);
  for(const d of [.13,.56,.97]) approaches.push([x,c-r+d]);
}
for(let i=start;i<scene.v.length;i+=3){
  const a=scene.v.at(i).p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
  if(Math.max(a.z,b.z,c.z)<.05 || Math.min(a.z,b.z,c.z)>.19) continue;
  const n=b.sub(a).cross(c.sub(a));
  if(n.z<1e-9) continue;
  for(const [x,y] of approaches) {
    if(x<Math.min(a.x,b.x,c.x)||x>Math.max(a.x,b.x,c.x)||y<Math.min(a.y,b.y,c.y)||y>Math.max(a.y,b.y,c.y)) continue;
    const side=(p,q)=>(q.x-p.x)*(y-p.y)-(q.y-p.y)*(x-p.x);
    assert(side(a,b)<0||side(b,c)<0||side(c,a)<0,'old paving over approach '+[x+east,y+north]);
  }
}
// Check the catenary pole bases from the actual Queen Street emitter,
// including the pole that previously obstructed the Cameron Street turn.
const firstPost=scene.obstacles.length;
southRails();
let poles=0;
for (const box of scene.obstacles.slice(firstPost)) {
  if (Math.abs(box.right-box.left-.172)>.0001 || Math.abs(box.top-box.bottom-.172)>.0001) continue;
  const x=(box.left+box.right)/2,y=(box.bottom+box.top)/2;
  assert(!asphalt(southRoads,x,y) && pavementHeight(southRoads,x,y)>.13,
    'Queen catenary post in road or dropped curb '+[x+east,y+north]);
  poles++;
}
assert(poles>=36);
console.log({paint,obstructions,poles,approaches:approaches.length,madison,peterBoxM2:+peter.toFixed(3)});

// A strip in the original Dundas district and a separate yard block
// covered the Larch extension at both ends of the 40 m tile. Check the
// emitted plates and foot height in the same local frame as the guide.
import {yards} from '../src/world/chinatown/spadina-south/yards.js';
import {access} from '../src/world/chinatown/streets/access.js';
import {surface as marketHeight} from '../src/simulation/chinatown/scene.js';
import {dundasLanes,huronSouthTie} from '../src/simulation/spadina.js';
import {streetBase} from '../src/world/chinatown/streets/paving.js';
{
  const i0=scene.v.length;
  access();
  yards();
  const firstBase=scene.v.length;
  streetBase();
  const panels=[];
  const deck=new Set([0x79766e,0x605d58,0x6d6967]);
  for(let i=i0;i<scene.v.length;i+=3){
    const A=scene.v.at(i);
    const asphalt=i>=firstBase;
    if(asphalt?A.p.z!==0:!deck.has(A.rgb))continue;
    const a=A.p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
    const n=b.sub(a).cross(c.sub(a));
    if(n.z<=1e-7||a.z<-.001||Math.min(a.x,b.x,c.x)>166||Math.max(a.x,b.x,c.x)< -103||
       Math.min(a.y,b.y,c.y)>-70||Math.max(a.y,b.y,c.y)< -135)continue;
    panels.push([a,b,c,asphalt]);
  }
  assert(panels.length>10);
  const service=southRoads.filter(r=>dundasLanes.has(r.name)||r.name==='Larch St');
  assert.equal(service.length,3);
  let samples=0;
  for(const road of service) {
    for(let t=road.start+.031;t<road.end;t+=.157)for(const f of [-.95,-.5,0,.5,.95]){
      const [c,w]=sectionAt(road,t), x=road.north?c+f*w:t,y=road.north?t:c+f*w;
      const side=(p,q)=>(q.x-p.x)*(y-p.y)-(q.y-p.y)*(x-p.x);
      for(const [a,b,c] of panels)
        assert(side(a,b)<0||side(b,c)<0||side(c,a)<0,
          'Dundas yard overlap '+[road.name,x+east,y+north]);
      assert(marketHeight(x,y)<.025, 'raised service grade '+[road.name,x+east,y+north]);
      samples++;
    }
  }
  let seam=0;
  const {l,b,r,t}=huronSouthTie;
  for(let y=b+.009;y<t;y+=.231)for(let x=l+.034;x<r;x+=.27){
    const side=(p,q)=>(q.x-p.x)*(y-p.y)-(q.y-p.y)*(x-p.x);
    const covers=panels.filter(([a,b,c])=>side(a,b)>=0&&side(b,c)>=0&&side(c,a)>=0);
    assert(covers.length&&covers.every(([a,b,c,base])=>base&&a.z===0),
      'Huron court over filmed road or missing road '+[x+east,y+north]);
    assert.equal(marketHeight(x,y),0);
    seam++;
  }
  for(const road of southRoads) {
    for(let t=road.start+.027;t<road.end;t+=.199)for(const f of [-.93,0,.93]) {
      const [c,w]=sectionAt(road,t),x=road.north?c+f*w:t,y=road.north?t:c+f*w;
      if(y< -95||y> -75||x< -112||x>166)continue;
      const side=(p,q)=>(q.x-p.x)*(y-p.y)-(q.y-p.y)*(x-p.x);
      for(const [a,b,c,base] of panels)if(base)
        assert(side(a,b)<0||side(b,c)<0||side(c,a)<0,'Dundas double deck '+[road.name,x+east,y+north]);
      seam++;
    }
  }
  console.log({dundasLaneSamples:samples,dundasSeamSamples:seam});
}

// Crossing the translated Grange ownership boundary must not leave a
// lip, an old yard panel, or a false T-junction at the Huron corner.
import {grangeEast} from '../src/simulation/spadina.js';
{
  const [c,w,walk]=sectionAt(grangeEast,grangeEast.end);
  assert(Math.abs(grangeEast.end+east-314.481)<1e-7);
  assert(Math.abs(c-w+north+1095.825)<1e-7 && Math.abs(c+w+north+1088.415)<1e-7);
  assert(Math.abs(marketHeight(grangeEast.end,c)-.105)<1e-7);
  for(const side of [-1,1])
    assert(Math.abs(marketHeight(grangeEast.end,c+side*(w+walk/2))-.215)<1e-7);
  const huron=southRoads.find(r=>r.name==='Huron St');
  assert(huron.cuts.some(j=>j.name===grangeEast.name&&j.low&&j.high));
}

// Verify the actual southwest approaches against the independently
// authored rear courts and the formerly continuous Paul Lane grass strip.
import {cameron} from '../src/world/chinatown/spadina-south/cameron.js';
import {garmentZone} from '../src/simulation/spadina.js';
import {richmondCourt} from '../src/world/chinatown/spadina-south/richmond-centre.js';
{
  const i0=scene.v.length;
  yards();
  cameron();
  richmondCourt();
  const triangles=[];
  for(let i=i0;i<scene.v.length;i+=3){
    const a=scene.v.at(i).p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
    if(Math.max(a.y,b.y,c.y)< -689 || Math.min(a.y,b.y,c.y)> -284 ||
      Math.min(a.x,b.x,c.x)> -16 || Math.max(a.z,b.z,c.z)<.025 ||
      Math.min(a.z,b.z,c.z)>.24 || b.sub(a).cross(c.sub(a)).z<1e-7)continue;
    triangles.push([a,b,c,Math.min(a.x,b.x,c.x),Math.min(a.y,b.y,c.y),
      Math.max(a.x,b.x,c.x),Math.max(a.y,b.y,c.y)]);
  }
  const names=['Camden St','Brant St','Vanauley St','Graffiti Alley','Mc Dougall Lane','Richmond St W'];
  let samples=0;
  for(const name of names) {
    const road=southRoads.find(r=>r.name===name);
    assert(road && road.end-road.start>60,name+' chainage');
    for(let t=road.start+.053;t<road.end;t+=.289)for(const f of [-.934,-.55,0,.55,.934]) {
      const [c,w]=sectionAt(road,t),x=road.north?c+f*w:t,y=road.north?t:c+f*w;
      if(x>-24)continue;
      const side=(p,q)=>(q.x-p.x)*(y-p.y)-(q.y-p.y)*(x-p.x);
      for (const [a,b,c,l,s,r,n] of triangles) {
        if(x<l||x>r||y<s||y>n)continue;
        assert(side(a,b)<0||side(b,c)<0||side(c,a)<0,
          'southwest courtyard over road '+[name,x+east,y+north]);
      }
      if(garmentZone(x,y))assert(marketHeight(x,y)<.019,'southwest grade '+[name,x+east,y+north]);
      samples++;
    }
  }
  console.log({southwestSamples:samples});
}
