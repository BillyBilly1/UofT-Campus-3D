// Standalone survey-space checks. No district rebuild or graphics device.
// Browser route tests cover the assembled road, neighbours and street trees.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {supply} from '../src/engine/geometry/input.js';
import {crossFront} from '../src/world/campus/buildings/bloor/cross-front.js';
import {forecourt} from '../src/world/campus/buildings/bloor/porch-gardens.js';
import {beyond} from '../src/world/campus/buildings/bloor/deeper.js';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';
import {fleet} from '../src/world/campus/buildings/assets.js';
import {junctions} from '../src/simulation/campus/bloor-road.js';

scene.sourceDir='Campus';
scene.currentCity={lights:[]};
const file=name=>readFileSync(new URL('../assets/'+name,import.meta.url));
scene.tiles=file('Campus/materials.txt').toString().trim().split(/\s+/);
scene.tiles.forEach((name,i)=>scene.ids[name]=i);
supply('autos.mesh',file('autos.mesh'));
const avenue=junctions.find(j=>j.north==='Brunswick Ave');
assert.ok(avenue.y+avenue.length>764.59); // past the northern turret
assert.equal(avenue.southLength,111);

const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let hits=0;
function geometry(rows,ids,index){
  const off=scene.v.length;
  for(const id of ids){
    const row=rows.find(r=>r[0]===id);
    crossFront(...row);
    forecourt(id);
  }
  let origin=new V(),right=new V(1,0,0);
  if(index!==undefined){
    const ring=rows.find(r=>r[0]===ids[0])[2];
    origin=new V(...ring[index]);
    right=new V(...ring[index+1]).sub(origin).unit();
  }
  const inside=new V(-right.y,right.x,0),tris=[];
  function point(j){
    const d=scene.v[j].p.clone().sub(origin);
    return new V(dot(d,right),dot(d,inside),d.z);
  }
  for(let j=off;j<scene.v.length;j+=3){
    const a=point(j),e=point(j+1).sub(a),f=point(j+2).sub(a);
    const area=e.cross(f).len();
    assert.ok(Number.isFinite(area)&&area>1e-8,ids+' bad triangle '+j);
    tris.push([a,e,f,scene.v[j].gloss]);
  }
  function ray(from,aim,lo,hi,glass=false){
    const o=new V(...from),dir=new V(...aim);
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
    const info=ids+' from '+from+' along '+aim+' hit '+depth+' material '+material;
    assert.ok(depth>=lo&&depth<=hi,info+' expected '+lo+'..'+hi);
    if(glass)assert.ok(material===-6||material===-7,info+' expected glass');
    hits++;
  }
  function window(x,z,y=.127){
    for(const tilt of [-.063,0,.063]){
      ray([x-tilt*4,y-4,z],[tilt,1,0],3.995,4.005,true);
      ray([x,y+.017,z],[tilt,1,0],.035,.89);
    }
  }
  function roof(x,y,lo,hi){ray([x,y,15],[0,0,-1],15-hi,15-lo)}
  return {ray,window,roof};
}
{
  const {ray,window,roof}=geometry(beyond,[357584],5);
  window(4.612,1.749);window(10.983,1.87);window(1.883,4.706,-.503);
  window(5.863,7.977);window(7.88,7.852);
  ray([1.157,-4.2,2.193],[0,1,0],4.596,4.673);
  ray([7.676,-4.2,2.122],[0,1,0],4.596,4.673);
  roof(6.876,.11,10.803,11.026);roof(5.509,.13,9.69,9.84);
  roof(2.481,.759,8.658,8.914);roof(10.871,.754,8.658,8.914);
  roof(4.164,5.651,9.81,10.167);
  // The crest has two separately coped, pointed piers. Look above the
  // rectangular window heads, and at the roof cut below each arch.
  for(const x of [4.856,8.900])roof(x,.027,10.282,10.383);
  for(const x of [5.864,7.886]){
    window(x,8.818);
    ray([x,-4.108,6.861],[0,1,0],4.102,4.114);
  }
}
{
  const {ray,window,roof}=geometry(beyond,[357581],2);
  window(3.327,2.352);window(3.364,4.806);window(7.233,5.034,-.295);
  window(10.925,5.276,-.011);window(7.454,7.494,-.549);
  for(const [x,y,z]of [[2.776,-1.512,3.651],[9.472,-1.55,3.706]]){
    ray([x,y,2.317],[0,0,1],z-2.328,z-2.305);
    ray([x,y,5.316],[0,0,-1],5.316-z-.251,5.316-z-.218);
  }
  roof(3.401,.17,9.632,9.83);roof(7.199,.2,9.62,9.83);
  roof(5.187,6.265,9.418,9.71);
}
{
  const {window,roof,ray}=geometry(beyond,[357594],4);
  window(1.922,5.017);window(4.624,5.319);window(8.762,5.022,-.621);
  for(const x of [8.673,9.212])window(x,7.92,1.016-1.849*Math.cos(Math.PI/8)+.127);
  // The main hipped roof used to clip the sill of the south-facing cant.
  // Probe the actual diagonal plane from above the eave and at both sides.
  const offset=(1.849*Math.cos(Math.PI/8)-.127)*Math.SQRT2;
  for(const x of [7.730,7.811,7.925])window(x,7.645,1.016-offset-(x-8.929));
  ray([8.929,-3.65,7.852],[0,1,0],2.866,3.142);
  roof(8.929,1.016,12.064,12.488);roof(8.034,1.047,10.565,11.122);
  roof(3.172,.297,11.084,11.297);
  ray([5.271,-1.312,2.339],[0,0,1],1.311,1.441);
  roof(5.245,-1.534,4.292,4.589);
}
{
  const {ray,roof}=geometry(backs,[137826,138375,138373,138370]);
  const g={high:[],low:[],placements:[]};fleet(g);
  assert.equal(g.placements.length,12);
  for(const {origin:{x,y}}of g.placements){
    assert.ok(scene.obstacles.some(b=>x>b.left&&x<b.right&&y>b.bottom&&y<b.top));
    assert.ok(y<575.76);
  }
  for(const b of scene.obstacles)assert.ok(b.top<577.54||b.bottom>580.723);
  for(const z of [.475,1.107,1.612,2.054]){
    for(const y of [577.59,579.18,580.625])ray([-187.52,y,z],[-1,0,0],64.48,Infinity);
    for(const x of [-222.98,-222.17,-221.313])ray([x,579.18,z],[0,1,0],11.72,Infinity);
    ray([-188.396,585.265,z],[-1,0,0],5.013,5.812);
  }
  roof(-241.321,566.249,3.801,3.946);roof(-240.644,571.387,3.191,3.27);
  roof(-211.291,579.256,.145,.168);roof(-224.17,574.816,.159,.242);
}
console.log(hits+' front-facing rays at Brunswick 292, 296 and 324–334, 12 parked vehicles with collision');
