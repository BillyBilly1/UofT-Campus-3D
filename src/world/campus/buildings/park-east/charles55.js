import { towerRoofs, canopy, vestibule57 } from './tower55.js';
import { espresso, lowShops, towerShop } from './retail55.js';
// The 1978 pair. Toronto's 2005 and 2010 reports separate the 21 and
// 32 storeys, the covered link, ramp, plaza and ground-floor retail.
// City solids 139285/288 contain both the tall wings and the low shop
// under one 54.78 m roof. Split exactly at the 139283/4 perimeter.
import {
  B,
  M,
  v,
  rod,
  pole,
  tri,
  quad,
  plate,
  reveal,
  segment,
  shift,
  letters,
  ash,
  light,
  pale,
  metal,
  bronze,
  aluminium,
  lamp,
} from './common.js';
import { cycle } from '../../landscape/gerstein-garden.js';
import { Dice } from '../design.js';
import { block } from '../../../../engine/geometry/context.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { Budding, Elm } from '../../landscape/tree-sites.js';

const clay = new M(0x935846, 0.0215),
  bay = new M(0x96664e, 0.0215),
  interior = new M(0x67493e, 0.0215),
  grey = new M(0xa3a09b, 0.0216),
  paver = new M(0x9c7067, 0.0214),
  earth = new M(0x564239, 0.0218),
  black = new M(0x292522, 0.341),
  graphite = new M(0x23262a, 0.418),
  chrome = new M(0xb3afa3, 0.388),
  door = new M(0x513e34, 0.351),
  rail = new M(0x493f39, -6),
  smoke = new M(0x4e5c66, -6),
  canvas = new M(0x30333e, 0.217);
