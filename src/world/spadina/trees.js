import {rows} from '../../simulation/spadina-beds.js';
import { fleet } from '../campus/buildings/assets.js';
import { edgeTrees } from '../chinatown/spadina-south/edge-plan.js';
// Concrete pockets along the dedicated track, with gaps at every switch,
// island and median cut. Distribution from COT 2025 orthophotos. Species,
// growth, grates and foliage are visual reconstructions.
import { M, group, block } from '../../engine/geometry/context.js';
import { V } from '../../engine/geometry/math.js';
import { VertexBuffer } from '../../engine/geometry/buffer.js';
import { specimen } from '../campus/landscape/context-foliage.js';
import { TreeHull } from '../campus/landscape/garden-far.js';
import { B, quad, rod } from '../chinatown/core/geometry.js';
import { sectionAt, southRoads } from '../../simulation/spadina.js';

const soft = new M(0x5f5140, 0.0217),
  iron = new M(0x515351, 0.43);
const granite = new M(0x999386, 0.0214);
export function pit(x, y, z, d, grate) {
  const l = x - d,
    r = x + d,
    b = y - d * 1.2,
    t = y + d * 1.2;
  const slab = (a, b, l, r, h, m) => quad(new V(l, a, h), new V(r, a, h), new V(r, b, h), new V(l, b, h), m);
  if (!grate) B(l, b, 0.002, r, t, z, granite);
  slab(b, t, l, r, z + 0.005, soft);
  for (const s of [-1, 1]) {
    B(x + d * s - 0.045, b, z - 0.125, x + d * s + 0.045, t, z + 0.044, granite);
    B(l, y + 1.2 * d * s - 0.045, z - 0.125, r, y + 1.2 * d * s + 0.045, z + 0.044, granite);
    if (grate) {
      for (let i = -6; i <= 6; i++) {
        const v = y + i * d * 0.17;
        const q = Math.max(0.055, Math.sqrt(Math.max(0, 0.27 ** 2 - (v - y) ** 2)));
        slab(v - 0.032, v + 0.032, Math.min(x + s * q, x + s * d), Math.max(x + s * q, x + s * d), z + 0.018, iron);
      }
    } else {
      for (let i = 0; i < 4; i++) {
        const a = new V(x + s * 0.35, y + (i - 1.5) * 0.25, z + 0.009);
        rod(a, a.add(new V(0.064 * s, -0.036, 0.216 + 0.07 * (i % 2))), 0.053, new M(0x688242, 0.0217), 4, 0.014);
      }
    }
  }
  block(x - 0.103, y - 0.103, x + 0.103, y + 0.103);
}
// Median stems are tightly spaced. Keep compact crowns in the pockets
// near crossings. Positions come from OSM tree nodes snapped to each
// track edge, including the asymmetric row south of Sullivan.
export function treePits() {
  for (const [i, [x, y, z, , , grate]] of rows.entries()) {
    if (i % 8 === 0) group('Spadina South / ' + (grate ? 'boulevard' : 'median') + ' tree wells ' + i);
    pit(x, y, z, grate ? 0.695 : 0.566, grate);
  }
}
export function treeInstances(mesh) {
  // The existing Chinatown pole is model zero at all three distances.
  // This keeps its high/medium/far layers in lockstep with both crowns.
  const levels = mesh.slabs.map((s) => [s]);
  for (const k of [1, 2]) {
    const high = new VertexBuffer(),
      low = new VertexBuffer();
    specimen(high, k, false);
    specimen(low, k, true);
    levels[0].push(high);
    levels[1].push(low);
    levels[2].push(new TreeHull(low, k).out);
  }
  // Index 0 and the two tree models have a third LOD. The parked
  // vehicles follow each layer's trees and have only near/far geometry.
  const shared = { high: levels[0], low: levels[1], placements: [] };
  fleet(shared);
  for (const { origin: p, yaw, model, detailDistance } of shared.placements)
    mesh.placements.push([p.x, p.y, p.z, yaw, 1, 1, detailDistance, model, 0xffffff]);
  mesh.prototypes = levels.flat();
  mesh.propModels = levels[0].length;
  for (const [x, y, z, f, k] of [...rows, ...edgeTrees])
    mesh.placements.push([x, y, z, Math.abs(y) * 0.65, f * 0.83, f, 15, k, 0xffffff]);
}
