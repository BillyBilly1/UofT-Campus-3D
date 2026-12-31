// Walk up to the actual authored Link approach markers, including return
// streets, civic entrances, market places and stairs. A marker is not a
// measured portal. The separate mesh-contact check covers recessed doors.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { linkEntries } from '../src/world/campus/spadina-link/plan.js';
import { sweep } from '../src/simulation/barriers.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/facades10';
const { pass, height, sim } = load('Campus');
const boxes = sim.sim.boxes;
const exact = JSON.parse(fs.readFileSync(process.env.FULL_INVENTORY || 'qa/spadina-adversary/recheck/inventory.json')).flatMap((q) =>
  q.pieces.flatMap((f) =>
    (f.entries || []).map((t) => ({
      key: f.key,
      x: f.x + t.offset * f.ux + 0.705 * f.nx,
      y: f.y + t.offset * f.uy + 0.705 * f.ny,
    })),
  ),
);
const round = (x) => +x.toFixed(4);
const checks = linkEntries.map((t) => {
  const f = exact.find((v) => Math.hypot(t.x - v.x, t.y - v.y) < 0.02),
    b = (t.yaw * Math.PI) / 180;
  const [a, c] = [Math.cos(b), Math.sin(b)];
  function line(side) {
    let last, z;
    for (let j = 0; j <= 30; j++) {
      const r = 0.05 * j;
      const x = t.x - r * a - side * c,
        y = t.y - r * c + side * a;
      const h = height(x, y);
      const issue = !pass(x, y)
        ? 'fixed'
        : last && sweep(last, { x, y }, boxes)
          ? 'swept'
          : !Number.isFinite(h) || Math.abs(h - z) > 0.27
            ? 'grade'
            : null;
      if (issue) return { side, r: round(r), x: round(x), y: round(y), issue };
      last = { x, y };
      z = h;
    }
    return { side, free: true };
  }
  const probes = [-0.24, -0.12, 0, 0.12, 0.24].map(line);
  return {
    key: f?.key || 'alink' + t.id,
    ...t,
    measured: !!f,
    atMarker: pass(t.x, t.y),
    free: probes.some((q) => q.free),
    centre: !!probes[2].free,
    probes,
  };
});
if (checks.filter((e) => e.measured).length !== exact.length) throw Error('A recessed portal moved, re-survey');
const result = {
  count: checks.length,
  recess: exact.length,
  atMarker: checks.filter((q) => q.atMarker).length,
  direct: checks.filter((q) => q.centre).length,
  any: checks.filter((q) => q.free).length,
};
fs.writeFileSync(join(dir, 'linkwalk.json'), JSON.stringify({ result, checks }, null, 2) + '\n');
console.log(result);
for (const q of checks.filter((q) => !q.free || !q.atMarker)) console.log(q.key, q.store, q.probes[2]);
