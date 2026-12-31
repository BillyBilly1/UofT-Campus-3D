// Isolated regressions for roof and facade sampling. No built game needed.
import { strict as assert } from 'node:assert';
import { roofCoverage } from '../tools/outline-roofs.js';
import { wallCoverage } from '../tools/outline-walls.js';
import { readFileSync } from 'node:fs';
const roof=roofCoverage();
const expected=[];
let i=0;
for(const x of [-80,-5,80])for(const y of [-999,-5,1000]){
  // Both triangles of a ten metre sheet must have identical ownership
  // on both sides of the local origin and across tile boundaries.
  roof.cover(++i,x,y,14,10,0,0,10,10,0,100,false);
  roof.cover(++i,x,y,14,10,10,0,0,10,0,100,false);
  expected.push(i-1,i);
}
const seq=arr=>arr.sort((a,b)=>a-b);
assert.deepEqual(seq(roof.missing()),expected);
// An intact nearer plane already screens the lower sheet.
roof.cover(101,-80,-999,16,10,0,0,10,10,0,100,true);
roof.cover(102,-80,-999,16,10,10,0,0,10,0,100,true);
assert.deepEqual(seq(roof.missing()),expected.slice(2));
const walls=wallCoverage();
assert.deepEqual(walls.missing(),[]);
const [x,y,u,v]=JSON.parse(readFileSync('assets/Campus/survey/facades.json'))[0];
walls.cover(31,x,y,9,u-x,v-y,0,0,0,3,false);
assert.deepEqual(walls.missing(),[31]);
walls.cover(32,x,y,9,u-x,v-y,0,0,0,3,true);
assert.deepEqual(walls.missing(),[]);
console.log('Roof tiling, sign, triangle ownership and facade infill passed');
