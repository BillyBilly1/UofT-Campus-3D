import {qrc} from "./qrc.js";
// Two street elevations at Queen / Peter and Queen / Augusta.
// Exterior dimensions from the City footprints. The Peter wing is only
// 2.2 m deep; keep the fitting-out inside its own surveyed party wall.
// See south10/refs15.json for dated photography and inferred shop contents.
import {
  B,
  v,
  panel,
  roofPanel,
  quad,
  pole,
  rod,
  letters,
  roundel,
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
} from './joinery.js';
const queue = paint(0x773d31, 0.0215),
  joint = paint(0x643b33, 0.0215),
  silver = paint(0xc9c8c9, 0.35),
  graphite = paint(0x2d3036, 0.314),
  leather = paint(0x634435),
  shadow = paint(0x605e5a),
  alabaster = paint(0xe9e6df, 0.0214),
  cask = paint(0x976843, 0.0218),
  night = paint(0x363839, 0.0215),
  plum = paint(0x96395f),
  lime = paint(0xffc648, -1.41);
function spot(x, d, t, reach) {
  pole(x, d, t - reach, t, 0.014, black, 5);
  rod(v(x, d, t - reach - 0.169), v(x, d, t - reach), 0.108, brass, 8, 0.071);
  pole(x, d, t - reach - 0.18, t - reach - 0.164, 0.086, daylight, 8);
}
function glazing(l, r, b, t, frame, n, d = 0.178) {
  panel(l, r, d, b, t, glass);
  surround(l + 0.035, r - 0.035, b + 0.047, t - 0.034, d - 0.094, d + 0.039, frame, 0.044);
  for (let i = 1; i < n; i++) {
    const x = l + ((r - l) * i) / n;
    mould(x - 0.027, x + 0.027, d - 0.066, d + 0.047, b, t, frame);
  }
}
// 375 Queen. The retained red masonry wraps the two Peter bays. Paired
// upper sashes, grey sign panels and tall, unbranded lease glazing behind
// the posts. Display mock-ups are indicative, with the actual entrance
// on the corner block immediately north.
function peter(w, h) {
  for (let i = 0; i < 2; i++) {
    const a = i * w * 0.5,
      c = (i + 1) * w * 0.5,
      x = (a + c) * 0.5,
      l = a + 0.398,
      r = c - 0.397;
    for (const [m, n] of [
      [a, l],
      [r, c],
    ]) {
      panel(m, n, 0, 0, h, queue);
      mould(m, n, -0.184, 0.059, 0.041, h - 0.165, queue);
      mould(m, n, -0.228, 0.041, 0.051, 0.424, paint(0x766c63, 0.0214));
      for (let z = 0.559; z < 4.419; z += 0.369) panel(m + 0.036, n - 0.039, -0.188, z, z + 0.016, joint);
    }
    chamber(l, r, 0.244, 3.693, 0, 2.017, cast, alabaster, queue, slate);
    glazing(l, r, 0.247, 3.691, black, 3);
    mould(l, r, -0.112, 0.236, 0.091, 0.263, graphite);
    mould(l, r, 0.084, 0.192, 2.867, 2.919, black);
    mould(l, r, -0.046, 0.113, 3.676, 4.544, paint(0x92969c, 0.313));
    mould(l, r, -0.088, 0.04, 4.509, 4.6, graphite);
    rod(v(l + 0.029, 1.607, 3.249), v(r - 0.029, 1.607, 3.249), 0.147, zinc, 9);
    for (const p of [l + 0.49, x, r - 0.49]) spot(p, 0.842, 3.688, 0.421);
    if (i === 0) {
      // Full-height stone and wood finish samples hang on an exposed track.
      B(l + 0.134, 1.357, 0.246, r - 0.139, 1.897, 0.593, graphite);
      for (const [j, m] of [limestone, oak, paint(0x657568), chalk, paint(0xad7956)].entries()) {
        const p = l + 0.224 + j * 0.674;
        B(p, 1.238, 0.602, p + 0.548, 1.444, 2.413, m);
        B(p + 0.211, 1.296, 2.412, p + 0.274, 1.452, 2.57, gunmetal);
        B(p + 0.073, 1.208, 0.854, p + 0.413, 1.241, 0.961, cream);
        panel(p + 0.112, p + 0.252, 1.196, 0.894, 0.923, iron);
      }
      B(l + 0.117, 1.156, 2.513, r - 0.097, 1.61, 2.598, graphite);
      for (const x of [l + 0.712, r - 0.814]) pole(x, 0.881, 0.252, 0.681, 0.237, cast, 10);
      B(l + 0.281, 0.642, 0.679, r - 0.284, 1.183, 0.742, oak);
      for (const [offset, m] of [
        [0.542, cream],
        [1.067, queue],
        [2.392, gunmetal],
      ])
        B(l + offset, 0.671, 0.744, l + offset + 0.366, 1.013, 0.839, m);
    } else {
      // Scale maquette: low Queen frontage and the glazed setback.
      const m = paint(0xd8d4c9, 0.29);
      B(l + 0.503, 0.863, 0.251, r - 0.502, 1.726, 0.986, graphite);
      B(l + 0.309, 0.586, 0.961, r - 0.315, 1.859, 1.057, m);
      // Offset the narrow tower from the street block. Keep the
      // shadow gaps of the upper setbacks, not rows of product boxes.
      const mid=x-.047;
      B(l+.67,.769,1.057,mid,1.535,1.367,queue);
      B(mid,1.077,1.057,r-.653,1.442,1.482,alabaster);
      B(mid-.169,.782,1.058,mid+.404,1.19,1.453,silver);
      for(let j=0;j<4;j++){
        const z=1.366+j*.113;
        B(l+.756+j*.091,1.022,z,mid-.121,1.522,z+.094,slate);
        B(l+.746+j*.091,1.003,z+.093,mid-.089,1.541,z+.112,cream);
      }
      for(const u of [mid+.222,r-.795]){
        pole(u,.845,1.058,1.241,.017,leather,5);
        pole(u,.845,1.206,1.311,.083,paint(0x45614b),7);
      }
      B(r-.44,.664,1.056,r-.319,1.975,2.73,redOak);
      B(l + 0.17, 1.796, 1.825, r - 0.172, 1.948, 2.784, black);
      panel(l + 0.224, r - 0.224, 1.773, 1.881, 2.724, paint(0x4b5c62));
      letters('375 QUEEN W', x, 1.742, 2.271, 1.792, 0.162, cream, 0, 0.009);
      for (const p of [l + 0.239, r - 0.285]) pole(p, 0.563, 0.244, 2.844, 0.023, tin, 6);
    }
    for (const z of [4.569, 7.103]) {
      const b = z + 0.314,
        t = z + 2.097;
      panel(l, r, 0, z, b, queue);
      panel(l, r, 0, t, z + 2.534, queue);
      panel(x - 0.155, x + 0.155, 0, b, t, queue);
      for (const [p, q] of [
        [l, x - 0.155],
        [x + 0.155, r],
      ]) {
        chamber(p, q, b, t, 0, 1.923, oak, shadow, queue, cream);
        glazing(p, q, b, t, graphite, 1, 0.234);
        mould(p, q, 0.093, 0.216, b + 0.528, b + 0.579, graphite);
        sill(p, q, b, silver);
        if ((i === 1 && z > 6) || (i === 0 && p < x)) {
          B(p + 0.121, 0.702, b + 0.036, q - 0.128, 1.432, b + 0.163, cask);
          B(p + 0.242, 1.161, b + 0.324, q - 0.329, 1.238, b + 0.883, iron);
          pole((p + q) * 0.5, 1.195, b + 0.125, b + 0.393, 0.031, tin, 6);
        } else panel(p, q, 0.574, t - (i ? 0.697 : 0.987), t, cast);
        for (const k of [0, 1, 2])
          mould(p - 0.037, q + 0.032, -0.037 - 0.026 * k, 0.013, t + 0.082 * k, t + 0.061 + 0.082 * k, joint);
      }
    }
    panel(l, r, 0, 9.636, h, queue);
  }
  mould(-0.043, w + 0.04, -0.233, 0.048, h - 0.219, h + 0.03, queue);
  mould(-0.076, w + 0.08, -0.293, 0.104, h - 0.053, h + 0.063, silver);
  B(0.011, -1.813, 0.071, w - 0.014, 0.139, 0.134, cast);
  for (let x = 0.97; x < w; x += 1.325) roofPanel(x, x + 0.017, -1.723, -0.07, 0.138, slate);
}
function artBand(l, r, z, t) {
  const bits = [0x20a3bb, 0xf48434, 0xc84170, 0xeab845, 0x933889, 0x6ac6ce, 0x5964a6].map((x) => paint(x));
  mould(l, r, -0.136, 0.059, z, t, paint(0x266072));
  const w = r - l;
  for (const [j, a, c, d, e] of [
    [0, 0.012, 0.113, 0.099, 0.244],
    [5, 0.126, 0.277, 0.056, 0.141],
    [2, 0.171, 0.514, 0.314, 0.436],
    [4, 0.369, 0.573, 0.188, 0.398],
    [1, 0.421, 0.546, 0.513, 0.678],
    [5, 0.669, 0.85, 0.569, 0.704],
    [6, 0.584, 0.81, 0.718, 0.904],
    [0, 0.757, 0.817, 0.885, 0.993],
  ]) {
    const y = -0.143 - 0.007 * j;
    quad(
      v(l + a * w, y, z + 0.013),
      v(l + c * w, y, z + 0.013),
      v(l + e * w, y, t - 0.011),
      v(l + d * w, y, t - 0.011),
      bits[j],
    );
  }
  for (const [p, q, m] of [
    [0.087, 0.74, 1],
    [0.133, 0.28, 4],
    [0.293, 0.83, 3],
    [0.514, 0.17, 0],
    [0.714, 0.72, 2],
    [0.913, 0.296, 3],
  ]) {
    roundel(l + w * p, -0.199, z + (t - z) * q, 0.154, bits[m], 11);
    roundel(l + w * p + 0.013, -0.21, z + (t - z) * q, 0.078, bits[(m + 3) % 7], 9);
  }
  letters('Yes Electric', l + w * 0.5, -0.279, (z + t) * 0.5, w * 0.816, 0.481, porcelain, 5, 0.051);
}
const porcelain = paint(0xfff7ea, -1.47);
function electric(r, h) {
  const l = 0.159,
    d = r - 0.149,
    x = r / 2,
    a = x - 0.967,
    c = x + 0.967;
  for (const [u, p] of [
    [0, l],
    [d, r],
  ])
    mould(u, p, -0.093, 0.133, 0.079, h, alabaster);
  chamber(l, d, 0.164, 2.972, 0, 4.982, oak, graphite, alabaster, cream);
  for (const [u, p] of [
    [l, a],
    [c, d],
  ]) {
    glazing(u, p, 0.248, 2.971, alabaster, 2);
    mould(u, p, -0.074, 0.237, 0.139, 0.286, tin);
    B(u + 0.081, 0.863, 0.17, p - 0.071, 1.619, 0.591, graphite);
    B(u + 0.045, 0.787, 0.581, p - 0.042, 1.764, 0.663, cask);
    for (const q of [u + 0.213, p - 0.263]) pole(q, 1.182, 0.646, 1.259, 0.027, tin, 6);
    B(u + 0.165, 1.148, 1.116, p - 0.202, 1.225, 1.253, slate);
  }
  springDoor(a, c, 0.247, 0.169, 2.976, alabaster, '', true);
  mould(a - 0.092, a + 0.014, -0.09, 0.219, 0.161, 2.973, chalk);
  mould(c - 0.014, c + 0.092, -0.09, 0.219, 0.161, 2.973, chalk);
  for (const [u, m] of [
    [0.974, canvas],
    [4.638, plum],
  ]) {
    B(u - 0.313, 1.672, 0.671, u + 0.353, 1.812, 1.516, m);
    panel(u - 0.253, u + 0.297, 1.659, 0.733, 1.456, cream);
    for (const [off, s] of [
      [-0.117, 0.208],
      [0.089, 0.117],
    ]) {
      roundel(u + off, 1.647, 1.094, s, iron, 9);
      roundel(u + off, 1.638, 1.106, s * 0.57, plum, 9);
    }
  }
  letters('499', 0.957, 0.083, 2.573, 0.537, 0.202, porcelain, 0, 0.016);
  const O = c + 0.614;
  surround(O - 0.464, O + 0.467, 1.818, 2.422, 0.207, 0.255, plum, 0.028);
  letters('OPEN', O, 0.184, 2.004, 0.753, 0.191, lime, 0, 0.017);
  letters('We are', O, 0.188, 2.254, 0.643, 0.118, paint(0xf08ac2, -1.42), 5, 0.016);
  for (let z = 0.653; z < 1.962; z += 0.364) B(0.217, 2.659, z, 1.686, 3.082, z + 0.067, oak);
  for (const q of [0.96, 2.821, 4.779]) spot(q, 2.007, 2.959, 0.586);
  B(c + 0.164, 3.076, 0.161, d - 0.158, 3.896, 1.221, redOak);
  B(c + 0.102, 3.012, 1.183, d - 0.08, 3.962, 1.266, cream);
  B(.171,3.057,.164,1.749,3.122,2.611,graphite);
  for(const [h,c,m] of [[.72,4,canvas],[1.084,3,plum],[1.448,2,cream],[1.812,4,oak]]){
    for(let j=0;j<c;j++){
      const u=.404+j*.309;
      B(u-.124,2.728,h,u+.111,3.011,h+.276,m);
      panel(u-.076,u+.059,2.719,h+.073,h+.211,alabaster);
    }
  }
  B(c+.524,3.238,1.266,c+.676,3.349,1.657,tin);
  B(c+.294,3.154,1.487,c+.914,3.251,1.873,iron);
  panel(c+.324,c+.879,3.151,1.513,1.838,canvas);
  artBand(l,d,2.951,3.831);
  chamber(l, d, 3.83, 7.396, 0, 4.577, oak, cream, alabaster, slate);
  glazing(l, d, 3.831, 7.399, gunmetal, 5, 0.118);
  for (const [u, p] of [
    [1.172, 2.021],
    [2.629, 2.866],
    [4.396, 1.694],
    [4.931, 3.736],
  ]) {
    pole(u, p, 5.233, 7.382, 0.016, iron, 5);
    rod(v(u, p, 5.058), v(u, p, 5.383), 0.211, cream, 8, 0.146);
    pole(u, p, 5.04, 5.067, 0.192, daylight, 8);
  }
  for (const q of [1.326, 3.077, 4.623]) {
    B(q - 0.436, 2.84, 3.841, q + 0.411, 3.687, 4.389, cask);
    B(q - 0.346, 3.48, 4.372, q + 0.251, 3.563, 4.936, iron);
  }
  mould(0.018, r, -0.09, 0.057, 7.39, 8.052, alabaster);
  for (let u = 1.276; u < r; u += 1.343) panel(u, u + 0.019, -0.097, 7.422, 8.051, gunmetal);
  // The higher part of the surveyed envelope is set back behind the
  // white cornice, not an extra window row on the two-storey shop.
  roofPanel(0, r, -0.091, 3.41, 8.055, tin);
  panel(0, r, 3.401, 8.041, h, night);
  for (const u of [0, r]) B(u - 0.044, -0.017, 8.021, u + 0.042, 3.401, h, night);
  for (const p of [l + 0.591, d - 0.594]) {
    for (const z of [0.303, 0.635]) B(p - 0.508, -0.411, z, p + 0.506, -0.388, z + 0.023, iron);
    for (const u of [p - 0.487, p + 0.482]) pole(u, -0.399, 0.141, 0.732, 0.024, iron, 5);
  }
}
const canvas = paint(0x526178);
function agent(a, w, h) {
  const b = w - 0.184,
    l = a + 0.217,
    x = a + (w - a) * 0.543,
    p = x + 0.113;
  for (const [q, c] of [
    [a, l],
    [b, w],
  ])
    mould(q, c, -0.074, 0.138, 0.077, h, night);
  chamber(l, b, 0.163, 3.31, 0, 5.117, limestone, chalk, shadow, teak);
  glazing(l, x, 0.218, 3.311, graphite, 4, 0.151);
  mould(l, x, -0.064, 0.23, 0.111, 0.243, graphite);
  const end = p + 2.063;
  springDoor(p, end, 0.336, 0.17, 3.314, graphite, '', true);
  glazing(end, b, 0.188, 3.307, graphite, 1, 0.336);
  mould(x, p, -0.117, 0.368, 0.161, 3.34, graphite);
  for (let q = x + 0.114; q < b - 0.071; q += 0.139) B(q, -0.129, 3.233, q + 0.125, 0.429, 3.398, cask);
  for (const q of [p + 0.337, end - 0.245, b - 0.243]) pole(q, 0.059, 3.208, 3.267, 0.069, daylight, 9);
  letters('501', p + 1.436, 0.283, 2.829, 0.95, 0.377, cream, 1, 0.018);
  const mark = (end + b) * 0.5;
  B(mark - 0.378, 0.337, 1.323, mark + 0.362, 0.407, 1.591, black);
  letters('CENTURY 21', mark, 0.322, 1.475, 0.602, 0.083, cream, 4, 0.008);
  mould(mark - 0.363, mark + 0.351, 0.324, 0.451, 1.233, 1.326, brass);
  // Café-height stools at the counter inside the left steel window.
  B(l + 0.139, 0.931, 1.059, x - 0.082, 1.458, 1.127, cask);
  for (const q of [l + 0.352, x - 0.31]) B(q - 0.046, 0.972, 0.17, q + 0.042, 1.407, 1.078, iron);
  for (const f of [0.21, 0.5, 0.79]) {
    const q = l + (x - l) * f;
    for (const side of [-1, 1]) {
      rod(v(q + side * 0.182, 0.46, 0.179), v(q + side * 0.136, 0.552, 0.887), 0.016, graphite, 5);
      rod(v(q + side * 0.175, 0.841, 0.173), v(q + side * 0.13, 0.754, 0.894), 0.016, graphite, 5);
      rod(v(q + side * 0.174, 0.493, 0.388), v(q + side * 0.169, 0.816, 0.388), 0.014, iron, 5);
    }
    B(q - 0.205, 0.431, 0.833, q + 0.205, 0.849, 0.894, oak);
    B(q - 0.207, 0.435, 0.899, q + 0.208, 0.487, 1.102, runner);
  }
  B(l + 0.16, 3.066, 0.166, x - 0.517, 4.003, 1.154, black);
  B(l + 0.078, 3.007, 1.127, x - 0.424, 4.034, 1.217, cream);
  B(l + 0.881, 3.242, 1.314, l + 1.647, 3.313, 1.797, iron);
  pole(l + 1.212, 3.246, 1.191, 1.377, 0.045, tin, 5);
  B(l+.083,4.693,.165,x+.064,4.992,2.637,leather);
  for(const [y,tint] of [[1.411,cream],[1.991,canvas]]){
    B(l+.269,4.604,y,x-.073,4.742,y+.483,tint);
    for(let u=l+.336;u<x-.392;u+=.58){
      panel(u,u+.454,4.596,y+.051,y+.417,tint===canvas?alabaster:graphite);
      panel(u+.032,u+.426,4.587,y+.093,y+.192,cask);
    }
  }
  B(l+.222,4.437,2.536,x-.17,4.771,2.597,daylight);
  B(p+.141,4.722,.178,b-.199,4.942,2.584,graphite);
  panel(p+.266,b-.354,4.718,.331,2.443,teak);
  B(b-.514,4.673,1.042,b-.412,4.721,1.343,brass);
  flutes(b-.393,b-.033,.224,3.173,1.119,11,cream,cast);
  for (const q of [l + 0.678, x - 0.944, p + 0.069, b - 0.65]) {
    B(q - 0.039, 1.035, 3.044, q + 0.039, 4.508, 3.128, daylight);
    for (const y of [1.221, 4.126]) pole(q, y, 3.119, 3.311, 0.014, slate, 4);
  }
  mould(l, b, -0.029, 0.119, 3.293, 3.918, graphite);
  chamber(l, b, 3.899, 7.036, 0, 3.614, oak, cast, alabaster, cream);
  glazing(l, b, 3.918, 7.036, graphite, 7, 0.127);
  for (let j = 0; j < 8; j++) {
    const u = l + ((b - l) * j) / 7;
    mould(u - 0.023, u + 0.023, -0.053, 0.108, 3.301, 4.024, graphite);
    if (j < 2 || j === 6) panel(u, u + (b - l) / 7, 0.37, 4.519, 7.019, chalk);
  }
  for (const u of [l + 2.544, l + 4.798]) {
    B(u - 0.793, 1.154, 4.444, u + 0.737, 2.219, 4.536, oak);
    B(u - 0.373, 1.77, 4.676, u + 0.286, 1.881, 5.059, black);
    B(u - 0.069, 1.79, 4.528, u + 0.036, 1.837, 4.707, zinc);
    for (const side of [-0.666, 0.656]) B(u + side - 0.036, 1.321, 3.922, u + side + 0.035, 2.071, 4.492, black);
  }
  const mid = (l + b) / 2;
  for (const [u, q, num] of [
    [l, l + 1.362, 1],
    [l + 1.362, b - 1.581, 3],
    [b - 1.581, b, 1],
  ]) {
    const span = q - u,
      k = num === 1 ? 0.406 : 1.417,
      n = (q + u) * 0.5;
    panel(u, n - k, 0, 7.023, h, night);
    panel(n + k, q, 0, 7.023, h, night);
    panel(n - k, n + k, 0, 7.023, 8.164, night);
    panel(n - k, n + k, 0, 10.06, h, night);
    chamber(n - k, n + k, 8.163, 10.066, 0, 1.691, oak, shadow, ash, cream);
    glazing(n - k, n + k, 8.178, 10.036, graphite, num, 0.178);
    panel(n - k, n + k, 0.489, num === 1 ? 8.713 : 9.721, 10.061, cast);
    sill(n - k, n + k, 8.155, bronzeCap);
  }
  mould(l, b, -0.089, 0.04, h - 0.315, h - 0.227, graphite);
  mould(mid - 0.741, mid + 0.737, -0.11, 0.026, h - 0.266, h + 0.048, night);
}
const teak = oak,
  runner = redOak,
  ash = cast,
  bronzeCap = gunmetal;
