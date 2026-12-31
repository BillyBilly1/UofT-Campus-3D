// Use the real 1/6 m grid, baked path bands and collision index. Rounding a
// query to tenths of a metre can conceal one missing raster sample.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {controller} from '../tools/roads/footing.js';

const base=process.argv[2]||'.';
const {sim,load}=await controller(base,k=>fs.readFileSync(base+'/'+k,'utf8'));
const {ground,R}=await load('campus/trail-grade');
const {blocked}=await load('campus/scene');
const controls=[
  [-3496,4075,.053],[-2398,2908,.183],
  ...[-83,-82,-81,-80].map(j=>[390,j,.146]),
  [393,103,.146],[393,105,.145],[8223,1599,.18],
];
const failures=[];
for(const [i,j,z] of controls){
  const x=i/R,y=j/R;
  if(!ground(x,y)||blocked(x,y,sim.sim.boxes,z))failures.push({i,j,x,y,z});
}
console.log('Footing',controls.length,'blocked',failures.length);
assert.deepEqual(failures,[]);
