// Read the delivered triangles independently of the generators. Test the
// slate from both sides, so an outward-facing patch behind a sash counts.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Ray, Vector3 } from 'three';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';

const read = (path) => readFileSync(path, 'utf8');
const catalogue = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const groups = JSON.parse(read('.cache/Campus-groups.json'));
const spans = new Map();
for (const [key, term] of [
  ['residence', 'St Hilda’s College'],
  ['gate', 'Trinity / inner quad'],
  ['spire', 'Ihnatowycz spire'],
  ['lantern', 'Massey College / 4 Devonshire'],
]) {
  const selected = groups.filter((r) => r.name.includes(term));
  assert.equal(selected.length, 1, term);
  addRanges(spans, selected[0], key);
}
const samples = new Map(),
  slate = [];
let tip = [0, 0, -1],
  gate = [0, 0, -1];
const drum = Array.from({ length: 8 }, (_, i) => {
  // Between the radial frames on each of the eight inclined lights.
  const t = ((i + 0.271) * Math.PI) / 4;
  const origin = new Vector3(537.622 + Math.cos(t) * 1.44, 330.374 + Math.sin(t) * 1.44, 12);
  return { ray: new Ray(origin, new Vector3(0, 0, -1)), glass: 0, opaque: 0 };
});
const hit = new Vector3();
for (const { p, material, indices, pane, runs } of campusTriangles(read, catalogue, spans)) {
  for (const [key, start, end] of runs) {
    for (let k = start; k < end; k += 3) {
      const a = indices[k] * 3,
        b = indices[k + 1] * 3,
        c = indices[k + 2] * 3;
      if (key === 'lantern') {
        if (Math.max(p[a + 1], p[b + 1], p[c + 1]) < 328 || Math.min(p[a], p[b], p[c]) > 540) continue;
        const [u, v, w] = [a, b, c].map((i) => new Vector3().fromArray(p, i));
        for (const surface of drum) {
          if (!surface.ray.intersectTriangle(u, v, w, false, hit)) continue;
          if (pane) surface.glass = Math.max(hit.z, surface.glass);
          else surface.opaque = Math.max(hit.z, surface.opaque);
        }
        continue;
      }
      if (key !== 'residence') {
        for (const i of [a, b, c]) {
          const x = p[i],
            y = p[i + 1],
            z = p[i + 2];
          if (key === 'spire' && z > tip[2]) tip = [x, y, z];
          if (key === 'gate' && x > 731 && x < 744 && y > 322.5 && y < 329.6 && z > gate[2]) gate = [x, y, z];
        }
        continue;
      }
      if (Math.max(p[a + 2], p[b + 2], p[c + 2]) < 9.2) continue;
      if (!pane && material[a / 3] !== Math.fround(0.0219)) continue;
      const pts = [a, b, c].map((i) => new Vector3().fromArray(p, i));
      if (!pane) {
        slate.push(pts);
        continue;
      }
      const zs = pts.map((r) => r.z);
      if (Math.abs(Math.max(...zs) - Math.min(...zs) - 1.361) > 0.002) continue;
      const [u, v, w] = pts;
      const normal = v.clone().sub(u).cross(w.clone().sub(u)).normalize();
      const centre = new Vector3();
      for (const d of ['x', 'y', 'z']) {
        const q = pts.map((t) => t[d]);
        centre[d] = (Math.max(...q) + Math.min(...q)) * 0.5;
      }
      samples.set(
        centre
          .toArray()
          .map((x) => x.toFixed(3))
          .join(','),
        { centre, normal },
      );
    }
  }
}
const clipped = new Set(),
  point = new Vector3();
for (const [name, { centre, normal }] of samples) {
  const across = new Vector3(-normal.y, normal.x, 0);
  for (const lateral of [-0.383, 0, 0.383])
    for (const rise of [-0.577, -0.27, 0.157, 0.568]) {
      const start = centre.clone().addScaledVector(across, lateral).addScaledVector(normal, 0.16);
      start.z += rise;
      const ray = new Ray(start, normal.clone().negate());
      if (slate.some(([a, b, c]) => ray.intersectTriangle(a, b, c, false, point) && point.distanceTo(start) < 1.33))
        clipped.add(name);
    }
}
console.log({ dormers: samples.size, sections: samples.size * 12, clipped: clipped.size, tip, gate });
assert.equal(clipped.size, 0, [...clipped].join(' / '));
assert.equal(samples.size, 78);
for (const { glass, opaque } of drum) {
  assert(
    glass > 5.24 && glass < 5.51 && Math.abs(opaque - 3.112) < 0.005,
    'Massey lantern has an obstructed or missing light ' + [glass, opaque],
  );
}
console.log(drum.length, 'Massey skylight facets clear down to the recessed drum');
assert(
  Math.abs(tip[0] - 748.802) < 0.032 && Math.abs(tip[1] - 589.444) < 0.032 && Math.abs(tip[2] - 32.509) < 0.003,
  'Conservatory cross ' + tip,
);
assert(
  Math.abs(gate[2] - 18.836) < 0.003 && gate[0] > 735 && gate[0] < 736.5 && gate[1] > 327.5,
  'Trinity return ' + gate,
);
