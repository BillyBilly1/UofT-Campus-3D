import { wallGrid } from './light-rays.js';
import { downlights } from './lamp-survey.js';
import { tile, samples, levels, bottom, height, gridWords } from '../src/engine/geometry/light-grid.js';
import { readFileSync } from 'node:fs';
import { Color } from 'three';
const extras = JSON.parse(readFileSync('src/engine/renderer/lamps.json'));
const key = (i, j) => i * 16384 + j;
const region = (v) => Math.floor(v / tile);
const encode = (v) => Math.round(Math.min(255, Math.sqrt(Math.max(v, 0)) * 116));
const vector = (v) => Math.round(127.5 * (v + 1));

export function lighting(mesh, meta, zone) {
  const begin = performance.now();
  const sources = [...meta.lights];
  if (zone === 'Campus')
    for (const p of extras) {
      const [x, y, z, r] = p;
      if (!sources.some(([a, b, c]) => (x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2 < 1.8 ** 2))
        sources.push([x, y, z, r, p[4] ?? (r < 7 ? 14 : 36), p[5] ?? 0xffc388, p[6] ?? 0]);
    }
  const fixtures = downlights(mesh.core.raw, sources);
  sources.push(...fixtures);
  meta.lights = sources.filter((p) => p[6] !== 6);
  const pages = new Map();
  let minX = Infinity,
    minY = Infinity,
    maxX = -Infinity,
    maxY = -Infinity;
  for (const [x, y, , r] of sources) {
    for (let i = region(x - r); i <= region(x + r); i++)
      for (let j = region(y - r); j <= region(y + r); j++) {
        const dx = Math.max(0, Math.abs(x - (i + 0.5) * tile) - 0.5 * tile);
        const dy = Math.max(0, Math.abs(y - (j + 0.5) * tile) - 0.5 * tile);
        if (dx * dx + dy * dy > r * r) continue;
        if (!pages.has(key(i, j))) pages.set(key(i, j), { i, j, id: pages.size + 1 });
        minX = Math.min(minX, i);
        minY = Math.min(minY, j);
        maxX = Math.max(maxX, i);
        maxY = Math.max(maxY, j);
      }
  }
  const width = maxX - minX + 1,
    rows = maxY - minY + 1;
  const columns = Math.ceil(Math.sqrt(pages.size + 1)),
    side = columns * samples,
    stride = side * side;
  if (columns > 255 || side > 2048 || !pages.size) throw Error('Light grid out of range');
  const slice = stride * levels;
  const cells = new Float32Array(6 * slice);
  const makeRay = wallGrid(mesh.core.raw, sources);
  let rays = 0,
    shaded = 0;
  for (const source of sources) {
    const [x, y, z, r, p, col, kind] = source;
    const aperture = kind === 1 || kind === 3 || kind === 5 || kind === 6;
    const tint = new Color(col);
    const blocked = makeRay(source);
    const cutoff = r * r;
    for (let a = Math.ceil(x - r); a <= x + r; a++)
      for (let b = Math.ceil(y - r); b <= y + r; b++) {
        const dx = x - a,
          dy = y - b,
          d2 = dx * dx + dy * dy;
        if (d2 >= cutoff) continue;
        const i = region(a),
          j = region(b),
          page = pages.get(key(i, j));
        if (!page) continue;
        const base =
          (page.id % columns) * samples +
          ((page.id / columns) | 0) * samples * side +
          (a - i * tile) +
          (b - j * tile) * side;
        for (let k = 0; k < levels; k++) {
          const dz = z - (bottom + height * k),
            len2 = d2 + dz * dz;
          if (len2 >= cutoff) continue;
          const len = Math.max(0.01, Math.sqrt(len2));
          const u = aperture ? Math.min(1, Math.max(0, (dz / len - 0.278) / 0.45)) : 1;
          const cone = aperture ? 0.072 + 0.928 * u * u * (3 - 2 * u) : 1;
          const span = 1 - (len2 / cutoff) ** 2;
          const power = (p * span * span * cone) / (Math.PI * (len2 + 1.325));
          if (power < 0.0025) continue;
          rays++;
          let value = power;
          if (blocked(-dx, -dy, -dz, len)) {
            shaded++;
            continue;
          }
          const position = (base + k * stride) * 6;
          cells[position] += value * tint.r;
          cells[position + 1] += value * tint.g;
          cells[position + 2] += value * tint.b;
          const gain = (value * (0.3 * tint.r + 0.59 * tint.g + 0.11 * tint.b)) / len;
          cells[position + 3] += dx * gain;
          cells[position + 4] += dy * gain;
          cells[position + 5] += dz * gain;
        }
      }
  }
  const bytes = new Uint8Array(gridWords * 4 + width * rows * 4 + slice * 8);
  new Int32Array(bytes.buffer, 0, gridWords).set([minX, minY, width, rows, side, levels, columns, pages.size]);
  const lookup = bytes.subarray(gridWords * 4, gridWords * 4 + width * rows * 4),
    field = bytes.subarray(gridWords * 4 + width * rows * 4);
  for (const { i, j, id } of pages.values()) {
    const slot = (i - minX + (j - minY) * width) * 4;
    lookup[slot] = id % columns;
    lookup[slot + 1] = (id / columns) | 0;
    const start = (id % columns) * samples + ((id / columns) | 0) * side * samples;
    for (let y = 0; y < samples; y++)
      for (let x = 0; x < samples; x++) {
        let read = start + x + y * side;
        if (x === tile || y === tile) {
          const adjacent = pages.get(key(i + +(x === tile), j + +(y === tile)));
          if (!adjacent) continue;
          read =
            (adjacent.id % columns) * samples +
            ((adjacent.id / columns) | 0) * side * samples +
            (x % tile) +
            (y % tile) * side;
        }
        for (let k = 0; k < levels; k++) {
          const offset = 6 * (read + k * stride),
            dest = 4 * (start + x + y * side + k * stride);
          const r = cells[offset],
            g = cells[offset + 1],
            b = cells[offset + 2];
          const luminance = 0.3 * r + 0.59 * g + 0.11 * b;
          if (luminance < 0.0025) continue;
          field[dest] = encode(r);
          field[dest + 1] = encode(g);
          field[dest + 2] = encode(b);
          const w = dest + slice * 4;
          // Direction is premultiplied by encoded energy, so an unlit probe
          // interpolates without rotating the incident light toward −XYZ.
          const weight = Math.min(1, Math.sqrt(luminance) * 1.4);
          for (let t = 0; t < 3; t++) field[w + t] = Math.round(weight * vector(cells[offset + 3 + t] / luminance));
          field[w + 3] = Math.round(255 * weight);
        }
      }
  }
  meta.illumination = {
    sources: sources.length,
    bakedOnly: sources.length - meta.lights.length,
    inferred: fixtures.length,
    tiles: pages.size,
    side,
  };
  console.log(zone, 'light atlas', meta.illumination, { rays, shaded, ms: Math.round(performance.now() - begin) });
  return bytes;
}
