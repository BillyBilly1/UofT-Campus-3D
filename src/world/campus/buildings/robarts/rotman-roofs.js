// Roof footprints and heights follow the existing City envelopes. Flashing,
// edge safety hardware, rainheads, supports and service routes are inferred.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, rod, pole } from '../../core/geometry.js';
import { flue } from '../flues.js';
import { sides } from '../circle-west-masonry.js';
import { laps, fan, rainHead, serviceRun, pipeRun, hatch } from './roofscape.js';
import { fleckPlan } from './fleck.js';
import { sedum } from './sedum.js';
import { rect, wall, edges, lid } from './cast.js';
import { lead, iron } from './george-craft.js';
import { charcoal, black, zinc, satin } from './george-glass.js';

const v = (x, y, z) => new V(x, y, z);
const graphite = new M(0x55595a, 0.271);
const rubber = new M(0x494848, 0.0213);
const metal = new M(0x98a2a6, 0.456);

function seams(a, b, c, d, h, turn = false, omit = []) {
  laps(rect(a, b, c, d), h, turn ? 0 : 1, turn ? 1 : 0, 1.253, omit);
}

// Edge rail with separate toe board, baseplates, two rails and returns.
function guard(a, b, z) {
  const p = v(...a, z),
    d = v(...b, z).sub(p);
  const n = Math.ceil(d.len() / 1.777);
  const up = (h) => v(0, 0, h);
  for (let j = 0; j <= n; j++) {
    const q = p.add(d.scale(j / n));
    B(q.x - 0.102, q.y - 0.11, z, q.x + 0.102, q.y + 0.11, z + 0.071, black);
    rod(q, q.add(up(1.052)), 0.023, metal, 6);
  }
  for (const h of [0.136, 0.546, 1.042])
    rod(p.add(up(h)), p.add(up(h)).add(d), h === 1.042 ? 0.032 : 0.023, satin, 5);
}

// Folded cap returns with raised clips and pale inner drip.
function coping(a, b, z, m) {
  const f = wall(a, b);
  f.ledge(0, f.width, z, z + 0.126, -0.106, 0.115, black);
  f.ledge(-0.055, f.width + 0.055, z + 0.099, z + 0.167, -0.152, 0.153, m);
  for (let j = 0.089; j < f.width; j += 1.211) f.ledge(j, j + 0.034, z + 0.121, z + 0.185, -0.158, 0.16, zinc);
}

export function auditoriumCap() {
  const z = 13.65;
  // Green strip on the St George edge. A separate timber deck faces
  // the planted area. The pale border turns across its south end.
  const deck = new M(0x948176, 0.0218);
  sedum(rect(479.496, 276.773, 488.329, 305.608), z, 0.738);
  sedum(rect(488.33, 276.773, 493.727, 278.411), z, 0.234);
  for (let i = 0; i < 135; i++) {
    const y = 278.557 + i * 0.199;
    B(488.439, y, z + 0.006, 493.566, y + 0.189, z + 0.12, i % 4 === 1 ? lead : deck);
  }
  for (const y of [283.596, 290.367, 297.113]) {
    const x = 491.109;
    pole(x, y, z + 0.118, z + 0.846, 0.079, metal, 7);
    pole(x, y, z + 0.822, z + 0.896, 0.628, satin, 14);
    for (let j = 0; j < 4; j++) {
      const a = (j * Math.PI) / 2;
      const u = x + 1.024 * Math.cos(a),
        p = y + 1.024 * Math.sin(a);
      B(u - 0.167, p - 0.176, z + 0.119, u + 0.164, p + 0.179, z + 0.536, graphite);
      B(u - 0.208, p - 0.204, z + 0.509, u + 0.206, p + 0.208, z + 0.592, satin);
    }
  }
  for (const x of [479.587, 493.769]) coping([x, 276.636], [x, 305.772], z, graphite);
  for (const y of [276.61, 305.784]) coping([479.547, y], [493.846, y], z, graphite);
  for (const y of [280.281, 291.249, 302.125]) rainHead(479.941, y, z + 0.022, 0.493);
  guard([479.797, 305.659], [493.631, 305.659], z + 0.145);
  guard([493.703, 276.756], [493.703, 304.917], z + 0.136);
  // Service roof above the small doors on the eastern side court.
  seams(512.101, 288.173, 525.595, 302.201, 13.922, true);
  rainHead(523.618, 290.106, 13.922);
  coping([525.506, 288.192], [525.506, 299.621], 13.922, zinc);
  coping([512.123, 288.229], [525.553, 288.229], 13.922, zinc);
}

