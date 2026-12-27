// Morrison Pavilion on Gerstein Field. The tall reading bay faces diagonally
// across the field, on the chamfer in civic volume 138711.
import { stackTower } from './gerstein-roofs.js';
import { stackCourt, creeper } from '../landscape/gerstein-garden.js';
import {
  v,
  glazing,
  pole,
  arch,
  Y,
  Z,
  M,
  B,
  span,
  panel,
  quad,
  tri,
  group,
  frame,
  rod,
  pair,
  desk,
  readingRoom,
  stone,
  smooth,
  lead,
  lamp,
  emitter,
  pale,
  nickel,
  deep,
  steel,
  graphite,
  ash,
  rubble,
  row,
  courses,
  coping,
  queenston,
} from './gerstein-detail.js';

const rock = new M(0xd4cbc0, 0.0216),
  brown = new M(0x625453, 0.37),
  glassEdge = new M(0xb2b9ba, 0.39);
function screen(a, b, h, loft = false) {
  const w = b - a;
  B(a, 0.051, -0.102, b, 0.492, 0.789, rock);
  const count = loft ? 3 : 4,
    dh = (h - 0.721) / count;
  for (let k = 0; k < count; k++) {
    const z = 0.747 + dh * k,
      top = z + dh;
    frame(a, b, -0.139, z, top, Math.max(1, Math.round(w / 1.967)), [top - 0.923], steel, 0.067, k > 0 ? -7 : -6);
    B(a, -0.118, top - 0.938, b, -0.083, top - 0.023, graphite);
    // Slotted sill below each fritted spandrel.
    B(a, -0.236, top - 0.954, b, -0.084, top - 0.926, glassEdge);
    if (w > 1.6) {
      B(a, -0.243, z, b, 0.25, z + 0.069, steel);
      B(a, 0.32, top - 1.133, b, 0.431, top - 1.082, lamp);
    }
    B(a - 0.028, -0.204, top - 0.082, b + 0.028, -0.023, top + 0.042, glassEdge);
    B(a - 0.024, -0.203, top - 0.958, b + 0.024, -0.029, top - 0.919, nickel);
    if (w > 1.6) {
      readingRoom(a, b, z, top - 0.239, 3.046, Math.max(1, Math.floor(w / 2.45)), true);
      if (k < 2) desk((a + b) / 2, 1.475, z, Math.min(w - 0.22, 2.429), false);
    } else {
      panel(a, b, 1.34, z, top, deep);
      B(a, 0.831, top - 1.109, b, 1.224, top - 1.037, lamp);
    }
  }
  for (const t of [a, b]) {
    B(t - 0.068, -0.211, 0.598, t + 0.072, 0.283, h + 0.111, pale);
    B(t - 0.098, -0.097, 0.593, t + 0.098, 0.353, h + 0.129, nickel);
  }
}

function elevation(length, n, h, short = false, northReturn = false) {
  const step = length / n;
  for (let k = 0; k < n; k++) {
    const a = step * k,
      b = a + step,
      l = a + step * 0.187,
      r = b - step * 0.187;
    B(a, 0, -0.195, l, 0.496, h, rock);
    B(r, 0, -0.195, b, 0.496, h, rock);
    B(l, -0.028, h - 1.828, r, 0.416, h, rock);
    if (northReturn && k === n - 1) {
      // Share the window room with the projecting bay. A standard room
      // extending in from either side would wall off the hollow soffit.
      B(l, 0, -0.197, r, 0.43, 4.123, rock);
      coursesAt(l, r, 0.134, 4.114);
      frame(l, r, 0.108, 4.101, h - 1.797, 2, [6.42, 7.735, 10.939], nickel, 0.055, -7);
      B(l, -0.091, 4.002, r, 0.246, 4.169, steel);
    } else screen(l, r, h - 1.788, short);
    B(a, -0.038, h - 0.071, b, 0.43, h + 0.066, lead);
  }
}
function barrel() {
  const at = (i, y, t = 0) =>
    v(788.49 + (3.481 + t) * Math.cos((i * Math.PI) / 20), y, 14.344 + (3.053 + t) * Math.sin((i * Math.PI) / 20));
  const back = -37.386;
  // Wrapped copper sheet. Each rib is raised normal to the barrel at
  // both spring lines, with a folded return and a narrow bright top.
  const copper = [0x60565a, 0x60575a, 0x63595b, 0x675b5b, 0x675e5d].map(c => new M(c, 0.36));
  for (let k = 0; k < 20; k++) {
    tri(at(k, -90.876), at(k + 1, -90.876), v(788.49, -90.876, 14.338), steel);
    tri(at(k + 1, back + 0.002), at(k, back + 0.002), v(788.49, back + 0.002, 14.338), steel);
    for (const y of [-90.942, back + 0.054])
      quad(at(k, y, -0.204), at(k, y, 0.025), at(k + 1, y, 0.025), at(k + 1, y, -0.204), brown);
    const step = (back + 90.874) / 76;
    for (let j = 0; j < 76; j++) {
      const y = -90.874 + step * j;
      quad(at(k, y), at(k, y + step), at(k + 1, y + step), at(k + 1, y), copper[(j * 3 + Math.floor(j / 7)) % 5]);
      quad(at(k, y), at(k + 1, y), at(k + 1, y, 0.044), at(k, y, 0.044), steel);
      quad(at(k, y, 0.044), at(k, y + 0.026, 0.044), at(k + 1, y + 0.026, 0.044), at(k + 1, y, 0.044), lead);
    }
  }
  for (let j = 0; j < 19; j++) {
    const h = 0.094 + 0.15 * j,
      w = 3.197 * Math.sqrt(1 - (h / 3.01) ** 2);
    B(788.49 - w, -90.918, 14.344 + h, 788.49 + w, -90.841, 14.412 + h, nickel);
    B(788.49 - w, back - 0.014, 14.344 + h, 788.49 + w, back + 0.044, 14.412 + h, nickel);
  }
}

