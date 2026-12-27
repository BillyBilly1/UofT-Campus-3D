// The fit-outs below are public-facing details or interpretations of the
// occupants' uses. They are closed to the player, with no staff or visitors.
// See docs/yonge-north.md for the source and date of the street observations.
import {
  B,
  M,
  v,
  rod,
  quad,
  face,
  glazing,
  panel,
  X,
  Y,
  Z,
  place,
  lights,
  emitter,
  label,
  ink,
  clay,
  wine,
  iron,
  oak,
  brass,
  ash,
  stone,
  cream,
  linen,
  fern,
  bronze,
  zinc,
  pewter,
  slate,
  lead,
  lamp,
  flowers,
} from '../axis-north/fabric.js';
import { black, glowing, ruby, cobalt, snow, copper } from '../bloor-mink/fittings.js';
const pine = new M(0xcfaa7e, 0.252),
  burgundy = new M(0x712f31, 0.323),
  sky = new M(0x65a0b3, 0.34),
  teal = new M(0x157475, 0.292),
  kelly = new M(0x2d8244, 1.11),
  gold = new M(0xe5b844, 0.322),
  maple = new M(0xa86e44, 0.267),
  mouse = new M(0x494644, 0.315),
  apricot = new M(0xe99169, 0.361),
  violet = new M(0x736487, 0.285),
  mirror = new M(0x5c747e, 0.526),
  taupe = new M(0x6b604c, 0.32);
