import {shrubLine} from './border-leaves.js';
// H140871. The City massing retains six frontage setbacks. The address
// points for 55, 59, 63 and 83 sit on or near rear additions; resolve
// party lines using the joined roof seams, then the house photographs.
// Photos: MLS C8154014 (#53–57), C4944924 (#69–71), C5784757 (#77–83).
// Lot subdivisions, return lengths and interiors are estimates.
import {
  B,
  v,
  section,
  quad,
  panel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  windowGlass,
  cream,
  iron,
  zinc,
  tin,
  cast,
  daylight,
  slate,
  oak,
  roofPanel,
} from './kit.js';
import {
  paint,
  black,
  brass,
  chalk,
  redOak,
  limestone,
  mould,
  chamber,
  surround,
  sill,
  rail,
  curved,
  flutes,
  scupper,
  utility,
} from './joinery.js';
import { inset } from './darcy-court.js';
const scarlet = paint(0x97423b, 0.0215),
  russet = paint(0x9c4a36, 0.0215),
  clay = paint(0xb66239, 0.0215),
  buff = paint(0xb89067, 0.0215),
  whitewash = paint(0xbcb9b3, 0.0215),
  coal = paint(0x484143, 0.384),
  painted = paint(0x1c664c),
  metal = paint(0x393b44, 0.47),
  brown = paint(0x623524, 0.0218),
  wine = paint(0x873f39),
  grey = paint(0x6a6863, 0.0214),
  porcelain = paint(0xeeeade, 0.312),
  blue = paint(0x424e5d, 0.457),
  turf = paint(0x828852, 0.0217),
  mulch = paint(0x675340, 0.0217),
  bark = paint(0x715239, 0.0218),
  leaf = paint(0x536936, -0.7),
  flag = paint(0xbfb4a4, 0.0214);