function connectorRoof() {
  // Roof plan shows a 2-light glazed strip down the east side of the
  // 1954 addition. Only the north shoulder and south return are solid.
  const y0 = -89.78, y1 = -51.22;
  B(781.91, y1, 13.305, 785.092, -37.437, 14.478, rock);
  B(781.91, -90.315, 13.305, 785.092, y0, 14.478, rock);
  B(782.104, y0, 10.642, 785.178, y1, 10.84, steel);
  B(782.112, y0, 10.813, 782.419, y1, 13.539, queenston);
  B(784.911, y0, 10.813, 785.178, y1, 14.454, deep);
  const p = (x, i) => v(782.361 + x * 1.332, y0 + i * (y1 - y0) / 26, 13.462 + x * 0.541);
  for (let j = 0; j < 26; j++) {
    quad(p(0, j), p(2, j), p(2, j + 1), p(0, j + 1), glazing(-7));
    rod(p(0, j), p(2, j), 0.052, nickel, 6);
    if (j % 4 === 2) B(782.412, p(0, j).y, 11.838, 784.935, p(0, j).y + 0.068, 11.933, lamp);
  }
  for (let i = 0; i < 3; i++) rod(p(i, 0), p(i, 26), i === 1 ? 0.041 : 0.11, nickel, 6);
  for (const j of [0, 26]) B(782.359, p(0, j).y - 0.078, 10.817, 785.127, p(0, j).y + 0.078, 14.549, steel);
  for (const x of [785.168, 791.704]) B(x - 0.094, -90.776, 14.334, x + 0.092, -30.753, 14.54, lead);
  // Recessed lid and clerestory above the square end on Gerstein Field.
  for (const x of [786.369, 790.419]) B(x - 0.094, -36.197, 14.401, x + 0.095, -31.195, 14.853, nickel);
  for (const y of [-36.149, -31.275]) B(786.298, y - 0.092, 14.404, 790.529, y + 0.093, 14.861, nickel);
  B(786.359, -36.064, 14.444, 790.442, -31.349, 14.6, steel);
  for (let i = 0; i < 6; i++) B(786.531, -35.974 + i * 0.731, 14.58, 790.26, -35.28 + i * 0.731, 14.627, lead);
}

function coursesAt(a, b, z, h, offset = 0) {
  courses(a, b, z, h, offset, 6637 + Math.round(a * 333 + b * 127), false, true);
}

