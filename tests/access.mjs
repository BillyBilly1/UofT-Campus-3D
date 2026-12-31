// Run after a complete build. Inspect the same offline site, path, and
// guide packets used during play. No renderer, GPU, or network required.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { load } from './access-audit.mjs';
import { sprintSpeed } from '../src/simulation/sprint.js';
import { bridgeY } from '../src/simulation/campus/bridge.js';
import { list as campus } from '../src/simulation/campus/locations.js';
import { list as shops } from '../src/simulation/chinatown/locations.js';
import { blocked as street } from '../src/simulation/chinatown/scene.js';
import { flights } from '../src/simulation/campus/wilson.js';
import { platforms, islandAt, junctionLamp } from '../src/simulation/chinatown/spadina-stop.js';
import { stairs } from '../src/simulation/chinatown/thresholds.js';
const output = process.env.EVIDENCE;
const report = {};
const stress = process.argv.includes('--stress');
function random(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function suite(zone) {
  const { sim, pass, height } = load(zone);
  const list = sim.campus ? campus : shops;
  const data = (report[zone] = {
    stops: list.length,
    routes: 0,
    metres: 0,
    meanPlanMs: 0,
    slowestPlanMs: 0,
    trafficDelays: 0,
    largestDelaySeconds: 0,
  });
  for (let i = 0; i < list.length; i++) {
    assert.equal(sim.jump(i), 1, zone + ' M' + (i + 1));
    const p = list[i].pose;
    assert.ok(Math.hypot(sim.player.p.x - p.x, sim.player.p.y - p.y) < 0.1, zone + ' M' + (i + 1) + ' landing');
  }
  const walk = (a, b, layer = '', frequency = 0) => {
    sim.stop();
    sim.player.keys.clear();
    if (typeof a === 'number') assert.ok(sim.jump(a - 1));
    else sim.player.jump({ x: a[0], y: a[1], floor: a[2], yaw: 0, pitch: 0 });
    const start = performance.now();
    const count = sim.plan(...b);
    const ms = performance.now() - start;
    const id = JSON.stringify([a, b]);
    assert.ok(count > 1, 'No plan ' + id);
    assert.equal(sim.polyline().length, count * 3);
    const tail = sim.preview.points.at(-1);
    assert.ok(Math.hypot(tail.x - b[0], tail.y - b[1]) < 1.2, 'Unexpected snap ' + id);
    data.routes++;
    const d = sim.routeLength();
    data.metres += d;
    data.meanPlanMs += ms;
    data.slowestPlanMs = Math.max(data.slowestPlanMs, ms);
    sim.follow();
    const hz = frequency || (data.routes % 2 ? 30 : 60);
    let wait = 0,
      low = Infinity,
      high = -Infinity;
    // Campus: static walk graph. Chinatown: exercise live streetcar
    // and motor vehicle crossing responses, including alternate paths.
    if (sim.campus) sim.sim.boxes.length = sim.sim.fixed;
    for (let i = 0; sim.player.itinerary.active() && i < (d * 0.65 + 65) * hz; i++) {
      if (sim.campus) {
        sim.player.fast = true;
        sim.player.advance(1 / hz, sim.sim.boxes);
        if (sim.player.itinerary.waiting > 0.4) break;
      } else {
        sim.step(1 / hz, 256);
        assert.ok(!street(sim.player.p.x, sim.player.p.y, sim.sim.boxes), 'collision ' + id);
      }
      wait = Math.max(wait, sim.player.itinerary.waiting);
      low = Math.min(low, sim.player.p.floor);
      high = Math.max(high, sim.player.p.floor);
    }
    assert.ok(Math.hypot(sim.player.p.x - tail.x, sim.player.p.y - tail.y) < 0.04, 'Stopped short ' + id);
    if (layer === 'deck') assert.ok(high >= 4.48 && low > 1.9, 'fell off deck ' + id);
    if (layer === 'tunnel') assert.ok(high < 0.32, 'jumped onto deck ' + id);
    if (wait > 0) data.trafficDelays++;
    data.largestDelaySeconds = Math.max(data.largestDelaySeconds, wait);
  };
  if (sim.campus) {
    const north = [830.67, 44],
      south = [830.67, -35],
      west = [821, bridgeY(821, 5.61)],
      east = [850, bridgeY(850, 5.61)];
    walk(north, south, 'deck');
    walk(south, north, 'deck');
    walk(west, east, 'tunnel');
    walk(east, west, 'tunnel');
    walk(north, east);
    walk(south, west);
    walk([831, 8, 4.62], south, 'deck');
    walk([831, 8, 4.62], east);
    walk([831, 8, 0.19], north);
    walk([831, 8, 0.19], east, 'tunnel');
    walk([236, 51], [234, 39]);
    walk([201, 36], [200, 31]);
    walk([537.32, -137.32], [534.45, -144.61]);
    walk([531, -137.85], [531, -161]);
    walk([768, 345], [792, 360]);
    walk([352.82, -239.4], [353.89, -196.48]);
    walk([384.91, -315.36], [352.46, -309.55]);
    walk(49, [405.91, -246.35]);
    // Follow film 167 across both marked arms, then turn through Sussex
    // Mews and come back out of the narrow service entrance.
    walk([161.58, 195.57], [161.32, 214.39]);
    walk([161.32, 214.39], [131.06, 214.54]);
    walk([131.06, 214.54], [64.59, 214.32]);
    walk([64.59, 214.32], [64.54, 253.95]);
    walk([64.54, 253.95], [92.99, 245.91]);
    walk([92.99, 245.91], [92.84, 214]);
    walk([593.82, 418.94], [593.77, 447.87]);
    walk([609.65, 64.22], [663.34, 63.47]);
    walk([290.25, -27.11], [290.32, -38.12]);
    walk([290.32, -38.12], [292.89, -109.33]);
    walk([349.3, 9], [348.3, 23.9]);
    walk([348.3, 23.9], [391.2, 19]);
    walk([391.2, 19], [417.8, 24]);
    walk([431, 10], [431, 24]);
    // Daniels east planting bank once accepted an oblique shortcut that
    // exceeded the step threshold at 30 Hz while appearing safe at 60 Hz.
    for (const hz of [15, 30, 60, 120]) walk([144.38, -148.52], [206.40577255028052, -211.32450548448537], '', hz);
    assert.ok(pass(130.166, 205.19) && pass(159.256, 205.19), 'Old tram shafts spanning traffic');
    // The east edge widens around the north portal. The copper span
    // used to drop a pole in the traffic lane at X159.256.
    assert.ok(pass(159.256, 217.38), 'East traffic lane at Harbord north');
    assert.ok(!pass(130.166, 217.38) && !pass(162.50, 217.38), 'Relocated tram shafts');
    assert.ok(height(64.44, 235.46) > 0.11 && height(42, 206) > 0.14, 'Harbord ground');
    assert.ok(height(348.3, 23.9) > 2 && height(391.2, 19) < -0.65 && height(417.8, 24) > 2, 'Sidney court');
    assert.ok(!pass(391.2, 19.68), 'Sidney closed glazing');
    assert.ok(!pass(295, -91), 'Forestry shell');
    assert.ok(height(129.27, -151.99) > 3.9, 'Daniels bank');
    assert.ok(height(790.5, 360) > 1.5, 'Law Library bank');
    assert.ok(height(534, -144.39) > 1.4, 'Myhal landing');
    for (const a of flights)
      for (let i = -8; i <= 16; i++) {
        const x = a.x - (a.v * i) / 10,
          y = a.y + (a.u * i) / 10;
        assert.ok(pass(x, y), 'Wilson steps ' + i);
      }
    // Fast manual straight walk across the deck at several frame rates.
    for (const hz of [15, 30, 60, 120]) {
      sim.stop();
      sim.player.jump({ x: 830.71, y: 20.689, yaw: -88, pitch: -7 });
      // Reach the same 22.4 m mark at all frame rates. Five seconds at
      // 30 km/h carries the walker past the high deck onto the approach.
      const frames = Math.round((22.4 * hz) / sprintSpeed);
      for (let i = 0; i < frames; i++) {
        sim.step(1 / hz, 257);
        if (Math.abs(sim.player.p.y - bridgeY(sim.player.p.x)) < 9)
          assert.ok(sim.player.p.floor >= 4.45, 'Deck crossing at ' + hz + ' Hz');
      }
      assert.ok(sim.player.p.y < 0 && sim.player.p.floor >= 4.45, 'Deck at ' + hz + ' Hz');
    }
    if (stress) {
      const roll = random(0x17062025);
      for (let i = 0; i < 2 * list.length; i++) {
        const p = list[i % list.length].pose;
        let q;
        for (let j = 0; j < 100; j++) {
          const r = 60 + 80 * roll(),
            angle = 2 * Math.PI * roll();
          q = [p.x + r * Math.cos(angle), p.y + r * Math.sin(angle)];
          if (pass(...q)) break;
        }
        assert.ok(pass(...q));
        walk([p.x, p.y], q);
      }
    }
  } else {
    walk([60.57, 4], [60.57, 65]);
    walk([56.75, 50.8], [152.8, 50.8]);
    walk([152.8, -46], [127.85, -44.56]);
    walk([127.85, -44.56], [111, -48.5]);
    walk([111, -48.5], [43, -48.5]);
    walk([63, -48.5], [58, -71]);
    // Check each tenth of a second, including the red-hand interval
    // and both clearance gaps, using the actual district signal phase.
    const beforeSignal = sim.sim.traffic.seconds;
    for (let i = 0; i < 840; i++) {
      const t = (sim.sim.traffic.seconds = i / 10);
      const phase = sim.sim.traffic.signal(0);
      const on = (channel) => junctionLamp(channel, phase, t);
      assert.equal([210, 310, 410].filter(on).length, 1);
      assert.equal([200, 300, 400].filter(on).length, 1);
      if (on(210) || on(310)) assert.ok(on(400) && on(423) && !on(422));
      if (on(422)) assert.ok(on(200) && on(410) && !on(423));
      if (t % 42 >= 26) assert.ok(on(423));
      if (t % 42 < 10) assert.ok(on(422));
      if (phase !== 2) assert.ok(on(410));
    }
    sim.sim.traffic.seconds = beforeSignal;
    // Both boarding islands, including their narrow intersection noses.
    // Sample the unobstructed strip between the waiting seats and track.
    for (const { north, rows } of platforms) {
      for (let y = rows[0][0]; y <= rows.at(-1)[0]; y += 0.05) {
        const [l, r, z] = islandAt(rows, y);
        const x = l + (north ? 0.32 : 0.68) * (r - l);
        assert.ok(pass(x, y) && Math.abs(height(x, y) - z) < 0.01, 'Stop at ' + x + ',' + y);
      }
    }
    for (const y of [-16.57, 6.46]) {
      for (let x = -20.1; x <= 11.31; x += 0.05) assert.ok(pass(x, y), 'Crossing at ' + x + ',' + y);
      walk([-20.1, y], [11.3, y]);
    }
    walk([-9.82, -16.57], [-8.87, -64.39]);
    walk([-8.87, -64.39], [-9.82, -16.57]);
    walk([-0.87, 6.42], [-1.43, 54.52]);
    walk([-1.43, 54.52], [-0.87, 6.42]);
    assert.ok(!pass(-10.22, -48.67) && !pass(0.04, 40.34), 'Platform barriers');
    const map = sim.guide.raster();
    assert(Number.isInteger(map.width) && Number.isInteger(map.height));
    assert.equal(map.width * map.height, map.cells.length);
    for (let row=0; row<map.height; row+=7) {
      const y=map.bottom+row/map.scale;
      for (let col=0; col<map.width; col+=3) {
        const x=map.left+col/map.scale;
        if(street(x,y,[]))assert.equal(map.cells[row*map.width+col],255,'Dundas boundary '+[x,y]);
      }
    }
    for (const [x, y] of [
      [142, -49],
      [25, 58],
    ])
      assert.ok(!pass(x, y), 'Sealed shop');
    for (let y = 3; y <= 70; y += 0.06) assert.ok(pass(60.57, y), 'Dundas north lane ' + y);
    for (let x = 52; x <= 143.5; x += 0.06) assert.ok(pass(x, 50.8), 'rear lane ' + x);
    assert.ok(Math.abs(height(152.5, 25) - height(152.5, 24.99)) < 0.01);
    data.doorways = stairs.length;
    for (const [a, b, first, door, n, run, base, rise] of stairs) {
      const y = first + Math.sign(door - first) * (n - 0.5) * run;
      assert.ok(Math.abs(height((a + b) / 2, y) - base - n * rise) < 0.01, 'Tread ' + a);
    }
    for (const [i, j] of [
      [1, 38],
      [38, 1],
      [34, 35],
      [35, 34],
      [36, 37],
      [37, 36],
      [33, 32],
      [32, 33],
      [34, 36],
      [30, 32],
      [30, 37],
      [32, 38],
      [37, 38],
    ]) {
      const { x, y } = list[j - 1].pose;
      walk(i, [x, y]);
    }
    if (stress) {
      const roll = random(0x67008210);
      for (let i = 0; i < 125; i++) {
        let q;
        do {
          q = [roll() * 242 - 35, roll() * 161 - 90];
        } while (!pass(...q));
        walk((i % list.length) + 1, q);
      }
    }
  }
  data.meanPlanMs /= data.routes;
  for (const k of Object.keys(data)) data[k] = +data[k].toFixed(3);
  console.log(zone, JSON.stringify(data));
}
suite('Campus');
suite('Chinatown');
if (output) {
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(output + '/routes.json', JSON.stringify(report, null, 2) + '\n');
}