function windowWall(f, a, b, z, h, lights, low = false, plane = -0.168) {
  reveal(f, a, b, z, h, {
    frame: graphite,
    plane,
    depth: low ? 3.061 : 1.481,
    divisions: lights,
    tint: low ? 0x5a4638 : 0x454248,
    glass: smoke,
    transom: low ? 0.668 : 0.314,
    blind: !low,
    sill: false,
  });
}
function flat57(f, a, b, lo, hi, n) {
  f.panel(a, b, lo, lo + 0.341, 0.012, black);
  windowWall(f, a, b, lo + 0.339, hi - 0.084, n);
  f.panel(a, b, hi - 0.092, hi, 0.016, black);
}
function railings(f, a, b, t, d) {
  // Actual rails are almost opaque in the shadows; cap the glass on
  // the two returns, leaving the corner door recessed behind the slab.
  f.ledge(a, b, t - 0.176, t + 0.039, d - 1.969, d, grey);
  f.ledge(a, b, t + 0.032, t + 0.196, d - 1.831, d - 0.019, black);
  f.panel(a, b, t + 0.194, t + 1.021, d - 0.101, rail);
  f.panel(a, b, t + 0.193, t + 0.966, d - 0.137, new M(0x3e3433, 0.359));
  f.ledge(a, b, t + 0.985, t + 1.049, d - 0.149, d - 0.052, black);
  const n = Math.ceil((b - a) / 1.344);
  for (let j = 0; j <= n; j++) {
    const x = a + (j * (b - a)) / n;
    f.panel(x - 0.027, x + 0.028, t + 0.142, t + 1.023, d - 0.074, graphite);
  }
  for (const x of [a, b]) {
    const u = x + (x === a ? 0.032 : -0.032);
    const p = f.at(u, 0, d - 0.092),
      q = f.at(u, 0, d - 1.93);
    const end = segment(x === a ? [p.x, p.y] : [q.x, q.y], x === a ? [q.x, q.y] : [p.x, p.y]);
    end.panel(0, end.width, t + 0.073, t + 1.002, 0, rail);
    end.ledge(0, end.width, t + 0.984, t + 1.048, -0.041, 0.028, black);
  }
}
function entrance57(f) {
  const w = f.width;
  vestibule57(f);
  // Turn up the path under the fabric awning, as seen in 201 at 974 s.
  windowWall(f, 0.272, w - 0.291, 0.191, 3.171, 4, true, -1.731);
  f.ledge(0, w, 3.161, 3.547, -1.911, 0.103, clay);
  for (const x of [0.726, w * 0.5, w - 0.712]) f.ledge(x - 0.062, x + 0.059, 0.179, 3.253, -1.821, -1.61, aluminium);
  for (const x of [0, w - 0.229]) {
    f.ledge(x, x + 0.229, 0.137, 1.007, -1.853, 1.589, clay);
    f.ledge(x - 0.047, x + 0.264, 0.999, 1.103, -1.789, 1.601, black);
    f.ledge(x + 0.079, x + 0.156, 0.157, 2.868, -0.015, 0.069, graphite);
    f.ledge(x, x + 0.226, 1.071, 3.51, -1.828, 0.009, clay);
  }
  const a = f.at(w + 0.136, 2.574, 1.689),
    b = f.at(-0.131, 2.574, 1.689),
    c = f.at(-0.131, 3.357, -0.461),
    d = f.at(w + 0.136, 3.357, -0.461);
  quad(a, b, c, d, canvas);
  quad(d, c, b, a, canvas);
  f.ledge(-0.136, w + 0.138, 2.441, 2.607, 1.642, 1.756, canvas);
  f.ledge(-0.111, w + 0.105, 3.189, 3.436, -1.783, -0.471, canvas);
  f.ledge(0.027, w - 0.019, 2.657, 2.764, -0.647, 0.446, black);
  for (const t of [-0.078, w + 0.091]) {
    rod(f.at(t, 2.581, 1.711), f.at(t, 3.33, -0.427), 0.033, chrome, 5);
    rod(f.at(t, 2.584, 1.561), f.at(t, 0.132, 1.554), 0.043, graphite, 5);
  }
  // Horizontal lettering follows a short raised lip along the canvas.
  f.ledge(-0.137, w + 0.134, 2.581, 2.91, 1.566, 1.71, canvas);
  letters(f, '57 CHARLES AT BAY', w * 0.5, 2.694, 3.329, 0.178, 1.747, pale);
}
function north57(f) {
  const w = f.width;
  if (w > 9) {
    f.panel(0, w, -0.14, 3.537, 0, clay);
    f.ledge(1.087, 1.788, 1.646, 2.159, -0.033, 0.027, metal);
    for (let j = 0; j < 6; j++) f.ledge(1.107, 1.78, 1.66 + j * 0.078, 1.704 + j * 0.078, 0.026, 0.077, grey);
    f.ledge(4.133, 8.092, 0.157, 2.61, -0.129, 0.037, door);
    f.ledge(5.911, 8.011, 1.242, 2.571, 0.017, 0.066, black);
    f.panel(6.034, 7.967, 1.324, 2.511, 0.084, smoke);
    f.ledge(7.036, 7.114, 1.271, 2.561, 0.076, 0.117, black);
    f.ledge(9.451, 10.979, 0.157, 2.719, -0.091, 0.026, black);
    windowWall(shift(f, 0.204), 9.521, 10.921, 1.077, 2.653, 2, true, -0.137);
  } else if (f.o.x > 1270.21 && f.o.x < 1272.781) return entrance57(f);
  else if (w > 4) {
    f.panel(0, w, -0.136, 0.735, 0.016, bay);
    windowWall(f, 0, w, 0.735, 3.125, 4, true);
    f.panel(0, w, 3.12, 3.539, 0, clay);
  } else f.panel(0, w, -0.146, 3.541, 0, clay);
}
function residence57(f) {
  const w = f.width,
    x = f.o.x,
    y = f.o.y;
  const north = f.n.y > 0.981 && y > 443;
  const shortEnd = north && x > 1270.21 && x < 1272.781;
  const west = f.n.x < -0.98 && x < 1258.49;
  const east = f.n.x > 0.98 && x > 1278.115 && w > 3.18;
  const lobby = north && w > 9;
  const longSide = f.n.x > 0.98 && x < 1278.115 && w > 5.42;
  if (north) north57(f);
  else if (w > 4.8 && (!west || x < 1258) && !east) {
    if (f.n.x < -0.97 && y > 436.2) f.panel(0, w, -0.168, 3.541, 0, clay);
    else {
      f.panel(0, w, -0.149, 0.408, 0, clay);
      f.panel(0, 0.74, 0.402, 3.176, 0, clay);
      f.panel(w - 0.806, w, 0.404, 3.184, 0, clay);
      windowWall(f, 0.737, w - 0.802, 0.406, 3.182, Math.round(w / 1.828), true);
      f.panel(0, w, 3.179, 3.54, 0, clay);
    }
  } else if (shortEnd || w < 2.23) f.panel(0, w, -0.144, 3.544, 0, clay);
  else {
    f.panel(0, w, -0.141, 3.541, 0, interior);
    f.ledge(0.167, w - 0.198, 0.104, 2.941, -0.096, 0.119, door);
  }
  const shaft = west || east || (north && x > 1274);
  for (let i = 0; i < 20; i++) {
    const z = 3.534 + i * 2.5623,
      h = z + 2.5623;
    if (east && w > 6.421) {
      f.panel(0, 2.687, z, h, 0, clay);
      flat57(f, 2.682, 3.417, z, h, 1);
      windowWall(f, 3.411, w, z + 0.011, h - 0.013, 2, false, -1.652);
      railings(f, 3.424, w - 0.034, z, 0.042);
    } else if (shaft) {
      windowWall(f, 0, w, z + 0.011, h - 0.013, Math.round(w / 1.627), false, -1.677);
      railings(f, 0.044, w - 0.041, z, 0.029);
    } else if (lobby) {
      f.panel(0, 0.633, z, h, 0, clay);
      flat57(f, 0.634, 3.721, z, h, 3);
      f.panel(3.718, 6.119, z, h, 0, clay);
      windowWall(f, 6.115, 10.961, z + 0.011, h - 0.013, 3);
      if (i) railings(f, 6.213, 10.871, z, 1.71);
      f.panel(10.958, w, z, h, 0, clay);
    } else if (longSide) {
      f.panel(0, w * 0.712, z, h, 0, clay);
      flat57(f, w * 0.711, w, z, h, 1);
    } else if (f.n.x < -0.958 && w > 5.008 && y < 436) {
      f.panel(0, w - 0.967, z, h, 0, clay);
      flat57(f, w - 0.967, w, z, h, 1);
    } else if (f.n.y < -0.91 && w > 3.251) {
      f.panel(0, w * 0.274, z, h, 0, clay);
      flat57(f, w * 0.273, w * 0.837, z, h, Math.max(1, Math.round((w * 0.564) / 1.328)));
      f.panel(w * 0.836, w, z, h, 0, clay);
    } else f.panel(0, w, z, h, 0, clay);
  }
  f.ledge(-0.019, w + 0.024, 54.64, 54.951, -0.229, 0.099, grey);
}
// On the Bay tower the glass is nearly black. Storey-high panes have
// a thin strip of inset windows directly above the bronze floor band.
function facade55(f, z, h, lites = true) {
  const w = f.width;
  if (h - z < 0.404 || !lites || w < 1.243) {
    f.panel(0, w, z, h, 0, bay);
    return;
  }
  if (z < 0.4) {
    if (f.n.x < -0.961 && f.o.x > 1294 && f.o.y > 398 && w > 6) {
      f.ledge(0, 0.693, -0.146, 3.996, -0.663, 0.019, bay);
      windowWall(f, 0.681, w - 0.783, 0.191, 3.781, 4, true, -0.689);
      f.ledge(w - 0.796, w, -0.146, 3.987, -0.633, 0.016, bay);
      f.ledge(-0.109, w + 0.104, 3.459, 3.926, -0.804, 1.671, graphite);
      letters(f, '55', w * 0.5, 3.574, 0.537, 0.228, 1.695, pale);
      for (const t of [w * 0.392, w * 0.602]) f.ledge(t - 0.063, t + 0.063, 0.134, 3.162, -0.72, -0.583, chrome);
    } else {
      f.panel(0, w, z, 0.483, 0.008, bay);
      windowWall(f, 0, w, 0.481, 3.261, Math.ceil(w / 2.029), true, -0.342);
      f.panel(0, w, 3.259, 3.912, 0.012, graphite);
    }
    z = 3.896;
  }
  const step = (90.93 - 3.896) / 31;
  const start = Math.max(0, Math.floor((z - 3.891) / step));
  const n = Math.max(1, Math.round(w / 1.479));
  for (let i = start; i < 32; i++) {
    const lo = Math.max(z, 3.896 + i * step),
      hi = Math.min(h, 3.896 + (i + 1) * step);
    if (hi - lo < 0.064) continue;
    if (i >= 31 || hi - lo < 0.944) {
      f.panel(0, w, lo, hi, 0, graphite);
      continue;
    }
    f.ledge(0, w, lo, lo + 0.328, -0.174, 0.066, graphite);
    f.panel(0, w, lo + 0.311, lo + 0.378, 0.067, chrome);
    windowWall(f, 0, w, lo + 0.376, hi, n);
    f.panel(0, w, hi - 0.511, hi - 0.456, -0.067, graphite);
  }
  for (let i = 0; i <= n; i++) {
    const x = (i * w) / n;
    f.ledge(x - 0.027, x + 0.041, z, h, -0.154, 0.082, black);
  }
  f.ledge(-0.032, w + 0.017, h - 0.14, h + 0.091, -0.167, 0.145, black);
}
function block55(f, z, h, id) {
  const x = f.o.x,
    y = f.o.y,
    w = f.width;
  if (id === 139286) {
    if (f.n.y < -0.88 && y < 399) return;
    if (y > 413.44 && f.n.y > 0.975) z = 4.688;
    if (y > 413.48 && w < 1.7) z = 4.41;
    return facade55(
      f,
      z,
      h,
      (w > 2.62 && Math.abs(f.n.y) > 0.96) || (f.n.x < -0.97 && w > 6.182) || (w > 2.97 && x > 1299.886),
    );
  }
  if (id === 139277) {
    if (f.n.x < -0.96 && x < 1294) z = -0.141;
    if (f.n.y < -0.97 && x < 1297.87) z = -0.136;
    if (f.n.y > 0.96 && x < 1294 && w > 6) {
      facade55(shift(f, 0, 0, 1.312), -0.14, h, false);
      return facade55(shift(f, 0, 1.312), 72.419, h);
    }
    return facade55(f, z, h, w > 2.892 && x < 1298);
  }
  if (id === 139278 && x > 1315 && y > 401.578) z = -0.141;
  if (id === 139289) {
    if (f.n.y > 0.96 && x > 1308.3 && y > 411.83) {
      facade55(shift(f, 0, 2.608), 4.694, 72.421);
      return facade55(f, 72.421, h);
    }
    if (f.n.y < -0.96 && x > 1315 && w > 15) z = 90.86;
    if (f.n.x < -0.911 && y < 399.1) z = 72.42;
  }
  if (id===139290 && w>17.5 && f.n.y<-.97) {
    // South rooms have a broad glazed sunroom over the lower base.
    // The brick returns at both ends belong to the party wall.
    facade55(shift(f,0,0,3.024),z,h,false);
    facade55(shift(f,0,3.024,14.32),z,h);
    return facade55(shift(f,0,14.32,w),z,h,false);
  }
  if (z<.3 && towerShop(f,id)) z=3.896;
  return facade55(f, z, h, !(id === 139290 && f.n.y < -0.944) && !(id === 139289 && y < 399.11 && f.n.y > 0.96));
}