// The two-storey glazed oriel wraps around the south corner. Higher
// windows sit on the wall line, between pale brick and the copper vault.
function fieldWall(w, n, end = false) {
  const step = w / n;
  for (let i = 0; i < n; i++) {
    const a = i * step,
      b = a + step,
      l = a + (end ? 1.296 : 0.989),
      r = b - (end ? 1.296 : 0.989);
    for (const [u, t] of [
      [a, l],
      [r, b],
    ]) {
      B(u, 0, -0.187, t, 0.472, 14.411, rock);
      coursesAt(u, t, 0.067, 14.33);
    }
    B(l, 0, -0.149, r, 0.426, 0.671, rock);
    frame(l, r, 0.121, 0.667, 1.578, 2, [], steel, 0.066, -7);
    B(l, 0, 1.572, r, 0.389, 2.04, rock);
    readingRoom(l, r, 0.564, 1.66, 2.292, 1, true);

    // The two corner boxes are staggered. Each has a glass return
    // perpendicular to the front, a projecting floor and its own flashing.
    const outer = end ? 0.48 : i === 0 ? 0.847 : 0.494;
    const crown = end ? 8.482 : i === 0 ? 8.945 : 11.653;
    // The tall oriel has three floors. The lower two horizontal joints
    // match those on the shorter box; only the upper edge steps up.
    const levels = i === 1 ? [2.018, 5.316, 8.547, crown] : [2.018, 5.316, crown];
    for (let j = 1; j < levels.length; j++) {
      const z = levels[j - 1], h = levels[j];
      frame(l, r, -outer, z, h, 1, [h - 0.869], steel, 0.057, -7);
      readingRoom(l, r, z, h - 0.225, 3.41, 2, true);
      desk((l + r) / 2, 0.872, z, 1.628, false);
      B(l, -outer + 0.036, z - 0.112, r, 0.189, z, steel);
      B(l, -outer + 0.076, h - 1.056, r, 0.152, h - 1.01, lamp);
      B(l, -outer - 0.057, h - 0.09, r, -outer + 0.086, h + 0.045, steel);
      B(l, -outer + 0.041, h - 0.846, r, -outer + 0.106, h - 0.028, graphite);
      B(l, -outer - 0.037, h - 0.906, r, -outer + 0.084, h - 0.862, glassEdge);
      for (const x of [l, r]) {
        const line = [
          [x, 0.151],
          [x, -outer],
        ];
        if (x === r) line.reverse();
        span(...line, (w) => frame(0, w, 0, z, h, 1, [h - 0.869], steel, 0.041, -7));
      }
    }
    for (const x of [l, r]) B(x - 0.049, -outer - 0.084, 1.925, x + 0.051, -outer + 0.119, crown + 0.065, glassEdge);
    B(l, -outer - 0.106, 1.926, r, 0.512, 2.045, steel);
    B(l, -outer - 0.091, crown - 0.067, r, 0.563, crown + 0.042, lead);
    if (end) {
      const c = (l + r) / 2;
      for (const s of pair) {
        const u = s < 0 ? l : c + 1.139,
          t = s < 0 ? c - 1.139 : r;
        B(u, -0.007, 8.483, t, 0.497, 14.391, rock);
        coursesAt(u, t, 8.53, 14.368, -0.012);
      }
      frame(c - 1.139, c + 1.139, -0.053, 8.519, 13.919, 2, [11.349], pale, 0.058, -7);
      readingRoom(c - 1.139, c + 1.139, 8.47, 13.92, 2.786, 1, true);
      B(c - 1.14, -0.068, 13.916, c + 1.14, 0.444, 14.443, brown);
    } else {
      const h = i === 0 ? 13.494 : 13.797;
      frame(l, r, 0.033, crown + 0.017, h, 1, i === 0 ? [10.514, 12.893] : [13.174], nickel, 0.056, -7);
      if (i === 0) B(l, 0.086, 8.954, r, 0.142, 10.515, graphite);
      B(l, 0.031, h, r, 0.33, 14.362, brown);
      readingRoom(l, r, crown, h, 2.836, 2, true);
    }
    B(a, -0.086, 14.262, b, 0.439, 14.456, lead);
    // Aluminium nose and continuous blue-grey frit on each edge of the
    // cantilever read even at a grazing angle from the old stack court.
    B(l, -outer - 0.079, 1.994, r, -outer + 0.084, 2.235, steel);
    B(l, -outer - 0.118, 2.202, r, -outer + 0.061, 2.26, nickel);
    for (const s of pair) {
      const x = s < 0 ? l : r;
      B(x - 0.069, -outer - 0.112, 1.918, x + 0.069, -outer - 0.081, crown, nickel);
      for (const z of levels) {
        B(x - 0.068, -outer - 0.044, z - 0.081, x + 0.068, 0.119, z + 0.067, steel);
        B(x - 0.069, -outer - 0.122, z - 0.057, x + 0.069, -outer - 0.106, z + 0.053, glassEdge);
      }
    }
  }
}

