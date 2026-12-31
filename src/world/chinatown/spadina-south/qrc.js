import {leaseFront,queenInterior} from './qrc-lease.js';
// QRC West II, corner seen looking southwest (construction photos on
// SkyriseCities, QRC West Phase 2 page 15). Steel lantern with a cut-in
// entrance, three retained window pairs to its west, and the older stepped
// cornice. The two directions share a single enclosed atrium (H137508).
// Dimensions of the door cut, interiors and finish samples are estimates.
import {
  B,
  v,
  section,
  panel,
  roofPanel,
  quad,
  pole,
  rod,
  letters,
  glass,
  windowGlass,
  cream,
  tin,
  zinc,
  cast,
  slate,
  iron,
  oak,
  daylight,
} from './kit.js';
import {
  paint,
  chalk,
  black,
  gunmetal,
  brass,
  limestone,
  redOak,
  mould,
  chamber,
  surround,
  sill,
  springDoor,
  flutes,
  curved,
} from './joinery.js';
const brick = paint(0x733a33, 0.0215),
  under = paint(0x65312a, 0.0215),
  bronze = paint(0x463330, 0.423),
  metal = paint(0x343d48, 0.419),
  washed = paint(0x808792, 0.318),
  old = paint(0x905546, 0.0215),
  room = paint(0x514749, 0.3792),
  frost = paint(0x6a7c89, 0.449);
function curb(a, b) {
  B(a, -1.829, 0.034, b, 0.021, 0.137, cast);
  for (let u = a + 1.127; u < b - 0.021; u += 1.151) roofPanel(u, u + 0.024, -1.805, -0.093, 0.141, slate);
}
function trim(a, b, z, t, level, west) {
  const m = west ? old : brick,
    frame = west ? bronze : metal;
  chamber(a, b, z, t, 0, 2.123, oak, room, m, cream);
  panel(a, b, 0.169, z, t, windowGlass);
  surround(a + 0.037, b - 0.037, z + 0.027, t - 0.027, 0.077, 0.207, frame, 0.052);
  mould(a, b, 0.097, 0.184, z + 0.437, z + 0.497, frame);
  sill(a, b, z, west ? limestone : m);
  if (level === 'box') {
    B(a + 0.144, 0.693, z + 0.011, b - 0.146, 1.424, z + 0.241, oak);
    B(a + 0.233, 1.179, z + 0.367, b - 0.278, 1.273, z + 0.876, slate);
    const x = (a + b) / 2;
    pole(x, 1.231, z + 0.24, z + 0.668, 0.027, tin, 6);
    B(x - 0.411, 0.767, z + 0.242, x + 0.273, 0.952, z + 0.273, tin);
  } else if (level === 'sheer') {
    flutes(a, b, z, t, 0.667, 10, cream, cast);
  } else {
    const d = level === 'high' ? 0.484 : 1.114;
    B(a + 0.086, 0.424, t - d, b - 0.081, 0.442, t, washed);
    mould(a + 0.078, b - 0.075, 0.405, 0.457, t - d - 0.029, t - d + 0.023, slate);
  }
  if (west) curved(a - 0.072, b + 0.072, t - 0.008, 0.128, -0.123, 0.053, 0.136, limestone, old, 11);
  else
    for (let j = 0; j < 3; j++)
      mould(a - 0.04, b + 0.04, -0.093 - 0.03 * j, 0.067, t + 0.073 * j, t + 0.073 * j + 0.064, under);
}
const silver = tin,
  alabaster = cream;
