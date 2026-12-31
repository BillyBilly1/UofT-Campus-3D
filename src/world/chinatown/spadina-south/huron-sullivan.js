import {sectionAt,southRoads} from '../../../simulation/spadina.js';
import {yardCover} from './yard-cover.js';
import {scene} from '../../../engine/geometry/context.js';
// The duplex is reconstructed from P1040426 (Lost Toronto, 2011).
// Other street fronts are interpretations of the 2025 City footprints,
// roof traces and addresses. Door axes are model coordinates, not surveys.
import {
  B,
  v,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  cream,
  cast,
  iron,
  slate,
  tin,
  oak,
  windowGlass,
  section,
} from './kit.js';
import { paint, black, redOak, brass, limestone, rail, scupper, mould, surround, curved, chamber } from './joinery.js';
import { door, inset, peak, post } from './darcy-court.js';
import { huronLots } from './huron-lots.js';
import { southParked } from '../../campus/buildings/assets.js';
import { block, group } from '../../../engine/geometry/context.js';
const heather = paint(0x68546d),
  mint = paint(0x79a9a4),
  white = paint(0xf3eeea, 0.0214),
  custard = paint(0xe6dbc1, 0.0214),
  lawn = paint(0x74874b, 0.0217),
  clay = paint(0x9d5034, 0.0215),
  buff = paint(0xbd915a, 0.0215),
  brick = paint(0x844031, 0.0215),
  ash = paint(0xbdafa2, 0.0213),
  copper = paint(0x52746a),
  sable = paint(0x402e2a),
  blue = paint(0x354a5b),
  shingle = paint(0x484746, 0.144),
  paver = paint(0x928c7e, 0.0213),
  soil = paint(0x6f5640, 0.0217);
