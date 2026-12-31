// Repeatable inspection views from the offline camera. Coordinates are stored
// with the image so a later build can be compared with exactly the same shot.
import fs from 'node:fs';
import { civic } from '../src/simulation/campus/yonge-addresses.js';
import assert from 'node:assert/strict';
import { intersections, profile, armY } from '../src/simulation/campus/yonge-profile.js';
const degrees = (y, x) => (Math.atan2(y, x) * 180) / Math.PI;
async function lift(height, yaw, pitch) {
  const b = document.getElementById('drone');
  b.click();
  const f = field.aircraft;
  if (!f) return false;
  f.skip();
  for (let j = 0; j < 160 && f.position.z < height - 1.4; j++) {
    f.update(0.05, 512);
    if (f.warning) break;
  }
  for (let j = 0; j < 20; j++) f.update(0.05, 0);
  f.look(yaw - f.yaw, pitch - f.pitch);
  for (let i = 0; i < 18; i++) f.update(0.05, 0);
  await field.settle(f.position.x, f.position.y);
  return Array.from(f.camera());
}
export async function survey({ send, evaluate, out }) {
  const records = [];
  const range = process.env.YONGE_SET || 'all';
  const names = process.env.YONGE_SHOTS?.split(',');
  async function snap(key, caption, poses, altitude = 0, period = 0) {
    if (names && !names.includes(key)) return;
    let ground, air;
    for (const p of poses) {
      ground = await evaluate('field.land(' + [...p, period].join(',') + ')');
      if (ground) break;
    }
    if (!ground) throw Error('No viewing position for ' + key);
    if (altitude) air = await evaluate('(' + lift + ')(' + [altitude, ground[3], ground[4]].join(',') + ')');
    assert(!altitude || air, key);
    const r = await send('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
    fs.writeFileSync(out + '/' + key + '.jpg', Buffer.from(r.data, 'base64'));
    if (air) await evaluate("document.getElementById('drone').click()");
    records.push({ key, caption, ground, air, period });
    if (records.length % 15 === 1) console.log(key, caption, air || ground);
    fs.writeFileSync(out + '/cameras.json', JSON.stringify(records));
  }
  if (range === 'retail') {
    const { shopViews } = await import('./yonge-shops.mjs');
    return shopViews(snap);
  }
  if (range === 'refits') {
    const targets = [
      ['Garden', '青年会 · 空中花园', 1480.44, -110.287, -94, -47, 34],
      ['Roof', '青年会 · 南侧圆厅与天窗', 1476.5, -214.58, 94, -32, 48],
      ['Gould', '古尔德街 · 影像中心', 1666.4, -864.064, -15, -7, 21],
      ['Illumination', '影像中心 · 夜间双层幕墙', 1666.4, -864.064, -16, -8, 22, 2],
      ['Feather', '麦格雷戈公园 · 羽毛雨棚', 1446, -7, -135, 12],
      ['Crane', '麦格雷戈公园 · 鹤雕', 1446.83, -39.11, -27, 9],
      ['Circle', '麦格雷戈公园 · 圆场', 1446, -7, -90, -42, 27],
      ['Backstage', '维多利亚街 · 剧院后门', 1685, -1143.83, 180, 7],
      ['Winter', '维多利亚街 · 冬季花园剧院后门', 1685.3, -1357, 180, 12],
      ['Grosvenor', '格罗夫纳街后巷', 1476.5, -214.58, 45, -18, 38],
    ];
    for (const [key, label, x, y, yaw, pitch, alt, time] of targets) {
      await snap(key, label, [[x, y, yaw, pitch]], alt, time);
    }
    return;
  }
  if (range !== 'civic') {
    let i = 0;
    for (const j of intersections)
      for (const a of j.arms) {
        const key = 'S' + String(++i).padStart(2, '0'),
          title = a.name || 'Lane ' + j.y;
        const side = (k, frac, z = 0) => {
          const to = (d) => armY(j, a, a.s * d);
          const d = a.length * frac;
          const poses = [];
          for (const shift of [0, -2, 2, -4, 4, -9, 9, -14, -20, -25, -31, -36, -44, -55, -66, -75]) {
            const u = Math.max(1, d + shift);
            for (const v of [0, 1.8, -1.8, 0.85, -0.85, a.r + 0.86, -a.r - 0.86]) {
              const yaw = degrees(to(u + 14) - to(u) - v * 0.9, a.s * 14);
              poses.push([j.x + a.s * u, to(u) + v, yaw, z ? -34 : 3]);
            }
          }
          return snap(k, title, poses, z);
        };
        await side(key, 0.32);
        await side('R' + key.slice(1), 0.54, j.y > 800 ? 31 : 42);
      }
  }
  if (range !== 'sides') {
    const source = civic;
    for (const [num, y, s] of source) {
      const target = Math.min(2143, Math.max(-1507, y));
      const poses = [];
      for (const lane of [1.6, 3.2, 0.5, -2.5, -4.7]) {
        for (const diff of [0, 1, -1, 2, -2, 4, -4, 7, -7, 12, -12, 18, -18]) {
          const b = target + diff,
            x = profile(b)[0] + lane * s;
          poses.push([x, b, degrees(y - b, s * (11 - lane)), 9]);
        }
      }
      await snap('Y' + num, num + ' Yonge', poses);
    }
  }
  console.log('Views', records.length);
}