function readingBay() {
  // The zig-zag on the plan is not a square turret. Its two deep piers,
  // slim panels and broad curtain wall each turn through ninety degrees.
  const plan = [
    [791.89, -79.71],
    [794.17, -82.08],
    [795.95, -80.37],
    [797.71, -82.19],
    [802.3, -77.78],
    [800.51, -75.92],
    [801.99, -74.5],
    [797.46, -69.79],
    [795.64, -71.53],
    [794.02, -69.86],
    [791.86, -71.93],
  ];
  for (let i = 0; i < plan.length - 1; i++)
    span(plan[i], plan[i + 1], (w) => {
      if (i === 3 || i === 6) {
        B(0, 0, -0.116, 1.06, 0.623, 14.764, rock);
        B(w - 1.06, 0, -0.116, w, 0.623, 14.764, rock);
        coursesAt(0, 1.058, 0.044, 14.659);
        coursesAt(w - 1.058, w, 0.044, 14.659);
        // Deep-set lower pair behind the copper jambs, with a splayed sill.
        span([0, 0.254], [w, 0.254], () => screen(1.061, w - 1.061, 13.92));
        B(1.043, -0.237, 0.604, w - 1.043, 0.355, 0.727, brown);
        for (let j = 0; j < 9; j++) {
          const x = 1.033 + j * (w - 2.066) / 8;
          B(x - 0.012, -0.242, 0.719, x + 0.011, 0.13, 0.751, lead);
        }
        B(1.026, 0.085, 13.921, w - 1.026, 0.38, 14.619, brown);
        for (const t of [0.977, w - 0.977]) B(t - 0.134, -0.145, 0.322, t + 0.133, 0.179, 14.126, brown);
        const a = v(1.063, -0.036, 14.417),
          b = v(w - 1.063, -0.036, 14.417);
        const c = v(w - 1.811, 1.064, 17.87),
          d = v(1.677, 1.064, 17.87);
        quad(a, b, c, d, brown);
        tri(a, d, v(1.061, 1.063, 14.352), brown);
        tri(b, v(w - 1.06, 1.063, 14.352), c, brown);
        // Folded metal cheeks return to the rear face of the upstand.
        const e = c.add(Y.scale(0.142)), f = d.add(Y.scale(0.142));
        const right = v(w - 1.06, 1.205, 14.352), left = v(1.061, 1.205, 14.352);
        quad(c, d, f, e, steel);
        quad(f, e, right, left, brown);
        quad(d, f, left, v(1.061, 1.063, 14.352), lead);
        quad(e, c, v(w - 1.06, 1.063, 14.352), right, lead);
        for (let j = 0; j < 8; j++) {
          const p = a.add(b.sub(a).scale(j / 7)),
            q = d.add(c.sub(d).scale(j / 7));
          rod(p, q, 0.021, lead, 5);
        }
      } else if (i === 1 || i === 8) {
        B(0, 0, -0.117, 0.879, 0.494, 14.663, rock);
        B(w - 0.743, 0, -0.117, w, 0.51, 14.663, rock);
        screen(0.879, w - 0.743, 12.081);
        B(0.879, 0, 12.081, w - 0.743, 0.48, 14.664, rock);
        coursesAt(0, 0.877, 0.074, 14.661);
        coursesAt(w - 0.741, w, 0.074, 14.661);
      } else {
        B(0, 0, -0.094, w, 0.565, 14.72, rock);
        coursesAt(0, w, 0.082, 14.65);
      }
      B(-0.038, -0.081, 14.669, w + 0.02, 0.673, 14.781, lead);
    });
  const ridge = v(796.261, -75.935, 14.672);
  for (let k = 0; k < plan.length; k++) {
    const p = plan[k],
      q = plan[(k + 1) % plan.length];
    tri(v(...p, 14.672), v(...q, 14.672), ridge, lead);
  }
  // Pair of round glazed caps visible between the inclined screens.
  for (const y of [-76.974, -74.868]) {
    pole(796.827, y, 14.644, 15.111, 1.075, steel, 16);
    pole(796.827, y, 15.092, 15.239, 1.108, nickel, 16);
    rod(v(796.827, y, 15.229), v(796.827, y, 15.547), 1.034, pale, 20, 0.649);
  }
  emitter(v(797.39, -76.82, 4.33), 8.82, 23, 0xffe5b8, 2);
}

