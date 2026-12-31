import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {brunswickPark} from '../src/world/campus/buildings/bloor-annex/brunswick-park.js';
import {load} from './access-audit.mjs';

const {pass,height}=load('Campus');
scene.currentCity={lights:[]};
brunswickPark();
const faces=[];
for(let i=0;i<scene.v.length;i+=3){
  const a=scene.v[i].p,b=scene.v[i+1].p,c=scene.v[i+2].p;
  const v=b.sub(a),w=c.sub(a),n=v.cross(w);
  assert(Number.isFinite(n.len())&&n.len()>0,'invalid triangle '+i);
  if(Math.abs(n.z)>1e-10)faces.push([a,v,w,n.z]);
}
let rays=0,count=0;
function testDeck(x,y,z){
  let top=-Infinity;
  for(const [a,u,v,d]of faces){
    const r=((x-a.x)*v.y-(y-a.y)*v.x)/d;
    if(r<0||r>1)continue;
    const s=(u.x*(y-a.y)-u.y*(x-a.x))/d;
    if(s>=0&&r+s<=1)top=Math.max(top,a.z+r*u.z+s*v.z);
  }
  assert(Math.abs(top-z)<.0001&&Math.abs(height(x,y)-z)<.0001&&pass(x,y),'deck '+[x,y,z,top,height(x,y)]);
  rays++;
}
for(let i=0;i<35;i++)testDeck(-174.234+(i+.5)*4.44/35,642.893,.573);
for(let i=0;i<43;i++){
  const t=(i+.5)/43;
  testDeck(-170.492,643.655+t*5.357,.573-.387*t);
}
testDeck(-188.693,643.257,.216);
for(const [x,y0,y1]of [[-175.94,639.92,666],[-185.345,639.92,666],
  [-170.49,640.14,649.09],[-170.09,640.14,649.09],[-170.871,640.14,649.09]]){
  let prev=height(x,y0);
  for(let y=y0;y<y1;y+=.02){
    assert(pass(x,y)&&Math.abs(height(x,y)-prev)<.06,'walk '+[x,y,prev,height(x,y)]);
    prev=height(x,y);count++;
  }
}
for(const [x,y]of [[-172,639.756],[-174.317,642.673],[-174.43,644.55],[-188.19,644.92],
  [-173.055,645.035],[-172.052,647.12],[-174.47,657.69],[-171.988,657.69],[-191.12,642.1],
  [-171.218,654.643],[-188.435,652.217],[-172.756,664.21]]){
  assert(!pass(x,y),'obstruction '+[x,y]);count++;
}
console.log(scene.v.length/3+' triangles, '+rays+' vertical rays, '+count+' path and obstacle samples');