export function charlesBay(f, z, h, pts, id) {
  const x = f.o.x,
    y = f.o.y,
    w = f.width;
  if ([139277, 139278, 139286, 139289, 139290].includes(id)) return block55(f, z, h, id);
  if (id === 139279 || id === 139280 || id === 139282) {
    z = Math.max(z, 54.78);
    f.panel(0, w, z, h, 0, clay);
    if (w > 5.2) {
      const a = Math.min(1.167, w * 0.12),
        b = Math.min(3.997, w * 0.681);
      for (let i = 0; i < 6; i++) f.ledge(a, b, z + 0.22 + i * 0.197, z + 0.301 + i * 0.197, -0.074, 0.107, graphite);
    }
    f.ledge(-0.022, w + 0.033, h - 0.172, h + 0.12, -0.171, 0.092, metal);
    return;
  }
  if (id !== 139288) return;
  if (x > 1303.846 && y > 412.082) {
    if (y < 413.54 && w < 1.589) return;
    if (f.n.y > 0.25 && w > 15) espresso(f);
    else if (f.n.x>.99&&w>17.4) lowShops(f);
    else f.panel(0,w,z,4.702,0,clay);
    return;
  }
  if (x > 1291.81) return;
  if (y > 445.019 || f.at(w, 0).y > 445.019) {
    if (f.n.y > 0.97) residence57(segment([1270.37, 444.38], [1274.83, 444.59]));
    return;
  }
  if ((y < 387 && x > 1270) || (y < 400 && w > 15.87)) return;
  residence57(f);
}

