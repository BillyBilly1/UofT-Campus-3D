// Regression fixture for actual surveyed College surfaces, the marks
// on the eastern plaza and the walking controller at skew road joins.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {inlays} from '../src/world/campus/streets/inlays.js';
import {collegeInlays} from '../src/world/campus/streets/college.js';
import {paint,pedestrianDeck,contact,roadFace} from '../tools/roads/contacts.js';
import {branches,branchStreet,axisHeight} from '../src/simulation/campus/axis-profile.js';
import {branchSpans} from '../src/world/campus/streets/axis/joins.js';
import {M,scene} from '../src/engine/geometry/context.js';
import {deckPaint} from '../src/world/campus/streets/bloor-paint.js';
import {sussexFaces,sussexHeight,westDrives} from '../src/simulation/campus/sussex.js';
import {harbordApproach,harbordPanels,harbordAsphalt,harbordRows,harbordTop} from '../src/simulation/campus/harbord-junction.js';
import {fitted} from '../src/world/campus/buildings/yonge-returns/fitted.js';
import {paving} from '../src/world/campus/buildings/yonge-returns/surface-plan.js';
import {northNetwork} from '../src/world/campus/buildings/yonge-north/north-network.js';
import {inside} from '../src/simulation/campus/axis.js';
import {inYonge,yongeBlocked,yongeSurface} from '../src/simulation/campus/yonge.js';
import {walks} from '../src/simulation/campus/yonge-walks.js';

assert(!paint(1160,0xf3eddf)&&paint(214,0x65945d)&&pedestrianDeck(222,0x988779));
const area=(p,q,r)=>q.sub(p).cross(r.sub(p)).z*.5;
const surface=(x,y)=>new V(x,y,.13+.07*x-.02*y);
const cuts=inlays();
cuts.strip(surface(1,0),surface(1,3),.83,'flange',1);
cuts.strip(surface(0,1),surface(4,1),.27,'seal',0);
cuts.strip(surface(0,1),surface(4,1),.27,'duplicate',2);
const partition=[];
cuts.tile([surface(0,0),surface(4,0),surface(0,4)],'original',(a,b,c,m)=>{
  assert.notEqual(m,'duplicate');
  for(const p of [a,b,c])assert(Math.abs(surface(p.x,p.y).z-p.z)<1e-6);
  const face=roadFace(1,213,0,...[a,b,c].map(p=>[p.x,p.y,p.z]));
  for(const old of partition)assert((contact(face,old)?.area??0)<.000001,'overlap');
  partition.push(face);
});
assert(Math.abs(partition.reduce((a,p)=>a+p.area,0)-8)<1e-6,'lost material');

const survey=fs.readFileSync('.cache/survey/ground.dat','utf8').split('\n');
const plan=collegeInlays(),totals=new Map();
let input=0,error=0,triangles=0;
for(const line of survey.slice(1,1+Number(survey[0]))){
  const [x,y,u,v,r,s,kind]=line.split(' ').map(Number);
  if(kind!==0)continue;
  const src=[new V(x,y,.021),new V(u,v,.021),new V(r,s,.021)];
  if(area(...src)<0)src.reverse();
  input+=area(...src);
  let issued=0;
  plan.tile(src,{},(a,b,c,m)=>{
    const size=area(a,b,c);
    assert(size>0&&Math.abs(a.z-.021)<1e-7,'wrong grade or winding');
    issued+=size;triangles++;
    totals.set(m.col,(totals.get(m.col)??0)+size);
  });
  const delta=Math.abs(issued-area(...src));
  assert(delta<.005,'College footprint changed at '+[x,y]);
  error+=delta;
}
assert(input>20000&&error/input<.000004&&totals.get(0x524c47)>75&&totals.get(0x444345)>14);

let sections=0,points=0;
for(const {width:w,spans,title} of branchSpans(branches))for(const {p,length} of spans)
  for(const t of [0,.001,.01,length*.5,length-.01,length-.001,length])
    for(const d of [-w-.16,-w+.01,-w*.5,0,w*.5,w-.01,w+.16]){
      const {x,y}=p(t,d,0),margin=Math.abs(d)>w?3.21:0;
      assert(branchStreet(x,y,margin),title+' '+[x,y,margin]);
      sections++;
    }
assert.equal(axisHeight(887.04881,-1145.121),.109);
for(const [x,y,z] of [[126.7,205,.144],[164.09,205,.129],[155,194.19,.179],[135,215.896,.149]]){
  assert(Math.abs(harbordTop(x,y)-z)<1e-7,'Harbord level '+[x,y]);
}
for(const [x,s,n]of harbordRows)for(let y=s;y<n;y+=.02)
  assert(Math.abs(harbordTop(x,y)-harbordAsphalt(x,y))<.0001);

