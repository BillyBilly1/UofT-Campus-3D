// Orthographic coverage of the delivered Campus envelopes. A pitched
// roof can look complete in a wireframe even if its top is back-facing.
// Compare the first intersection from above with the visible upper skin.
// Usage: node tools/campus-roof-audit.js [build root] [name regex or --survey]
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { addRanges, campusTriangles } from './campus-triangles.js';
import { roofSlate } from '../src/engine/materials/masonry.js';

const root = process.argv[2] || '.';
const read = (path) => readFileSync(join(root, path), 'utf8');
const snapshot = existsSync(join(root, 'groups.json'));
const catalogue = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const groups = JSON.parse(read(snapshot ? 'groups.json' : '.cache/Campus-groups.json'));
const world = JSON.parse(read(snapshot ? 'world.json' : 'docs/world.json')).filter((g) => g.zone === 'Campus');
// The broad inspection also includes massing and context. Use a shared
// height field to reject ceilings underneath roofs from adjacent groups.
// Keep individual runs for the detailed checks, where another building
// should not conceal a missing surface on the project under review.
const survey = process.argv[3] === '--survey';
const filter = process.argv[3]
  ? new RegExp(process.argv[3], 'i')
  : /^(Trinity \/ (south|inner)|Robarts (Library \/ (triangular|glazed)|Common )|Thomas Fisher Rare|Claude T. Bissell|Clara Benson Building|Warren Stevens Building|Ramsay Wright|Newman (Centre|Chapel)|John Downey House|Rotman (North|South)|85 St George \/ Whitney Hall|Whitney Hall \/ east|One Spadina \/|Daniels \/ four north|University College \/ (Sir Daniel|garden front|patinated|paired round|west rotunda)|Morrison (?:Hall |\/)|Ferguson \/ garden|Simcoe Hall \/|North Borden \/|Hart House \/ upright|(?:Willcocks|Robert) \/ \d)/;
