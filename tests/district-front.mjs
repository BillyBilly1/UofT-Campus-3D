// Check the actual shop windows as well as the logical delivery points.
// The central dental address is not the location of the eastern lobby.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {scene} from '../src/engine/geometry/context.js';
import {districtDoors} from '../tools/shop-sills.js';
import {districtUnits} from '../src/world/chinatown/spadina-south/district-plan.js';
import {shopsBySide} from '../src/world/chinatown/spadina-south/edge-fronts.js';
import {outerShops} from '../src/world/chinatown/spadina-south/outer-shops.js';
import {wellesley22} from '../src/world/campus/buildings/yonge-mid/wellesley22.js';
import {beverleyBuildings} from '../src/world/campus/spadina-link/beverley.js';
for(const page of ['Campus/materials.txt','Campus/pbr/layers.tsv'])supply(page,readFileSync('assets/'+page));
beginDistrict();
const key='136986/2',units=shopsBySide[key];
assert.deepEqual(districtUnits.map(([i])=>units[i][0]),
 ['DRY CLEANING','HAIR STUDIO','Watson’s','DENTAL','CAFE MONTAIGNE','FRESH BURRITO','Cheffry’s','388']);
const at=scene.v.length;
assert(outerShops(key,Math.hypot(55.91,.41),3.73,units,34.62,null));
const doors=districtDoors(),coords=[203.576,212.672,219.575,223.885,233.129,235.801,244.649,253.612];
for(let j=0;j<8;j++){
  const {x,d}=doors[j];
  assert(Math.abs(x+152.17-coords[j])<.001);
  const [id,l,r,u,width]=districtUnits[j];
  if(j)assert.equal(districtUnits[j-1][2],l);
  let lo=0,hi=0,back=0;
  for(let i=at;i<scene.v.length;i++){
    const {p}=scene.v.at(i);
    if(p.x<l||p.x>r||p.z>3.75)continue;
    if(Math.abs(p.x-u)<width/2+.058&&Math.abs(p.y-d)<.09){
      if(p.z<.35)lo++;
      if(p.z>2.134)hi++;
    }
    if(p.y>2.33&&p.z>1)back++;
  }
  assert(lo&&hi&&back,JSON.stringify({id,lo,hi,back}));
}
console.log('Eight measured Richmond entrances and room depths', (scene.v.length-at)/3);
wellesley22();
beverleyBuildings();
for(let i=at;i<scene.v.length;i++){
  const {p}=scene.v.at(i);
  assert(Number.isFinite(p.x+p.y+p.z));
}
console.log('Beverley, Baldwin, D’Arcy and Wellesley geometry valid', (scene.v.length-at)/3);
