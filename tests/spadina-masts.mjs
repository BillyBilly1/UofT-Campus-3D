// Measure each complete cast base against the final road profile, not
// just its centre. Test the corresponding collision and light locations.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {pairedStandards} from '../src/world/chinatown/buildings/context.js';
import {marketMasts} from '../src/world/chinatown/streets/market-masts.js';
import {streetLighting} from '../src/world/chinatown/streets/furnishings/lighting.js';
import {asphalt,pavementHeight,southRoads} from '../src/simulation/spadina.js';
import {linkRoads} from '../src/simulation/spadina-corridor.js';
import {east,north} from '../src/simulation/spadina-origin.js';
prepare('Chinatown');
beginDistrict();
const first=scene.obstacles.length;
pairedStandards();
const hits=scene.obstacles.slice(first);
assert.equal(marketMasts.length,42);
assert.equal(hits.length,marketMasts.length);
streetLighting();
let samples=0,bulbs=0;
for(const {x,y,dir,kind} of marketMasts){
  const label=[kind,x+east,y+north].join(' ');
  assert.equal(hits.filter(b=>x>b.left&&x<b.right&&y>b.bottom&&y<b.top).length,1,label);
  if(kind==='trim'||kind==='plaza'){
    const lights=scene.currentCity.lights.filter(({bulb:p})=>
      Math.abs(p.x-x-dir*1.69)<1e-5&&Math.abs(p.y-y)<1e-5&&p.z>7.65&&p.z<7.76);
    assert.equal(lights.length,1,'detached lens '+label);
    bulbs++;
  }
  for(let j=0;j<32;j++){
    const u=x+.26*Math.cos(j*Math.PI/16),v=y+.26*Math.sin(j*Math.PI/16);
    if(kind==='south'||kind==='link'){
      const X=kind==='link'?u+east:u,Y=kind==='link'?v+north:v;
      const roads=kind==='link'?linkRoads:southRoads;
      assert(!asphalt(roads,X,Y)&&pavementHeight(roads,X,Y)>.132,'post in road '+label);
    } else {
      assert((u< -21||u>11.8)&&(u<146||u>160.5),'post beyond filmed kerb '+label);
    }
    samples++;
  }
}
assert.equal(bulbs,24);
console.log({posts:hits.length,bulbs,samples});
