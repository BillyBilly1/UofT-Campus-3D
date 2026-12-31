// Regression at the apartment, including the walk behind the canopy,
// the covered driveway and the single rise from the lane into the court.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
import {johnRamp} from '../../../src/world/campus/downtown/west/190-cut.js';
import {aptLot,aptUV,aptPoint,aptBase,aptRamp,aptShaft,aptTreePoint,
  aptYardSurface,yardStair,aprons} from '../../../src/world/campus/downtown/west/190-plan.js';

const load=n=>JSON.parse(readFileSync(new URL('../../../qa/downtown/west/'+n+'.json',import.meta.url)));
const hole=load('pits')[5];
assert.deepEqual(johnRamp,[...hole[0],...hole[2]]);
assert.deepEqual(aptLot,load('buffer')[5]);
for(const [x,y]of aptShaft)assert(x>johnRamp[0]&&y>johnRamp[1]&&x<johnRamp[2]&&y<johnRamp[3]);
let points=0,traces=0,walls=0,largest=0,stepCount=0;
function trace(label,route,risers=0){
  for(const chain of [route,route.toReversed()]){
    let foot=cityFloor(...aptPoint(...chain[0]),.211),steps=0;
    for(let i=1;i<chain.length;i++){
      let [a,b]=chain[i-1],[c,d]=chain[i];
      const n=Math.ceil(Math.hypot(a-c,b-d)/.0203);
      for(let j=0;j<=n;j++){
        let u=a+(c-a)*j/n,t=b+(d-b)*j/n;
        const p=aptPoint(u,t),uv=aptUV(...p);
        assert(Math.hypot(uv[0]-u,uv[1]-t)<1e-7);
        const z=cityFloor(...p,foot),plan=aptBase(...p),difference=Math.abs(z-foot);
        const msg=label+': '+[u,t,...p,foot,z].map(w=>w?.toFixed(5)).join(' ');
        assert(!cityBarrier(...p,foot)&&!cityBarrier(...p,z),msg+' blocked');
        assert(plan===undefined||Math.abs(z-plan)<.0001,msg+' datum');
        assert(difference<.181,msg+' step');
        largest=Math.max(largest,difference);
        if(difference>.143)steps++;
        points++;foot=z;
      }
    }
    assert.equal(steps,risers,label); traces++;stepCount+=steps;
  }
}
function reject(u,t){
  const p=aptPoint(u,t),z=cityFloor(...p,.215);
  assert(cityBarrier(...p,z),'unguarded '+[u,t,...p,z]);walls++;
}
for(let u=.998;u<=5.58;u+=.173){
  trace('Drive',[[u,-.447],[u,1.945],[u,6.516],[u,11.423]]);
  reject(u,11.682);
}
for(let t=2.409;t<11.833;t+=.059){
  reject(aprons[0]+.195,t);reject(aprons[1]-.18,t);
  assert(Math.abs(aptBase(...aptPoint(3.397,t))-aptRamp(t))<.0001);
}
for(let u=6.969;u<8.28;u+=.109)trace('Passage',[[u,-.388],[u,7.099]]);
for(let u=9.273;u<11.474;u+=.13){
  trace('Lobby',[[u,-1.672],[u,.334]]);
  reject(u,.645);
}
for(let u=1.605;u<2.23;u+=.0483){
  trace('Lane stairs',[[u,30.673],[u,26.709],[u,24.555],[1.992,23.067],[2.126,22.784],
    [4.262,22.759],[6.336,21.451],[7.886,23.693],[11.766,26.374]],6);
  const q=aptPoint(u,yardStair.edge-.018);
  assert(Math.abs(aptBase(...q)-aptYardSurface(u,yardStair.edge))<.0001);
}
trace('Garden return',[[5.786,21.981],[6.104,17.391],[10.496,16.926],[10.911,19.099],
 [15.775,19.031],[15.165,21.791],[14.347,25.909],[11.641,27.311],[9.863,27.049]]);
trace('Cayley',[[1.841,31.007],[1.801,31.353],[17.219,31.351],[30.265,31.325]]);
trace('Side slot',[[.881,1.3],[2.07,1.953],[5.618,1.603],[7.687,1.616],[8.217,.366]]);
for(const p of aptTreePoint)reject(...p);
for(let t=23.686;t<26.084;t+=.051){reject(1.301,t);reject(2.562,t)}
console.log({points,traces,stepCount,walls,largest});
