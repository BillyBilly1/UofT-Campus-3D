// A plan view can miss an open seam between a low lane and high court.
// Walk their measured boundary at two heights, in both source and
// translated Float32 frames. A through mouth must remain open.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {southRoads,southAlleys,grangeEast,sectionAt} from '../src/simulation/spadina.js';
import {cecilExtension} from '../src/world/spadina/corridor-lots.js';
import {yards} from '../src/world/chinatown/spadina-south/yards.js';
scene.currentCity={joined:cecilExtension};
yards();
const key=(x,y)=>Math.floor(x/8)*1024+Math.floor(y/8);
const cross=(a,b,x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);
function distance([a,b],x,y){
  const dx=b[0]-a[0],dy=b[1]-a[1];
  const f=Math.min(1,Math.max(0,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));
  return Math.hypot(a[0]+f*dx-x,a[1]+f*dy-y);
}
for(const packed of [false,true]){
  const grid=new Map(),f=Math.fround;
  for(let i=0;i<scene.v.length;i+=3){
    const points=[0,1,2].map(j=>{
      const {x,y,z}=scene.v.at(i+j).p;
      return packed?[f(f(x)+east)-east,f(f(y)+north)-north,f(z)]:[x,y,z];
    });
    const [a,b,c]=points;
    const top=points.every(p=>Math.abs(p[2]-.118)<1e-5)&&cross(a,b,...c)>0;
    const wall=level=>{
      const hits=[];
      for(const [j,p] of points.entries()){
        const q=points[(j+1)%3];
        if((q[2]>=level)===(p[2]>=level))continue;
        const t=(level-p[2])/(q[2]-p[2]);
        hits.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]);
      }
      return hits.length===2?hits:null;
    };
    const row={top,points,low:wall(.062),high:wall(.112)};
    const x=points.map(p=>p[0]),y=points.map(p=>p[1]);
    for(let u=Math.floor((Math.min(...x)-.012)/8);u<=Math.floor((Math.max(...x)+.012)/8);u++)
      for(let t=Math.floor((Math.min(...y)-.012)/8);t<=Math.floor((Math.max(...y)+.012)/8);t++){
        const k=u*1024+t;
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push(row);
      }
  }
  let shared=0,free=0,failed=0;
  const samples=[];
  function check(road,x,y,dx,dy){
    const cells=grid.get(key(x,y))??[];
    const court=d=>cells.some(({top,points})=>top&&points.every((p,j)=>
      cross(p,points[(j+1)%3],x+dx*d,y+dy*d)>=-1e-9));
    const high=cells.some(({high})=>high&&distance(high,x,y)<.00035);
    const low=cells.some(({low})=>low&&distance(low,x,y)<.00035);
    if(court(-.0005))return; // a fillet or bevel, not this edge
    let bad=false;
    if(court(.0005)) {
      shared++;
      bad=!high||(road!==grangeEast&&!low);
    } else if(!court(.011)){
      free++;
      bad=high||low;
    }
    if(bad){
      failed++;
      if(samples.length<8)samples.push({road:road.name,x:x+east,y:y+north,high,low});
    }
  }
  for(const road of southRoads)if(southAlleys.has(road.name)||road===grangeEast){
    if(road!==grangeEast)for(let t=road.start+.031;t<road.end;t+=.0817){
      const [c,w]=sectionAt(road,t);
      for(const s of [-1,1]){
        if(road.north)check(road,c+s*w,t,s,0);
        else check(road,t,c+s*w,0,s);
      }
    }
    for(const s of [-1,1]){
      if(road===grangeEast&&(s<0||cecilExtension))continue;
      const t=s<0?road.start:road.end,[c,w]=sectionAt(road,t);
      for(let q=c-w+.041;q<c+w;q+=.079){
        if(road.north)check(road,q,t,0,s);
        else check(road,t,q,s,0);
      }
    }
  }
  console.log({packed,shared,free,failed,samples});
  assert(shared>9000&&free>200);
  assert.equal(failed,0,'Open joint or obstructed mouth');
}
