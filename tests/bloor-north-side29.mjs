// Two direct approaches from the public sidewalk and the public passage
// between 313 and the BIA park. Checks only garden obstacles and landings.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';
import {northSide29} from '../src/world/campus/buildings/bloor/north-side29.js';
import {northSideLevel as level} from '../src/simulation/campus/north-side29.js';
import {brunswickLevel} from '../src/simulation/campus/brunswick-park.js';
scene.currentCity={lights:[]};
for(const id of [357733,357860]){
  const first=scene.v.length;
  assert.ok(northSide29(...backs.find(r=>r[0]===id)));
  let glass=false,upper=false;
  for(let j=first;j<scene.v.length;j+=3){
    const {p,gloss}=scene.v[j],e=scene.v[j+1].p.sub(p),f=scene.v[j+2].p.sub(p);
    const area=e.cross(f).len();
    assert.ok(Number.isFinite(area)&&area>0);
    glass||=gloss===-6;
    upper||=gloss===-7;
  }
  assert.ok(glass&&upper);
}
assert.equal(northSide29(0),false);
for(let x=-187;x>-193.6;x-=.17)assert.ok(level(x,665.12)>.15);
let previous=0;
for(let x=-174.81;x<-168.11;x+=.1){
  const current=level(x,677.54);
  assert.ok(current>.15&&Math.abs(current-previous)<.23);
  previous=current;
}
assert.ok(previous>1.2);
assert.equal(level(-190.51,667.25),-1);
assert.equal(level(-171,671.54),-1);
for(let x=-175;x<-166;x+=.3)for(let y=666.9;y<671;y+=.2){
  assert.equal(level(x,y),null);
  assert.equal(brunswickLevel(x,y),null);
}
console.log('310 / 313 Brunswick geometry, entrances and public gap passed');
