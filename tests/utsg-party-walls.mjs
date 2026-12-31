// Rebuild the abutting lease fronts jointly and independently. Every
// original architectural surface must survive, including the end jamb.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fronts} from '../src/world/campus/buildings/yonge-mid/plan.js';
import {sharedStart} from '../src/world/campus/buildings/yonge-mid/index.js';
import {modern,podium} from '../src/world/campus/buildings/yonge-mid/highrise.js';
import {elevation} from '../src/world/campus/buildings/yonge-mid/heritage.js';
import {head} from '../src/world/campus/buildings/yonge-mid/storefronts.js';
import {span} from '../src/world/campus/buildings/yonge-mid/finishes.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {scene} from '../src/engine/geometry/context.js';
import {supply} from '../src/engine/geometry/input.js';
for(const file of ['type.mesh','autos.mesh','Campus/materials.txt','Campus/pbr/layers.tsv','Campus/context.txt'])
  supply(file,readFileSync('assets/'+file));
const matches=fronts.filter(sharedStart);
assert.equal(matches.length,8);
const units=new Set(matches);
for(const f of matches){
  const [a,b]=f.ring[0];
  units.add(fronts.find(g=>g.ring[1][0]===a && g.ring[1][1]===b));
}
beginDistrict();
function generate(joined){
  const first=scene.v.length;
  for(const f of units)span(f.ring[0],f.ring[1],w=>{
    const shared=joined && sharedStart(f);
    if(modern(f))podium(f,w,head(f),false,shared);
    else elevation(f,w,head(f),shared);
  });
  const {pages,length,size}=scene.v.raw;
  const triangles=new Map();
  for(let i=first;i<length;i+=3){
    const corners=[];
    for(let k=i;k<i+3;k++){
      const page=pages[Math.floor(k/size)],offset=(k%size)*12;
      corners.push([page[offset],page[offset+1],page[offset+2]].join(','));
    }
    const key=corners.join('/');
    triangles.set(key,(triangles.get(key)||0)+1);
  }
  return triangles;
}
const original=generate(false),joint=generate(true);
// Two spans evaluate the same corner from opposite ends of a bay.
// Permit one float32 rounding step in northing, including the base trim.
const coords=key=>key.split(/[\/,]/).map(Number);
const held=new Map(original);
for(const [key,count] of joint){
  assert(held.get(key)>=count,'unexpected new face '+key);
  held.set(key,held.get(key)-count);
}
let redundant=0;
for(const [key,count] of held){
  if(!count)continue;
  redundant+=count;
  if(joint.has(key))continue;
  const v=coords(key);
  let retained=false;
  for(const other of joint.keys()){
    const q=coords(other);
    if(q.every((n,i)=>Math.abs(n-v[i])<=.000016)){retained=true;break;}
  }
  assert(retained,'lost facade triangle '+key);
}
assert.equal(redundant,128);
console.log(matches.length,'shared boundaries,',redundant,'repeated faces removed,',joint.size,'distinct faces retained');
