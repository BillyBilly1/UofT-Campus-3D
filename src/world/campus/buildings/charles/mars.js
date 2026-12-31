// The College Street frontage of the former Toronto General Hospital and
// the MaRS additions. City massing gives eave and plant heights, not window
// positions. See the north elevations published by the Toronto Society of Architects.
import {
  B,
  M,
  X,
  Y,
  v,
  place,
  quad,
  tri,
  panel,
  rod,
  glazing,
  door,
  row,
  inscription,
  emitter,
  pale,
  bronze,
  ash,
  zinc,
  iron,
  group,
  cream,
  lead,
  pair,
} from './parts.js';
import { plate, faces, flat, segment, reveal, letters, shop, shift, metal } from '../park-east/common.js';
import { collegeFlight, landing } from '../../../../simulation/campus/civic-stairs.js';
import { bead } from '../../landscape/queens/grounds.js';
import { hedge } from '../design.js';
import { block } from '../../../../engine/geometry/context.js';
import * as plans from './university-plans.js';
const ochre = new M(0xb18358, 0.0215),
  brick = new M(0x966440, 0.0215),
  buff = new M(0xbda280, 0.0216),
  coping = new M(0xd4c3a4, 0.0216),
  sand = new M(0xcdb289, 0.0216),
  cornice = new M(0xa89881, 0.0216),
  slate = new M(0x565b61, 0.39),
  patina = new M(0x657168, 0.364),
  curtain = new M(0x7599a6, -6),
  opal = new M(0xacc0c3, -7),
  fins = new M(0xb2babe, 0.414),
  steel = new M(0x656f79, 0.386),
  aluminium = new M(0xd4d6d4, 0.46),
  light = new M(0xfff1c8, 1.66);
