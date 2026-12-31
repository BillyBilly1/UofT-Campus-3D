import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {harbordMass} from '../src/world/campus/spadina-west/harbord.js';
scene.currentCity={lights:[]};
for(const id of [139095,139091,139096,139097])assert(harbordMass({id}));
const verts=Array.from({length:scene.v.length},(_,i)=>{
  const {x,y,z}=scene.v.at(i).p; return [x,y,z];
});
function hits(pts,u,z){
  const result=[];
  for(let j=0;j<pts.length;j+=3){
    const [a,b,c]=pts[j],[d,e,f]=pts[j+1],[g,h,i]=pts[j+2];
    const det=(d-a)*(h-b)-(g-a)*(e-b);
    if(Math.abs(det)<1e-8)continue;
    const l=((u-a)*(h-b)-(z-b)*(g-a))/det,m=((z-b)*(d-a)-(u-a)*(e-b))/det;
    if(l>=0&&m>=0&&l+m<=1)result.push([c+l*(f-c)+m*(i-c),Math.sign(det)]);
  }
  return result.sort(([a],[b])=>a-b);
}
const D=[91.41,215.76],E=[91.55,234.29],F=[91.67,250],G=[85.8,250.04],
  H=[76.81,250.11],I=[75.5,250.77],J=[68.54,250.88],K=[68.12,232.4];
let traces=0;
const failed=[];
for(const [[x,y],[a,b],door,openings] of [
  [G,H,2.284,[[4.416,1.248],[6.567,1.248]]],
  [I,J,1.169,[[3.706,1.139]]],
  [J,K,3.862,[[.917,1.114],[9.19,1.055],[15.107,1.128]]],
  [D,E,8.391,[[2.98,1.398,4.014],[11.782,1.305,4.563],[15.901,1.413,5.43]]],
  [E,F,11.836,[[.988,1.611,4.75],[6.703,1.229,4.462]]],
  [F,G,.755,[[2.909,1.307,4.117]]]
]){
  const w=Math.hypot(a-x,b-y),t=(a-x)/w,n=(b-y)/w;
  const pts=verts.map(([i,j,z])=>[(i-x)*t+(j-y)*n,z,(j-y)*t-(i-x)*n]);
  function check(u,z,goal){
    traces++;
    const first=hits(pts,u,z).find(([v])=>v>-.24)?.[0];
    if(!(Math.abs(first-goal)<.0001))failed.push({x,y,u,z,first,goal});
  }
  for(const d of [.21,.532,.806])check(door+d,1.433,.023);
  for(const d of [-.17,1.269])check(door+d,1.43,0);
  for(const [u,...sills]of openings)for(const z of sills){
    for(const d of [.33,.958])check(u+d,z+.446,.155);
    check(u+.44,z-.211,0);
  }
}
console.log(traces,'door, pane and pier probes, failures',failed.length,failed.slice(0,3));
assert.equal(failed.length,0);
for(const x of [76.934,79.784,82.199,85.626]){
  const h=hits(verts,x,242.221).filter(([z])=>z>5.45&&z<5.77);
  assert.deepEqual(h.map(([z,s])=>[Math.round(z*100),s]),[[564,-1],[575,1]]);
}
console.log('Four bidirectional roof probes');
