import assert from 'node:assert/strict';
import { load } from './access-audit.mjs';
import { placesFor, matches } from '../src/ui/places.js';
import {
  northRoads,
  southRoads,
  northStops,
  southStops,
  sectionAt,
  annexZone,
  garmentZone,
} from '../src/simulation/spadina.js';
import { switches } from '../src/world/spadina/switches.js';
import { islands, queenIsland } from '../src/simulation/chinatown/queen-stops.js';

const failures = [];
function check(test, what) {
  if (!test) {
    console.error(what);
    failures.push(what);
  }
}
for (const zone of ['Campus', 'Chinatown']) {
  const north = zone === 'Campus';
  const stops = north ? northStops : southStops,
    roads = north ? northRoads : southRoads;
  const {
    spadinaBase: base,
    list,
    stillAt,
  } = await import('../src/simulation/' + zone.toLowerCase() + '/locations.js');
  const { meta, sim: w, pass, height } = load(zone);
  const places = placesFor(zone, meta.stops);
  assert.equal(meta.npcEnabled, false);
  assert.equal(meta.stops.length, list.length);
  assert.equal(list.length, stillAt.length);
  assert.equal(base, north ? 528 : 38);
  const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
  const distance = (x, y) => {
    const q = step();
    return Math.hypot(q[0] - x, q[1] - y);
  };
  function jump(id) {
    check(w.jump(id - 1) === 1, 'Jump ' + zone + ' M' + id);
    const { x, y } = list[id - 1].pose;
    check(distance(x, y) < 0.3, 'Landing ' + zone + ' M' + id + ' ' + [x, y] + ' -> ' + step().slice(0, 2));
  }
  function walk(from, to, travel = true) {
    jump(from);
    const { x, y } = list[to - 1].pose;
    const start = performance.now(),
      n = w.plan(x, y);
    const label = zone + ' M' + from + ' to M' + to;
    check(n > 1, 'No path ' + label);
    if (n <= 1) return;
    const ms = performance.now() - start,
      length = w.routeLength();
    if (travel) {
      w.follow();
      for (let i = 0; i < 18000 && step()[7]; i++) step(0.057, 256);
      check(distance(x, y) < 0.66, 'Stopped ' + label + ' at ' + step().slice(0, 3) + ' remaining ' + distance(x, y));
    }
    console.log(label, Math.round(length) + ' m', Math.round(ms) + ' ms', travel ? 'walk' : 'plan');
  }
  for (const [i, [zh, en, x, y]] of stops.entries()) {
    const id = base + i + 1;
    jump(id);
    check(pass(x, y), zone + ' blocked stop M' + id);
    check(Math.hypot(x - meta.stops[id - 1][0], y - meta.stops[id - 1][1]) < 0.01, 'Stale catalogue M' + id);
    for (const term of [en, zh])
      check(
        matches(places, term).some((r) => r.index === id - 1),
        zone + ' find ' + term,
      );
  }
  for (const term of north
    ? ['Modern Laundry', 'Gash House']
    : ['Hotel Ocho', 'Horseshoe Tavern', 'Kai Wei Supermarket', '永生行'])
    check(matches(places, term).length > 0, zone + ' address lookup ' + term);
  let sections = 0;
  for (const road of roads) {
    const closed = [];
    for (let t = road.start; t < road.end; t += 0.25) {
      const [c, r] = sectionAt(road, t);
      const point = (d) => (road.north ? [d, t] : [t, d]);
      if (!(north ? annexZone : garmentZone)(...point(c))) continue;
      // The west service lane terminates at the west curb. Its survey
      // centreline extends *through* the fenced Queen southbound island.
      if (road.name === 'Graffiti Alley' && t > sectionAt(roads[0], c)[0] - sectionAt(roads[0], c)[1]) continue;
      sections++;
      const at = (i) => point(c + r * i);
      if (![-0.75, -0.54, -0.36, -0.18, 0, 0.18, 0.36, 0.54, 0.75].some((i) => pass(...at(i)))) closed.push(t);
      const z = height(...point(c));
      if (!Number.isFinite(z) || z < -0.05 || z > 0.29) failures.push(road.name + ' invalid grade ' + [t, z]);
    }
    check(!closed.length, road.name + ' cut at ' + [closed[0], closed.at(-1)]);
  }
  console.log(zone, sections, 'street sections');
  if (north) {
    for (const q of [
      [94, 751],
      [93, 757],
      [63, 770],
    ])
      check(!pass(...q), 'Bloor return ' + q);
    check(!pass(124.35, 1638) && !pass(124.55, 1651), 'bridge median');
    for (let y = 1619; y < 1759.9; y += 0.2)
      for (const x of [123.05, 126.25]) check(pass(x, y), 'bridge approach ' + [x, y]);
    check(!pass(121.45, 1731), 'Castle Hill curb parking');
    check(pass(124, 1760.2) && pass(124, 1873) && !pass(124, 1895.2), 'northern boundary');
    check(list[base + 15].pose.y - 1652.66 >= 50, 'northern clearance');
    walk(413, base + 16);
    walk(base + 16, 414);
    walk(108, base + 11, false);
    walk(437, base + 11, false);
    walk(456, base + 11);
  } else {
    assert.equal(Object.keys(switches).length, 8);
    assert.equal(islands.length, 4);
    assert.equal(queenIsland.length, 4);
    check(!pass(-3.46, -213), 'Sullivan streetcar');
    check(pass(-12, -538) && pass(-12, -680.2) && pass(-12,-696) && !pass(-12, -698.3), 'southern boundary');
    for(let y=-677;y>=-695;y-=.25)check(pass(-19.44,y),'south shop sidewalk '+y);
    walk(38, base + 15);
    walk(base + 16, 1);
  }
  for (let i = 1; i < stops.length; i++) {
    if (i === 16) walk(north ? 413 : 38, base + i + 1);
    else walk(base + i, base + i + 1);
  }
}
assert.deepEqual(failures, []);