function plantGrille(x, y, z) {
  const f = wall([x - 2.121, y], [x + 2.121, y]);
  fan(f, 2.121, 0, z, 1.441);
  for (const r of [0.409, 0.734, 1.118, 1.347]) {
    const p = (t) => v(x + r * Math.cos(t), y + r * Math.sin(t), z + 0.244);
    for (let i = 0; i < 24; i++) rod(p((i * Math.PI) / 12), p(((i + 1) * Math.PI) / 12), 0.015, metal, 4);
  }
  for (let j = -5; j <= 5; j++) {
    const u = j * 0.247,
      l = Math.sqrt(1.368 ** 2 - u * u);
    rod(v(x - l, y + u, z + 0.237), v(x + l, y + u, z + 0.237), 0.013, iron, 4);
  }
  for (const s of sides) {
    B(x - 1.552, y + s * 1.42 - 0.075, z + 0.001, x + 1.546, y + s * 1.42 + 0.079, z + 0.071, black);
  }
}

// The south tower does not carry a large central mechanical box.
// Register the light membrane and the four dark pockets to the west
// and north parapets. Approximate internal depth with a raised perimeter
// over the existing continuous structural slab and the hidden ducts.
export function officeRoof() {
  const h = 39.625,
    top = 40.428;
  const white = new M(0xd7d7d1, 0.0214);
  const low = new M(0x6a696b, 0.0213);
  const main = [
    [496.092, 300.873],
    [496.092, 331.889],
    [500.287, 331.889],
    [500.287, 325.211],
    [508.619, 325.211],
    [508.619, 328.891],
    [520.957, 328.891],
    [520.957, 303.146],
    [512.176, 303.146],
    [512.176, 309.273],
    [509.256, 309.273],
    [509.256, 292.755],
    [502.145, 292.755],
    [502.145, 300.873],
  ];
  const shaft = rect(499.696, 312.692, 508.874, 316.864);
  const perimeter = rect(495.992, 292.441, 521.158, 331.958);
  lid(perimeter, h + 0.014, low);
  // Four strips wrap the service stair. The top surface leaves a true
  // recess between the vertical folded flashings, without coplanar caps.
  const rectangles = [
    [496.092, 300.873, 509.256, 312.692],
    [496.092, 312.692, 499.696, 316.864],
    [508.874, 312.692, 520.957, 316.864],
    [496.092, 316.864, 520.957, 325.211],
    [496.092, 325.211, 500.287, 331.889],
    [508.619, 325.211, 520.957, 328.891],
    [512.176, 303.146, 520.957, 309.273],
    [509.256, 309.273, 520.957, 312.692],
    [502.145, 292.755, 509.256, 300.873],
  ];
  for (const r of rectangles) lid(rect(...r), top, white);
  laps(main, top, 0, 1, 1.542, [shaft]);
  for (const ring of [main, shaft.slice().reverse()])
    edges(ring, (f) => {
      const w = f.width;
      f.ledge(0, w, h, top + 0.104, -0.166, 0.021, lead);
      f.ledge(-0.043, w + 0.041, top + 0.081, top + 0.161, -0.206, 0.048, satin);
      f.panel(0, w, h + 0.143, top + 0.039, 0.035, metal);
      const n = Math.max(1, Math.round(w / 1.306));
      for (let j = 1; j < n; j++) {
        const x = (w * j) / n;
        f.ledge(x - 0.019, x + 0.019, h + 0.117, top + 0.055, 0.027, 0.062, lead);
      }
    });
  edges(perimeter, (f) => coping([f.o.x, f.o.y], [f.at(f.width, 0).x, f.at(f.width, 0).y], 39.795, black));
  for (const [x, y] of [
    [497.154, 306.038],
    [504.257, 295.134],
    [504.289, 307.43],
    [497.316, 322.514],
    [502.207, 321.658],
    [518.076, 305.69],
    [514.889, 316.395],
    [514.804, 325.938],
  ])
    rainHead(x, y, top, 0.757);
  // A narrow flight and separate return seen within the middle opening.
  B(500.036, 313.114, h, 508.535, 316.387, h + 0.114, rubber);
  for (let j = 0; j < 6; j++) {
    const x = 501.196 + j * 0.316,
      t = h + 0.187 + j * 0.141;
    B(x, 313.637, h + 0.109, x + 0.324, 315.011, t, metal);
    B(x, 313.618, t - 0.028, x + 0.074, 315.035, t + 0.017, satin);
  }
  B(503.098, 313.648, h + 0.088, 508.859, 315.027, top + 0.103, white);
  guard([503.123, 313.653], [508.687, 313.653], top + 0.097);
  guard([503.123, 315.052], [508.687, 315.052], top + 0.097);
  for (const y of [313.664, 315.041]) {
    for (let j = 0; j < 3; j++) {
      const x = 501.212 + j * 0.646,
        t = h + 0.176 + j * 0.286;
      pole(x, y, t - 0.062, t + 1.033, 0.033, satin, 6);
    }
    for (const t of [0.64, 1.195]) rod(v(501.209, y, h + t), v(503.134, y, h + t + 0.752), 0.028, satin, 6);
  }
  // The paired condensers lie inside the north notch. A smaller bank
  // with removable grates occupies the return opposite the lane wall.
  B(501.064, 326.582, h, 508.086, 330.937, h + 0.219, black);
  B(501.213, 326.713, h + 0.211, 507.988, 330.863, h + 0.728, metal);
  for (const x of [502.901, 506.338]) plantGrille(x, 328.812, h + 0.721);
  for (let j = 0; j < 6; j++) {
    const z = h + 0.237 + j * 0.073;
    B(501.192, 326.663, z, 508.01, 326.778, z + 0.028, lead);
    B(501.198, 330.819, z, 507.997, 330.917, z + 0.031, lead);
  }
  B(509.703, 303.616, h, 511.717, 308.731, h + 0.251, black);
  B(509.801, 303.683, h + 0.245, 511.671, 308.675, h + 0.563, metal);
  const bank = wall([510.738, 303.698], [510.738, 308.643]);
  for (const t of [0.862, 2.458, 4.037]) fan(bank, t, 0, h + 0.555, 0.693);
  pipeRun([509.911, 301.017], [511.408, 301.017], h);
  // Bright setbacks, narrow apron and two pairs of short vent stacks.
  B(510.998, 293.673, h + 0.012, 520.157, 301.826, h + 0.115, white);
  seams(511.069, 293.752, 520.136, 301.764, h + 0.115, true);
  for (const x of [512.373, 518.791]) rainHead(x, 295.008, h + 0.119, 0.633);
  hatch(498.778, 298.667, h + 0.017);
  serviceRun([498.803, 297.461], [498.803, 293.082], h + 0.016);
  for (const [x, y] of [
    [499.141, 295.006],
    [513.542, 330.49],
  ]) {
    for (const s of sides) {
      const u = x + 0.512 * s;
      B(u - 0.273, y - 0.261, h + 0.007, u + 0.278, y + 0.262, h + 0.146, lead);
      flue(u, y, h + 0.122, 0.626, 0.157, { metal: true });
    }
  }
  const edge = 35.939;
  seams(521.263, 299.789, 525.441, 332.162, edge);
  coping([525.438, 299.736], [525.438, 332.101], edge, zinc);
  pipeRun([522.108, 301.085], [522.108, 331.148], edge);
  for (const y of [304.163, 315.841, 327.59]) rainHead(524.291, y, edge, 0.984);
}

