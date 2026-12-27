// Myhal Centre, 55 St George. Use the actual relationship of the regular
// 14-bay frame, the tall middle bays and the closely spaced end screens.
// Local x increases leftwards from the street, positive d is outside.
import { M } from './bloor/detail.js';
import { glazing, upperPane, railPane } from './interiors.js';

const concrete = new M(0xccc9c0, 0.0214);
const sill = new M(0xb7b4ad, 0.0214);
const light = new M(0xdaded9, 0.0214);
const bead = new M(0x737779, 0.398);
const alloy = new M(0x464f53, 0.421);
const graphite = new M(0x242c31, 0.385);
const spandrel = new M(0x77838a, 0.401);
const birch = new M(0xb3835f, 0.0218);
const glass = glazing(upperPane);
const buff = [0xd4bb95, 0xd3ba98, 0xd9c29f].map((c) => new M(c, 0.0215));
const interior = [0x56565a, 0x47505a, 0x615b56, 0x4c5357, 0x645e55].map((c) => new M(c, 0.191));
const track = new M(0xffebbf, 1.385);
const blind = [0x827f7a, 0x9d988f, 0x98968d].map((c) => new M(c, 0.0218));

function room(f, a, b, z, h, plane, index, deep = false) {
  const width = b - a,
    mid = (a + b) * 0.5;
  const rear = plane - (deep ? 4.266 : 2.23);
  const tint = deep ? birch : interior[index % 5];
  // A solid slab, recessed ceiling, partition and bench run behind each
  // pane. The stagger of the opening vents follows the upper floors.
  f.panel(a, b, z, h, rear, tint);
  f.ledge(a, b, z, z + 0.094, rear, plane + 0.119, alloy);
  f.ledge(a, b, h - 0.225, h, rear, plane + 0.119, graphite);
  for (const x of [a, b]) f.ledge(x - 0.039, x + 0.039, z, h, rear, plane + 0.086, graphite);
  f.panel(a + 0.014, b - 0.014, z + 0.068, h - 0.094, plane, glass);
  const operable = !deep && z >= 19.6 && index % 4 !== 0;
  if (operable) {
    const hinge = b - Math.min(0.516, width * 0.305);
    f.ledge(hinge - 0.024, hinge + 0.024, z + 0.046, h - 0.109, plane - 0.078, plane + 0.033, graphite);
    const start = hinge < mid ? a : hinge,
      stop = hinge < mid ? hinge : b;
    for (const y of [z + 0.732, h - 0.612]) f.panel(start, stop, y - 0.027, y + 0.027, plane + 0.048, graphite);
    f.panel(start, stop, h - 0.599, h - 0.22, plane + 0.023, spandrel);
  }
  if (deep) {
    f.ledge(mid - 0.027, mid + 0.027, z + 0.026, h - 0.055, plane - 0.079, plane + 0.077, alloy);
    f.ledge(a, b, z + 2.773, z + 2.841, plane - 0.083, plane + 0.096, graphite);
    f.ledge(a + 0.039, b - 0.061, z + 0.37, z + 0.439, plane - 1.688, plane - 1.207, birch);
    f.ledge(a + 0.105, b - 0.116, z + 0.11, z + 0.369, plane - 1.647, plane - 1.411, sill);
    f.ledge(a + 0.04, b - 0.04, h - 0.618, h - 0.58, rear, plane - 2.355, sill);
    f.ledge(a + 0.043, b - 0.043, h - 0.642, h - 0.604, plane - 2.431, plane - 2.362, track);
  } else if (index % 4 === 2) {
    const y = h - 0.54 - ((index * 13) % 11) * 0.134;
    f.panel(a + 0.062, b - 0.046, y, h - 0.172, plane - 0.307, blind[index % 3]);
    f.ledge(a + 0.063, b - 0.049, y - 0.061, y - 0.009, plane - 0.325, plane - 0.286, bead);
  } else if (index % 5 === 1 && width > 1.01) {
    f.ledge(a + 0.067, b - 0.073, z + 0.107, z + 0.794, plane - 1.913, plane - 1.74, alloy);
    f.ledge(a + 0.024, b - 0.057, z + 0.785, z + 0.853, plane - 1.939, plane - 1.146, birch);
    f.ledge(mid - 0.21, mid + 0.208, z + 0.856, z + 1.183, plane - 1.58, plane - 1.524, graphite);
  }
  if (index % 3 === 0 || deep) f.ledge(a + 0.054, b - 0.057, h - 0.32, h - 0.204, plane - 1.223, plane - 1.16, track);
}