// Upper tier of the 1909 book stacks. The narrow leaded lights turn
// into semicircles below a separate, nearly flat relieving arch.
function stackLight(x, half, crown) {
  const spring = crown - half;
  const p = (i, d) => v(x + half * Math.cos(i * Math.PI / 16), d, spring + half * Math.sin(i * Math.PI / 16));
  const glass = glazing(-7);
  panel(x - half, x + half, 0.18, 8.116, spring, glass);
  for (let i = 0; i < 16; i++) {
    tri(v(x, 0.18, spring), p(i, 0.18), p(i + 1, 0.18), glass);
    quad(p(i, 0.038), p(i + 1, 0.038), p(i + 1, 0.18), p(i, 0.18), steel);
    const a = p(i, 0.037), b = p(i + 1, 0.037);
    quad(b, a, v(a.x, a.y, 10.389), v(b.x, b.y, 10.389), stone);
  }
  arch(x, 0.042, spring, half, 0.094, 0.116, stone, 15);
  for (let i = 1; i <= 3; i++) {
    const t = (i - 2) * half * 0.5;
    B(x + t - 0.012, 0.122, 8.124, x + t + 0.012, 0.185, spring + Math.sqrt(half * half - t * t), steel);
  }
  for (let z = 8.438; z < crown - 0.08; z += 0.337) {
    const t = Math.sqrt(half * half - Math.max(0, z - spring) ** 2);
    B(x - t, 0.119, z, x + t, 0.179, z + 0.023, steel);
  }
  for (const sign of pair) {
    const u = x + sign * (half + 0.034);
    B(u - 0.056, -0.078, 8.101, u + 0.056, 0.184, spring, stone);
    B(u - 0.081, -0.095, spring - 0.091, u + 0.081, 0.136, spring, smooth);
  }
}

