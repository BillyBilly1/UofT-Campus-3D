// Explicitly test the space in front of the two storefront doors. The
// first local 421 studio run exposed a rail crossing the foot of the stair.
import {scene} from '../../src/engine/geometry/context.js';
import {supply} from '../../src/engine/geometry/input.js';
import {beginDistrict} from '../../src/world/chinatown/core/district.js';
import {maindale} from '../../src/world/chinatown/downtown/maindale.js';
import {aroundPit,pit,voids} from '../../src/world/chinatown/downtown/lumb-level.js';
import {royalArcade} from '../../src/world/chinatown/buildings/china-near.js';
import {spadinaSouth} from '../../src/world/chinatown/streets/spadina.js';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {swept} from './sweep.mjs';
for(const k of ['type.mesh','Chinatown/quality.cfg','Chinatown/tiles.lst','Chinatown/pbr/layers.tsv'])
  supply(k,readFileSync(new URL('../../assets/'+k,import.meta.url)));
const mesh=beginDistrict();
maindale();
const check=(label,occupied,start,...bounds)=>{
  const hit=swept(scene.v,start,bounds);
  assert.equal(!!hit.count,occupied,label+' '+JSON.stringify(hit));
};
check('421 lower door',true,0,211.721,-21.309,-1.541,212.845,-21.034,.584);
check('421 lower threshold',false,0,211.738,-20.916,-1.626,212.871,-20.028,.426);
check('421 turn at the bottom',false,0,211.791,-20.032,-1.595,212.776,-18.079,.316);
check('421 retaining wall',true,0,213.016,-20.453,-.271,213.055,-18.311,.357);
check('421 upper handrail',true,0,213.41,-17.441,1.43,215.913,-17.378,1.939);
let area=0;
aroundPit((l,b,r,t)=>{
  area+=(r-l)*(t-b);
  for(const [x,y,u,v] of voids)
    assert(l>=u||r<=x||b>=v||t<=y,'Apron enters lower store');
})(218,-14,206,-27);
const [l,b,r,t]=pit;
assert(area<156-(r-l)*(t-b)-5&&area>126);
const start=scene.v.length;
spadinaSouth();
royalArcade();
check('491 right approach',false,start,43.807,-19.105,1.919,44.245,-18.53,3.317);
check('491 right notice inside',true,start,43.947,-19.544,2.569,44.237,-19.417,2.977);
check('491 payment panel retired',false,start,39.91,-15.143,.841,40.19,-15.041,1.486);
check('493 bicycle retained',true,start,38.795,-14.676,.172,40.275,-14.411,1.107);
console.log('Dundas 421 / 491 / 493',scene.v.length/3,'faces, clear landings and no orphan keypad');
