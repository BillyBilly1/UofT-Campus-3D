import {northGrade,pavementHeight,northRoads,sectionAt} from '../src/simulation/spadina.js';
import {routeEdges,onFlowerWalk,pathLevel} from '../src/simulation/campus/flower-route.js';
import assert from 'node:assert/strict';
const road=northRoads.find(o=>o.name==='Walmer Circle');
assert.equal(northGrade(-1.34427,952.91184),.188);
let samples=0;
for(let i=1;i<routeEdges.length;i++)for(let j=-8;j<=8;j++){
  const a=routeEdges[i-1](j*.1),b=routeEdges[i](j*.1);
  for(let k=0;k<=60;k++){
    const x=a[0]+(b[0]-a[0])*k/60,y=a[1]+(b[1]-a[1])*k/60;
    assert(onFlowerWalk(x,y));assert.equal(northGrade(x,y),pathLevel);samples++;
  }
}
for(let k=0;k<250;k++){
 const y=942+k*.1,[c,r,w]=sectionAt(road,y);
 for(let s=-.23;s<.5;s+=.02)assert.equal(pavementHeight(northRoads,c-r-w-s,y),.145);
 assert.equal(northGrade(c,y),.002);
}
assert(!onFlowerWalk(-14.1,954.19));
console.log('44 Walmer',samples,'approach samples plus 250 pavement sections');
