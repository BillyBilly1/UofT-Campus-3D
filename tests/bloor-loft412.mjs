// Standalone tests of actual assembled lots in survey coordinates.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {north} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

scene.currentCity={lights:[]};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let checks=0,triangles=0;
for(const id of [410,412]){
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
  function flat(x,z,y,g=-7){
    for(const dx of [-.103,0,.074]){
      ray([x-dx*2,y-2,z],[dx,1,0],1.995,2.005,g);
    }
  }
  if(id===410){
    for(const x of [2.693,3.521,6.515,7.063]){
      for(const z of [5.331,6.214,8.591,9.716]){
        flat(x,z,.138);
        ray([x,.172,z],[0,1,0],.011,1.137);
      }
    }
    // Recess beside the higher brick party wall, not an opening into
    // either ground floor. The horizontal flashing must not cover it.
    ray([.716,-2,6.815],[0,1,0],6.824,6.84);
    ray([.441,1.751,8.681],[1,0,0],.799,.809);
    ray([.441,2.161,8.681],[1,0,0],.885,.899);
    ray([.41,2.183,6.926],[0,0,-1],2.958,3.031);
    ray([4.495,-1,11.512],[0,1,0],.483,.494);
    for(const [x,y,t]of [[7.343,17.412,.713],[5.556,22.172,.712],[6.412,7.128,.139]])
      ray([x,y,row[5]+2],[0,0,-1],1.998-t,2.002-t);
    for(const x of [2.481,3.578,4.493,5.6,6.279]){
      for(const z of [1.674,2.374])flat(x,z,.078,-6);
      ray([x,.212,1.491],[0,1,0],.179,6.403);
    }
    for(const z of [1.271,1.934,2.197])flat(.789,z,.757,-6);
    flat(w-1.093,1.775,.191,-6);
    ray([.194,-1,1.538],[0,1,0],.918,.964);
  }else{
    const d=(w-.406)/9;
    for(const [level,s]of [4.949,7.639].entries()){
      for(let i=0;i<9;i++){
        const x=.203+d*(i+.5),ang=i===7?(level?.562:.434):i===1&&level?.284:0;
        if(!ang){
          flat(x,s+.584,.037);
          ray([x,.121,s+.681],[0,1,0],.021,6.131);
        }else{
          const y=-.034-(d*.5-.023)*Math.tan(ang)+.021/Math.cos(ang);
          for(const z of [s+.272,s+.736,s+1.093])ray([x,-1,z],[0,1,0],1+y-.003,1+y+.003,-7);
        }
      }
    }
    // Empty roof frame, access door, front showroom and return glass.
    const t=row[5]+1.453;
    ray([w*.447,-1,t-.528],[0,1,0],1.427,1.444);
    ray([w*.285,-1,t],[0,1,0],1.408,1.429);
    ray([.741,7.122,row[5]+2],[0,0,-1],1.781,1.787);
    ray([.996,7.119,row[5]+2],[0,0,-1],1.75,1.756);
    for(const z of [.626,1.513,2.274])flat(2.041,z,.96,-6);
    flat(.815,2.698,.96,-6);
    for(const x of [3.796,4.123,4.976,5.432]){
      for(const z of [.788,1.681,2.171])flat(x,z,.064,-6);
      ray([x,.131,1.481],[0,1,0],.072,6.374);
    }
    ray([5.432,-1,.577],[0,1,0],1.024,1.031);
    ray([2.088,.439,1.523],[1,0,0],.886,.94,-6);
    ray([w-.818,-1,1.712],[0,1,0],1.077,1.086,-6);
  }
}
console.log('Bloor W 410 and 412 passed '+checks+' rays and '+triangles+' non-degenerate triangles');