// The inlays meet high and low corners at oblique angles. Probe all
// three tips as well as the middle so a folded ramp cannot pass merely
// because it has the right mean grade.
function checkWalk(rows,area,level){
  let total=0;
  const planes=[];
  for(const [a,b,c,kind]of rows){
    if(kind==='curb')continue;
    const plane=roadFace(1,214,0,a,b,c);
    assert(plane&&Math.hypot(plane.dx,plane.dy)<.12,'walk winding or slope at '+a);
    for(const old of planes)assert(!contact(plane,old),'walk overlap at '+a);
    total+=plane.area;planes.push(plane);
    for(const [u,v]of [[.08,.08],[.84,.08],[.08,.84],[1/3,1/3]]){
      const [x,y,z]=a.map((t,i)=>t+(b[i]-t)*u+(c[i]-t)*v);
      assert(Math.abs(level(x,y)-z)<1e-6,'walk plane at '+[x,y]);
    }
  }
  assert(Math.abs(total-area)<.001,'walk area '+total);
}
checkWalk(harbordPanels,177.194984,(x,y)=>harbordApproach(x,y)??harbordTop(x,y));
checkWalk(sussexFaces,626.971376,sussexHeight);
for(const [x,y,z]of [[164.4,196,.151],[165.72,196.26,.151],[164.1,216.8,.205]])
  assert(Math.abs(harbordApproach(x,y)-z)<.00001,'Harbord return '+[x,y]);
for(const [,r,,t]of westDrives)for(let x=r-7;x<r-.6;x+=.12)
  assert(Math.abs(sussexHeight(x,t)-.165)<.002,'service apron '+[x,t]);
for(let y=395.88;y<397.22;y+=.01)
  assert(sussexHeight(128.45,y)>.188,'oak chamfer '+y);
assert(Math.abs(sussexHeight(189.34,388)-.129)<.00001);

// Exercise a casting on a sloped deck straddling two index cells. The
// complete cover has to remain visible while preserving nearby paint.
{
  const ink=deckPaint(),begin=scene.v.length,r=.307;
  const square=[surface(2,-2),surface(6,-2),surface(6,2),surface(2,2)];
  ink.record(square);ink.cover(surface(4,0),r,18);
  ink.paint(square,new M(0xdedacf,.118),.006);
  let covered=0;
  for(let j=begin;j<scene.v.length;j+=3){
    const points=[0,1,2].map(k=>scene.v[j+k].p);
    for(const p of points){
      assert(Math.hypot(p.x-4,p.y)>r);
      assert(Math.abs(p.z-surface(p.x,p.y).z-.006)<.00001);
    }
    covered+=area(...points);
  }
  assert(covered>15.68&&covered<15.71,'clip area '+covered);
}

const cellMap=Map.groupBy(walks,q=>q[0]);
for(const [kind,,samples] of fitted.joints)for(const [x,y] of samples){
  const id=Math.floor(x/32)+4096*Math.floor(y/32);
  assert(paving.some(([k,q])=>k===kind&&inside(x,y,q,0)),'surface joint at '+[x,y]);
  if((x>=1440&&x<1733&&((y>=753&&y<2146)||(y>=-1430&&y< -458)))||
     (x>=1430&&x<1465&&y>=137&&y<160))
    assert(cellMap.get(id)?.some(([,z,ring])=>inside(x,y,ring,0)),'access joint at '+[x,y]);
  points++;
}
assert(points>400);
// The oblique south walk crosses the handoff normal of EOR 18787.
// Do not shorten the walkable strip to the carriageway's end station.
let joseph=0;
for(const [kind,,samples] of fitted.joints)for(const [x,y] of samples){
  if(kind!==1||x<1463.068784||x>1465||y<138||y>139)continue;
  assert(inYonge(x,y)&&!yongeBlocked(x,y),'St Joseph joint obstruction '+[x,y]);
  assert(Math.abs(yongeSurface(x,y)-.292)<.00001,'St Joseph deck grade '+[x,y]);
  joseph++;
}
assert(joseph>=10,'missing St Joseph seam transects');
for(const [,name,site] of northNetwork)for(const [ring]of site.island){
  const x=ring.reduce((a,p)=>a+p[0],0)/ring.length,y=ring.reduce((a,p)=>a+p[1],0)/ring.length;
  assert(!site.walk.some(([edge,...holes])=>inside(x,y,edge,0)&&!holes.some(q=>inside(x,y,q,0))),name+' duplicate island');
}
console.log('Road inlays',{triangles,input,error,points,sections});

// Packed membership of a structural inlay. Do not exempt all nearby
// paint or all of a colour. Moving a corner, changing the ink or
// lifting the face by 1 mm must invalidate the cut-in classification.
import {insetRecord} from '../tools/roads/inset-audit.js';
for(let i=0;i<32;i++){
  const site=insetRecord(),grade=(x,y)=>.105+.003*x-.004*y;
  const ring=[[2+i,2],[3+i,2],[2+i,3]],ink=0xe8e5d9;
  const tri=ring.map(([x,y])=>[x,y,grade(x,y)]);
  site.register('triangle',ink,[ring],grade);
  assert(!site.take(ink^1,tri));
  assert(!site.take(ink,tri.map(([x,y,z])=>[x,y,z+.001])));
  assert(!site.take(ink,tri.map(([x,y,z],j)=>[x+(i%3===j?.004:0),y,z])));
  assert(site.take(ink,tri.slice().reverse()));
  assert(!site.take(ink,tri));
  assert.equal(site.finish(assert.fail).duplicate,1);
}