function blade(f, x, z, h, d, half = 0.093, base = -0.478) {
  f.ledge(x - half, x + half, z, h, base, d, concrete);
  f.panel(x - half + 0.007, x + half - 0.007, z + 0.012, h - 0.011, d + 0.007, light);
}
function glazedFrieze(f, a, b, z, h, n, depth) {
  for (let k = 0; k < n; k++) {
    const left = a + (k * (b - a)) / n,
      right = a + ((k + 1) * (b - a)) / n;
    room(f, left + 0.059, right - 0.059, z, h, -0.173, k + 2, true);
    blade(f, left, z, h, depth, 0.079);
  }
  blade(f, b, z, h, depth, 0.079);
}
function brickBay(f, a, b, z, h, index, orientation, tall = false) {
  const west = orientation === 'W',
    south = orientation === 'S',
    east = orientation === 'E';
  const gap = west || east ? 0.748 : 0.328;
  // The pale infill is to the viewer's left of each window. The paired
  // courses have no opening vent and a thinner spandrel at the midpoint.
  const left = a + 0.151,
    x = left + (b - a - 0.316) * (tall ? 0.534 : south ? 0.478 : 0.627);
  const plane = -0.173;
  f.ledge(x, b, z, h, -0.698, -0.048, buff[index % 3]);
  f.ledge(a, left, z, h, -0.698, -0.049, concrete);
  f.ledge(x - 0.051, x + 0.052, z, h, -0.446, 0.044, bead);
  if (tall) {
    const mid = (z + h) * 0.5,
      work = (l, u) => room(f, left, x - 0.031, l, u, plane, index + Math.round(l));
    work(z, mid);
    work(mid, h);
    f.ledge(left + 0.038, x - 0.068, mid - 0.311, mid + 0.406, plane + 0.035, plane + 0.124, spandrel);
    f.ledge(left, x - 0.029, mid + 0.386, mid + 0.452, plane + 0.055, plane + 0.147, graphite);
    f.ledge(left, x - 0.029, mid - 0.352, mid - 0.289, plane + 0.05, plane + 0.142, graphite);
  } else room(f, left, x - 0.031, z, h, plane, index);
  blade(f, a, z, h, gap);
}
// Building 87, U of T Campus & Facilities Planning, level 8 (sheet 10).
// North points left on that plan. The east screen is open at this level,
// with two outward-opening leaves into the terrace from the room behind.
function eastTerrace(f, a, b, z, h) {
  const l = a + 0.995,
    r = b - 0.995;
  const wall = -5.687,
    floor = z + 0.192,
    rear = wall - 4.694;
  f.ledge(a, b, z - 0.181, floor, rear, -0.572, sill);
  f.ledge(a, b, h - 0.338, h, rear, -0.917, concrete);
  f.ledge(a, l, z, h, rear, -0.074, buff[1]);
  f.ledge(r, b, z, h, rear, -0.074, buff[1]);
  for (const x of [l, r]) {
    f.ledge(x - 0.06, x + 0.06, floor, h - 0.194, wall, -0.334, bead);
    for (let i = 0; i < 6; i++) {
      const d = wall + 0.844 * i;
      f.ledge(x - 0.076, x + 0.076, floor, h - 0.337, d, d + 0.022, alloy);
    }
  }
  // Shallow concrete apron, sill drain and glass windbreak.
  for (let j = 0; j < 14; j++) {
    const u = l + ((r - l) * j) / 14,
      v = l + ((r - l) * (j + 1)) / 14;
    f.ledge(u + 0.007, v - 0.007, floor - 0.006, floor + 0.021, wall, -1.326, j % 3 === 1 ? light : concrete);
    f.panel(u + 0.014, v - 0.014, floor + 0.112, floor + 1.123, -1.171, glazing(railPane));
    f.ledge(u - 0.024, u + 0.024, floor, floor + 1.186, -1.228, -1.118, alloy);
  }
  f.ledge(l, r, floor - 0.07, floor + 0.133, -1.289, -1.056, graphite);
  f.ledge(l, r, floor + 1.093, floor + 1.175, -1.252, -1.046, bead);
  f.ledge(l, r, h - 1.246, h - 0.212, -1.116, -0.878, spandrel);
  f.ledge(l, r, h - 1.257, h - 1.189, -1.204, -0.807, alloy);
  // Glazing set well back from the screen, interrupted by a door at each end.
  f.panel(l, r, floor, h - 0.276, rear, interior[2]);
  f.ledge(l, r, floor, floor + 0.087, wall - 0.077, wall + 0.127, alloy);
  f.ledge(l, r, floor + 2.519, floor + 2.613, wall - 0.126, wall + 0.051, graphite);
  f.ledge(l, r, h - 0.572, h - 0.291, wall - 0.133, wall + 0.091, graphite);
  const u = l + 2.144,
    v = r - 2.144;
  const divisions = [l, l + 1.126, u];
  for (let i = 1; i <= 8; i++) divisions.push(u + ((v - u) * i) / 8);
  divisions.push(r - 1.126, r);
  for (let i = 0; i < divisions.length - 1; i++) {
    const a0 = divisions[i],
      b0 = divisions[i + 1];
    f.panel(a0, b0, floor + 0.061, h - 0.455, wall, glass);
    f.ledge(a0 - 0.048, a0 + 0.048, floor, h - 0.281, wall - 0.126, wall + 0.094, graphite);
    if (i === 1 || i === divisions.length - 3) {
      const x = i === 1 ? b0 - 0.158 : a0 + 0.158;
      f.ledge(x - 0.025, x + 0.025, floor + 0.847, floor + 1.582, wall + 0.133, wall + 0.179, bead);
      for (const y of [floor + 0.848, floor + 1.545])
        f.ledge(x - 0.022, x + 0.022, y, y + 0.034, wall - 0.031, wall + 0.162, bead);
      f.ledge(a0, b0, floor + 0.071, floor + 0.246, wall - 0.081, wall + 0.059, graphite);
    }
  }
  for (const x of [u + 1.684, v - 1.684]) {
    f.ledge(x - 0.181, x + 0.181, floor, h - 0.231, wall - 0.738, wall - 0.198, concrete);
    f.ledge(x - 1.986, x + 1.986, h - 0.402, h - 0.317, wall - 2.835, wall - 2.748, track);
  }
  f.ledge(u, v, floor, floor + 0.713, wall - 3.421, wall - 3.131, alloy);
  f.ledge(u - 0.042, v + 0.042, floor + 0.703, floor + 0.79, wall - 3.584, wall - 2.842, birch);
}

