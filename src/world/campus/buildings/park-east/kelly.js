// J.M. Kelly Library. The north-west corner is an open colonnade;
// the reading rooms project over the entrance and continue round both
// short returns. The central stacks rise above two lower flat roofs.
import {
  M,
  v,
  B,
  rod,
  quad,
  pole,
  shift,
  segment,
  letters,
  reveal,
  light,
  ash,
  pale,
  metal,
  bronze,
  lamp,
} from './common.js';
import { block } from '../../../../engine/geometry/context.js';
import { objects } from '../../../../simulation/campus/trail-grade.js';
const stone = new M(0xb4ab9b, 0.0214),
  prec = new M(0xb9ad9a, 0.0214),
  ashlar = new M(0xaca08d, 0.0214),
  sill = new M(0x827b6e, 0.0214),
  base = new M(0x716e64, 0.0214),
  lead = new M(0x453e35, 0.353),
  trim = new M(0xc4c3b8, 0.356),
  pane = new M(0x353d45, -6),
  gold = new M(0xf0ce57, 0.294),
  navy = new M(0x203258, 0.234),
  charcoal = new M(0x303332, 0.344);
function shading(f, start, h, count) {
  const w = f.width,
    e = w / count;
  const stop = h - 0.599;
  for (let k = 0; k < 3; k++) {
    const z = start + (k * (stop - start)) / 3,
      t = start + ((k + 1) * (stop - start)) / 3;
    const lo = z + (t - z) * 0.319,
      hi = t - 0.427;
    for (let i = 0; i < count; i++) {
      const a = i * e,
        b = a + e,
        x = (a + b) / 2,
        r = e * 0.31;
      const shade = [prec, stone, ashlar][(i + k * 2) % 3];
      f.panel(a, b, z, lo, 0, shade);
      f.panel(a, b, hi, t - 0.014, 0, shade);
      f.panel(a, x - r, lo, hi, 0, shade);
      f.panel(x + r, b, lo, hi, 0, shade);
      reveal(f, x - r, x + r, lo, hi, {
        frame: lead,
        plane: -0.291,
        depth: 1.403,
        sill: false,
        glass: pane,
        tint: 0x36322e,
      });
      // The head is rectangular rather than a pointed arch. Two
      // precast cheek pieces kick out towards the top and drop below
      // the sill, casting a long diagonal shadow on the next panel.
      const at = (u, t, h) => f.at(u, t, h);
      for (const s of [-1, 1]) {
        const l = x + s * r,
          U = l + s * e * 0.148;
        const low = lo - 0.572;
        const A = at(l, low, 0.131),
          C = at(U, low, 0.131),
          D = at(U, hi, 0.628),
          E = at(l, hi, 0.628);
        const faces = [
          [A, C, D, E],
          [at(l, low, -0.031), A, E, at(l, hi, -0.031)],
          [C, at(U, low, -0.026), at(U, hi, -0.026), D],
          [A, at(l, low, -0.031), at(U, low, -0.031), C],
        ];
        for (const q of faces) quad(...(s === 1 ? q.reverse() : q), shade);
      }
      f.ledge(a + 0.014, b - 0.016, hi - 0.038, t - 0.006, -0.127, 0.627, shade);
      f.ledge(x - r - 0.016, x + r + 0.016, lo - 0.071, lo, -0.312, 0.209, ashlar);
    }
    f.ledge(0, w, t - 0.014, t + 0.004, -0.017, 0.013, sill);
  }
  f.ledge(-0.011, w + 0.014, stop - 0.006, h, -0.152, 0.073, stone);
  f.ledge(-0.041, w + 0.044, h - 0.023, h + 0.083, -0.227, 0.12, metal);
}
function blockwork(f, z, h) {
  f.panel(0, f.width, z, h, 0, stone);
  const n = Math.ceil(f.width / 0.534);
  for (let i = 0; i < n; i++) {
    const a = (i * f.width) / n;
    f.ledge(a + 0.037, a + 0.154, z, h, -0.032, 0.109, ashlar);
  }
  f.ledge(-0.023, f.width + 0.034, h - 0.115, h + 0.146, -0.122, 0.18, ash);
}
function groundWall(f, z, w = f.width) {
  if (w < 0.085) return;
  f.panel(0, w, z, 2.567, 0, base);
  for (let i = 0.16; i < w - 0.1; i += 0.373) f.ledge(i - 0.036, i + 0.038, z, 2.54, -0.012, 0.049, sill);
  reveal(f, 0, w, 2.541, 3.299, {
    frame: lead,
    divisions: Math.ceil(w / 1.668),
    plane: -0.179,
    depth: 1.694,
    sill: false,
    glass: pane,
  });
}
function banner(f, x, title, sub) {
  const t = title.length > 6 ? 7.876 : 7.108;
  f.ledge(x - 0.387, x + 0.386, 3.617, t, 0.724, 0.821, navy);
  for (const y of [3.812, t - 0.129]) f.ledge(x - 0.437, x + 0.443, y, y + 0.028, 0.039, 0.853, metal);
  const h = (t - 4.028) / title.length;
  for (const [i, c] of [...title].entries())
    letters(f, c, x, t - h * (i + 0.804), Math.min(0.324, h * 0.62), h * 0.667, 0.849, gold);
  letters(f, sub, x, 3.756, 0.662, 0.104, 0.858, gold);
}
function north(f, z, h) {
  const w = f.width,
    edge = 29.883,
    d = 4.252;
  const g = shift(f, -d, 0, edge);
  groundWall(shift(f, 0, edge, w), z);
  groundWall(g, z, 5.817);
  const inner = f.at(edge, 0, -d),
    out = f.at(edge, 0);
  groundWall(segment([inner.x, inner.y], [out.x, out.y]), z);
  const x = 18.718,
    a = x - 2.116,
    b = x + 2.116;
  for (const [l, r, n] of [
    [5.817, a, 7],
    [b, edge, 5],
  ]) {
    g.ledge(l, r, z, 0.443, -0.162, 0.039, base);
    reveal(g, l, r, 0.432, 3.303, {
      plane: -0.149,
      depth: 3.643,
      divisions: n,
      frame: bronze,
      sill: false,
      glass: pane,
      blind: false,
    });
    g.ledge(l, r, 2.365, 2.426, -0.173, 0.009, lead);
  }
  reveal(g, a, b, 0.194, 3.306, {
    plane: -0.382,
    depth: 3.268,
    divisions: 4,
    frame: bronze,
    sill: false,
    glass: pane,
    tint: 0x302b26,
    blind: false,
  });
  for (let i = 0; i <= 4; i++) {
    const u = a + ((b - a) * i) / 4;
    g.ledge(u - 0.043, u + 0.048, 0.191, 2.759, -0.401, -0.259, bronze);
    if (i % 2)
      for (const t of [-0.119, 0.12]) rod(g.at(u + t, 0.975, -0.166), g.at(u + t, 1.511, -0.166), 0.023, trim, 6);
  }
  g.ledge(a - 0.673, b + 0.773, 2.608, 3.334, -0.422, 0.041, lead);
  letters(g, 'JOHN M KELLY LIBRARY', x, 2.863, 3.89, 0.177, 0.082, pale);
  f.ledge(0, edge, 0.063, 0.187, -d - 0.483, 6.778, ash);
  f.ledge(0, edge, 0.178, 0.199, -0.048, 0.164, new M(0xe2ae34, 0.244));
  f.ledge(0, edge, 3.253, 3.376, -d - 0.071, 0.025, light);
  for (let i = 0; i < 5; i++) {
    const u = 0.279 + i * 6.455;
    f.ledge(u - 0.201, u + 0.209, 0.181, 3.354, -0.513, 0.038, prec);
    const p = f.at(u, 0, -0.238);
    block(p.x - 0.193, p.y - 0.274, p.x + 0.201, p.y + 0.261);
    for (const a of [-1.261, -3.608]) {
      const q = f.at(u + 2.068, 0, a);
      pole(q.x, q.y, 3.213, 3.266, 0.085, lamp, 8);
    }
  }
  for (let j = 1; j < 16; j++) {
    const u = (edge * j) / 16;
    f.ledge(u - 0.009, u + 0.011, 0.178, 0.197, 0.189, 6.614, sill);
    f.ledge(u - 0.009, u + 0.011, 3.242, 3.254, -4.237, -0.012, sill);
  }
  shading(f, 3.321, h, 38);
  banner(f, 1.157, 'KELLY', 'LIBRARY');
  banner(f, 14.461, 'STMICHAELS', 'COLLEGE');
  banner(f, 27.475, 'KELLY', 'LIBRARY');
  northGround();
}
function northGround() {
  // McElcheran's double-sided bronze relief in front of the doors.
  // Abstract the uneven patina and silhouette at this scale.
  const oxide = new M(0x6a604e, 0.318),
    brass = new M(0x807359, 0.38);
  const x = 1165.173,
    y = 139.046;
  for (const u of [x - 0.869, x + 0.777]) B(u - 0.036, y - 0.083, 0.167, u + 0.079, y + 0.089, 0.569, metal);
  const at = (j, i, s) =>
    v(
      x + j * 0.143 - 1.47,
      y + s * (0.143 + 0.088 * Math.sin(i * 1.524 + j * 0.517) + 0.047 * Math.sin(j * 0.914 - i * 1.879)),
      0.451 + i * 0.189 + 0.053 * Math.cos(j * 1.739 + i * 0.231) + 0.116 * Math.sin(j * 0.366 + i * 0.078),
    );
  for (let j = 0; j < 20; j++) {
    for (const s of [-1, 1])
      for (let i = 0; i < 8; i++) {
        const q = [at(j, i, s), at(j, i + 1, s), at(j + 1, i + 1, s), at(j + 1, i, s)];
        quad(...(s > 0 ? q : q.reverse()), (i + j * 3) % 4 ? oxide : brass);
      }
    for (const i of [0, 8]) quad(at(j, i, -1), at(j + 1, i, -1), at(j + 1, i, 1), at(j, i, 1), oxide);
  }
  block(x - 1.447, y - 0.191, x + 1.371, y + 0.193);
  // Return path beside the west wing and the narrow verge on the east.
  B(1146.102, 86.811, 0.084, 1151.133, 142.622, 0.181, ash);
  for (const a of [1182.114, 1185.417, 1188.866, 1192.436, 1195.723, 1199.074]) {
    pole(a, 140.164, 0.084, 2.577, 0.047, metal, 7);
    pole(a, 140.164, 2.468, 2.591, 0.103, metal, 7);
    pole(a, 140.164, 2.582, 2.871, 0.144, lamp, 9);
  }
  for (const o of objects) {
    if (o.tag === 1 && Math.hypot(o.x - 1162.95, o.y - 141.733) < 0.089) o.x = 1160.841;
    if (o.tag === 1 && Math.hypot(o.x - 1154.327, o.y - 140.421) < 0.086) o.y = 142.189;
  }
  // Twin fan plant occupies the notch in the south side of the stacks.
  B(1173.791, 101.813, 11.765, 1179.322, 107.847, 12.081, ash);
  B(1175.077, 102.977, 12.061, 1178.771, 106.391, 13.197, light);
  for (const y of [103.781, 105.477]) {
    pole(1177.851, y, 13.186, 13.254, 0.791, sill, 12);
    pole(1177.851, y, 13.242, 13.282, 0.189, trim, 8);
  }
}
export function kelly(f, z, h, p, id) {
  if (id === 139183) {
    if (z < 1) {
      groundWall(f, z);
      blockwork(f, 3.274, h);
    } else blockwork(f, z, h);
  } else if (id === 139182 && f.n.y > 0.987) north(f, z, h);
  else {
    const cut = id === 139182 && f.n.x < -0.987 ? 4.243 : 0;
    groundWall(f, z, f.width - cut);
    shading(f, 3.285, h, Math.round(f.width / 1.311));
  }
}