function stacks(w) {
  // Paired lights at the flat east end, then three wider gabled bays.
  const width = w / 3.765;
  let cursor = 0;
  for (let j = 0; j < 4; j++) {
    const step = j ? width : 0.765 * width;
    const a = cursor,
      b = (cursor += step),
      c = (a + b) * 0.5;
    const r = step / 2 - 0.512;
    for (const x of j === 3 ? [a, b] : [a]) {
      B(x - 0.472, 0, -0.102, x + 0.47, 0.399, 14.086, rubble);
      for (const [l, r] of [
        [x - 0.472, x - 0.24],
        [x + 0.24, x + 0.47],
      ])
        courses(l, r, 0.078, 14.078, 0, Math.round(x * 113) + 139, true);
      courses(x - 0.272, x + 0.271, 0.151, 11.413, -0.412, Math.round(x * 191) + 375, true);
      B(x - 0.272, -0.411, -0.031, x + 0.272, 0.021, 11.432, rubble);
      B(x - 0.318, -0.434, 8.568, x + 0.319, 0.013, 8.819, stone);
      tri(v(x - 0.28, -0.391, 11.364), v(x + 0.28, -0.391, 11.364), v(x, -0.391, 12.061), smooth);
      B(x - 0.152, -0.461, 9.536, x + 0.152, -0.411, 11.38, stone);
      // Recessed trefoil-like slit in the shallow buttress cap.
      B(x - 0.07, -0.472, 9.581, x + 0.07, -0.456, 11.269, queenston);
      arch(x, -0.464, 11.256, 0.077, 0.044, 0.042, smooth, 8);
      for (let j = 0; j < 7; j++) {
        const z = 9.652 + j * 0.222;
        B(x - 0.061, -0.478, z, x + 0.061, -0.47, z + 0.057, stone);
      }
      for (let j = 0; j < 2; j++) {
        const sign = j ? 1 : -1;
        B(x + sign * 0.235, -0.39, 0.185, x + sign * 0.268, 0.031, 8.549, rubble);
      }
      for (const s of pair) {
        B(x + s * 0.154, -0.495, 9.276, x + s * 0.231, -0.448, 11.383, smooth);
        rod(v(x + s * 0.251, -0.468, 11.345), v(x, -0.467, 11.852), 0.065, stone, 6);
      }
      B(x - 0.279, -0.5, 9.219, x + 0.274, -0.361, 9.375, stone);
    }
    B(c - r, 0, -0.11, c + r, 0.312, 0.316, rubble);
    const n = j === 0 ? 2 : 3;
    readingRoom(c - r, c + r, 0.196, 10.104, 2.108, n, true);
    // Recessed dark glass backed by ranks of shelves. Lead cames, not
    // painted lines, break the reflected sky up into narrow lights.
    for (let k = 0; k < n; k++) {
      const x = c - r + ((k + 0.5) * 2 * r) / n;
      B(x - 0.573, 0.899, 0.386, x + 0.573, 1.41, 8.229, new M(0x322f32, k === j % 3 ? 0.37922 : 0.28));
      for (let i = 0; i < 20; i++) B(x - 0.574, 0.813, 0.46 + 0.392 * i, x + 0.574, 0.968, 0.506 + 0.392 * i, lead);
    }
    for (let k = 0; k < 4; k++) {
      const z = 2.167 + k * 1.927;
      B(c - r, 0.314, z, c + r, 2.241, z + 0.106, deep);
      for (let h = 0; h < 4; h++) B(c - r, 0.98, z + 0.216 + h * 0.422, c + r, 1.246, z + 0.257 + h * 0.422, steel);
    }
    for (let k = 0; k < n; k++) {
      const l = c - r + (k * 2 * r) / n,
        u = l + (2 * r) / n;
      const x = (l + u) / 2;
      const h = n === 2 ? 9.801 : k === 1 ? 10.136 : 9.728;
      stackLight(x, (u - l - 0.151) / 2, h - 0.056);
      frame(
        l,
        u,
        0.179,
        0.294,
        8.169,
        4,
        Array.from({ length: 19 }, (_, i) => 0.292 + (i + 1) * 0.392),
        steel,
        0.022,
        -7,
      );
      for (const t of k === n - 1 ? [l, u] : [l]) {
        B(t - 0.081, -0.076, 0.252, t + 0.079, 0.208, 8.141, stone);
        B(t - 0.039, -0.107, 0.284, t + 0.038, -0.065, 8.144, smooth);
        for (let j = 0; j < 10; j++) {
          const z = 0.451 + j * 0.783;
          B(t - 0.082, -0.109, z, t + 0.082, -0.063, z + 0.012, lead);
        }
      }
    }
    for (let k = 0; k <= 4; k++) {
      const sill = k * 1.957 + 0.165;
      B(c - r, -0.078, sill, c + r, 0.19, sill + 0.138, stone);
      B(c - r - 0.033, -0.131, sill + 0.104, c + r + 0.033, 0.214, sill + 0.16, smooth);
      B(c - r, -0.103, sill - 0.036, c + r, 0.18, sill, queenston);
    }
    // Shallow relieving arches over five tiers of leaded lights.
    for (let i = 0; i < 16; i++) {
      const p = (i) => v(c + r * Math.cos((Math.PI * i) / 16), -0.207, 9.497 + 0.924 * Math.sin((Math.PI * i) / 16));
      const a = p(i),
        b = p(i + 1);
      quad(b, a, a.add(Z.scale(0.383)), b.add(Z.scale(0.383)), i % 3 ? stone : smooth);
      rod(a, b, 0.044, stone, 6);
      const u = v(a.x, -0.088, a.z), t = v(b.x, -0.088, b.z);
      quad(t.add(Z.scale(-0.262)), u.add(Z.scale(-0.262)), u, t, i % 4 ? queenston : stone);
      rod(u.add(Z.scale(-0.254)), t.add(Z.scale(-0.254)), 0.036, smooth, 5);
      rod(a, a.add(Z.scale(0.432)), 0.012, lead, 4);
      quad(a, b, b.add(Y.scale(0.277)), a.add(Y.scale(0.277)), steel);
      quad(b.add(Z.scale(0.379)), a.add(Z.scale(0.379)), v(a.x, -0.204, 11.349), v(b.x, -0.204, 11.349), rubble);
      rod(a.add(Z.scale(0.468)), b.add(Z.scale(0.468)), 0.066, stone, 6);
    }
    B(c - r, 0.012, 10.317, c + r, 0.42, 11.474, rubble);
    const y = j ? -0.526 : -0.056;
    const l = a + 0.558,
      u = b - 0.558,
      eave = j ? 15.604 : 14.152;
    // Return the masonry down the sides of each projecting dormer. The
    // dark roof between two stone cheeks remains visible from below.
    B(a, -0.017, 11.38, l + 0.025, 1.823, 14.477, rubble);
    B(u - 0.025, -0.017, 11.38, b, 1.823, 14.477, rubble);
    for (const x of [a, b]) {
      const dx = x === a ? 1 : -1;
      B(x, -0.114, 14.037, x + dx * 0.622, 0.231, 14.228, stone);
      const p = v(x, -0.126, 14.248),
        q = v(x + dx * 0.62, -0.126, 14.248);
      quad(p, q, q.add(v(0, 2.391, 1.044)), p.add(v(0, 2.391, 1.044)), lead);
    }
    B(l, y, 11.307, u, 1.156, 11.654, rubble);
    B(l - 0.081, y - 0.107, 11.423, u + 0.081, 0.357, 11.531, stone);
    const sill = j ? 11.774 : 11.996,
      head = j ? 13.602 : 13.589;
    row(l, u, y, 11.524, j ? 13.796 : 14.066, n, 0.93, sill, head, rubble, stone, false, 1);
    if (j) row(l, u, y, 13.799, eave, n, 0.882, 13.922, 14.968, rubble, stone, true, 1);
    const spacing = (u - l) / n;
    for (let k = 0; k < n; k++) {
      const x = l + (k + 0.5) * spacing;
      for (const s of pair) {
        const dx = x + s * 0.469;
        B(dx, y - 0.111, sill - 0.138, dx + s * 0.089, y + 0.056, head, stone);
        const t = x + (s * spacing) / 2;
        courses(Math.min(t, dx), Math.max(t, dx), 11.556, eave - 0.039, y, 9409 + k + 31 * j + 7 * s, true);
      }
      courses(x - 0.455, x + 0.455, j ? 15.115 : 13.82, eave - 0.032, y, 183 + j * 37 + k, true);
    }
    for (const x of [l, u]) B(x - 0.103, y, 11.519, x + 0.106, 2.408, eave, rubble);
    if (!j) {
      B(l - 0.124, y - 0.177, 14.044, u + 0.124, 0.708, 14.182, stone);
      B(l - 0.173, y - 0.203, 14.178, u + 0.173, 0.727, 14.281, lead);
      continue;
    }
    const peak = v(c, y - 0.037, 17.239);
    tri(v(l - 0.092, y, eave - 0.036), v(u + 0.092, y, eave - 0.036), peak, rubble);
    // Extend the dormer roof into the main pitch rather than ending
    // in a freestanding vertical triangle on its rear side.
    for (let t = 0; t < 8; t++) {
      const z = eave - 0.041 + 0.2 * t,
        r = (u - l) * 0.5 * (1 - (t + 1) / 8.55);
      courses(c - r, c + r, z, z + 0.2, y - 0.042, 401 + j * 421 + t, true);
    }
    for (const x of [l - 0.13, u + 0.13]) {
      const p = v(x, y - 0.039, eave - 0.037);
      B(x - 0.087, y, 14.462, x + 0.087, 2.617, eave - 0.033, rubble);
      if (x < c) quad(p, peak, peak.add(Y.scale(6.134)), p.add(Y.scale(6.134)), lead);
      else quad(peak, p, p.add(Y.scale(6.134)), peak.add(Y.scale(6.134)), lead);
      rod(p, peak, 0.113, stone, 7);
      B(x - 0.083, y - 0.203, eave - 0.132, x + 0.096, y + 0.411, eave + 0.089, stone);
    }
  }
}

