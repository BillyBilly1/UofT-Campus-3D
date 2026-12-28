// The long north elevation is visible on approach from both streets.
// RW143 step 2: the accessible entrance is one bay east of the projecting
// end wall. The pale research floors above have small *punched* openings,
// unlike the charcoal, continuous tiled apron of the two teaching storeys.
import { B, M, wall, rod, shade, stone, sill, zinc, pebbles, lamp, curtain, reveal } from './cast.js';
import { workroom, sash, spandrels, intake } from './wright-detail.js';
import { labThreshold, labStair, labRamp } from '../../../../simulation/campus/robarts.js';
import { faceBrick } from '../../../../engine/materials/masonry.js';
import { vestibule } from './wright-doors.js';
import { northSteps } from './wright-steps.js';
const gold = new M(0xad8d72, faceBrick);
const ice = new M(0xc4c1b8, faceBrick);
const post = new M(0xd6d5cc, 0.0213);
const frame = new M(0xc7cbcd, 0.392);
const tile = new M(0x606262, 0.0212),
  deep = new M(0x464948, 0.23);

const glassTint = 0x717775;

function canopy(f, c, z) {
  const h = z + 2.394;
  // Ribbed deck on the two projecting end channels. Recess the
  // downlights into the soffit, clear of the transom.
  f.ledge(c - 3.032, c + 3.032, h, h + 0.121, -0.326, 1.191, post);
  f.ledge(c - 3.048, c + 3.048, h + 0.122, h + 0.18, -0.239, 1.238, zinc);
  f.ledge(c - 3.049, c + 3.049, h - 0.033, h + 0.112, 1.165, 1.247, frame);
  for (let j = 0; j < 18; j++) {
    const x = c - 2.925 + j * 0.335;
    f.ledge(x, x + 0.086, h + 0.157, h + 0.219, 0.03, 1.145, frame);
  }
  for (let j = -3; j <= 3; j++) {
    const x = c + j * 0.804;
    for (const y of [0.357, 0.911]) {
      rod(f.at(x, h - 0.024, y), f.at(x, h + 0.012, y), 0.124, deep, 10);
      rod(f.at(x, h - 0.034, y), f.at(x, h - 0.022, y), 0.091, lamp, 9);
    }
  }
  for (const s of [-1, 1]) {
    const x = c + s * 2.972;
    f.ledge(x - 0.074, x + 0.074, h - 0.146, h + 0.192, -0.151, 1.256, frame);
    rod(f.at(x, h + 1.077, 0.106), f.at(x, h + 0.182, 1.043), 0.025, zinc, 8);
    rod(f.at(x, h + 1.077, -0.09), f.at(x, h + 1.077, 0.151), 0.058, frame, 8);
  }
}

function mainDoor() {
  const { x, half, top } = labStair;
  const left = x - half,
    right = x + half;
  const f = wall([left, labThreshold], [right, labThreshold]);
  f.ledge(0, f.width, -0.091, top, -3.66, 0.172, stone);
  for (const edge of [left, right]) {
    B(edge - 0.148, 154.22, 0.107, edge + 0.151, labThreshold + 0.084, 6.48, post);
    B(edge - 0.142, labThreshold + 0.067, top - 0.026, edge + 0.143, labThreshold + 0.164, 7.912, frame);
    const l = edge === left ? 0.121 : f.width - 0.341;
    f.ledge(l, l + 0.219, top, top + 2.419, -0.486, 0.123, post);
    f.ledge(l + 0.047, l + 0.161, top + 0.98, top + 1.161, 0.125, 0.16, shade);
    rod(f.at(l + 0.104, top + 1.073, 0.153), f.at(l + 0.104, top + 1.073, 0.178), 0.038, frame, 8);
  }
  vestibule(f, half, top, -0.073, true);
  canopy(f, half, top);
  f.ledge(0.142, f.width - 0.142, top + 2.387, 3.807, -0.261, 0.038, tile);
  curtain(f, 0.147, f.width - 0.15, 3.807, 4.653, 7, -0.108, 3.16, { frame, split: 0, light: false });
  f.ledge(0.139, f.width - 0.139, 4.644, 6.473, -0.284, 0.069, tile);
  spandrels(f, 0.144, f.width - 0.144, 4.655, 6.458, 0.067);
  curtain(f, 0.149, f.width - 0.149, 6.469, 7.79, 6, -0.072, 2.428, { frame, split: 0, light: false });
  f.ledge(0, f.width, 7.772, 8.003, -3.149, 0.19, sill);
  for (let j = 1; j < 5; j++) f.ledge(j * 1.16 - 0.016, j * 1.16 + 0.018, 7.996, 8.041, -2.631, 0.184, zinc);
  for (const x of [left, right]) {
    const a = x === left ? 154.211 : labThreshold - 0.03;
    const b = x === left ? labThreshold - 0.03 : 154.211;
    const g = wall([x, a], [x, b]);
    g.ledge(0, g.width, 0.147, 1.214, -0.141, 0.228, stone);
    g.ledge(0, g.width, 1.209, 4.629, -0.159, 0.193, tile);
    spandrels(g, 0, g.width, 1.21, 4.63, 0.194);
    g.ledge(0, g.width, 4.629, 6.479, -0.15, 0.205, tile);
    spandrels(g, 0.01, g.width - 0.01, 4.63, 6.479, 0.203);
    // The transom returns admit light from the sides. Terminate their
    // ceiling and sill just behind the corner post.
    curtain(g, 0.119, g.width - 0.235, 6.476, 7.798, 3, 0.093, 2.154, { frame, split: 0, light: false });
    g.ledge(0, 0.119, 6.476, 7.798, -0.26, 0.21, frame);
    g.ledge(g.width - 0.235, g.width, 6.476, 7.798, -0.26, 0.21, frame);
    g.ledge(0, g.width, 7.783, 8.009, -0.156, 0.227, sill);
  }
  northSteps();
}

