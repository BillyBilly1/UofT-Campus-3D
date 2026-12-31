import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {Front} from '../src/world/campus/buildings/context-skin.js';
import {retailBase} from '../src/world/campus/buildings/survey/the-college.js';
import {collides} from '../src/simulation/barriers.js';
import {yongeBlocked} from '../src/simulation/campus/yonge.js';
import {annexWall} from '../src/simulation/campus/annex.js';

// Walk intersections on the as-built piers and neighbouring clear points.
// The 0.239 m Minkowski margin stops the player before the visible face.
for(const [x,y] of [
  [1593.86,-1241.952],[1614.028,-1261.514],[1595.482,-1373.963],
  [1595.59,-1373.961],[1596.865,-1434.28],
  [1573.137,-1242.108],[1573.52,-1290.32],[1574.472,-1338.076],
])assert.ok(yongeBlocked(x,y),'exposed frontage '+[x,y]);
for(const [x,y] of [[1593.4,-1242.47],[1595.43,-1378.39],[1598,-1434.42],[1614.75,-1261.19]])
  assert.ok(!yongeBlocked(x,y),'outside frontage '+[x,y]);

// The two porch posts are solid. Access to both 38 and 40 remains open.
for(const x of [-5.852,-10.115,-12.671,-14.274])
  assert.ok(annexWall(x,-615.06),'Nassau post '+x);
for(const x of [-6.99,-13.493])for(let j=0;j<=10;j++)
  assert.ok(!annexWall(x,-615.44+.08*j),'Nassau door '+[x,j]);

prepare('Campus');
beginDistrict();
retailBase(new Front(new V(39.25,-432.54),new V(39.26,-453.83)),-.14,12);
assert.ok(collides(39.258,-450.128,scene.obstacles));
assert.ok(!collides(39.62,-450.128,scene.obstacles));
console.log('College east wall, Nassau porches, Queen piers and Yonge frontages passed');
