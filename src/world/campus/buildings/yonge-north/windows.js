import { laneWalls } from './lane-walls.js';
import { roxborough } from './roxborough.js';
import { sandwichShop, passage, fascia, upperWing, southReturn, shoppingRoof, pinkWing } from './memphis.js';
import { oxford, office } from './oxford.js';
import { arcade } from './ridpath.js';
import { yorkville, ridpath, showroom, pierce } from './historic.js';
import { chancery } from './counters.js';
import { lettering } from '../yonge-letters.js';
const label = lettering(fallbackRun, false);
import { jackman } from './jackman.js';
import { roof, rear, lintel, collier, priceCourt, masonry } from './millwork.js';
import {
  B,
  emitter,
  M,
  X,
  Y,
  Z,
  v,
  place,
  group,
  rod,
  panel,
  quad,
  tri,
  lights,
  opening,
  arch,
  awning,
  canopy,
  flowers,
  rail,
  rect,
  terrace,
  perimeter,
  plant,
  grille,
  label as fallbackRun,
  oak,
  ash,
  brass,
  iron,
  stone,
  lead,
  cream,
  slate,
  chalk,
  ink,
  lamp,
  bronze,
  clay,
  claret,
  glazing,
  zinc,
  concrete,
  linen,
  fern,
  wine,
  red,
  pewter,
} from '../axis-north/fabric.js';
import {
  ribbon,
  vitrine,
  blade,
  casework,
  sneakers,
  glowing,
  black,
  cobalt,
  snow,
  copper,
  ruby,
} from '../bloor-mink/fittings.js';
import { frame } from './interiors.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import { memphisOutline, west, east, high, crescent, highOutline, northOutline } from './parcels.js';