function ribbons(f, kind) {
  const w = f.width;
  const north = kind === 'N',
    south = kind === 'S';
  const count = north ? 15 : 14,
    depth = north ? 0.194 : south ? 1.035 : 0.27;
  const story = [10.338, 19.66, 24.476, 29.298, 34.104, 38.981];
  for (let level = 0; level < story.length - 1; level++) {
    const z = story[level],
      h = story[level + 1];
    const elevated = level > 0;
    const dense = kind === 'W' && elevated,
      gap = kind === 'E' && elevated;
    for (let i = 0; i < count; i++) {
      const a = (w * i) / count,
        b = (w * (i + 1)) / count;
      const index = level * count + i + 1;
      if (dense && i < 4) continue;
      if (gap && i >= 4 && i <= 9) continue;
      if (gap && i > 9 && i !== 11) {
        f.ledge(a, b, z, h, -0.492, -0.067, buff[(index + 1) % 3]);
        blade(f, a, z, h, 0.708);
        continue;
      }
      brickBay(f, a, b, z, h, index, kind, !elevated);
    }
    if (dense) {
      const width = (4 * w) / count;
      for (let k = 0; k < 8; k++) {
        const a = (width * k) / 8,
          b = (width * (k + 1)) / 8;
        room(f, a + 0.094, b - 0.094, z, h, -0.18, level * 13 + k);
        blade(f, a, z, h, 0.756);
      }
    }
    if (gap) {
      const a = (4 * w) / count,
        b = (10 * w) / count;
      if (level === 4) eastTerrace(f, a, b, z, h);
      else
        for (let k = 0; k < 12; k++) {
          const l = a + ((b - a) * k) / 12,
            r = a + ((b - a) * (k + 1)) / 12;
          room(f, l + 0.024, r - 0.024, z, h, -1.123, indexEast(k, level));
          f.ledge(l - 0.035, l + 0.035, z, h, -1.257, -0.973, graphite);
          f.panel(l, r, h - 0.624, h - 0.15, -1.062, spandrel);
        }
      f.ledge(a, b, z - 0.18, z + 0.217, -1.303, -0.584, bead);
    }
    if (north || south || !gap) {
      f.ledge(0, w, z - 0.19, z + 0.073, -0.417, depth, concrete);
      f.ledge(0, w, z + 0.059, z + 0.12, -0.184, depth + 0.033, light);
    } else {
      for (const [a, b] of [
        [0, (4 * w) / count],
        [(10 * w) / count, w],
      ])
        f.ledge(a, b, z - 0.189, z + 0.075, -0.283, depth, concrete);
    }
    blade(f, w, z, h, north ? 0.378 : south ? 0.52 : 0.733);
    if (south) f.ledge(0, w, h - 0.221, h - 0.163, -0.223, 1.092, bead);
  }
}
function indexEast(i, j) {
  return 17 * i + 3 * j + 2;
}
export function myhalElevation(f, kind) {
  const w = f.width;
  // On St George, the first band over the entrance is all glass. The
  // next band spans two storeys. The top four have a tighter south end.
  if (kind === 'W') glazedFrieze(f, 0, w, 6.061, 10.338, 28, 0.727);
  else if (kind === 'E') glazedFrieze(f, 0, w, 6.061, 10.338, 22, 0.558);
  else {
    for (let i = 0; i < 14; i++) brickBay(f, (w * i) / 14, (w * (i + 1)) / 14, 6.022, 10.338, i + 3, kind);
  }
  f.ledge(-0.06, w + 0.061, 5.939, 6.123, -0.72, kind === 'W' ? 1.219 : 0.683, light);
  ribbons(f, kind);
  if (kind === 'E') {
    const x = (w * 4) / 14,
      t = (w * 6) / 14;
    for (let k = 0; k < 12; k++) {
      const a = x + (t * k) / 12;
      blade(f, a, 19.661, 39.058, 0.929, 0.091, -1.066);
      f.ledge(a - 0.084, a + 0.084, 38.927, 39.176, -1.317, 0.933, light);
      f.ledge(a - 0.084, a + 0.084, 19.549, 19.824, -1.317, 0.917, light);
    }
    f.ledge(x, x + t, 19.557, 19.785, -1.301, 0.946, concrete);
    f.ledge(x, x + t, 38.981, 39.158, -1.29, 0.941, concrete);
    f.ledge(x, x + t, 38.103, 38.215, -1.187, 0.862, alloy);
    // The exposed, double-height portion of the east wall has a
    // handrail in front of the recessed glass.
    f.panel(x, x + t, 19.785, 20.833, -0.273, glazing(railPane));
    f.ledge(x, x + t, 20.828, 20.9, -0.319, -0.182, alloy);
  }
  f.ledge(-0.082, w + 0.082, 38.912, 39.183, -0.414, 0.473, concrete);
  f.ledge(-0.106, w + 0.106, 39.179, 39.264, -0.302, 0.512, bead);
  // Close the exposed edges between the four mitred returns.
  for (const a of [0, w]) f.ledge(a - 0.132, a + 0.132, 6.042, 39.09, -0.551, 0.091, concrete);
}
