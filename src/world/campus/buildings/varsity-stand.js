// The field runs north/south. Aerial reference in U of T's October 2025
// photograph, and the older west elevation in Commons, Varsity_Centre.JPG.
// Open bays, a paired stair rhythm, top box and undercroft are visible.
// Section pitches, lighting, furniture and construction details inferred.
import { M, group } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, pole, rod } from '../core/geometry.js';
import { Dice, emitter } from './design.js';
import { prototype } from './botany.js';
import { Tree } from '../landscape/grove.js';
import {
  aisle,
  sideOf,
  apron,
  gallery,
  lowerCount,
  lowerRise,
  run,
  lip,
  front,
  pitch,
  rise,
  rows,
  landing,
  edge,
  bayWidth,
  firstBack,
  press,
  tier,
  westStep,
} from '../../../simulation/campus/grandstand.js';
const concrete = new M(0xbdb7aa, 0.0214),
  ash = new M(0x797774, 0.0214),
  runner = new M(0x485558, 0.406);
const pale = new M(0xd5d0c5, 0.0212),
  alloy = new M(0x949c99, 0.463),
  cold = new M(0x687978, 0.485);
const guard = new M(0x45575d, 0.438),
  caution = new M(0xcfad56, 0.232),
  coal = new M(0x282e37);
const paint = new M(0x27518b, 0.257),
  brick = new M(0xac6047, 0.0215);
const clear = new M(0x66848b, -6.265),
  tube = new M(0xeee9d4, 1.617);
const south = 450.246,
  north = 602.004;
const down = (a, b, z, t = 0.033) => rod(a.add(Z.scale(z)), b.add(Z.scale(z)), t, guard, 6);
function rail(a, b, n, fine = false, h = 1.03) {
  const start = a.add(Z.scale(-0.038)),
    end = b.add(Z.scale(-0.038));
  const d = end.sub(start);
  for (let j = 0; j <= n; j++) {
    let p = start.add(d.scale(j / n));
    pole(p.x, p.y, p.z, p.z + h, 0.033, cold, 6);
    if (fine && j < n)
      for (let k = 1; k < 7; k++) {
        let s = p.add(d.scale(k / (7 * n)));
        pole(s.x, s.y, s.z + 0.225, s.z + h, 0.012, guard, 4);
      }
  }
  down(start, end, h, 0.039);
  down(start, end, 0.244, 0.02);
  if (!fine) down(start, end, 0.638, 0.018);
}
const splay = (a, b, w = 0.079) => rod(a, b, w, alloy, 6);
function flight(i) {
  const y = aisle(i),
    s = sideOf(i),
    end = y + s * landing,
    toe = end + s * run * lowerCount;
  B(edge, y - landing, gallery - 0.273, lip + 0.081, y + landing, gallery, concrete);
  for (let j = 0; j < lowerCount; j++) {
    const z = gallery - (j + 1) * lowerRise,
      q = end + s * j * run;
    B(edge + 0.058, q, z - 0.178, lip - 0.042, q + s * run, z, cold);
    B(edge + 0.098, q + s * (run - 0.035), z - 0.014, lip - 0.094, q + s * run, z + 0.002, caution);
  }
  for (const x of [edge + 0.035, lip - 0.026]) {
    const a = new V(x, end, gallery),
      b = new V(x, toe, apron);
    rail(a, b, 5, true);
    for (const dx of [-0.024, 0.024]) splay(a.add(new V(dx, 0, -0.207)), b.add(new V(dx, 0, -0.207)), 0.067);
  }
  const r = y - s * landing;
  rail(new V(edge, r, gallery), new V(edge, end, gallery), 2, true);
  rail(new V(edge, r, gallery), new V(lip, r, gallery), 2, true);
  B(edge, r, apron, edge + 0.139, r + s * 0.148, gallery - 0.25, cold);
  for (let j = 0; j < 5; j++) {
    const u = new V(edge + 0.11, end + s * (j * 3 * run), gallery - lowerRise * (j * 3 + 1) - 0.21);
    rod(u, u.add(X.scale(lip - edge - 0.19)), 0.041, runner, 5);
  }
}

