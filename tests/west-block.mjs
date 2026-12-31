// Inspect the current city extract and the delivered collision and navigation
// packets. Run with node tests/west-block.mjs after building Campus.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { load } from './access-audit.mjs';
import { approaches, collegeWestLevel } from '../src/simulation/campus/west.js';
import { westSites } from '../src/world/campus/buildings/west/inventory.js';

const { lots } = JSON.parse(gunzipSync(fs.readFileSync('assets/Campus/lots.json.gz')));
const oids = westSites.flatMap(([, indices]) => indices);
const island = id => (id >= 138892 && id <= 138903) || (id >= 138912 && id <= 138923);
const records = lots.filter(([id,,ring]) =>
  !island(id) && ring.some(([x,y]) => x>156 && x<462 && y> -393 && y<0));
assert.equal(new Set(oids).size, oids.length, 'duplicate building in inventory');
assert.deepEqual(new Set(oids), new Set(records.map(([id]) => id)), 'unassigned massing or stale identifier');
assert.equal(records.filter(([id]) => id===138861).length, 2, 'CAMH exterior and courtyard');

const { meta, sim, pass, height } = load('Campus');
assert.equal(meta.npcEnabled, false);
for (const [i,[x,y,a,b,r,l,n,w,h,z]] of approaches.entries()) {
  // Offset the test off the centre handrail, never past the stair cheeks.
  const d = [3,9,10,11].includes(i) ? 1 : 0;
  assert(d < r);
  let prev = z;
  for (let k=n-1; k>=0; k--) {
    const t = l + w*(k+0.51);
    const X = x+t*a-d*b, Y = y+t*b+d*a;
    const actual = height(X,Y);
    assert(pass(X,Y), 'blocked stair '+i+' step '+k);
    assert(Math.abs(actual - (z+(n-k)*h))<0.006, 'tread '+i+' '+k+' at '+actual);
    assert(actual > prev && actual-prev<0.19);
    prev = actual;
  }
}
for (const [x,y] of [[154,-82],[463,-209],[301,1],[204,-392]]) assert.equal(collegeWestLevel(x,y), null);
assert(height(394.1,-145) < -2.8 && height(390,-145) > 0.44, 'separate delivery ramp and sidewalk');
for (const [x,y] of meta.stops) {
  if (x>156 && x<462 && y<0 && y> -393) assert(pass(x,y), 'blocked stop '+[x,y]);
}