function north(w, h) {
  curb(0, w);
  queenInterior(w);
  const ends = [0,4.46,9.61,14.87,w];
  for(let j=0;j<4;j++){
    const a = ends[j],
      b = ends[j + 1],
      x = (a + b) / 2,
      isOld = j === 3,
      m = isOld ? old : brick;
    const l = a + (isOld ? 0.365 : 0.469),
      r = b - (isOld ? 0.361 : 0.468);
    for (const [p, q] of [
      [a, l],
      [r, b],
    ]) {
      B(p, -0.154, 0.125, q, 0.058, h - 0.077, m);
      B(p, -0.207, 0.086, q, 0.072, 0.448, isOld ? limestone : under);
      if (!isOld) for (const z of [4.613, 7.153, 9.786]) B(p, -0.173, z, q, 0.033, z + 0.115, under);
    }
    leaseFront(l,r,j);
    B(l, -0.023, 3.692, r, 0.169, 4.559, isOld ? chalk : washed);
    B(l, -0.072, 4.457, r, 0.069, 4.643, isOld ? limestone : brick);
    if (isOld) {
      // White fascia and notice beneath the three shallow heads. The
      // taller pair of arches beyond the west pier belong next door.
      B(l,-.098,3.741,r,.036,3.827,limestone);
      B(l,-.108,4.382,r,.036,4.463,chalk);
      const c=(l+r)/2;
      B(c-2.039,-.166,3.799,c+2.039,-.068,4.427,chalk);
      for(const u of [c-1.974,c+1.976])for(const z of [3.844,4.382])
        rod(v(u,-.176,z),v(u,-.092,z),.016,tin,6);
      letters('RETAIL FOR SUBLEASE',c,-.172,4.119,3.641,.291,black,1,.004);
    }
    for (const [n, z] of [4.587, 7.096].entries()) {
      const k = isOld ? 3 : 2;
      for (let i = 0; i < k; i++) {
        const span = (r - l) / k,
          p = l + i * span,
          q = p + span;
        const pad = isOld ? 0.191 : 0.152,
          s = p + pad,
          t = q - pad;
        const head = z + (isOld ? 1.901 : 2.094),
          bottom = z + 0.321;
        panel(p, s, 0, z, z + 2.513, m);
        panel(t, q, 0, z, z + 2.513, m);
        panel(s, t, 0, z, bottom, m);
        panel(s, t, 0, head, z + 2.513, m);
        trim(
          s,
          t,
          bottom,
          head,
          [
            ['box', 'high'],
            ['high', 'low'],
            ['low', 'box'],
            ['sheer', 'high'],
          ][j][(i + n) % 2],
          isOld,
        );
      }
    }
    panel(l, r, 0, 9.605, h, m);
    if (isOld) {
      for (let p = a + 0.213; p < b - 0.154; p += 0.258)
        B(p - 0.061, -0.263, h - 0.663, p + 0.063, 0.017, h - 0.309, limestone);
      for (const [z, d] of [
        [h - 0.433, 0.272],
        [h - 0.236, 0.348],
        [h - 0.112, 0.289],
      ])
        B(a, -d, z, b, 0.047, z + 0.138, limestone);
    } else {
      mould(a, b, -0.198, 0.136, 9.657, 9.741, under);
      mould(a, b, -0.194, 0.046, h - 0.114, h + 0.028, brick);
    }
  }
}
const splay = 2.072;
function lantern(w, h, east) {
  const l = east ? 0 : splay,
    r = east ? w - splay : w;
  // Corner grid has no masonry through the clear upper storeys.
  for (const x of [0, 0.5 * w, w]) B(x - 0.041, -0.054, 3.564, x + 0.041, 0.142, h, metal);
  for (const z of [3.69, 5.764, 7.841, 9.936, 12.029, 14.232]) B(0, -0.041, z - 0.043, w, 0.123, z + 0.044, tin);
  panel(0, w, 0.057, 3.664, h, glass);
  const p = east ? 0.326 : w - 0.326;
  B(p - 0.243, -0.112, 0.116, p + 0.243, 0.207, 10.228, brick);
  panel(l, r, 0.066, 0.154, 3.68, glass);
  for (const x of [l, r, (l + r) * 0.5]) B(x - 0.041, -0.034, 0.157, x + 0.041, 0.161, 3.675, metal);
  B(l, -0.115, 0.098, r, 0.241, 0.211, metal);
  B(l, -0.075, 2.753, r, 0.169, 2.821, metal);
  for (const z of [4.196, 8.29, 12.462]) {
    B(0.227, 0.179, z, w - 0.123, 0.347, z + 0.179, silver);
    rod(v(0.284, 0.279, z + 0.156), v(w - 0.207, 0.286, Math.min(z + 3.943, h - 0.24)), 0.052, zinc, 6);
  }
  if (east) return;
  // Full-depth interior back wall, piers and steel tie beams.
  B(0.008, 4.038, 0.104, w, 4.254, h, frost);
  B(w - 0.255, 0.082, 0.088, w, 4.091, h, slate);
  for (const x of [0.346, w - 0.436])
    for (const y of [0.385, 3.721])
      B(x - 0.103, y - 0.104, x < 1 && y < 1 ? 3.553 : 0.151, x + 0.101, y + 0.106, h, tin);
  for (const z of [4.141, 8.234, 12.409, h - 0.232]) {
    B(0.243, 0.291, z, 0.437, 3.831, z + 0.191, silver);
    B(w - 0.545, 0.291, z, w - 0.323, 3.831, z + 0.193, metal);
    B(0.286, 3.598, z, w - 0.431, 3.837, z + 0.193, silver);
    rod(v(w - 0.514, 3.513, z), v(0.359, 0.353, z + 0.017), 0.059, metal, 6);
    rod(v(0.354, 3.511, z), v(w - 0.462, 0.326, z + 0.017), 0.057, metal, 6);
  }
  B(-0.017, -0.014, 3.552, w - 0.041, 4.145, 3.663, metal);
  B(0.328, 3.614, 0.166, w - 0.442, 4.023, 2.972, wood);
  for (const x of [0.603, 1.451, 2.245, 3.143]) B(x, 3.522, 0.203, x + 0.026, 3.633, 2.964, metal);
  B(2.579, 2.722, 0.151, 3.791, 3.484, 1.139, limestone);
  B(2.511, 2.647, 1.134, 3.828, 3.544, 1.213, oak);
  B(2.946, 2.981, 1.227, 3.367, 3.042, 1.568, iron);
  section(v(0, splay), v(splay, 0), (length) => {
    const centre = length / 2,
      a = centre - 1.054,
      b = centre + 1.054;
    springDoor(a, b, 0.077, 0.157, 2.668, silver, '', true);
    for (const [l, r] of [
      [0, a],
      [b, length],
    ]) {
      panel(l, r, 0.059, 0.177, 2.639, glass);
      surround(l + 0.027, r - 0.027, 0.211, 2.613, -0.014, 0.157, metal, 0.034);
    }
    B(-0.017, -0.093, 2.616, length + 0.016, 0.138, 2.991, black);
    letters('375 QUEEN W', centre, -0.119, 2.789, 1.851, 0.158, cream, 0, 0.014);
    panel(0, length, 0.042, 2.967, 3.583, glass);
    B(-0.123, -1.485, 3.413, length + 0.118, 0.027, 3.621, slate);
    for (const u of [0.264, length - 0.269]) {
      rod(v(u, -1.363, 3.563), v(u, 0.116, 4.168), 0.029, metal, 6);
    }
    B(-0.129, -1.553, 3.449, length + 0.122, -1.439, 3.679, silver);
    for (const x of [0.414, centre, length - 0.427]) pole(x, -0.674, 3.387, 3.428, 0.091, daylight, 7);
    B(-0.146, -1.963, 0.019, length + 0.139, 0.247, 0.136, cast);
  });
}
const wood = redOak;
function office(a, b, s, t, count) {
  chamber(a, b, s, t, 0, 1.418, slate, frost, metal, cast);
  panel(a, b, 0.114, s, t, windowGlass);
  for (let j = 0; j <= count; j++) {
    const x = a + ((b - a) * j) / count;
    mould(x - 0.026, x + 0.026, 0.03, 0.161, s, t, metal);
  }
  for (const z of [s + 0.022, t - 0.864, t - 0.133]) B(a, 0.056, z, b, 0.164, z + 0.078, metal);
  for (let i = 0; i < count; i += 4) {
    const x = a + ((b - a) * (i + 0.61)) / count;
    B(x - 0.326, 0.675, s + 0.947, x + 0.347, 0.797, s + 1.323, cream);
  }
}
export function qrc(id, k, w, h) {
  if (id === 137502) {
    if (k === 3) north(w, h);
    else panel(0,w,0,k===1?4.51:0,h,brick);
    return true;
  }
  if (id === 137508) {
    if (k === 4 || k === 3) lantern(w, h, k === 3);
    else panel(0, w, 0, 0, h, slate);
    return true;
  }
  if (id === 137503 && (k === 3 || k === 5)) {
    panel(0,w,0,k===5?4.51:0,10.27,brick);
    office(0, w, 10.266, h, Math.ceil(w / 1.567));
    return true;
  }
  return false;
}