export function morrison() {
  group('Gerstein / Morrison Pavilion and stack windows');
  span([791.86, -71.93], [791.71, -30.68], (w) => {
    elevation(w, 6, 14.431, false, true);
    creeper(w - 1.253, w - 0.047, 0.107, 14.426, 6328);
    creeper(w - 7.831, w - 5.818, 4.01, 10.293, 4626);
  });
  span([791.93, -90.72], [791.89, -79.71], (w) => fieldWall(w, 2));
  span([785.1, -90.75], [791.93, -90.72], (w) => fieldWall(w, 1, true));
  span([791.71, -30.68], [785.09, -30.71], (w) => {
    creeper(0.048, 1.044, 0.074, 14.496, 6527);
    creeper(w - 1.071, w - 0.128, 0.146, 14.375, 7663);
    B(1.062, -0.009, 3.69, w - 1.062, 0.342, 4.112, rock);
    // The bridge has a solid soffit and an open vertical-bar guard beneath.
    B(1.127, 1.649, 0.321, w - 1.104, 1.693, 0.371, steel);
    B(1.091, 1.624, 1.124, w - 1.096, 1.711, 1.174, nickel);
    for (let k = 0; k <= 33; k++) {
      const a = 1.133 + (k * (w - 2.264)) / 33;
      B(a - 0.014, 1.645, 0.158, a + 0.014, 1.69, 1.139, nickel);
    }
    B(0, 0, -0.08, 1.087, 1.711, 14.467, rock);
    B(w - 1.087, 0, -0.08, w, 1.711, 14.467, rock);
    B(1.076, 0.223, 13.271, w - 1.076, 2.781, 14.417, steel);
    frame(1.094, w - 1.094, -0.101, 13.283, 14.432, 3, [], pale, 0.062, -7);
    for (const z of [13.256, 14.395]) B(0.991, -0.446, z, w - 0.991, 0.244, z + 0.117, pale);
    for (const x of [1.039, w - 1.039]) B(x - 0.053, -0.421, 13.246, x + 0.053, 0.316, 14.448, pale);
    // Deep shadow below the cantilever, with a real recessed back wall.
    B(1.075, 0.316, 3.763, w - 1.075, 4.875, 4.173, lead);
    for (const x of [1.075, w - 1.075]) B(x - 0.082, 0.196, -0.107, x + 0.087, 4.195, 3.799, rock);
    B(1.057, 4.106, 3.339, w - 1.057, 4.521, 3.867, rock);
    B(1.042, 5.532, -0.173, w - 1.042, 5.763, 3.963, deep);
    for (const x of [1.065, w - 1.065]) B(x - 0.082, 4.062, 0.068, x + 0.08, 5.627, 3.822, steel);
    B(1.069, 4.106, 0.016, w - 1.062, 5.589, 0.412, ash);
    B(1.089, 3.993, 0.128, w - 1.092, 4.177, 0.425, lead);
    frame(1.073, w - 1.073, 4.015, 0.41, 3.354, 4, [2.422], nickel, 0.065, -7);
    B(1.089, 0.265, 0.013, w - 1.061, 4.133, 0.158, ash);
    B(2.931, 1.724, 3.714, 3.657, 1.914, 3.782, lamp);
    frame(1.117, w - 1.117, -0.373, 4.156, 13.252, 3, [6.41, 7.746, 10.952], nickel, 0.072);
    panel(0.344, w - 0.344, 5.631, 4.087, 13.344, new M(0x423d32, 0.37922));
    for (const z of [4.117, 7.731, 13.232]) {
      B(0.373, 0.081, z - 0.053, w - 0.373, 5.779, z + 0.071, steel);
      if (z > 5)
        for (const x of [1.68, 3.333, 4.936]) {
          B(x - 0.086, 0.422, z - 0.18, x + 0.085, 5.418, z - 0.079, nickel);
          B(x - 0.077, 0.439, z - 0.207, x + 0.079, 5.371, z - 0.177, lamp);
        }
      if (z < 10) for (const x of [1.952, 4.719]) desk(x, 2.146, z + 0.071, 2.029, false);
    }
    for (const x of [0.423, w - 0.423]) B(x - 0.086, 4.639, 4.061, x + 0.096, 5.764, 13.335, lead);
    for (const t of [1.089, w - 1.089]) B(t - 0.093, -0.454, 4.032, t + 0.093, 0.548, 13.381, pale);
    B(1.01, -0.437, 4.011, w - 1.01, 0.348, 4.179, steel);
  });
  span([785.09, -30.71], [785.11, -37.43], (w) => {
    elevation(w, 1, 14.383, false, true);
    creeper(0.044, 1.089, 0.19, 13.518, 904);
  });
  span([785.11, -37.43], [781.81, -37.44], (w) => elevation(w, 1, 13.431));
  connectorRoof();
  B(781.811, -51.129, 9.609, 785.116, -50.867, 13.401, rock);
  B(781.919, -50.919, 9.654, 782.082, -37.454, 13.349, rock);
  B(781.926, -89.99, 0.114, 785.155, -89.78, 13.44, rock);
  B(785.07, -90.76, 14.351, 791.88, -30.69, 14.449, lead);
  span([782.49, -104.33], [782.35, -90], (w) => {
    B(0, 0, -0.18, w, 0.381, 0.062, stone);
    B(0, 0, 11.886, w, 0.37, 13.244, queenston);
    coping(0, w, 13.255);
    for (let j = 0; j < 3; j++)
      row(0, w, 0, j * 3.971, (j + 1) * 3.971, 6, 1.484, j * 3.971 + 0.78, j * 3.971 + 3.289, stone, stone, false, 2);
  });
  B(779.07, -104.319, 13.168, 782.384, -90.036, 13.249, lead);
  B(782.049, -90.749, -0.078, 785.188, -89.98, 14.439, rock);
  // Two narrow stone returns at the book stack lift. The shadow at the
  // north door and the jointed pale stone are visible from the courtyard.
  B(782.41, -107.422, -0.135, 786.206, -104.351, 14.658, rock);
  span([786.225, -104.347], [782.48, -104.321], (w) => {
    courses(0, w, 0.143, 14.519, -0.027, 4253);
    B(0.454, -0.079, 0.125, 1.773, 0.091, 2.413, pale);
    B(1.202, -0.137, 0.996, 1.23, -0.059, 1.342, steel);
    B(0.962, -0.167, 2.594, 1.292, -0.111, 2.722, steel);
    B(0.974, -0.154, 2.574, 1.281, -0.103, 2.601, lamp);
    coping(0, w, 14.67);
  });
  span([786.213, -107.424], [786.212, -104.354], (w) => courses(0, w, 0.157, 14.531, 0, 1577));
  stackCourt();
  barrel();
  readingBay();
  span([806.62, -109.65], [785.2, -109.5], stacks);
  span([806.55, -120.05], [806.62, -109.65], (w) => elevation(w, 2, 14.638, true));
  B(785.15, -120.073, 14.411, 806.569, -109.55, 14.653, lead);
  stackTower();
  B(782.065, -119.39, -0.108, 785.326, -104.312, 14.66, stone);
  B(778.09, -111.384, 11.816, 782.485, -98.992, 13.217, queenston);
}
