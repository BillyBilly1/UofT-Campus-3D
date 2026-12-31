// The original short streets had four temporary work fences. A connected
// Campus must permit a continuous crossing of each old limit, including
// both sides of the rise to the new city datum.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {load} from './access-audit.mjs';
import {playable,blocked} from '../src/simulation/campus/scene.js';
// In a staged tree the downtown sources can exist before the Campus
// loads them. Follow the active district, not the presence of its files.
const integrated=readFileSync('src/simulation/campus/scene.js','utf8').includes('./downtown/streets.js');
const {sim,height}=load('Campus');
const crossings=[
  ['D’Arcy E',575.95,-852.806,1,0],
  ['Baldwin E',539.211,-740.467,1,0],
  ['Beverley S',500.329,-908.204,0,-1],
  ['Beverley N',497.719,-715.606,0,1],
];
let samples=0;
const failures=[];
for(const [road,x,y,dx,dy] of crossings) {
  if(!integrated) {
    assert(playable(x-dx,y-dy));
    assert(!playable(x+dx,y+dy),'old map no longer ends at '+road);
  }
  for(const f of [-1.26,0,1.26]) {
    let previous=height(x-3*dx-f*dy,y-3*dy+f*dx,.12);
    const last=integrated?320:-5;
    for(let i=-30;i<=last;++i){
      const u=x+i*.1*dx-f*dy,v=y+i*.1*dy+f*dx,z=height(u,v,previous);
      const type=!playable(u,v)?'outside':
        blocked(u,v,sim.sim.boxes,previous)?'blocked':
        !Number.isFinite(z)||z<-.03||z>.2||Math.abs(z-previous)>.035?'grade':null;
      if(type)failures.push({road,type,x:u,y:v,z,previous});
      previous=z;
      samples++;
    }
  }
}
if(failures.length) {
  const first=failures.filter(({road,type},i)=>failures.findIndex(e=>e.road===road&&e.type===type)===i);
  assert.fail('Old works boundary cuts a connected street '+JSON.stringify({samples,conflicts:failures.length,first}));
}
console.log({integrated,approaches:crossings.length,samples});