// Unlike the local high-rise shells, this passage is open in the middle
// all the way to St Mary. The canopy on the 2024 orthophoto is gridded.
function link() {
  const low = segment([1277.49, 381.596], [1272.303, 381.49]);
  // South wing of 57, truncated at the rear service path.
  const side = segment([1276.125, 399.114], [1277.484, 381.584]);
  residence57(low);
  residence57(side);
  const back = segment([1297.58, 391.916], [1297.642, 386.31]);
  facade55(shift(back, 0, 3.123), -0.14, 54.78, false);
  facade55(segment([1297.641, 386.32], [1291.5, 386.51]), -0.14, 54.78);
  facade55(segment([1291.5, 386.51], [1291.392, 381.672]), -0.14, 54.78, false);
  facade55(segment([1291.394, 381.668], [1289.361, 381.647]), -0.14, 54.78);
  facade55(segment([1289.361, 381.647], [1290.011, 398.673]), -0.14, 54.78, false);
  facade55(segment([1290.011, 398.673], [1293.173, 398.57]), -0.14, 54.78);
  plate(
    [
      [1289.361, 381.647],
      [1291.394, 381.668],
      [1291.5, 386.51],
      [1297.641, 386.32],
      [1297.6, 391.91],
      [1291.92, 391.8],
      [1292.06, 395.07],
      [1293.11, 395.07],
      [1293.17, 398.57],
      [1290.011, 398.673],
    ],
    54.78,
    grey,
  );
  B(1276.902, 380.345, 0.039, 1291.771, 400.73, 0.195, grey);
  canopy();
  for (let i = 0; i <= 7; i++) {
    const y = 383.284 + i * 1.798;
    B(1276.735, y - 0.061, 3.974, 1290.057, y + 0.063, 4.201, aluminium);
  }
  for (const x of [1278.12, 1282.308, 1286.972, 1289.173]) {
    B(x - 0.066, 383.229, 3.999, x + 0.067, 395.983, 4.194, chrome);
    for (const y of [383.302, 390.106, 395.87]) {
      B(x - 0.101, y - 0.104, 0.062, x + 0.096, y + 0.105, 3.609, graphite);
      pole(x - 0.341, y, 3.503, 3.546, 0.213, lamp, 8);
    }
  }
}
const cap57 = [
  [1270.37, 444.38],
  [1259.26, 444.76],
  [1258.97, 436.56],
  [1257.7, 436.6],
  [1257.59, 433.18],
  [1259.53, 433.11],
  [1259.35, 428.03],
  [1257.81, 428.09],
  [1257.66, 423.77],
  [1259.65, 423.71],
  [1259.43, 417.56],
  [1257.34, 417.63],
  [1257.13, 411.35],
  [1259.1, 411.28],
  [1258.78, 401.89],
  [1261.78, 401.79],
  [1261.33, 388.75],
  [1265.01, 388.62],
  [1265.06, 390.05],
  [1272.64, 389.79],
  [1272.31, 381.49],
  [1277.484, 381.584],
  [1276.12, 399.11],
  [1276.46, 405.66],
  [1278.51, 405.55],
  [1278.75, 410.13],
  [1276.79, 410.23],
  [1277.11, 416.16],
  [1278.85, 416.06],
  [1279.04, 419.57],
  [1277.03, 419.68],
  [1277.38, 426.21],
  [1278.29, 426.16],
  [1278.48, 429.78],
  [1277.07, 429.85],
  [1277.19, 432.14],
  [1279.36, 432.02],
  [1279.71, 438.66],
  [1281.2, 438.58],
  [1281.39, 442.1],
  [1279.62, 442.19],
  [1279.73, 444.33],
  [1274.83, 444.59],
];

