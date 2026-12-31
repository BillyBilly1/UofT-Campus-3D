// Keep standalone Chinatown context. Only the matching Campus owner
// can retire one of these exact massing records in a joined scene.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {M,scene} from '../src/engine/geometry/context.js';
import {Tokens} from '../src/engine/geometry/input.js';
import {V} from '../src/engine/geometry/math.js';
import {axisSkyline} from '../src/engine/renderer/axis-skyline.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {footprint} from '../src/world/chinatown/buildings/laneway-envelope.js';
import {lanewayBlock} from '../src/world/chinatown/buildings/laneway.js';
import {survey} from '../src/world/campus/buildings/axis-medical/survey.js';

prepare('Chinatown');
beginDistrict();
const input=new Tokens('Chinatown/context.txt');
function emit(site){
  const start=scene.v.length;
  lanewayBlock(site,[site]);
  return scene.v.length-start;
}
// These six profiles have no complete substitute. Three more retain their
// upper storeys in the Campus build without the downtown district.
const keep=new Set([141505,141511,141577,141627,141631,141632,141725,141957,142234]);
let retained=0,retired=0;
while(input.good()){
  const id=input.next(),height=input.next(),n=input.next();
  const ring=Array.from({length:n},()=>new V(input.next(),input.next()));
  if(!axisSkyline.has(+id))continue;
  if(+id===142226){
    const [roof,points,sill,ground]=survey.m2226;
    assert.deepEqual([roof,points.length,sill,ground],[height,n,6.16,false]);
  }
  const block=footprint(id,height,ring,new M(0x687982,-1));
  scene.campusContext=undefined;
  const standalone=emit(block);
  assert(standalone>0,'standalone Chinatown missing OID '+id);
  scene.campusContext=axisSkyline;
  if(keep.has(+id)){
    assert.equal(emit(block),standalone,'unclaimed upper storey '+id);
    retained++;
    continue;
  }
  retired++;
  assert.equal(emit(block),0,'context wall crossing the Campus entrance '+id);
  assert(emit({...block,id:+id===141559?141560:141559})>0,'other OID removed');
  assert(emit({...block,height:height+.01})>0,'revised height removed');
  assert(emit({...block,l:block.l-.02})>0,'revised boundary removed');
  const modified=block.ring.slice();
  modified[0]=modified[0].add(new V(.01,0));
  assert(emit({...block,ring:modified})>0,'revised outline removed');
  scene.campusContext=new Set();
  assert.equal(emit(block),standalone,'unclaimed context removed');
}
assert.equal(retired,84);
assert.equal(retained,9);
console.log('Axis context source records checked',{retired,retained});