function researchFloors(f, l, r, i) {
  f.ledge(l, r, 7.948, 8.094, -0.232, 0.115, sill);
  f.ledge(l, r, 8.094, 8.248, -0.282, 0.044, gold);
  for (let k = 0; k < 4; k++) {
    const z = 8.248 + k * 3.485,
      lo = z + 0.832,
      h = z + 2.671;
    f.panel(l, r, z, lo, 0, gold);
    f.panel(l, r, h, z + 3.485, 0, gold);
    for (let j = 0; j < 2; j++) {
      const x = l + j * (r - l) * 0.5,
        w = (r - l) * 0.5;
      const a = x + 0.533,
        b = x + w - 0.533;
      f.panel(x, a, lo, h, 0, gold);
      f.panel(b, x + w, lo, h, 0, gold);
      const n = 2 * i + j;
      if (n % 7 === 3 && k === 3) {
        f.ledge(a, b, lo, h, -0.246, -0.178, tile);
        intake(f, a, b, lo, h, -0.087, 12);
      } else {
        reveal(f, a, b, lo, h, { frame, plane: -0.214, depth: 1.652, blind: false });
        sash(f, a, b, lo, h, n, k);
        if ((n + 3 * k) % 7 === 0) {
          f.ledge(a + 0.071, b - 0.088, h - 0.075, h - 0.04, -1.182, -0.885, lamp);
          f.panel(a + 0.096, b - 0.102, lo + 0.149, lo + 0.377, -1.543, tile);
        }
      }
    }
    if (i % 3 === 1) f.ledge(l - 0.009, l + 0.01, z, z + 3.485, -0.021, 0.011, pebbles);
  }
  f.ledge(l, r, 22.184, 22.471, -0.325, 0.137, stone);
  f.ledge(l, r, 22.46, 22.564, -0.345, 0.148, zinc);
}

// Offset the first pair of tall slabs and line the ground floor of
// the connector court in pale ceramic brick. The lecture wall across
// from it remains warm buff brick under its patinated copper parapet.
function teaching(f, l, r, i, connector) {
  const a = l + 0.302,
    b = r;
  const d = connector ? 0.174 : 0.382;
  const base = connector ? 1.61 : 1.179;
  f.ledge(l, r, -0.09, base, -0.324, d + 0.138, stone);
  f.ledge(l, r, base - 0.18, base, -0.176, d + 0.194, sill);
  f.ledge(l, a, base, 7.948, -0.32, d + 0.252, post);
  for (const k of [0, 1]) {
    const z = k === 0 ? base : 4.623,
      lo = k === 0 ? z + 0.767 : 6.46,
      top = k === 0 ? 4.625 : 7.951;
    f.ledge(a, b, z, lo, -0.326, d, tile);
    spandrels(f, a, b, z, lo, d);
    if (connector && k === 1) {
      f.ledge(a, b, z + 0.046, lo - 0.049, d + 0.041, d + 0.093, ice);
    }
    workroom(f, a, b, lo, top, d - 0.104, 2.692, i + 3 * k);
    curtain(f, a, b, lo, top, k === 0 ? 4 : 5, d - 0.104, 2.692, {
      frame,
      split: k === 0 ? 0.769 : 0,
      tint: glassTint,
      light: (i + 2 * k) % 3 !== 0,
    });
    f.ledge(a, b, lo - 0.121, lo + 0.009, d - 0.213, d + 0.101, frame);
    if (k === 0 && i % 3 === 0) {
      f.panel(a + 0.164, b - 0.265, top - 0.361, top - 0.125, d - 0.328, deep);
    }
  }
  f.ledge(l, r, 7.931, 8.024, -0.274, d + 0.22, sill);
  f.ledge(l + 0.057, l + 0.099, 1.318, 7.954, d + 0.241, d + 0.276, frame);
  if (i === 0 || i === 2) {
    const s = i === 0 ? r - 0.204 : l + 0.114;
    f.ledge(s, s + 0.122, 1.011, 7.983, -0.021, d + 0.158, post);
  }
}

export function harbordFront(f) {
  const station = [0, labStair.x - labStair.half - f.o.x, labRamp.end - f.o.x];
  for (let i = 1; i <= 13; i++) station.push(station[2] + ((f.width - station[2]) * i) / 13);
  for (let i = 0; i + 1 < station.length; i++) {
    const l = station[i],
      r = station[i + 1];
    researchFloors(f, l, r, i);
    if (i !== 1) teaching(f, l, r, i, l > 64);
  }
  mainDoor();
}