function upper(a, b, h, z, brick, frame, finish, arch, trim = limestone, div = 1) {
  const l = a + (b - a) * 0.137,
    r = b - (b - a) * 0.137;
  inset(a, b, 3.09, h, z, z + 1.502, brick, frame, finish, div, trim);
  if (arch) curved(l - 0.108, r + 0.108, z + 1.502, arch, -0.081, 0.024, 0.137, trim, brick, 11);
}
function cornice(a, b, h, trim, coat, blocks) {
  for (const [z, t, d, m] of [
    [-0.216, -0.141, 0.165, coat],
    [-0.139, -0.073, 0.235, trim],
    [-0.073, 0.03, 0.347, trim],
    [0.03, 0.071, 0.372, zinc],
  ])
    mould(a, b, -d, 0.043, h + z, h + t, m);
  for (const x of blocks) {
    for (const p of [x - 0.091, x + 0.091]) {
      B(p - 0.039, -0.17, h - 0.548, p + 0.039, 0.019, h - 0.164, trim);
      B(p - 0.047, -0.276, h - 0.303, p + 0.047, -0.12, h - 0.194, trim);
      rod(v(p, -0.113, h - 0.504), v(p, -0.291, h - 0.173), 0.047, trim, 5);
    }
  }
}
function door(x, s, m, frame, num, style) {
  const a = x - 0.539,
    b = x + 0.539,
    t = s + 2.383;
  panel(a, b, 0, 0.04, s, cast);
  panel(a, b, 0, t, 3.09, m);
  chamber(a, b, s, t, 0, 2.294, redOak, buff, cream, porcelain);
  surround(a + 0.026, b - 0.026, s + 0.044, t - 0.019, 0.048, 0.188, frame, 0.051);
  panel(a, b, 0.203, s, t, glass);
  mould(a, b, 0.065, 0.236, s + 1.96, s + 2.049, frame);
  if (style === 'plate') {
    B(a + 0.071, 0.104, s + 0.059, b - 0.07, 0.24, s + 0.131, frame);
    for (const p of [a + 0.106, b - 0.106]) B(p - 0.027, 0.129, s + 0.111, p + 0.027, 0.219, s + 1.981, frame);
    for (const z of [s + 0.528, s + 0.786, s + 1.068]) B(a + 0.062, 1.053, z, b - 0.061, 1.711, z + 0.047, oak);
    panel(a + 0.08, b - 0.069, 1.033, s + 0.282, s + 1.156, brown);
  } else {
    mould(a + 0.062, b - 0.061, 0.142, 0.224, s + 0.071, s + 0.843, frame);
    for (const p of [a + 0.104, x + 0.027]) surround(p, p + 0.337, s + 0.213, s + 0.718, 0.108, 0.175, frame, 0.027);
    if (style === 'oak' || style === 'painted') {
      mould(a + 0.068, b - 0.065, 0.12, 0.192, s + 0.762, s + 1.954, frame);
      const w = style === 'painted' ? 0.377 : 0.239;
      panel(x - w, x + w, 0.092, s + 1.056, s + 1.717, style === 'painted' ? chalk : coal);
      surround(x - w, x + w, s + 1.056, s + 1.717, 0.055, 0.141, frame, 0.022);
      if (style === 'oak')
        for (const k of [-1, 0, 1])
          mould(x + k * 0.12 - 0.012, x + k * 0.12 + 0.012, 0.031, 0.119, s + 1.043, s + 1.709, frame);
    } else {
      flutes(a + 0.042, b - 0.043, s + 0.82, s + 1.982, 0.54, 8, cream, cast);
      for (const u of [x - 0.153, x + 0.153]) mould(u - 0.017, u + 0.017, 0.073, 0.207, s + 0.837, s + 2.009, frame);
    }
  }
  if(num===65||num===67||num===69){
    const paint=num===65?redOak:num===67?metal:brown;
    for(const q of [x-.224,x+.169])panel(q-.121,q+.134,.101,s+.247,s+.677,paint);
    B(x-.152,.067,s+.704,x+.148,.153,s+.796,brass);
    panel(x-.118,x+.117,.065,s+.749,s+.774,coal);
    if(num===67){
      for(const z of [s+1.183,s+1.647])mould(a+.08,b-.08,.043,.137,z,z+.028,metal);
    }
  }
  const left = num === 71 || num === 55 || num === 81;
  const p = left ? a + 0.126 : b - 0.126;
  pole(p, 0.007, s + 0.798, s + 1.095, 0.019, brass, 6);
  for (const h of [s + 0.829, s + 1.057]) rod(v(p, 0.001, h), v(p, 0.186, h), 0.012, brass, 5);
  B(x - 0.193, 0.081, t - 0.313, x + 0.193, 0.189, t - 0.056, coal);
  letters(String(num), x, 0.069, t - 0.185, 0.293, 0.151, porcelain, 0, 0.012);
  B(a - 0.072, -0.138, s - 0.077, b + 0.072, 0.047, s + 0.011, cast);
  pole(x, 1.024, t - 0.41, t, 0.017, black, 5);
  pole(x, 1.024, t - 0.482, t - 0.37, 0.133, daylight, 8);
  if (s > 0.288 && num !== 55) B(a - 0.114, -0.49, 0.132, b + 0.113, -0.1, 0.239, cast);
}
function approach(a, b, axis, d, material, bed) {
  const w = axis - a < 1 ? 0.674 : 0.692,
    l = axis - w,
    r = axis + w;
  B(a, -d, 0.009, b, 0.041, 0.132, material);
  for (const [p, q] of [
    [a, l],
    [r, b],
  ])
    if (q - p > 0.614) {
      roofPanel(p + 0.095, q - 0.094, -d + 0.077, -0.351, 0.137, bed ? mulch : turf);
      if (bed) {
        const x = (p + q) * 0.5;
        for (const [u, k, h] of [
          [-0.417, -2.081, 0.491],
          [-0.106, -2.134, 0.664],
          [0.17, -2.191, 0.528],
          [0.383, -2.058, 0.372],
        ]) {
          rod(v(x + u, k, 0.129), v(x + u * 1.201, k - 0.128, h), 0.145, leaf, 6, 0.184);
          rod(v(x + u, k, 0.145), v(x + u * 1.109, k + 0.179, h * 0.841), 0.186, turf, 6, 0.079);
        }
      }
    }
  const count = Math.ceil(d / 1.472);
  B(l, -d, 0.113, r, 0.01, 0.142, grey);
  for (let j = 0; j < count; j++)
    roofPanel(l + 0.011, r - 0.012, -d + (j * d) / count + 0.014, -d + ((j + 1) * d) / count - 0.014, 0.148, flag);
}
function eastPorches(k, w, h, d) {
  const homes =
    k === 6
      ? [[0, w, 3.406, 53, scarlet, painted, coal, 'oak']]
      : [
          [0, 5.527, 1.198, 55, whitewash, porcelain, porcelain, 'painted'],
          [5.527, w, 10.936, 57, russet, cream, wine, 'blind'],
        ];
  for (const [a, b, x, no, m, trim, doorPaint, style] of homes) {
    const lead = no === 55;
    const winA = lead ? x + 0.849 : a + 0.217,
      winB = lead ? b - 0.286 : x - 0.824;
    const p = (winA + winB) / 2;
    approach(a, b, x, d, lead ? grey : flag, no === 57);
    const body = no === 53 ? coal : m;
    for (const [l, r] of [
      [a, Math.min(winA, x - 0.539)],
      [Math.min(winB, x + 0.539), Math.max(winA, x - 0.539)],
      [Math.max(winB, x + 0.539), b],
    ])
      panel(l, r, 0, 0.026, 3.09, body);
    inset(
      winA,
      winB,
      0.036,
      3.09,
      0.802,
      2.437,
      body,
      trim,
      lead ? 'blind' : no === 53 ? 'desk' : 'fern',
      lead ? 2 : 3,
      trim,
    );
    door(x, lead ? 0.318 : 0.244, body, doorPaint, no, style);
    const mid = lead ? x + 0.921 : x - 0.814,
      ia = lead ? a : mid,
      ib = lead ? mid : b,
      ua = lead ? mid : a,
      ub = lead ? b : mid;
    upper(ia, ib, 6.243, 3.526, m, trim, lead ? 'shade' : 'curtain', 0.272, porcelain, 1);
    const slots = ub - ua > 2.513 ? 2 : 1;
    for (let n = 0; n < slots; n++) {
      const l = ua + (n * (ub - ua)) / slots,
        r = l + (ub - ua) / slots;
      const padding = (r - l) * 0.184;
      panel(l, l + padding, 0, 3.09, 6.243, m);
      panel(r - padding, r, 0, 3.09, 6.243, m);
      upper(
        l + padding,
        r - padding,
        6.243,
        3.562,
        m,
        no === 53 ? coal : trim,
        n ? 'desk' : 'blind',
        0.121,
        no === 57 ? m : porcelain,
      );
    }
    cornice(a, b, 6.243, trim, m, [a + 0.225, mid, b - 0.217]);
    // The high flat roof is behind the photographed cornice.
    quad(v(a, -0.028, 6.26), v(b, -0.028, 6.26), v(b, 2.999, h + 0.031), v(a, 2.999, h + 0.031), slate);
    for (const u of [a, b]) {
      const p = v(u, -0.029, 6.243),
        q = v(u, 2.999, 6.243),
        r = v(u, 2.999, h + 0.032);
      if (u === a) quad(p, r, q, p, m);
      else quad(p, q, r, p, m);
    }
    const projection = lead ? 1.982 : no === 53 ? 0.866 : 1.664;
    B(a + 0.026, -projection, 0.081, b - 0.026, 0.039, lead ? 0.304 : 0.218, lead ? grey : cast);
    B(a + 0.025, -projection - 0.09, 2.783, b - 0.026, 0.07, 3.1, trim);
    for (const z of [2.811, 3.036, 3.098]) mould(a, b, -projection - 0.163, 0.062, z, z + 0.063, lead ? cream : trim);
    for (const u of lead ? [a + 0.176, 2.324, b - 0.16] : no === 53 ? [a + 0.103] : [a + 0.178, x - 1.004, b - 0.171]) {
      B(u - 0.14, -projection, 0.163, u + 0.14, -projection + 0.32, 1.17, lead ? scarlet : body);
      B(u - 0.165, -projection - 0.034, 1.162, u + 0.165, -projection + 0.371, 1.259, cast);
      pole(u, -projection + 0.16, 1.252, 2.745, 0.098, trim, 10);
      for (const z of [1.264, 1.301, 2.677, 2.731])
        pole(u, -projection + 0.16, z, z + 0.048, 0.132, z === 2.677 ? painted : trim, 9);
    }
    if (lead) {
      B(x - 0.84, -projection - 0.384, 0.124, x + 0.848, -projection + 0.006, 0.217, grey);
      rail(2.471, b - 0.31, -projection + 0.13, 0.31, 0.865, porcelain, 0.118);
      for (let k = 0; k < 13; k++)
        roofPanel(a + 0.044, b - 0.042, -projection + 0.143 * k + 0.011, -projection + 0.143 * k + 0.026, 0.306, slate);
      for (const q of [a + 0.094, b - 0.102]) {
        for (let i = 0; i < 26; i++) B(q - 0.026, -d + 0.187 * i, 0.139, q + 0.023, -d + 0.187 * i + 0.178, 1.009, oak);
        B(q - 0.048, -d - 0.017, 1.006, q + 0.046, -d + 4.858, 1.066, bark);
      }
      for (const [l, r] of [
        [a + 0.1, x - 0.838],
        [x + 0.832, b - 0.089],
      ]) {
        const n = Math.ceil((r - l) / 0.155);
        for (let j = 0; j < n; j++)
          B(l + ((r - l) * j) / n, -d, 0.163, l + ((r - l) * (j + 1)) / n - 0.009, -d + 0.051, 0.938, oak);
        B(l, -d - 0.014, 0.936, r, -d + 0.067, 0.991, bark);
      }
      utility(b - 0.847, -projection - 0.016, 0.674, 0.861);
    }
  }
}
function fanWindow(l, r, b, z, t, m, frame, finish, arch, trim) {
  const w = r - l,
    x = (l + r) / 2;
  const a = l + 0.161 * w,
    d = r - 0.161 * w;
  panel(l, a, 0, b, t, m);
  panel(d, r, 0, b, t, m);
  const p = z + 1.493;
  panel(a, d, 0, b, z, m);
  chamber(a, d, z, p + arch, 0, 1.434, oak, buff, limestone, cream);
  surround(a + 0.025, d - 0.027, z + 0.035, p - 0.032, 0.051, 0.156, frame, 0.051);
  sill(a, d, z, trim);
  panel(a, d, 0.164, z, p + arch, windowGlass);
  mould(a, d, 0.059, 0.166, z + 0.624, z + 0.664, frame);
  const half=(d-a)*.5;
  if(finish==='slats'||finish==='light'){
    B(a+.023,.896,z,d-.024,1.437,z+.148,oak);
    const u=finish==='light'?x-half*.54:x+half*.43;
    B(u-.063,.964,z+.149,u+.062,1.325,z+.384,finish==='light'?coal:wine);
    panel(a+.077,d-.073,1.425,z+.588,p-.18,finish==='light'?painted:buff);
  }else{
    B(x+.19*half,.784,z,x+.37*half,1.428,p,finish);
    mould(a+.062,x+.19*half,.829,1.431,z+.323,z+.357,oak);
    mould(a+.089,x+.081*half,.933,1.234,z+.358,z+.529,wine);
  }
  if (finish === 'light') {
    pole(x, 0.587, p - 0.302, p + 0.127, 0.013, bronzeLamp, 5);
    pole(x, 0.587, p - 0.526, p - 0.283, 0.161, daylight, 7);
  } else if (finish === 'slats') {
    for (let k = 1; k < 13; k++) panel(a, d, 0.367, p - k * 0.091, p - k * 0.091 + 0.079, porcelain);
  } else {
    flutes(a, a + w * 0.172, z, p, 0.418, 5, finish, cast);
    flutes(d - w * 0.155, d, z, p, 0.413, 4, finish, cast);
  }
  const at = (i, y, dz) => v(a + ((d - a) * i) / 14, y, p + arch * Math.sqrt(Math.max(0, 1 - (i / 7 - 1) ** 2)) + dz);
  for (let i = 0; i < 14; i++) {
    const A = at(i, -0.062, 0),
      D = at(i + 1, -0.062, 0),
      F = at(i, -0.062, 0.143),
      G = at(i + 1, -0.062, 0.143);
    quad(A, D, G, F, trim);
    quad(A, at(i, 0.169, 0), at(i + 1, 0.169, 0), D, frame);
    const s = at(i, 0, 0.131),
      q = at(i + 1, 0, 0.131);
    quad(s, q, v(q.x, 0, t), v(s.x, 0, t), m);
    rod(A, F, 0.0058, grey, 4);
  }
}
const bronzeLamp = paint(0x554438, 0.426);
function facets(x, r, d, s, t, m, q, finish, high) {
  // Each canted cheek contains an independent room. No solid wall
  // or rectangular glazing is left behind the bay.
  const f = r * 0.587,
    u = [v(x - r, 0), v(x - f, -d), v(x + f, -d), v(x + r, 0)];
  for (let i = 0; i < 3; i++)
    section(u[i], u[i + 1], (w) => {
      const frame = q === metal ? black : q;
      if (high) {
        fanWindow(0, w, s, 3.59, t, m, frame, i === 1 ? finish : cream, i === 1 ? 0.186 : 0.121, clay);
      } else {
        const firstFit = i === 1 ? finish : i === 0 ? 'curtain' : 'shade';
        inset(0, w, s, 2.934, 0.84, 2.364, m, frame, firstFit, 1, limestone);
        curved(0.058, w - 0.058, 2.352, 0.168, -0.081, 0.009, 0.159, limestone, m, 10);
        panel(0, w, -0.008, 0.152, 0.437, buff);
        if (i === 1) {
          panel(w * 0.286, w * 0.714, -0.019, 0.205, 0.405, metal);
          for (const k of [0, 0.1, 0.2, 0.3, 0.4]) panel(w * (0.291 + k), w * (0.304 + k), -0.024, 0.213, 0.401, tin);
        }
        mould(0, w, -0.082, 0.061, 2.807, 2.951, q);
        mould(-0.029, w + 0.03, -0.116, 0.052, 2.935, 3.091, q);
      }
    });
  quad(v(x - r, 0.018, t), v(x - f, -d, t), v(x + f, -d, t), v(x + r, 0.018, t), q);
  for (const [a, b] of [
    [u[1], u[2]],
    [u[0], u[1]],
    [u[2], u[3]],
  ]) {
    rod(v(a.x, a.y, t - 0.108), v(b.x, b.y, t - 0.108), 0.047, q, 6);
  }
}
function mansard(a, b, h, m, trim, openings) {
  const foot = 5.731,
    peak = h + 0.147,
    front = -0.248,
    far = 0.844;
  let cut = a;
  const skin = (l, r) => {
    if (r > l) quad(v(l, front, foot), v(r, front, foot), v(r, far, peak), v(l, far, peak), m);
  };
  for (const [x, r, num, finish] of openings) {
    const l = x - r,
      b = x + r,
      y = -0.166,
      p = 5.937,
      t = 7.685;
    skin(cut, l);
    cut = b;
    // The dormer front replaces this strip of slate from sill to cap.
    panel(l, b, y, foot, p, m);
    panel(l, l + 0.121, y, p, t, m);
    panel(b - 0.121, b, y, p, t, m);
    const A = l + 0.121,
      D = b - 0.121;
    chamber(A, D, p, t, y, 1.618, brown, grey, cream, porcelain);
    panel(A, D, 0.032, p, t, windowGlass);
    surround(A + 0.037, D - 0.036, p + 0.052, t - 0.055, -0.141, 0.041, trim, 0.049);
    if (num === 2) mould(x - 0.046, x + 0.046, -0.124, 0.012, p, t, trim);
    mould(A, D, -0.124, 0.018, p + 0.694, p + 0.741, trim);
    if (finish === 'blind') {
      for (let i = 0; i < 14; i++) panel(A, D, 0.368, t - 0.089 * i - 0.068, t - 0.089 * i + 0.008, porcelain);
    } else {
      flutes(A, A + 0.151, p, t, 0.357, 4, finish, cast);
      flutes(D - 0.186, D, p, t, 0.341, 4, finish, cast);
    }
    const z = t + 0.473;
    const V = v(x, y, z),
      left = v(l, y, t),
      right = v(b, y, t);
    quad(left, right, V, V, m);
    for (const [u, sign] of [
      [l, -1],
      [b, 1],
    ]) {
      const L = v(u, y, foot),
        U = v(u, y, t),
        K = v(u, far, peak);
      if (sign < 0) quad(L, U, K, K, m);
      else quad(U, L, K, K, m);
      rod(v(u - 0.051 * sign, y - 0.088, t - 0.039), v(x, y - 0.088, z + 0.017), 0.072, m, 6);
      rod(v(u, y - 0.047, t - 0.134), v(x, y - 0.047, z - 0.083), 0.024, trim, 6);
      const G = v(x, far, peak);
      if (sign < 0) quad(U, V, G, K, m);
      else quad(V, U, K, G, m);
    }
    mould(l - 0.043, b + 0.049, -0.306, -0.008, p - 0.084, p + 0.013, metal);
  }
  skin(cut, b);
  for (const u of [a, b]) {
    const A = v(u, front, foot),
      D = v(u, far, peak),
      E = v(u, far, foot);
    if (u === a) quad(A, D, E, A, m);
    else quad(A, E, D, A, m);
  }
  mould(a, b, -0.349, 0.04, foot - 0.071, foot + 0.047, m);
  mould(a, b, far - 0.083, far + 0.094, peak - 0.033, peak + 0.057, m);
}
function westRow(k, w, h, d) {
  // Literal party lines on each surveyed segment. Door axes are local
  // coordinates along the wall, not a pitch or procedural subdivision.
  const homes = {
    10: [
      [0, 4.196, 0.909, 59, russet, cream, blue, 'desk', 'slats', 0.487],
      [4.196, 8.838, 7.864, 61, scarlet, porcelain, coal, 'tea', porcelain, 0.655],
      [8.838, w, 9.814, 63, scarlet, painted, wine, 'shade', 'light', 0.594],
    ],
    12: [
      [0, 5.14, 4.184, 65, clay, brown, coal, 'fern', cream, 0.791],
      [5.14, 10.41, 6.108, 67, russet, brown, coal, 'desk', 'light', 0.785],
      [10.41, 15.648, 14.742, 69, clay, metal, brown, 'books', 'slats', 0.899],
      [15.648, w, 16.611, 71, clay, metal, metal, 'sink', porcelain, 0.924],
    ],
    14: [
      [0, 5.363, 4.327, 73, buff, painted, painted, 'curtain', 'slats', 0.577],
      [5.363, w, 6.371, 75, russet, cream, blue, 'books', cream, 0.718],
    ],
    16: [
      [0, 4.841, 3.905, 77, russet, metal, wine, 'curtain', 'slats', 0.763],
      [4.841, 9.567, 5.716, 79, russet, metal, brown, 'blind', 'slats', 0.783],
      [9.567, 14.168, 13.209, 81, scarlet, porcelain, coal, 'shade', cream, 0.78],
      [14.168, w, 15.141, 83, scarlet, porcelain, wine, 'tea', 'light', 0.769],
    ],
  }[k];
  const third = k === 16 || k === 14;
  const upperLimit = third ? 5.756 : k === 12 ? 6.228 : 6.389;
  const openings = [];
  for (const [a, b, x, no, m, trim, join, fit, cover, projection] of homes) {
    const left = x - a < b - x;
    const mid = left ? x + 0.819 : x - 0.819;
    const [winL, winR] = left ? [mid, b] : [a, mid],
      win = (winL + winR) / 2,
      r = (winR - winL) * 0.442;
    const [doorL, doorR] = left ? [a, mid] : [mid, b];
    const two = no === 69 || no === 71;
    const frame = no >= 77 || no === 63 || no === 73 ? porcelain : trim;
    const first = no === 71 ? 'plate' : [77, 79, 61, 65].includes(no) ? 'oak' : 'blind';
    approach(a, b, x, d, [65, 69, 71, 77, 83].includes(no) ? mulch : turf, [59, 63, 69, 71, 77, 81].includes(no));
    // At the two centre pairs the ortho shows both a short planted
    // verge and separate pale walks. End the shrubs before either path.
    if(no===65||no===67||no===69||no===71||no===73){
      const u=winL+.131,v=winR-.169;
      const y=-(projection+.31), e=y-(no===71?1.327:no===65?.52:.83);
      const c=no===69||no===71?grey:mulch;
      roofPanel(u,v,e,y,.15,mulch);
      for(const x of [u,v-.059])B(x,e,.135,x+.059,y,.173,c);
      for(const k of [e,y-.047])B(u+.059,k,.13,v-.059,k+.047,.17,c);
      if(no===67){
        shrubLine(u+.283,v-.839,y-.348,.149,.491,true);
        shrubLine(v-.791,v-.288,y-.399,.149,.226);
      }else if(no===65||no===73){
        shrubLine(u+.27,v-.27,y-.264,.146,no===65?.303:.426);
      }else{
        shrubLine(u+.369,u+.981,y-.39,.146,.267);
        shrubLine(v-1.014,v-.377,y-.376,.146,.339);
      }
      if(no===67||no===73){
        const edge=no===67?v-.153:u+.161;
        for(let j=0;j<5;j++){
          const k=e-.11+j*(-d-e+.14)/5;
          roofPanel(edge-.096,edge+.098,k-.588,k,.149,flag);
        }
      }
    }
    door(x, two ? 0.342 : no > 75 ? 0.248 : 0.232, m, join, no, first);
    panel(doorL, x - 0.539, 0, 0.03, 3.09, m);
    panel(x + 0.539, doorR, 0, 0.03, 3.09, m);
    panel(winL, win - r, 0, 0.031, 3.09, m);
    panel(win + r, winR, 0, 0.031, 3.09, m);
    facets(win, r, projection, 0.021, 3.09, m, trim, fit, false);
    curved(x - 0.687, x + 0.687, two ? 2.716 : no > 75 ? 2.627 : 2.607, 0.136, -0.097, 0.025, 0.178, limestone, m, 11);
    const rise=({59:.182,61:.224,63:.149,65:.21,67:.202,69:.132,71:.133,73:.326,75:.324,77:.383,79:.381,81:.291,83:.295})[no];
    const key=left?x-.632:x+.632;
    B(key-.051,-.069,1.346,key+.053,.023,1.528,join);
    B(key-.021,-.092,1.401,key+.022,-.061,1.465,bronzeLamp);
    fanWindow(doorL, doorR, 3.09, 3.507, upperLimit, m, frame, cover, rise, third ? limestone : m);
    if (two) {
      panel(winL, win - r, 0, 3.09, upperLimit, m);
      panel(win + r, winR, 0, 3.09, upperLimit, m);
      facets(win, r, projection, 3.09, upperLimit, m, trim, cover, true);
    } else {
      const p = (winR - winL) * 0.18;
      panel(winL, winL + p, 0, 3.09, upperLimit, m);
      panel(winR - p, winR, 0, 3.09, upperLimit, m);
      for (const [u, v] of [
        [winL + p, win],
        [win, winR - p],
      ])
        fanWindow(u,v,3.09,no===65||no===67?3.524:3.644,upperLimit,m,frame,u===win&&no===77?'light':cover,rise*.608,limestone);
    }
    cornice(a, b, upperLimit, trim, m, [a + 0.19, mid, b - 0.186]);
    if (!left) scupper(b - 0.059, -0.116, upperLimit - 0.224, trim, 0.197);
    if (no === 71 || no === 67 || no === 79) {
      B(winL + 0.031, -0.121, 1.163, winL + 0.163, 0.073, 1.523, black);
      panel(winL + 0.05, winL + 0.145, -0.129, 1.187, 1.478, daylight);
    }
    if (third) {
      openings.push([win, 0.611, 1, no === 79 ? 'blind' : cream]);
      if (!left) openings.push([b, 1.19, 2, no === 77 ? 'blind' : porcelain]);
    } else {
      quad(
        v(a, -0.117, upperLimit),
        v(b, -0.117, upperLimit),
        v(b, 2.763, h + 0.019),
        v(a, 2.763, h + 0.019),
        k === 12 ? metal : slate,
      );
      if (no === 69 || no === 71) {
        const p = v(win, 0.026, h + 0.244),
          l = v(win - r - 0.097, -projection - 0.081, upperLimit),
          r1 = v(win + r + 0.097, -projection - 0.081, upperLimit);
        quad(l, r1, p, p, m);
        rod(l, p, 0.086, trim, 6);
        rod(r1, p, 0.086, trim, 6);
        for (const [x, sign] of [
          [win - r - 0.097, -1],
          [win + r + 0.097, 1],
        ]) {
          const a = v(x, -projection - 0.081, upperLimit),
            z = v(win, 2.764, h + 0.24),
            b = v(x, 2.764, h + 0.019);
          if (sign < 0) quad(a, p, z, b, metal);
          else quad(p, a, b, z, metal);
        }
      }
    }
  }
  if (third) {
    // At #81 the repaint also crosses the mansard and dormer fascias.
    const cut = k === 16 ? 9.566 : 0;
    openings.sort((a, b) => a[0] - b[0]);
    if (cut)
      mansard(
        0,
        cut,
        h,
        blue,
        porcelain,
        openings.filter(([x]) => x < cut),
      );
    mansard(
      cut,
      w,
      h,
      cut ? cast : metal,
      porcelain,
      openings.filter(([x]) => x >= cut),
    );
  }
}
export function sullivanOdd(id, k, w, h, d) {
  if (id !== 140871 || !d) return false;
  if (k === 6 || k === 8) eastPorches(k, w, h, d);
  else westRow(k, w, h, d);
  return true;
}