// Directed walks exercise the same controller as a map click. Keep fixed
// obstructions, and test dynamic traffic separately with tests/access.mjs.
const paths = [
  [[209.456,-9.062],[209.473,-16.592]],[[217.783,-10.949],[217.742,-16.747]],
  [[191.663,-12.631],[191.714,-62.161]],[[201.627,-75.863],[187.514,-61.451]],[[200.688,-61.259],[200.677,-55.894]],
  // New College west exit to the Spadina walk and back across the inset.
  [[159.772,-68.566],[168.014,-68.566]],[[168.014,-68.567],[159.772,-68.567]],
  [[165.189,-61.568],[168.022,-67.876]],[[160.857,-96.006],[170.318,-98.118]],
  [[192.871,-98.33],[196.6,-98.33]],[[201.722,-95.349],[204.33,-67.062]],[[204.05,-71.295],[191.622,-68.954]],
  [[198.993,-135.271],[206.228,-128.909]],[[206.995,-152.346],[246.79,-145.838]],
  [[293.663,-182.157],[293.68,-166.22]],[[301.61,-175.91],[293.73,-175.384]],[[289.94,-182.315],[289.81,-171.473]],
  [[219.63,-99.62],[219.63,-91.88]],[[205.69,-99.392],[192.86,-98.43]],
  [[289.21,-99.136],[281.98,-88.39]],
  [[235.38,-99.6],[235.38,-90.59]],[[270.975,-99.22],[270.975,-90.445]],
  [[254.43,-99.17],[254.43,-106.529]],[[268.891,-104.526],[254.644,-106.552]],
  [[314.39,-99.135],[267.88,-99.081]],[[291,-94.41],[293.33,-166.47]],
  [[254.1,-198],[253.9,-209.28]],[[292,-246.47],[285.13,-246.47]],
  [[208.45,-382.7],[208.37,-376.33]],[[193,-257.33],[205.05,-257.3]],
  [[441.3,-383.2],[441.3,-370.04]],[[399.3,-382.12],[399.3,-369.31]],
  [[456.99,-307.42],[450.65,-307.23]],[[390,-372.83],[390,-320.68]],
  [[259.21,-296.11],[248.48,-279.2]],[[352.44,-312],[352.452,-247]],
  [[369.43,-382.51],[370.44,-367.72]],[[288.95,-97.4],[290.9,-42.6]],
  [[394.26,-183.3],[394.26,-145.13]],[[359.4,-184],[359.4,-157.73]],[[325.86,-131.71],[349,-131.71]],[[345,-130.94],[364.33,-130.26]],[[331,-76],[361,-160.28]],
  [[390,-180],[390,-134]],[[335.22,-195],[335.22,-201.14]],[[320.91,-195],[320.91,-201.14]],
  [[439.57,-116.6],[435.49,-107.439]],[[454,-47.14],[412,-46.31]],[[400.84,-46.4],[448.34,-46.77]],
  [[402.91,-98.44],[402.84,-56.63]],[[401.5,-54.96],[328,-54.41]],[[396.18,-132.93],[380.39,-133.97]],
  [[345.99,-201.25],[335.41,-201.25]],[[416.2,-183],[416.2,-177.11]],[[455,-163.7],[449,-163.39]],[[449,-217],[442.8,-217.3]],[[450.8,-295],[450.8,-307.21]],
  [[441.104,-134.908],[439.57,-116.6]], [[309.834,-86.117],[311.531,-97.09]],
  [[195.669,-61.314],[195.674,-53.024]], [[195.677,-53.043],[195.727,-60.423]],
  [[206.011,-99.754],[206.041,-109.872]], [[249.59,-99.011],[249.59,-90.481]],
  [[202.408,-87.311],[200.473,-89.473]], [[191.531,-53.677],[191.751,-15.43]],
  [[311.835,-99.061],[212.454,-99.517]], [[382,-311.7],[373.31,-309.58]]
];
let distance=0, maxError=0, maxRise=0;
for (const [start,end] of paths) {
  const tag = start+' -> '+end;
  assert(pass(...start) && pass(...end), 'blocked endpoint '+tag);
  sim.stop();
  sim.player.keys.clear();
  sim.player.jump({ x:start[0], y:start[1], yaw:0, pitch:0 });
  sim.plan(...end);
  distance+=sim.preview.length;
  sim.follow();
  sim.sim.boxes.length=sim.sim.fixed;
  let count=0, z=height(...start);
  while (sim.player.itinerary.active()) {
    sim.player.fast=true;
    sim.player.advance(1/60,sim.sim.boxes);
    const level=sim.player.p.floor;
    maxRise=Math.max(maxRise,Math.abs(level-z));
    assert(Math.abs(level-z)<0.291, 'abrupt level change '+tag);
    z=level;
    assert(++count<10000 && sim.player.itinerary.waiting<0.64, 'stuck '+tag);
  }
  const { x,y }=sim.player.p;
  const err=Math.hypot(x-end[0], y-end[1]);
  assert(err<0.38,'walk ended '+err+' m short on '+tag);
  maxError=Math.max(maxError,err);
}
console.log({sites:westSites.length, buildings:oids.length, stairs:approaches.length, routes:paths.length,
  metres:+distance.toFixed(1), maxError:+maxError.toFixed(3), maxRise:+maxRise.toFixed(3)});
