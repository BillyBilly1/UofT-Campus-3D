// Standalone tests of actual assembled lots in survey coordinates.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {north} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

scene.currentCity={lights:[]};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let checks=0,triangles=0;
for(const id of [394,398]){
  const row=north.find(r=>r[0]===id);
  assert.equal(row[6],id===394?3:2);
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
  const h=row[5],d=row[4];
  if(id===394){
    const u=.57*w;
    for(const z of [5.214,6.019,8.233,9.212]){
      for(const x of [.713,1.968,3.144,4.523,5.857,7.649,
        u+.838,u+2.208,u+3.481,u+4.642,u+5.531]){
        flat(x,z,.087);
        ray([x,.181,z],[0,1,0],.014,2.23);
      }
      for(const x of [1.208,6.863,u+1.879,u+5.061])flat(x,z,.117);
    }
    // Detail of the opening at The Chulo and the steel and silver doors
    // separated by the splayed glass-block return at Celeb Thai.
    for(const z of [.853,1.514,2.087]){
      flat(2.124,z,.49,-6);
      for(const x of [.739,3.683,4.912,6.762])flat(x,z,.077,-6);
      for(const x of [u+2.653,u+3.83])flat(x,z,.319,-6);
      flat(u+1.604,z,.666,-6);
      flat(w-1.024,z,.396,-6);
    }
    for(const x of [.29,.537,.762,1.019])ray([u+x,-1,1.197],[0,1,0],1+(x-.208)*.652,1.073+(x-.208)*.652);
    // Real depth behind the glass. Dining displays, wall art and lights.
    ray([u+1.536,.731,1.414],[0,1,0],.62,3.846);
    ray([3.722,.164,1.077],[0,1,0],.361,.792);
    ray([1.38,1.329,2.358],[-1,0,0],.944,1.024);
    ray([u+3.266,.449,1.196],[0,1,0],1.16,1.278);
    ray([u+4.451,-1,1.818],[0,1,0],.939,.959);
    for(const [x,y,lo,hi] of [[4.886,4.241,.176,.193],[6.63,10.622,.577,.654],[8.647,3.925,.498,.525],
      [6.531,22.071,.744,.794],[2.568,25.331,.913,.974]])ray([x,y,h+3],[0,0,-1],3-hi,3-lo);
  }else{
    // Two narrow east sashes flank the downpipe. The little horizontal
    // opening above the landing starts higher than the double west sash.
    for(const x of [.982,1.944,6.313,7.751])for(const z of [5.346,6.114]){
      flat(x,z,.152);
      ray([x,.223,z],[0,1,0],.019,1.047);
    }
    flat(4.011,6.061,.152);flat(4.544,6.065,.152);
    ray([4.238,-1,5.18],[0,1,0],.991,1.013);
    for(const z of [1.963,2.362,2.734]){
      for(const x of [3.912,4.467])flat(x,z,.204,-6);
      for(const x of [1.328,2.221])flat(x,z,.119,-6);
      for(const x of [6.265,7.268])flat(x,z,-.45,-6);
    }
    for(const x of [3.731,4.274,4.816]){
      for(let j=0;j<5;j++){
        const y=-2.56+j*.285,t=1.86-.175-(j+1)*.171;
        ray([x,y,1.86],[0,0,-1],t-.003,t+.003);
      }
      for(const y of [-1.106,-.603,-.245])ray([x,y,1.842],[0,0,-1],.808,.816);
    }
    ray([4.274,-3.489,2.123],[0,1,0],3.689,3.701,-6);
    for(const q of [-1,1]){
      ray([4.274,-.711,2.006],[q,0,0],.842,.897);
      ray([4.274,-1.924,1.109],[q,0,0],.849,.892);
    }
    ray([4.411,.347,1.12],[0,1,0],1.593,1.668);
    for(const y of [2.105,5.012])ray([-1.616,y,2.401],[1,0,0],1.759,1.766,-6);
    for(const y of [2.233,4.621,d-8.01,d-4.988,d-2.167])ray([-1.616,y,5.317],[1,0,0],1.765,1.772,-7);
    ray([-1.616,7.704,1.983],[1,0,0],1.669,1.676,-6);
    for(const [x,h] of [[-.769,.246],[-.512,.412],[-.114,.578]])ray([x,7.526,1.617],[0,0,-1],1.613-h,1.621-h);
    ray([-2,7.581,3.012],[1,0,0],.88,.917);
    ray([-2,7.408,3.783],[1,0,0],1.349,1.417);
    // Cross-ridge, lower rear ridge, flue, louvred cowl and flat return.
    for(const [x,y,lo,hi] of [[3.981,5.479,2.286,2.336],[4.449,11.163,1.986,2.041],[.701,3.758,2.631,2.681],
      [4.268,1.711,1.442,1.511],[3.801,13.841,.012,.041]])ray([x,y,h+3],[0,0,-1],3-hi,3-lo);
  }
}
console.log('Bloor W 394 and 398 passed '+checks+' rays and '+triangles+' non-degenerate triangles');
