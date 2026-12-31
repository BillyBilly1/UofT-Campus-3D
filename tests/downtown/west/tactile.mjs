// High-detail supports and orientation of the 50 McCaul sculpture.
import {strict as assert} from 'node:assert';
import {readFileSync as read} from 'node:fs';
import {scene} from '../../../src/engine/geometry/context.js';
import {supply} from '../../../src/engine/geometry/input.js';
import {beginDistrict} from '../../../src/world/campus/core/district.js';
import {localForm,formAxis} from '../../../src/world/campus/downtown/west/form-plan.js';
import {entrance50} from '../../../src/world/campus/downtown/west/form-entry.js';
import {terraces} from '../../../src/world/campus/downtown/west/form-terrace.js';
for(const f of ['Campus/materials.txt','Campus/pbr/layers.tsv','type.mesh','autos.mesh'])
  supply(f,read('assets/'+f));
beginDistrict();
entrance50();
const front=new Set([0xf6f7f9,0xe9ecf4,0xe9edf3,0xf7f5f3,0xe5ecf5,0xf8f5f3]);
const normal=[];let rear=0;
for(let j=0;j<scene.v.length;j+=3){
  const {p,n,rgb}=scene.v[j];
  const [x,t]=localForm(p.x,p.y);
  if(x<22.283||x>22.883||t<28.198||t>29.978||p.z<.399)continue;
  const east=n.x*formAxis[0]+n.y*formAxis[1];
  if(front.has(rgb))normal.push(east);
  if(rgb===0x829da4){assert.ok(east<-.6,'back of numeral');rear++;}
}
assert.equal(normal.length,90,'folded plates of 5, Ø and slash');
assert.ok(normal.every(v=>v>.9),'fronts must face McCaul '+normal.filter(v=>v<=.9));
assert.equal(rear,90);
const before=scene.v.length;
terraces();
// Four rubber shoes per seat. The supports meet the pavers, the elevated
// timber deck or the wooden side terrace respectively.
const bases=[37.578,34.286+.052,3.275+.044];
const shoes=bases.map(()=>0);
for(let j=before;j<scene.v.length;j+=3){
  const {p,rgb,n}=scene.v[j];
  if(rgb!==0x45484b||n.z>-.9)continue;
  const i=bases.findIndex(z=>p.z-z<=.0001&&p.z-z>-.011);
  assert.ok(i>=0,'foot '+p.z);
  shoes[i]++;
}
assert.deepEqual(shoes.map(n=>n/2),[12,8,12]);
console.log('FORM',normal.length,'folded faces,',rear,'reverse faces,',
  Math.min(...normal).toFixed(3),'minimum eastward normal,',shoes.reduce((a,b)=>a+b)/2,'chair shoes');
