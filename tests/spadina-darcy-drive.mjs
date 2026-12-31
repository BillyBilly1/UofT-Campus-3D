import assert from 'node:assert/strict';
import fs from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {scene} from '../src/engine/geometry/context.js';
import {beverleyGround} from '../src/world/spadina/beverley-verge.js';
import {cecilExtension} from '../src/world/spadina/corridor-lots.js';
import {courtPanels} from '../src/world/spadina/court-boundaries.js';
for(const name of ['type.mesh','autos.mesh','Campus/context.txt','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(name,fs.readFileSync('assets/'+name));
beginDistrict();
beverleyGround();
// Only count surfaces in the 35–42 D’Arcy access. Each bay should
// contain one material at each station, including the saw cuts.
const index=scene.groups.findIndex(([title])=>title.includes('35–42 D’Arcy'));
assert(index>=0);
const cells=[];
const side=(a,b,x,y)=>(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x);
let area=0;
for(let i=scene.groups[index][1];i<scene.groups[index+1][1];i+=3){
  const p=scene.v.at(i),a=p.p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
  if((a.x+b.x+c.x)/3<575.751||(a.x+b.x+c.x)/3>582.15)continue;
  if((a.y+b.y+c.y)/3< -846.875||(a.y+b.y+c.y)/3> -823.6)continue;
  if(a.z<.135||a.z>.145)continue;
  assert.notEqual(p.rgb,0xeae4d4,'parking paint on access');
  const twice=side(a,b,c.x,c.y);
  if(twice<=0)continue;
  area+=twice/2;
  cells.push([a,b,c,p.rgb]);
}
let checked=0,handed=0;
const areaPlot=[[575.765,-845.221],[582.147,-845.221],[582.147,-823.611],[575.765,-823.611]];
const local=cecilExtension ? courtPanels(areaPlot,true,0,0,'through').map(([ring])=>ring) : [areaPlot];
const owns=(x,y)=>local.some(ring=>ring.every(([a,b],i)=>{
  const [u,v]=ring[(i+1)%ring.length];
  return (u-a)*(y-b)-(v-b)*(x-a)>=-1e-8;
}));
for(let x=575.811;x<582.115;x+=.117)for(let y=-845.101;y< -823.66;y+=.123){
  const got=cells.filter(([a,b,c])=>Math.min(side(a,b,x,y),side(b,c,x,y),side(c,a,x,y))>1e-8);
  const present=owns(x,y);
  assert.equal(got.length,+present,'missing or layered driveway '+[x,y]);
  if(!present)handed++;
  checked++;
}
console.log('D’Arcy concrete apron',{area,checked,handed});
