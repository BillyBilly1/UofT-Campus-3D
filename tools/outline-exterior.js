// Orthographic first contacts on measured walls. Coordinates are in
// centimetres, axis ±1 is outward X, ±2 outward Y. All returned indices
// point into the current near mesh. There is no fallback wall.
import { readFileSync } from 'node:fs';
import { Triangle, Vector3 } from 'three';

export function exteriorCoverage() {
  const reach = .14;
  const survey = JSON.parse(readFileSync('assets/Campus/survey/exterior.json'));
  const trim = JSON.parse(readFileSync('assets/Campus/survey/exterior-trim.json'));
  const hits = [], groups = new Map(), details = new Set();
  const key = (u, z) => Math.floor(u / 2) + 4096 * Math.floor(z / 2);
  for (const name of new Set([...Object.keys(survey), ...Object.keys(trim)])) {
    const axes = [new Map(), new Map()];
    const edges = (trim[name] ?? []).map(([x, y, z]) => new Vector3(x / 100, y / 100, z / 100));
    // Only a surveyed low detail can request an exception below the
    // first storey. The actual face must still touch that detail.
    const lowEdges=edges.filter(p=>p.z<=3.16+reach);
    groups.set(name, { axes, edges, lowEdges });
    for (const [x, y, z, axis] of survey[name] ?? []) {
      const east = Math.abs(axis) === 1;
      const u = (east ? y : x) / 100, depth = (east ? x : y) / 100;
      const sample = { u, z: z / 100, depth, axis: Math.sign(axis), best: -1, face: -1 };
      hits.push(sample);
      const bin = axes[east ? 0 : 1], k = key(u, z / 100);
      if (!bin.has(k)) bin.set(k, []);
      bin.get(k).push(sample);
    }
  }

  // Use the largest matching source face, favouring the glazing over
  // its room back. A sample can only see faces in its own source group.
  function project(bin, id, x, y, z, u, v, j, l, m, n, pane, minimum) {
    const det = v * n - j * m;
    if (!bin.size || Math.abs(det) < minimum) return;
    const left = Math.floor((y + Math.min(0, v, m)) / 2), right = Math.floor((y + Math.max(0, v, m)) / 2);
    const bottom = Math.floor((z + Math.min(0, j, n)) / 2), top = Math.floor((z + Math.max(0, j, n)) / 2);
    for (let a = left; a <= right; a++) for (let b = bottom; b <= top; b++) {
      const probes = bin.get(a + 4096 * b);
      if (!probes) continue;
      for (const p of probes) {
        const r = ((p.u - y) * n - (p.z - z) * m) / det;
        const s = ((p.z - z) * v - (p.u - y) * j) / det;
        if (r < 0 || s < 0 || r + s > 1) continue;
        const d = (x + u * r + l * s - p.depth) * p.axis;
        if (d < -.35 || d > .04) continue;
        const score = Math.abs(det) * (pane ? 1.1 : 1) / (1 + Math.abs(d) * 2);
        if (score > p.best) {
          p.best = score;
          p.face = id;
        }
      }
    }
  }

  // At the crest of a lancet or along a slender return several facets
  // together form a single edge. Retain the adjacent original facets
  // touching the sampled detail, including those facing away from it.
  const tri = new Triangle(), nearest = new Vector3();
  function cover({ axes, edges }, i, x, y, z, u, v, j, l, m, n, pane) {
    const minimum = edges.length ? .0001 : .1;
    project(axes[0], i, x, y, z, u, v, j, l, m, n, pane, minimum);
    project(axes[1], i, y, x, z, v, u, j, m, l, n, pane, minimum);
    if (!edges.length) return;
    touch(edges,i,x,y,z,u,v,j,l,m,n);
  }
  function touch(edges,i,x,y,z,u,v,j,l,m,n) {
    const xmin = x + Math.min(0, u, l) - reach, xmax = x + Math.max(0, u, l) + reach;
    const ymin = y + Math.min(0, v, m) - reach, ymax = y + Math.max(0, v, m) + reach;
    const zmin = z + Math.min(0, j, n) - reach, zmax = z + Math.max(0, j, n) + reach;
    for (const p of edges) {
      if (p.x < xmin || p.x > xmax || p.y < ymin || p.y > ymax || p.z < zmin || p.z > zmax) continue;
      tri.a.set(x, y, z);
      tri.b.set(x + u, y + v, z + j);
      tri.c.set(x + l, y + m, z + n);
      if (tri.closestPointToPoint(p, nearest).distanceToSquared(p) <= reach * reach) {
        details.add(i);
        break;
      }
    }
  }

  function missing() {
    for (const p of hits) if (p.face >= 0) details.add(p.face);
    return [...details];
  }
  return { groups, cover, touch, missing };
}
