// A screen for repeated layouts, not an architectural judgement. Compare
// orthographic first-hit masks, including reflected plans in terrace rows.
// The original colour and material measurements remain separate.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
const columns = 60,
  rows = 56;
const samples = [];
export function recordLayout(q, m) {
  const { row, front: g } = q;
  if (
    !g ||
    row.replaced ||
    row.base > 0 ||
    q.f.path ||
    row.source === 'Reference' ||
    m.faceCover < 0.76 ||
    m.glass < 0.06 ||
    q.w < 3 ||
    q.w > 48
  )
    return;
  const pixels = new Uint8Array(rows * columns);
  const fine = new Map();
  for (let i = 0; i < g.opaque.length; i += 3) {
    const p = g.opaque[i];
    if (g.glass[i] < p || Math.abs(p) > 1.2) continue;
    const bucket = Math.round(p * 20);
    fine.set(bucket, (fine.get(bucket) || 0) + 1);
  }
  if (!fine.size) return;
  const plane = Array.from(fine).sort((a, b) => b[1] - a[1])[0][0] / 20;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < columns; i++) {
      const at = Math.floor((0.3 + j * 0.14) / g.step) * g.nx + Math.floor(((i + 0.5) * g.nx) / columns);
      if (at >= g.opaque.length) continue;
      const depth = Math.min(g.opaque[at], g.glass[at]);
      const mask =
        depth > 4
          ? 0
          : g.glass[at] < g.opaque[at]
            ? 1
            : depth < plane - 0.22
              ? 2
              : depth < plane - 0.058
                ? 3
                : depth > plane + 0.18
                  ? 4
                  : depth > plane + 0.05
                    ? 5
                    : 0;
      pixels[i + j * columns] = mask;
    }
  samples.push({
    x: q.x,
    y: q.y,
    owner: row.key,
    id: q.id,
    source: row.source,
    unit: q.unit,
    w: q.w,
    road: m.road || '',
    label: m.label,
    focus: !!row.focus,
    pixels,
  });
}
function match(a, b, mirror) {
  let numerator = 0,
    denominator = 0,
    touched = 0;
  for (let i = 0; i < a.length; i++) {
    const x = a[i],
      y = mirror ? b[i + columns - 1 - 2 * (i % columns)] : b[i];
    if (!(x || y)) continue;
    const weight = i < columns * 23 ? 2 : 1;
    denominator += weight;
    if (x === y) numerator += weight;
    touched++;
  }
  return touched < columns * rows * 0.13 ? 0 : numerator / denominator;
}
export function savePairs(dir) {
  const links = [];
  const round = (x) => +x.toFixed(4);
  for (let i = 0; i < samples.length; i++)
    for (let k = 0; k < i; k++) {
      const a = samples[i],
        b = samples[k];
      if (a.owner === b.owner || a.unit !== b.unit || a.road !== b.road || !a.road) continue;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist > 65 || dist < 3 || Math.min(a.w, b.w) / Math.max(a.w, b.w) < 0.84) continue;
      const plain = match(a.pixels, b.pixels, false),
        mirror = match(a.pixels, b.pixels, true);
      const asRow = (x) => ({ key: x.id, label: x.label, w: round(x.w), at: [round(x.x), round(x.y)] });
      links.push({
        a: asRow(a),
        b: asRow(b),
        source: a.source,
        street: a.road,
        unit: a.unit,
        distance: round(dist),
        same: round(plain),
        mirror: round(mirror),
        overlap: round(Math.max(plain, mirror)),
      });
    }
  links.sort((a, b) => b.overlap - a.overlap);
  writeFileSync(join(dir, 'near-neighbours.json'), JSON.stringify(links) + '\n');
  console.log(
    'Eligible views',
    samples.length,
    'nearby pairs',
    links.length,
    'over .75',
    links.filter((z) => z.overlap >= 0.75).length,
  );
}
