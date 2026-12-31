// Standalone tests of actual assembled lots in survey coordinates.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {north} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

import {blocked} from '../src/simulation/campus/scene.js';
import {surface} from '../src/simulation/campus/grade.js';
import {sushiEntry,sushiBarrier,sushiLanding} from '../src/simulation/campus/sushi-entry.js';

scene.currentCity={lights:[]};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let checks=0,triangles=0,stops=0;
for(const id of [482,480,476,474]){
  const row=north.find(r=>r[0]===id);
  assert.equal(row[6],3);
  const w=row[2]-row[1]-.012,x0=row[1]+.006,y0=row[3];
  const first=scene.v.length;
  buildLot(row,1);
  const tris=[];
  function point(j){
    const {x,y,z}=scene.v[j].p;
    return new V(x-x0,y-y0,z);
  }
  for(let j=first;j<scene.v.length;j+=3){
    const a=point(j),e=point(j+1).sub(a),f=point(j+2).sub(a);
    const area=e.cross(f).len();
    assert.ok(Number.isFinite(area)&&area>0,id+' triangle '+j);
    tris.push([a,e,f,scene.v[j].gloss]);
  }
  triangles+=tris.length;
  function ray(from,direction,lo,hi,glass=0){
    const o=new V(...from),dir=new V(...direction);
    let depth=Infinity,material;
    for(const [a,e,f,g]of tris){
      const p=dir.cross(f),det=dot(e,p);
      if(det<=1e-9)continue;
      const s=o.sub(a),u=dot(s,p)/det;
      if(u<0||u>1)continue;
      const q=s.cross(e),v=dot(dir,q)/det;
      if(v<0||u+v>1)continue;
      const t=dot(f,q)/det;
      if(t>.0001&&t<depth){depth=t;material=g}
    }
    const detail=id+' '+from+' along '+direction+' hit '+depth+' material '+material;
    assert.ok(depth>=lo&&depth<=hi,detail+' expected '+lo+'..'+hi);
    if(glass)assert.equal(material,glass,detail);
    checks++;
  }
  function flat(x,z){
    for(const dx of [-.095,0,.12])ray([x-dx*2,-1.854,z],[dx,1,0],1.997,2.004,-7);
    ray([x,.197,z],[0,1,0],.019,1.258);
  }
  if(id===474){
    for(let k=0;k<3;k++){
      const x=.908+(w-.744-.908)*(k+.5)/3;
      flat(x,4.65);flat(x,8.41);
    }
    ray([w*.43,-1,9.926],[0,1,0],.843,.856);
    continue;
  }
  if(id===476){
    const x=w*.503;
    for(const z of [4.61,5.52,7.83,8.98]){
      ray([x,-2,z],[0,1,0],1.278,1.289,-7);
      ray([x,-.683,z],[0,1,0],.111,.703);
      ray([1.281,-.379,z],[1,0,0],.465,.501,-7);
    }
    flat(w*.861,4.628);flat(w*.861,8.681);
    ray([.831,-1,5.316],[0,1,0],1.149,1.154,-7);
    ray([w*.441,-1,10.189],[0,1,0],.467,.481);
    ray([x,-1,3.538],[0,1,0],.513,.666);
    continue;
  }
  if(id===480){
    flat(w*.286,7.78);flat(w*.713,8.581);
    const c=w*.502;
    for(const side of [-1,1]){
      ray([c+.544*side,-1,5.491],[0,1,0],1.101,1.105,-7);
      ray([c+.811*side,-1,6.393],[0,1,0],1.101,1.105,-7);
      ray([c+.503*side,-1,4.971],[0,1,0],.732,.748);
    }
    continue;
  }
  flat(w*.496-.477,7.773);flat(w*.496+.477,8.546);
  const e=sushiEntry,c=(e.left+e.right)*.5;
  assert.ok(Math.abs(x0-e.x)<.001&&Math.abs(y0-e.y)<.001);
  // Four street-facing panes and three on the glazed tile passage wall.
  for(const x of [.636,1.346,2.104,2.773]){
    for(const dx of [-.146,0,.146])for(const z of [1.387,1.963,2.453]){
      ray([x-dx*3,-2.952,z],[dx,1,0],2.995,3.005,-6);
    }
    ray([x,-.092,.802],[0,1,0],.012,.082);
  }
  for(const y of [.442,1.217,2.095]){
    for(const z of [1.33,1.85,2.44])
      ray([c,y,z],[-1,0,0],.631,.635,-6);
    ray([c,y,1.283],[1,0,0],.551,.579);
    ray([c,y,.905],[0,0,-1],.529,.553);
    ray([c,y,1.65],[0,0,1],1.118,1.137);
  }
  // Transom, closed door and an unobstructed approach from street level.
  for(const x of [c-.185,c,c+.183]){
    for(const z of [.754,1.391,1.743,2.122,2.609]){
      ray([x,-1,z],[0,1,0],3.615,3.624,-6);
    }
  }
  for(const y of [.419,1.783,2.377]){
    ray([c,y,1.841],[0,1,0],e.depth-y-.003,e.depth-y+.003,-6);
  }
  for(const x of [.767,2.548])ray([x,.823,1.771],[0,0,-1],.597,.665);
  // Upper bay and two splayed returns. Check the recess behind the glass too.
  const centre=w*.496;
  for(const side of [-1,1]){
    for(const h of [4.761,5.977]){
      ray([centre+side*.427,-2,h],[0,1,0],1.49,1.504,-7);
      ray([centre+side*1.207,-2,h],[0,1,0],1.806,1.834,-7);
      ray([centre+side*.425,-.444,h],[0,1,0],.188,2.008);
    }
    ray([centre+side*.557,-2,4.142],[0,1,0],1.419,1.451);
  }
  // Deliberately pass no world boxes to the local override. The test must
  // exercise the actual blocked and surface entry points before fallback.

  for(const x of [c-.281,c,c+.281]){
    for(let y=.008;y<=e.depth-.28;y+=.078){
      assert.equal(blocked(e.x+x,e.y+y,[],e.floor),false);
      assert.equal(surface(e.x+x,e.y+y,e.floor,0),e.floor);
      assert.equal(sushiBarrier(e.x+x,e.y+y),false);
      stops++;
    }
    assert.equal(blocked(e.x+x,e.y+e.depth-.137,[],e.floor),true);
  }
  for(const [x,y]of [[.204,.279],[2,.075],[e.left+.102,1.382],[e.right-.088,2.088],[.66,-.44],[2.922,-.483],[.097,-.357]])
    assert.equal(blocked(e.x+x,e.y+y,[],e.floor),true);
  assert.equal(sushiBarrier(e.x+1,e.y-1.094),null);
  assert.equal(sushiBarrier(e.x-1,e.y+.117),null);
  assert.equal(sushiLanding(e.x+c,e.y-.001),null);
  assert.equal(sushiLanding(e.x+c,e.y+e.depth+.09),null);
  assert.equal(sushiLanding(e.x+1,e.y+.378),null);
  assert.equal(scene.currentCity.lights.length,2);
}
console.log('Bloor W 474, 476, 480 and 482 passed '+checks+' rays, '+stops+' landing samples and '+triangles+' finite non-degenerate triangles');
