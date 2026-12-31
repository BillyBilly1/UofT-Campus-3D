// Ground-storey details outside the City massing polygons. Edge numbers
// refer to the source rings, not the variable groups in a scene build.
// Capture the built low windows, grilles, etc. after all local transforms.
import { scene, block } from '../../../../engine/geometry/context.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';

const exposed = new Map([
  [356835, [0]], [356867, [4]], [356741, [0, 1]], // Ramsden and Paul Hahn, west
  [358955, [3]], [358953, [3]],                    // rear walls of the shops
  [356586, [4, 5]], [356702, [3, 4]],                                   // Sam Tile Lane
  [174978, [1]],                                   // Shaftesbury Place
  [177490, [1, 2]],                                // Church
]);

// All selected sides are near-axial. Resolve individual projections along
// the wall at 2 cm, and emit a box only where a detail reaches beyond it.
// The player radius is applied once, by the ordinary obstacle index.
function frontage(start, [x, y], [r, t]) {
  const length = Math.hypot(r - x, t - y), dx = (r - x) / length, dy = (t - y) / length;
  if (Math.min(Math.abs(dx), Math.abs(dy)) > 0.04) throw Error('Oblique lane edge at ' + [x, y]);
  const offset = 0.5, step = 0.02;
  const projection = new Float32Array(Math.ceil((length + 2 * offset) / step));
  function project(p) {
    const u = p.x - x, v = p.y - y;
    return [u * dx + v * dy, u * dy - v * dx, p.z - rise(p.y)];
  }
  for (let i = start; i < scene.v.length; i += 3) {
    const a = project(scene.v[i].p), b = project(scene.v[i + 1].p), c = project(scene.v[i + 2].p);
    const low = Math.min(a[2], b[2], c[2]), high = Math.max(a[2], b[2], c[2]);
    if (high < 0.58 || low > 2.02 || high - low < 0.012) continue;
    const depth = Math.max(a[1], b[1], c[1]);
    if (depth < 0.06 || depth > 2.65) continue;
    const left = Math.max(0, Math.floor((Math.min(a[0], b[0], c[0]) + offset) / step));
    const right = Math.min(projection.length - 1, Math.floor((Math.max(a[0], b[0], c[0]) + offset) / step));
    for (let j = left; j <= right; j++) projection[j] = Math.max(projection[j], depth);
  }
  for (let i = 0; i < projection.length;) {
    let j = i + 1, d = projection[i];
    while (j < projection.length && Math.abs(projection[j] - projection[i]) < 0.02)
      d = Math.max(d, projection[j++]);
    if (d) {
      const u = i * step - offset, v = j * step - offset;
      const a = x + dx * u, b = y + dy * u, c = x + dx * v, e = y + dy * v;
      block(Math.min(a,c) + Math.min(0,dy*d), Math.min(b,e) - Math.max(0,dx*d),
            Math.max(a,c) + Math.max(0,dy*d), Math.max(b,e) - Math.min(0,dx*d));
    }
    i = j;
  }
}

export function laneWalls(oid, ring) {
  const sides = exposed.get(oid);
  if (!sides) return;
  const start = scene.groups.at(-1)[1];
  for (const i of sides) frontage(start, ring[i], ring[(i + 1) % ring.length]);
}
