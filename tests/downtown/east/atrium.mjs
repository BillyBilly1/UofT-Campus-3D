import { strict as assert } from 'node:assert';
import {hall,southFin,eastFin,faceRing,atriumRoof,abscissa,ordinate} from '../../../src/world/campus/downtown/east/atrium-plan.js';
import {inside} from '../../../src/world/campus/downtown/east/navigation.js';
import {precinctBlocked} from '../../../src/world/campus/downtown/east/precinct-plan.js';
const area=p=>p.reduce((a,[x,y],i)=>{
  const [u,v]=p[(i+1)%p.length];
  return a+((x-1425)*(v+1129)-(y+1129)*(u-1425))*.5;
},0);
const net=area(hall)+area(eastFin)+area(southFin);
assert.ok(Math.abs(net-area(faceRing))<.002);
assert.ok(Math.abs(net-171.6924035)<.0004);
assert.ok(Math.abs(area(hall)-145.063759)<.002);
let occupied=0,windows=0,min=100,max=0,step=0;
for(let j=0;j<=292;j++){
  const y=-1139.26+j*.069;
  let prev;
  for(let k=0;k<=315;k++){
    const x=1414.89+k*.067;
    if(!inside(x,y,faceRing)){prev=undefined;continue}
    assert.ok(precinctBlocked(x,y,.218),[x,y]);
    occupied++;
    if(!inside(x,y,hall)){prev=undefined;continue}
    const h=atriumRoof(x,y);
    assert.ok(Number.isFinite(h));windows++;min=Math.min(min,h);max=Math.max(max,h);
    if(prev)step=Math.max(step,Math.abs(prev-h));prev=h;
    assert.ok(Math.abs(x-1425-(abscissa([x,y])+ordinate([x,y]))*Math.SQRT1_2)<.000001);
  }
}
assert.ok(step<.099&&max<12.66&&min>9.34,{min,max,step});
const probe=[[1435.47,-1140.419],[1434.256,-1134.621],[1431.637,-1136.259],[1430.994,-1135.832],[1437.213,-1132.722],[1421.427,-1141.277]];
for(const [x,y]of probe)assert.ok(!precinctBlocked(x,y,.215),[x,y]);
console.log({net,occupied,windows,min,max,step});
