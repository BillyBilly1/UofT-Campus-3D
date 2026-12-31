// Conservative back-face ranges for the pedestrian corridor. An opaque
// static triangle is omitted only if the camera is behind its plane for
// the *entire* width and height of the current interval. No extra copy of
// the index buffer survives decode. Night lights, glass, actors, shadows,
// reflections and flight can still use the complete geometry.
import { east } from '../../simulation/spadina-origin.js';

const halfWidth = 21,
  low = -0.82,
  high = 4.5;
const span = 64,
  step = 8,
  middle = span + 1,
  last = 2 * middle;
export function orderStreet(part, campus) {
  const p = part.positions,
    indices = part.indices,
    b = part.bounds;
  // The University College forecourt and main walk are east of the
  // Spadina strip. Each cell has one ordering only. Restrict the second
  // sort to large static meshes around Front Campus to bound startup cost.
  const lawn = campus && b[3] >= 424 && b[0] <= 856 && b[1] < 216 && b[4] > -272;
  const x0 = lawn ? 640 : campus ? east : 0;
  if (
    part.tag ||
    part.pane ||
    indices.length < (lawn ? 24000 : 1024) ||
    b[0] > x0 + 252 ||
    b[3] < x0 - 252 ||
    (campus && b[1] > 560)
  )
    return;
  const y0 = (b[1] + b[4]) * 0.5 - step * span * 0.5;
  const bins = new Uint8Array(indices.length / 3);
  const heads = new Uint32Array(last + 2);
  for (let i = 0, j = 0; i < indices.length; i += 3, j++) {
    const a = indices[i] * 3,
      u = indices[i + 1] * 3,
      v = indices[i + 2] * 3;
    const x = p[a],
      y = p[a + 1],
      z = p[a + 2];
    const ax = p[u] - x,
      ay = p[u + 1] - y,
      az = p[u + 2] - z;
    const bx = p[v] - x,
      by = p[v + 1] - y,
      bz = p[v + 2] - z;
    const nx = ay * bz - az * by,
      ny = az * bx - ax * bz,
      nz = ax * by - ay * bx;
    // max((eye-A) dot n) over x and z. Leave a margin even on the
    // most oblique grazing rays. Use geometry winding, not smooth normals.
    const m =
      nx * (x0 - x) +
      Math.abs(nx) * halfWidth +
      nz * ((nz > 0 ? high : low) - z) +
      0.128 * (Math.abs(nx) + Math.abs(ny) + Math.abs(nz));
    let bin = middle;
    if (ny > 0) {
      const below = Math.floor((y - y0 - m / ny) / step);
      if (below >= 0) bin = span - Math.min(span, below);
    } else if (ny < 0) {
      const above = Math.ceil((y - y0 - m / ny) / step);
      if (above <= span) bin = last - Math.max(0, above);
    } else if (m < 0) bin = 0;
    bins[j] = bin;
    heads[bin + 1] += 3;
  }
  if (heads[middle + 1] > indices.length * 0.92) return;
  for (let k = 1; k < heads.length; k++) heads[k] += heads[k - 1];
  const out = new indices.constructor(indices.length);
  for (let i = 0, j = 0; i < indices.length; i += 3, j++) {
    const key = bins[j],
      h = heads[key];
    out[h] = indices[i];
    out[h + 1] = indices[i + 1];
    out[h + 2] = indices[i + 2];
    heads[key] = h + 3;
  }
  indices.set(out);
  part.street = { heads, y0, x0 };
}

export function streetDraw(renderer, scene, camera, geometry, material) {
  if (
    scene.overrideMaterial ||
    !camera.isPerspectiveCamera ||
    material.transparent ||
    material.side !== 0 ||
    material.positionNode
  )
    return;
  const { heads, y0, x0 } = this.userData.street,
    p = camera.matrixWorld.elements;
  if (Math.abs(p[12] - x0) > halfWidth || p[14] < low || p[14] > high) return;
  const block = (p[13] - y0) / step;
  if (block < 0 || block > span) return;
  const from = heads[span - Math.ceil(block)];
  const to = heads[last - Math.floor(block) - 1];
  geometry.setDrawRange(from, to - from);
}
export function streetReset(renderer, scene, camera, geometry) {
  geometry.setDrawRange(0, Infinity);
}
