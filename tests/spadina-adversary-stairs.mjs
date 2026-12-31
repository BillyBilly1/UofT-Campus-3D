// One-off stair portal, survey coords in the original market frame. Compare
// the packed collision field with the four surveyed 235 Spadina stair treads.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { east, north } from '../src/simulation/spadina-origin.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/final';
const { pass, height } = load('Campus');
const round = (n) => +n.toFixed(4),
  len = Math.hypot(0.34, 14.57);
const paths = [];
for (const side of [-0.27, 0, 0.27]) {
  let prior,
    peak = 0,
    first = null,
    blocked = 0;
  const samples = [];
  const u = 0.934 + side;
  for (let i = 0; i <= 320; i++) {
    const d = -2.4 + i * 0.01;
    const x = east + 22.89 + (-0.34 * u + 14.57 * d) / len,
      y = north - 187.9 + (-14.57 * u - 0.34 * d) / len;
    const z = height(x, y),
      open = pass(x, y);
    if (!open) {
      if (!first) first = { d: round(d), x: round(x), y: round(y) };
      if (d < -0.25) blocked++;
    }
    if (open && prior !== undefined) peak = Math.max(peak, Math.abs(z - prior));
    if (i % 10 === 0 || (open && prior !== undefined && Math.abs(z - prior) > 0.015))
      samples.push({ d: round(d), z: round(z), open });
    prior = open ? z : undefined;
  }
  paths.push({ side, blocked, first, peak: round(peak), samples });
  console.log('235 ICHA', side, blocked, 'early obstructions. First hit', first, 'maximum rise', round(peak));
}
fs.writeFileSync(join(dir, 'tea-stairs.json'), JSON.stringify(paths, null, 2) + '\n');
