import { archEntry } from './north-infill.js';
import { serviceEntry } from '../spadina-north/court-entries.js';
import { doorCase } from './perimeter-detail.js';
import {
  B,
  M,
  v,
  Z,
  panel,
  plate,
  perimeter,
  rod,
  label,
  glazing,
  lamp,
  ink,
  iron,
  ash,
  bronze,
  cream,
  lead,
  oak,
  fern,
  red,
  stone,
  concrete,
  brass,
} from '../buildings/axis-north/fabric.js';
import { entrance, stoop, archCourse, band, white, timber } from '../spadina-north/parts.js';
import { bracket, fanlight, coursedPlinth } from '../spadina-north/joinery.js';
import { connection, reach } from '../spadina-north/walks.js';
import { pitched } from '../spadina-north/roofs.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
import { block } from '../../../engine/geometry/context.js';
import { lightwell, rear, shale } from './details.js';
const yellow = new M(0xf1b72d, 0.27);
const maple = new M(0xba7842, 0.0218);
const signal = new M(0xf05534, -6);
const arched = new Set([
  357672, 357900, 357818, 357804, 357590, 357562, 357633, 357980, 357731, 357993, 357849,
]);
export function threshold(id, p, i, l, r, m, h, num) {
  const origin = v(...p[i]),
    u = v(...p[(i + 1) % p.length])
      .sub(origin)
      .unit(),
    k = Z.cross(u);
  const x = (l + r) / 2,
    d = Math.min(0.632, (r - l) * 0.365),
    depth = reach(origin.add(u.scale(x)), k)?.d ?? 0;
  if (id === 357835) {
    // 305 Dupont sits diagonally across the block. Keep the shared
    // threshold flush with the approach, door recessed within the reveal.
    panel(l, x - 0.819, 0, 0.092, h, m);
    panel(x + 0.819, r, 0, 0.092, h, m);
    panel(x - 0.819, x + 0.819, 0, 2.842, h, m);
    serviceEntry(id, x, 0.819, 0.193, 2.842, '305');
    B(x - 1.16, -0.467, 0.119, x + 1.16, 0.229, 0.197, stone);
    B(x - 1.287, -1.112, 2.955, x + 1.287, 0.104, 3.106, lead);
    for (const [j, digit] of [
      [0, '1'],
      [1, '2'],
      [2, '3'],
    ]) {
      const y = 1.033 + j * 0.191;
      B(x - 0.983, -0.258, y, x - 0.812, -0.228, y + 0.154, iron);
      panel(x - 0.941, x - 0.842, -0.26, y + 0.028, y + 0.053, brass);
      label(digit, x - 0.872, -0.264, y + 0.078, 0.041, 0.051, cream);
    }
    for (const s of [-1, 1]) rod(v(x + s, -1.048, 3.155), v(x + s, 0.006, 3.412), 0.03, iron, 5);
    connection(id, origin, k, x, 2.139, 0.401, 0.184, stone);
    return;
  }
  const tall = h > 3.212 && depth > 2.57,
    arch = arched.has(id) && h > 2.885;
  const z = tall ? 0.621 : 0.294,
    top = Math.min(h - (arch ? 0.457 : 0.213), z + 2.28),
    w = Math.min((r - l) * 0.89, 1.783);
  const t = id===357993?(num==='303'?ink:white):arch ? oak : tall ? fern : ink;
  panel(l, x - d, 0, 0.08, h, m);
  panel(x + d, r, 0, 0.08, h, m);
  panel(x - d, x + d, 0, 0.08, z, stone);
  if (arch) {
    fanlight(x, d, top, 0.242, h, m, t, 0.177, 4);
    archCourse(x, -0.033, top, d + 0.019, 0.268, 0.134, cream, 9);
  } else panel(x - d, x + d, 0, top, h, m);
  if (!serviceEntry(id, x, d, z, top, num)) entrance(x, 0, z, d * 2, top - z, t, num);
  const count = tall ? 3 : 1,
    slab = tall ? 0.871 : 0.483;
  const custom = archEntry(id, num, x, d, z, top);
  if (!custom) doorCase(id, l, r, x, d, z, top, slab, w, t, arch);
  stoop(x, -slab, w, slab, count, z, stone,id===357993&&num==='301'?white:iron);
  connection(id, origin, k, x, w * 0.922, slab + 0.288 * count - 0.043, 0.181);
  const a = origin.add(u.scale(x - w * 0.476)).sub(k.scale(slab + 0.288 * count)),
    b = origin.add(u.scale(x + w * 0.476));
  block(a.x, a.y, b.x, b.y);
  if (!custom && (!arch || tall)) {
    const f = top + (arch ? 0.415 : 0.063);
    B(x - w * 0.593, -slab - 0.136, f, x + w * 0.593, 0.044, f + 0.115, cream);
    B(x - w * 0.602, -slab - 0.173, f + 0.106, x + w * 0.602, 0.061, f + 0.162, lead);
    for (const s of [-1, 1]) {
      const a = x + s * w * 0.472;
      bracket(a, 0, f - 0.021, 0.149, slab * 0.648, t);
      if (tall) {
        B(a - 0.067, -slab, z, a + 0.067, -slab + 0.146, f, t);
        B(a - 0.106, -slab - 0.04, z, a + 0.106, -slab + 0.177, z + 0.369, cream);
      }
    }
  }
}
function chairs(x, y) {
  rod(v(x, y, 0.131), v(x, y, 0.819), 0.036, red, 6);
  rod(v(x, y, 0.811), v(x, y, 0.849), 0.419, red, 12);
  for (const s of [-1, 1]) {
    const p = x + 0.691 * s;
    for (let j = 0; j < 4; j++) {
      const b = p - 0.195 + j * 0.104;
      B(b, y - 0.237, 0.544, b + 0.087, y + 0.237, 0.581, red);
    }
    for (const t of [-1, 1]) {
      rod(v(p + 0.211 * s, y + t * 0.193, 0.177), v(p - 0.171 * s, y + t * 0.193, 0.546), 0.019, red, 4);
      rod(v(p - 0.182 * s, y + t * 0.199, 0.177), v(p + 0.223 * s, y + t * 0.199, 0.969), 0.022, red, 4);
    }
    for (const z of [0.816, 0.923])
      B(p + 0.2 * s - 0.022, y - 0.229, z, p + 0.2 * s + 0.021, y + 0.229, z + 0.061, red);
  }
}
// Photographs of First + Last show the yellow slat bench, bare red café
// sets, wood lettering panel and an open neon in the storefront. Contiguous
// shop interior and the display counter are interpreted from these views.
export function firstAndLast(p, h, m) {
  const floor = 3.724;
  perimeter(p, (w, i) => {
    if (i !== 3) return rear(w, h, m, 2);
    const a = v(...p[i]),
      u = v(...p[(i + 1) % p.length])
        .sub(a)
        .unit(),
      into = Z.cross(u);
    const world = (x, y) => a.add(u.scale(x)).add(into.scale(y));
    const obstacle = (l, r, y, b) => {
      const q = world(l, y),
        s = world(r, b);
      block(q.x, q.y, s.x, s.y);
    };
    for (let j = 0; j < 4; j++) {
      const l = (j * w) / 4,
        r = ((j + 1) * w) / 4;
      lightwell(l, r, floor, h, m, 1.483, floor + 0.684, h - 0.746, cream, 2, 2);
      archCourse((l + r) * 0.5, -0.023, h - 0.593, 0.823, 0.193, 0.172, band, 9);
    }
    for (let j = 0; j < 4; j++)
      B(
        j * 0.176,
        -0.251 + j * 0.056,
        h - 0.391 + j * 0.119,
        w - 0.176 * j,
        0.079,
        h - 0.275 + j * 0.119,
        j === 2 ? cream : m,
      );
    for (const [l, r] of [
      [0, 0.473],
      [1.854, 2.199],
      [3.577, 3.842],
      [7.12, 7.421],
      [8.724, 8.932],
      [w - 0.22, w],
    ]) {
      B(l, -0.034, 0.097, r, 0.377, floor, m);
      coursedPlinth(l, r, -0.051, 0.18, 0.619, band, 2, 0.528);
    }
    B(0, -0.093, 2.921, w, 0.491, floor, m);
    for (const [l, r, no, t] of [
      [0.473, 1.854, '348', fern],
      [7.421, 8.724, '346', iron],
    ]) {
      const x = (l + r) * 0.5;
      entrance(x, 0, 0.193, r - l, 2.721, t, no);
      connection(358885, a, into, x, (r - l) * 1.28, -0.028, 0.194);
      B(l - 0.071, -0.28, 0.118, r + 0.072, 0.191, 0.209, stone);
    }
    for (const [l, r, b] of [
      [2.199, 3.577, 2],
      [3.842, 7.12, 3],
      [8.932, w - 0.22, 1],
    ]) {
      B(l, 0, 0.125, r, 0.249, 0.536, timber);
      B(l, -0.077, 0.473, r, 0.227, 0.582, oak);
      for (let j = 0; j < b; j++) {
        const x = l + (j * (r - l)) / b;
        B(x - 0.032, -0.053, 0.534, x + 0.032, 0.239, 2.939, iron);
      }
      for (const f of [0.592, 2.346, 2.874]) B(l, -0.04, f, r, 0.211, f + 0.063, iron);
      panel(l, r, 0.096, 0.581, 2.917, glazing(-7));
    }
    B(2.186, 0.222, 2.937, w - 0.224, 3.973, 3.072, cream);
    B(2.186, 0.22, 0.115, w - 0.222, 3.952, 0.204, oak);
    panel(2.167, w - 0.161, 3.734, 0.136, 3.074, timber);
    for (const x of [2.151, w - 0.182]) B(x, 0.092, 0.125, x + 0.08, 3.847, 3.149, stone);
    B(3.879, 0.409, 0.967, 7.152, 0.937, 1.031, maple);
    for (const x of [4.38, 5.612, 6.603]) {
      rod(v(x, 1.232, 0.192), v(x, 1.232, 0.811), 0.037, iron, 6);
      rod(v(x, 1.232, 0.79), v(x, 1.232, 0.859), 0.259, oak, 9);
      rod(v(x, 1.356, 2.393), v(x, 1.356, 3.022), 0.014, ink, 4);
      rod(v(x, 1.356, 2.279), v(x, 1.356, 2.454), 0.146, brass, 9, 0.031);
      rod(v(x, 1.356, 2.232), v(x, 1.356, 2.312), 0.07, lamp, 7);
    }
    for (const z of [1.29, 1.779, 2.248]) {
      B(3.58, 3.328, z, 7.19, 3.796, z + 0.063, maple);
      for (let j = 0; j < 8; j++) {
        const q = 3.768 + j * 0.438;
        B(q, 3.439, z + 0.062, q + 0.181, 3.681, z + 0.338, j < 4 ? cream : bronze);
        panel(q + 0.034, q + 0.152, 3.427, z + 0.119, z + 0.249, j < 4 ? bronze : cream);
      }
    }
    B(3.683, -0.231, 2.97, w - 0.087, 0.018, 3.569, oak);
    for (const z of [2.993, 3.191, 3.392]) panel(3.716, w - 0.104, -0.242, z, z + 0.184, maple);
    label('FIRST', 5.718, -0.251, 3.113, 1.797, 0.346, cream);
    label('LAST', 7.968, -0.251, 3.113, 1.484, 0.346, cream);
    panel(6.775, 7.067, -0.253, 3.269, 3.309, cream);
    panel(6.902, 6.943, -0.253, 3.145, 3.429, cream);
    label('OPEN', 6.057, 0.038, 1.842, 0.72, 0.168, signal);
    for (let j = 0; j < 4; j++) {
      B(3.912, -0.856 + j * 0.127, 0.545, 6.709, -0.748 + j * 0.127, 0.593, yellow);
      B(3.912, -0.331, 0.634 + j * 0.128, 6.709, -0.269, 0.739 + j * 0.128, yellow);
    }
    for (const x of [4.087, 6.517]) {
      B(x - 0.037, -0.898, 0.174, x + 0.037, -0.827, 0.575, iron);
      B(x - 0.037, -0.266, 0.174, x + 0.037, -0.189, 1.157, iron);
      B(x - 0.037, -0.899, 0.494, x + 0.037, -0.219, 0.545, iron);
    }
    obstacle(3.92, 6.696, -0.873, -0.197);
    chairs(4.522, -2.139);
    obstacle(3.62, 5.436, -2.487, -1.792);
    B(6.189, -1.712, 0.174, 6.793, -1.573, 0.994, oak);
    label('FIRST', 6.489, -1.721, 0.734, 0.52, 0.099, white);
    label('LAST', 6.55, -1.721, 0.534, 0.426, 0.096, white);
    panel(6.256, 6.316, -1.722, 0.57, 0.586, white);
    panel(6.278, 6.294, -1.722, 0.548, 0.609, white);
    for (const x of [3.389, 9.48]) {
      rod(v(x, -0.61, 0.189), v(x, -0.61, 0.643), 0.182, ash, 9, 0.292);
      const pt = world(x, -0.61);
      shrub(pt.x, pt.y, species.Yew, 0.668, 1.028, 0.624);
    }
    // The sidewalk bends at x=-91.75. A full rectangular terrace ran
    // into the eastbound sidewalk at its eastern tip, missing the walk
    // completely at the other end. Cut each joint to the street line.
    const edge=x=>-(reach(world(x,0),into)?.d??4.627);
    for(let u=.034;u<w-.029;u+=1.354){
      const r=Math.min(u+1.354,w-.029),left=edge(u),right=edge(r);
      plate([[u,left],[r,right],[r,-.018],[u,-.018]],.176,concrete);
      B(u,left+.019,.173,u+.014,-.043,.181,ash);
    }
  });
  plate(p, h, shale);
  pitched(358885, p, h, 2.31, shale, m, cream);
}