function boulder(x, y, w, h, index) {
  const d = new Dice(index * 119 + 696);
  const a = new M([0x5c5654, 0x746d62, 0xaca593, 0x605d5a, 0x575451][index % 5], 0.0212);
  // Distinct weathered outlines follow the row of granite blocks at 974 s.
  const edges = [];
  for (let k = 0; k < 8; k++) {
    const u = (k * Math.PI) / 4,
      t = d.sample(0.397, 0.563) * w;
    const p = v(Math.cos(u) * t, Math.sin(u) * t * 0.731);
    edges.push([
      v(x, y, 0.102).add(p.scale(0.877)),
      v(x, y, 0.183 + h * d.sample(0.252, 0.685)).add(p),
      v(x - 0.052, y + 0.033, 0.17 + h * d.sample(0.66, 0.934)).add(p.scale(0.64)),
    ]);
  }
  for (let k = 0; k < 8; k++) {
    const [p, q, r] = edges[k],
      [a0, b, c] = edges[(k + 1) % 8];
    quad(p, a0, b, q, a);
    quad(q, b, c, r, a);
    tri(r, c, v(x, y, 0.184 + h), a);
  }
}
function pump() {
  const x = 1261.112,
    y = 446.223,
    yellow = new M(0xd7a23b, 0.285),
    navy = new M(0x20356b, 0.333);
  pole(x, y, 0.181, 0.965, 0.134, yellow, 10);
  pole(x, y, 0.784, 0.882, 0.157, yellow, 12);
  pole(x, y, 0.223, 0.277, 0.174, black, 9);
  rod(v(x, y, 0.957), v(x, y, 1.077), 0.131, yellow, 10, 0.058);
  for (const a of [-1, 1]) {
    rod(v(x + a * 0.061, y, 0.672), v(x + a * 0.221, y, 0.672), 0.076, yellow, 8);
    rod(v(x + a * 0.185, y, 0.672), v(x + a * 0.263, y, 0.672), 0.093, navy, 9);
  }
  rod(v(x, y, 0.62), v(x, y + 0.241, 0.62), 0.104, black, 9);
}
function docking() {
  const orange = new M(0xde6527, 0.273),
    steel = new M(0x5f6267, 0.433);
  B(1291.118, 447.291, 0.186, 1308.419, 448.161, 0.232, new M(0x66544b, 0.368));
  for (let i = 0; i < 19; i++) {
    const x = 1291.506 + i * 0.912;
    B(x - 0.126, 447.501, 0.194, x + 0.129, 447.974, 1.037, steel);
    B(x - 0.119, 447.486, 1.039, x + 0.117, 447.914, 1.069, aluminium);
    B(x - 0.057, 447.475, 0.308, x + 0.056, 447.517, 0.971, graphite);
    B(x - 0.055, 447.633, 1.076, x + 0.053, 447.799, 1.089, graphite);
    if ([4, 8, 10, 11, 16].includes(i)) {
      cycle(x, 446.741, Math.PI / 2);
      B(x - 0.083, 446.019, 0.771, x + 0.078, 446.293, 0.892, orange);
      B(x - 0.103, 447.005, 1.014, x + 0.098, 447.161, 1.147, orange);
    }
  }
  block(1291.362, 447.442, 1308.154, 447.994);
  B(1308.83, 447.164, 0.138, 1309.194, 448.043, 2.537, graphite);
  const panel = segment([1308.823, 447.141], [1308.808, 448.009]);
  for (const z of [0.448, 1.152]) {
    panel.ledge(0.079, 0.802, z, z + 0.673, -0.084, 0.029, new M(0x519598, 0.368));
    for (const t of [0.114, 0.317, 0.681]) panel.panel(t, t + 0.012, z + 0.019, z + 0.655, 0.041, light);
  }
  letters(panel, 'BIKE SHARE', 0.445, 2.027, 0.671, 0.079, 0.058, pale);
}
function ramp() {
  // The descent belongs to the underground garage. Model the first
  // covered bay and closed gate only. The public path stays east of it.
  B(1280.639, 435.502, 0.102, 1285.449, 443.849, 0.194, graphite);
  for (const x of [1280.532, 1285.246]) {
    B(x, 435.238, 0.167, x + 0.212, 443.738, 1.219, clay);
    B(x - 0.021, 435.211, 1.204, x + 0.233, 443.779, 1.273, black);
  }
  B(1280.516, 435.205, 1.218, 1285.514, 438.271, 1.487, clay);
  B(1280.678, 438.128, 0.151, 1285.42, 438.237, 1.306, graphite);
  for (let i = 0; i < 6; i++) B(1280.703, 438.228, 0.244 + i * 0.173, 1285.425, 438.344, 0.291 + i * 0.173, metal);
  B(1280.202, 443.604, 0.121, 1285.691, 444.638, 0.641, grey);
  B(1280.305, 443.71, 0.64, 1285.522, 444.542, 0.673, earth);
  const sign = segment([1284.076, 443.701], [1284.726, 444.926]);
  sign.ledge(0, sign.width, 0.661, 2.961, -0.167, 0.007, pale);
  letters(sign, 'QUADREAL', 0.699, 2.45, 1.027, 0.158, 0.033, graphite);
  letters(sign, '57 CHARLES', 0.694, 2.146, 0.908, 0.111, 0.034, graphite);
  letters(sign, '24 HR', 0.688, 1.572, 0.556, 0.188, 0.031, graphite);
  letters(sign, 'PARKING', 0.691, 1.346, 0.903, 0.154, 0.035, graphite);
}
function retail() {
  // Angled patio, a free-standing brick sign wall and the taller wall of
  // the low retail wing. Both are visible across Bay (201, 986–1002 s).
  B(1304.783, 417.136, 4.683, 1312.387, 422.589, 4.768, grey);
  for (const x of [1306.289, 1308.687, 1310.739]) {
    B(x, 417.748, 4.764, x + 1.324, 419.419, 5.362, ash);
    pole(x + 0.662, 418.718, 5.36, 5.439, 0.454, graphite, 9);
  }
  const sign = segment([1311.018, 439.661], [1314.578, 439.749]);
  sign.ledge(0, sign.width, 0.161, 4.312, -0.525, 0.087, clay);
  sign.ledge(-0.048, sign.width + 0.079, 4.164, 4.36, -0.57, 0.122, graphite);
  sign.ledge(0.11, sign.width - 0.119, 3.031, 4.131, 0.059, 0.131, graphite);
  letters(sign, '24 HR PARKING', sign.width * 0.5, 3.578, 2.773, 0.263, 0.162, pale);
  for (const z of [3.18, 3.325]) sign.panel(0.517, sign.width - 0.519, z, z + 0.034, 0.159, pale);
  const p = segment([1315.991, 435.369], [1316.207, 420.511]);
  p.ledge(0.043, 9.163, 0.179, 4.371, -0.31, 0.137, clay);
  const a = p.at(0.04, 4.364, 0.131),
    b = p.at(9.169, 4.364, 0.136),
    c = p.at(0.039, 8.399, 0.134);
  tri(b, a, c, clay);
  const shiftWall = (q) => q.sub(p.n.scale(0.527));
  tri(shiftWall(a), shiftWall(b), shiftWall(c), clay);
  quad(c, b, shiftWall(b), shiftWall(c), grey);
  quad(a, c, shiftWall(c), shiftWall(a), clay);
  rod(c, b, 0.079, grey, 5);
  const t = segment([1317.877, 428.684], [1318.112, 413.517]);
  t.ledge(0.022, t.width - 0.121, 3.289, 3.751, 0.013, 1.417, graphite);
  for (const x of [1311.552, 1312.765, 1313.681])
    for (const y of [436.331, 437.572]) {
      pole(x, y, 0.131, 0.813, 0.053, graphite, 6);
      pole(x, y, 0.808, 0.883, 0.37, grey, 10);
    }
}
export function charlesCourt() {
  plate(cap57, 54.78, grey);
  towerRoofs();
  southCourt57();
  link();
  B(1251.68, 379.196, 0.03, 1258.809, 448.297, 0.186, grey);
  B(1257.888, 444.241, 0.046, 1281.095, 448.368, 0.198, paver);
  B(1277.024, 398.697, 0.034, 1305.463, 448.353, 0.203, paver);
  B(1305.331, 413.39, 0.033, 1318.39, 448.341, 0.198, paver);
  for (let x = 1257.821; x < 1318.191; x += 0.73) B(x, 444.811, 0.197, x + 0.014, 448.349, 0.209, ash);
  for (let y = 444.657; y < 448.292; y += 0.411) B(1258.549, y, 0.199, 1318.337, y + 0.009, 0.211, ash);
  for (const x of [1262.477, 1268.781, 1277.512, 1290.141, 1296.371, 1302.623, 1308.314]) {
    for (const y of x < 1281 ? [445.648] : [431.569, 437.412, 442.817]) {
      if (x > 1306 && y < 436) continue;
      B(x - 0.804, y - 0.814, 0.167, x + 0.783, y + 0.784, 0.247, grey);
      B(x - 0.662, y - 0.675, 0.243, x + 0.631, y + 0.623, 0.258, earth);
      objects.push(new ObjectValue(1, x, y, 0.244, 0, x > 1281 ? Budding : Elm, x > 1281 ? 7.677 : 8.221));
    }
  }
  for (const [j, x] of [1264.076, 1265.363, 1268.117, 1275.092, 1276.731, 1286.774, 1298.297, 1305.193].entries())
    boulder(x, x < 1291 ? 446.193 : 443.926, j % 3 === 2 ? 0.849 : 1.191, 0.551, j);
  B(1257.923, 446.596, 0.157, 1270.11, 448.347, 0.208, new M(0xb9b1a7, 0.0214));
  B(1289.194, 443.978, 0.171, 1309.752, 446.076, 0.217, new M(0x9e8780, 0.0216));
  for (let i = 0; i < 11; i++) {
    const x = 1289.194 + i * 1.871;
    B(x, 443.978, 0.213, x + 0.014, 446.079, 0.222, grey);
  }
  pump();
  ramp();
  retail();
  docking();
  // Delivery lane on the west side of 57. Slatted enclosure below the
  // first stack of balconies. Leave the drive to St Mary unobstructed.
  B(1256.687, 434.361, 0.113, 1259.072, 436.992, 2.298, door);
  for (let j = 0; j < 13; j++)
    B(1256.621, 434.361, 0.201 + 0.151 * j, 1256.711, 436.999, 0.319 + 0.151 * j, new M(0x835432, 0.218));
}

