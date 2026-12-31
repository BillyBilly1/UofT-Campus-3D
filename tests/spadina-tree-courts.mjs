import {sectionAt} from '../src/simulation/spadina.js';
import {linkRoads} from '../src/simulation/spadina-corridor.js';
import assert from 'node:assert/strict';
import {frontageTrees} from '../src/world/spadina/corridor.js';
import {beverleyTrees} from '../src/world/spadina/beverley-verge.js';
import {beverleyDoors} from '../src/world/campus/spadina-link/beverley-plan.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {load} from './access-audit.mjs';
const {pass,height}=load('Campus');
const failures=[];
for(const [x,y] of [...frontageTrees,...beverleyTrees]){
 if(pass(x,y))failures.push([x,y,'trunk']);
}
for(const [x,y] of frontageTrees){
 const d=o=>Math.hypot(o.x-x,o.y-y);
 const door=linkEntries.reduce((l,r)=>d(l)<d(r)?l:r);
 if(d(door)<1.1||!pass(door.x,door.y)||Math.abs(height(x,y)-.152)>.026)failures.push([x,y,door.id]);
}
for(const [x,y] of beverleyTrees)for(const door of beverleyDoors){
 const {a,b,s,at,width}=door,[u,v]=at(s,0);
 const road=Math.abs(a)>.707 ? linkRoads[v< -807?10:u>352?12:8] : linkRoads[11];
 const [c,r,t]=sectionAt(road,road.north?v:u);
 const d=(Math.abs(c-(road.north?u:v))-r-t)/Math.max(Math.abs(a),Math.abs(b))+.043;
 const along=(x-u)*b-(y-v)*a, offset=(x-u)*a+(y-v)*b;
 if(along>=-.35&&along<=Math.min(18,Math.max(d,door.out)+1.12)&&Math.abs(offset)<width/2+.49)failures.push([x,y,door.no,along,offset]);
}
console.log('Trees',frontageTrees.length+beverleyTrees.length,'doors',beverleyDoors.length, 'conflicts',failures.length);
if(failures.length)console.log(JSON.stringify(failures));
assert.equal(failures.length,0);
