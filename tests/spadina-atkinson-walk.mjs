import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {atkinsonWalk} from '../src/world/chinatown/streets/dundas-apron.js';
import {furniture} from '../src/world/chinatown/buildings/furniture.js';
import {surface} from '../src/simulation/chinatown/scene.js';
import {linkFloor} from '../src/simulation/spadina-corridor.js';
import {east,north} from '../src/simulation/spadina-origin.js';

prepare('Chinatown');
beginDistrict();
const first=scene.v.length;
atkinsonWalk();
// Independently reconstruct the Atkinson boundary from the two ends of
// the 529–547 Dundas wall and the projected front of the courtyard.
const back=x=>-24.22-(x+106.79)*.01/9.12+7.004*Math.hypot(1,.01/9.12);
const width=37.55;
const planArea=(-24-back(-162.55)-back(-125))*width/2;
const cross=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
const faces=[];
let area=0,checks=0,maxDelta=0;
for(let i=first;i<scene.v.length;i+=3){
  const points=[0,1,2].map(j=>scene.v.at(i+j).p);
  const [a,b,c]=points,twice=cross(a,b,c);
  if(Math.abs(twice)<1e-8) continue; // vertical curb face
  assert(twice>0,'inverted walk');
  const packed=points.map(p=>({x:Math.fround(p.x+east),y:Math.fround(p.y+north)}));
  assert(cross(...packed)>1e-8,'collapsed Campus triangle');
  for(const p of points){
    assert(p.x>=-162.55002&&p.x<=-124.99998);
    assert(p.y<=-11.99999&&p.y>back(p.x)-.00002);
  }
  faces.push({a,b,c,twice});
  area+=twice/2;
}
assert(Math.abs(area-planArea)<.0001,'coverage '+area+' vs '+planArea);
function deck(x,y){
  let top=-Infinity;
  const p={x,y};
  for(const {a,b,c,twice} of faces){
    const u=cross(b,c,p),v=cross(c,a,p),w=cross(a,b,p);
    if(Math.min(u,v,w)>=-1e-8)
      top=Math.max(top,(a.z*u+b.z*v+c.z*w)/twice);
  }
  return top;
}
for(let i=0;i<351;i++){
  const x=-162.55+width*(i+.261)/351;
  for(let j=0;j<51;j++){
    const y=-12+(back(x)+12)*(j+.426)/51,z=deck(x,y);
    const gap=Math.max(Math.abs(surface(x,y)-z),Math.abs(linkFloor(x+east,y+north)-z));
    assert(gap<.0001,'walk discrepancy '+[x,y,z,surface(x,y),linkFloor(x+east,y+north)]);
    maxDelta=Math.max(maxDelta,gap);
    checks++;
  }
}
const start=scene.obstacles.length;
furniture();
const obstacles=scene.obstacles.slice(start);
const solid=(x,y)=>obstacles.some(q=>x>q.left&&x<q.right&&y>q.bottom&&y<q.top);
assert(!solid(-156.72,-12.54),'old mast still blocks the walk');
assert(solid(-161.432,-1.596),'north anchor moved');
assert(solid(-145.14,-15.06),'south anchor missing');
for(const dx of [-.134,.134])for(const dy of [-.134,.134]){
  assert(Math.abs(deck(-145.14+dx,-15.06+dy)-.145)<.00001,'unsupported mast foot');
}
console.log('Atkinson front walk',{area,checks,maxDelta});
