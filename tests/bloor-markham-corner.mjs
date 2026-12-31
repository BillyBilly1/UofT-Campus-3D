// Local smoke test at the western walking limit, without loading the city.
import assert from 'node:assert/strict';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';
import {crossFront} from '../src/world/campus/buildings/bloor/cross-front.js';
import {markhamCorner} from '../src/world/campus/buildings/bloor/markham-corner.js';
import {scene} from '../src/engine/geometry/context.js';
scene.currentCity={lights:[]};
assert.equal(markhamCorner(114189),false);
for(const id of [114187,114193,107948,114194]){
  const first=scene.v.length;
  crossFront(...backs.find(r=>r[0]===id));
  let glazing=0;
  for(let i=first;i<scene.v.length;i++){
    const {p,gloss}=scene.v[i];
    assert.ok(Number.isFinite(p.x+p.y+p.z));
    assert.ok(p.x< -603.5,'keep Markham sidewalk clear');
    if(gloss===-6)glazing++;
  }
  assert.ok(glazing>0);
  console.log(id,(scene.v.length-first)/3,'triangles');
}