// A half turn in a folded roof or a mirrored dormer can reverse only
// one face. Check these returns in isolation as well as in the survey.
const roofReturns = [
  '79 St George / Helen Gardiner Phelan Playhouse',
  'Ihnatowycz spire',
  '496 Yonge slate mansard',
  'St Nicholas cottages, Oak to Beech',
  '6–14 Irwin, five arched storefronts',
  '7–19 Irwin houses and salons',
  '23–29 Irwin',
];
// These pitches and glazed roofs used to face inward. Check the
// material together with its owner so an unrelated soffit in another
// building cannot mask a recurrence or produce a spurious failure.
const restored = [
  [/^University College \/ paired round/, [0.18, 0.181, roofSlate]],
  [/^Hart House \/ upright/, [0.24]],
  [/^One Spadina \/ end gables/, [0.0214, 0.0231]],
  [/^Simcoe Hall \//, [0.365, 0.214]],
  [/^North Borden \//, [0.341]],
  [/6–14 Irwin, five arched storefronts/, [0.19]],
  [/^79 St George \/ Helen Gardiner/, [0.233, 0.237]],
];
const spans = new Map();

const rows = [];
const available = groups
  .map((g, index) => ({ g, w: world[index], index }))
  .filter(({ g, w }) => {
    if (!g.spans?.length) return false;
    assert.equal(g.name, w.name);
    return survey ? w.file?.includes('/buildings/') && w.bounds[5] >= 4 :
      filter.test(g.name) || (!process.argv[3] && roofReturns.some(name=>g.name.includes(name)));
  });
function grid([x, y, , a, b], step) {
  const nx = Math.ceil((a - x) / step),
    ny = Math.ceil((b - y) / step);
  const n = nx * ny;
  assert(n < (survey ? 2.5e8 : 2e7), 'Check the survey bounds');
  return {
    nx,
    ny,
    step,
    x: x + step * 0.379,
    y: y + step * 0.615,
    above: new Float32Array(n),
    below: new Float32Array(n),
    finish: new Float32Array(n),
    owner: survey ? new Uint16Array(n) : null,
  };
}
let all;
if (survey) {
  assert(groups.length < 65535);
  const get = (i, fn) => fn(...available.map(({ w }) => w.bounds[i]));
  all = grid([get(0, Math.min), get(1, Math.min), 0, get(3, Math.max), get(4, Math.max)], 0.25);
}
for (const { g, w, index } of available) {
  const row = { w, index, stats: new Map(), sky: 0, grid: all ?? grid(w.bounds, 0.125) };
  rows.push(row);
  addRanges(spans, g, row);
}
assert(rows.length);
for (const { p, material, indices, pane, runs } of campusTriangles(read, catalogue, spans)) {
  for (const [row, start, end] of runs) {
    const { x, y, nx, ny, above, below, finish, step, owner } = row.grid;
    for (let i = start; i < end; i += 3) {
      const a = 3 * indices[i],
        b = 3 * indices[i + 1],
        c = 3 * indices[i + 2];
      const z = p[a + 2],
        zz = p[b + 2],
        zzz = p[c + 2];
      if (Math.max(z, zz, zzz) < 3.95) continue;
      const u = p[a],
        v = p[a + 1],
        du = p[b] - u,
        dv = p[b + 1] - v,
        eu = p[c] - u,
        ev = p[c + 1] - v;
      const det = du * ev - dv * eu;
      if (Math.abs(det) < 1e-10) continue;
      // Glazing transmits light from both sides. Only opaque back-faces
      // with no coincident visible counter-face are candidates.
      const back = !pane && det < 0;
      const buffer = back ? below : above;
      const l = Math.max(0, Math.ceil((u + Math.min(0, du, eu) - x) / step));
      const r = Math.min(nx - 1, Math.floor((u + Math.max(0, du, eu) - x) / step));
      const low = Math.max(0, Math.ceil((v + Math.min(0, dv, ev) - y) / step));
      const high = Math.min(ny - 1, Math.floor((v + Math.max(0, dv, ev) - y) / step));
      for (let k = low; k <= high; k++) {
        const py = y + k * step - v;
        for (let j = l; j <= r; j++) {
          const px = x + j * step - u;
          const f = (px * ev - py * eu) / det,
            g = (du * py - dv * px) / det;
          if (f < 0 || g < 0 || f + g > 1) continue;
          const m = k * nx + j;
          const h = z + (zz - z) * f + (zzz - z) * g;
          if (h > buffer[m]) {
            buffer[m] = h;
            if (back) finish[m] = material[indices[i]];
            if (owner && buffer[m] >= Math.max(above[m], below[m])) owner[m] = row.index;
          }
        }
      }
    }
  }
}
let bad = 0,
  scanned = 0,
  candidates = 0;
const lookup = new Map(rows.map((r) => [r.index, r]));
for (const row of survey ? [rows[0]] : rows) {
  const { x, y, nx, above, below, finish, step, owner } = row.grid;
  for (let i = 0; i < above.length; i++) {
    if (Math.max(below[i], above[i]) < 4) continue;
    const group = owner ? lookup.get(owner[i]) : row;
    group.sky++;
    if (below[i] - above[i] < 0.09) continue;
    const k = finish[i];
    if (k === Math.fround(roofSlate)) bad++;
    const stats = group.stats;
    if (!stats.has(k)) stats.set(k, { n: 0, delta: 0 });
    const f = stats.get(k);
    f.n++;
    if (f.delta < below[i] - above[i]) {
      f.x = x + (i % nx) * step;
      f.y = y + Math.floor(i / nx) * step;
      f.z = below[i];
      f.delta = below[i] - above[i];
    }
  }
}
for (const {
  w,
  stats,
  sky,
  grid: { step },
} of rows) {
  scanned += sky;
  const area = (n) => (step * step * n).toFixed(2);
  const suspect = [...stats.values()].reduce((a, f) => a + f.n, 0);
  if (survey && !suspect) continue;
  if (suspect) candidates++;
  console.log(
    w.id,
    w.name.split('/')[0].trim(),
    area(sky),
    'm²',
    survey ? 'step ' + step.toFixed(3) + ' m | check ' + area(suspect) + ' m²' : '',
    [...stats.entries()]
      .filter(([, f]) => f.n >= (survey ? 1 : 5))
      .sort((a, b) => b[1].n - a[1].n)
      .map(
        ([k, f]) =>
          k.toFixed(4) + ' × ' + area(f.n) + ' m² at ' + [f.x, f.y, f.z].map((v) => v.toFixed(2)).join(','),
      )
      .join(' / '),
  );
}
console.log(
  rows.length,
  'groups,',
  scanned,
  'samples above 4 m,',
  bad,
  'uncovered downward slate samples,',
  candidates,
  'groups with candidates',
);
// Thin shadow returns and fins can legitimately face downwards, slate
// roofs must always expose the upper face to a high camera.
if (survey && process.argv.includes('--check-slate'))
  assert.equal(bad, 0, 'Back-facing slate on a visible campus roof');
if (!process.argv[3]) {
  for (const name of roofReturns)
    assert(rows.some(({w})=>w.name.includes(name)), 'Missing roof return ' + name);
  assert.equal(bad, 0, 'Back-facing slate over an open roof');
  for(const [pattern, codes] of restored){
    const walls=rows.filter(({w})=>pattern.test(w.name));
    assert(walls.length, 'Missing roof group ' + pattern);
    for(const {w,stats} of walls)for(const code of codes){
      const holes=stats.get(Math.fround(code))?.n || 0;
      assert.equal(holes,0,w.name+' / '+code+' downward roof samples');
    }
  }
}
