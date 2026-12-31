// Independent clear controls beside the solid wall witnesses used by motion.js.
import assert from 'node:assert/strict';
import {parkPassage} from '../src/simulation/campus/quad-park.js';
import {origin,angle} from '../src/simulation/campus/legislature.js';
import {westPassage} from '../src/simulation/campus/quad-west.js';
import {gageLanding,fellows} from '../src/simulation/campus/gage.js';
import {axisBlocked,inside} from '../src/simulation/campus/axis.js';
import {yongeBlocked,yongeSurface} from '../src/simulation/campus/yonge.js';
import {city} from '../src/world/campus/buildings/yonge-returns/plan.js';
import {paving} from '../src/world/campus/buildings/yonge-returns/surface-plan.js';
import {fitted} from '../src/world/campus/buildings/yonge-returns/fitted.js';

const local=(u,v)=>[origin[0]+Math.cos(angle)*u-Math.sin(angle)*v,
  origin[1]+Math.sin(angle)*u+Math.cos(angle)*v];
let n=0;
for(const east of [true,false]) for(const sign of [1,-1]){
  const q=east?5.483:6.658;
  const blocked=(u,v)=>parkPassage(...local(east?75.19-u:-73+u,36.79+sign*v));
  assert(blocked(q-.19,2.257));
  for(let k=0;k<31;k++){
    assert.equal(blocked(q-.32,k*.05),false);
    assert.equal(blocked(2,k*.15),false);
    n+=2;
  }
  if(!east)for(let k=0;k<57;k++)assert.equal(blocked(5.86,k*.092),false);
}
for(const sign of [1,-1]){
  assert(westPassage(355.96,464.382+sign*1.361));
  assert.equal(westPassage(355.96,464.382+sign*.74),false);
  const {x,y,c,s}=fellows;
  const approach=(u,t)=>gageLanding(x+c*u+s*t,y+s*u-c*t);
  assert(approach(sign*1.608,.04)<0);
  assert(approach(sign*1.28,.04)>0);
  assert(approach(sign*1.608,.55)>0);
}
for(let j=0;j<8;j++){
  const y=-1226+3.5*(j-3.5);
  assert(axisBlocked(1018.96,y));
  if(j<7)assert(!axisBlocked(1018.96,y+1.75));
}
const trees=city.filter(o=>['08446561','08446563','08446565'].includes(o[4]));
assert.equal(trees.length,3);
for(const [x,y]of trees){
  assert(fitted.soil.some(loop=>inside(x,y,loop,0)));
  assert(!paving.some(([,ring])=>inside(x,y,ring,0)));
  assert(paving.some(([kind,ring])=>!kind&&inside(x,y+1.12,ring,0)));
  assert(fitted.rims.some(([a,b,z])=>z===.292&&Math.hypot(x-a[0],y-a[1])<1.1));
}
for(const [x,y]of [[1690.197921,-833.492137],[1690.185402,-832.953323]]){
  assert(!yongeBlocked(x,y),'Kerr Hall tilted pavement transition');
  assert(Math.abs(yongeSurface(x,y)-.184)<.0001,'Kerr soil level');
}
assert(yongeBlocked(1690.79,-832.76));
console.log('Street entry piers, passage and tree wells',n,'portico probes');

await import('./road-bank.mjs');
