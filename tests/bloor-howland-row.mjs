// Standalone tests of actual assembled lots in survey coordinates.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {north} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {buildLot} from '../src/world/campus/buildings/bloor-annex/masonry.js';

scene.currentCity={lights:[]};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let checks=0,triangles=0;
for(const id of [450,454,456,460,468]){
  const row=north.find(r=>r[0]===id);
  assert.equal(row[6],3);
  const w=row[2]-row[1]-.012,x0=row[1]+.006,y0=row[3];
  const first=scene.v.length;
  buildLot(row,1);
  const tris=[];
  let upperFaces=0;
  function point(j){
    const {x,y,z}=scene.v[j].p;
    return new V(x-x0,y-y0,z);
  }
  for(let j=first;j<scene.v.length;j+=3){
    const a=point(j),e=point(j+1).sub(a),f=point(j+2).sub(a);
    const area=e.cross(f).len();
    // Existing shopfront text includes tiny glyph fragments below the upper wall.
    const minArea=a.z<3.864?0:1e-8;
    assert.ok(Number.isFinite(area)&&area>minArea,id+' triangle '+j);
    tris.push([a,e,f,scene.v[j].gloss]);
    if(a.z>3.91&&a.y<-.055){
      assert.ok(a.x>-.01&&a.x<w+.01,id+' element over party wall at '+a.x);
      upperFaces++;
    }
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
  function window(x,z,y=.16,glass=-7){
    for(const dx of [-.064,0,.064])ray([x-dx*3,y-3,z],[dx,1,0],2.997,3.003,glass);
    ray([x,y+.028,z],[0,1,0],.015,2.84);
  }
  assert.ok(upperFaces>300,id+' lost upper trim');
  if(id===450){
    for(const f of [.312,.701]){
      window(f*w,4.66);
      window(f*w,7.814);
      // The shallow arched head rises in the middle.
      ray([f*w,-1,6.312],[0,1,0],1.037,1.041);
      ray([f*w+.48,-1,6.312],[0,1,0],.939,.954);
      ray([f*w,-1,7.175],[0,1,0],.828,.842);
    }
    ray([w*.507,-1,4.87],[0,1,0],.999,1.001);
    ray([w*.5,-1,4.007],[0,1,0],.849,.902);
  }else if(id===454||id===456){
    const eva=id===454;
    for(const f of eva?[.289,.7125]:[.328,.711]){
      window(f*w+.164,4.542,eva?.184:.118);
      window(f*w-.146,7.619);
      ray([f*w,-1,10.272],[0,1,0],.614,.618);
    }
    if(eva)ray([w*.503,-1,4.482],[0,1,0],.899,.961);
  }else{
    for(const f of id===468?[.478]:[.233,.731]){
      const c=f*w;
      for(const j of [-1,0,1]){
        window(c+j*.831,4.787);
        window(c+j*.831,7.58);
      }
      for(const j of [-1,1]){
        ray([c+j*.4153,-1,5.15],[0,1,0],.895,.922);
        ray([c+j*.4153,-1,8.16],[0,1,0],.895,.922);
      }
    }
    for(const x of id===468?[.638,w-.523]:[w*.482,w-.581]){
      ray([x,-1,8.336],[0,1,0],.941,.95);
      ray([x,-1,9.319],[0,1,0],.917,.925);
    }
  }
}
console.log(checks+' rays, '+triangles+' non-degenerate triangles across Bloor 450, 454, 456, 460 and 468');
