// Check the 17 Crescent stoops from the side rails and the sidewalk, with
// several lateral approaches. The normal guide test uses only the centre.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { stoops } from '../src/simulation/campus/crescent-houses.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/recheck';
const { pass, height } = load('Campus');
const round = (n) => +n.toFixed(3);
const rows = stoops.map(({ number, x, y }) => {
  const paths = [];
  for (const shift of [-0.36, -0.2, 0, 0.2, 0.36]) {
    const ledges = [],
      blocks = [];
    let prev;
    for (let t = 160; t >= 0; t--) {
      const X = x + t / 100,
        Y = y + shift;
      if (!pass(X, Y)) {
        blocks.push(t);
        continue;
      }
      const z = height(X, Y);
      if (prev == null || Math.abs(z - prev) > 0.008) ledges.push([t, round(z)]);
      prev = z;
    }
    paths.push({ shift, blocked: blocks.filter((t) => t >= 36), closedBefore: blocks[0], ledges });
  }
  const clear = [];
  for (let t = 0; t <= 180; t++) {
    const Y = y + (t - 90) / 100;
    if ([0.4, 0.6, 0.8, 1, 1.25].every((dx) => pass(x + dx, Y))) clear.push(t - 90);
  }
  const sidewalk = [];
  for (let t = 0; x + 1.6 + t / 100 <= 129.16; t++)
    if (!pass(x + 1.6 + t / 100, y)) sidewalk.push(round(x + 1.6 + t / 100));
  return { number, x, y, paths, walkWidth: [clear[0], clear.at(-1)], sidewalk: [sidewalk[0], sidewalk.at(-1)] };
});
fs.writeFileSync(join(dir, 'west-stoops.json'), JSON.stringify(rows, null, 2) + '\n');
console.log(
  rows.length,
  'porches',
  rows.flatMap((r) => r.paths).filter((p) => p.blocked.length || p.closedBefore !== 35).length,
  'failures',
  rows.filter((r) => r.sidewalk[0] != null).map((r) => [r.number, r.sidewalk]),
  new Set(rows.map((r) => JSON.stringify(r.walkWidth))),
);