const block = (x, y, z, w, d, h, m) => B(x - w / 2, y - d / 2, z, x + w / 2, y + d / 2, z + h, m);
const stem = (x, y, z, h, r, m, n = 9, r2 = r) => rod(v(x, y, z), v(x, y, z + h), r, m, n, r2);
const disk = (x, y, z, r, m, n = 12) => rod(v(x, y, z), v(x, y - 0.024, z), r, m, n);
function bench(x, y, w, m, wood, high = 1.13) {
  block(x, y, 0.199, w - 0.23, 0.383, 0.352, wood);
  block(x, y, 0.536, w, 0.599, 0.172, m);
  block(x, y + 0.214, 0.697, w, 0.153, high - 0.683, m);
  for (let u of [x - w * 0.475, x + w * 0.475]) block(u, y, 0.56, 0.064, 0.638, 0.326, wood);
  for (let j = 1; j < w / 0.512; j++) block(x - w / 2 + j * 0.512, y + 0.124, 0.717, 0.009, 0.022, high - 0.706, wood);
}
function cubbies(x, y, z, n, k, w, h, m, palette) {
  const size = w / n;
  block(x, y + 0.251, z, w + 0.083, 0.073, k * h, m);
  for (let i = 0; i <= n; i++) block(x - w * 0.5 + size * i, y, z, 0.041, 0.492, k * h, m);
  for (let j = 0; j <= k; j++) {
    block(x, y, z + j * h, w + 0.064, 0.519, 0.041, m);
    if (j === k) continue;
    for (let i = 0; i < n; i++) {
      if ((i + 2 * j) % 5 === 3) continue;
      const u = x + size * (i - (n - 1) * 0.5);
      const t = h * (0.52 + 0.099 * ((i + j) % 3));
      block(u, y, z + 0.049 + j * h, size * 0.831, 0.412, t, palette[(i + j) % palette.length]);
      block(u, y - 0.223, z + 0.049 + j * h + t * 0.572, size * 0.315, 0.015, 0.036, cream);
    }
  }
}
function conference(x, y, w, m) {
  block(x, y, 0.929, w, 0.758, 0.062, m);
  for (let s of [-1, 1]) block(x + s * (w * 0.5 - 0.17), y, 0.192, 0.103, 0.629, 0.737, ink);
  const n = Math.floor(w / 0.659);
  for (let i = 0; i < n; i++) {
    const u = x + ((i - (n - 1) * 0.5) * w) / n;
    block(u, y - 0.109, 0.994, 0.341, 0.27, 0.026, i % 2 ? cream : linen);
    block(u, y - 0.109, 1.021, 0.021, 0.241, 0.011, iron);
    for (let d of [-1, 1]) block(u + d * 0.152, y + 0.467, 0.203, 0.031, 0.317, 0.427, iron);
    block(u, y + 0.472, 0.61, 0.387, 0.39, 0.071, oak);
    block(u, y + 0.639, 0.672, 0.387, 0.055, 0.415, m);
  }
}
function catalogue(x, y, z, w, colors) {
  block(x, y, z, w, 0.305, 0.468, oak);
  for (let t = 0; t < 3; t++) {
    block(x, y + 0.071 * t, z + 0.439 + t * 0.344, w, 0.266, 0.061, bronze);
    for (let i = 0; i < 4; i++) {
      const u = x + w * (i - 1.5) * 0.233,
        j = z + 0.494 + t * 0.344;
      block(u, y + 0.067 * t, j, w * 0.184, 0.069, 0.283, colors[(i + t) % colors.length]);
      block(u, y + 0.067 * t - 0.043, j + 0.192, w * 0.131, 0.016, 0.036, cream);
    }
  }
}
function rosette(x, y, z, r, m) {
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 9,
      p = (t) => v(x + r * Math.cos(t), y, z + r * Math.sin(t));
    rod(p(a), p(a + Math.PI / 9), 0.021, m, 4);
  }
}
// The Catholic Pastoral Centre has a small inset set of sliding doors,
// vertical blinds, a dark metal transom numbered 1155 and a shield crest.
export function chancery(w, h) {
  const c = w * 0.5,
    a = c - 2.374,
    b = c + 2.374;
  const glazingM = glazing(-8),
    buff = new M(0xc2aa89, 0.0212);
  B(0, 0.011, 0.118, w, 6.023, 0.192, stone);
  B(0, 5.96, 0.192, w, 6.156, h, oak);
  for (let x of [0, w - 0.184]) B(x, 0, 0.147, x + 0.18, 6.156, h, cream);
  B(0, 0, h - 0.093, w, 6.13, h, cream);
  for (const [l, r] of [
    [0, a],
    [b, w],
  ]) {
    const n = 5;
    B(l, -0.121, 0.091, r, 0.192, 0.384, bronze);
    B(l, -0.072, 3.286, r, 0.24, h, buff);
    for (let i = 0; i < n; i++) {
      const u = l + ((r - l) * i) / n,
        vv = l + ((r - l) * (i + 1)) / n;
      panel(u, vv, 0.024, 0.381, 3.321, glazingM);
      B(u - 0.044, -0.09, 0.329, u + 0.044, 0.116, 3.391, bronze);
      for (let j = 0; j < 13; j++) {
        const q = u + ((vv - u) * (j + 0.5)) / 13;
        quad(
          v(q - 0.075, 0.275, 0.401),
          v(q + 0.091, 0.316, 0.401),
          v(q + 0.091, 0.316, 3.206),
          v(q - 0.075, 0.275, 3.206),
          j % 5 ? cream : linen,
        );
      }
    }
    for (let i = 0; i < 2; i++) {
      const u = l + (r - l) * (0.241 + 0.516 * i);
      block(u, 0.192, 0.192, 0.852, 0.714, h - 0.192, buff);
      block(u, -0.193, 3.267, 1.002, 0.226, 1.071, cream);
      for (let j = 0.46; j < 3.42; j += 0.536) block(u, -0.172, j, 0.855, 0.027, 0.017, linen);
    }
    B(l, -0.217, 3.224, r, 0.221, 3.344, cream);
  }
  B(a, -0.051, 0.167, a + 0.191, 1.133, h, cream);
  B(b - 0.194, -0.051, 0.167, b, 1.133, h, cream);
  B(a, 0.144, 3.18, b, 1.22, h, bronze);
  B(a + 0.028, 0.016, 3.266, b - 0.028, 0.153, 3.948, linen);
  label('ARCHDIOCESE', c - 1.158, -0.018, 3.494, 1.48, 0.154, bronze);
  label('OF TORONTO', c + 1.164, -0.018, 3.494, 1.493, 0.157, bronze);
  // Pointed shield, raised border, cross, quatrefoil marks.
  const shield = (r, y, m) => {
    const p = (x, z) => v(c + r * x, y, 3.61 + r * z);
    quad(p(-0.75, 0), p(0.75, 0), p(0.75, 1), p(-0.75, 1), m);
    quad(p(-0.75, 0), p(0, -1.13), p(0.75, 0), p(0.75, 0), m);
  };
  shield(0.463, -0.036, brass);
  shield(0.414, -0.053, burgundy);
  block(c, -0.079, 3.343, 0.053, 0.052, 0.604, cream);
  block(c, -0.081, 3.623, 0.579, 0.056, 0.051, cream);
  for (let s of [-1, 1])
    for (let t of [-1, 1]) {
      const p = c + s * 0.179,
        z = 3.638 + t * 0.152;
      disk(p, -0.091, z, 0.054, cream, 7);
      disk(p, -0.116, z, 0.023, brass, 6);
    }
  for (let x of [a + 0.211, b - 0.222]) {
    stem(x, -0.103, 0.179, h - 0.181, 0.168, pewter, 18);
    stem(x, -0.103, 0.174, 0.192, 0.221, bronze, 18);
  }
  B(a + 0.162, 0.852, 2.613, b - 0.16, 1.198, 2.966, bronze);
  label('1155', b - 0.768, 0.831, 2.732, 0.583, 0.159, brass);
  for (let i = 0; i <= 4; i++) {
    const x = a + 0.197 + (i * (b - a - 0.394)) / 4;
    B(x - 0.041, 0.916, 0.194, x + 0.041, 1.08, 2.622, bronze);
  }
  panel(a + 0.192, b - 0.192, 1.001, 0.214, 2.639, glazingM);
  B(a + 0.168, 0.913, 1.114, b - 0.177, 1.058, 1.362, linen);
  B(a + 0.196, 0.905, 0.214, b - 0.197, 1.091, 0.318, bronze);
  for (let x of [c - 0.093, c + 0.093]) block(x, 0.842, 0.923, 0.034, 0.102, 0.681, brass);
  for (let j = 0; j < 2; j++) {
    const y = 2.636 + j * 1.714;
    stem(c, y, h - 0.231, 0.178, 0.436, lamp, 16);
  }
  for (let x = c - 3.5; x < c + 3.5; x += 0.29) block(x, 5.889, 0.211, 0.231, 0.164, 3.904, maple);
  block(c, 4.164, 0.184, 2.847, 0.943, 0.986, bronze);
  block(c, 4.147, 1.166, 3.001, 1.008, 0.083, cream);
  block(c - 0.468, 4.154, 1.251, 0.196, 0.113, 0.193, iron);
  block(c - 0.468, 4.121, 1.37, 0.619, 0.068, 0.327, black);
  bench(c - 4.717, 3.849, 3.076, burgundy, oak);
  for (let j = 0; j < 6; j++) block(c, -0.463 + j * 0.232, 0.174, b - a, 0.036, 0.025, bronze);
  B(a + 0.08, -0.549, 0.152, b - 0.08, 0.993, 0.188, slate);
  emitter(v(c, 2.183, 2.283), 7.38, 51, 0xffd1a1, 2);
}
function greenRoom(w) {
  const u = w * 0.672;
  // Juno's ribbed blond counter and pale screen sit in front of the
  // bottle-green tiled logo panel. The left opening leads to a corridor.
  B(0.196, 4.441, 0.201, w - 0.186, 4.716, 3.734, cream);
  block(u, 3.901, 0.226, 3.176, 0.26, 2.869, fern);
  for (let j = 0; j < 18; j++) block(u - 1.463 + j * 0.173, 3.768, 0.249, 0.008, 0.021, 2.796, teal);
  for (let j = 0; j < 13; j++) block(u, 3.767, 0.292 + 0.217 * j, 3.041, 0.019, 0.012, teal);
  label('JUNO', u, 3.723, 2.071, 1.339, 0.361, glowing);
  label('VETERINARY', u, 3.711, 1.819, 0.919, 0.11, cream);
  B(u - 1.306, 1.66, 0.189, u + 1.203, 2.492, 1.264, pine);
  stem(u + 1.195, 2.066, 0.192, 1.063, 0.408, pine, 18);
  for (let j = 0; j < 37; j++) block(u - 1.273 + j * 0.068, 1.637, 0.205, 0.019, 0.063, 1.047, linen);
  block(u - 0.226, 2.073, 1.246, 2.352, 0.956, 0.078, snow);
  block(u + 0.916, 2.069, 1.251, 0.583, 0.898, 0.282, pine);
  stem(u - 0.821, 2.143, 2.677, 1.082, 0.011, iron);
  stem(u - 0.821, 2.143, 2.477, 0.256, 0.159, lamp, 12);
  for (let j = 0; j < 12; j++) block(2.521 + j * 0.089, 3.134, 0.202, 0.062, 0.354, 3.251, pine);
  bench(1.053, 3.597, 1.312, fern, pine);
  B(0.596, 3.991, 1.561, 1.873, 4.114, 2.722, snow);
  block(1.222, 3.956, 1.721, 1.026, 0.076, 0.851, teal);
  for (let x of [0.216, w - 0.215]) {
    block(x, -0.193, 1.881, 0.161, 0.219, 0.444, bronze);
    block(x, -0.207, 2.261, 0.14, 0.16, 0.083, lamp);
    block(x, -0.201, 1.853, 0.144, 0.157, 0.053, lamp);
  }
  B(w * 0.243, -0.126, 5.316, w * 0.757, 0.033, 6.713, kelly);
  label('JUNO', w / 2, -0.167, 5.943, w * 0.421, 0.552, glowing);
  label('VETERINARY', w / 2, -0.172, 5.587, w * 0.468, 0.204, glowing);
}
function mathematics(w) {
  const c = w / 2;
  // Inlaid red A-plus monogram, window bands, tables, abacus and shelves.
  B(0.077, -0.204, 3.311, w - 0.078, -0.101, 4.093, black);
  label('M', c - 1.458, -0.226, 3.641, 0.401, 0.284, glowing);
  label('THNASIUM', c + 0.483, -0.232, 3.658, 2.534, 0.271, glowing);
  const a = c - 1.046;
  for (let s of [-1, 1]) rod(v(a + 0.206 * s, -0.246, 3.504), v(a, -0.246, 4.059), 0.032, ruby, 5);
  block(a, -0.248, 3.698, 0.322, 0.048, 0.046, ruby);
  block(a + 0.232, -0.247, 3.882, 0.184, 0.054, 0.044, ruby);
  block(a + 0.232, -0.249, 3.818, 0.04, 0.055, 0.183, ruby);
  label('THE MATH LEARNING CENTRE', c + 0.254, -0.229, 3.388, 2.699, 0.126, cream);
  for (let s of [-1, 1]) {
    const u = c + s * w * 0.303;
    block(u, 0.063, 0.629, w * 0.354, 0.039, 0.621, ruby);
    rosette(u, 0.026, 0.955, 0.194, snow);
    block(u, 0.011, 0.936, 0.212, 0.029, 0.026, cream);
    if (s > 0) block(u, 0.012, 0.84, 0.029, 0.029, 0.214, cream);
    conference(u, 2.018, w * 0.293, s === 1 ? teal : pine);
  }
  cubbies(w - 1.761, 4.283, 0.194, 5, 4, 2.756, 0.427, cream, [ruby, sky, gold, teal]);
  B(0.516, 4.257, 0.975, 3.728, 4.417, 2.841, iron);
  B(0.581, 4.222, 1.031, 3.659, 4.248, 2.777, snow);
  for (let j = 0; j < 7; j++) disk(0.908 + j * 0.341, 4.191, 2.401 - 0.037 * j, 0.084, [sky, ruby, teal][j % 3]);
  block(1.561, 0.843, 1.006, 1.463, 0.368, 0.082, maple);
  for (let x of [0.894, 2.223]) block(x, 0.824, 0.211, 0.063, 0.382, 1.602, oak);
  for (let j = 0; j < 5; j++) {
    const z = 1.151 + j * 0.14;
    rod(v(0.9, 0.814, z), v(2.226, 0.814, z), 0.011, pewter, 6);
    for (let k = 0; k < 8; k++) {
      const x = 0.976 + k * 0.117 + (k > j ? 0.314 : 0);
      rod(v(x - 0.041, 0.814, z), v(x + 0.041, 0.814, z), 0.049, [ruby, gold, sky, fern, violet][j], 8);
    }
  }
}
function dogShop(key, w, x, span) {
  const market = key === 'DOGFATHER & CO';
  if (market) {
    cubbies(w - 2.611, 2.469, 0.222, 7, 4, 4.308, 0.529, pine, [teal, apricot, cream]);
    for (let j = 0; j < 4; j++) {
      const x = w - 4.037 + j * 0.961;
      block(x, 0.846, 0.192, 0.811, 0.579, 0.466, oak);
      stem(x, 0.832, 0.661, 0.118, 0.227, j % 2 ? teal : sky, 14, 0.311);
      stem(x, 0.832, 0.779, 0.016, 0.246, iron, 14);
    }
    catalogue(1.75, 1.39, 0.219, 2.38, [fern, pine, pewter]);
    return;
  }
  const steel = key === 'TIRE BITER',
    c = steel ? x : w * 0.681;
  const m = steel ? pewter : cream;
  block(c, 2.171, 0.194, 1.886, 0.741, 0.784, m);
  block(c, 2.18, 0.976, 2.023, 0.83, 0.167, m);
  block(c, 2.221, 1.141, 1.791, 0.556, 0.026, sky);
  for (let q of [c - 0.853, c + 0.854]) stem(q, 2.459, 1.114, 0.975, 0.027, iron, 7);
  rod(v(c - 0.851, 2.459, 2.081), v(c + 0.852, 2.459, 2.081), 0.029, zinc, 8);
  for (let j = 0; j < 3; j++) {
    stem(c - 0.661 + j * 0.214, 2.128, 1.187, 0.218, 0.061, [cobalt, teal, cream][j], 7);
    stem(c - 0.661 + j * 0.214, 2.128, 1.404, 0.059, 0.025, pewter, 6);
  }
  for (let i = 0; i < 3; i++) {
    const u = c - 0.688 + i * 0.681;
    block(u, 1.787, 0.357, 0.592, 0.036, 0.472, steel ? smokeBlue : pine);
    block(u, 1.755, 0.658, 0.147, 0.069, 0.034, bronze);
  }
  for (let j = 0; j < 4; j++) rosette(c - 0.821 + j * 0.511, 3.813, 1.72, 0.177, [ruby, cobalt, teal, gold][j]);
}
const smokeBlue = new M(0x546477, 0.331);
function clinic(key, w, x, span) {
  const blue = key === '1 YORKVILLE DENTAL' || key === 'DENTAL LAND';
  const tealWall = key === 'DOWNTOWN DENTAL' || key === 'KERHOULAS DENTAL';
  const m = blue ? sky : tealWall ? teal : pine;
  const width = Math.min(span, 3.248);
  if (blue) {
    for (let j = 0; j < 2; j++) {
      const u = x - 0.515 + j * 1.028;
      stem(u, 1.453, 0.209, 0.298, 0.367, lead, 12);
      stem(u, 1.453, 0.509, 0.196, 0.391, sky, 12);
      block(u, 1.751, 0.664, 0.664, 0.173, 0.477, sky);
    }
    block(x, 3.774, 0.209, width, 0.433, 2.957, pine);
    disk(x, 3.528, 1.873, 0.617, snow, 22);
    for (let d of [-1, 1]) {
      const a = x + d * 0.157;
      rod(v(a, 3.442, 1.549), v(a, 3.452, 1.973), 0.072, sky, 8, 0.171);
      disk(a, 3.462, 2.014, 0.164, sky);
    }
  } else if (tealWall) {
    bench(x, 1.672, width - 0.211, m, bronze);
    for (let j = 0; j < 3; j++) {
      const q = x + (j - 1) * width * 0.301;
      block(q, 3.306, 1.198, width * 0.285, 0.154, 1.654, teal);
      block(q, 3.211, 1.271, width * 0.247, 0.045, 1.488, cream);
      for (let i = 0; i < 4; i++) block(q, 3.179, 1.582 + 0.172 * i, width * 0.194, 0.022, 0.045, ash);
    }
  } else {
    block(x, 1.233, 0.177, width, 0.621, 0.627, stone);
    for (let j = 0; j < 3; j++)
      stem(x + 0.491 * (j - 1), 1.146, 0.807, 0.338, 0.121, [cream, slate, pine][j], 9, 0.073);
    block(x, 1.229, 0.808, width, 0.611, 0.021, glazing(-7));
    bench(x, 3.281, width, cream, oak);
  }
  if (key === 'OWL HEARING') {
    rosette(x, 1.216, 1.827, 0.354, brass);
    for (let i = 1; i < 3; i++) rosette(x, 1.216, 1.827, 0.359 + i * 0.143, teal);
  }
}
function workroom(key, w, x, span) {
  const design = ['VAUGHAN BUILD', 'SPARLING LANDSCAPE ARCHITECTS', 'OXLEY'].includes(key);
  if (design) {
    const width = Math.min(3.294, span - 0.074);
    block(x, 1.228, 0.208, width, 0.933, 0.583, oak);
    block(x, 1.228, 0.791, width + 0.029, 0.972, 0.096, cream);
    for (let j = -2; j <= 2; j++) {
      const u = x + j * width * 0.164,
        t = 0.316 + 0.133 * (j % 2);
      block(u, 1.152, 0.889, width * 0.137, 0.512, t, cream);
      block(u, 1.158, 0.878 + t, width * 0.145, 0.527, 0.061, slate);
      for (let k = 0; k < 3; k++) block(u - 0.105 + k * 0.11, 0.879, 0.951, 0.063, 0.043, 0.081, teal);
    }
    block(x, 3.827, 1.382, width, 0.174, 1.413, bronze);
    block(x, 3.718, 1.436, width - 0.138, 0.027, 1.315, milkTone);
    for (let j = 0; j < 10; j++)
      block(x + width * (j - 4.5) * 0.084, 3.689, 1.557, width * 0.035, 0.019, 0.482 + 0.265 * Math.sin(j), teal);
    return;
  }
  if (key === 'EXPEDIA CRUISES') {
    block(x, 1.39, 0.194, 2.263, 0.842, 0.719, cobalt);
    block(x, 1.39, 0.909, 2.347, 0.901, 0.077, cream);
    for (let i = 0; i < 5; i++) {
      block(x, 1.391, 0.993 + 0.107 * i, 1.972 - 0.231 * i, 0.391, 0.102, [cobalt, snow, cream, snow, linen][i]);
      for (let j = 0; j < 9 - i; j++) block(x + 0.167 * (j - 3), 1.187, 1.023 + i * 0.107, 0.074, 0.022, 0.044, teal);
    }
    stem(x, 1.35, 1.525, 0.159, 0.082, ruby);
    catalogue(x, 3.087, 0.219, 2.731, [sky, gold, cobalt]);
    return;
  }
  if (key === 'POST CITY MAGAZINES' || key === 'CONTAX') {
    catalogue(x, 1.069, 0.205, Math.min(2.817, span), [ruby, ink, gold, bronze]);
    conference(x, 3.249, Math.min(3.918, span), pine);
    return;
  }
  if (key === 'PAL INSURANCE' || key === '900' || key === '890' || key === 'CUMBERLAND TERRACE') {
    const lift = key === '890' || key === 'CUMBERLAND TERRACE',
      c = w * 0.5;
    const count = key === 'CUMBERLAND TERRACE' ? 3 : 1;
    for (let i = 0; i < count; i++) {
      const p = c + (i - (count - 1) * 0.5) * 3.016;
      block(p, 4.201, 0.19, 2.261, 0.344, 2.738, lift ? stone : maple);
      for (let s of [-1, 1]) block(p + s * 0.461, 4.006, 0.239, 0.901, 0.113, 2.299, lift ? zinc : bronze);
      block(p, 3.973, 2.546, 0.389, 0.033, 0.192, ink);
      label('1', p, 3.943, 2.575, 0.121, 0.126, glowing);
    }
    if (span > 2.17) bench(x, 1.826, Math.min(span - 0.338, 3.951), lift ? lead : burgundy, oak);
    if (w > 11)
      for (let j = 0; j < 4; j++) {
        const q = 1.816 + 4.504 * j;
        stem(q, 1.176, 0.192, 3.876, 0.238, bronze, 12);
        stem(q, 1.176, 2.208, 0.667, 0.24, lamp, 14);
      }
    return;
  }
  throw Error('Missing north foyer ' + key);
}
const milkTone = new M(0xe1d9cb, 0.317);