function duplex(w, h) {
  const mid = w * 0.5;
  for (const [l, r, x, c, wall, d] of [
    [0, mid, 1.61, heather, white, 3.574],
    [mid, w, 6.71, mint, custard, 4.728],
  ]) {
    const a = x - 1.213,
      b = x + 1.213,
      D = 3.322;
    // A suspended timber bay with splayed side lights. Each interior
    // continues into the base wall, behind the original masonry line.
    panel(l === 0 ? l : 2 * d - mid, a, 0, 0, D, wall);
    panel(b, l === 0 ? 2 * d - mid : r, 0, 0, D, wall);
    door(l === 0 ? 2 * d - mid : mid, l === 0 ? mid : 2 * d - mid, D, wall, c, l === 0 ? 31 : 29, 0.258, true);
    if (l !== 0) {
      for (const z of [1.41, 1.65, 1.89]) mould(d - 0.4, d + 0.4, 0.061, 0.109, z, z + 0.031, white);
      for (const p of [d - 0.394, d + 0.393]) mould(p - 0.034, p + 0.034, 0.032, 0.107, 0.31, 2.25, white);
    } else
      for (const s of [-1, 1])
        for (const t of [0.99, 2.21])
          rod(v(d + s * 0.374, 0.074, t), v(d + s * 0.241, 0.074, t + (t < 1 ? 0.194 : -0.194)), 0.023, c, 6);
    panel(a, b, 0, 0, 1.007, wall);
    panel(a, b, 0, 2.794, D, wall);
    chamber(a, b, 1.007, 2.794, 0, 2.04, redOak, wall, wall, cream);
    B(a - 0.042, -0.549, 0.91, b + 0.042, 0.081, 1.028, c);
    // Deep timber seat, sash weights and split blinds behind the canted returns.
    B(a + 0.071, 0.279, 1.01, b - 0.081, 1.149, 1.179, redOak);
    B(a + 0.124, 0.32, 1.176, b - 0.129, 0.878, 1.247, l === 0 ? custard : mint);
    if (l === 0) {
      for (const q of [a + 0.237, b - 0.246]) rod(v(q, 0.463, 1.248), v(q, 0.539, 1.581), 0.148, heather, 8, 0.173);
      for (const z of [2.668, 2.716]) mould(a + 0.077, b - 0.093, 0.184, 0.313, z, z + 0.042, ash);
      for (const p of [a + 0.118, a + 0.146]) pole(p, 0.247, 1.467, 2.756, 0.007, c, 5);
    } else {
      B(x - 0.928, -0.576, 0.964, x + 0.944, -0.469, 1.045, mint);
      for (const d of [-0.702, -0.311, 0.049, 0.402, 0.746]) {
        rod(v(x + d, -0.532, 1.044), v(x + d + 0.064, -0.549, 1.147), 0.062, lawn, 6, 0.083);
      }
    }

    const line = [v(a, 0), v(x - 0.687, -0.516), v(x + 0.687, -0.516), v(b, 0)];
    for (let j = 0; j < 3; j++) {
      const p = line[j],
        q = line[j + 1];
      section(p, q, (span) => {
        panel(0, span, 0.012, 1.006, 2.813, windowGlass);
        surround(0.036, span - 0.036, 1.043, 2.766, -0.062, 0.124, c, 0.071);
        mould(0, span, -0.034, 0.054, 1.891, 1.944, white);
        if (j === 1) mould(span * 0.5 - 0.027, span * 0.5 + 0.027, -0.027, 0.036, 1.006, 2.802, white);
        if (l !== 0) for (let z = 1.108; z < 1.827; z += 0.075) panel(0.058, span - 0.058, 0.132, z, z + 0.067, ash);
      });
      quad(v(p.x, p.y, 2.897), v(q.x, q.y, 2.897), v(x, 0.062, 3.465), v(x, 0.062, 3.465), shingle);
      rod(v(p.x, p.y, 2.873), v(q.x, q.y, 2.873), 0.092, c, 6);
    }
    B(a, -0.381, 2.788, b, 0.044, 2.868, white);
    const bands =
      l === 0
        ? [
            [x, 0.543],
            [d, 0.432],
          ]
        : [
            [d, 0.432],
            [x, 0.551],
          ];
    let cursor = l;
    for (const [t, s] of bands) {
      const u = t - s - 0.095,
        f = t + s + 0.095;
      panel(cursor, u, 0, D, h, wall);
      inset(u, f, D, h, 4.032, 5.648, wall, white, l === 0 ? 'curtain' : 'shade');
      surround(t - s, t + s, 4.006, 5.663, -0.098, 0.021, c, 0.068);
      curved(t - s - 0.055, t + s + 0.055, 5.64, 0.149, -0.123, 0.014, 0.072, c, wall, 10);
      cursor = f;
    }
    panel(cursor, r, 0, D, h, wall);
    mould(l, r, -0.153, 0.089, h - 0.162, h, c);
    for (let i = l + 0.124; i < r - 0.1; i += 0.227) rod(v(i, -0.082, h - 0.303), v(i, -0.167, h - 0.128), 0.038, c, 6);
  }
  peak(mid - 1.722, mid + 1.722, h, white, shingle, heather);
  // Full pitched roof crosses behind the gable. The narrow side closures
  // are visible from the gap to the north.
  const p = v(-0.056, -0.175, h),
    q = v(w + 0.056, -0.175, h),
    r = v(w + 0.056, 3.88, h + 1.25),
    t = v(-0.056, 3.88, h + 1.25),
    u = v(-0.056, 7.928, h),
    f = v(w + 0.056, 7.928, h);
  quad(p, q, r, t, shingle);
  quad(t, r, f, u, shingle);
  quad(p, t, u, u, white);
  quad(q, f, r, r, custard);
  rod(t, r, 0.066, tin, 6);
  rod(v(mid, -0.155, h + 1.765), v(mid + 1.72, -0.137, h - 0.06), 0.107, mint, 6);
  B(w - 1.287, 2.774, h, w - 0.793, 3.381, h + 1.912, custard);
  B(w - 1.347, 2.706, h + 1.87, w - 0.731, 3.428, h + 1.999, ash);
  scupper(w - 0.067, -0.123, h, mint);
}
// x and y are local to this block, including collision on porch piers.
function point(id, k, x, y) {
  const r = huronLots.find((row) => row[0] === id)[2],
    [a, b] = r[k],
    [c, d] = r[(k + 1) % r.length],
    w = Math.hypot(c - a, d - b);
  return [a + (x * (c - a) - y * (d - b)) / w, b + (x * (d - b) + y * (c - a)) / w];
}
function walk(id, k, x) {
  const [, b] = point(id, k, x, 0);
  let d = b < -240 ? -247.698 - b : b + 236.688;
  const m = id === 141443 && k === 0 ? 0.576 : 0.641;
  if (k === 0) {
    // The east walk follows Huron, not a fixed easting. Both door
    // axes meet straight survey segments. Intersect each side separately.
    const road = southRoads.find(r => r.name === 'Huron St');
    const end = u => {
      const gap = t => {
        const [px, py] = point(id, k, u, t);
        const [cx, width, walk] = sectionAt(road, py);
        return px - cx - width - walk;
      };
      const start = gap(0);
      return start / (gap(-1) - start);
    };
    const l = x - m, r = x + m, lo = end(l), hi = end(r);
    const a = v(l, lo, .145), b = v(r, hi, .145), c = v(r, .021, .145), e = v(l, .021, .145);
    quad(a, b, c, e, ash);
    quad(v(r, hi, .122), v(r, .021, .122), c, b, ash);
    quad(v(l, .021, .122), v(l, lo, .122), a, e, ash);
    d = -Math.max(lo, hi);
  } else {
    B(x - m, -d, 0.122, x + m, 0.021, 0.145, ash);
  }
  for (let t = 1.147; t + .016 < d; t += 1.198) roofPanel(x - m, x + m, -t - 0.016, -t, 0.147, paver);
}
function porch(id, k, l, r, top, depth, wall, trim) {
  for (const x of [l + 0.184, r - 0.184]) {
    post(x, -depth, wall, trim, top);
    const [a, b] = point(id, k, x, -depth);
    block(a - 0.16, b - 0.16, a + 0.16, b + 0.16);
  }
  B(l, -depth - 0.219, top, r, 0.046, top + 0.153, trim);
  quad(
    v(l, -depth - 0.249, top + 0.148),
    v(r, -depth - 0.249, top + 0.148),
    v(r, 0.056, top + 0.49),
    v(l, 0.056, top + 0.49),
    shingle,
  );
  for (const x of [l, r]) rod(v(x, -depth - 0.249, top + 0.148), v(x, 0.056, top + 0.49), 0.046, tin, 5);
  rod(v(l, -depth - 0.244, top + 0.143), v(r, -depth - 0.244, top + 0.143), 0.057, tin, 7);
}
// The seams below occur at actual measured changes in wall depth,
// including the returns around the projecting bays of 23–27 and 24–26.
const brickwork = {
  141443: clay,
  141434: brick,
  141442: buff,
  141440: clay,
  141029: brick,
  140893: clay,
};
const courts = {
  141443: [17, 19, 21, 25, 28, 31, 33, 35],
  141442: [0, 12, 14],
  141440: [12, 14],
  141029: [10, 14],
  141434: [1, 5, 9, 13, 17, 23, 25],
  140893: [13, 19, 27, 31, 35, 37, 40],
};
export function huronReturn(id, k, w, h) {
  const wall = brickwork[id];
  if (!wall) return false;
  const three = id === 141434 || id === 140893,
    H = three ? (id === 141434 ? 3.909 : 3.201) : h > 7.5 ? 3.756 : 3.125;
  function upper(l, r, c, mat, f = 'shade', n = 1) {
    const e = three ? (H + h) * 0.5 : h;
    inset(l, r, H, e, H + 0.706, e - 0.485, c, mat, f, n);
    if (three) inset(l, r, e, h, e + 0.847, h - 0.648, c, mat, f === 'curtain' ? 'shade' : 'blind', n);
  }
  function light(l, r, c, mat, finish, n = 1) {
    inset(l, r, 0, H, finish === 'sink' ? 1.339 : 0.868, H - 0.448, c, mat, finish, n);
  }
  function entry(l, r, c, mat, num, fan = false) {
    door(l, r, H, c, mat, num, 0.234, fan);
    walk(id, k, (l + r) * 0.5);
  }
  function paired(l, r, x, num, c, mat, interior, arched = false) {
    const u = x - 0.805,
      b = x + 0.805,
      left = x < (l + r) * 0.5;
    if (left) {
      panel(l, u, 0, 0, H, c);
      light(b, r, c, mat, interior, 2);
    } else {
      light(l, u, c, mat, interior, 2);
      panel(b, r, 0, 0, H, c);
    }
    entry(u, b, c, mat, num, arched);
    const mid = left ? b + 0.119 : u - 0.139;
    upper(l, mid, c, mat, left ? 'blind' : 'curtain', left ? 1 : 2);
    upper(mid, r, c, mat, left ? 'shade' : 'blind', left ? 2 : 1);
    mould(l, r, -0.104, 0.012, H - 0.086, H + 0.039, limestone);
    if (arched) {
      const i = left ? b : l,
        j = left ? r : u;
      curved(i + 0.26, j - 0.26, H - 0.45, 0.203, -0.129, 0.023, 0.115, buff, c, 15);
    }
  }
  if (id === 141443 && k === 0) {
    duplex(w, h);
    walk(id, k, 3.574);
    walk(id, k, 4.728);
    return true;
  }
  if (id === 141443 && k === 2) {
    // Narrow carriage entrance on the south side of the 2011 photograph.
    panel(0, w, 0, 0, h, custard);
    mould(0.101, w - 0.117, -0.107, 0.011, 0.146, 2.633, sable);
    for (let z = 0.227; z < 2.571; z += 0.387) {
      mould(0.152, w - 0.172, -0.133, -0.072, z, z + 0.354, iron);
      for (const x of [0.239, 1.636]) surround(x, x + 1.257, z + 0.033, z + 0.286, -0.16, -0.084, black, 0.031);
    }
    mould(0, w, -0.172, 0.043, 2.615, 2.929, ash);
    B(-0.027, -0.208, 2.919, w + 0.029, 0.123, 3.019, tin);
    for (let z = 3.178; z < h - 0.24; z += 0.149) mould(0.018, w - 0.014, -0.023, 0.013, z, z + 0.021, white);
    for (const x of [0.187, w - 0.194]) scupper(x, -0.103, h, tin);
  } else if (id === 141443 && k === 4) {
    light(0, w, white, heather, 'shade', 2);
    upper(0, w, white, heather, 'blind');
    peak(0.135, w - 0.114, h, white, shingle, heather);
  } else if (id === 141443 && k === 9) {
    paired(0, 4.644, 3.652, 42, brick, cream, 'fern', true);
    paired(4.644, w, 5.788, 40, clay, blue, 'tea');
    porch(id, k, 2.576, 6.855, 2.816, 1.178, clay, cream);
    peak(0.193, 3.251, h, brick, shingle, cream);
  } else if (id === 141443 && k === 11) {
    light(0, w, buff, copper, 'sink', 3);
    upper(0, w, buff, copper, 'curtain', 2);
    peak(0.075, w - 0.074, h, custard, shingle, copper);
  } else if (id === 141443 && k === 15) {
    entry(0, 2.218, white, copper, 38);
    upper(0, 2.218, white, copper);
    light(2.218, 5.155, white, copper, 'desk', 2);
    upper(2.218, 5.155, white, copper, 'shade', 2);
    paired(5.155, w, 10.226, 36, brick, redOak, 'curtain', true);
    porch(id, k, 5.249, w - 0.102, 2.738, 1.74, brick, white);
    rail(5.484, 9.32, -1.716, 0.198, 0.872, white);
    peak(5.361, 9.138, h, custard, shingle, white);
  } else if (id === 141442 && k === 7) {
    paired(0, 5.542, 1.078, 34, buff, sable, 'tea', true);
    paired(5.542, w, 9.789, 32, buff, sable, 'curtain', true);
    for (const [l, r] of [
      [0.168, 5.386],
      [5.657, w - 0.137],
    ])
      peak(l, r, h, buff, shingle, sable);
    for (const x of [1.078, 9.789]) {
      B(x - 0.887, -0.879, 2.968, x + 0.893, 0, 3.125, sable);
      for (const p of [x - 0.729, x + 0.728]) rod(v(p, -0.024, 2.536), v(p, -0.766, 2.961), 0.048, redOak, 5);
    }
    B(0.676, 6.249, h, 1.229, 7.007, h + 1.498, buff);
  } else if (id === 141440 && k === 7) {
    paired(0, 5.538, 4.269, 30, clay, cream, 'desk');
    paired(5.538, w, 6.738, 28, clay, cream, 'fern');
    porch(id, k, 0.211, w - 0.23, 2.755, 1.774, clay, cream);
    rail(0.561, 3.45, -1.75, 0.174, 0.968, cream);
    rail(7.58, w - 0.557, -1.75, 0.174, 0.968, cream);
    for (let x = 0.279; x < w - 0.204; x += 0.449) B(x, -1.954, 2.708, x + 0.087, -1.651, 2.789, cream);
    peak(3.612, 7.45, h, white, shingle, cream);
  } else if (id === 141029 && k === 7) {
    entry(0, 2.351, brick, blue, 26, true);
    entry(2.351, w, brick, redOak, 24, true);
    upper(0, 2.351, brick, cream);
    upper(2.351, w, brick, cream, 'curtain');
    porch(id, k, 0.076, w - 0.065, 2.979, 1.828, brick, cream);
  } else if (id === 141029 && [5, 9].includes(k)) {
    light(0, w, brick, cream, k === 5 ? 'tea' : 'fern', 3);
    upper(0, w, brick, cream, 'shade', 2);
    peak(0.042, w - 0.054, h, brick, shingle, cream);
  } else if (id === 141434 && k === 0) {
    for (const [l, r, f] of [
      [0, 4.227, 'curtain'],
      [4.227, 7.318, 'fern'],
      [7.318, 12.039, 'sink'],
      [12.039, 15.667, 'shade'],
      [15.667, 18.811, 'desk'],
    ]) {
      light(l, r, brick, cream, f, 2);
      upper(l, r, brick, cream, 'curtain', 2);
    }
    paired(18.811, w, 20.06, 23, brick, black, 'tea', true);
    porch(id, k, 18.985, w - 0.172, 3.158, 1.509, brick, cream);
  } else if (id === 141434 && k === 31) {
    paired(0, w, 1.207, 39, clay, black, 'desk', true);
    rail(2.155, w - 0.382, -0.424, H, 0.926, iron);
    B(2.066, -0.59, H - 0.163, w - 0.24, 0.03, H, ash);
  } else if (id === 141434 && k === 33) {
    paired(0, 4.848, 3.679, 41, brick, cream, 'fern', true);
    paired(4.848, 9.664, 5.928, 43, brick, blue, 'tea', true);
    paired(9.664, 14.496, 10.917, 45, buff, sable, 'blind');
    paired(14.496, 19.257, 18.097, 47, clay, copper, 'desk');
    paired(19.257, w, 20.462, 49, clay, redOak, 'curtain');
    porch(id, k, 2.547, 7.077, 3.127, 1.747, brick, white);
    porch(id, k, 14.649, w - 0.252, 2.996, 2.166, clay, sable);
    rail(15.038, 17.266, -2.132, 0.218, 0.813, sable);
    rail(21.372, w - 0.522, -2.132, 0.218, 0.813, sable);
  } else if (id === 141434 && k === 35) {
    paired(0, w, 3.898, 51, buff, copper, 'tea', true);
    peak(0.22, w - 0.161, h, buff, shingle, cream);
  } else if (id === 140893 && k === 9) {
    paired(0, 4.89, 1.137, 29, clay, black, 'tea');
    paired(4.89, 9.664, 8.545, 31, custard, copper, 'curtain');
    paired(9.664, 14.677, 10.833, 33, brick, cream, 'sink', true);
    paired(14.677, 19.476, 18.262, 35, brick, cream, 'fern', true);
    paired(19.476, w, 23.197, 37, buff, blue, 'desk');
    porch(id, k, 7.437, 11.965, 2.765, 1.193, brick, copper);
    peak(11.706, 14.421, h, custard, shingle, cream);
    peak(14.957, 17.644, h, custard, shingle, cream);
  } else if (id === 140893 && (k === 1 || k === 5)) {
    entry(0, w, clay, redOak, k === 1 ? 25 : 27);
    upper(0, w, clay, redOak);
  } else if (id === 140893 && [3, 7, 43].includes(k)) {
    if (k === 43) paired(0, w, 0.947, 23, brick, cream, 'fern');
    else {
      light(0, w, clay, cream, k === 3 ? 'sink' : 'curtain', 3);
      upper(0, w, clay, cream, 'shade', 2);
    }
    peak(0.059, w - 0.055, h, clay, shingle, cream);
  } else if ((id === 141443 && k === 8) || courts[id].includes(k)) {
    const n = Math.max(1, Math.ceil(w / 3.83));
    for (let i = 0; i < n; i++) {
      const a = (i * w) / n,
        b = ((i + 1) * w) / n;
      light(a, b, wall, cream, k === 8 ? 'fern' : i === 0 ? 'sink' : 'shade', n > 1 ? 2 : 1);
      upper(a, b, wall, cream, i === 0 ? 'blind' : 'curtain');
    }
  } else {
    panel(0, w, 0, 0, h, wall);
    if (w > 2.148) mould(0.018, w - 0.017, -0.029, 0.016, 0.138, 0.716, paver);
  }
  if (w > 1.097) {
    mould(0, w, -0.107, 0.084, h - 0.194, h + 0.041, cast);
    mould(0, w, -0.143, 0.106, h - 0.058, h + 0.069, tin);
    if (w > 4.134) scupper(0.147, -0.108, h, iron);
  }
  return true;
}
function stand(x, y, p) {
  southParked(v(x, y, 0.061), 0, p, 54);
  block(x - 2.393, y - 1.048, x + 2.393, y + 1.048);
}
// The west-facing paired garages and open lean-to are absent from
// Massing. Their limits come from roof edges and vehicles on the ortho.
// Keep 113.24–117.57 clear as the shared access to the lane.
function serviceLane() {
  group('休伦街后巷 · 44R–58 Huron Street service lane');
  B(116.94, -90.89, 0.006, 129.21, -79.037, 0.058, paver);
  B(117.51, -66.007, 0.012, 124.014, -45.381, 0.061, ash);
  for (const [a, b, c, d, h, t, roof, gaps] of [
    [
      117.732,
      -90.456,
      129.709,
      -83.601,
      3.616,
      brick,
      slate,
      [
        [0.276, 3.237],
        [3.556, 6.59],
      ],
    ],
    [
      117.954,
      -56.297,
      125.319,
      -45.796,
      3.054,
      clay,
      redOak,
      [
        [0.234, 2.538],
        [2.777, 5.116],
        [5.368, 7.727],
        [7.958, 10.303],
      ],
    ],
  ]) {
    block(a, b, c, d);
    B(a, b, 0.014, c, d, h, t);
    B(a - 0.114, b - 0.115, h - 0.046, c + 0.107, d + 0.122, h + 0.071, roof);
    // The north roof continues as a covered refuse bay over the existing bins.
    if (t === clay) {
      B(a - 0.061, -57.809, h - 0.069, c + 0.082, b - 0.094, h + 0.068, roof);
      for (const x of [a + 0.338, c - 0.347]) {
        rod(v(x, b + 0.006, h - 0.781), v(x, -57.63, h - 0.089), 0.073, slate, 6);
      }
      for (let x = a + 0.293; x < c - 0.038; x += 0.446) B(x, -57.741, h + 0.067, x + 0.038, b - 0.122, h + 0.094, tin);
    }
    for (let x = a + 0.214; x < c - 0.127; x += 0.473) B(x, b - 0.115, h + 0.069, x + 0.026, d + 0.105, h + 0.086, tin);
    for (const y of [b + 0.205, d - 0.225]) pole(a - 0.069, y, 0.133, h, 0.059, tin, 7);
    section(v(a, d), v(a, b), () => {
      for (const [l, r] of gaps) {
        mould(l - 0.065, r + 0.066, -0.137, 0.013, 0.078, 2.582, iron);
        for (let i = 0; i < 5; i++) {
          const z = 0.115 + i * 0.475;
          mould(l, r, -0.162, 0.009, z, z + 0.453, t === brick ? ash : tin);
          if (i === 3) {
            for (let x = l + 0.133; x < r - 0.527; x += 0.671) {
              mould(x, x + 0.519, -0.185, -0.137, z + 0.109, z + 0.354, blue);
              surround(x, x + 0.519, z + 0.109, z + 0.354, -0.206, -0.142, cream, 0.027);
            }
          } else
            for (let x = l + 0.079; x < r - 0.473; x += 0.613)
              surround(x, x + 0.458, z + 0.066, z + 0.371, -0.178, -0.141, cast, 0.018);
        }
        mould(l - 0.136, r + 0.134, -0.252, 0.014, 2.518, 2.691, t === brick ? cream : sable);
      }
    });
    // East wall of the lane, rear garden entrance on the cross passage.
    section(v(c, d), v(a, d), (w) => {
      mould(0.329, 1.514, -0.138, 0.022, 0.073, 2.156, copper);
      for (const x of [0.411, 0.696, 0.988, 1.286]) mould(x, x + 0.043, -0.162, -0.071, 0.146, 2.122, blue);
      pole(1.313, -0.209, 0.789, 1.059, 0.026, brass, 6);
      for (let x = 1.993; x < w - 1.351; x += 1.748) {
        mould(x, x + 1.271, -0.047, 0.018, 1.662, 2.369, blue);
        for (let y = x; y < x + 1.298; y += 0.31) mould(y, y + 0.039, -0.085, -0.025, 1.629, 2.469, black);
        mould(x - 0.087, x + 1.354, -0.145, 0.032, 2.375, 2.48, ash);
      }
    });
  }
  for (const x of [117.97, 121.285, 124.812, 128.835])
    for (const y of [-77.947, -74.978]) {
      B(x - 0.077, y - 0.077, 0.052, x + 0.077, y + 0.077, 2.496, redOak);
      block(x - 0.076, y - 0.076, x + 0.076, y + 0.076);
    }
  for (const y of [-77.946, -74.98]) B(117.84, y - 0.078, 2.32, 129.064, y + 0.087, 2.57, oak);
  for (let x = 117.884; x < 129.095; x += 0.485) B(x, -78.149, 2.461, x + 0.085, -74.786, 2.644, oak);
  B(117.826, -78.119, 2.629, 129.187, -74.758, 2.731, cast);
  B(118.189, -77.513, 0.02, 124.68, -75.128, 0.137, paver);
  stand(120.518, -62.57, 0x293343);
  stand(124.244, -80.094, 0xc5c7bd);
  for (const [x, y] of [
    [127.746, -76.764],
    [125.48, -76.474],
    [126.412, -76.714],
  ]) {
    B(x - 0.338, y - 0.401, 0.176, x + 0.338, y + 0.379, 1.132, copper);
    B(x - 0.389, y - 0.444, 1.114, x + 0.383, y + 0.397, 1.229, iron);
    for (const s of [-1, 1]) pole(x + s * 0.264, y + 0.242, 0.064, 0.25, 0.101, iron, 6);
    block(x - 0.331, y - 0.394, x + 0.332, y + 0.372);
  }
}
function duplexGarden() {
  // The open centre paths on the west side run to the real pair of
  // side-by-side doors. Only the two cantilever windows obstruct them.
  for (const [l, r] of [
    [0.397, 2.823],
    [5.497, 7.923],
  ]) {
    block(166.246, -200.29 - r, 166.761, -200.29 - l);
  }
  yardCover(162.301, -203.197, 0.132, 165.855, -200.409, 0.155, soil);
  B(162.336, -208.578, 0.131, 165.839, -205.799, 0.156, soil);
  for (const [a, b] of [
    [-208.587, -205.842],
    // The integrated service entrance widens at the Huron end.
    // Shorten the final panel and its blocker together on that build.
    [-203.172, scene.currentCity?.joined ? -201.43 : -200.365],
  ]) {
    block(162.354, a, 162.449, b);
    for (const z of [0.291, 0.858]) B(162.361, a, z, 162.462, b, z + 0.073, a < -206 ? white : iron);
    if (a < -206)
      for (let y = a + 0.008; y < b - 0.091; y += 0.132) {
        B(162.31, y, 0.181, 162.371, y + 0.107, 1.021, white);
        quad(
          v(162.305, y + 0.107, 1.013),
          v(162.305, y, 1.013),
          v(162.305, y + 0.053, 1.134),
          v(162.305, y + 0.053, 1.134),
          white,
        );
      }
    else for (let y = a + 0.036; y < b; y += 0.176) pole(162.344, y, 0.121, 1.206, 0.019, iron, 5);
    for (let x = 162.53; x < 165.582; x += 0.537)
      rod(v(x, a + 0.396, 0.157), v(x + 0.069, a + 0.382, 0.538), 0.238, lawn, 7, 0.114);
  }
  B(163.061, -206.174, 0.105, 163.174, -206.062, 1.498, white);
  B(162.954, -206.247, 1.286, 163.306, -205.973, 1.648, white);
  B(162.916, -206.271, 1.628, 163.359, -205.926, 1.683, iron);
}
export function huronYard() {
  group('沙利文街和休伦街前庭 · Sullivan east gardens and paths');
  yardCover(161.94, -236.413, 0.088, 226.757, -199.187, 0.132, lawn);
  yardCover(162.203, -278.008, 0.096, 242.349, -248.054, 0.131, lawn);
  B(166.031, -220.914, 0.115, 169.491, -208.69, 0.14, ash);
  B(162.124, -211.914, 0.119, 167.041, -208.604, 0.141, paver);
  for (let x = 162.341; x < 167.001; x += 1.102) roofPanel(x, x + 0.019, -211.901, -208.622, 0.143, ash);
  for (const [l, r] of [
    [190.884, 191.318],
    [202.47, 203.328],
    [214.529, 215.034],
  ]) {
    B(l, -236.5, 0.118, r, -210.758, 0.141, ash);
  }
  // The front gardens stop short of the paths to the porch steps.
  for (const [l, r, y] of [
    [166.722, 169.063, -236.084],
    [174.129, 177.933, -236.106],
    [183.045, 187.912, -236.133],
    [194.117, 199.991, -236.13],
    [204.184, 206.404, -236.21],
    [211.883, 214.263, -236.237],
    [215.507, 217.953, -236.241],
    [222.886, 225.873, -236.217],
  ]) {
    rail(l, r, y, 0.194, 0.663, iron, 0.151);
    for (const x of [l, r]) pole(x, y, 0.133, 0.994, 0.05, iron, 7);
    block(l, y - 0.035, r, y + 0.034);
  }
  for (const [l, r, y] of [
    [171.183, 175.594, -248.459],
    [181.176, 185.303, -248.468],
    [188.364, 190.429, -248.468],
    [195.483, 200.781, -248.362],
    [206.446, 208.696, -248.338],
    [211.462, 215.733, -248.348],
  ]) {
    B(l, y - 0.331, 0.118, r, y + 0.047, 0.411, brick);
    B(l - 0.038, y - 0.346, 0.407, r + 0.03, y + 0.065, 0.481, ash);
    for (let x = l + 0.164; x < r - 0.08; x += 0.369)
      rod(v(x, y - 0.125, 0.481), v(x - 0.093, y - 0.072, 0.787), 0.15, lawn, 7, 0.181);
    block(l, y - 0.327, r, y + 0.05);
  }

  for (const [x, y] of [
    [168.809, -234.166],
    [182.032, -233.782],
    [194.677, -235.018],
    [199.31, -235.376],
    [212.14, -234.872],
    [217.023, -233.926],
    [224.05, -233.172],
    [174.41, -251.052],
    [189.923, -251.889],
    [207.09, -250.93],
    [221.76, -251.118],
    [234.673, -250.637],
  ]) {
    B(x - 0.838, y - 0.459, 0.139, x + 0.837, y + 0.386, 0.188, soil);
    for (const d of [-0.54, 0, 0.53])
      rod(v(x + d, y, 0.168), v(x + d - 0.064, y - 0.089, 0.613), 0.284, lawn, 7, 0.171);
  }
  duplexGarden();
  serviceLane();
}