const paint = {
  red: ruby,
  wine,
  green: fern,
  blue: cobalt,
  dark: ink,
  black,
  ink,
  bronze,
  brown: claret,
  silver: pewter,
  iron,
  ash,
  cream,
  pearl: chalk,
  lead,
  white: snow,
  gold: brass,
  lit: glowing,
};
const palette = {
  brick: clay,
  honey: new M(0xb18d61, 0.0215),
  sand: new M(0xb89d79, 0.0215),
  ashlar: stone,
  cream,
  pearl: chalk,
  slate,
  loft: concrete,
  rose: new M(0x934936, 0.0215),
  rust: new M(0x9e412d, 0.0215),
  arch: new M(0x9c5038, 0.0215),
  pair: new M(0x7c4035, 0.0215),
  ink: new M(0x444347, 0.0215),
  sage: new M(0xa09e88, 0.0215),
  milk: new M(0xc8c0ad, 0.0215),
  gable: clay,
  hip: new M(0xa7724e, 0.0215),
  twin: new M(0x9c4834, 0.0215),
  slab: ash,
};
const ceiling = {
  row: 3.93,
  corner: 4.32,
  stone: 4.16,
  mall: 4.94,
  bronze: 4.76,
  red: 4.98,
  diocese: 4.33,
  link: 4.11,
  terrace: 5.14,
  tile: 4.36,
  copper: 4.24,
  centre: 5.45,
  mirror: 4.08,
  jackman: 4.79,
  six: 4.05,
  service: 3.72,
  clinic: 4.51,
};
const spandrel = {
  red: claret,
  diocese: cream,
  bronze: bronze,
  link: linen,
  terrace: stone,
  tile: concrete,
  copper: copper,
  centre: pewter,
  mirror: iron,
  jackman: clay,
  mall: stone,
  exchange: ash,
  fold: pewter,
  milan: slate,
  tan: stone,
  silver: chalk,
};
const piers = {
  red: 0.27,
  diocese: 1.12,
  bronze: 0.54,
  link: 0.7,
  terrace: 0.29,
  tile: 0.84,
  copper: 1.17,
  centre: 0.33,
  mirror: 0.11,
  jackman: 1.03,
  mall: 0.72,
  exchange: 0.86,
  fold: 0.21,
  milan: 0.14,
  tan: 1.04,
  silver: 0.31,
};
const angled = new M(0x849299, 0.41);
function tower(w, b, h, n, type, i) {
  const u = type === 'fold' || type === 'milan',
    frame = type === 'red' ? bronze : iron;
  const count = Math.max(2, Math.round(w / (type === 'mirror' ? 3.37 : u ? 4.15 : type === 'tile' ? 5 : 6.15)));
  const step = w / count,
    m = spandrel[type] || stone;
  ribbon(
    w,
    b,
    h,
    n,
    count,
    u ? 2 : 3,
    m,
    frame,
    type === 'mirror' ? 0.19 : u ? 0.46 : type === 'exchange' ? 1.5 : 0.85,
    piers[type] || 0.32,
    0.25,
  );
  if (type === 'fold') {
    for (let k = 0; k < count; k++) {
      const x = k * step,
        at = (p, y, z) => v(x + step * p, y, z);
      for (let j = 0; j < n; j += 4) {
        const a = b + ((h - b) * j) / n,
          c = b + ((h - b) * Math.min(n, j + 4)) / n;
        const d = (k + j / 4) % 2 ? 0.56 : 0.25;
        quad(at(0.01, -0.105, a), at(0.23, -d, a), at(0.23, -0.46, c), at(0.01, -0.105, c), pewter);
        quad(at(0.23, -d, a), at(0.28, -0.11, a), at(0.28, -0.11, c), at(0.23, -0.46, c), angled);
      }
    }
  } else if (type === 'silver') {
    for (let k = 0; k <= count * 2; k++) {
      const x = (w * k) / (count * 2);
      B(x - 0.069, -0.295, b, x + 0.068, 0.19, h, pewter);
      B(x - 0.044, -0.323, b, x + 0.039, -0.25, h, snow);
    }
  } else if (type === 'milan' || type === 'copper' || (type === 'bronze' && i === 3)) {
    for (let j = 1; j < n; j++) {
      const z = b + ((h - b) * j) / n,
        a = i % 2 ? 0 : step * 0.58,
        r = w - (i % 2 ? step * 0.65 : 0);
      B(a, -1.32, z - 0.12, r, 0.13, z + 0.048, m === slate ? chalk : concrete);
      rail(a, r, -1.24, z + 0.058, 1.04, zinc, true);
      for (const x of [a, r]) B(x - 0.05, -1.26, z, x + 0.05, 0.02, z + 1.12, glazing(-8));
    }
  } else if (type === 'exchange') {
    for (let j = 1; j < count; j++) B(j * step - 0.36, -0.27, b, j * step + 0.36, 0.25, h, stone);
  } else if (type === 'red') {
    for (let j = 0; j < n; j++)
      B(-0.05, -0.12, b + ((h - b) * j) / n, w + 0.05, 0.12, b + ((h - b) * j) / n + 0.23, clay);
  }
}
function valance(w, z, m, other, d) {
  awning(0.09, w - 0.09, -0.07, z, d, m);
  for (let j = 0.12; j < w - 0.36; j += 0.342) {
    quad(
      v(j, -d - 0.098, z + 0.007),
      v(j + 0.172, -d - 0.098, z + 0.007),
      v(j + 0.172, -0.092, z + 0.48),
      v(j, -0.092, z + 0.48),
      other,
    );
    B(j, -d - 0.114, z - 0.22, j + 0.172, -d - 0.089, z + 0.003, other);
  }
}
function fittings(w, h, id, name, kind, m, tint, n, entry, style) {
  const c = w * 0.5,
    e = 0.175 + ((entry + 0.5) * (w - 0.35)) / n,
    k = e < c ? w * 0.79 : w * 0.21;
  if (style === 'suite') {
    const sign = id === 1232 ? 'SUITE 3' : id === 1256 ? 'MAIN FLOOR' : String(id);
    B(k - 0.712, -0.181, 1.226, k + 0.714, 0.059, 1.943, bronze);
    B(k - 0.683, -0.204, 1.262, k + 0.68, -0.137, 1.902, cream);
    label(name, k, -0.22, 1.619, 1.25, 0.097, ink);
    label(sign, k, -0.222, 1.402, 0.95, 0.091, bronze);
  }
  if (style === 'spark') {
    // 53 @128–130. Flat black fascia, washed brick, basket wall.
    const darkRed = new M(0x9c3729, 0.0214);
    rod(v(0.299, -0.196, h - 0.36), v(0.299, -0.229, h - 0.36), 0.197, oak, 18);
    rod(v(0.299, -0.23, h - 0.36), v(0.299, -0.246, h - 0.36), 0.146, cream, 16);
    label('S', 0.299, -0.252, h - 0.423, 0.136, 0.16, bronze);
    B(w - 0.78, 0.61, 0.43, w - 0.44, 3.87, 3.14, chalk);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 3; j++) {
        const y = 1.048 + i * 0.541,
          z = 1.24 + j * 0.564 + 0.082 * (i % 2);
        const disk = (r, dx, m) => rod(v(w - 0.76 - dx, y, z), v(w - 0.83 - dx, y, z), r, m, 14);
        disk(0.23, 0.035, oak);
        disk(0.187, 0.062, (i + j) % 3 ? darkRed : cream);
        disk(0.135, 0.086, (i + j) % 2 ? bronze : clay);
        disk(0.071, 0.103, (i + j) % 2 ? red : cream);
        for (const s of [-1, 1])
          rod(v(w - 0.842, y - 0.163 * s, z + 0.133), v(w - 0.827, y, z + 0.301), 0.009, iron, 4);
      }
    for (const a of [0.12, w - 0.116]) {
      B(a - 0.073, -0.183, 2.62, a + 0.073, 0.041, 3.26, iron);
      B(a - 0.048, -0.211, 2.69, a + 0.048, -0.181, 3.19, lamp);
    }
    B(0.31, 0.026, 0.93, 1.31, 0.061, 1.41, cream);
    label('COFFEE', 0.81, 0.012, 1.178, 0.768, 0.112, ink);
  }
  if (style === 'seahorse') {
    // Two-sided blue and white disk seen obliquely from the sidewalk.
    const enamel = new M(0x164281, 0.328),
      scarlet = new M(0x8a2d36, 0.328);
    for (const x of [w - 0.241, w * 0.36]) {
      B(x - 0.126, -0.221, 0.194, x + 0.114, 0.025, h - 0.714, scarlet);
      B(x - 0.082, -0.25, 0.381, x + 0.062, -0.217, h - 0.72, claret);
    }
    B(w * 0.36, -0.17, 0.184, w - 0.19, 0.152, 0.729, scarlet);
    for (const z of [0.39, 0.67, h - 0.71, h - 0.06])
      B(w * 0.36 - 0.073, -0.263, z, w - 0.09, 0.121, z + 0.066, scarlet);
    const x = w - 0.31,
      mid = h - 0.51;
    rod(v(x, -0.09, mid), v(x, -0.92, mid), 0.041, bronze, 6);
    rod(v(x - 0.102, -0.841, mid), v(x + 0.102, -0.841, mid), 0.425, bronze, 24);
    const pts = [
      [0.15, 0.111],
      [0.064, 0.197],
      [-0.038, 0.201],
      [-0.104, 0.149],
      [-0.089, 0.069],
      [0.028, 0.004],
      [0.077, -0.084],
      [0.031, -0.164],
      [-0.043, -0.18],
      [-0.086, -0.122],
      [-0.059, -0.069],
      [-0.022, -0.082],
    ];
    for (const s of [-1, 1]) {
      const p = (u, z, d) => v(x + s * d, -0.841 + u * s, mid + z);
      rod(p(0, 0, 0.102), p(0, 0, 0.12), 0.414, enamel, 24);
      rod(p(0, 0, 0.119), p(0, 0, 0.124), 0.366, chalk, 24);
      rod(p(0, 0, 0.125), p(0, 0, 0.129), 0.349, enamel, 24);
      for (let i = 1; i < pts.length; i++)
        rod(p(...pts[i - 1], 0.136), p(...pts[i], 0.136), 0.032 - i * 0.0017, chalk, 6);
      for (let j = 0; j < 4; j++)
        rod(p(-0.093, 0.124 - j * 0.024, 0.14), p(-0.166, 0.134 - j * 0.037, 0.14), 0.014, chalk, 4);
      rod(p(0.014, 0.178, 0.142), p(0.014, 0.178, 0.151), 0.052, chalk, 10);
      rod(p(0.017, 0.19, 0.15), p(0.017, 0.19, 0.171), 0.013, enamel, 5);
    }
    B(w - 1.28, 0.611, 0.21, w - 0.34, 4.46, 1.22, fern);
    B(w - 1.36, 0.55, 1.21, w - 0.26, 4.57, 1.31, cream);
    for (let k = 0; k < 10; k++) {
      const u = w - 0.97 + 0.14 * Math.sin(k);
      rod(v(u, 1.2 + 0.211 * k, 1.31), v(u, 1.2 + 0.211 * k, 1.38), 0.117, linen, 6, 0.038);
    }
    for (let i = 0; i < 3; i++) {
      const y = 1.04 + i * 1.18;
      rod(v(0.79, y, 2.131), v(0.79, y, h - 0.8), 0.014, brass, 5);
      rod(v(0.79, y, 2.11), v(0.79, y, 2.32), 0.147, lamp, 9, 0.09);
    }
  }
  if (style === 'upstairs') {
    // The lounge occupies the floor above Paul Hahn, with a narrow
    // street door only. Use a modest plaque rather than a full fascia.
    const pink = new M(0xef7695, 1.24);
    B(0.053, -0.18, 0.16, w - 0.04, 0.01, h - 0.1, bronze);
    B(0.22, -0.206, 0.17, 1.41, -0.17, 2.77, ink);
    panel(0.37, 1.24, -0.223, 1.13, 2.59, glazing(-7));
    B(1.29, -0.284, 1.01, 1.32, -0.198, 1.41, brass);
    B(1.49, -0.234, 1.49, 2.63, -0.195, 1.96, brass);
    label(name, 2.06, -0.24, 1.711, 1.018, 0.139, ink);
    label('2ND FLOOR', 2.06, -0.24, 1.544, 0.894, 0.088, ink);
    label('1060', 0.81, -0.204, 2.949, 0.699, 0.168, cream);
    const h1 = h + 1.12;
    panel(0.41, w - 0.41, 0.73, h1, h + 4.09, claret);
    for (let j = 0; j < 4; j++) {
      const z = h1 + j * 0.413;
      B(0.57, 0.617, z, w - 0.57, 0.751, z + 0.059, oak);
      for (let i = 0; i < 12; i++) {
        const x = 0.73 + i * 0.16;
        rod(v(x, 0.661, z + 0.05), v(x, 0.661, z + 0.278), 0.048, [brass, clay, bronze][(j + i) % 3], 6);
        rod(v(x, 0.661, z + 0.278), v(x, 0.661, z + 0.36), 0.021, zinc, 5);
      }
    }
    B(0.55, 0.48, h + 3.64, w - 0.53, 0.54, h + 3.705, pink);
    emitter(v(w * 0.48, 0.14, h + 2.37), 4.97, 31, 0xff6389, 2);
  }
  // Folded glass, triangular gussets and trusses above the 890 entrance.
  if (name === '890') {
    for (let j = 0; j < 4; j++) {
      const x0 = (w * j) / 4,
        x1 = x0 + w / 8,
        x2 = x0 + w / 4;
      for (const u of [x0, x2]) {
        const a = v(u, 0, 4.16),
          b = v(x1, 0, 4.89),
          d = v(x1, -2.48, 4.89),
          e = v(u, -2.48, 4.16);
        quad(a, b, d, e, glazing(-8));
        rod(a, e, 0.058, zinc, 6);
        rod(e, d, 0.043, zinc, 6);
        rod(e, v(u, 0, 3.31), 0.034, zinc, 5);
        rod(v(u, 0, 6.32), v(u, -2.03, 4.16), 0.021, iron, 5);
      }
      rod(v(x1, 0, 4.89), v(x1, -2.48, 4.89), 0.037, zinc, 6);
    }
    for (let j = 0; j <= 7; j++) B(0, -0.27 * j, 4.04, w, 0.047 - 0.27 * j, 4.14, zinc);
  }
  if (style === 'sun') {
    for (const x of [w * 0.56, w * 0.83]) {
      rod(v(x, -1.46, 0.19), v(x, -1.46, 2.89), 0.049, zinc, 7);
      rod(v(x, -1.46, 2.42), v(x, -1.46, 2.48), 1.21, ruby, 8);
      rod(v(x, -1.46, 2.48), v(x, -1.46, 2.86), 1.21, ruby, 8, 0.086);
      rod(v(x, -1.46, 0.19), v(x, -1.46, 0.32), 0.33, iron, 9);
    }
  }
  if (style === 'board') {
    for (let u = 0; u < w; u += 1.18) {
      const r = Math.min(u + 1.18, w);
      B(u, -0.14, -0.2, r, 0.16, 3.64, u < 2.4 ? linen : oak);
      for (const z of [0.46, 2.45, 3.21]) rod(v(u + 0.05, -0.172, z), v(u + 0.05, -0.134, z), 0.023, iron, 5);
    }
    return;
  }
  if (style === 'louvre') {
    for (let j = 0.08; j < w; j += 0.22) B(j, -0.134, 0.21, j + 0.083, 0.23, h, oak);
  }

  if (style === 'awning' || style === 'harvest') {
    awning(0.052, w - 0.052, -0.083, h - 1.025, 1.07, m);
    label(name, c, -1.207, h - 1.216, w * 0.82, 0.159, tint);
  } else if (style === 'flowers' || style === 'stripe' || style === 'quanto') {
    if (style === 'quanto') {
      awning(0.064, w - 0.064, -0.121, h - 1.196, 0.714, black);
      for (let j = 0.126; j < w - 0.2; j += 0.211) B(j, -0.877, h - 1.39, j + 0.057, -0.852, h - 1.195, cream);
    } else valance(w, h - 1.137, m, cream, 0.79);
    if (style !== 'stripe')
      for (let i = 0; i < 4; i++) flowers(k + (i - 1.5) * 0.29, -0.49, 0.67 + 0.074 * i, [cream, red, wine, fern][i]);
  } else if (style === 'glass') canopy(0.03, w - 0.03, -0.063, h - 1.01, 1.53, iron);
  else if (style === 'blade' || style === 'rebel')
    blade(
      k,
      h - 0.69,
      style === 'rebel' ? 'RH' : name.replaceAll("'", '').replaceAll('&', 'AND'),
      1.04,
      style === 'rebel' ? brass : m,
      style === 'rebel' ? black : tint,
    );
  if (style === 'bank') {
    B(0.26, -0.316, 0.18, 2, 0.12, 2.27, m);
    B(0.39, -0.397, 0.21, 1.87, -0.308, 1.99, zinc);
    panel(0.65, 1.65, -0.402, 1, 1.74, cobalt);
    B(0.71, -0.59, 0.83, 1.67, -0.36, 0.95, iron);
  } else if (style === 'rebel') {
    for (let i = 0.19; i < w - 0.52; i += 0.31) {
      for (const d of [-1, 1]) rod(v(i, 0.024, 2.74), v(i + 0.29, 0.024, 2.74 + d * 0.32), 0.012, brass, 4);
    }
    flowers(w - 0.4, -0.44, 1.14, fern);
  } else if (style === 'putti') {
    for (let j = 0; j < 3; j++) {
      const x = k + (j - 1) * 0.54;
      rod(v(x, 1.47, 2.84), v(x, 1.47, h - 0.1), 0.019, brass, 5);
      for (let f = 0; f < 7; f++) {
        const a = (Math.PI * f) / 3.5,
          q = v(x + 0.253 * Math.cos(a), 1.47 + 0.253 * Math.sin(a), 2.49);
        rod(q, v(x, 1.47, 2.93), 0.021, brass, 5);
        rod(q, q.add(Z.scale(0.16)), 0.029, lamp, 7);
      }
    }
  } else if (style === 'piano') {
    B(0.47, 0.69, 0.47, 2.31, 1.55, 1.57, black);
    for (let i = 0; i < 43; i++) {
      const x = 0.51 + i * 0.041;
      B(x, 0.39, 0.89, x + 0.04, 0.72, 0.94, snow);
      if (i % 7 !== 2 && i % 7 !== 6) B(x + 0.029, 0.55, 0.94, x + 0.053, 0.72, 0.976, black);
    }
  } else if (style === 'boxcar') {
    blade(0.19, h - 0.51, 'BOXCAR', 0.97, black, glowing);
    for (let i = 0; i < 3; i++) {
      const x = 0.6 + i * 0.73;
      B(0.21, -0.25, 0.21 + i * 0.116, w * 0.66, 0.26, 0.32 + i * 0.116, oak);
      rod(v(x, 1.29, h - 0.13), v(x, 1.29, 2.51), 0.015, black, 5);
      rod(v(x, 1.29, 2.49), v(x, 1.29, 2.34), 0.074, iron, 12, 0.189);
      rod(v(x, 1.29, 2.35), v(x, 1.29, 2.29), 0.074, lamp, 8);
    }
    B(0.21, 0.012, 1.15, w * 0.67, 0.51, 1.24, oak);
  } else if (style === 'shoe') {
    for (let j = 0; j < 3; j++) {
      B(k - 0.52, 0.43, 0.61 + j * 0.47, k + 0.52, 1.03, 0.653 + j * 0.47, pewter);
      sneakers(k, 0.62, 0.654 + j * 0.47, [red, blueShoe, ink][j]);
    }
  } else if (style === 'harvest') {
    for (let j = 0; j < 6; j++) {
      const x = k - 1 + j * 0.38;
      B(x, -0.5, 0.19, x + 0.36, 0.13, 0.74, oak);
      for (let a = 0; a < 4; a++)
        rod(
          v(x + 0.064 + a * 0.073, -0.29, 0.746),
          v(x + 0.064 + a * 0.073, -0.29, 0.838),
          0.071,
          [red, fern, brass, greenFruit][(j + a) % 4],
          6,
        );
    }
  } else if (style === 'mamma') {
    B(w - 0.41, -0.51, h - 0.32, w - 0.09, 0.12, h + 2.37, ruby);
    for (const s of [-1, 1])
      place(v(w - 0.247, 0, 0), Y.scale(s), () => {
        for (let j = 0; j < 6; j++) label('MAMMAS'[j], -0.21 * s, -0.245, h + 1.92 - 0.36 * j, 0.28, 0.28, glowing);
      });
    label('CIMT', c, -0.16, h + 2, w * 0.83, 0.54, cobalt);
  } else if (style === 'patio') {
    const timber = style === 'patio' ? oak : snow;
    for (let j = 0; j < 7; j++) B(0.12, -1.24, 0.23 + j * 0.133, w * 0.65, -1.16, 0.35 + j * 0.133, timber);
    for (const x of [0.14, w * 0.33, w * 0.65])
      B(x - 0.043, -1.28, 0.17, x + 0.045, -1.15, style === 'patio' ? 2.83 : 1.19, timber);
    if (style === 'patio') for (let x = 0.19; x < w * 0.65; x += 0.36) B(x, -1.28, 2.84, x + 0.081, 0.52, 2.96, oak);
  } else if (style === 'computers' || style === 'power') {
    label(style === 'power' ? 'PERSONAL TRAINING' : 'WE REPAIR', k, 0.104, 1.17, w * 0.35, 0.17, tint);
    panel(k - 0.74, k + 0.74, 0.119, 1.05, 1.51, m);
  }
}
const blueShoe = new M(0x447095, 0.27),
  greenFruit = new M(0xa2a238, 0.32);
