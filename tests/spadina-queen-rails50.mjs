import assert from 'node:assert/strict';
import {queenRailReturn} from '../src/world/chinatown/spadina-south/queen-rail-return.js';
import {track} from '../src/world/spadina/rail.js';
import {scene} from '../src/engine/geometry/context.js';
import {southRoads,queenEast,queenEastLimit} from '../src/simulation/spadina.js';
assert.equal(queenEastLimit,266);
assert(!queenEast(267,-500));
const roads=JSON.stringify(southRoads);
scene.currentCity={lights:[]};
const seams=()=>{
  const result=new Set();
  for(let j=0;j<scene.v.length;j++){
    const {x,y,z}=scene.v.at(j).p;
    if(Math.abs(x-267)<.01&&z>.015&&z<.023&&y> -493&&y< -486)
      result.add([x,y,z].map(p=>Math.round(p*1e6)).join(','));
  }
  return result;
};
queenRailReturn();
assert.equal(JSON.stringify(southRoads),roads);
assert.equal(scene.obstacles.length,0);
const vertices=scene.v.length, continuation=seams();
assert.equal(continuation.size,48);
let flat=0;
for(let j=0;j<vertices;j+=3){
  const p=scene.v.at(j).p,q=scene.v.at(j+1).p,r=scene.v.at(j+2).p;
  const area=q.sub(p).cross(r.sub(p)).len();
  assert(Number.isFinite(area));
  if(area<1e-10)flat++;
}
assert.equal(flat,0);
for(const [x,y]of [[278,-489.498],[315,-489.633],[353.009,-489.777],[439.075,-489.574],[481,-489.253]]){
  const t=new Set();
  for(let j=0;j<vertices;j+=3){
    const a=scene.v.at(j).p,b=scene.v.at(j+1).p;
    if(Math.abs(a.z-.02278)>1e-7||Math.abs(b.z-.02278)>1e-7||Math.abs(a.x-b.x)<.01)continue;
    if(x<Math.min(a.x,b.x)||x>Math.max(a.x,b.x))continue;
    const dy=a.y+(x-a.x)*(b.y-a.y)/(b.x-a.x)-y;
    for(const o of [-2.3175,-.7625,.7325,2.2875])if(Math.abs(dy-o)<.035)t.add(o);
  }
  assert.equal(t.size,4,'missing rail at '+x+' '+JSON.stringify([...t]));
}
track([[244,-491.22],[267,-491.097]],1);
track([[267,-488.047],[244,-488.17]],1);
assert.deepEqual(continuation,seams());
console.log({railProfiles:continuation.size,triangles:vertices/3,flat});