function cornices(f, z, w, strong = false) {
  f.ledge(-0.025, w + 0.025, z - 0.462, z - 0.264, -0.101, 0.13, buff);
  f.ledge(-0.048, w + 0.048, z - 0.28, z - 0.152, -0.105, 0.21, cornice);
  f.ledge(-0.097, w + 0.097, z - 0.16, z + 0.05, -0.103, strong ? 0.46 : 0.289, coping);
  if (strong) {
    f.ledge(-0.062, w + 0.062, z + 0.04, z + 0.137, -0.26, 0.37, slate);
    for (let i = 0.164; i < w - 0.121; i += 0.431) f.ledge(i, i + 0.193, z - 0.492, z - 0.253, 0.026, 0.191, sand);
  }
}
function wards(f, i) {
  const w = f.width,
    north = f.n.y > 0.94,
    inCourt = [16, 20, 22, 24, 42, 44, 46, 48, 50, 52, 54].includes(i);
  if ([28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39].includes(i)) return;
  if (i === 24 || i === 42) {
    // Set the dark side links behind the lower balustraded galleries.
    place(f.at(w, 0), f.u.scale(-1), () => {
      row(0, w, 0, 0.111, 6.691, 3, 1.323, 2.131, 5.189, ochre, buff, false);
      row(0, w, 6.644, 6.691, 12.271, 3, 1.214, 7.211, 10.528, brick, buff, true);
      row(0, w, 6.644, 12.271, 17.826, 3, 1.138, 12.833, 15.678, brick, buff, true);
      B(-0.041, -0.173, 6.531, w + 0.036, 0.416, 6.858, coping);
      B(-0.027, -0.146, 7.456, w + 0.04, 0.371, 7.592, coping);
      for (let k = 0.148; k < w; k += 0.319) B(k - 0.044, -0.129, 6.858, k + 0.044, 0.309, 7.479, buff);
      for (const a of [0, w]) B(a - 0.066, -0.091, 6.53, a + 0.112, 6.691, 26.161, brick);
    });
    reveal(shift(f, -6.42), 0, w, 17.772, 23.717, {
      frame: metal,
      glass: curtain,
      depth: 2,
      plane: -0.042,
      divisions: 5,
      transom: 0.641,
    });
    f.ledge(0, w, 23.711, 26.213, -6.948, -6.324, steel);
    f.ledge(0, w, 6.604, 6.744, -6.874, 0.048, slate);
    return;
  }
  if (w < 1.93) {
    f.panel(0, w, 0.083, 26.1, 0, ochre);
    for (const z of [1.441, 6.71, 17.86, 25.74]) cornices(f, z, w);
    return;
  }
  const count = i === 26 || i === 40 ? 4 : Math.max(1, Math.round(w / (north ? 3.151 : 3.704)));
  // The middle block has four tall lights on either side of the portico.
  // Wings have projecting pavilions, lowered links and stone banding.
  const levels = [
    [0.105, 6.716, 2.134, 5.485, 1.293],
    [6.716, 12.281, 7.538, 10.923, 1.352],
    [12.281, 17.86, 12.628, 16.044, 1.344],
    [17.86, 23.14, 18.58, 21.403, 1.572],
  ];
  place(f.at(w, 0), f.u.scale(-1), () => {
    for (const [k, [z, h, lo, hi, span]] of levels.entries()) {
      const width = Math.min(span, (w / count) * 0.609),
        r = width * 0.5;
      const arc = (k === 0 || k === 3) && north;
      row(0, w, 0, z, h, count, width, lo, hi, k === 3 ? brick : ochre, buff, arc, k === 3 ? 2 : 1);
      if (north)
        for (let j = 0; j < count; j++) {
          const x = (w * (j + 0.5)) / count;
          if (k === 1 || k === 2) {
            for (const d of [-1, 0, 1]) {
              const a = x + d * r * 0.773;
              quad(
                v(a - 0.139, -0.079, hi),
                v(a + 0.142, -0.079, hi),
                v(a + 0.19 + d * 0.067, -0.079, hi + 0.393),
                v(a - 0.18 + d * 0.067, -0.079, hi + 0.393),
                sand,
              );
            }
          }
          if (k === 3)
            for (const a of [x - r - 0.33, x + r + 0.33])
              B(a - 0.056, -0.148, z + 0.049, a + 0.061, 0.076, hi + 0.416, brick);
        }
    }
  });
  f.ledge(0, w, 0.049, 1.326, -0.064, 0.095, brick);
  f.ledge(0, w, 1.248, 1.467, -0.126, 0.192, buff);
  for (const z of [6.716, 17.86, 22.891]) cornices(f, z, w, north && z > 7);
  f.panel(0, w, 23.115, 26.1, 0, inCourt ? steel : ochre);
  if (north) {
    f.ledge(0, w, 23.254, 25.932, -0.051, 0.117, inCourt ? patina : brick);
    if (!inCourt)
      for (let k = 0; k < count; k++) {
        const x = (w * (k + 0.5)) / count;
        f.panel(x - 0.672, x + 0.672, 23.374, 25.691, 0.143, ochre);
      }
    for (const s of [0.118, w - 0.118]) {
      for (let k = 0; k < 29; k++) {
        const r = k % 2 ? 0.176 : 0.286;
        f.ledge(s - r, s + r, 1.511 + k * 0.547, 2.034 + k * 0.547, -0.061, 0.162, buff);
      }
    }
  }
  cornices(f, 26.016, w);
}
function crown(x, y) {
  const t = 18.832;
  B(x - 3.611, y - 3.478, t, x + 3.611, y + 3.477, 27.02, ochre);
  B(x - 3.831, y - 3.675, 26.692, x + 3.83, y + 3.683, 27.214, sand);
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    place(v(x, y), v(Math.cos(angle), Math.sin(angle)), () => {
      B(-2.462, -2.549, 27.144, 2.453, -2.262, 33.781, brick);
      B(-0.862, -2.686, 27.693, 0.871, -2.39, 32.379, lead);
      for (let j = 0; j < 19; j++) B(-0.861, -2.788, 27.817 + j * 0.23, 0.866, -2.636, 27.898 + j * 0.23, slate);
      for (const s of pair) {
        B(1.419 * s, -2.714, 27.22, 2.676 * s, -2.347, 33.445, buff);
        rod(v(s * 1.851, -2.919, 27.153), v(s * 1.851, -2.919, 33.048), 0.293, coping, 12, 0.26);
        B(s * 1.382, -3.257, 32.816, s * 2.351, -2.521, 33.291, sand);
        B(s * 1.316, -3.371, 27.221, s * 2.423, -2.474, 27.702, sand);
        B(s * 2.347, -3.064, 28.016, s * 2.782, -2.327, 32.971, brick);
      }
      B(-2.823, -3.211, 33.232, 2.827, -2.318, 33.557, buff);
      B(-3.087, -3.379, 33.54, 3.081, -2.493, 33.814, coping);
    });
  }
  const p = (a, b) =>
    v(x + 3.133 * Math.cos(a) * Math.cos(b), y + 3.133 * Math.sin(a) * Math.cos(b), 33.76 + 2.619 * Math.sin(b));
  for (let i = 0; i < 28; i++)
    for (let j = 0; j < 8; j++) {
      const a = (i * Math.PI) / 14,
        b = a + Math.PI / 14,
        c = (j * Math.PI) / 16,
        d = c + Math.PI / 16;
      quad(p(a, c), p(b, c), p(b, d), p(a, d), slate);
      if (i % 2 === 0) rod(p(a, c), p(a, d), 0.052, metal, 5);
    }
  rod(v(x, y, 36.339), v(x, y, 36.572), 0.571, patina, 12);
}
function portico() {
  // Normal +Y, x increases to the viewer's left. Preserve the stepped returns
  // around the old central door when switching between world and local axes.
  const { x, y } = collegeFlight;
  place(v(x, y), X.scale(-1), () => {
    B(-4.934, 1.788, 0.097, 4.87, 2.409, 26.191, brick);
    for (const s of pair) {
      B(2.136 * s, 0.083, 0.129, 3.246 * s, 2.16, 25.422, ochre);
      B(3.242 * s, 1.122, 0.114, 4.097 * s, 2.243, 25.339, buff);
      B(4.094 * s, 1.562, 0.125, 4.929 * s, 2.269, 25.414, brick);
      B(1.837 * s, -0.106, 6.869, 2.147 * s, 1.986, 17.916, ochre);
      B(3.268 * s, 0.202, 6.713, 3.672 * s, 1.512, 18.401, cornice);
      B(4.03 * s, 0.765, 17.728, 4.67 * s, 2.357, 23.008, buff);
    }
    for (const [z, h] of [
      [6.5, 11.58],
      [11.719, 16.866],
    ]) {
      panel(-1.922, 1.922, 0.109, z, h, glazing(-6));
      for (let j = -2; j <= 2; j++) B(0.942 * j - 0.041, 0.021, z, 0.942 * j + 0.043, 0.127, h, bronze);
      for (const k of [z, z + 0.997, h - 0.128]) B(-1.93, -0.019, k, 1.93, 0.239, k + 0.133, bronze);
    }
    B(-1.92, -0.104, 11.388, 1.92, 1.85, 11.822, slate);
    B(-2.19, -0.034, 16.819, 2.222, 1.836, 18.659, ochre);
    row(-2.24, 2.24, 0.021, 18.573, 22.998, 3, 1.028, 18.935, 21.68, brick, buff, false, 1);
    B(-4.813, -0.148, 17.397, 4.815, 1.864, 17.96, coping);
    B(-5.009, -0.517, 22.178, 5.01, 2.118, 22.718, coping);
    tri(v(-4.819, -0.29, 22.706), v(4.819, -0.29, 22.706), v(0, -0.29, 25.42), ochre);
    for (const s of pair) {
      rod(v(4.949 * s, -0.362, 22.64), v(0, -0.362, 25.522), 0.169, sand, 7);
      rod(v(4.826 * s, -0.208, 22.94), v(0, -0.208, 25.732), 0.139, coping, 7);
    }
    B(-4.021, -2.143, 5.836, 4.043, 1.427, 6.417, coping);
    B(-4.249, -2.282, 6.361, 4.258, 1.477, 6.71, sand);
    inscription('101 COLLEGE ST', -1.825, -2.32, 6.412, 3.652, 0.247, bronze);
    door(0, 0.233, 2.401, 2.67, 3.352, bronze);
    for (const a of [-3.331, -2.368, 2.368, 3.331]) {
      rod(v(a, -1.451, 2.241), v(a, -1.451, 5.591), 0.342, coping, 12, 0.274);
      B(a - 0.434, -1.938, 5.544, a + 0.434, -1.008, 5.874, buff);
      B(a - 0.536, -2.006, 2.153, a + 0.536, -0.916, 2.689, buff);
    }
    B(-4.378, -3.431, 0.097, 4.378, 0.431, landing(collegeFlight), buff);
    for (let i = 0; i < 14; i++) {
      const k = -8.541 + 0.366 * i;
      B(-3.712, k, 0.137, 3.714, k + 0.372, 0.353 + 0.157 * i, coping);
      B(-3.712, k - 0.023, 0.306 + 0.157 * i, 3.714, k + 0.083, 0.355 + 0.157 * i, sand);
    }
    for (const a of [-3.46, 0, 3.46]) {
      rod(v(a, -8.57, 1.346), v(a, -3.48, 3.519), 0.044, aluminium, 7);
      rod(v(a, -8.57, 0.901), v(a, -3.48, 3.074), 0.028, aluminium, 6);
      rod(v(a, -3.48, 3.519), v(a, -2.79, 3.519), 0.044, aluminium, 7);
      for (let j = 0; j < 5; j++)
        rod(v(a, -8.54 + j * 1.26, 0.32 + 0.54 * j), v(a, -8.54 + j * 1.26, 1.36 + 0.54 * j), 0.034, aluminium, 6);
    }
    for (const a of pair) {
      B(3.673 * a, -8.83, 0.158, 4.43 * a, -3.221, 2.338, buff);
      B(3.655 * a, -8.84, 2.324, 4.459 * a, -3.19, 2.573, coping);
      rod(v(4 * a, -6.54, 2.532), v(4 * a, -6.54, 4.161), 0.053, metal, 8);
      bead(4 * a, -6.54, 4.289, 0.213, 0.213, 0.213, light, 12);
      emitter(v(4 * a, -6.54, 4.2), 4.779, 56, 0xffeacc);
    }
  });
  crown(x, y - 3.885);
  block(1084.71, -426.101, 1093.871, -425.621);
  for (const d of pair) {
    const a = x + d * 4.061;
    block(a - 0.441, y + 0.02, a + 0.441, y + 8.842);
    block(x + d * 3.466 - 0.061, y + 3.434, x + d * 3.466 + 0.061, y + 8.587);
  }
  block(x - 0.047, y + 3.424, x + 0.047, y + 8.589);
}
export function hospital() {
  group('马尔斯中心医院旧翼 · MaRS Centre / College Wing and cupola');
  const p = plans.lot141807;
  const rim = p.slice();
  for (const i of [42, 24]) rim.splice(i + 1, 0, [p[i][0], p[i][1] - 6.448], [p[i + 1][0], p[i + 1][1] - 6.448]);
  plate(rim, 26.095, slate);
  faces(p, wards);
  portico();
  B(1014.94, -430.764, 0.083, 1161.242, -407.963, 0.163, ash);
  B(1084.91, -417.301, 0.117, 1093.764, -409.55, 0.19, buff);
  for (let j = 0; j < 6; j++) B(1084.91, -416.978 + j * 1.234, 0.179, 1093.764, -416.959 + j * 1.234, 0.196, ash);
  for (let j = 0; j < 20; j++) {
    const x = 1021.654 + j * 6.972;
    if (Math.abs(x - 1089.31) < 18.48) continue;
    B(x - 3.342, -423.063, 0.151, x + 3.346, -416.666, 0.197, patina);
    hedge(v(x - 2.731, -417.737, 0.203), v(x + 2.731, -417.737, 0.203), 0.929, 0.961, 0x4a6136, 17);
  }
  // Centre walk, flanking lawn and rising granite returns.
  for (const s of pair) {
    const lo = 1089.314 + 4.489 * s;
    const hi = 1089.314 + 18.93 * s;
    B(lo, -417.143, 0.139, hi, -413.425, 0.174, ash);
    B(lo, -413.49, 0.168, hi, -413.319, 0.287, coping);
    B(lo, -413.412, 0.135, hi, -410.374, 0.195, new M(0x63773f, 0.0217));
    for (let j = 0; j < 12; j++) {
      const x = lo + s * j * 1.208,
        y = -420.817,
        z = 2.351 - 0.133 * j;
      B(x, y, 0.151, x + 1.21 * s, y + 1.174, z, cornice);
      B(x, y - 0.031, z - 0.127, x + 1.21 * s, y + 1.197, z + 0.024, buff);
      rod(v(x, y + 0.874, z + 0.021), v(x, y + 0.874, z + 0.969), 0.039, metal, 6);
      rod(v(x, y + 0.874, z + 0.969), v(x + s * 1.215, y + 0.874, z + 0.835), 0.047, steel, 6);
      for (let k = 0; k < 3; k++) {
        const u = x + s * (k + 0.35) * 0.399;
        rod(v(u, -418.732, 0.196), v(u, -418.732, 0.667), 0.182, new M(0x586d40, 0.0217), 7, 0.284);
        rod(v(u, -418.732, 0.621), v(u, -418.732, 0.807), 0.161, k === 1 ? cream : coping, 7, 0.124);
      }
    }
    block(Math.min(lo, hi), -420.88, Math.max(lo, hi), -419.5);
  }
  // Freestanding round metal sign at the historic entrance.
  const o = v(1094.937, -415.26, 2.031);
  rod(o.sub(Y.scale(0.171)), o.add(Y.scale(0.177)), 1.713, fins, 32);
  rod(o.add(Y.scale(0.175)), o.add(Y.scale(0.21)), 1.58, slate, 32);
  B(o.x - 0.411, o.y - 0.081, 0.189, o.x + 0.411, o.y + 0.137, 0.901, steel);
  place(o.add(Y.scale(0.22)), X.scale(-1), () => inscription('MARS', -1.284, 0, -0.263, 2.569, 0.62, cream));
  labs(plans.lot141808, 46.7, 4.481, 0.117, 'east');
  block(o.x - 1.732, o.y - 0.2, o.x + 1.729, o.y + 0.241);
}

