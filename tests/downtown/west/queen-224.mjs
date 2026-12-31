// Test the four doors, west patio edge, side foyer and the mixed-height
// additions on the lane separately from the mostly level sidewalk.
import assert from 'node:assert/strict';
import {cityFloor,cityBarrier} from '../../../src/simulation/campus/downtown/streets.js';
import {shopLocal,shopPoint,q224Grade,q224Caps,boards} from '../../../src/world/campus/downtown/west/queen-224-plan.js';
let points=0,traces=0,walls=0,largest=0;
function trace(label,route){
  for(const chain of [route,route.toReversed()]){
    let h=cityFloor(...shopPoint(...chain[0]),.215);
    for(let i=1;i<chain.length;i++){
      const [a,b]=chain[i-1],[d,e]=chain[i];
      const n=Math.ceil(Math.hypot(a-d,b-e)/.021);
      for(let j=0;j<=n;j++){
        const u=a+(d-a)*j/n,t=b+(e-b)*j/n;
        const p=shopPoint(u,t),uv=shopLocal(...p),z=cityFloor(...p,h),plan=q224Grade(...p);
        assert(Math.hypot(u-uv[0],t-uv[1])<1e-7);
        const msg=label+' '+[u,t,...p,h,z].map(g=>g.toFixed(5)).join(' ');
        assert(!cityBarrier(...p,h)&&!cityBarrier(...p,z),msg+' blocked');
        assert(plan===undefined||Math.abs(plan-z)<.0001,msg+' surface');
        const diff=Math.abs(z-h);
        assert(diff<.179,msg+' step');
        largest=Math.max(largest,diff);
        points++;h=z;
      }
    }
    traces++;
  }
}
function reject(u,t){
  const p=shopPoint(u,t);
  assert(cityBarrier(...p,.215),'porous '+[u,t,...p].join());
  walls++;
}
for(const [a,b,y]of [[6.436,7.012,-.404],[7.379,7.932,-.523],
  [14.48,14.747,-1.17],[17.563,19.053,-.197],
  [22.217,23.529,-.823],[31.7,32.766,-.836]])
  for(let u=a;u<=b;u+=.089){trace('Queen door',[[u,-2.682],[u,y]]);reject(u,y+.227);}
// The projecting left handle and dark plinth occupy the former
// straight stop. Their outermost points now have explicit negative
// controls, with a diagonal approach kept open at shoulder distance.
trace('Alpha: handle clearance',[[14.435,-2.67],[14.435,-1.243],[14.561,-1.167]]);
trace('224: stone return',[[31.689,-2.64],[31.689,-1.25],[31.737,-.839]]);
for(const xy of [[14.213,-.971],[31.397,-.869],[18.311,26.927],
  [33.631,18.773],[28.311,-1.224],[4.612,36.486]])reject(...xy);
for(let j=0;j<11;j++){
  const u=10.49+j*.033;
  trace("Open leaf",[[u,-2.683],[u,-.269]]);
  reject(u,.061);
}
for(let t=34.057;t<35.204;t+=.133){
  trace('McCaul lane',[[35.306,t],[32.482,t]]);reject(32.211,t);
}
trace('Queen',[[-2.787,-2.853],[30.681,-2.795],[33.611,-2.231]]);
trace('Service lane',[[-1.25,38.431],[34.216,38.48]]);
trace('West walkway',[[-4.497,-1.21],[-4.355,35.297]]);
trace('McCaul',[[34.992,-1.91],[35.014,32.181],[35.095,35.639]]);
trace('Yard',[[18.784,37.008],[18.862,27.244],[20.501,27.271],[21.985,27.362],[21.963,11.485]]);
for(const [u,t]of boards)reject(u,t);
for(const x of [664.744,694.449])reject(...shopLocal(x,-1402.2));
for(const x of [673.096,666.419])reject(...shopLocal(x,x>670?-1442.952:-1443.729));
assert.equal(q224Caps.length,5);
console.log({traces,points,walls,largest});
