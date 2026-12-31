import { cecilWall } from './market-rooms.js';
import {
  M,
  B,
  v,
  quad,
  tri,
  place,
  group,
  perimeter,
  plate,
  pipe,
  arch,
  arc,
  ellipse,
  ring,
  rod,
  ledge,
  side,
  under,
  panel,
  pair,
  wall,
  paint,
  iron,
  zinc,
  lead,
  brass,
  cream,
  shadow,
  glass,
  stone,
  ash,
  sandstone,
  limestone,
  tar,
  fir,
  deep,
  bronze,
  line,
  hip,
  flood,
} from './detail.js';
import { doorLeaf, backWall } from './blocks.js';
import { sash } from './upper.js';

const ochre = new M(0xc99d63, 0.0215),
  buff = new M(0xccaf7f, 0.0215),
  copper = new M(0x44796d, 0.381),
  redstone = new M(0x98533c, 0.0216),
  greystone = new M(0xbfb8a7, 0.0216),
  plum = new M(0x723537, 0.022),
  paneBlue = new M(0x426371, 0.37932),
  paneRed = new M(0x7f514c, 0.37924);
function stairs(x, r, d, h, n) {
  const pitch = (d - 0.533) / n,
    rise = (h - 0.137) / n;
  for (let j = 0; j < n; j++) {
    const t = 0.137 + (j + 1) * rise,
      y = -d + j * pitch;
    B(x - r, y, 0.062, x + r, j === n - 1 ? 0.209 : y + pitch, t, ash);
    B(x - r - 0.016, y - 0.025, t - 0.058, x + r + 0.018, j === n - 1 ? 0.277 : y + pitch, t + 0.005, greystone);
    panel(x - r + 0.014, x + r - 0.012, y - 0.028, t - 0.04, t - 0.019, lead);
  }
  for (const s of pair) {
    const p = x + s * (r - 0.078);
    rod(v(p, -d + 0.048, 1.165), v(p, -0.502, h + 0.964), 0.033, iron);
    rod(v(p, -0.503, h + 0.964), v(p, -0.044, h + 0.964), 0.033, iron);
    for (let j = 0; j < n; j++) pipe(p, -d + 0.048 + j * pitch, 0.104 + j * rise, 1.167 + j * rise, 0.016, lead);
    pipe(p, -0.045, h, h + 0.963, 0.031, lead);
  }
}
function paired(x, y, z, t, width, leaf, m) {
  const l = x - width * 0.5,
    r = x + width * 0.5;
  for (const u of [l, r]) side(u, 0, y, z, t, m, u === r);
  for (const s of pair) {
    const u = x + s * width * 0.248;
    doorLeaf(u, y, z, t, width * 0.493, leaf, false);
    const p = u - s * width * 0.178;
    B(p - 0.051, y - 0.036, z + 0.913, p + 0.046, y + 0.007, z + 1.218, brass);
  }
  under(l, r, 0.001, y + 0.171, t, shadow, true);
  B(l - 0.056, -0.038, z - 0.034, r + 0.056, y + 0.187, z + 0.012, brass);
}
function rose(x, y, z, r, m, num) {
  ellipse(x, y, z, r * 2, r * 2, paneBlue, 28);
  for (let i = 0; i < num; i++) {
    const t = (i * 2 * Math.PI) / num,
      s = t + (2 * Math.PI) / num;
    const pos = (angle, a) => v(x + r * a * Math.cos(angle), y - 0.003, z + r * a * Math.sin(angle));
    if (i % 2 === 0) quad(pos(t, 0.292), pos(t, 0.931), pos(s, 0.931), pos(s, 0.292), paneRed);
    rod(pos(t, 0.285), pos(t, 0.99), 0.014, greystone, 4);
  }
  ring(x, y - 0.021, z, r + 0.081, r + 0.081, m, 0.097, 28);
  ring(x, y - 0.019, z, r * 0.288, r * 0.288, greystone, 0.032, 20);
}
function lancet(x, z, r, h, m) {
  const start = z + h - r;
  panel(x - r, x + r, -0.021, z, start, deep);
  ellipse(x, -0.024, start, r * 2, r * 2, deep);
  for (const s of pair) {
    const u = x + s * r * 0.472;
    panel(u - r * 0.403, u + r * 0.403, -0.026, z + 0.071, start, s < 0 ? paneRed : paneBlue);
    panel(u - 0.015, u + 0.015, -0.04, z + 0.06, start, brass);
  }
  arch(x, -0.019, start, r, 0.085, 0.115, m, 13);
  for (let q = z + 0.165; q < start; q += 0.489) panel(x - r, x + r, -0.041, q, q + 0.024, lead);
  for (const u of [x - r, x, x + r]) B(u - 0.032, -0.083, z, u + 0.031, 0.019, start, greystone);
  B(x - r - 0.128, -0.166, z - 0.094, x + r + 0.128, 0.035, z + 0.013, m);
}
function minskPortal(w, h) {
  const x = w / 2,
    m = greystone;
  panel(0, w, 0, 0, 1.17, ochre);
  panel(0, w, 0, 3.498, h, ochre);
  stairs(x, w * 0.492, 2.526, 1.134, 7);
  for (const p of [0, x, w]) {
    B(p - 0.176, -0.204, 1.079, p + 0.175, 0.186, 3.507, m);
    for (const t of [1.113, 1.34, 3.201, 3.367]) B(p - 0.207, -0.221, t, p + 0.218, 0.176, t + 0.101, limestone);
    arc(p, -0.228, 3.219, 0.132, 0.143, 0.027, stone, 10);
  }
  for (const s of pair) {
    const u = x + s * w * 0.25,
      l = u - 1.031,
      r = u + 1.031;
    paired(u, 0.212, 1.134, 3.469, 2.12, plum, m);
    B(l - 0.079, -0.226, 3.42, r + 0.077, 0.115, 3.594, limestone);
    arch(u, -0.083, 3.589, 1.027, 0.183, 0.166, m, 23);
    for (let j = 0; j < 5; j++) {
      const d = (j - 2) * 0.358;
      place(v(0, -0.077, 0), v(1, 0, 0), () => lancet(u + d, 3.614, 0.12, Math.sqrt(0.88 * 0.88 - d * d), greystone));
    }
    for (let j = 0; j < 21; j++) {
      const t = (Math.PI * (j + 0.5)) / 21;
      ellipse(u + 1.106 * Math.cos(t), -0.259, 3.589 + 1.106 * Math.sin(t), 0.073, 0.073, cream, 7);
    }
  }
  // The inscription is kept to the confirmed date. The carved spandrel and
  // string courses follow the shallow, double-pitched pediment in the photo.
  panel(0, w, -0.071, 3.492, 5.241, m);
  tri(v(0, -0.071, 5.236), v(w, -0.071, 5.236), v(x, -0.071, 5.716), m);
  for (const s of pair) {
    for (const [d, t] of [
      [0.071, 0.119],
      [0.156, 0.166],
      [0.231, 0.101],
    ]) {
      rod(v(x, -0.163, 5.671 + d), v(x + s * x, -0.163, 5.215 + d), t * 0.5, greystone, 6);
    }
    for (let j = 0; j < 15; j++)
      ellipse(x + (s * (j + 0.66) * x) / 15, -0.174, 5.612 - ((j + 0.66) * 0.46) / 15, 0.098, 0.109, stone, 8);
    flood(x + s * 2.204, -0.176, 5.996, 0.093);
  }
  line('1930', x, -0.092, 5.132, 0.554, 0.194, brass, 3, 0.013);
  for (const s of pair) {
    const p = [0, 1, 2, 3].map((k) =>
      v(
        x + 0.138 * Math.cos((s * Math.PI) / 2 + (k * 2 * Math.PI) / 3),
        -0.099,
        4.841 + 0.138 * Math.sin((s * Math.PI) / 2 + (k * 2 * Math.PI) / 3),
      ),
    );
    for (let j = 1; j < p.length; j++) rod(p[j - 1], p[j], 0.011, bronze, 5);
  }
  const start = 7.326;
  arch(x, -0.022, start, 1.749, 0.266, 0.156, limestone, 26);
  for (const [a, b] of [
    [1.741, 0.044],
    [1.668, 0.041],
    [1.965, 0.052],
  ])
    arc(x, -0.204, start, a, a, b, greystone, 22);
  panel(x - 1.738, x + 1.738, -0.021, 6.424, start, m);
  ellipse(x, -0.026, start, 3.47, 3.466, m, 34);
  for (const [dx, z, r] of [
    [-1.071, 6.962, 0.453],
    [0, 6.962, 0.478],
    [1.071, 6.962, 0.453],
    [-0.861, 7.974, 0.341],
    [0, 8.132, 0.457],
    [0.861, 7.974, 0.341],
  ]) {
    ellipse(x + dx, -0.051, z, 2 * r, 2 * r, deep, 20);
    ring(x + dx, -0.062, z, r + 0.102, r + 0.102, greystone, 0.103, 20);
    ring(x + dx, -0.069, z, r + 0.039, r + 0.039, lead, 0.028, 20);
  }
  B(x - 1.836, -0.207, 6.325, x + 1.836, 0.071, 6.468, m);
  ledge(0, w, 0.13, h - 0.312, 0.272, limestone);
}
export function minsk(id, r, h) {
  group('10 St Andrew · Anshei Minsk / twin towers, roundels & stained glass / ' + id);
  plate(r, h, tar);
  perimeter(r, (w, i) => {
    if (i === 3) return minskPortal(w, h);
    if (i === 1 || i === 5) {
      const x = w / 2;
      panel(0, w, 0, 0.028, h + 0.666, ochre);
      ledge(0, w, 0.073, 0.066, 1.123, limestone);
      ledge(0, w, 0.119, 1.18, 0.122, greystone);
      for (const s of pair) lancet(x + s * 0.42, 3.032, 0.316, 4.532, mixStone(s));
      rose(x, -0.049, 8.175, 0.753, stone, 12);
      arch(x, -0.041, 8.173, 0.923, 0.227, 0.163, greystone, 18);
      for (const [l, u] of [
        [0, x - 0.944],
        [x + 0.944, w],
      ])
        ledge(l, u, 0.174, 8.03, 0.254, greystone);
      ledge(0, w, 0.143, h + 0.568, 0.184, limestone);
      B(0.458, -0.011, h + 0.627, w - 0.462, 2.093, h + 1.205, ochre);
      B(0.397, -0.074, h + 1.177, w - 0.394, 2.151, h + 1.312, stone);
      B(0.397, 0.001, 1.547, 1.072, 0.166, 2.383, bronze);
      for (let j = 0; j < 6; j++) panel(0.472, 0.99, -0.016, 1.63 + j * 0.113, 1.651 + j * 0.113, cream);
    } else if (i === 0 || i === 6) {
      const count = 6;
      for (let k = 0; k < count; k++) {
        const a = (w * k) / count,
          b = (w * (k + 1)) / count;
        sash(a, b, 0, 3.129, ochre, 't', iron, stone);
        panel(a, b, 0, 3.13, h, ochre);
        for (const s of pair) lancet((a + b) / 2 + s * 0.381, 4.061, 0.295, 3.866, greystone);
        B(a - 0.134, -0.111, 0.145, a + 0.131, 0.196, h, ochre);
        for (const z of [1.27, 3.995, h - 0.185]) B(a - 0.191, -0.159, z, a + 0.182, 0.143, z + 0.121, limestone);
      }
      ledge(0, w, 0.139, h - 0.192, 0.198, stone);
    } else if (i === 7) return backWall(id, r, i, w, h);
    else panel(0, w, 0, 0, h + 0.673, ochre);
  });
  for (const [x, y] of [
    [74.269, -782.605],
    [82.864, -782.821],
  ]) {
    B(x, y, h, x + 3.537, y + 3.04, h + 0.665, ochre);
    B(x - 0.038, y - 0.034, h + 0.646, x + 3.571, y + 3.094, h + 0.747, limestone);
  }
  hip(74.588, -779.601, 86.106, -763.227, h + 0.013, h + 1.029, 1.014, lead);
}
function mixStone(s) {
  return s > 0 ? limestone : greystone;
}

