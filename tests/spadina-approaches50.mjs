// Keep the planting off the actual survey axes, not simply off the road.
import assert from 'node:assert/strict';
import {trunkBounds} from '../src/world/chinatown/spadina-south/court-trees.js';
import {edgeTrees,paulLaneTrees,augustaWalkTrees} from '../src/world/chinatown/spadina-south/edge-plan.js';
import {augustaFlights} from '../src/world/chinatown/spadina-south/augusta-plan.js';
import {grounds} from '../src/world/chinatown/spadina-south/forecourts.js';
import {scene} from '../src/engine/geometry/context.js';
import {collides} from '../src/simulation/barriers.js';
import {southRoads,asphalt} from '../src/simulation/spadina.js';
import {marketVerge} from '../src/world/spadina/market-verge.js';
import {kerbDoors,streetRings} from '../src/world/campus/spadina-link/market-limits.js';
scene.currentCity={lights:[]};
grounds();
const trees=[...paulLaneTrees,...augustaWalkTrees];
assert.equal(trees.length,10);
for(const tree of trees){
  const [x,y,z,f]=tree;
  assert(edgeTrees.includes(tree));
  assert(!asphalt(southRoads,x,y),'tree on street '+tree);
  const boxes=trunkBounds(tree).map(([left,bottom,right,top])=>({left,bottom,right,top}));
  assert(boxes.every(b=>scene.obstacles.some(t=>['left','bottom','right','top'].every(k=>b[k]===t[k]))));
  for(let i=0;i<64;i++){
    const u=Math.cos(i*Math.PI/32),v=Math.sin(i*Math.PI/32);
    assert(collides(x+u*(.24+.169*f),y+v*(.24+.169*f),boxes),'walk through trunk');
    assert(!collides(x+u*.67,y+v*.67,boxes),'premature stop');
  }
}
const paths=augustaFlights.filter(f=>f.id===140761||f.id===140759&&f.k===5);
assert.equal(paths.length,20);
const length=f=>f.id===140761?5.026:4.21;
function clear(f,[x,y],radius){
  const u=(x-f.ox)*f.c+(y-f.oy)*f.s,d=(x-f.ox)*f.s-(y-f.oy)*f.c;
  return d< -radius||d>length(f)+radius||Math.abs(u)>.9+radius;
}
for(const [no,x,y] of [['75',-255.45,-296.88],['77',-263.32,-296.49],['39',-272.137,-345.374],['35',-272.516,-354.993]])
  assert(!clear(paths.find(p=>p.no===no),[x,y],0),'original trunk missed '+no);
let probes=0;
for(const f of paths){
  for(const tree of trees)assert(clear(f,tree,.48),'soil intersects path '+[f.no,tree]);
  for(const u of [-.42,-.21,0,.21,.42])for(let d=0;d<=length(f);d+=.017){
    const x=f.ox+u*f.c+d*f.s,y=f.oy+u*f.s-d*f.c;
    assert(!collides(x,y,scene.obstacles),'planting blocks '+[f.no,x,y]);
    probes++;
  }
}
import fs from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
for(const f of ['type.mesh','autos.mesh','Campus/context.txt','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(f,fs.readFileSync('assets/'+f));
beginDistrict();
if(!kerbDoors.length)streetRings();
const start=scene.v.length;
marketVerge();
const pathsN=kerbDoors.filter(a=>a.id===140251||a.id===140264&&a.no==='40');
assert.equal(pathsN.length,3);
let negative=0,flowers=0,slabs=0;
for(let i=start;i<scene.v.length;i++){
  const {x,y,z}=scene.v.at(i).p;
  for(const door of pathsN){
    const up=door.id===140251,w=up?.6435:.6495;
    if(up?y<door.y||y> -633.95-.011*door.x:y>door.y||y< -621.219-.011*door.x)continue;
    if(Math.abs(x-door.x)<w){
      assert(z<.155,'foliage on walk '+[door.no,x,y,z]);
      if(z>.153)slabs++;
    }
    if(door.no==='39'&&z>.161&&x> -18.674&&x< -15.937){
      flowers++;
      if(Math.abs(x+2.335-door.x)<w)negative++;
    }
  }
}
assert(negative>100&&flowers>100&&slabs>=60,JSON.stringify({negative,flowers,slabs}));
console.log({trees:trees.length,paths:paths.length,probes,negative,flowers,slabs});
