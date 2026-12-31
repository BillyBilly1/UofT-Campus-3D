// The road probe must distinguish a real rail fence from a vehicle entry.
// Use the actual north curb and ironwork, including the valve by 64 m.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {street} from '../src/world/chinatown/buildings/street.js';
import {rearHeight} from '../src/simulation/chinatown/service.js';
import {southGrade} from '../src/simulation/chinatown/queen-stops.js';
import {northGrade,northRoads,sectionAt} from '../src/simulation/spadina.js';
prepare('Chinatown');
beginDistrict();
street();
let inside=0,steps=0;
for(let i=0;i<scene.v.length;i++) {
  const p=scene.v.at(i).p;
  if(p.x<58.3||p.x>63.4||p.y<1.021||p.y>4.54)continue;
  assert(p.z-rearHeight(p.x,p.y)<.012,'Dundas north entrance '+[p.x,p.y,p.z]);
  inside++;
}
assert(inside>400);
for(const o of scene.currentCity.places){
  const p=o.p??o.origin;
  if(p)assert(!(p.x>57.62&&p.x<64.1&&p.y>1.1&&p.y<4.5),'untrimmed walking slab');
}
function check(name,f,length,z0,z1) {
  let previous=f(0);
  assert(Math.abs(previous-z0)<.012,name+' start '+previous);
  for(let n=1;n<=200;n++) {
    const d=n*length/200, z=f(d);
    assert(Math.abs(previous-z)<.011,name+' step at '+d+' '+[previous,z]);
    previous=z;
    steps++;
  }
  assert(Math.abs(previous-z1)<.012,name+' end '+previous);
}
for(const x of [58.4,60.458,62.431,63.2])
  check('Dundas '+x,d=>rearHeight(x,1.02+d),3.63,.009,.154);
for(const x of [74.88,76.596,78.93]) {
  const [c,r,w]=sectionAt(northRoads.find(q=>q.name==='Dupont St'),x);
  check('Dupont '+x,d=>northGrade(x,c-r-d),w,.009,.162);
}
for(const y of [-292.7,-291,-289.56,-287])
  check('Paul Lane '+y,d=>southGrade(-225.09+d,y),6.089,.138,.004);
console.log({inside,steps});
