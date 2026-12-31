import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {corridor} from '../src/world/spadina/corridor.js';
import {linkFloor,linkRoads,rails} from '../src/simulation/spadina-corridor.js';
import {sectionAt} from '../src/simulation/spadina.js';

prepare('Campus');
beginDistrict();
corridor();
const y=-749.2611;
const [c,r]=sectionAt(linkRoads[0],y);
const masts=scene.groups.filter(([name])=>name.startsWith('Kensington / span and mast '));
assert(masts.length>=18);
const group=masts.find(([name])=>name.endsWith(' '+y));
assert(group,'Baldwin span missing');
const limit=scene.groups[scene.groups.indexOf(group)+1][1];
const points=[];
for(let i=group[1];i<limit;i++)points.push(scene.v.at(i).p);
const solid=(x,y)=>scene.obstacles.some(o=>o.left<=x&&x<=o.right&&o.bottom<=y&&y<=o.top);
for(const x of [c-r-.75,c+r+.75]){
  assert(solid(x,y),'missing collision');
  assert(points.some(p=>p.z<.15&&Math.hypot(p.x-x,p.y-y)<.15));
  for(const d of [0,.33,.55])for(let j=0;j<24;j++){
    const a=j*Math.PI/12,u=x+d*Math.cos(a),v=y+d*Math.sin(a);
    assert(linkFloor(u,v)>.1,'mast over live asphalt '+[u,v]);
  }
}
assert(!solid(162.2719,-742.95),'old collision across the Baldwin return');
for(const x of sectionAt({points:rails},y).slice(0,2)){
  assert(points.some(p=>Math.hypot(p.x-x,p.y-y,p.z-5.74)<.028),'detached contact wire');
}
console.log('Baldwin poles, boxes and both 510 contact wires',{spans:masts.length,y});