function cornice(w, z, trim, m, ornate) {
  B(-0.02, -0.135, z - 0.52, w + 0.02, 0.079, z - 0.4, trim);
  B(-0.034, -0.236, z - 0.27, w + 0.034, 0.097, z - 0.11, m);
  B(-0.035, -0.291, z - 0.109, w + 0.035, 0.126, z + 0.024, trim);
  if (ornate) for (let j = 0.16; j < w - 0.11; j += 0.261) B(j, -0.189, z - 0.408, j + 0.109, -0.054, z - 0.24, trim);
}
function upstairs(w, z, h, style, facade, id) {
  const m = palette[style],
    trim = style === 'twin' ? m : ['ink', 'slate', 'loft'].includes(style) ? iron : style === 'rose' ? clay : cream;
  const n = style === 'twin' ? 2 : Math.max(1, Math.round((h - z) / 3.94));
  const count =
    style === 'twin'
      ? 2
      : style === 'hip'
        ? Math.round(w / 2.31)
        : Math.max(
            1,
            Math.round(w / (['pair', 'rose', 'sand'].includes(style) ? 2.12 : style === 'loft' ? 3.81 : 2.68)),
          );
  const s = w / count,
    dh = (h - z) / n;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < count; j++) {
      const a = s * j,
        b = s * (j + 1),
        c = (a + b) / 2;
      const base = z + i * dh,
        top = base + dh,
        t = top - (i === n - 1 ? 0.68 : 0.41),
        q = base + dh * (style === 'loft' ? 0.135 : 0.212),
        wid = s * (style === 'loft' ? 0.88 : style === 'ashlar' ? 0.53 : style === 'gable' ? 0.48 : 0.64);
      const round =
        style === 'arch' || style === 'pair' || style === 'hip' || (style === 'twin' && i === 1) || style === 'rose';
      const span = round ? Math.min(wid, (t - q) * 1.22) : wid;
      panel(a, c - span / 2, 0, base, top, m);
      panel(c + span / 2, b, 0, base, top, m);
      panel(c - span / 2, c + span / 2, 0, base, q, m);
      opening(c, 0, q, t, span, top, m, trim, round, span > 2 ? 3 : 2, i * 7 + j);
      lintel(id, style, c, span, q, t, i, trim);
      for (const x of [a + 0.04, b - 0.04])
        if (style === 'ashlar' || style === 'twin' || style === 'arch')
          B(x - 0.044, -0.078, base, x + 0.044, 0.05, top, m);
      if (style === 'twin' || style === 'rose') {
        for (let l = 0; l < 9; l++) {
          const u = c + ((l - 4) * span) / 8;
          B(u - 0.071, -0.067, z + 0.086, u + 0.071, 0.01, z + 0.229, claret);
        }
      }
    }
  cornice(w, h, trim, m, style !== 'loft');
  masonry(id, w, z, h);
  if (style === 'gable' || (facade === 'corner' && style === 'honey')) {
    const c = w * 0.5;
    quad(v(0, -0.06, h), v(w, -0.06, h), v(c, -0.06, h + 1.54), v(c, -0.06, h + 1.54), m);
    for (const x of [0, w]) rod(v(x, -0.131, h), v(c, -0.131, h + 1.54), 0.139, trim, 4);
  }
}
// 1 Baxter, 909–927 Yonge. Film 53, 120–151s: buff brick, charcoal
// shop heads and wall boxes. The high glazing and railings are inferred
// from the 909 property prospectus. Mullion positions are approximate.
function baxterFront(w, z, h, id) {
  const buff = new M(0xd5c5ab, 0.0212);
  const spans = {
    909: [[.42,3.24,3],[4.09,7.46,2],[8.13,10.18,2],[10.81,13.31,2],[14.02,15.56,1]],
    913: [[.28,2.08,2],[2.65,5.74,3]],
    917: [[.52,4.22,3]], 919: [[.37,1.83,1],[2.27,4.84,2]],
    921: [[.24,1.87,1],[2.31,5.39,3]], 925: w<3 ? [[.42,2.04,1]] : [[.41,3.96,3]],
    927: [[.39,3.49,3],[4.54,6.04,1],[6.47,8.57,2]],
  }[id];
  const mid=(h+z)*.5, deck = {909:1,913:1,921:1,925:0,927:0}[id];
  for (let level=0;level<2;level++) {
    const lower=level?mid:z, upper=level?h:mid;
    let x=0;
    for(let i=0;i<spans.length;i++){
      const [a,b,n]=spans[i], balcony=i===deck, full=balcony || id===917;
      const sill=lower+(full?.208:.923), head=upper-(level?.842:.532);
      panel(x,a,0,lower,upper,buff);
      panel(a,b,0,lower,sill,buff);
      panel(a,b,0,head,upper,buff);
      lights(a,b,sill,head,n,ink,.034,1.589);
      for(const u of [a,b])B(u-.044,-.029,sill,u+.044,.176,head,ink);
      for(const t of [sill,head])B(a-.043,-.086,t-.05,b+.043,.186,t+.035,bronze);
      for(let j=1;j<n;j++){
        const u=a+(b-a)*j/n;
        B(u-.021,.007,sill,u+.021,.141,head,ink);
      }
      if (balcony) {
        B(a-.17,-.929,lower+.016,b+.17,.139,sill-.034,concrete);
        B(a-.177,-.969,sill-.102,b+.177,-.92,sill-.014,iron);
        rail(a-.106,b+.106,-.895,sill,1.061,ink,true);
        for(const u of [a-.106,b+.106]){
          B(u-.023,-.927,sill+1.027,u+.023,.019,sill+1.079,ink);
          B(u-.025,-.923,sill,u+.025,.02,sill+1.012,glazing(-7));
        }
      } else B(a-.098,-.184,sill-.154,b+.098,.163,sill-.051,stone);
      if(!full && (level+i)%2)for(let j=0;j<6;j++)
        B(a+.095,.318,head-.128-j*.091,b-.092,.398,head-.086-j*.091,linen);
      x=b;
    }
    panel(x,w,0,lower,upper,buff);
  }
  for(const t of [h-.368,h-.259,h-.144])B(0,-.084,t,w,.012,t+.063,buff);
  B(0,-.138,h-.079,w,.176,h+.031,zinc);
}

