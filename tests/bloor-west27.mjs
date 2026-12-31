// Standalone tests of actual assembled lots in survey coordinates.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {south} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

scene.currentCity={lights:[]};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let checks=0,triangles=0;
for(const id of [463,519,525]){
  const row=south.find(r=>r[0]===id);
  assert.equal(row[6],id===463?2:3);
  const w=row[2]-row[1]-.012,x0=row[2]-.006,y0=row[3];
  const first=scene.v.length;
  const lights=scene.currentCity.lights.length;
  buildLot(row,-1);
  {
    const sources=scene.currentCity.lights.slice(lights);
    assert.equal(sources.length,id===525?2:1);
    for(const {bulb} of sources){
      assert.ok(bulb.x<x0&&bulb.x>x0-w&&bulb.y<y0&&bulb.y>y0-6.5);
      assert.ok(bulb.z>2.25&&bulb.z<2.95);
    }
  }
  const tris=[];
  function point(j){
    const {x,y,z}=scene.v[j].p;
    return new V(x0-x,y0-y,z);
  }
  for(let j=first;j<scene.v.length;j+=3){
    const a=point(j),e=point(j+1).sub(a),f=point(j+2).sub(a);
    const area=e.cross(f).len();
    assert.ok(Number.isFinite(area)&&area>1e-8,id+' triangle '+j);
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
  function window(x,z,y=.123,glass=-7,back=2.012){
    for(const dx of [-.064,0,.064])ray([x-dx*3,y-3,z],[dx,1,0],2.997,3.003,glass);
    ray([x,y+.028,z],[0,1,0],.015,back);
  }

  if(id===463){
    for(const z of [4.861,5.617]){
      for(const x of [1.526,2.071])window(x,z,-.264);
      for(const x of [3.867,4.795])window(x,z);
    }
    ray([.96,-1,4.861],[0,1,0],.979,.995,-7);
    for(const x of [2.4,2.73,3.728,4.604])window(x,1.779,.062,-6,5);
    window(1.080192,1.433,.975,-6,6);
    ray([5.456,-1,1.711],[0,1,0],1.112,1.116,-6);
    ray([5.456,.116,1.711],[0,1,0],.016,.024);
    ray([6.012,-1,1.622],[0,1,0],.796,.808);
    ray([1.051,.47,1.771],[1,0,0],.738,.742,-6);
  }
  if(id===525){
    for(const z of [4.57,5.67,7.422,8.43]){
      for(const x of [1.388,1.92,4.357,4.805])window(x,z);
      for(const y of [2.154,2.5,4.666,5.012])ray([w+1,y,z],[-1,0,0],1.12,1.126,-7);
    }
    for(const x of [2.71,3.94])window(x,1.584,.057,-6,7.74);
    window(4.854696,1.838,1.154,-6,6.64);
    ray([4.811,.587,1.428],[-1,0,0],.576,.582,-6);
    ray([w+1,1.481,1.214],[-1,0,0],1.046,1.052,-6);
    ray([5.978,-1,1.712],[0,1,0],.925,.943);
    ray([2.633,.155,1.183],[0,1,0],.19,.56);
    ray([2.5,1.24,1.782],[-1,0,0],.84,.94);
  }
  if(id===519){
    for(const x of [.654,1.318,1.968,2.512]){
      for(const z of [4.53,5.776])window(x,z,.119,-7,3.14);
    }
    window(4.114,4.796);
    for(const x of [1.416,3.609])window(x,8.435);
    ray([1.212,.144,4.667],[0,1,0],.439,.447);
    ray([.769,.948,.74],[0,1,0],.063,.068);
  }
}
console.log('West 463, 519 and 525',triangles,'triangles,',checks,'rays');
