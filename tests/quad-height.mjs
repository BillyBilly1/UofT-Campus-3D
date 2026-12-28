// Regression for direct lifts alongside high rises. The inactive distance
// cache previously ignored a vertical-only approach to the same window.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
globalThis.window={Toronto:JSON.parse(readFileSync('data/catalogue.js','utf8').split(' = ')[1].trim().slice(0,-1))};
const {District}=await import('../src/engine/streaming/district.js');
for(const zone of ['Campus','Chinatown']){
  const d=new District(zone,{});
  const i=d.meta.far||0;
  d.sites=new Float32Array([9,8,2,0,1,1,64,i,0,9,8,75,0,1,1,64,i,0]);
  d.indexSites();
  d.reach[i]=1;
  // Exercise the production CPU selector. No graphics device needed.
  let uploads=0;
  d.writeInstances=()=>{uploads++;};
  const visit=(z,ground,upper)=>{
    d.updateInstances(9,6,156,z);
    assert.deepEqual([...d.levels],[ground,upper]);
    assert.equal(d.bins[i].length+d.bins[i+d.meta.models].length,2);
  };
  visit(1.7,1,2);
  visit(2,1,2);
  assert.equal(uploads,1);
  visit(40,2,2);
  visit(75,2,1);
  visit(1.7,1,2);
  assert.equal(uploads,4);
  console.log(zone,'upper and lower instance detail follows lift and descent');
}
