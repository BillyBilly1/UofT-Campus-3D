// Test both ways around the childcare lightwell, at the concourse and
// with the controller already on the floor below it. A single height
// probe at loading time previously missed all of the outgoing crossings.
import assert from 'node:assert/strict';
import {well} from '../../src/world/campus/downtown/blocks/hydro-cut.js';
import {decks,shadePiers,chute,softLayer} from '../../src/world/campus/downtown/blocks/hydro-yard.js';
import {hydroBarrier,hydroGrade,court,low} from '../../src/world/campus/downtown/blocks/hydro-plan.js';
import {cityBarrier} from '../../src/simulation/campus/downtown/streets.js';
let samples=0;
for(const [i,[a,b]] of well.entries()) {
 const [u,v]=well[(i+1)%well.length],w=Math.hypot(u-a,v-b),n=Math.ceil(w/.01);
 for(let j=0;j<n;j++){
  const x=a+(u-a)*j/n,y=b+(v-b)*j/n;
  for(const d of [-.235,0,.235]){
    const h=x+d*(v-b)/w,k=y-d*(u-a)/w;
    assert.ok(cityBarrier(h,k,low),'concourse to glass');
    assert.ok(cityBarrier(h,k,court),'yard into glass');
    assert.ok(cityBarrier(h,k,court+softLayer),'rubber into glass');
  }
  samples++;
 }
}
for(const [x,y] of [...shadePiers,...decks,chute(.5,0)]){
 assert.ok(hydroBarrier(x,y,court));
}
let runs=0;
for(const [x,y,u,v] of [[887,-437.53,897.6,-437.53],[887,-441.24,897,-441.24],
  [889.5,-445.882,903.3,-445.882],[890.42,-446.115,890.42,-453.14]]){
 const n=Math.ceil(Math.hypot(u-x,v-y)/.011);
 for(let i=0;i<=n;i++){
   const p=x+(u-x)*i/n,q=y+(v-y)*i/n;
   assert.ok(!hydroBarrier(p,q,court),'yard blocked '+p+','+q);
   assert.equal(hydroGrade(p,q,court),court+softLayer);
   runs++;
 }
}
console.log('Intact',samples,'cross sections both heights,',runs,'open floor samples');