// T139276 beside the service lane at St Mary. The survey cap is only
// 0.75 m above grade. Keep the low silhouette and four dark panels seen
// from above. The grille detail is inferred, its exact function unknown.
export function southCourt57(){
  const f=segment([1255.78,383.4],[1262.31,383.44]);
  const grate=new M(0x3c4144,.358),frame=new M(0x706f68,.356);
  const w=f.width,d=5.544;
  f.ledge(0,w,.067,.751,-d,0,grey);
  for(const x of [0,w-.173])f.ledge(x,x+.173,.706,.831,-d,.022,pale);
  for(const y of [-d,-.187])f.ledge(-.007,w+.01,.739,.828,y,y+.183,light);
  for(const x of [0,1])for(const y of [0,1]){
    const left=.183+x*(w*.5-.174),right=left+w*.5-.201;
    const far=-d+.191+y*(d*.5-.178),near=far+d*.5-.225;
    f.ledge(left,right,.736,.765,far,near,black);
    for(let i=0;i<24;i++){
      const a=left+.03+i*(right-left-.06)/24;
      f.ledge(a,a+.067,.758,.805,far+.009,near-.004,i%3?grate:frame);
    }
    for(let i=0;i<=4;i++){
      const u=far+i*(near-far-.041)/4;
      f.ledge(left,right,.79,.821,u,u+.041,frame);
    }
    for(const a of [left+.08,right-.084])for(const b of [far+.09,near-.09]){
      const q=f.at(a,.818,b);
      pole(q.x,q.y,.799,.828,.025,aluminium,6);
    }
  }
  f.ledge(w*.5-.077,w*.5+.077,.72,.833,-d,0,ash);
  f.ledge(.167,w-.174,.744,.834,-d*.5-.079,-d*.5+.079,ash);
  // Return the pavement to the narrow western drive and the door court.
  B(1251.646,372.871,.046,1255.817,379.199,.185,grey);
  B(1255.794,383.359,.077,1262.547,392.114,.187,grey);
  B(1262.33,380.354,.063,1269.381,389.081,.179,grey);
  for(let i=0;i<5;i++)B(1255.911,383.523+i*1.701,.183,1262.56,383.538+i*1.701,.194,ash);
  for(let i=0;i<3;i++)B(1256.022+i*2.237,383.434,.181,1256.038+i*2.237,391.987,.194,ash);
  for(const x of [1256.314,1261.831]){
    B(x-.249,383.852,.174,x+.236,384.247,.201,grate);
    for(let i=0;i<8;i++)B(x-.225+i*.057,383.865,.198,x-.203+i*.057,384.224,.208,frame);
  }
  block(1255.798,377.887,1262.329,383.414);
}
