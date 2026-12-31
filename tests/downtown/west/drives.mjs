// Unit-level regression only. The full Campus and Chinatown packets
// still go through the unmodified road audit after assembly.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { caps } from '../../../tools/roads/checks.js';
import { ground } from '../../../src/world/campus/downtown/west/park-survey.js';
import { within, onLot } from '../../../src/world/campus/downtown/west/block-plan.js';
import { solids, grade } from '../../../src/world/campus/downtown/west/plan.js';
const route=JSON.parse(readFileSync(
  new URL('../../../qa/downtown/survey/osm-roads.json',import.meta.url)));
const dark=new Map(ground);
function contains(key,x,y){
  return dark.get(key).some(([outer,...holes])=>
    within(outer,x,y)&&!holes.some(p=>within(p,x,y)));
}
const asphalt=[];
for (let key of ['dark','asphalt'])for(const part of dark.get(key))
  for(const ring of part)asphalt.push(...caps(ring));
assert.deepEqual(asphalt,[]);
const checks=[
  [668.75,-1234.052,'pavers'],     // FORM west passage
  [547.658,-1238.866,'dark'],      // 12086 north limit
  [542.182,-1260.889,'pavers'],    // Gallery Towers alcove
  [651.966,-1264.782,'dark'],      // 44469 lot
  [567.521,-1286.887,'dark'],
  [521.46,-1289.601,'dark'],
];
for(const [x,y,surface] of checks){
  assert.ok(contains(surface,x,y),[x,y,surface].join('/'));
  assert.ok(!solids.some(p=>within(p,x,y)),[x,y,'blocked'].join('/'));
  assert.equal(grade(x,y,.211),.211);
}
let count=0;
for(const id of ['96773679','96773680','407473806','1451242401','1451242403']){
  const [tags,points]=route['w'+id];
  assert.equal(tags.highway,'service');
  for(let i=1;i<points.length;i++){
    const [a,b]=points[i-1],[x,y]=points[i];
    const n=Math.ceil(Math.hypot(x-a,y-b)/.079);
    for(let k=0;k<=n;k++){
      const u=a+(x-a)*k/n,t=b+(y-b)*k/n;
      if(!onLot(u,t))continue;
      assert.ok(contains('dark',u,t)||contains('pavers',u,t),[id,u,t,'pavement'].join('/'));
      assert.ok(!solids.some(p=>within(p,u,t)),[id,u,t,'collision'].join('/'));
      assert.equal(grade(u,t,.211),.211);
      count++;
    }
  }
}
console.log({samples:count,checks:checks.length,caps:asphalt.length});