function lower() {
  B(688.5, south, 0.078, 709.69, north, apron, ash);
  B(lip, south, gallery - 0.201, front + 0.003, north, gallery, concrete);
  B(lip - 0.021, south, gallery - 0.262, lip + 0.143, north, gallery - 0.041, pale);
  for (let i = 0; i <= 15; i++) {
    flight(i);
    const y = aisle(i);
    for (const x of [lip + 0.241, 700.73, 708.44]) {
      const under = x < front ? gallery - 0.171 : tier(Math.trunc((x - front) / pitch)) - 0.184;
      B(x - 0.157, y - 0.203, apron - 0.029, x + 0.154, y + 0.208, under, concrete);
      B(x - 0.243, y - 0.263, apron - 0.007, x + 0.244, y + 0.268, 0.577, ash);
      B(x - 0.181, y - 0.257, under - 0.331, x + 0.185, y + 0.253, under, alloy);
    }
    const a = new V(front, y, gallery - 0.421);
    for (const side of [-1, 1]) {
      const u = a.add(Y.scale(0.112 * side));
      const v = new V(firstBack, y + 0.112 * side, tier(rows) - 0.461);
      rod(u, v, 0.141, cold, 4);
      rod(u.sub(Z.scale(0.193)), v.sub(Z.scale(0.193)), 0.091, runner, 4);
    }
    if (i === 15) break;
    // The concourse remains open behind every column line.
    const q = y + 5;
    rail(new V(lip, y + landing, gallery), new V(lip, y + 10 - landing, gallery), 7, true);
    B(lip + 0.019, y + 0.438, gallery - 0.603, lip + 0.16, y + 9.558, gallery - 0.263, pale);
    // Stair symbol and paired directional arrows under each bank.
    for (const s of [-1, 1]) {
      const centre = new V(lip + 0.003, q + s * 0.359, gallery - 0.441);
      rod(centre.sub(Y.scale(s * 0.126)), centre.add(Y.scale(s * 0.127)), 0.013, pale, 4);
      for (const v of [-1, 1])
        rod(centre.add(Y.scale(s * 0.127)), centre.add(new V(0, s * 0.06, 0.064 * v)), 0.012, pale, 4);
    }
    for (let j = 0; j < 4; j++)
      B(
        lip - 0.002,
        q + 0.068 - j * 0.044,
        gallery - 0.519 + j * 0.038,
        lip + 0.009,
        q + 0.118 - j * 0.044,
        gallery - 0.478 + j * 0.038,
        pale,
      );
    B(lip + 0.012, q - 0.631, gallery - 0.581, lip + 0.018, q + 0.627, gallery - 0.295, paint);
    for (let j = 0; j < 4; j++) {
      const x = lip + 2.44 + j * 3.143;
      B(x, y + 0.012, apron, x + 0.024, y + 9.992, apron + 0.005, runner);
    }
    B(lip, y - 0.012, apron, 709.59, y + 0.012, apron + 0.005, runner);
    for (const x of [696.61, 703.12]) {
      const z = x < 700 ? 2.731 : 4.46;
      for (const t of [-0.63, 0.63]) pole(x, q + t, z, tier(Math.trunc((x - front) / pitch)) - 0.181, 0.015, cold, 5);
      B(x - 0.123, q - 0.817, z, x + 0.123, q + 0.811, z + 0.062, runner);
      B(x - 0.087, q - 0.764, z - 0.024, x + 0.089, q + 0.765, z, tube);
      emitter(new V(x, q, z - 0.048), 7.87, 18.33, 0xffefd3, 3);
    }
    // Cable trays and paired drainage runs under the rake.
    for (const x of [701.93, 702.12]) {
      rod(new V(x, y, 4.855), new V(x, y + 10, 4.855), 0.058, alloy, 7);
      for (let k of [1, 5, 9]) rod(new V(x, y + k, 4.855), new V(x, y + k + 0.073, 4.855), 0.086, guard, 7);
    }
    if (i % 3 === 0) {
      B(706.33, q - 0.31, apron, 706.955, q + 0.318, 1.041, paint);
      B(706.294, q - 0.345, 1.044, 706.982, q + 0.349, 1.143, runner);
      B(706.386, q - 0.238, 1.145, 706.869, q + 0.243, 1.15, coal);
      for (let k = 0; k < 5; k++) B(706.31, q - 0.268 + k * 0.117, 0.257, 706.338, q - 0.247 + k * 0.117, 0.879, alloy);
    }
  }
  for (const y of [south, north]) rail(new V(lip, y, gallery), new V(westStep, y, gallery), 2, true);
}
function terraces() {
  for (let j = 0; j < rows; j++) {
    const x = front + j * pitch,
      z = tier(j + 1);
    B(x, south, z - 0.188, x + pitch, north, z, concrete);
    B(x, south, z - rise - 0.089, x + 0.133, north, z - 0.184, pale);
    B(x - 0.014, south, z - 0.034, x + 0.101, north, z + 0.003, alloy);
    for (let i = 0; i <= 15; i++) {
      const y = aisle(i);
      B(x - pitch / 2, y - 0.816, z - rise, x, y + 0.816, z - rise / 2, concrete);
      for (let u of [0, 1]) {
        const a = x - (u * pitch) / 2,
          h = z - (u * rise) / 2;
        B(a - 0.014, y - 0.791, h - 0.011, a + 0.048, y + 0.791, h + 0.007, caution);
        B(a + 0.056, y - 0.792, h, a + 0.069, y + 0.792, h + 0.004, runner);
      }
      if (i === 15) continue;
      B(x + 0.091, y + 0.836, z, x + 0.106, y + 9.167, z + 0.003, ash);
      if (j % 4 === 0) {
        B(x + 0.51, y + 0.857, z - 0.013, x + 0.779, y + 0.873, z + 0.33, paint);
      }
    }
  }
  for (const y of [south, north]) rail(new V(westStep, y, gallery), new V(firstBack, y, tier(rows)), 19, true);
  rail(new V(firstBack, south, tier(rows)), new V(firstBack, north, tier(rows)), 115);
  B(firstBack - 0.054, south, tier(rows) + 0.079, firstBack + 0.032, north, tier(rows) + 0.698, alloy);
  for (let i = 0; i <= 15; i++) {
    const y = aisle(i),
      x = firstBack - 0.291;
    B(x - 0.074, y - 0.192, tier(rows), x + 0.022, y + 0.193, tier(rows) + 1.119, cold);
    B(x - 0.079, y - 0.176, tier(rows) + 0.676, x - 0.073, y + 0.178, tier(rows) + 1.107, paint);
  }
}

