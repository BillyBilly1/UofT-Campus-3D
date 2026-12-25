// Shoot short vertical rays through a sparse set of ground samples in a
// single pass over the static mesh. This includes bespoke steps and curbs
// that a height field made solely from land-use polygons cannot see.
import { groundAt } from './garden-corridor.js';
import { modelCount, CedarA, CedarB, diameter } from './tree-sites.js';

const width = 6;
const cell = (x, y) => x * 16384 + y;
const bin = (x) => Math.floor(x / width);
export function traceGround(mesh, samples) {
  const bins = new Map();
  for (const q of samples) {
    q.bank = groundAt(q.x, q.y);
    const id = cell(bin(q.x), bin(q.y));
    let list = bins.get(id);
    if (!list) bins.set(id, (list = []));
    list.push(q);
  }
  const { pages, size, length, words } = mesh.core.raw;
  const groups = mesh.groups;
  let group = 0;
  for (let i = 0; i < length; i += 3) {
    const page = Math.floor(i / size),
      a = (i % size) * 12,
      f = pages[page];
    if (words[page][a + 11] || f[a + 10] < -5 || f[a + 2] > 5 || f[a + 2] < -1) continue;
    let x = f[a],
      y = f[a + 1],
      z = f[a + 2];
    let j = ((i + 1) % size) * 12,
      k = ((i + 2) % size) * 12;
    const g = a < j ? f : pages[page + 1],
      h = a < k ? f : pages[page + 1];
    const ux = g[j] - x,
      uy = g[j + 1] - y,
      vx = h[k] - x,
      vy = h[k + 1] - y;
    const den = ux * vy - uy * vx;
    if (den < 0.001) continue;
    const uz = g[j + 2] - z,
      vz = h[k + 2] - z;
    const sx = (uz * vy - uy * vz) / den,
      sy = (ux * vz - uz * vx) / den;
    if (sx * sx + sy * sy > 0.62) continue;
    const left = x + Math.min(0, ux, vx),
      right = x + Math.max(0, ux, vx);
    const bottom = y + Math.min(0, uy, vy),
      top = y + Math.max(0, uy, vy);
    for (let cx = bin(left); cx <= bin(right); cx++)
      for (let cy = bin(bottom); cy <= bin(top); cy++) {
        const list = bins.get(cell(cx, cy));
        if (!list) continue;
        for (const q of list) {
          if (q.x < left || q.x > right || q.y < bottom || q.y > top) continue;
          const dx = q.x - x,
            dy = q.y - y;
          const u = dx * vy - dy * vx,
            v = dy * ux - dx * uy;
          if (u < -1e-6 || v < -1e-6 || u + v > den + 1e-6) continue;
          const level = z + sx * dx + sy * dy;
          if (level > q.z + 1.75) continue;
          const relief = q.bank > 0.0951 && Math.abs(level - q.bank) < 0.078 && Math.abs(f[a + 10] - 0.0217) < 0.00001;
          const bed =
            Math.abs(f[a + 10] - 0.0217) < 0.00001 && level <= q.z + 0.51 && Math.abs(sx) + Math.abs(sy) < 0.01;
          if (level > q.z + 0.229 && !relief && !bed) {
            if (level > (q.over ?? -1)) {
              q.over = level;
              q.overTag = +f[a + 10].toFixed(4);
              q.overColor = (words[page][a + 8] & 0xffffff).toString(16);
              while (groups[group + 1]?.[1] <= i) group++;
              q.overGroup = groups[group]?.[0];
            }
            continue;
          }
          if (level <= (q.floor ?? -Infinity)) continue;
          while (groups[group + 1]?.[1] <= i) group++;
          q.floor = level;
          q.group = groups[group]?.[0];
          q.tag = +f[a + 10].toFixed(4);
          q.rgb = words[page][a + 8] & 0xffffff;
          q.sx = sx;
          q.sy = sy;
          q.layer = f[a + 9];
        }
      }
  }
}

export function rootSamples(mesh) {
  const queries = [];
  const sites = [];
  for (const tree of mesh.grove.placements) {
    if ((tree.model >= modelCount && tree.detailDistance !== 62) || tree.model === CedarA || tree.model === CedarB)
      continue;
    const { x, y, z } = tree.origin;
    const r = (tree.model < modelCount ? diameter[tree.model] * 0.005 : 0.217) * tree.scaleXY;
    const width = Math.max(0.427, Math.min(0.764, r + 0.374));
    const centre = { x, y, z },
      rim = [];
    queries.push(centre);
    for (let j = 0; j < 8; j++) {
      const angle = (j * Math.PI) / 4;
      const q = { x: x + Math.cos(angle) * width, y: y + Math.sin(angle) * width, z };
      rim.push(q);
      queries.push(q);
    }
    sites.push({ tree, r, width, centre, rim });
  }
  traceGround(mesh, queries);
  return sites;
}