function building([oid, x, a, b, r, h, type, units], side) {
  group(
    '央街北段 · Yonge ' +
      units
        .map((q) => q[1])
        .filter((v, i, A) => i === A.indexOf(v))
        .join(' / ') +
      ' · ' +
      oid,
  );
  const mid = rise((a + b) / 2),
    d = Math.abs(x - r),
    W = b - a;
  if (oid === 176701) return place(v(x, b, mid), Y.scale(-1), () => roxborough(W, d, mid, b));
  if (oid === 359133) return place(v(0, 0, mid), X, () => oxford(northOutline([oid, x, a, b, r]), a < 1080));
  if (oid === 358914) return place(v(0, 0, mid), X, () => pierce(northOutline([oid, x, a, b, r]), h));
  let k = a;
  for (const [t, id, name, kind, style, n, entry, material, letter, detail] of units) {
    const w = t - k,
      base = rise((k + t) / 2),
      top = mid + h - base;
    const z = Math.min(top - 0.09, ceiling[type]),
      m = paint[material],
      tint = paint[letter],
      skin = palette[style];
    place(v(x, side === 1 ? k : t, base), Y.scale(side), () => {
      B(0, -0.028, -1.53, w, d, 0.184, stone);
      if (id === 932) return sandwichShop(w, top);
      if (id === 938) return passage(w, top);
      if (id === 906) {
        arcade(w, top);
        return ridpath(w, top);
      }
      if (id === 1155) return chancery(w, z);
      if (id === 1140) return showroom(w, top);
      if (type === 'service') grille(0.03, w - 0.03, 0, 0.19, h, lead);
      else frame(w, z, id, name, kind, m, n, entry, detail);
      if (name && detail !== 'upstairs' && ![838,840,850,852,913,927,1225].includes(id)) {
        emitter(v(w * 0.5, 0.39, z - 1.23), 6, kind === 'diner' ? 39 : 28, kind === 'diner' ? 0xffcb91 : 0xffefc8, 2);
        const tall = detail === 'letters' || detail === 'bank',
          project = detail === 'blade' ? 0.27 : detail === 'awning' ? 0.076 : 0.164;
        B(0.049, -project, z - 0.734, w - 0.049, 0.098, z - 0.028, m);
        B(0.041, -project - 0.016, z - 0.081, w - 0.041, 0.126, z - 0.019, tall ? m : zinc);
        if (!['boxcar', 'awning', 'harvest', 'suite', 'gallery'].includes(detail) && id !== 909 && id !== 877 && id !== 881)
          label(
            name,
            w / 2 + (detail === 'spark' ? 0.18 : 0),
            -project - 0.025,
            z - (detail === 'quanto' ? 0.476 : tall ? 0.601 : 0.53),
            w * (detail === 'spark' ? 0.788 : 0.904),
            Math.min(detail === 'quanto' ? 0.274 : tall ? 0.482 : 0.342, ((w * 0.95) / name.length) * 1.73),
            id === 921 ? new M(0xe2efdc, .76) : tint,
            kind === 'diner' ? 0.117 : 0,
          );
        if (['quanto', 'boxcar', 'mamma', 'harvest', 'stripe', 'awning'].includes(detail))
          for (const dx of [0.203, 0.763]) {
            const u = w * dx;
            rod(v(u, 0, z - 0.121), v(u, -0.426, z + 0.047), 0.022, iron, 5);
            rod(v(u, -0.428, z + 0.045), v(u, -0.428, z - 0.083), 0.052, bronze, 6, 0.142);
            rod(v(u, -0.428, z - 0.082), v(u, -0.428, z - 0.111), 0.112, lamp, 9);
          }
      }
      if (detail === 'gallery') {
        // Film 53, 141.2 s. Narrow gallery door south of the tailor.
        for (let j=0;j<4;j++)
          B(.096+j*.052,-.22,z-.573+j*.046,.118+j*.052,-.171,z-.235,cream);
        label('THE AUTOMATED GROUP',.992,-.211,z-.489,1.217,.121,snow);
        B(1.641,-.226,z-.579,1.664,-.179,z-.266,pewter);
        label('GALLERY',1.916,-.247,z-.471,.339,.093,snow);
        B(.251,.296,.401,1.043,.537,2.224,ink);
        for (let j=0;j<4;j++)
          B(.326,.28, .592+j*.385,.976,.32,.842+j*.385,j%2?lead:slate);
      }
      fittings(w, z, id, name, kind, m, tint, n, entry, detail);
      if (id === 1073) {
        const m = new M(0xa08a66, 0.0215);
        panel(0, w, 0, z, top, m);
        for (const u of [0.823, w - 0.821]) {
          lights(u - 0.498, u + 0.498, 4.476, 7.612, 1, bronze, -0.301, 0.237);
          B(u - 0.606, -0.371, 4.351, u + 0.597, 0.093, 4.489, stone);
          B(u - 0.591, -0.353, 7.608, u + 0.597, 0.087, 7.795, cream);
        }
        for (let j = 0; j < 3; j++) {
          const u = (w * (j + 0.5)) / 3;
          lights(u - 0.627, u + 0.627, 9.026, 12.841, 2, bronze, -0.247, 0.193);
          B(u - 0.743, -0.279, 8.867, u + 0.754, 0.111, 9.043, stone);
        }
        for (const t of [8.097, 8.262, top - 0.536, top - 0.293]) B(0, -0.182, t, w, 0.035, t + 0.138, bronze);
        return;
      }

      if (oid === 359102) {
        fascia(w, id);
        return upperWing(w, top, id);
      }
      if (oid === 175542) return baxterFront(w,z,top,id);
      if (oid === 359448) return yorkville(w, z, top, id);
      if (style !== 'slab') {
        const cap = style === 'hip' ? 9.01 + mid - base : top;
        if (cap > z + 1.36) upstairs(w, z, cap, style, type, id);
        else panel(0, w, 0, z, cap, skin);
      }
      if (type === 'jackman' || id === 885) jackman(id, w, z);
    });
    k = t;
  }
  const ring = rect(Math.min(x, r), a, Math.max(x, r), b),
    front = side === 1 ? 1 : 3;
  place(v(0, 0, mid), X, () => {
    perimeter(ring, (w, i) => {
      if (i === front) {
        if (units[0][4] === 'slab') {
          const z = ceiling[type];
          if (h - z > 1) tower(w, z - 0.013, h, Math.max(1, Math.round((h - z) / 3.47)), type, i);
          else panel(0, w, 0, z - 0.03, h, ash);
        }
        return;
      }
      if (oid === 359102 && i === 0) return southReturn(w, h);
      if (type === 'six' && i === 2) return priceCourt(w);
      if (oid === 175813 && i === 0) return collier(w, h);
      if (i === (front + 2) % 4 && side === -1 && ['stone', 'row', 'corner', 'clinic'].includes(type) && h < 17)
        rear(w, h, oid, units);
      if (i === (front + 2) % 4 && side === 1 && ['stone', 'row', 'corner', 'clinic'].includes(type) && h < 17) {
        const unitsReversed = units
          .slice()
          .reverse()
          .map((u, j) => [a + b - (j === units.length - 1 ? a : units[units.length - 2 - j][0]), ...u.slice(1)]);
        rear(w, h, oid, unitsReversed);
      }
      const mat = spandrel[type] || palette[units[i === 2 ? units.length - 1 : 0][4]];
      B(0, 0, -1.52, w, 0.43, 0.49, stone);
      const n = Math.max(1, Math.round(h / 3.77));
      if (
        type === 'mall' ||
        type === 'mirror' ||
        type === 'tile' ||
        type === 'bronze' ||
        type === 'red' ||
        type === 'copper'
      )
        tower(w, 0.42, h, n, type, i);
      else {
        const count = Math.max(1, Math.floor(w / 4.63)),
          dx = w / count;
        for (let j = 0; j < count; j++) {
          const l = dx * j,
            r = l + dx,
            c = (l + r) / 2;
          for (let k = 0; k < n; k++) {
            const z = 0.46 + ((h - 0.46) * k) / n,
              t = 0.46 + ((h - 0.46) * (k + 1)) / n;
            if ((!j && i !== 1) || j === count - 1 || (!k && i === front + 2)) {
              panel(l, r, 0, z, t, mat);
              if (!k && i === 3 && j === 1) grille(c - 0.92, c + 0.92, -0.25, 0.63, 2.94, ash);
            } else {
              panel(l, c - 1.01, 0, z, t, mat);
              panel(c + 1.01, r, 0, z, t, mat);
              panel(c - 1.01, c + 1.01, 0, z, z + 0.82, mat);
              panel(c - 1.01, c + 1.01, 0, t - 0.46, t, mat);
              lights(c - 1.01, c + 1.01, z + 0.82, t - 0.46, 2, iron, 0);
              B(c - 1.12, -0.119, z + 0.71, c + 1.12, 0.23, z + 0.82, stone);
            }
          }
        }
        rod(v(w - 0.36, -0.13, 0.57), v(w - 0.36, -0.13, h - 0.31), 0.068, zinc, 6);
        for (let l = 0.79; l < h - 0.4; l += 2.21) B(w - 0.459, -0.207, l, w - 0.261, 0.046, l + 0.07, iron);
      }
    });
    if (oid === 359102) {
      terrace(memphisOutline(false), h, ash);
      return place(v(x, a), Y, () => shoppingRoof(W, d, h));
    }
    if (type === 'six') {
      const joint = 1769.34;
      terrace(rect(x, a, r, joint), h, iron);
      B(x, joint, 8.74, r, b, 9.03, clay);
      for (const u of [x, r])
        quad(v(u, joint, 9.03), v((x + r) / 2, joint, 12.47), v((x + r) / 2, b, 12.47), v(u, b, 9.03), slate);
      for (let t = a + 2; t < joint; t += 4.66) B(x + 2, t, h, x + 2.61, t + 0.72, h + 1.26, clay);
    } else if (oid === 359448) {
      // 852 has a raised, glazed end bay. The common flat roof stops
      // behind its gable instead of crossing the two top-floor windows.
      terrace(rect(r,a,x,808.5),h,ash);
      terrace(rect(r,808.5,x-5.13,b),h,ash);
    } else terrace(ring, h, ash);
    place(v(Math.max(x, r), a), Y, () => roof(oid, units, W, d, h, type));
  });
  laneWalls(oid, ring);
}
export function frontages() {
  cornerStores();
  adagio();
  west.forEach((p) => building(p, 1));
  east.forEach((p) => building(p, -1));
  for (const [oid, x, a, r, b, h, n, z, type] of high) {
    const ring = highOutline(oid, x, a, r, b),
      mid = rise((a + b) / 2);
    group('央街北段高层 · North Yonge ' + oid);
    place(v(0, 0, mid), X, () => {
      perimeter(ring, (w, i) => {
        if (oid === 359120) return office(w, 0.143, h, 19);
        if (oid === 359109 || oid === 359110) return pinkWing(w, h, oid === 359109 ? 11 : 12, i, oid === 359109);
        if (!z) B(0, 0, -1.26, w, 0.22, 0.47, stone);
        if ((oid === 358047 && w < 4.5) || (oid === 359148 && w < 2.18)) {
          B(0, 0, 0.44, w, 0.227, h, concrete);
          for (let j = 1; j < n; j++) {
            const z = 0.45 + ((h - 0.45) * j) / n;
            B(0, -0.077, z, w, 0.146, z + 0.128, stone);
          }
        } else tower(w, z ? z - 0.17 : 0.45, h, n, type, i);
      });
      terrace(ring, h, iron);
      plant(
        x + (r - x) * 0.35,
        a + (b - a) * 0.26,
        h + 0.02,
        (r - x) * 0.35,
        (b - a) * 0.43,
        Math.min(4, h * 0.063),
        pewter,
      );
    });
    laneWalls(oid, ring);
  }
}
// From the northbound approach the grocery fascia sits below a wood screen
// and the steep gable of the older brick upper floor.
function cornerStores() {
  group('新月路南立面 · Paris Grocery and Black Camel, 2–4 Crescent Road');
  place(v(0, 1415.47, rise(1415.47)), X, () => {
    const x = 1559.65,
      r = 1569.14;
    B(x, 0, -0.54, r, 8.69, 0.19, stone);
    B(x, 0, 3.48, r, 8.69, 3.75, ash);
    B(x, 6.48, 0.19, r, 8.69, 3.49, clay);
    for (const [a, b, id, name, n, e] of crescent) {
      const market = a === x,
        frame = market ? pewter : black;
      vitrine(a + 0.18, b - 0.18, 3.49, n, e, frame, 5.83, market ? cream : oak);
      for (const c of [a, b - 0.186]) B(c, -0.098, 0.18, c + 0.18, 0.65, 3.48, market ? linen : ink);
      B(a, -0.293, 2.69, b, 0.29, 3.73, market ? chalk : black);
      if (market) {
        label(name, (a + b) / 2, -0.314, 2.916, b - a - 0.29, 0.558, ruby);
        B(a + 0.13, -0.49, 2.57, b - 0.19, 0.21, 2.72, zinc);
        for (const q of [a + 0.59, a + 2.14, a + 3.68]) casework(q, 1.57, 1.24, 'food');
        for (let i = 0; i < 3; i++) {
          B(a + 1.54 + i * 1.22, 0.047, 0.81, a + 2.63 + i * 1.22, 0.088, 1.46, [fern, red, cream][i]);
          for (let k = 0; k < 3; k++)
            B(a + 1.67 + i * 1.22, 0.035, 0.93 + 0.138 * k, a + 2.44 + i * 1.22, 0.049, 0.998 + 0.138 * k, cream);
        }
      } else {
        // White camel on a projecting square panel and its black channel.
        for (const s of [1, -1]) {
          place(v(b - 0.05, -0.65, 3.26), Y.scale(s), () => {
            B(-0.49, 0, -0.46, 0.49, 0.063, 0.49, black);
            for (const [u, z, vv, t, d] of [
              [-0.22, 0.017, 0.17, -0.039, 0.122],
              [-0.19, 0.01, -0.32, 0.29, 0.048],
              [-0.31, 0.29, -0.42, 0.26, 0.044],
              [0.16, -0.04, 0.22, -0.31, 0.031],
              [-0.11, -0.06, -0.139, -0.31, 0.029],
              [0.021, 0.073, 0.069, 0.166, 0.091],
            ])
              rod(v(u * s, -0.022, z), v(vv * s, -0.022, t), d, cream, 6);
          });
        }
        B(a + 0.15, -0.32, 2.77, a + 1.12, -0.29, 3.68, cream);
        label(name, (a + b) / 2 + 0.51, -0.337, 3, b - a - 1.41, 0.262, chalk);
        B(a + 1.44, 0.68, 0.37, b - 0.31, 1.53, 1.31, oak);
        for (let j = 0; j < 3; j++) {
          rod(v(a + 1.41 + j * 0.89, 1.08, 3.12), v(a + 1.41 + j * 0.89, 1.08, 2.45), 0.031, iron, 6);
          rod(v(a + 1.41 + j * 0.89, 1.08, 2.44), v(a + 1.41 + j * 0.89, 1.08, 2.28), 0.057, lamp, 8, 0.162);
        }
        rail(a + 0.11, b, -1.38, 0.17, 1.06, iron);
      }
      emitter(v((a + b) / 2, 0.72, 2.42), 6.19, 40, 0xffe5b9, 2);
    }
    for (let u = x; u < r; u += 0.184) B(u, -0.24, 3.72, u + 0.13, 0.081, 5.18, oak);
    B(x, -0.31, 5.16, r, 0.22, 5.32, bronze);
    B(x, -0.02, 0.15, x + 0.18, 8.71, 3.67, linen);
    B(r - 0.18, 0, 0.17, r, 8.72, 3.67, linen);
    place(v(x, 8.69), Y.scale(-1), () => {
      for (let a = 0.18; a < 8; a += 2.67) {
        lights(a, a + 2.51, 0.68, 2.67, 3, zinc, -0.27, 0.22);
        B(a, -0.36, 0.54, a + 2.51, 0.04, 0.69, stone);
      }
      B(0.04, -0.31, 2.79, 8.67, 0.21, 3.71, chalk);
      label('PARIS GROCERY', 5.33, -0.36, 2.99, 5.41, 0.48, ruby);
    });
    const l = x + 0.13,
      m = l + 3.21,
      b = l + 6.42;
    B(l, 2.58, 3.73, b, 8.71, 6.69, claret);
    for (const a of [l + 0.6, l + 2.8, l + 4.69]) lights(a, a + 1.14, 4.46, 6.37, 2, bronze, 2.31, 0.2);
    for (const a of [l, b]) {
      quad(v(a, 2.25, 6.69), v(a, 8.72, 6.69), v(m, 8.72, 10.09), v(m, 2.25, 10.09), slate);
      quad(v(Math.min(a, m), 2.48, 6.69), v(Math.max(a, m), 2.48, 6.69), v(m, 2.48, 10.09), v(m, 2.48, 10.09), claret);
      rod(v(a, 2.25, 6.69), v(m, 2.25, 10.09), 0.14, ruby, 4);
    }
    lights(m - 0.65, m + 0.65, 7.02, 8.64, 2, bronze, 2.19, 0.22);
  });
}
function adagio() {
  group('央街771号 · Adagio, Asquith Avenue');
  // The south corner carries the retained short gabled building. The 26
  // storeys rise to the estimated 79m main roof. By-law 321-2020 allows
  // a further 6m for mechanical equipment, including vents and fans.
  const h = 79,
    ring = rect(1575.66, 716.52, 1599.8, 739.16),
    z = 7.39;
  perimeter(ring, (w, i) => {
    const floors = 24,
      pitch = (h - z) / floors;
    for (let j = 0; j < floors; j++) {
      const a = z + j * pitch,
        b = a + pitch;
      const bay = i === 3 ? w * 0.35 : i === 2 ? w * 0.57 : i === 0 ? w * 0.85 : w * 0.67;
      const start = i === 3 || i === 2 ? 0 : bay,
        end = start === 0 ? bay : w;
      const u = start === 0 ? bay : 0,
        r = start === 0 ? w : bay;
      B(0, -0.058, a, w, 0.73, a + 0.27, iron);
      lights(start, end, a + 0.26, b, Math.max(2, Math.round((end - start) / 1.67)), iron, 0);
      for (let k = start; k < end; k += 2.14) B(k - 0.061, -0.22, a, k + 0.07, 0.24, b, j < 5 ? ash : lead);
      lights(u, r, a + 0.26, b, Math.round((r - u) / 2.11), iron, 0.16);
      B(u, -1.31, a, r, 0.57, a + 0.28, chalk);
      rail(u + 0.04, r - 0.03, -1.25, a + 0.28, 1.05, pewter, true);
      for (const x of [u, r]) B(x - 0.014, -1.27, a + 0.29, x + 0.025, 0.1, a + 1.33, glazing(-7));
      if (j >= 5 && j % 2 === 0) B(bay - 0.36, -1.28, a, bay + 0.22, 0.43, b + pitch, chalk);
      if (j === 5) B(0, -1.613, a, w, 0.13, a + 0.33, chalk);
    }
    B(-0.11, -0.18, h - 0.14, w + 0.11, 0.56, h + 0.29, ash);
  });
  terrace(ring, h, iron);
  plant(1581.03, 721.93, h, 12.61, 12.18, 5.55, zinc);
  B(1564.81, 711, 0.18, 1565.42, 719.97, 3.81, ink);
  for (let j = 0; j < 29; j++) B(1564.732, 711 + j * 0.305, 0.32, 1564.92, 711 + j * 0.305 + 0.134, 3.65, bronze);
  // Green containment mesh above the plywood public walkway.
  for (let j = 0; j < 8; j++) {
    const y = 721.1 + j * 2.26;
    B(1564.41, y, 3.04, 1564.47, y + 2.25, 7.96, new M(0x177257, -8));
    B(1564.32, y, 3.04, 1564.48, y + 0.076, 8.09, iron);
    for (const z of [3.09, 5.44, 7.93]) B(1564.35, y, z, 1564.47, y + 2.26, z + 0.063, zinc);
  }
  const a = v(1565.22, 710.97, 7.39),
    b = v(1574.59, 710.97, 7.39),
    m = v(1569.94, 710.97, 9.14);
  quad(a, b, m, m, clay);
  quad(a, m, v(m.x, 720.29, m.z), v(a.x, 720.29, a.z), slate);
  quad(b, v(b.x, 720.29, b.z), v(m.x, 720.29, m.z), m, slate);
  for (const c of [a, b]) rod(c, m, 0.096, stone, 4);
}
