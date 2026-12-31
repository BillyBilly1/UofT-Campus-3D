// Run through the isolated offline camera harness. Motion is integrated at
// 20 Hz between streamed views, not timed as a browser performance test.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { axis, profile } from '../src/simulation/campus/yonge-profile.js';
import { fronts } from '../src/world/campus/buildings/yonge-mid/plan.js';
import { east, west } from '../src/world/campus/buildings/yonge-north/parcels.js';
import { blocks } from '../src/world/campus/buildings/yonge-college/plan.js';
import { shops } from '../src/world/campus/buildings/yonge-square/plan.js';
async function leg(dir, axis) {
  const f = field.aircraft,
    p = f.position;
  const start = p.y;
  let max = 0,
    n = 0;
  const goal = dir > 0 ? 1986 : -1443.39;
  while (Math.abs(p.y - start) < 31 && dir * (goal - p.y) > 0.001) {
    const d = dir * 15;
    const i = axis.findIndex(([y]) => y >= p.y + d);
    const [y, a] = axis[i - 1],
      [v, b] = axis[i];
    const x = a + ((b - a) * (p.y + d - y)) / (v - y);
    const yaw = (Math.atan2(d, x - p.x) * 180) / Math.PI;
    f.look(((yaw - f.yaw + 540) % 360) - 180, -17 - f.pitch);
    f.update(0.05, 257);
    max = Math.max(f.speed, max);
    if (++n > 200 || f.warning) throw Error('FPV blocked ' + p.toArray());
  }
  for (let k = 0; k < 20; k++) f.update(0.05, 0);
  await field.settle(p.x, p.y);
  return { n, max, location: p.toArray(), done: dir * (goal - p.y) <= 0 };
}
async function departure() {
  document.getElementById('drone').click();
  const f = field.aircraft;
  if (!f) return false;
  f.skip();
  for (let i = 0; i < 90 && f.position.z < 20; i++) f.update(0.05, 512);
  for (let i = 0; i < 12; i++) f.update(0.05, 0);
  return f.position.z > 20;
}
export async function audit({ send, evaluate, out }) {
  if(process.argv.includes('--yonge-survey')){
    const {survey}=await import('./yonge-survey.mjs');
    return survey({send,evaluate,out});
  }
  const log = [];
  const photo = async (name, f = 87) => {
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: f });
    fs.writeFileSync(out + '/' + name + '.jpg', Buffer.from(data, 'base64'));
  };
  if (process.argv.includes('--details')) {
    for (const [name, x, y, yaw, pitch] of [
      ['eastward', 1577, 17.51, -12, -14],
      ['curb', 1592, 16.95, -25, -18],
      ['station', 1623.8, 16.83, -32, -24],
      ['westbound', 1624, 14.1, 171, -7],
      ['hall', 1490, -1435, 161, 21],
      ['clock', 1483, -1451, 153, 32],
      ['hallBridge', 1531, -1436, 167, 18],
      ['banh', 1585, -915, 0, 18],
    ]) {
      const pose = await evaluate('field.land(' + [x, y, yaw, pitch, 0] + ')');
      assert(pose, name);
      await photo(name, 94);
      log.push({ name, pose });
    }
    fs.writeFileSync(out + '/angles.json', JSON.stringify(log));
    return;
  }
  if (process.argv.includes('--air')) {
    const x = profile(1986)[0];
    assert(await evaluate('field.land(' + [x, 1986, -90, 0, 0] + ')'));
    assert(await evaluate('(' + departure + ')()'));
    for (const dir of [-1, 1]) {
      for (let i = 0; i < 120; i++) {
        const item = await evaluate('(' + leg + ')(' + dir + ',' + JSON.stringify(axis) + ')');
        assert(item && item.max <= 88.0001);
        const name = (dir === -1 ? 'S' : 'N') + String(i).padStart(3, '0');
        if (i % 3 === 0 || item.done) {
          item.file = name + '.jpg';
          await photo(name);
          console.log(name, item.location);
        }
        log.push({ ...item, dir });
        fs.writeFileSync(out + '/flight.json', JSON.stringify(log));
        if (item.done) break;
      }
      assert(log.at(-1).done);
    }
    return;
  }
  const list = [];
  function next(id, name, side, y, wall) {
    const x = profile(y)[0];
    const u = Math.min(8.2, Math.abs(x - wall) - 1.1);
    list.push({ id: String(id), name, side, y, wall, x: wall - side * u });
  }
  for (const [side, parcels] of [
    [1, east],
    [-1, west],
  ])
    for (const [oid, wall, start, , , , , units] of parcels) {
      // 1027 has a garage under the first glazed bay on its south side.
      let base = oid === 176701 ? start + 8.94 : start;
      for (const [top, id, name] of units) {
        next(id, name, side, (base + top) / 2, wall);
        base = top;
      }
    }
  for (const f of fronts) next(f.id, f.name, f.s, (f.south + f.north) / 2, (f.ring[0][0] + f.ring[1][0]) / 2);
  for (const [id, r] of Object.entries(blocks)) {
    if (['panda', 'books', 'library', 'podium', 'hall', 'podiumEast', 'met', 'bmv'].includes(id)) continue;
    const side = r[0][0] < 1570 ? -1 : 1;
    next(
      '',
      id,
      side,
      (Math.max(...r.map((p) => p[1])) + Math.min(...r.map((p) => p[1]))) / 2,
      side === 1 ? Math.min(...r.map((p) => p[0])) : Math.max(...r.map((p) => p[0])),
    );
  }
  for (const [id, t, b, x] of shops) next(id, '', 1, (b + t) / 2, x);
  list.sort((a, b) => b.y - a.y);
  const filter = process.env.YONGE_ONLY?.split(',');
  for (const [index, row] of list.entries()) {
    const { x, y, side } = row;
    if (filter && !filter.includes(row.id) && !filter.includes(row.name)) continue;
    let pose;
    for (const delta of [0, 1, -1, 2, -2, 3, -3, 5, -5]) {
      const fromY = Math.min(2144.45, y);
      const yaw = (Math.atan2(y - fromY, row.wall - x - delta) * 180) / Math.PI;
      pose = await evaluate('field.land(' + [x + delta, fromY, yaw, 6, 0] + ')');
      if (pose) break;
    }
    const file = String(index + 1).padStart(3, '0');
    if (pose) await photo(file, 81);
    log.push({ ...row, pose, file: pose ? file + '.jpg' : null });
    fs.writeFileSync(out + '/fronts.json', JSON.stringify(log));
    if (!pose || index % 25 === 0) console.log(file, row.id, row.name, pose);
  }
  console.log('Photos', log.filter((o) => !!o.pose).length, 'of', log.length);
}