export function westShop(id, k, w, h) {
  if(qrc(id,k,w,h))return true;
  if (id === 136506 && k === 3) heritage497(w, h);
  else if (id === 137507) {
    if (k === 2) peter(w, h);
    else panel(0, w, 0, 0, h, queue);
  } else if (id === 136553 && k === 5) {
    electric(5.962, h);
    agent(5.962, w, h);
    B(0.009, -2.534, 0.061, w - 0.002, 0.139, 0.144, cast);
    for (let u = 1.121; u < w; u += 1.31) roofPanel(u, u + 0.015, -2.514, -0.011, 0.149, slate);
  } else return false;
  return true;
}
// 497 to the east of the tattoo studio. The darker shopfront and the
// cream-painted bay are visible in the adjacent listing. No readable
// current trade name was found. Keep the civic number over the door.
function heritage497(w, h) {
  const l = 0.298,
    r = w - 0.276,
    x = w * 0.548,
    b = 3.079;
  chamber(l, r, 0.157, b, 0, 3.793, slate, paint(0xa99075, 0.0214), queue, cream);
  for (const [a, c] of [
    [0, l],
    [r, w],
  ])
    mould(a, c, -0.153, 0.091, 0.07, 3.904, night);
  springDoor(l, l + 1.274, 0.212, 0.174, b, black, '497');
  glazing(l + 1.324, r, 0.37, b, graphite, 4);
  mould(l + 1.248, l + 1.439, -0.114, 0.183, 0.148, b, night);
  mould(l + 1.367, r, -0.048, 0.202, 0.091, 0.406, slate);
  mould(l, r, -0.179, 0.102, b, 3.854, graphite);
  for (const z of [3.126, 3.751, 3.867]) mould(0.082, w - 0.082, -0.232, 0.082, z, z + 0.073, gunmetal);
  B(l + 1.509, 0.873, 0.159, l + 3.861, 1.798, 0.631, oak);
  B(l + 1.432, 0.791, 0.61, l + 3.937, 1.851, 0.717, cast);
  // A retail unit is recorded at 497 but the lease date is uncertain.
  // Retain the unlettered fascia. The inset metal band and vertical
  // samples make the separation from 495 visible from the crosswalk.
  mould(l+.084,r-.09,-.204,-.132,3.207,3.249,silver);
  for(const p of [l+.131,r-.133])mould(p-.031,p+.031,-.216,-.127,3.244,3.756,silver);
  B(.421,3.408,.157,1.706,3.75,2.586,graphite);
  panel(.518,1.592,3.399,.189,2.497,leather);
  panel(.61,1.503,3.389,1.242,2.421,shadow);
  B(1.412,3.331,.944,1.47,3.431,1.351,brass);
  B(1.822,2.399,.157,2.016,3.681,b,teak);
  B(2.015,2.913,.157,4.331,3.679,b,shadow);
  for(const [p,q,z,m] of [[2.16,2.548,2.237,canvas],[2.674,3.251,2.392,leather],[3.406,4.195,2.113,queue]]){
    B(p,2.729,.573,q,2.948,z,night);
    panel(p+.038,q-.037,2.715,.614,z-.049,m);
    panel(p+.068,q-.066,2.704,z-.274,z-.222,cream);
  }
  for(const [u,y,z,w,m] of [[2.043,1.173,.952,.431,canvas],[2.664,1.268,1.247,.547,plum],[3.392,.954,1.032,.618,cream]]){
    B(u,y,.717,u+w,y+.404,z,m);
    B(u-.007,y-.017,z-.038,u+w+.007,y+.412,z+.009,teak);
    panel(u+.037,u+w-.035,y-.008,z-.141,z-.103,silver);
    const x=u+w*.5;
    B(x-.052,y-.027,z-.131,x+.049,y+.035,z-.008,brass);
    B(x-.023,y-.043,z-.107,x+.023,y-.021,z-.069,night);
    for(const d of [-.082,.082])B(x+d-.014,y+.101,z,x+d+.015,y+.163,z+.128,leather);
    B(x-.096,y+.095,z+.114,x+.097,y+.172,z+.147,leather);
  }
  for(const u of [4.945,6.196]){
    B(u-.19,.881,.157,u+.183,1.207,.247,graphite);
    B(u-.027,1.001,.226,u+.027,1.067,u<6?1.721:2.113,brass);
    const z=u<6?1.718:2.109;
    B(u-.377,.991,z,u+.377,1.076,z+.046,brass);
    B(u-.327,.951,z-.73,u+.328,1.037,z+.012,u<6?canvas:leather);
    panel(u-.266,u+.258,.939,z-.656,z-.564,cream);
  }
  B(5.325,2.292,1.186,5.492,2.473,1.509,black);
  B(5.089,2.208,1.346,5.729,2.355,1.737,graphite);
  panel(5.119,5.698,2.202,1.372,1.71,canvas);
  B(4.424,3.311,.157,r-.027,3.688,b,night);
  for(const [z,m] of [[.961,cream],[1.538,canvas],[2.027,plum]]){
    B(4.428,2.932,z,r-.032,3.369,z+.062,oak);
    B(4.434,2.948,z-.024,r-.037,3.047,z,daylight);
    for(let p=4.573;p<r-.391;p+=.512){
      const h=z+(p<5&&z<1.6?.372:z>2?.221:.289);
      if(z>2&&p>5.7)continue;
      B(p,3.017,z+.062,p+.343,3.308,h,m);
      B(p-.009,2.998,h-.037,p+.352,3.324,h+.009,teak);
      panel(p+.107,p+.23,3.009,z+.1,z+.149,leather);
    }
  }
  for (const p of [2.31, 4.023, 6.573]) spot(p, 1.178, 3.06, 0.643);
  B(4.651, 2.048, 0.157, r - 0.169, 2.707, 1.106, oak);
  B(4.602, 2.021, 1.092, r - 0.123, 2.73, 1.186, cream);
  for (const [a, c] of [
    [0, 1.486],
    [w - 1.645, w],
  ]) {
    panel(a, c, 0, 3.851, h, queue);
    for (const z of [4.341, 6.737, 7.219]) mould(a + 0.029, c - 0.029, -0.085, 0.029, z, z + 0.142, joint);
    for (const z of [5.701, 6.326]) {
      const p = (a + c) * 0.5;
      roundel(p, -0.049, z, 0.247, joint, 8);
      roundel(p, -0.068, z, 0.179, queue, 8);
      roundel(p, -0.074, z, 0.087, redOak, 7);
    }
  }
  const a = 1.486,
    c = w - 1.645;
  panel(a, c, 0, 3.845, 4.326, queue);
  panel(a, c, 0, 6.798, h, queue);
  chamber(a, c, 4.282, 6.807, -0.476, 1.779, oak, shadow, alabaster, cream);
  glazing(a, c, 4.329, 6.798, cream, 4, -0.349);
  for (const x of [a, a + (c - a) * 0.25, a + (c - a) * 0.75, c])
    mould(x - 0.067, x + 0.064, -0.551, -0.289, 4.318, 6.827, alabaster);
  mould(a, c, -0.537, -0.314, 6.217, 6.297, cream);
  for (const z of [4.095, 4.266, 6.754, 6.951, 7.174]) {
    mould(a - 0.097, c + 0.089, -0.617, 0.046, z, z + 0.108, cream);
    mould(a - 0.137, c + 0.139, -0.647, 0.012, z + 0.106, z + 0.149, cast);
  }
  for (const [l, r] of [
    [a + 0.1, a + 0.799],
    [c - 0.788, c - 0.091],
  ])
    flutes(l, r, 4.341, 6.736, 0.133, 11, cream, tin);
  B(x - 0.921, 0.692, 4.297, x + 0.927, 1.328, 4.585, redOak);
  for (let u = 0.153; u < w; u += 0.277) mould(u - 0.049, u + 0.05, -0.215, 0.046, 7.333, 7.578, queue);
  mould(0, w, -0.297, 0.045, h - 0.117, h + 0.113, black);
  B(0.021, -2.509, 0.058, w - 0.032, 0.034, 0.138, cast);
}