function cecilEntry(w, h) {
  const x = w * 0.5;
  const archZ = 3.559;
  for (const [a, b] of [
    [0, x - 1.397],
    [x + 1.397, w],
  ]) {
    sash(a, b, 0, 4.411, buff, 'a', paint.bottle, redstone);
    sash(a, b, 4.411, h, buff, 't', paint.bottle, limestone);
  }
  panel(x - 1.397, x + 1.397, 0, 0, 0.997, buff);
  panel(x - 1.397, x + 1.397, 0, archZ, h, buff);
  for (const s of pair) {
    const p = x + s * 1.246;
    B(p - 0.211, -0.169, 0.127, p + 0.208, 0.256, archZ, buff);
    for (let j = 0; j < 5; j++) B(p - 0.209, -0.227, 1.252 + j * 0.483, p + 0.217, 0.269, 1.334 + j * 0.483, redstone);
    B(p - 0.264, -0.196, archZ - 0.23, p + 0.269, 0.144, archZ, redstone);
  }
  paired(x, 0.37, 0.981, archZ, 2.104, fir, redstone);
  stairs(x, 1.412, 2.026, 0.981, 6);
  for (let i = 0; i < 21; i++) {
    const radial = (k) =>
      v(x + 1.063 * Math.cos((k * Math.PI) / 21), -0.022, archZ + 1.064 * Math.sin((k * Math.PI) / 21));
    tri(v(x, -0.022, archZ), radial(i), radial(i + 1), fir);
  }
  arch(x, -0.062, archZ, 1.087, 0.172, 0.194, redstone, 21);
  arch(x, -0.016, archZ, 1.259, 0.112, 0.147, limestone, 21);
  line('CECIL', x, -0.092, 4.151, 0.914, 0.208, cream, 3, 0.017);
  line('COMMUNITY CENTRE', x, -0.094, 3.921, 1.712, 0.143, cream, 2, 0.014);
  line('58', x, -0.102, 3.669, 0.548, 0.219, cream, 0, 0.016);
  rose(x, -0.067, 6.389, 0.669, redstone, 12);
  for (const s of pair) flood(x + s * 1.811, -0.087, 4.622, 0.147);
  B(w - 0.942, -0.137, 1.073, w - 0.117, 0.023, 2.156, fir);
  panel(w - 0.865, w - 0.188, -0.15, 1.145, 2.077, paint.white);
  for (const [u, z, m] of [
    [0.816, 1.286, paint.leaf],
    [0.527, 1.277, paint.sky],
    [0.829, 1.711, paint.maroon],
    [0.518, 1.766, paint.cream],
  ])
    panel(w - u, w - u + 0.269, -0.154, z, z + 0.269, m);
}
function fireStair(w) {
  const x = 0.341,
    t = 5.493,
    y = -1.412;
  for (const p of [x, x + 1.814, w - 0.798]) {
    B(p - 0.071, y, 0.114, p + 0.081, y + 0.169, t + 0.091, iron);
    pipe(p, y + 0.04, t, t + 1.212, 0.037, iron);
  }
  B(x, y, t - 0.185, x + 1.817, 0.051, t, iron);
  for (let k = 0; k < 28; k++) {
    const u = x + 1.816 + k * 0.286,
      z = t - 0.189 * (k + 1);
    B(u, y, z - 0.058, u + 0.285, -0.194, z, zinc);
    if (k % 2 === 0) pipe(u, y + 0.039, z, z + 1.181, 0.019, iron, 5);
  }
  for (const q of [y + 0.047, -0.279]) {
    for (const d of [0.037, 1.061])
      rod(v(x + 1.792, q, t + d), v(x + 9.869, q, 0.174 + d), d < 0.3 ? 0.061 : 0.03, iron, 6);
    rod(v(x, q, t + 1.134), v(x + 1.825, q, t + 1.134), 0.032, lead, 6);
  }
  for (let j = 1; j < 13; j++) pipe(x + j * 0.138, y + 0.039, t, t + 1.133, 0.013, iron, 4);
}
export function cecil(id, r, h) {
  group('58 Cecil Street • Cecil Community Centre / masonry hall and cupola / ' + id);
  const eave = 8.427;
  plate(r, eave, tar);
  perimeter(r, (w, i) => {
    if (i === 3) cecilEntry(w, eave);
    else if (i === 1 || i === 5) {
      if (i === 5) {
        panel(0, w, 0, 0.029, eave + 0.632, buff);
        for (const s of pair) lancet(w * 0.5 + 0.468 * s, 3.441, 0.337, 3.674, redstone);
        ledge(0, w, 0.081, 0.108, 1.413, wall.ox);
        ledge(0, w, 0.14, 1.526, 0.13, sandstone);
        ledge(0, w, 0.138, 7.67, 0.139, redstone);
      } else {
        for (let j = 0; j < 4; j++) {
          const a = (w * j) / 4,
            b = (w * (j + 1)) / 4;
          sash(a, b, 0, 4.146, buff, j === 1 ? 'a' : 't', paint.bottle, redstone);
          sash(a, b, 4.146, eave, buff, j === 0 ? 'g' : 't', paint.bottle, redstone);
        }
        fireStair(w);
      }
      for (const x of [0.159, w - 0.183]) {
        B(x - 0.156, -0.171, 0.026, x + 0.157, 0.141, eave, buff);
        for (const z of [1.536, 3.223, 4.381, 7.482]) B(x - 0.174, -0.2, z, x + 0.177, 0.146, z + 0.117, redstone);
      }
    } else if (i === 0 || i === 6 || i === 11) {
      for (let j = 0; j < 6; j++) {
        const a = (j * w) / 6,
          b = ((j + 1) * w) / 6;
        sash(a, b, 0, 3.308, buff, 't', paint.bottle, redstone);
        if (i === 6) cecilWall(a, b, j);
        sash(a, b, 3.308, eave, buff, 'r', paint.bottle, redstone);
        B(a - 0.117, -0.135, 0.185, a + 0.124, 0.248, eave, buff);
      }
    } else backWall(id, r, i, w, eave);
    ledge(0, w, 0.198, eave - 0.227, 0.159, redstone);
    ledge(0, w, 0.241, eave - 0.061, 0.183, copper);
  });
  hip(200.511, -589.641, 224.829, -569.79, eave + 0.111, h + 2.434, 4.065, copper);
  hip(219.761, -570.117, 224.973, -559.087, eave, h + 0.071, 0.693, copper);
  for (let j = 0; j < 26; j++) {
    const x = 200.521 + (24.293 * j) / 25;
    rod(v(x, -589.671, eave + 0.137), v(204.587 + (16.155 * j) / 25, -579.718, h + 2.45), 0.018, paint.spruce, 4);
  }
  const x = 222.233,
    y = -587.419;
  B(219.978, -590.288, eave - 0.075, 224.693, -585.143, h + 0.272, buff);
  B(219.874, -590.381, h + 0.023, 224.843, -585.044, h + 0.345, redstone);
  pipe(x, y, h + 0.316, h + 1.179, 2.212, copper, 12);
  pipe(x, y, h + 1.169, h + 1.478, 2.378, paint.spruce, 12);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      b = ((i + 1) * Math.PI) / 6;
    const p = (t, w, z) => v(x + w * Math.cos(t), y + w * Math.sin(t), z);
    for (let k = 0; k < 8; k++) {
      const u = (k * Math.PI) / 16,
        q = ((k + 1) * Math.PI) / 16;
      const at = (t, f) => p(t, 2.376 * Math.cos(f), h + 1.473 + 1.67 * Math.sin(f));
      quad(at(a, u), at(b, u), at(b, q), at(a, q), copper);
      rod(at(a, u), at(a, q), 0.025, paint.spruce, 5);
    }
  }
  pipe(x, y, h + 3.121, h + 3.782, 0.071, copper);
  pipe(x, y, h + 3.543, h + 3.724, 0.14, brass);
}