function pressBox() {
  const h = tier(15),
    x = press;
  const a = aisle(6) + 0.862,
    b = aisle(9) - 0.862;
  const white = new M(0xdedbd2, 0.248),
    seat = new M(0x253b5c, 0.212);
  B(x - 0.089, a - 0.053, h - 0.047, firstBack + 0.239, b + 0.053, h + 0.61, brick);
  B(firstBack - 0.11, a, h + 0.58, firstBack + 0.231, b, h + 3.7, white);
  B(x - 0.118, b - 2.907, h + 0.59, firstBack + 0.225, b, h + 4.52, brick);
  B(x, a - 0.026, h + 0.586, firstBack, a + 0.164, h + 3.718, white);
  B(x - 0.062, a, h + 0.603, x + 0.094, b - 2.866, h + 1.201, white);
  B(x - 0.076, a, h + 2.844, x + 0.122, b - 2.901, h + 3.761, white);
  B(x - 0.229, a - 0.12, h + 3.713, firstBack + 0.431, b + 0.113, h + 3.921, alloy);
  B(x - 0.15, b - 2.934, h + 4.507, firstBack + 0.267, b + 0.03, h + 4.579, runner);
  // Floor raised inside the booth where the last three rows terminate.
  const base = tier(rows) + 0.033;
  B(x + 0.088, a, base - 0.115, firstBack + 0.099, b - 2.9, base, ash);
  const bays = 13,
    w = (b - a - 2.898) / bays;
  for (let j = 0; j < bays; j++) {
    let y = a + j * w;
    B(x - 0.098, y, h + 1.167, x + 0.033, y + 0.076, h + 2.881, white);
    B(x - 0.092, y, h + 1.987, x + 0.055, y + w, h + 2.052, white);
    face(new V(x - 0.025, y + w, h + 1.201), Y.scale(-w), Z.scale(1.669), clear);
    B(x + 0.171, y, base + 0.674, x + 0.756, y + w, base + 0.756, concrete);
    if (j % 4 !== 0) {
      B(x + 0.456, y + w * 0.291, base + 0.788, x + 0.537, y + w * 0.72, base + 1.178, coal);
      B(x + 0.412, y + w * 0.479, base + 0.75, x + 0.561, y + w * 0.536, base + 0.946, runner);
      B(x + 1.511, y + w * 0.364, base + 0.383, x + 1.617, y + w * 0.627, base + 1.027, seat);
      B(x + 1.105, y + w * 0.344, base + 0.401, x + 1.569, y + w * 0.657, base + 0.488, seat);
      pole(x + 1.382, y + w * 0.5, base, base + 0.43, 0.048, cold, 6);
    }
    B(x + 0.3, y + w * 0.13, h + 3.58, x + 0.482, y + w * 0.81, h + 3.721, tube);
    if (j % 3 === 0) emitter(new V(x + 0.39, y + w * 0.54, h + 3.529), 5.71, 14.72, 0xffe8ba, 3);
    for (let k = 0; k < 3; k++) {
      const z = h + 3.934 + 0.468 * k;
      B(x + 0.172, y, z, x + 0.227, y + w, z + 0.048, cold);
    }
    pole(x + 0.201, y, h + 3.895, h + 4.98, 0.032, runner, 6);
  }
  B(firstBack - 1.225, b - 7.446, h + 3.903, firstBack - 0.083, b - 5.633, h + 4.635, ash);
  for (let i = 0; i < 7; i++)
    B(firstBack - 1.256, b - 7.352, h + 4.01 + i * 0.076, firstBack - 1.222, b - 5.728, h + 4.056 + i * 0.076, cold);
}

