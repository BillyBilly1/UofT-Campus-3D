import assert from 'node:assert/strict';
import fs from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {scene} from '../src/engine/geometry/context.js';
import {collides} from '../src/simulation/barriers.js';
import {sectionAt} from '../src/simulation/spadina.js';
import {linkRoads} from '../src/simulation/spadina-corridor.js';
import {beverleyGround,beverleyTrees} from '../src/world/spadina/beverley-verge.js';
import {beverleyDoors} from '../src/world/campus/spadina-link/beverley-plan.js';
import {solar,oxfordBanks} from '../src/world/campus/spadina-link/oxford-terrace.js';
import {marketLots} from '../src/world/campus/spadina-link/market-perimeter.js';
for(const f of ['type.mesh','autos.mesh','Campus/context.txt','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(f,fs.readFileSync('assets/'+f));
beginDistrict();
beverleyGround();
const ids=new Set([140967,141226,141228,141265,141266]);
const paths=beverleyDoors.filter(d=>ids.has(d.id));
const trees=beverleyTrees.filter(([x,y])=>x>358&&x<403&&y> -753&&y< -730);
let approaches=0,rays=0;
for(const door of paths) {
  const {s,at,out,width,no}=door,[x,y]=at(s,0);
  const [c,r,t]=sectionAt(linkRoads[12],x);
  const length=Math.abs(y-c)-r-t+.06;
  for(let i=0;i<=6;i++){
    for(let d=out+.01;d<length;d+=.019){
      const [x,y]=at(s+(i-3)*width*.119,-d);
      assert.ok(!collides(x,y,scene.obstacles),'obstructed '+[no,x,y]);
      approaches++;
    }
  }
}
for(const [x,y,size]of trees){
  const k=size>1?.142*size*.88:.117;
  for(let i=0;i<64;i++){
    const u=Math.cos(i*Math.PI/32),v=Math.sin(i*Math.PI/32);
    assert(collides(x+u*(k+.239),y+v*(k+.239),scene.obstacles));
    assert(!collides(x+u*.632,y+v*.632,scene.obstacles),'overrun '+[x,y]);
    rays+=2;
  }
}
assert(paths.length>=12&&trees.length>=10);
assert(!collides(366.978,-732.362,[]));
const [height,ring]=marketLots[140384];
function inside(r,x,y){
  let cross=false;
  for(let i=0;i<r.length;i++){
    const [a,b]=r[i],[c,d]=r[(i+1)%r.length];
    if((y>b)!==(y>d)&&x<a+(c-a)*(y-b)/(d-b))cross=!cross;
  }
  return cross;
}
const start=scene.v.length;
solar(140384,height);
let supports=0,opening=0;
for(let i=start;i<scene.v.length;i+=3){
  const [a,b,c]=[0,1,2].map(j=>scene.v.at(i+j).p);
  const n=b.sub(a).cross(c.sub(a));
  assert(n.len()>1e-10);
  for(const {x,y,z}of [a,b,c]){
    assert(inside(ring,x,y),'unsupported panel '+[x,y,z]);
    if(Math.abs(z-height)<1e-5)supports++;
    if(x> -17&&x< -12.61&&y> -507.83&&y< -505.751&&z>height+.6)opening++;
  }
}
const panels=oxfordBanks.reduce((n,[,,count])=>n+count,0);
assert(panels>=130&&supports>panels*12&&opening>20);
assert(!inside(ring,-11,-493));
console.log({paths:paths.length,approaches,trees:trees.length,rays,panels,
  solarTriangles:(scene.v.length-start)/3,supports,opening});
