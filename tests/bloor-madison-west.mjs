// Survey coordinates. Ray lengths in metres from a point on the street.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {bloorStair} from '../src/simulation/campus/bloor-stairs.js';
import {scene} from '../src/engine/geometry/context.js';
import {crossFront} from '../src/world/campus/buildings/bloor/cross-front.js';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';

scene.currentCity={lights:[]};
const id=-307222160;
crossFront(...backs.find(row=>row[0]===id));
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
let checks=0,triangles=0;
const tris=[];
for(let j=0;j<scene.v.length;j+=3){
  const a=scene.v[j].p,e=scene.v[j+1].p.sub(a),f=scene.v[j+2].p.sub(a);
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

const view=(x,y,z,d,t=.003,g=0)=>ray([x+3,y,z],[-1,0,0],3+d-t,3+d+t,g);
for(const [x,y]of [[204.82,730.39],[204.79,740.42]]){
  const pub=x<204.81;
  for(const u of [1.852,2.699]){
    for(const z of [2.377,3.132,3.778])view(x,y+u,z,.146,.004,-6);
    for(const z of [5.697,6.41,7.05])view(x,y+u,z,.146,.004,-7);
    ray([x-.17,y+u,6.131],[-1,0,0],.024,.898);
  }
  view(x,y+5.477,6.033,.146,.004,-7);
  const axis=pub?3.77:3.81,width=pub?3.508:3.188,n=pub?5:4;
  for(let j=0;j<n;j++)for(const z of [9.563,9.772])view(x,y+axis+width*((j+.5)/n-.5),z,.146,.004,-7);
  view(x,y+axis,11.482,0,.092);
}
for(const y of [745.267,745.582,746.27]){
  for(let j=0;j<8;j++){
    const x=207.17-(j+.5)*.2975,t=3-(.16+.165*(j+1));
    ray([x,y,3],[0,0,-1],t-.003,t+.003);
    assert.ok(Math.abs(bloorStair(x,y)-(3-t))<.0001);
  }
  assert.ok(Math.abs(bloorStair(204.49,y)-1.48)<.0001);
  assert.equal(bloorStair(203.972,y),-1);
  ray([204.49,y,3],[0,0,-1],1.518,1.522);
  ray([209.735,y,1.475],[-1,0,0],3.651,5.919);
}
for(const y of [739.161,741.942,749.122,757.537,763.122])assert.equal(bloorStair(209.4,y),-1);
for(const y of [744.269,746.819])assert.equal(bloorStair(205.19,y),-1);
view(204.79,746.046,2.862,.803,.008,-6);
view(204.79,745.972,3.931,-1.566,.106);
const x=204.47,y=750.34;
for(const [u,h,depth,g]of [[3.826,2.419,.146,-6],[4.263,3.853,.146,-6],[4.391,6.127,-.431,-7],
  [4.233,9.391,-.367,-7],[3.712,9.06,-.367,-7],[11.127,2.451,.146,-6],[11.771,3.949,.146,-6]]){
  view(x,y+u,h,depth,.004,g);
  ray([x-depth-.026,y+u,h],[-1,0,0],.024,1.421);
}
for(const u of [11.744,12.033])for(const h of [5.748,6.338,8.469,9.01])
  view(x,y+u,h,.152-1.622*Math.cos(Math.PI/8)+.146,.005,-7);
// Cross the nine fine bars and then shoot between them to ensure
// that the arch is still glazed, rather than a closed gable panel.
for(let k=-4;k<=4;k++){
  const u=4.0965+k*.284;
  view(x,y+u,9.161,-.471,.003);
  view(x,y+u+.084,9.161,-.367,.004,-7);
}
for(const u of [.263,2.211])view(x,y+u,3.52,-1.37,.034);
ray([204.318,762.237,16],[0,0,-1],1.16,1.18);
ray([205.441,751.891,12],[0,0,-1],5.996,7.972);
ray([164,752.421,6.866],[1,0,0],6.533,6.912);
console.log('Madison 12–18 passed '+checks+' rays and '+triangles+' non-degenerate triangles');
