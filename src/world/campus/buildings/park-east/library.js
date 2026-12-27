import { emmanuelRoof } from './emmanuel.js';
import {
  B,
  M,
  v,
  quad,
  rod,
  pole,
  lamp,
  base,
  place,
  reveal,
  light,
  metal,
  bronze,
  limestone,
  letters,
  ash,
} from './common.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { prattLanding } from '../../../../simulation/campus/park-steps.js';
import { birgeRoof } from '../victoria/birge.js';

// The original Adamson photographs show paired ribbons on the *east*
// elevation and a nearly continuous stone wall on the west. The high
// reading room sits several metres behind the lip of the overhanging roof.
const travertine = [0xc1b79e, 0xc9bea9, 0xbeb399, 0xc8bba4, 0xc4b89e, 0xcfc5b0].map((c) => new M(c, 0.0216)),
  joint = new M(0x9f9583, 0.0216),
  back = new M(0x393936, 0.344);
function lining(f, a, b, z, h) {
  if (b - a < 0.03 || h - z < 0.03) return;
  f.panel(a, b, z, h, -0.008, joint);
  const pitch = 1.195;
  for (let i = Math.floor(a / pitch); i * pitch < b - 0.04; i++) {
    const x = Math.max(a, i * pitch),
      r = Math.min(b, (i + 1) * pitch);
    for (let j = 0; j < 7; j++) {
      const y = Math.max(z, 1.229 + j * 1.65),
        t = Math.min(h, 1.229 + (j + 1) * 1.65);
      if (t - y < 0.051) continue;
      f.panel(x + 0.007, r - 0.007, y + 0.008, t - 0.008, 0.013, travertine[Math.abs(i * 17 + j * 7 + i * j) % 6]);
    }
  }
  if (z < 1.229) f.panel(a, b, z, Math.min(h, 1.23), 0.004, ash);
}
function canopy(f, h) {
  const w = f.width;
  f.ledge(-0.008, w + 0.008, 11.435, 11.678, -0.31, 0.112, light);
  f.panel(0, w, 11.678, 11.913, -0.06, back);
  f.ledge(-0.159, w + 0.156, 11.912, 12.155, -2.184, 0.192, light);
  reveal(f, 0, w, 12.153, h - 0.787, {
    plane: -1.886,
    depth: 3.671,
    divisions: Math.round(w / 2.093),
    blind: false,
    sill: false,
  });
  f.ledge(-0.884, w + 0.897, h - 0.787, h, -2.079, 0.879, light);
  f.ledge(-0.886, w + 0.896, h - 0.053, h + 0.037, -0.083, 0.932, bronze);
  for (let i = 1; i < w - 1; i += 2.665) f.ledge(i - 0.017, i + 0.021, h - 0.817, h - 0.776, -1.98, 0.886, ash);
}
function stacks(f, z, h, p) {
  const w = f.width;
  const side = f.n.x > 0.96;
  const strip = (a, b) => {
    if (b - a < 0.1) return;
    f.panel(a, b, z, 0.419, -0.684, ash);
    reveal(f, a, b, 0.409, 2.917, {
      divisions: Math.max(1, Math.round((b - a) / 2.029)),
      plane: -0.944,
      depth: 2.012,
      sill: false,
      blind: false,
    });
    f.ledge(a, b, 2.911, 3.006, -1.079, 0.019, light);
  };
  if (p.length) base(f, z, 2.975, p, limestone, strip, bronze);
  else if (side) {
    strip(0, w - 5.219);
    lining(f, w - 5.219, w, z, 2.978);
  } else {
    strip(0, w);
    for (let x = 3.37; x < w; x += 6.432) f.ledge(x - 0.189, x + 0.188, 0.064, 2.93, -1.213, -0.438, limestone);
  }
  if (side) {
    const a = 4.791,
      b = w - 5.027;
    lining(f, 0, a, 2.977, 11.452);
    lining(f, b, w, 2.977, 11.452);
    lining(f, a, b, 2.977, 4.049);
    lining(f, a, b, 5.346, 8.38);
    lining(f, a, b, 9.797, 11.452);
    for (const [lo, hi] of [
      [4.049, 5.346],
      [8.38, 9.797],
    ]) {
      reveal(f, a, b, lo, hi, { frame: bronze, plane: -0.231, depth: 3.526, divisions: 13, blind: false, sill: false });
      f.ledge(a - 0.023, b + 0.028, lo - 0.056, lo, -0.296, 0.065, bronze);
      for (let x = a + 0.78; x < b - 0.491; x += 1.989)
        f.ledge(x - 0.371, x + 0.375, hi - 0.272, hi - 0.224, -1.471, -1.347, lamp);
    }
    for (const y of [314.561, 319.461, 324.319]) rod(v(1102.489, y, 0.106), v(1102.489, y, 1.013), 0.031, metal, 7);
    rod(v(1102.489, 314.561, 1.011), v(1102.489, 324.319, 1.011), 0.031, metal, 7);
    for (let y = 314.711; y < 324.333; y += 0.226) rod(v(1102.489, y, 0.137), v(1102.489, y, 1.011), 0.014, metal, 5);
  } else lining(f, 0, w, 2.977, 11.459);
  canopy(f, h);
}
function equipment(h) {
  const roof = new M(0xd3cec2, 0.391);
  // The 2024 ortho shows a white deck with a short offset supply run
  // and paired round vents, not a second exposed storey of the library.
  B(1068.784, 291.547, h - 0.133, 1100.711, 327.411, h + 0.099, roof);
  B(1085.661, 319.822, h + 0.059, 1092.623, 324.487, h + 1.19, light);
  B(1085.532, 319.786, h + 1.119, 1092.731, 324.667, h + 1.293, ash);
  B(1081.327, 318.392, h + 0.21, 1094.271, 319.748, h + 0.984, ash);
  B(1093.331, 319.718, h + 0.22, 1094.286, 321.812, h + 0.982, ash);
  B(1081.305, 315.814, h + 0.202, 1082.341, 318.443, h + 0.988, ash);
  B(1088.326, 311.921, h + 0.086, 1092.566, 313.911, h + 0.911, ash);
  for (let x = 1088.5; x < 1092.472; x += 0.472) B(x, 312.037, h + 0.851, x + 0.25, 313.777, h + 0.973, bronze);
  for (const x of [1088.712, 1091.031]) {
    pole(x, 307.528, h + 0.078, h + 0.621, 0.852, light, 12);
    pole(x, 307.528, h + 0.618, h + 0.641, 0.634, metal, 12);
  }
}
export function pratt(f, z, h, pts) {
  if (f.n.y < 0.96) return stacks(f, z, h, pts);
  const w = f.width,
    x = pts[0] ?? w * 0.57,
    a = x - 3.597,
    b = x + 3.597,
    p = prattLanding,
    floor = p.base + p.count * p.rise;
  lining(f, 0, a, z, 11.459);
  lining(f, b, w, z, 11.459);
  lining(f, a, b, 5.026, 11.459);
  f.panel(a, b, z, floor, 0.014, ash);
  // The dark pocket is continuous behind the four side lights. Keep
  // the revolving door clear of the mullions of the fixed glazing.
  const trim = new M(0x22292b, 0.34),
    paper = new M(0xc3c0af, 0.272),
    tape = new M(0xb0ae4c, 0.216);
  f.ledge(a, b, floor - 0.114, floor, -4.113, 0.344, light);
  for (const u of [a, b]) f.ledge(u - 0.093, u + 0.095, floor, 5.073, -4.123, 0.019, limestone);
  f.ledge(a, b, 5.017, 5.124, -4.193, 0.023, light);
  f.panel(a, b, floor, 5.028, -4.112, new M(0x202523, 0.23));
  for (const u of [a + 0.831, x, b - 0.831]) {
    for (const h of [-0.412, -2.27]) {
      const c = f.at(u, 0, h);
      pole(c.x, c.y, 4.984, 5.024, 0.091, h < -1.3 ? lamp : metal, 8);
    }
  }
  for (const s of [-1, 1]) {
    const l = s < 0 ? a : x + 1.129,
      r = s < 0 ? x - 1.129 : b,
      m = (l + r) / 2;
    f.panel(l, r, floor, 5.018, -1.412, metalGlass);
    for (const u of [l, m, r]) f.ledge(u - 0.037, u + 0.041, floor, 5.021, -1.519, -1.342, trim);
    for (const z of [floor, 4.926]) f.ledge(l, r, z, z + 0.088, -1.604, -1.278, trim);
    for (const u of [m - 0.227, m + 0.294]) {
      f.panel(u - 0.123, u + 0.113, 2.682, 2.984, -1.355, paper);
      f.panel(u - 0.1, u + 0.104, 2.915, 2.939, -1.346, ash);
    }
    f.ledge(l, r, floor, 1.279, -3.609, -3.181, back);
    f.ledge(m - 0.496, m + 0.485, 2.041, 2.117, -3.604, -3.218, ash);
    for (const d of [-0.423, 0.44]) f.ledge(m + d - 0.027, m + d + 0.032, floor, 2.057, -3.541, -3.268, bronze);
  }
  // At its apex the drum projects 21 cm beyond the survey wall.
  // Retain the original closed threshold while recessing the sidelights.
  for (const s of [-1, 1]) {
    const u = x + 1.151 * s;
    f.ledge(u - 0.037, u + 0.043, floor, 4.959, -1.479, -0.946, trim);
  }
  const at = (i, z, r = 1.169) =>
    f.at(x + r * Math.cos((i * Math.PI) / 12), z, -0.958 + r * Math.sin((i * Math.PI) / 12));
  for (let i = 0; i < 24; i++) {
    quad(at(i, floor), at(i + 1, floor), at(i + 1, 4.872), at(i, 4.872), metalGlass);
    for (const [z, h] of [
      [floor, 1.305],
      [4.866, 5.013],
    ]) {
      quad(at(i, z, 1.194), at(i + 1, z, 1.194), at(i + 1, h, 1.194), at(i, h, 1.194), trim);
    }
    if (i % 3 === 0) rod(at(i, floor), at(i, 4.906), 0.041, trim, 7);
  }
  rod(f.at(x, floor, -0.958), f.at(x, 4.981, -0.958), 0.058, trim, 7);
  for (const i of [3, 9, 15, 21]) {
    const a = f.at(x, 1.306, -0.958),
      b = at(i, 1.306, 1.061);
    rod(a, b, 0.023, trim, 5);
    rod(at(i, 1.306, 1.061), at(i, 4.833, 1.061), 0.023, trim, 5);
  }
  for (let i = 3; i < 9; i++)
    for (const s of [-1, 1])
      rod(at(i, 2.961 + s * (i - 6) * 0.081, 1.187), at(i + 1, 2.961 + s * (i - 5) * 0.081, 1.187), 0.029, tape, 5);
  letters(f, 'THE E J PRATT LIBRARY', a - 2.24, 3.578, 3.863, 0.239, 0.063, bronze);
  canopy(f, h);
  equipment(h);
}
const metalGlass = new M(0x353e41, -6);
export function prattStairs() {
  const { x, y, depth, count, rise, tread, half, base, slope } = prattLanding;
  // Parking occupies its own pad east of the approach to the stair.
  for (const tree of objects)
    if (tree.tag === 1 && Math.hypot(tree.x - 1093.463, tree.y - 334.907) < 0.017) {
      tree.x = 1098.682;
      tree.y = 331.586;
    }
  B(1091.833, 331.283, 0.072, 1097.877, 340.741, 0.191, ash);
  for (const x of [1092.731, 1096.456])
    for (let i = 0; i < 5; i++) objects.push(new ObjectValue(12, x, 332.133 + i * 1.871, 0.191, 0, 0, 1));
  B(1082.031, 331.579, 0.064, 1091.316, 337.128, 0.197, light);
  for (let i = 0; i < 4; i++) {
    const u = 1082.067 + i * 2.311;
    for (let j = 0; j < 3; j++)
      B(u + 0.012, 331.613 + j * 1.819, 0.191, u + 2.299, 333.412 + j * 1.819, 0.207, travertine[(i + j) % 6]);
  }
  for (const x of [1082.013, 1091.378]) {
    for (const y of [332.245, 335.568]) {
      pole(x, y, 0.096, 0.769, 0.093, metal, 8);
      pole(x, y, 0.764, 0.911, 0.093, lamp, 8);
      pole(x, y, 0.913, 0.951, 0.104, bronze, 8);
    }
  }
  place(v(x, y, 0), v(1, slope).unit(), () => {
    const top = base + count * rise;
    B(-half, -0.13, 0.057, half, depth, top, light);
    for (let i = 0; i < count; i++) {
      const d = depth + i * tread,
        h = top - i * rise;
      B(-half, d, 0.071, half, d + tread, h - 0.038, ash);
      B(-half, d, h - 0.038, half, d + tread + 0.018, h, light);
    }
    for (const u of [-half + 0.08, 0, half - 0.08]) {
      for (const i of [0, 3, 6]) {
        const y = depth + (i + 0.5) * tread;
        rod(v(u, y, top - i * rise), v(u, y, top - i * rise + 0.99), 0.037, metal, 7);
      }
      rod(v(u, depth, top + 1.063), v(u, depth + tread * count, top + 1.063 - rise * count), 0.041, metal, 8);
      if (u) {
        for (let i = 0; i < 17; i++) {
          const d = 0.24 + i * 0.194;
          const z = top - Math.max(0, Math.ceil((d - depth) / tread)) * rise;
          const high = top + 1.059 - Math.max(0, (d - depth) / tread) * rise;
          rod(v(u, d, z), v(u, d, high), 0.016, metal, 5);
        }
        rod(v(u, 0.27, top + 1.063), v(u, depth, top + 1.063), 0.041, metal, 8);
        rod(v(u, 0.27, 0.07), v(u, 0.27, top + 1.063), 0.035, metal, 8);
      }
    }
  });
}
export { birgeFront } from '../victoria/birge.js';
export function birgeRidge() {
  emmanuelRoof();
  birgeRoof();
}