// West tower. The north screen folds back over the transparent section
// facing College, while the east service shaft sits behind the old hospital.
function foldingScreen(f, h) {
  const w = f.width;
  function skin(a, b, z, u) {
    f.ledge(a, b, z, u, -0.531, 0.369, fins);
    const count = Math.max(1, Math.round((b - a) / 1.181));
    for (let j = 0; j < count; j++) {
      const l = a + ((b - a) * j) / count,
        r = a + ((b - a) * (j + 1)) / count;
      f.panel(l + 0.018, r - 0.017, z, u, 0.381, j % 2 ? aluminium : fins);
      for (let k = z + 4.334; k < u; k += 4.334) f.panel(l + 0.005, r - 0.006, k, k + 0.035, 0.399, steel);
    }
  }
  skin(0, w * 0.392, h - 55.244, h);
  skin(w * 0.392, w, h - 6.36, h);
  f.ledge(0, w * 0.392, h - 56.349, h - 55.226, -0.631, 0.556, metal);
  f.ledge(w * 0.392, w * 0.392 + 0.281, h - 55.883, h - 6.284, 0.038, 0.512, metal);
  f.ledge(w * 0.392, w, h - 7.113, h - 6.269, -0.712, 0.531, metal);
}
function labs(plan, h, delta, start, kind) {
  plate(plan, h, slate);
  faces(plan, (f, i) => {
    const w = f.width,
      west = f.n.x < -0.961,
      north = f.n.y > 0.958;
    if (w < 1.24) {
      f.panel(0, w, 0.114, h, 0, steel);
      return;
    }
    // The return is only 0.93–1.01 m thick. Its inner edge runs against
    // 141802. The full-depth room used to project through its other side.
    const returnStrip = plan === plans.lot141803 && (i === 5 || i === 7);
    if (returnStrip && i === 7) {
      f.panel(0,w,start,h,0,steel);
      flat(f,h,steel);
      return;
    }
    const n = Math.max(1, Math.round(w / 1.464)),
      low = start < 0.22;
    let z = start;
    if (low) {
      const entrance = (kind === 'foyer' && north) || (kind === 'tower' && west);
      if (returnStrip) {
        f.panel(0,w,.113,.39,0,metal);
        reveal(f,0,w,.39,5.343,{frame:metal,glass:curtain,depth:.658,plane:-.062,
          divisions:Math.round(w/1.671),transom:.71,blind:false,sill:false,tint:0x536874});
      } else shop(
        shift(f, entrance ? -1.038 : -0.041),
        0.113,
        5.343,
        entrance ? (west ? [w * 0.711, w * 0.794] : [w * 0.367, w * 0.448]) : [],
        metal,
        1.671,
        0x536874,
      );
      f.ledge(0, w, 0.091, 0.216, returnStrip?-.73:-1.297, 0.123, ash);
      f.ledge(0, w, 5.213, 5.463, returnStrip?-.73:-1.613, 0.084, steel);
      if (entrance) {
        const x = w * (west ? 0.755 : 0.411);
        f.ledge(x - 5.119, x + 5.118, 4.677, 4.958, -1.102, 3.617, metal);
        f.ledge(x - 5.218, x + 5.215, 4.951, 5.072, -1.011, 3.781, opal);
        for (const a of [x - 4.863, x + 4.837]) rod(f.at(a, 0.186, 3.211), f.at(a, 4.753, 3.211), 0.119, fins, 9);
        letters(f, west ? '661 UNIVERSITY' : 'MARS', x, 4.696, west ? 3.182 : 1.623, 0.207, 3.673, cream);
      }
      z = 5.449;
    }
    const floors = Math.max(1, Math.round((h - z) / delta)),
      dh = (h - z) / floors;
    const mullion = kind === 'east' ? fins : steel;
    const recessed = kind === 'core' && (i === 5 || i === 2);
    if (recessed) {
      f.panel(0, w, z, h, 0, fins);
      for (let j = 0; j < n; j++) f.panel((w * j) / n, (w * j) / n + 0.031, z, h, 0.017, steel);
      for (let k = 0; k < floors; k++) {
        const a = z + dh * k + 0.766,
          b = a + 1.866;
        for (let j = 0; j < n; j++)
          if ((j + 2 * k) % 7 < 2) {
            const x = (w * (j + 0.5)) / n;
            f.panel(x - 0.131, x + 0.132, a, b, 0.024, metal);
          }
      }
    } else {
      for (let k = 0; k < floors; k++) {
        const a = z + k * dh,
          b = a + dh;
        reveal(f, 0, w, a, b, {
          glass: kind === 'east' ? opal : curtain,
          depth: returnStrip ? .658 : 2.355,
          plane: -0.062,
          divisions: n,
          blind: false,
          sill: false,
          frame: mullion,
          tint: 0x3b535d,
        });
        f.panel(0, w, a, a + (kind === 'core' ? 1.303 : 0.834), -0.028, kind === 'core' ? steel : opal);
        f.panel(0, w, b - 0.097, b, 0.005, steel);
        if (kind === 'east' || kind === 'tower') {
          f.panel(0, w, b - 0.468, b - 0.321, -1.133, k % 4 === 0 ? light : aluminium);
        }
        if (kind === 'foyer') f.ledge(0, w, b - 0.112, b, -0.105, 0.483, steel);
      }
      if (kind === 'core')
        for (let k = 0; k < floors; k++) f.ledge(0, w, z + k * dh, z + k * dh + 0.099, -0.016, 0.312, mullion);
    }
    if (kind === 'tower' && north) foldingScreen(f, h);
    if (kind === 'foyer' && west)
      for (let k = 0; k < 18; k++) f.ledge(0.233, w - 0.31, 5.721 + k * 0.532, 5.791 + k * 0.532, 0.051, 0.533, fins);
    flat(f, h, steel);
  });
}
export function west() {
  group('马尔斯中心西塔 · MaRS West Tower / 661 University');
  labs(plans.lot141802, 85.64, 4.211, 0.148, 'tower');
  labs(plans.lot141806, 95.47, 4.283, 16.02, 'core');
  labs(plans.lot141809, 16.08, 3.866, 0.113, 'foyer');
  labs(plans.lot141803, 16.06, 4.321, 0.114, 'base');
  labs(plans.lot141804, 16.45, 4.173, 0.11, 'base');
  labs(plans.lot141805, 13.29, 4.081, 0.11, 'link');
  // Tall landmark sign on the corner opposite the covered TTC stair.
  place(v(1013.144, -428.873), X.scale(-1), () => {
    B(-2.324, -0.703, 0.187, 2.302, 1.321, 27.422, steel);
    B(-2.286, -0.743, 3.974, 2.242, -0.631, 27.316, aluminium);
    inscription('661', -0.922, -0.813, 5.374, 1.09, 0.384, lead);
    inscription('UNIVERSITY', -1.512, -0.806, 4.797, 3.024, 0.357, lead);
    // Vertical MaRS lettering. Each stroke is formed in the plane of the blade.
    const point = (x, y) => v(1.44 - y, -0.828, 9.2 + x);
    for (const poly of [
      [
        [0, 0],
        [0, 2.85],
        [1.51, 0.94],
        [3, 2.85],
        [3, 0],
      ],
      [
        [3.84, 0],
        [5.271, 2.852],
        [6.622, 0],
      ],
      [
        [4.34, 1],
        [6.155, 1],
      ],
      [
        [7.456, 0],
        [7.456, 2.84],
        [9.352, 2.84],
        [9.974, 2.354],
        [9.974, 1.797],
        [9.447, 1.368],
        [7.5, 1.368],
      ],
      [
        [8.574, 1.36],
        [10.278, 0],
      ],
      [
        [13.525, 2.593],
        [13.213, 2.836],
        [11.569, 2.836],
        [11.116, 2.428],
        [11.116, 1.897],
        [11.574, 1.543],
        [13.134, 1.294],
        [13.67, 0.91],
        [13.67, 0.422],
        [13.169, 0.034],
        [11.487, 0.034],
        [11.129, 0.299],
      ],
    ])
      for (let i = 1; i < poly.length; i++) rod(point(...poly[i - 1]), point(...poly[i]), 0.185, fins, 6);
    for (const x of pair) rod(v(1.994 * x, -0.813, 4.394), v(1.994 * x, -0.813, 26.826), 0.062, cream, 6);
  });
  B(975.208, -460.011, 0.057, 1019.92, -409.047, 0.16, ash);
  B(975.921, -459.65, 0.136, 982.89, -437.38, 0.175, ash);
  B(980.45, -453.16, 4.871, 985.22, -444.37, 5.124, steel);
  B(980.29, -453.26, 5.079, 985.28, -444.28, 5.238, fins);
  for (const y of [-452.947, -444.579]) {
    rod(v(980.936, y, 0.172), v(980.936, y, 4.892), 0.103, fins, 8);
    B(980.453, y - 0.134, 4.856, 984.995, y + 0.082, 4.91, light);
  }
  for (let k = 0; k < 10; k++) B(980.52, -453.017 + 0.924 * k, 4.759, 984.935, -452.942 + 0.924 * k, 4.918, steel);
  for (let j = 0; j < 16; j++) {
    const x = 976.313 + j * 2.707;
    B(x, -429.61, 0.151, x + 0.037, -410.21, 0.166, steel);
  }
  for (const y of [-456.899, -440.77, -413.931]) {
    B(980.268, y - 0.994, 0.143, 982.541, y + 0.997, 0.669, slate);
    hedge(v(980.799, y, 0.608), v(981.894, y, 0.608), 1.211, 0.976, 0x5e7246, 9);
  }
}
export function mars() {
  west();
  hospital();
  group('多伦多医学探索塔 · MaRS Toronto Medical Discovery Tower / Elizabeth Street');
  labs(plans.lot141801, 14.9, 4.682, 0.176, 'east');
  const p = plans.lot141799;
  plate(p, 80.4, steel);
  faces(p, (f, i) => {
    const w = f.width;
    if (w < 2.87) {
      f.panel(0, w, 0.151, 80.411, 0, fins);
      return;
    }
    const start = i < 6 ? 14.91 : 0.18;
    if (i >= 6) {
      shop(f, 0.18, 5.319, i === 6 ? [w * 0.73] : [], metal, 1.763);
      for (let k = 0; k < 2; k++)
        reveal(f, 0, w, 5.319 + k * 4.8, 10.12 + k * 4.8, {
          frame: steel,
          glass: curtain,
          divisions: Math.ceil(w / 1.702),
        });
    }
    for (let j = 0; j < 13; j++) {
      const z = 14.907 + j * 4.726;
      reveal(f, 0, w, z, z + 4.725, {
        glass: curtain,
        frame: steel,
        divisions: Math.max(1, Math.round(w / 1.688)),
        depth: 1.922,
        blind: false,
      });
      f.panel(0, w, z, z + 1.183, -0.03, aluminium);
      f.ledge(0, w, z + 0.023, z + 0.092, -0.06, 0.19, aluminium);
    }
    f.ledge(0, w, 76.32, 80.431, -0.115, 0.061, opal);
    if (i === 5) {
      f.ledge(0.012, w * 0.52, 14.884, 80.458, -0.214, 0.324, fins);
      for (let j = 0; j < 7; j++) f.panel(0.105 + j * 1.39, 0.14 + j * 1.39, 14.933, 80.361, 0.35, steel);
      for (let j = 0; j < 12; j++) {
        const z = 17.412 + j * 4.726;
        f.ledge(0.477, w * 0.491, z, z + 0.683, 0.328, 0.406, steel);
        f.panel(0.511, w * 0.485, z + 0.04, z + 0.619, 0.413, curtain);
        for (const k of [2.126, 5.273, 8.507]) f.panel(k, k + 0.076, z, z + 0.699, 0.418, fins);
      }
    }
    flat(f, 80.393, steel);
  });
  B(1159.8, -427.552, 0.141, 1198.149, -410.311, 0.169, ash);
}
