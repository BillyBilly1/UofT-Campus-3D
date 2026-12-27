// St Basil's Church. Survey south gable and the separate belfry box
// (139199/139198). The entrance is in the east face of the belfry.
// See the TOBuilt exterior series and St Michael's college photographs.
import { B, M, v, tri, quad, rod, pole, place, metal, ash, bronze, light } from './common.js';
import { quarryBand } from '../trail-stone.js';
import { buttress, cross } from '../../landscape/garden-mike.js';
import { landing } from '../victoria/landings.js';
import { panel } from '../bloor/detail.js';
const brick = new M(0xa88d6d, 0.0215),
  buff = new M(0xb69f80, 0.0215),
  lightBrick = new M(0xc2ad8c, 0.0215),
  lime = new M(0xbeb19d, 0.0216),
  grey = new M(0x8a7f71, 0.0216),
  lintel = new M(0x988369, 0.0216),
  dark = new M(0x493d31, 0.321),
  patina = new M(0x567569, 0.423),
  glass = new M(0x53606b, -6),
  copper = new M(0x49594f, 0.379),
  lead = new M(0x343030, 0.417),
  backing = new M(0x312e2c, 0.194);
function wall(a, b, z, h, mat = brick, y = 0) {
  if (b - a > 0.001 && h - z > 0.001) panel(a, b, y, z, h, mat);
}
const curve = (t) => Math.sqrt(Math.max(0, 1 - Math.abs(t))) * (1 + 0.233 * Math.abs(t));
// Cut each pointed light all the way to the setback, including the
// pointed intrados and soffit. The relieving arch carries an outer drip.
function opening(x, r, z, t, rise, h, material, y = 0.297, n = 12, glassPane = glass, shape = curve) {
  const point = (i) => {
    const u = Math.cos((Math.PI * i) / n);
    return v(x + r * u, 0, t + rise * shape(u));
  };
  const inside = (p) => p.add(v(0, y, 0));
  for (let j = 0; j < n; j++) {
    const q = point(j),
      p = point(j + 1);
    quad(p, q, v(q.x, 0, h), v(p.x, 0, h), material);
    quad(q, p, inside(p), inside(q), grey);
    tri(v(x, y, t), inside(q), inside(p), glassPane);
  }
  for (const s of [-1, 1]) {
    const p = v(x + s * r, 0, z),
      q = v(p.x, 0, t);
    B(p.x - 0.017, y - 0.021, z, p.x + 0.019, y + 1.169, h, backing);
    if (s > 0) quad(p, q, inside(q), inside(p), grey);
    else quad(q, p, inside(p), inside(q), grey);
  }
  wall(x - r, x + r, z, t, glassPane, y);
  wall(x - r, x + r, z, h, backing, y + 1.154);
  B(x - r, y, z - 0.026, x + r, y + 1.163, z + 0.013, backing);
  B(x - r, y, h - 0.014, x + r, y + 1.164, h + 0.013, backing);
  quad(v(x - r, 0, z), v(x + r, 0, z), v(x + r, y, z), v(x - r, y, z), grey);
}
function arc(x, r, spring, rise, w, offset, stone = lime, n = 18) {
  quarryBand(x, -offset, spring, r, rise, w, offset + 0.061, stone, true, n, grey);
}
function lightRow(w, z, h, arr, mat = brick) {
  let a = 0;
  for (const [x, r, s, t, rise, heavy] of arr) {
    wall(a, x - r, z, h, mat);
    wall(x - r, x + r, z, s, mat);
    opening(x, r, s, t, rise, h, mat);
    arc(x, r, t, rise, 0.111, 0.147, heavy ? buff : lintel, 12);
    if (heavy) {
      arc(x, r + 0.1, t, rise + 0.116, 0.118, 0.242, lightBrick, 14);
      B(x - r - 0.197, -0.241, s - 0.121, x + r + 0.183, 0.031, s, lime);
      for (const u of [x - r - 0.164, x + r + 0.159])
        B(u - 0.083, -0.276, t - 0.123, u + 0.079, 0.017, t + 0.061, lime);
    }
    for (const u of [x - r + 0.021, x + r - 0.021]) B(u - 0.018, 0.185, s, u + 0.018, 0.311, t, lead);
    for (let i = 1; i <= 2; i++) {
      const f = s + ((t - s) * i) / 3;
      B(x - r, 0.196, f - 0.018, x + r, 0.317, f + 0.018, dark);
    }
    a = x + r;
  }
  wall(a, w, z, h, mat);
}
function basement(w) {
  let a = 0;
  for (const c of [w * 0.279, w * 0.722]) {
    wall(a, c - 1.012, -0.16, 2.187, brick);
    for (const d of [-0.516, 0.516]) {
      const x = c + d;
      B(x - 0.514, 0.205, 0.472, x + 0.515, 0.261, 1.673, dark);
      if (d < 0) B(c - 0.064, -0.028, 0.453, c + 0.074, 0.311, 1.721, grey);
      B(x - 0.364, 0.183, 0.509, x + 0.357, 0.206, 1.609, glass);
      B(x - 0.027, 0.162, 0.557, x + 0.024, 0.224, 1.624, metal);
      for (const u of [x - 0.423, x + 0.415]) B(u - 0.065, -0.092, 0.472, u + 0.061, 0.29, 1.68, grey);
      B(x - 0.516, -0.078, 0.036, x + 0.511, 0.296, 0.476, grey);
    }
    B(c - 1.021, -0.121, 1.667, c + 1.021, 0.34, 2.189, lintel);
    a = c + 1.012;
  }
  wall(a, w, -0.16, 2.187, brick);
  B(-0.011, -0.152, 0.103, w + 0.009, 0.266, 0.479, grey);
}
function roseGable(w) {
  const x = 5.91,
    r = 2.781,
    t = 11.893,
    rise = 3.711;
  // Continue through the first part of the gable. The measured roof
  // starts behind the archivolt, above the four narrow lancets.
  wall(0, x - r, 11.458, 12.243, buff);
  wall(x + r, w, 11.458, 12.243, buff);
  wall(x - r, x + r, 11.458, 11.733, buff);
  const crown = (u) => Math.sqrt(Math.max(0, 1 - Math.abs(u)));
  opening(x, r, 11.733, t, rise, 15.824, buff, 0.497, 26, glass, crown);
  {
    // The archivolt here turns much more sharply than the tower's
    // paired belfry openings. Match both faces of its ashlar voussoirs.
    const point = (j, a, d) => {
      const u = Math.cos((Math.PI * j) / 26);
      return v(x + u * (r + a), -d, t + (rise + a) * crown(u));
    };
    for (const [a, b, d, m] of [
      [0, 0.163, 0.227, lime],
      [0.16, 0.306, 0.318, buff],
      [0.303, 0.401, 0.397, lintel],
    ]) {
      for (let j = 0; j < 26; j++) {
        const p = point(j, a, d),
          q = point(j + 1, a, d),
          e = point(j, b, d),
          l = point(j + 1, b, d);
        quad(p, e, l, q, j % 3 ? m : grey);
        quad(p, q, point(j + 1, a, 0), point(j, a, 0), grey);
        quad(e, point(j, b, 0), point(j + 1, b, 0), l, m);
      }
    }
  }
  B(x - r - 0.244, -0.388, 11.427, x + r + 0.224, 0.191, 11.737, lintel);
  const centre = v(x, 0.283, 13.432),
    radius = 1.585;
  // The window is a circular tracery light set inside a pointed opening.
  const at = (i, r) => centre.add(v(Math.cos((i * Math.PI) / 14) * r, 0, Math.sin((i * Math.PI) / 14) * r));
  for (let i = 0; i < 28; i++) {
    const p = at(i, radius),
      q = at(i + 1, radius);
    if (p.z > 11.739 && q.z > 11.739) {
      rod(p, q, 0.061, dark, 6);
      if (i % 7 === 0) rod(at(i, 0.324), p, 0.047, lead, 6);
    }
    rod(at(i, 0.29), at(i + 1, 0.29), 0.041, lime, 5);
  }
  B(x - 0.029, 0.213, 11.735, x + 0.028, 0.278, 15.315, dark);
  B(x - 2.213, 0.218, 13.401, x + 2.237, 0.288, 13.463, dark);
  // The brick cheeks taper back to the nave ridge. Close the clipped
  // strips on either side of the arched window, without a wall behind it.
  const z = 12.228,
    top = 20.425;
  const l = v(-0.159, 0, z),
    p = v(x, 0, top),
    q = v(11.787, 0, z);
  const LL = v(l.x + ((p.x - l.x) * (15.824 - z)) / (top - z), 0, 15.824),
    RR = v(q.x + ((p.x - q.x) * (15.824 - z)) / (top - z), 0, 15.824);
  quad(l, v(x - r, 0, z), v(x - r, 0, 15.824), LL, buff);
  quad(v(x + r, 0, z), q, RR, v(x + r, 0, 15.824), buff);
  tri(LL, RR, p, brick);
  for (const end of [l, q]) {
    rod(end.sub(v(0, 0.253, 0)), p.sub(v(0, 0.253, 0)), 0.176, lime, 6);
    rod(end.sub(v(0, 0.077, 0)), p.sub(v(0, 0.077, 0)), 0.289, buff, 6);
  }
  for (const dx of [-0.679, 0, 0.679]) {
    const t = dx ? 17.524 : 17.964;
    wall(x + dx - 0.168, x + dx + 0.168, 16.705, t, backing, -0.053);
    tri(v(x + dx - 0.168, -0.052, t), v(x + dx + 0.168, -0.052, t), v(x + dx, -0.053, t + 0.269), lead);
    arc(x + dx, 0.173, t, 0.274, 0.082, 0.156, buff, 8);
  }
}
function nave(w) {
  basement(w);
  const lights = [];
  for (const c of [w * 0.277, w * 0.719])
    for (const d of [-0.577, 0.577]) lights.push([c + d, 0.434, 3.197, 4.422, 0.776, true]);
  lightRow(w, 2.183, 5.975, lights);
  B(-0.008, -0.239, 2.951, w + 0.032, 0.018, 3.166, lintel);
  B(-0.018, -0.331, 5.937, w + 0.015, 0.069, 6.156, grey);
  B(-0.022, -0.397, 6.132, w + 0.021, 0.049, 6.339, lime);
  lightRow(
    w,
    6.299,
    11.459,
    [-2.064, -0.688, 0.688, 2.064].map((a) => [5.91 + a, 0.427, 7.413, 10.223, 0.961, false]),
    buff,
  );
  B(0.023, -0.26, 7.204, w, 0.021, 7.395, lintel);
  buttress(5.902, 7.319, 0.462);
  for (const x of [0.633, w - 0.601]) buttress(x, 12.43, 0.572);
  roseGable(w);
}
function louvre(w) {
  lightRow(
    w,
    10.767,
    13.534,
    [-1.463, -0.488, 0.488, 1.463].map((d) => [w * 0.5 + d, 0.288, 11.053, 12.487, 0.584, false]),
    buff,
  );
  const x = w * 0.5;
  let a = 0;
  for (const u of [x - 0.947, x + 0.947]) {
    const r = 0.727,
      lo = 13.783,
      t = 17.718;
    wall(a, u - r, 13.518, 19.511, buff);
    wall(u - r, u + r, 13.518, lo, buff);
    opening(u, r, lo, t, 1.321, 19.511, buff, 0.45, 16, backing);
    for (let k = 0; k < 20; k++) {
      const z = lo + 0.095 + k * 0.201;
      quad(v(u - r, 0.114, z), v(u + r, 0.114, z), v(u + r, 0.331, z + 0.121), v(u - r, 0.331, z + 0.121), metal);
      B(u - r, 0.092, z - 0.033, u + r, 0.189, z + 0.018, lead);
    }
    for (const dx of [-0.324, 0.324]) arc(u + dx, 0.304, t - 0.291, 0.79, 0.058, 0.171, grey, 10);
    arc(u, r, t, 1.321, 0.124, 0.224, lightBrick);
    arc(u, r + 0.143, t, 1.47, 0.133, 0.31, buff);
    for (const d of [-r - 0.112, r + 0.107]) B(u + d - 0.07, -0.14, lo, u + d + 0.068, 0.104, t, buff);
    a = u + r;
  }
  wall(a, w, 13.518, 19.511, buff);
  wall(0, w, 19.504, 21.43, brick);
  for (const t of [13.484, 19.477, 21.144]) B(-0.057, -0.186, t, w + 0.053, 0.063, t + 0.157, lime);
  for (let i = 0; i < 11; i++) {
    const u = 0.473 + ((w - 0.931) * i) / 10;
    B(u - 0.162, -0.049, 19.936, u + 0.157, 0.018, 20.226, lintel);
    B(u - 0.135, -0.064, 20.038, u + 0.131, 0.011, 20.177, grey);
  }
}
function door(w) {
  const x = w * 0.5,
    r = 1.351,
    z = 1.07,
    t = 3.776;
  wall(0, x - r, -0.164, 6.491);
  wall(x + r, w, -0.164, 6.491);
  wall(x - r, x + r, -0.141, z, grey);
  opening(x, r, z, t, 1.671, 6.496, buff, 0.329, 18);
  // Recessed paired wooden leaves, the small fanlight and the bronze
  // ironwork beneath three stone orders. The projecting skirt is copper.
  for (const s of [-1, 1]) {
    B(x + 0.023 * s, 0.233, z, x + (r - 0.028) * s, 0.354, t - 0.019, new M(0x674331, 0.208));
    for (let i = 1; i < 7; i++) {
      const u = x + s * i * 0.191;
      B(u - 0.009, 0.211, z, u + 0.009, 0.259, t - 0.082, dark);
    }
    for (const h of [1.271, 3.381]) B(x + 0.051 * s, 0.189, h, x + s * 1.248, 0.227, h + 0.054, lead);
    pole(x + 0.197 * s, 0.146, 2.083, 2.522, 0.028, dark, 7);
    for (const k of [0, 1, 2]) {
      const a = x + s * (r + k * 0.129 + 0.066);
      B(a - 0.069, -0.81 + k * 0.146, z, a + 0.068, 0.329, t, buff);
      B(a - 0.099, -0.84 + k * 0.146, t - 0.149, a + 0.098, 0.149, t + 0.05, lime);
      rod(v(a, -0.778 + k * 0.147, z), v(a, -0.778 + k * 0.147, t - 0.132), 0.077, k === 1 ? grey : lime, 8);
    }
    const p = v(x + s * 1.967, -0.745, 4.604),
      q = v(x, -0.744, 7.234),
      a = v(x, -0.741, 5.534);
    tri(v(x + s * 1.975, -0.741, 5.533), a, q, buff);
    tri(q, a, v(x + s * 1.975, -0.739, 5.534), buff);
    rod(p, q, 0.137, lime, 6);
    quad(p, q, q.add(v(0, 0.797, 0)), p.add(v(0, 0.795, 0)), patina);
    B(x + s * 1.853, -0.839, 0.048, x + s * 2.285, 0.067, 4.736, buff);
    B(x + s * 1.807, -0.901, 4.709, x + s * 2.348, 0.118, 4.864, lime);
    rod(v(x + s * 2.086, -0.338, 4.848), v(x + s * 2.093, -0.337, 5.514), 0.353, patina, 4, 0.032);
    const tag = s > 0 ? 0x8d3829 : 0xb6844f;
    for (let j = 0; j < 3; j++)
      B(
        x + s * 1.847,
        -0.88,
        1.801 + j * 0.786,
        x + s * 2.289,
        -0.858,
        2.571 + j * 0.786,
        new M(j === 1 ? 0xe2ddca : tag, 0.241),
      );
    for (let i = 1; i < 6; i++) {
      const z = 1.079 - 0.15 * i;
      rod(v(x + s * 1.519, -1.24 - i * 0.332, z), v(x + s * 1.519, -1.24 - i * 0.332, z + 0.936), 0.023, lead, 6);
    }
    rod(v(x + s * 1.518, -1.248, 2.013), v(x + s * 1.518, -3.212, 1.116), 0.036, lead, 6);
  }
  for (let k = 0; k < 3; k++)
    arc(x, r + k * 0.136, t, 1.671 + k * 0.136, 0.125, 0.802 - k * 0.146, k % 2 ? grey : lime, 18);
  for (let j = -3; j <= 3; j++) {
    const u = j * 0.281;
    rod(v(x, 0.172, t), v(x + u, 0.175, t + 1.646 * curve(u / r)), 0.026, lead, 5);
  }
  B(x - r, 0.136, t - 0.063, x + r, 0.251, t + 0.076, lead);
  cross(v(x, -0.757, 7.192), 0.441, copper);
}
function tower(w, k) {
  const mid = w * 0.5;
  if (k === 1) door(w);
  else lightRow(w, -0.146, 6.494, [[mid, 0.538, 2.261, 4.035, 1.077, true]]);
  B(-0.041, -0.173, 0.042, w + 0.026, 0.019, 0.741, grey);
  B(-0.101, -0.268, 0.701, w + 0.073, 0.059, 0.946, lintel);
  B(-0.061, -0.234, 6.127, w + 0.061, 0.084, 6.302, lintel);
  lightRow(
    w,
    6.491,
    10.781,
    k === 1
      ? [-0.531, 0.531].map((d) => [mid + d, 0.339, 7.977, 9.603, 0.661, false])
      : [[mid, 0.436, 7.641, 9.317, 0.921, true]],
    buff,
  );
  B(-0.041, -0.181, 10.637, w + 0.043, 0.061, 10.846, lime);
  louvre(w);
  for (const x of [0.281, w - 0.281]) {
    if (k !== 1) buttress(x, 17.836, 0.352);
    else {
      B(x - 0.306, -0.476, 0.161, x + 0.289, 0.047, 11.215, buff);
      B(x - 0.349, -0.514, 10.974, x + 0.327, 0.051, 11.253, lime);
      B(x - 0.22, -0.287, 11.161, x + 0.208, 0.051, 17.819, buff);
    }
  }
}
function eastNave(w) {
  const d = w / 3;
  for (let j = 0; j < 3; j++)
    place(v(j * d, 0), v(1, 0), () => {
      lightRow(
        d,
        -0.142,
        12.494,
        [-0.684, 0.684].map((u) => [d * 0.5 + u, 0.481, 3.213, 8.426, 1.461, false]),
        buff,
      );
      buttress(0.053, 10.393, 0.341);
    });
  B(0, -0.102, 0.397, w, 0.018, 0.817, grey);
  B(0, -0.161, 2.114, w, 0.043, 2.307, lintel);
  B(0, -0.112, 12.211, w, 0.015, 12.472, dark);
}
function along(a, b, fn) {
  const d = v(...b).sub(v(...a));
  place(v(...a), d.unit(), () => fn(d.len()));
}
export function southChurch() {
  along([1240.95, 242.9], [1252.16, 239.6], nave);
  const corners = [
    [1252.16, 239.6],
    [1257.46, 238.05],
    [1259.08, 243.55],
    [1253.96, 245.2],
  ];
  for (let j = 0; j < 4; j++) along(corners[j], corners[(j + 1) % 4], (w) => tower(w, j));
  along([1257.86, 244.01], [1261.26, 255.61], eastNave);
  landing('basil');
  // Fence and planting end at the turn to the side door.
  along([1240.112, 239.437], [1256.497, 234.879], (w) => {
    B(0, -0.141, 0.021, w, 0.151, 0.311, grey);
    for (let j = 0; j <= 7; j++) B((w * j) / 7 - 0.042, -0.033, 0.282, (w * j) / 7 + 0.042, 0.038, 1.423, lead);
    for (let j = 0; j <= 91; j++) B((w * j) / 91 - 0.014, -0.017, 0.307, (w * j) / 91 + 0.014, 0.021, 1.367, metal);
    for (const z of [0.449, 1.302]) B(0, -0.033, z, w, 0.033, z + 0.039, blackRail);
  });
  along([1256.533, 234.859], [1259.932, 237.046], (w) => {
    B(0, -0.102, 0.071, w, 0.112, 0.274, grey);
    for (let j = 0; j < 18; j++) B((j * w) / 18 - 0.014, -0.026, 0.211, (j * w) / 18 + 0.014, 0.03, 1.411, lead);
    for (const z of [0.436, 1.303]) B(0, -0.031, z, w, 0.032, z + 0.032, lead);
  });
  along([1258.131, 240.831], [1266.087, 238.493], (w) => {
    B(0, -2.421, 0.038, w, 2.424, 0.181, grey);
    for (let j = 0; j < 5; j++) B(1.623 * j, -2.399, 0.174, j * 1.623 + 0.023, 2.424, 0.186, ash);
  });
}
const blackRail = new M(0x333028, 0.372);
