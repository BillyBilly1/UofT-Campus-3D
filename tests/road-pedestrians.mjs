// Inspect the same effective survey and triangulation as the exporter.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {ShapeUtils,Vector2} from 'three';
import {applySurvey,linework,recuts} from '../tools/roads/survey.js';
import {caps} from '../tools/roads/checks.js';
import {M,scene} from '../src/engine/geometry/context.js';
import {stoneStep} from '../src/world/campus/streets/stone-step.js';
import {hildaLevel,hildaRows,hildaPanels} from '../src/simulation/campus/devonshire-drive.js';
import {parkWestLevel} from '../src/simulation/campus/park-west.js';
import {inside} from '../src/simulation/campus/axis.js';
const source=k=>JSON.parse(fs.readFileSync('assets/Campus/survey/'+k+'.json'));
const layers=source('surfaces'),flights=source('steps');
const ids=[6,7,8,9,10,11,13];
const before=ids.flatMap(i=>layers[i].polygons.flatMap(q=>q.flatMap(r=>[...caps(r)])));
assert(before.length>=500);
assert.equal(recuts.walkEnds.length,new Set(recuts.walkEnds.map(o=>[o.layer,o.polygon,o.ring,o.index].join('/'))).size);
let stair=0;
for(const q of recuts.walkEnds){
  const {x,y,layer,r,flight,action}=q;
  assert(r>0);
  if(action==='retain-corner')assert(q.chords<6&&q.evidence);
  if(layer===6) {
    const [a,b,c,d]=flights[flight];
    assert(Math.min(Math.hypot(a-x,b-y),Math.hypot(c-x,d-y))<.004);
    stair++;
  }
}
applySurvey(layers);
let drift=0;
for(const i of [5,...ids,12])for(const poly of layers[i].polygons) {
  if(i!==5)for(const r of poly)assert.deepEqual([...caps(r)],[],'pedestrian arc layer '+i);
  const rings=poly.map(r=>r.map(([x,y])=>new Vector2(x,y)));
  const faces=ShapeUtils.triangulateShape(rings[0],rings.slice(1));
  const points=rings.flat(),area=p=>Math.abs(ShapeUtils.area(p));
  const expected=area(rings[0])-rings.slice(1).reduce((s,p)=>s+area(p),0);
  const actual=faces.reduce((s,f)=>s+area(f.map(k=>points[k])),0);
  drift+=Math.abs(actual-expected);
  assert(Math.abs(actual-expected)<.00005,'triangulation '+[i,points[0].x,points[0].y,actual-expected]);
}
const owns=(i,x,y)=>layers[i].polygons.some(p=>inside(x,y,p[0],0)&&!p.slice(1).some(r=>inside(x,y,r,0)));
for(const [x,y] of [[519.52,-263.94],[536.59,-263.79],[527.62,-265.27]]){
  assert(![5,...ids].some(k=>owns(k,x,y)),'Galbraith overrun '+[x,y]);
  assert(owns(1,x,y));
}
for(const x of [520.41,527.4,535.65])assert(owns(10,x,-263.86));
const curbs=linework('curbs',source('curbs'));
for(const [x,y,u,v] of curbs){
  if(Math.abs(x-527.6)<.99&&Math.abs(y+265.23)<.18)assert.fail('orphan return '+[x,y,u,v]);
}
const probes=[];
for (let i=1;i<hildaRows.length;i++) {
  const a=hildaRows[i-1],b=hildaRows[i];
  for(let j=0;j<=20;j++){
    const f=j/20,p=a.map((v,k)=>v+(b[k]-v)*f);
    for(let k=1;k<10;k++){
      const x=p[0]+(p[2]-p[0])*k/10,y=p[1]+(p[3]-p[1])*k/10;
      const h=hildaLevel(x,y);
      assert(Number.isFinite(h),'driveway break at '+[x,y]);
      assert(Math.abs(parkWestLevel(x,y)-h)<.0001,'walk surface '+[x,y]);
      assert(Math.abs(h-p[4])<.001,'driveway slope '+[i,h,p[4]]);
      probes.push(h);
    }
  }
}
for(const p of hildaPanels){
  const [x,y]=[0,1].map(k=>p.reduce((s,q)=>s+q[k]/3,0));
  assert(![5,...ids,12].some(k=>owns(k,x,y)),'legacy underlay '+[x,y]);
}
for(const [lip,left,right] of [[.019,.025,.025],[.024,.021,.024],[.02,0,0],[.035,0,0]]){
  const start=scene.v.length;
  stoneStep(-.8,0,.119,.8,.47,.31,new M(0x777475),new M(0xd6cec2),.045,lip,left,right);
  let up=0;
  for(let i=start;i<scene.v.length;i+=3){
    const [a,b,c]=[0,1,2].map(k=>scene.v[i+k].p);
    const area=((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/2;
    if(area<=0)continue;
    assert.equal(scene.v[i].rgb&0xffffff,0xd6cec2);
    assert(Math.abs(a.z-.31)<1e-6);
    up+=area;
  }
  assert(Math.abs(up-(1.6+left+right)*(.47+lip))<2e-6);
}
console.log('Walk ends, stair fronts, edge and driveway probes',{before:before.length,stair,drift,curbs:curbs.length,drive:probes.length});

// Each return has two independently triangulated banks sharing a skew
// edge. Test asphalt, apron ownership and support heights on both banks.
const {westCollege}=await import('../src/world/campus/streets/college-west-survey.js');
const {returnGrade}=await import('../src/world/campus/streets/returns.js');
const lip=(x,s)=>-381.28+(96-x)*3.05/283.3+s*10.1*Math.hypot(1,3.05/283.3);
const shapes=layers[12].polygons.filter(p=>p[0].some(([x,y])=>x<110&&y<-354));
const apron=westCollege.walk;
const cut=(list,x,y)=>list.some(q=>inside(x,y,q[0],0)&&!q.slice(1).some(r=>inside(x,y,r,0)));
let lips=0;
for(const [name,l,r,s]of [['Brunswick',-188.7,-181.9,1],['Major',-83.87,-76.93,1],
    ['Robert',-3,3.24,1],['Kosower',63.79,69.04,1],['College south lane',83.34,85.29,-1]]){
  for(let i=0;i<=30;i++){
    const x=l+(r-l)*i/30,y=lip(x,s);
    assert(Math.abs(returnGrade(x,y,.129)-.012)<1e-6,name+' road height');
    assert(!cut(shapes,x,y-s*.001),name+' overlaps College');
    for(const d of [.001,.25,1,2,3,3.99]){
      const v=y+s*d;
      assert(cut(shapes,x,v),name+' opening '+[x,v]);
      assert(!cut(apron,x,v),name+' raised walk across road');
      lips++;
    }
    assert(!westCollege.lips.some(([[a,v],[b]])=>
      x>=Math.min(a,b)&&x<=Math.max(a,b)&&Math.abs(v-y)<3.6),name+' curb across mouth');
  }
}
console.log('College west mouth probes',lips);

const idsWest=new Set();
let supports=0;
for(const pair of westCollege.standards){
  assert.equal(pair.length,2);
  for(const [oid,x,y,d] of pair){
    assert(!idsWest.has(oid)&&d>=0&&d<1.8);
    idsWest.add(oid);
    for(let i=0;i<48;++i){
      const u=x+.34*Math.cos(Math.PI*i/24),v=y+.34*Math.sin(Math.PI*i/24);
      assert(cut(apron,u,v)&&!cut(shapes,u,v),'standard '+[oid,x,y]);
      ++supports;
    }
  }
}
assert.equal(idsWest.size,20);
console.log('College mast support',idsWest.size,supports);

// Queen's Park Crescent spans a lower road. Test both terminal planes
// without flattening or deleting the secondary Wellesley route.
import {bridgeY,approachX,deck,bridgeSurface} from '../src/simulation/campus/bridge.js';
let landings=0;
for(const sign of [-1,1])for(const [a,b,layer,height] of [
  [829.50,833.85,13,.166],[833.93,842.85,12,.129],[842.93,845.62,13,.166]
])for(let i=0;i<=48;i++){
  const x=a+(b-a)*i/48;
  assert(Math.abs(deck(x,sign*68.2)-height)<1e-6);
  for(const side of [-1,1]){
    const t=sign*(68.2+.02*side),u=approachX(x,t),v=bridgeY(u,t);
    assert.equal(owns(12,u,v),side>0&&layer===12,'asphalt seam '+[u,v]);
    assert.equal(owns(13,u,v),side>0&&layer===13,'footway seam '+[u,v]);
    const z=bridgeSurface(u,v,height);
    if(side>0)assert.equal(z,null);
    else assert(Math.abs(z-height)<.00001);
    ++landings;
  }
}
assert(bridgeSurface(839,bridgeY(839),4)>4);
assert(bridgeSurface(839,bridgeY(839),0)<.25);
console.log('Crescent approach ownership',landings);
