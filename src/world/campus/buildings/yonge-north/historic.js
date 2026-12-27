// Distinct street returns reconstructed from the facade photos and the
// owner's March walk. Measured City height envelopes, estimated trim.
import {
  B,
  M,
  v,
  rod,
  quad,
  tri,
  lights,
  opening,
  arch,
  place,
  plate,
  perimeter,
  span as along,
  terrace,
  rail,
  panel,
  glazing,
  label,
  iron,
  slate,
  lead,
  oak,
  cream,
  clay,
  stone,
  bronze,
  ink,
  ash,
  brass,
  zinc,
  pewter,
  lamp,
  emitter,
} from '../axis-north/fabric.js';
import { black, snow, glowing, cobalt, ruby } from '../bloor-mink/fittings.js';
const brick = new M(0xa95949, 0.0215),
  brown = new M(0x754438, 0.0215),
  ivory = new M(0xe6dbcc, 0.0212),
  gloom = new M(0x383939, 0.3791),
  hewn = new M(0xbaa58d, 0.0212),
  wood = new M(0x332825, 0.315),
  green = new M(0x29483e, 0.33),
  ply = new M(0xd3ac76, 0.022),
  birch = new M(0xb78958, 0.022),
  maroon = new M(0x844549, 0.37);
function segment(c, z, r, w, t, m, y = -0.134, count = 15) {
  const p = (a, d, k) => v(c + d * Math.cos(a), k, z + d * Math.sin(a));
  for (let j = 0; j < count; j++) {
    const a = (Math.PI * (j + 0.024)) / count,
      b = (Math.PI * (j + 0.976)) / count;
    const R = r + w + (j === (count - 1) * 0.5 ? t : 0);
    quad(p(a, r, y), p(a, R, y), p(b, R, y), p(b, r, y), m);
    quad(p(a, r, y), p(b, r, y), p(b, r, 0.126), p(a, r, 0.126), brown);
    quad(p(a, R, y), p(a, R, 0.057), p(b, R, 0.057), p(b, R, y), m);
  }
}
// Figure 21. A single continuous cast-stone arch profile: the draft at
// the intrados is shared by the relief, reveal and the curved frame.
const segments = 64;
function archivolt(c, z, r) {
  const q = (i, k, d) =>
    v(c + (r + k) * Math.cos((i * Math.PI) / segments), d, z + (r + k) * Math.sin((i * Math.PI) / segments));
  const profile = [
    [-0.018, 0.26, stone],
    [-0.018, -0.133, hewn],
    [-0.007, -0.163, ivory],
    [0.013, -0.198, hewn],
    [0.028, -0.199, hewn],
    [0.044, -0.167, stone],
    [0.056, -0.172, hewn],
    [0.067, -0.192, hewn],
    [0.232, -0.194, hewn],
    [0.246, -0.201, ivory],
    [0.263, -0.192, ivory],
    [0.271, -0.126, stone],
    [0.271, 0.061, stone],
  ];
  for (let i = 0; i < segments; i++) {
    for (let j = 1; j < profile.length; j++) {
      const [a, d] = profile[j - 1],
        [b, e, m] = profile[j];
      quad(q(i, a, d), q(i, b, e), q(i + 1, b, e), q(i + 1, a, d), m);
    }
    if (i % 4 === 2)
      quad(
        q(i, 0.07, -0.195),
        q(i, 0.232, -0.198),
        q(i + 0.065, 0.232, -0.198),
        q(i + 0.065, 0.07, -0.195),
        stone,
      );
  }
}
function capital(x, z) {
  for (const [dz, half, depth, h, m] of [
    [-0.551, 0.264, 0.225, 0.043, stone],
    [-0.501, 0.275, 0.257, 0.031, ivory],
    [-0.473, 0.274, 0.238, 0.344, hewn],
    [-0.134, 0.31, 0.311, 0.049, stone],
    [-0.081, 0.35, 0.342, 0.064, ivory],
    [0.373, 0.279, 0.237, 0.039, stone],
  ])
    B(x - half, -depth, z + dz, x + half, 0.118, z + dz + h, m);
  for (let i = -2; i <= 2; i++) {
    const base = v(x + i * 0.093, -0.257, z - 0.463),
      tip = v(x + i * 0.117, -0.294, z - 0.182);
    const centre = v(x + i * 0.101, -0.352, z - 0.276);
    const a = v(x + i * 0.113 - 0.062, -0.308, z - 0.306),
      b = v(x + i * 0.113 + 0.062, -0.308, z - 0.306);
    tri(base, centre, a, stone);
    tri(base, b, centre, hewn);
    tri(centre, b, tip, ivory);
    tri(centre, tip, a, hewn);
    rod(base, centre, 0.011, ivory, 4);
    rod(centre, tip, 0.016, ivory, 4, 0.008);
  }
  for (let sign of [-1, 1]) {
    const curl = (t) => {
      const r = 0.092 - 0.0041 * t;
      return v(
        x + sign * (0.211 + r * Math.cos(t * 0.461)),
        -0.328 - 0.002 * t,
        z - 0.209 + r * Math.sin(t * 0.461),
      );
    };
    for (let i = 0; i < 17; i++) rod(curl(i), curl(i + 1), 0.024, hewn, 6);
    rod(
      v(x + sign * 0.225, -0.272, z - 0.204),
      v(x + sign * 0.225, -0.366, z - 0.204),
      0.061,
      stone,
      7,
      0.022,
    );
    for (let t = 0; t < 4; t++) {
      const a = z + 0.386 + t * 0.063;
      rod(
        v(x - 0.035 * sign, -0.211, a),
        v(x + sign * (0.081 - 0.01 * t), -0.257, a + 0.084),
        0.036,
        hewn,
        6,
        0.017,
      );
    }
  }
}
// Former Pierce-Arrow showroom, front arcades on both survey footprints.
export function pierce(ring, h) {
  plate(ring, 0.183, stone);
  perimeter(ring, (w, i) => {
    B(0, 0, -1.49, w, 0.214, 0.181, stone);
    if (i >= 2 && i <= 4) return showroom(w, h, [0, 0, 4, 1, 2][i]);
    B(0, 0.013, 0.154, w, 0.193, h, ivory);
    if (i === 5 || i === 8 || i === 11) {
      for (let z = 0.762; z < h - 0.22; z += 0.542) B(0, -0.033, z, w, 0.078, z + 0.016, stone);
      if (w > 3) {
        B(0.372, -0.068, 0.211, w - 0.37, 0.092, 3.312, iron);
        for (let z = 0.273; z < 3.224; z += 0.148) B(0.434, -0.103, z, w - 0.433, -0.036, z + 0.132, lead);
        B(0.261, -0.156, 3.251, w - 0.25, 0.133, 3.452, hewn);
      }
    }
  });
  terrace(ring, h, ash);
  for (let i = 0; i < 2; i++) {
    const y = 1719.32 + i * 4.241;
    B(1521.5, y, h, 1524.63, y + 2.42, h + 0.491, zinc);
    for (let x = 1521.5; x < 1524.6; x += 0.321)
      B(x, y - 0.062, h + 0.436, x + 0.063, y + 2.53, h + 0.54, iron);
  }
  for (let y = 1717.23; y < 1734.23; y += 1.125) {
    B(1523.26, y, 6.541, 1537.01, y + 0.098, 6.741, iron);
  }
}
// Three arches under the high south parapet, four lower east arches,
// the northeast doorway and two bays along Marlborough. City figs 16–21.
export function showroom(w, h, n = 3) {
  const large = n !== 3,
    pitch = w / n;
  const r = pitch * 0.43,
    z = large ? 3.96 : 4.168;
  B(0, 6.121, 0.193, w, 6.34, 6.272, gloom);
  B(0, 0.083, 0.137, w, 6.213, 0.198, stone);
  for (const x of [0.264, w - 0.466]) B(x, 0.137, 0.194, x + 0.186, 6.211, z + r, cream);
  B(0, 0.032, z + r + 0.103, w, 6.224, z + r + 0.183, slate);
  for (let i = 0; i < n; i++) {
    const c = pitch * (i + 0.5),
      l = c - r,
      u = c + r;
    const door = n === 1;
    B(i * pitch, -0.039, 0.139, l, 0.393, h, hewn);
    B(u, -0.039, 0.139, (i + 1) * pitch, 0.393, h, hewn);
    for (let a of [l - 0.117, u + 0.117]) {
      B(a - 0.105, -0.186, 0.206, a + 0.106, 0.347, z, hewn);
      B(a - 0.167, -0.286, 0.178, a + 0.156, 0.077, 0.631, stone);
      for (let j = 0; j < 3; j++)
        B(
          a - 0.136,
          -0.218 - 0.042 * j,
          z - 0.363 + 0.087 * j,
          a + 0.136,
          0.14,
          z - 0.291 + 0.087 * j,
          ivory,
        );
      for (let j = 0.802; j < z - 0.391; j += 0.519)
        B(a - 0.111, -0.193, j, a + 0.117, 0.037, j + 0.017, ash);
      const t = v(a, -0.234, z - 0.514);
      rod(t, t.add(v(0, -0.039, 0)), 0.121, stone, 8);
      for (let k = 0; k < 4; k++)
        rod(
          t.add(v(0, -0.04, 0)),
          t.add(v(0.081 * Math.cos(k * 1.57), -0.069, 0.081 * Math.sin(k * 1.57))),
          0.024,
          ivory,
          6,
        );
    }
    B(l, -0.037, 0.182, u, 0.232, door ? 0.22 : 0.518, stone);
    const p = (a, d) => v(c + r * Math.cos(a), d, z + r * Math.sin(a));
    for (let j = 0; j < segments; j++) {
      const a = p((j * Math.PI) / segments, 0.02),
        b = p(((j + 1) * Math.PI) / segments, 0.02);
      quad(b, a, v(a.x, 0.02, h), v(b.x, 0.02, h), ivory);
      tri(v(c, 0.263, z), p((j * Math.PI) / segments, 0.263), p(((j + 1) * Math.PI) / segments, 0.263), ink);
      quad(a, b, p(((j + 1) * Math.PI) / segments, 0.278), p((j * Math.PI) / segments, 0.278), stone);
    }
    for (let j = -3; j <= 3; j++) {
      const x = c + (j * r) / 4,
        t = z + Math.sqrt((r - 0.06) ** 2 - (x - c) * (x - c));
      B(x - 0.017, 0.111, z, x + 0.017, 0.203, t, iron);
    }
    for (let j = 1; j <= 3; j++) {
      const b = (j * r) / 4,
        u = Math.sqrt((r - 0.052) ** 2 - b * b);
      B(c - u, 0.141, z + b - 0.019, c + u, 0.252, z + b + 0.017, bronze);
    }
    if (i > 0) {
      const x = i * pitch;
      capital(x, z);
      B(x - 0.216, -0.205, z - 0.064, x + 0.216, 0.034, z + 0.372, hewn);
      const mark = v(x, -0.243, z + 0.166);
      rod(mark, mark.add(v(0, -0.086, 0)), 0.137, stone, 8, 0.083);
      for (let s of [-1, 1]) {
        for (let j = 0; j < 9; j++) {
          const point = (u) =>
            mark.add(v(s * (0.156 + 0.084 * Math.cos(0.578 * u)), -0.051, 0.125 * Math.sin(0.578 * u)));
          rod(point(j), point(j + 1), 0.021, ivory, 5);
        }
        rod(mark.add(v(0, -0.061, -0.138)), mark.add(v(s * 0.156, -0.076, -0.094)), 0.036, ivory, 5, 0.014);
      }
    }
    archivolt(c, z, r);
    panel(l, u, 0.183, door ? 0.22 : 0.481, z, glazing(-7));
    B(l, 0.048, z - 0.281, u, 0.255, z + 0.02, bronze);
    for (let k = 0; k <= 4; k++) {
      const x = l + k * r * 0.5;
      B(x - 0.034, 0.069, 0.214, x + 0.038, 0.276, z - 0.112, bronze);
      if (k < 4 && !door) {
        const depth = 0.032 + 0.018 * (k % 2);
        B(x + 0.003, depth, 0.52, x + r * 0.5 - 0.004, 0.089, 2.693, [ply, ply, birch, hewn][(i + k) % 4]);
        for (let z of [0.589, 1.627, 2.574])
          for (let t of [0.074, r * 0.5 - 0.079])
            rod(v(x + t, depth, z), v(x + t, depth - 0.017, z), 0.012, iron, 5);
        if (i === 0 && k === 1 && n === 4) {
          B(x + 0.139, -0.021, 1.384, x + 0.511, 0.048, 1.89, cream);
          for (let j = 0; j < 6; j++)
            B(x + 0.174, -0.029, 1.723 - j * 0.044, x + 0.428, -0.011, 1.734 - j * 0.044, iron);
        }
        B(x + 0.021, 0.153, 2.636, x + r * 0.5 - 0.029, 0.206, 2.754, iron);
      }
    }
    B(l, 0.044, 2.742, u, 0.217, 2.862, bronze);
    if (door) {
      B(l, -0.037, 0.211, u, 0.087, 0.314, maroon);
      for (let x of [l, c - r * 0.5, c + r * 0.5, u])
        B(x - 0.051, -0.042, 0.234, x + 0.051, 0.181, 3.424, maroon);
      B(l, -0.063, 2.596, u, 0.185, 2.768, maroon);
      B(l, -0.053, 3.011, u, 0.199, 3.676, maroon);
      for (let k = 0; k < 4; k++)
        B(l + 0.05, -0.072, 3.167 + k * 0.14, u - 0.05, 0.021, 3.193 + k * 0.14, brown);
      for (let s of [-1, 1])
        B(c + s * r * 0.5 - r * 0.445, 0.253, 0.322, c + s * r * 0.5 + r * 0.445, 0.315, 2.434, hewn);

      label('1140', c, -0.082, 3.134, 1.276, 0.266, glowing);
      for (const s of [-1, 1])
        B(c + 0.11 * s - 0.026, -0.062, 0.951, c + 0.11 * s + 0.026, 0.146, 1.618, brass);
    }
  }
  for (const t of [h - 0.371, h - 0.213, h - 0.058]) B(0, -0.261, t, w, 0.092, t + 0.081, stone);
  B(0, -0.281, h - 0.068, w, 0.111, h + 0.064, maroon);
  if (!large) {
    B(0.353, -0.203, 7.222, w - 0.354, 0.051, 10.442, maroon);
    for (let z = 7.292; z < 10.387; z += 0.162) B(0.41, -0.219, z, w - 0.411, -0.118, z + 0.139, brick);
  }
  if (!large)
    for (let x = 0.287; x < w; x += 0.527) B(x - 0.091, -0.219, h - 0.688, x + 0.092, 0.052, h - 0.389, hewn);
}
export function ridpath(w, h) {
  const pitch = w / 3;
  B(0, -0.086, 3.834, w, 0.274, h, ivory);
  for (let i = 0; i < 3; i++) {
    const c = pitch * (i + 0.5),
      l = c - 1.603,
      r = c + 1.603;
    for (const [a, b, depth] of [
      [4.563, 7.579, 0.63],
      [9.185, 11.593, 0.395],
    ]) {
      B(l - 0.247, -depth + 0.04, a - 0.172, r + 0.251, -0.194, b + 0.153, wood);
      lights(l, r, a, b, 5, wood, -depth - 0.222, 0.161);
      for (let j = 1; j < 5; j++)
        B(
          l + ((r - l) * j) / 5 - 0.036,
          -depth - 0.164,
          a,
          l + ((r - l) * j) / 5 + 0.031,
          -depth + 0.038,
          b,
          wood,
        );
      for (let j = 1; j < 4; j++) {
        const z = a + (b - a) * j * 0.25;
        B(l, -depth - 0.167, z - 0.026, r, -depth + 0.074, z + 0.027, bronze);
      }
      for (let s of [-1, 1])
        for (let j = 0; j < 14; j++) {
          const x = c + (j - 7) * 0.297;
          if (x < l + 0.304 || x > r - 0.316) continue;
          for (let k = 0; k < 4; k++) {
            const z = a + ((k + 0.49) * (b - a)) / 4;
            rod(
              v(x - 0.126, -depth - 0.145, z - 0.246 * s),
              v(x + 0.126, -depth - 0.145, z + 0.246 * s),
              0.009,
              iron,
              4,
            );
          }
        }
      B(l - 0.262, -depth - 0.251, a - 0.236, r + 0.249, 0.098, a - 0.112, wood);
      for (let x of [l + 0.208, c, r - 0.212])
        rod(v(x, -0.166, a - 0.594), v(x, -depth - 0.134, a - 0.206), 0.072, bronze, 5);
    }
    const peak = v(c, -0.236, h + 2.512);
    tri(v(c - pitch * 0.5, -0.193, h - 0.033), v(c + pitch * 0.5, -0.193, h - 0.033), peak, ivory);
    for (let s of [-1, 1]) {
      const edge = v(c + s * pitch * 0.5, -0.226, h - 0.052);
      quad(edge, peak, peak.add(v(0, 6.247, 0)), edge.add(v(0, 6.247, 0)), slate);
      rod(edge, peak, 0.166, wood, 4);
      rod(edge.add(v(0, -0.057, -0.193)), peak.add(v(0, -0.057, -0.201)), 0.086, iron, 4);
      for (let k = 0; k < 3; k++) {
        const u = c + s * k * 0.617;
        B(u - 0.084, -0.301, h - 0.175, u + 0.093, -0.139, h + 2.427 - 0.641 * k, wood);
      }
    }
    for (let a of [c - 2.343, c - 1.937, c + 1.941, c + 2.339]) {
      B(a - 0.094, -0.25, 3.782, a + 0.097, 0.111, h + 0.024, wood);
    }
    for (let j = 0; j < 7; j++) {
      const q = c + (j - 3) * 0.476;
      B(q - 0.092, -0.241, 7.728, q + 0.092, 0.063, 9.196, wood);
    }
  }
  for (let z of [3.969, 7.901, 8.918, h - 0.166]) B(-0.011, -0.343, z, w + 0.012, 0.172, z + 0.179, wood);
}
// 1 Yorkville. South run: pale, segmental heads and shared brick piers.
// North run: flat-headed second floor, Romanesque arches on third floor.
// Three-storey corner followed by the narrower gabled four-storey return.
// 52 @1519.5 and 1527.42 s. A five-sided painted oriel at the corner.
// The broad centre window of 848 has a shallow segmental head.
function cornerOriel(w, a, b) {
  const p = [
    [0, 0],
    [0.385, 0],
    [1.068, -0.723],
    [2.215, -0.723],
    [w - 2.215, -0.723],
    [w - 1.068, -0.723],
    [w - 0.385, 0],
    [w, 0],
  ];
  for (let i = 0; i < 7; i++)
    along(p[i], p[i + 1], (d) => {
      if (i === 0 || i === 6) {
        panel(0, d, 0, a, b, ivory);
        return;
      }
      const round = i === 2 || i === 4,
        c = d * 0.5,
        r = d * 0.5 - 0.104;
      panel(0, d, 0, a, a + 0.412, ivory);
      for (const x of [0.052, d - 0.052]) B(x - 0.052, -0.092, a, x + 0.052, 0.074, b, ivory);
      opening(c, 0, a + 0.412, b - 0.399, r * 2, b, ivory, cream, round, 1, i);
      if (round) segment(c, b - 0.399 - r, r, 0.081, 0.06, ivory, -0.128);
      B(0, -0.166, a + 0.281, d, 0.13, a + 0.412, cream);
      B(0, -0.19, b - 0.271, d, 0.13, b - 0.132, ivory);
      B(0, -0.218, b - 0.123, d, 0.12, b + 0.013, stone);
    });
  const ring = p.slice(1, -1);
  plate(ring, a, ash);
  plate(ring, b, lead);
}
function broadHead(c, r, t, b, wall) {
  const pt = (j, z, y) => v(c + r * Math.cos((Math.PI * j) / 20), y, t + z * Math.sin((Math.PI * j) / 20));
  for (let j = 0; j < 20; j++) {
    const p = pt(j, 0.469, 0),
      q = pt(j + 1, 0.469, 0);
    quad(q, p, v(p.x, 0, b), v(q.x, 0, b), wall);
    tri(v(c, 0.26, t), pt(j, 0.469, 0.26), pt(j + 1, 0.469, 0.26), glazing(-7));
    quad(p, q, pt(j + 1, 0.469, 0.26), pt(j, 0.469, 0.26), bronze);
    quad(
      pt(j, 0.469, -0.176),
      pt(j + 1, 0.469, -0.176),
      pt(j + 1, 0.618, -0.176),
      pt(j, 0.618, -0.176),
      j % 4 ? brick : brown,
    );
  }
}
export function yorkville(w, z, h, id) {
  const south = id <= 844,
    corner = id === 852;
  const n = corner ? 3 : 2;
  const wall = south ? (id === 836 || id === 842 ? brown : brick) : corner ? clay : new M(0x9c4939, 0.0215);
  const tw = id === 838 || id === 842 || id === 840;
  const trim = corner ? ivory : south ? hewn : brown;
  const height = corner ? h + 1.664 : h;
  const pitch = (height - z) / n;
  for (let k = 0; k < n; k++) {
    const a = z + k * pitch,
      b = a + pitch;
    if (corner && !k) {
      cornerOriel(w, a, b);
      continue;
    }
    const count = corner ? (k === 2 ? 2 : 3) : id === 848 ? 1 : tw || id === 844 ? 3 : 2;
    for (let j = 0; j < count; j++) {
      const l = (w * j) / count,
        u = (w * (j + 1)) / count,
        c = (l + u) * 0.5;
      const round = corner ? k === 2 : !south && id !== 848 && k === 1,
        span =
          (u - l) *
          (corner ? (k === 2 ? 0.439 : 0.631) : id === 848 ? 0.721 : round ? 0.634 : south ? 0.598 : 0.598);
      let bottom = a + pitch * (corner ? 0.157 : south ? 0.198 : 0.163),
        top = b - (k === n - 1 ? 0.684 : 0.49);
      panel(l, c - span * 0.5, 0, a, b, wall);
      panel(c + span * 0.5, u, 0, a, b, wall);
      panel(c - span * 0.5, c + span * 0.5, 0, a, bottom, wall);
      if (id === 848 && k === 1) {
        opening(c, 0, bottom, top - 0.469, span, top - 0.469, wall, brown, false, 1, id);
        broadHead(c, span * 0.5, top - 0.469, b, wall);
      } else
        opening(
          c,
          0,
          bottom,
          top,
          span,
          b,
          wall,
          corner ? ivory : round ? clay : trim,
          round,
          id === 848 ? 3 : 1,
          id + k + j,
        );
      if (south) {
        const r = span * 0.5 + 0.095;
        for (let i = 0; i < 11; i++) {
          const x = c + (i - 5) * r * 0.178,
            v = top + 0.068 + 0.114 * Math.cos((i - 5) * 0.291);
          B(x - r * 0.089, -0.142, v - 0.031, x + r * 0.085, 0.022, v + 0.145, i === 5 ? ivory : trim);
        }
        for (let s of [-1, 1]) {
          const x = c + s * r;
          B(x - 0.061, -0.119, top - 0.201, x + 0.062, 0.058, top + 0.193, trim);
        }
      } else if (round)
        segment(c, top - span * 0.5, span * 0.5, 0.164, 0.066, corner ? ivory : brown, -0.189);
      B(
        c - span * 0.5 - 0.086,
        -0.224,
        bottom - 0.107,
        c + span * 0.5 + 0.084,
        0.062,
        bottom,
        corner ? ivory : stone,
      );
    }
    for (let u of [0.129, w - 0.128]) {
      B(u - 0.109, -0.206, a, u + 0.108, 0.06, b, wall);
      if (k === 0 || corner) B(u - 0.141, -0.238, b - 0.288, u + 0.14, 0.147, b - 0.141, trim);
    }
    B(0, -0.112, b - 0.479, w, 0.027, b - 0.399, trim);
  }
  const m = corner ? ivory : south ? green : bronze;
  B(-0.008, -0.274, height - 0.331, w + 0.008, 0.184, height - 0.189, m);
  B(-0.015, -0.431, height - 0.152, w + 0.013, 0.115, height + 0.102, m);
  for (let j = 0.156; j < w - 0.102; j += corner ? 0.191 : 0.251)
    B(j, -0.337, height - 0.44, j + 0.117, 0.104, height - 0.274, m);
  if (corner) {
    const c = w * 0.5;
    tri(v(0, -0.04, height), v(w, -0.04, height), v(c, -0.04, height + 1.567), ivory);
    for (let x of [0, w]) rod(v(x, -0.178, height), v(c, -0.178, height + 1.567), 0.146, stone, 4);
    // The dormer sits astride the main terrace level. Return the two
    // brick cheeks behind its arches, leaving the full room depth clear.
    const floor = height - pitch;
    B(0, 0.036, floor - 0.19, w, 5.207, floor, oak);
    for (const x of [0.009,w-0.234])
      B(x, 0.034, floor, x + 0.225, 5.21, height, clay);
    B(0.232, 4.967, floor, w - 0.229, 5.21, height, clay);
    B(0.221, 0.03, height - 0.112, w - 0.22, 5.211, height, cream);
    tri(v(0, 5.2, height), v(c, 5.2, height + 1.567), v(w, 5.2, height), clay);
    for (const u of [0.197,w - 0.196]) {
      B(u - 0.166, -0.16, height - 0.526, u + 0.164, 0.087, height - 0.125, ivory);
      B(u - 0.131, -0.228, height - 0.466, u + 0.132, -0.151, height - 0.179, stone);
    }
    for (let x of [0, w])
      quad(
        v(x, -0.098, height),
        v(c, -0.111, height + 1.573),
        v(c, 5.238, height + 1.573),
        v(x, 5.238, height),
        slate,
      );
  }
  const fascia = corner ? black : south ? green : bronze;
  B(0, -0.201, z - 0.122, w, 0.122, z + 0.076, fascia);
  for (let u of [0.099, w - 0.093]) {
    B(u - 0.129, -0.173, 0.181, u + 0.128, 0.057, z + 0.042, fascia);
    B(u - 0.168, -0.22, 0.194, u + 0.157, 0.068, 0.592, fascia);
    B(u - 0.188, -0.269, z - 0.286, u + 0.181, 0.111, z - 0.161, fascia);
  }
  // Film 52, 1518 and 1530 seconds. Frontage lettering, mullions,
  // shopfront colours and the lease board are visible from the library.
  // Do not infer tenants from the opaque bays between QB and the bar.
  const creamLED = new M(0xffdf83, 1.632);
  if (id === 838 || id === 840) {
    B(0.136, -0.218, z - 0.799, w - 0.125, 0.084, z - 0.112, green);
    B(0.127, -0.244, z - 0.827, w - 0.123, -0.044, z - 0.781, bronze);
    B(0.15, -0.239, z - 0.16, w - 0.16, -0.077, z - 0.093, green);
    if (id === 838) {
      label('1 YORKVILLE', w * 0.355, -0.248, z - 0.642, w * 0.603, 0.316, ivory);
      label('DENTAL', w * 0.806, -0.25, z - 0.616, w * 0.291, 0.247, cream);
      for (let x of [1.04, 2.823]) {
        B(x - 0.026, 0.633, 0.239, x + 0.026, 0.719, 2.899, bronze);
        for (let t = 0; t < 3; t++)
          B(x - 0.517, 0.667, 0.849 + t * 0.447, x + 0.517, 0.72, 0.873 + t * 0.447, lamp);
      }
      B(w - 0.552, -0.343, 0.215, w - 0.487, 0.048, 2.864, brass);
      B(w - 0.536, -0.357, 0.242, w - 0.512, -0.338, 2.814, creamLED);
      emitter(v(w * 0.4, 1.111, 2.726), 4, 19, 0xffbc83, 2);
    } else {
      B(0.265, -0.324, z - 0.803, 0.786, -0.228, z - 0.216, cobalt);
      label('QB', 1.236, -0.258, z - 0.651, 0.651, 0.326, glowing);
      label('HOUSE', 2.119, -0.259, z - 0.625, 1.037, 0.213, snow);
      label('QB HOUSE', w * 0.621, -0.071, 0.813, w * 0.415, 0.228, glowing);
      for (const x of [2.58, 4.881]) {
        rod(v(x, 0.019, 1.822), v(x, -0.007, 1.822), 0.214, cobalt, 18);
        rod(v(x, -0.008, 1.822), v(x, -0.02, 1.822), 0.171, ivory, 18);
        label('QB', x, -0.03, 1.756, 0.231, 0.126, cobalt);
      }
      B(2.081, -0.141, 0.196, w - 0.238, 0.14, 0.65, wood);
      for (let i = 0; i < 19; i++)
        B(2.126 + i * 0.197, -0.156, 0.22, 2.146 + i * 0.197, -0.117, 0.621, bronze);
    }
  } else if (id === 842) {
    B(0.184, -0.195, z - 0.822, w - 0.194, 0.048, z - 0.106, green);
    B(0.372, -0.101, 0.47, 3.927, -0.051, 2.819, ivory);
    B(1.907, -0.113, 0.514, 3.872, -0.083, 2.787, ink);
    label('FOR', 1.115, -0.13, 2.241, 1.022, 0.301, ruby);
    label('LEASE', 1.115, -0.13, 1.809, 1.324, 0.292, ruby);
    for (let k = 0; k < 8; k++)
      B(
        2.014,
        -0.119,
        0.821 + 0.215 * k,
        3.282 + 0.151 * (k % 4),
        -0.096,
        0.876 + 0.215 * k,
        k === 7 ? ivory : pewter,
      );
  } else if (id === 844) {
    B(0.18, -0.212, z - 0.851, w - 0.189, 0.06, z - 0.128, ivory);
    for (let j = 0; j < 10; j++)
      B(0.218 + 0.475 * j, -0.229, z - 0.807, 0.245 + 0.475 * j, -0.197, z - 0.194, pewter);
    for (let j = 0; j < 5; j++) B(1.987 + 0.544 * j, 0.227, 0.48, 2.485 + 0.544 * j, 0.293, 2.64, birch);
  } else if (id === 846 || id === 848) {
    B(0.115, -0.216, z - 0.922, w - 0.114, 0.032, z - 0.144, wood);
    B(0.081, -0.286, z - 0.928, w - 0.077, -0.039, z - 0.873, bronze);
    for (let j = 0; j < 3; j++) {
      const x = 0.268 + (j * (w - 0.536)) / 3;
      B(x, 0.182, 0.432, x + (w - 0.674) / 3, 0.227, id === 846 ? 2.794 : 2.466, id === 846 ? gloom : ply);
      if (id === 848) B(x + 0.036, 0.155, 0.497, x + 0.093, 0.202, 2.404, oak);
    }
  } else if (id === 850) {
    B(0.099, -0.248, z - 1.035, w - 0.09, 0.147, z - 0.106, black);
    label('CAVIAR', 0.816, -0.272, z - 0.794, 1.169, 0.216, creamLED);
    label('THE ONE', w * 0.524, -0.281, z - 0.842, w * 0.407, 0.438, creamLED, 0.17);
    label('BAR', w - 0.794, -0.274, z - 0.791, 0.771, 0.207, creamLED);
    for (let a of [0.238, w - 0.264]) {
      B(a - 0.039, -0.247, 0.236, a + 0.043, -0.161, z - 1.032, brass);
      B(a - 0.029, -0.261, 1.124, a + 0.027, -0.248, 2.07, creamLED);
    }
    emitter(v(1.571, 0.736, 2.516), 4, 26, 0xffbc67, 2);
  } else if (id === 852) {
    B(0.103, -0.236, z - 0.881, w - 0.146, 0.136, z - 0.107, ivory);
    label('INFINITY MART', w * 0.544, -0.271, z - 0.648, w * 0.611, 0.261, cobalt);
    for (let k = 0; k < 2; k++) {
      const x = 0.583 + k * 0.245;
      rod(v(x, -0.272, z - 0.52), v(x, -0.299, z - 0.52), 0.15, k ? cobalt : ruby, 12);
      rod(v(x, -0.306, z - 0.52), v(x, -0.321, z - 0.52), 0.082, ivory, 12);
    }
    B(w - 1.592, -0.117, 1.46, w - 0.514, -0.086, 2.341, ruby);
    for (let j = 0; j < 3; j++)
      B(w - 1.453, -0.132, 1.627 + j * 0.218, w - 0.692, -0.11, 1.688 + j * 0.218, ivory);
  }
}