export function northRoof() {
  const h = 14.243;
  // Gravel walks form a continuous path around the skylight without
  // crossing the glass. Three diagonal ducts remain on the west wings.
  const border = [
    [489.192, 354.846],
    [508.339, 354.846],
    [508.339, 378.601],
    [489.192, 378.601],
  ];
  for (let i = 0; i < 4; i++) serviceRun(border[i], border[(i + 1) % 4], h, 0.756);
  serviceRun([483.092, 358.609], [489.211, 358.609], h, 1.026);
  serviceRun([506.219, 378.711], [506.219, 381.938], h, 0.901);
  serviceRun([483.252, 358.604], [483.252, 372.256], h);
  for (const [x, y] of [
    [488.316, 357.165],
    [494.848, 379.65],
    [510.956, 375.092],
    [510.966, 359.691],
    [486.657, 367.681],
    [483.438, 340.765],
  ])
    rainHead(x, y, h, 1.169);
  for (const [a, b] of [
    [
      [479.362, 336.279],
      [487.83, 336.279],
    ],
    [
      [479.441, 336.315],
      [479.441, 354.098],
    ],
    [
      [478.125, 357.011],
      [478.125, 374.78],
    ],
    [
      [478.154, 357.013],
      [483.967, 357.013],
    ],
    [
      [487.934, 354.461],
      [487.934, 357.015],
    ],
  ])
    coping(a, b, h, metal);
  seams(488.182, 354.521, 511.637, 382.392, 14.229, true, [fleckPlan]);
  seams(478.32, 357.182, 487.836, 374.804, h);
  seams(479.534, 336.457, 487.718, 353.982, 14.23);
  // Low ventilation banks at the outer wall leave the middle of the
  // court open. Keep plant below the multi-storey clerestory lights.
  for (const y of [356.237, 376.318]) {
    const x = 509.707;
    B(x - 0.928, y - 0.67, h, x + 0.925, y + 1.869, h + 0.157, rubber);
    B(x - 0.806, y - 0.544, h + 0.138, x + 0.814, y + 1.733, h + 0.744, metal);
    const f = wall([x, y - 0.529], [x, y + 1.717]);
    for (const t of [0.57, 1.657]) fan(f, t, 0, h + 0.743, 0.476);
    for (let j = 0; j < 5; j++)
      B(x - 0.867, y - 0.537, h + 0.18 + j * 0.106, x - 0.764, y + 1.729, h + 0.215 + j * 0.106, lead);
  }
  pipeRun([509.69, 358.582], [509.69, 375.573], h);
  hatch(503.617, 380.411, h);
  // Upper roof steps, door hood, stair tower and fan cowl.
  seams(488.065, 343.573, 512.537, 354.107, 22.311);
  for (const y of [343.62, 354.089]) coping([488.089, y], [512.529, y], 22.32, metal);
  for (const x of [488.102, 512.628]) coping([x, 343.62], [x, 354.079], 22.31, zinc);
  serviceRun([490.978, 348.217], [511.577, 348.217], 22.311);
  for (const x of [490.713, 507.221]) {
    rainHead(x, 345.581, 22.311, 1.274);
    rainHead(x, 351.909, 22.311, 1.17);
  }
  hatch(495.574, 349.871, 22.311);
  for (const x of [494.297, 498.764, 503.142, 507.584]) {
    B(x - 0.314, 342.087, 21.355, x + 0.317, 342.698, 21.461, lead);
    flue(x, 342.368, 21.436, 0.582, 0.17, { metal: true });
  }
  pipeRun([498.973, 351.366], [505.886, 351.366], 22.311);
  for (let j = 0; j < 8; j++) {
    const y = 338.706 + j * 7.113;
    rainHead(519.312, y, 22.106, 1.063);
  }
  seams(518.437, 336.661, 520.996, 393.432, 22.093);
  seams(484.717, 386.827, 520.71, 390.213, 22.062);
  pipeRun([489.37, 389.357], [501.436, 389.357], 22.062);
  const z = 24.836;
  for (const y of [383.73, 386.101]) coping([503.263, y], [507.301, y], z - 0.023, metal);
  const f = wall([503.306, 384.907], [507.278, 384.907]);
  for (const t of [0.943, 2.984]) fan(f, t, 0, z, 0.719);
  for (let i = 0; i < 18; i++) B(503.32 + i * 0.214, 383.642, 24.525, 503.389 + i * 0.214, 383.767, 24.758, zinc);
  guard([502.533, 388.645], [509.146, 388.645], 24.431);
  for (let j = 0; j < 5; j++) {
    const x = 502.543 + j * 1.316;
    B(x, 382.479, 23.069, x + 1.302, 382.555, 24.316, j % 2 ? metal : zinc);
    for (let i = 0; i < 7; i++)
      B(x + 0.05, 382.427, 23.198 + 0.145 * i, x + 1.25, 382.512, 23.236 + 0.145 * i, lead);
  }
}

export function foldedDuct(x, y) {
  const a = v(x + 0.446, y + 0.506, 14.807),
    b = v(x - 1.942, y + 0.506, 15.196);
  const d = b.sub(a);
  rod(a, b, 0.207, zinc, 10);
  for (const t of [0.017, 0.214, 0.561, 0.884]) {
    rod(a.add(d.scale(t)), a.add(d.scale(t + 0.028)), 0.228, lead, 10);
  }
  for (const p of [a, b]) {
    pole(p.x, p.y, 14.301, p.z, 0.182, metal, 10);
    pole(p.x, p.y, 14.244, 14.366, 0.263, charcoal, 10);
  }
  for (let j = 0; j < 8; j++) {
    B(x + 1.131, y + 0.134 * j + 0.112, 14.545, x + 1.736, y + 0.134 * j + 0.151, 14.59, iron);
  }
}
