import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {east,north} from '../src/simulation/spadina-origin.js';
import {queenEastLimit} from '../src/simulation/spadina.js';
import {southernStreet} from '../src/simulation/spadina-corridor.js';
let n=0;
for(const zone of ['Chinatown','Campus']){
  const {pass,height}=load(zone), dx=zone==='Campus'?east:0,dy=dx?north:0;
  for(const y of [-498.33,-499,-500.47]){
    for(let x=257.45;x<queenEastLimit-.03;x+=.013){
      assert(pass(x+dx,y+dy),zone+' '+[x,y]);
      const z=height(x+dx,y+dy);
      assert(z>=.128&&z<.18);
      assert(southernStreet(x+east,y+north));
      n++;
    }
    assert(!pass(queenEastLimit+.1+dx,y+dy));
  }
  for(let y=-498.5;y> -501.055;y-=.02)assert(pass(260.19+dx,y+dy));
  // At the northern end of the frame only Campus continues into the
  // Beverley strip. Preserve both existing D’Arcy access decisions.
  assert.equal(pass(259.44+dx,59.3+dy),zone==='Campus');
  for(const [x,y] of [[260.19,-501.52],[260.19,-493],[259.32,-391.6]])
    assert(!pass(x+dx,y+dy),zone+' '+[x,y]);
}
console.log(n,'Queen W sidewalk samples and both arrival routes to 365. Side and rear cuts intact.');