function movement(key, w, h, x, span) {
  const sport = key === 'CHAMPION TAEKWONDO';
  const bike = key === 'SPINCO' || key === 'TOTUM';
  const c = w * 0.5;
  if (sport) {
    for (let j = 0; j < 6; j++)
      for (let k = 0; k < 4; k++)
        block(c - 3.721 + j * 1.463, 0.863 + k * 0.972, 0.193, 1.441, 0.95, 0.039, j + k === 5 ? ruby : cobalt);
    for (let u of [1.439, w - 1.52]) {
      stem(u, 1.797, 2.108, 1.722, 0.029, iron);
      stem(u, 1.797, 0.778, 1.334, 0.262, black, 14);
      stem(u, 1.797, 1.667, 0.142, 0.265, ruby, 14);
    }
    for (let k = 0; k < 5; k++)
      block(c, 4.722, 1.081 + k * 0.212, 2.864, 0.103, 0.128, [cream, gold, sky, ruby, ink][k]);
    return;
  }
  if (bike) {
    const n = key === 'TOTUM' ? 5 : 3;
    for (let j = 0; j < n; j++) {
      const q = x + (j - (n - 1) * 0.5) * 1.721;
      for (let s of [-1, 1]) block(q + s * 0.516, 1.294, 0.193, 0.084, 0.629, 0.071, iron);
      block(q, 1.294, 0.241, 1.195, 0.085, 0.091, black);
      disk(q - 0.306, 1.251, 0.687, 0.34, ink, 18);
      disk(q - 0.306, 1.207, 0.687, 0.28, ash, 18);
      disk(q - 0.306, 1.172, 0.687, 0.188, key === 'SPINCO' ? black : teal, 16);
      for (let d of [-1, 1]) rod(v(q + 0.154, 1.258, 0.637), v(q + d * 0.496, 1.239, 1.297), 0.049, zinc, 6);
      block(q + 0.466, 1.245, 1.297, 0.241, 0.268, 0.082, iron);
      block(q - 0.443, 1.264, 1.327, 0.168, 0.539, 0.064, zinc);
      block(q + 0.117, 1.151, 0.494, 0.163, 0.116, 0.047, ink);
    }
    block(x, 3.017, 1.572, Math.min(4.812, span), 0.209, 0.908, ink);
    label(key, x, 2.89, 1.864, 3.461, 0.352, glowing);
    return;
  }
  if (key === '889 YOGA' || key === 'STUDIO3' || key === 'STRETCH WELL') {
    for (let k = 0; k < 4; k++) {
      const u = x + (k - 1.5) * 0.359;
      stem(u, 1.572, 0.192, 0.98 + k * 0.105, 0.146, [teal, fern, violet, sky][k]);
      stem(u, 1.572, 0.71, 0.082, 0.15, linen);
    }
    cubbies(x, 3.827, 0.224, 4, 3, Math.min(2.676, span), 0.44, pine, [cream, linen, pine]);
    return;
  }
  const n = key === 'FUSION' ? 2 : 4;
  for (let j = 0; j < n; j++) {
    const u = x + (j - (n - 1) * 0.5) * 0.939;
    const y = 1.526;
    for (let s of [-1, 1]) block(u + 0.283 * s, y, 0.195, 0.087, 1.916, 0.129, iron);
    block(u, y, 0.241, 0.543, 1.814, 0.092, slate);
    for (let s of [-1, 1]) rod(v(u + 0.274 * s, 2.113, 0.267), v(u + 0.274 * s, 1.776, 1.466), 0.034, zinc, 6);
    block(u, 1.798, 1.309, 0.717, 0.247, 0.191, ink);
    block(u, 1.641, 1.399, 0.244, 0.089, 0.092, teal);
  }
}
function foyer(key, w, h, x, span) {
  const bank = key === 'TD' || key === 'EFFORT TRUST',
    boxoffice = key === 'JACKMAN PERFORMANCE CENTRE';
  const m = bank ? (key === 'TD' ? fern : cobalt) : burgundy;
  const p = boxoffice ? w * 0.79 : w * 0.723;
  block(p, 3.412, 0.191, 3.728, 0.992, 0.973, m);
  block(p, 3.412, 1.164, 3.811, 1.045, 0.077, cream);
  for (let j = 0; j <= 3; j++) block(p - 1.785 + j * 1.19, 3.047, 1.243, 0.033, 0.061, 1.543, pewter);
  panel(p - 1.778, p + 1.778, 3.052, 1.512, 2.781, glazing(-7));
  block(p, 3.051, 2.773, 3.65, 0.116, 0.166, m);
  for (let j = 0; j < 3; j++) label(String(j + 1), p + (j - 1) * 1.179, 2.967, 2.797, 0.152, 0.118, cream);
  const q = w * 0.196,
    len = bank ? Math.min(w * 0.319, 4.762) : 2.944;
  bench(q, 1.619, len, m, iron);
  if (bank) {
    for (let u of [q - 0.873, q + 0.843]) {
      block(u, 3.822, 0.187, 1.483, 0.507, 2.414, pewter);
      block(u, 3.516, 0.825, 1.172, 0.209, 0.143, ink);
      block(u, 3.496, 1.083, 0.718, 0.192, 0.523, m);
      block(u, 3.527, 1.967, 1.139, 0.144, 0.311, m);
      label(key, u, 3.441, 2.034, 1.014, 0.132, snow);
    }
    if (key === 'EFFORT TRUST')
      for (let s of [-1, 1])
        B(w / 2 + s * w * 0.302 - 3.84, -0.278, 2.734, w / 2 + s * w * 0.302 + 3.84, -0.119, 3.067, cobalt);
  } else {
    for (let j = 0; j < 3; j++) {
      const u = q + (j - 1) * 1.147;
      block(u, 2.887, 0.72, 0.998, 0.156, 1.923, black);
      block(u, 2.772, 0.796, 0.843, 0.088, 1.76, [teal, apricot, violet][j]);
      disk(u, 2.707, 1.802, 0.326, cream, 16);
      for (let k = 0; k < 3; k++) block(u, 2.726, 0.948 + k * 0.13, 0.573, 0.014, 0.041, snow);
    }
  }
}
function study(key, w, h, x, span) {
  const bg = teal,
    q = w * 0.654;
  conference(q, 1.873, Math.min(w * 0.541, 3.951), bg);
  block(q, 4.166, 1.176, 3.87, 0.36, 1.811, iron);
  block(q, 3.974, 1.253, 3.714, 0.041, 1.659, bg);
  label(key, q, 3.941, 2.225, 3.419, 0.181, glowing);
  for (let j = 0; j < 7; j++)
    block(q - 0.966 + j * 0.308, 3.898, 1.582, 0.216, 0.062, 0.32, [ruby, sky, cream, gold][j % 4]);
  catalogue(w * 0.167, 1.39, 0.213, 1.816, [teal, cobalt, burgundy]);
}
export function customDesk(key, w, h, x, span) {
  switch (key) {
    case 'JUNO VETERINARY':
      return greenRoom(w);
    case 'MATHNASIUM':
      return mathematics(w);
    case 'TIRE BITER':
    case 'DEBONAIR DOGS':
    case 'DOGFATHER & CO':
      return dogShop(key, w, x, span);
    case 'LANGUAGE STUDIES INTERNATIONAL':
      return study(key, w, h, x, span);
    case 'JACKMAN PERFORMANCE CENTRE':
    case 'TD':
    case 'EFFORT TRUST':
      return foyer(key, w, h, x, span);
    case 'TORONTO ISLAMIC CENTRE':
      for (let s of [-1, 1]) cubbies(w * 0.5 + s * w * 0.314, 2.39, 0.219, 8, 4, 4.026, 0.346, oak, [cream, linen]);
      for (let j = 0; j < 4; j++) B(1.143, 1.319 + j * 0.833, 0.208, w - 1.165, 2.107 + j * 0.833, 0.221, fern);
      return;
    case 'SPINCO':
    case 'TOTUM':
    case 'FUSION':
    case 'STRETCH WELL':
    case '889 YOGA':
    case 'STUDIO3':
    case 'ULTIMATE ATHLETICS':
    case 'CHAMPION TAEKWONDO':
      return movement(key, w, h, x, span);
    default:
      if (/DENTAL|HEARING|CLINIC| MD/.test(key)) return clinic(key, w, x, span);
      return workroom(key, w, x, span);
  }
}
// 53 @129–132. Slatted folding chairs, three-legged low table and a red
// illustrated pavement board. The small Apple-like disk is a repair window
// ornament, not an extra tenant.
export function baxter(id, w) {
  if (id === 917) {
    for (const [q, y] of [
      [0.681, -0.694],
      [w - 0.618, -0.637],
    ]) {
      for (let k = -2; k <= 2; k++) block(q, y + 0.081 * k, 0.611, 0.44, 0.066, 0.042, pine);
      for (let side of [-1, 1]) {
        for (let t of [-1, 1])
          rod(v(q + side * 0.196, y + 0.18 * t, 0.195), v(q + side * 0.196, y - 0.181 * t, 0.618), 0.016, ink, 5);
        rod(v(q + side * 0.196, y + 0.153, 0.58), v(q + side * 0.197, y + 0.251, 1.116), 0.017, ink, 5);
      }
      block(q, y + 0.226, 0.996, 0.484, 0.066, 0.112, pine);
    }
    stem(w - 1.276, -0.719, 0.629, 0.068, 0.246, black, 16);
    for (let j = 0; j < 3; j++) {
      const a = j * 2.094;
      rod(
        v(w - 1.276, -0.719, 0.647),
        v(w - 1.276 + 0.168 * Math.cos(a), -0.719 + 0.163 * Math.sin(a), 0.187),
        0.019,
        black,
        5,
      );
    }
    block(0.824, 0.761, 0.213, 1.031, 0.784, 0.531, pine);
    for (let j = 0; j < 3; j++)
      stem(0.513 + 0.282 * j, 0.577, 0.758, 0.105, 0.118, [apricot, oak, cream][j], 10, 0.091);
    block(w - 0.741, 0.019, 1.554, 1.011, 0.036, 0.719, milkTone);
    block(w - 0.74, -0.009, 1.816, 0.754, 0.027, 0.046, ruby);
    label('COFFEE', w - 0.741, -0.032, 1.659, 0.639, 0.129, burgundy);
  }
  if (id === 919) {
    B(0.326, 0.051, 0.553, 1.281, 0.09, 1.537, cream);
    label('WE FIX', 0.806, 0.029, 1.289, 0.68, 0.138, cobalt);
    label('COMPUTERS', 0.807, 0.026, 1.062, 0.835, 0.092, cobalt);
    label('& CELL PHONES', 0.806, 0.021, 0.914, 0.852, 0.084, cobalt);
    for (let j = 0; j < 4; j++) disk(0.479 + 0.216 * j, 0.024, 0.717, 0.078, [sky, ruby, fern, gold][j]);
    for (let s of [-1, 1]) disk(w - 0.796 + s * 0.093, 0.042, 0.854, 0.193, milkTone, 14);
    rod(v(w - 0.786, 0.043, 1.023), v(w - 0.699, 0.043, 1.21), 0.037, cream, 7, 0.063);
  }
}
