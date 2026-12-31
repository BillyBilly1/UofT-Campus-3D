// Door geometry from the north building authors. Use the same body radius
// as the game, including analytic sweep tests for posts between samples.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { bodyRadius, indexBarriers, sweep, collides } from '../src/simulation/barriers.js';
import { blocked } from '../src/simulation/campus/scene.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/after';
const files = process.argv.slice(2);
const local = process.env.DRAFT === '1';
const read = (p) => JSON.parse(fs.readFileSync(p));
const reports = files.map(read);
const anchors = reports.length ? reports.flatMap((q) => q.paths) : read(join(dir, 'paths.json'));
const round = (x) => +x.toFixed(3);
const { sim, height } = load('Campus');
const boxes = local ? reports.flatMap((q) => q.blocks) : sim.sim.boxes;
if (local) indexBarriers(boxes, boxes.length);
const inventory = read(join(dir, 'inventory.json'));
const ids = new Map(inventory.map((q) => [String(q.id), q]));
function owner({ entry: e, id }) {
  const label = String(id).toLowerCase();
  if (ids.has(label)) return ids.get(label).key;
  const found = inventory.filter((q) => q.zone === 'Campus' && q.label.toLowerCase().includes(label));
  if (found.length === 1) return found[0].key;
  const best = inventory
    .filter(
      (q) =>
        q.zone === 'Campus' && q.box[0] - 1 <= e.x && q.box[1] - 1 <= e.y && q.box[2] + 1 >= e.x && q.box[3] + 1 >= e.y,
    )
    .map((q) => {
      const distance = Math.min(
        ...q.ring.map(([x, y], i) => {
          const [endX, endY] = q.ring[(i + 1) % q.ring.length],
            dx = endX - x,
            dy = endY - y;
          const t = Math.max(0, Math.min(1, ((e.x - x) * dx + (e.y - y) * dy) / (dx * dx + dy * dy || 1)));
          return Math.hypot(e.x - x - dx * t, e.y - y - dy * t);
        }),
      );
      return { key: q.key, distance };
    })
    .sort((a, b) => a.distance - b.distance)[0];
  return best?.distance < 0.75 ? best.key : null;
}
const groups = new Map(),
  result = [];
for (const q of anchors) {
  const { id, bend, entry, k, width, yStart, d, road } = q;
  if (Math.abs(Math.hypot(k.x, k.y) - 1) > 1e-4 || !Number.isFinite(d + yStart + width + bend))
    throw Error('Malformed entrance ' + id);
  const key = owner(q);
  const seq = groups.get(key) || 0;
  groups.set(key, seq + 1);
  const start = yStart + 0.45,
    end = Math.max(start + 0.3, d + 0.48);
  const at = (distance, offset = 0) => {
    const sideways = offset + bend * Math.max(0, Math.min(1, (distance - yStart) / Math.max(0.001, d - yStart)));
    return { x: entry.x - k.x * distance + k.y * sideways, y: entry.y - k.y * distance - k.x * sideways };
  };
  const xy = (p) => [round(p.x), round(p.y)];
  const probe = (offset) => {
    const steps = Math.ceil(Math.hypot(end - start, bend) / 0.09);
    let prev, level;
    for (let i = 0; i <= steps; i++) {
      const p = at(start + ((end - start) * i) / steps, offset);
      const z = height(p.x, p.y);
      let issue = null;
      if (blocked(p.x, p.y, boxes)) issue = collides(p.x, p.y, boxes) ? 'fixed' : 'outline';
      else if (prev && sweep(prev, p, boxes)) issue = 'swept';
      else if (!Number.isFinite(z) || (prev && Math.abs(level - z) > 0.27)) issue = 'ledge';
      if (issue) {
        const near = boxes
          .filter((b) => p.x > b.left - 0.35 && p.x < b.right + 0.35 && p.y > b.bottom - 0.35 && p.y < b.top + 0.35)
          .map((b) => [b.left, b.bottom, b.right, b.top].map(round));
        return { point: xy(p), issue, near };
      }
      prev = p;
      level = z;
    }
    return null;
  };
  const first = probe(0),
    room = width * 0.5 - bodyRadius;
  let alternate = null;
  if (first)
    for (let side = 0.07; side < room && alternate === null; side += 0.07)
      for (const f of [-1, 1]) {
        if (!probe(side * f)) {
          alternate = round(side * f);
          break;
        }
      }
  const endPoint = at(d);
  result.push({
    key,
    index: seq,
    id,
    road,
    entry: xy(entry),
    stairs: xy(at(start)),
    pavement: xy(endPoint),
    start: round(start),
    d: round(d),
    overhang: round(yStart - d),
    width: round(width),
    cameraPass: !blocked(endPoint.x, endPoint.y, boxes),
    first,
    alternate,
    pass: !first || alternate !== null,
  });
}
if (files.length) fs.writeFileSync(join(dir, 'paths.json'), JSON.stringify(anchors) + '\n');
const suffix = local ? 'draft-' : '';
fs.writeFileSync(join(dir, suffix + 'landings.json'), JSON.stringify(result) + '\n');
console.log(
  local ? 'DRAFT' : 'PACKED',
  result.length,
  'doors',
  groups.size,
  'owners',
  result.filter((r) => !r.key).length,
  'unmatched',
  result.filter((r) => r.first).length,
  'centre hit',
  result.filter((r) => !r.pass).length,
  'no lane',
  result.filter((r) => !r.cameraPass).length,
  'pavement blocked',
);
for (const r of result.filter((r) => r.first || !r.cameraPass || r.overhang > 0.1))
  console.log(
    r.key,
    r.id,
    r.road,
    r.entry,
    r.pavement,
    r.first?.issue,
    r.first?.point,
    r.alternate,
    r.first?.near?.[0],
    r.overhang > 0 ? 'overhang ' + r.overhang : '',
  );
