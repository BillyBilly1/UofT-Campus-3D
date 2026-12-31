import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {scene} from '../src/engine/geometry/context.js';
import {lots} from '../src/world/campus/buildings/yonge-returns/lots.js';
import {casaThree,podiumOutline,tower} from '../src/world/campus/buildings/yonge-returns/casa-three.js';
for(const path of ['Campus/materials.txt','Campus/pbr/layers.tsv'])supply(path,readFileSync('assets/'+path));
beginDistrict();
const p=lots.find(([id])=>id===170118)[1], ring=podiumOutline(p);
function area(q){
  const [x,y]=q[0];return q.reduce((sum,[a,b],i)=>{
    const [c,d]=q[(i+1)%q.length];
    return sum+((a-x)*(d-y)-(b-y)*(c-x))*.5;
  },0);
}
const cut=area(p)-area(ring);
assert(cut>125 && cut<150);
assert(Math.abs(area([ring[3],ring[6],ring[5],ring[4]])-cut)<.001);
const start=scene.v.length;
casaThree(p);
let tallest=0,flight=0,n=0,entry=0;
for(let i=start;i<scene.v.length;i++){
  const {p:{x,y,z}}=scene.v.at(i);
  assert(x>1737 && x<1797 && y>454 && y<518 && z<180.601 && z>=-1,JSON.stringify({x,y,z}));
  tallest=Math.max(z,tallest);
  if(z>44&&z<174){
    assert(x>1760 && x<1782.55 && y>456 && y<501.5);
    if(x<1761)flight++;
  }
  if(z>1&&z<6&&y<458)entry++;
  n++;
}
assert(Math.abs(tallest-180.6)<.001 && flight>1200 && entry>60);
console.log({vertices:n,cut,tallest,westVisible:flight,entry,footprint:area(tower)});