export function stands() {
  group('Varsity / ground concourse, piers, paired field stairs and guardrails');
  lower();
  group('Varsity / west-facing terraced bleachers, media gondola and glass');
  terraces();
  pressBox();
}

export function stadiumSeats(g) {
  // Long narrow blue planks remain subdivided at both detail levels.
  // A former single blue box per bank made distant seating look solid.
  const bank = prototype(g, (fine) => {
    const d = new Dice(804154);
    const n = 19,
      w = bayWidth / n;
    const base = new M(0x263c5e, 0.271);
    B(0.027, 0, 0.296, 0.248, bayWidth, 0.342, base);
    for (let k = 0; k < n; k++) {
      const y = k * w;
      const tone = new M(d.tint(0x2b4875, 0.083), 0.275);
      B(0, y + 0.004, 0.338, 0.26, y + w - 0.004, 0.39, tone);
      if (!fine) continue;
      B(0.001, y + 0.01, 0.387, 0.05, y + w - 0.01, 0.398, paint);
      B(0.211, y + 0.01, 0.386, 0.26, y + w - 0.01, 0.405, paint);
      if (k % 2 === 0) {
        B(0.071, y + 0.177, -0.008, 0.196, y + 0.228, 0.326, cold);
        B(0.029, y + 0.134, 0.002, 0.233, y + 0.283, 0.03, alloy);
      }
      for (const t of [0.044, 0.218]) pole(t, y + 0.077, 0.387, 0.407, 0.01, alloy, 5);
    }
  });
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < 15; i++) {
      if (j >= 15 && i >= 6 && i < 9) continue;
      g.placements.push(
        new Tree(bank, new V(front + pitch * (j + 1) - 0.26, aisle(i) + 0.84, tier(j + 1)), 0, 1, 1, 53),
      );
    }
}
