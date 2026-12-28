// Washington Avenue 11 and 13.  The survey rectangle omits the two
// shallow bays. UFH's view from the living room at 11 shows a single
// connected space behind three hung sashes, with a convector under the
// centre pane. The dormers are read from the 2025 ortho and street photo.
import { B, V, M, X, Y, Z, face, quad, skin, turn, group, line, concrete } from '../../robarts/sussex-detail.js';
import { zinc, sill, guard, intake, downlight } from '../../robarts/huron-detail.js';
import { houseWall as wall, ashlar, pale, tar, oak, segment, meter, drip, pipe, vent, sheet, directions } from './fabric.js';
import { white, cream, grey, sage, umber, rain, stone, hung, rearDoor, numbered, gardenPaths, frontDoor } from './washington-parts.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';

const render = new M(0xd9c7b0, 0.0214), fascia = new M(0xe4d8c4, 0.0212);
const parget = new M(0xc3ab92, 0.0214), jamb = new M(0xb6a284, 0.0212);
const silver = new M(0xabaeaa, 0.341), roof = new M(0xb4aea3, 0.0214);
const milk = new M(0xf0ebe1, 0.173), blind = new M(0xbdb5a8, 0.165), parquet = new M(0xb38965, 0.0218);
const chalk = new M(0xe0d1b9, 0.17), shadow = new M(0x514538, 0.19);
const pine = new M(0x68735f, 0.0218), walnut = new M(0x5b4331, 0.0218);
const low = 0.651, eave = 7.92, peak = 10.212;

function divided(x, w, a, b, columns, drape, living = false) {
  const f = hung(x, w, a, b, drape, white,
    { columns, backed: !living, depth: 0.172, bar: 0.054, room: 1.68, sill: jamb });
  f.split = a + (b - a) * 0.499;
  return f;
}
function trimCasement(f, view = false) {
  const { x, r, z, low: b, columns } = f;
  const a = x - r, c = x + r;
  for (let i = 1; i < columns; ++i) {
    const u = a + 2 * r * i / columns;
    face(new V(u - 0.01, 0.149, b + 0.026), X.scale(0.02), Z.scale(z - b - 0.052), white);
  }
  for (let i = 1; i < 6; ++i) if (i !== 3)
    face(new V(a + 0.033, 0.151, b + (z - b) * i / 6 - 0.01), X.scale(2 * r - 0.066), Z.scale(0.02), white);
  for (const u of [a, c]) {
    B(u - 0.039, -0.051, b, u + 0.039, 0.089, z + 0.062, jamb);
    B(u - 0.021, -0.073, b, u + 0.021, 0.006, z + 0.057, fascia);
    if (!view) continue;
    B(u - 0.073, 0.187, b - 0.09, u + 0.073, 0.253, z + 0.097, milk);
  }
  drip(a - 0.08, c + 0.08, 0, b - 0.068, 0.143, 0.058, fascia);
  drip(a - 0.062, c + 0.062, 0, z, 0.063, 0.059, fascia);
  if (!view) return;
  B(a - 0.089, 0.163, z + 0.009, c + 0.089, 0.292, z + 0.094, milk);
  const end = z - (columns === 3 ? 0.541 : 0.454);
  B(a + 0.018, 0.238, end, c - 0.018, 0.268, z + 0.002, blind);
  B(a, 0.221, end - 0.018, c, 0.27, end + 0.022, milk);
}
// Continuous sightlines across the three cut facets. Do not seat office
// boxes inside the two angled panes; they would cross in the living room.
function livingRoom() {
  B(0.097, 0.017, low - 0.099, 3.683, 4.196, low, parquet);
  B(0.094, 0.015, 3.509, 3.744, 4.196, 3.632, chalk);
  const outline = [[0.427, 0.021], [1.268, -0.802], [2.633, -0.802], [3.465, 0.021]];
  quad(...outline.map(([x, y]) => new V(x, y, low)), parquet);
  quad(...outline.map(([x, y]) => new V(x, y, 3.509)).reverse(), chalk);
  // Return the plaster up to the bay rather than carrying the continuous
  // floor through its sloping jambs.
  B(0.187, 0.002, low, 0.687, 0.195, 3.578, chalk);
  for (const [a, b] of [[0.187, 0.718], [3.202, 3.698]]) {
    B(a, 0.127, low, b, 0.271, low + 0.196, milk);
    B(a, 0.129, low + 0.181, b, 0.282, low + 0.259, milk);
    B(a, 0.144, 3.469, b, 0.282, 3.576, milk);
  }
  B(3.227, 0.003, low, 3.698, 0.192, 3.578, chalk);
  {
    const x = 3.667;
    B(x - 0.045, 0.004, low, x + 0.045, 4.111, 3.599, chalk);
    B(x - 0.076, 0.092, low, x + 0.077, 4.059, low + 0.198, chalk);
    B(x - 0.119, 0.097, 3.481, x + 0.119, 4.059, 3.588, chalk);
  }
  B(0.128, 4.011, low, 3.777, 4.199, 3.588, parget);
  // East side window shares the room with the bay. It must not have a
  // separate reveal box protruding into it.
  turn(0, 0, 1, () => {
    const side = divided(2.043, 0.739, 1.739, 3.042, 2, null, true);
    skin(0, 4.117, low, 3.588, chalk, [side], -0.201);
    B(0.055, -0.249, low, 4.144, -0.189, low + 0.189, milk);
    B(0.028, -0.289, 3.466, 4.077, -0.147, 3.586, chalk);
  });
  for (let y = 0.065; y < 3.98; y += 0.16)
    face(new V(0.292, y, low + 0.011), X.scale(3.33), Y.scale(0.007), umber);
  B(1.352, -0.636, low + 0.088, 2.551, -0.422, 1.242, milk);
  B(1.4, -0.445, 1.026, 2.503, -0.401, 1.204, shadow);
  for (let i = 0; i <= 18; i++) {
    const x = 1.413 + 0.06 * i;
    B(x - 0.009, -0.418, 1.018, x + 0.009, -0.39, 1.207, milk);
  }
  for (const x of [1.394, 2.49]) B(x - 0.043, -0.614, low, x + 0.043, -0.401, low + 0.133, milk);
  B(1.299, -0.684, 1.219, 2.579, -0.369, 1.253, milk);
  downlight(1.969, 1.178, 3.507, 2.687, 3.214);
}
function bay(c, flat, depth, eleven) {
  const a = c - 1.541, b = c + 1.541;
  const plan = [[a, 0], [c - flat, -depth], [c + flat, -depth], [b, 0]];
  for (const i of [0, 1, 2]) segment(...plan[i], ...plan[i + 1], (w) => {
    const middle = i === 1, panes = middle ? 3 : 2;
    const f = divided(w / 2, middle ? 0.933 : 0.641, 1.322, 3.172, panes, eleven ? null : 'parted', eleven);
    const g = divided(w / 2, middle ? 0.854 : 0.643, 5.079, 7.258, panes, eleven ? 'slat' : null);
    wall(0, w, 0.081, 0.532, stone);
    wall(0, w, 0.532, eave - 0.073, render, [f, g], 1100 + i);
    trimCasement(f, eleven);
    trimCasement(g);
    drip(0, w, 0, 0.49, 0.073, 0.098, jamb);
    for (const [z, h, d] of [[7.567, 0.072, 0.029], [7.639, 0.094, 0.076], [7.733, 0.129, 0.103]])
      drip(0, w, 0, z, d, h, fascia);
    if (eleven) {
      B(0, 0.021, 3.417, w, 0.198, 3.567, chalk);
      B(0, 0.073, 3.507, w, 0.261, 3.577, milk);
      B(0, 0.066, low, w, 0.146, low + 0.217, chalk);
    }
  });
  if (eleven) for (const i of [0, 1, 2]) segment(...plan[i + 1], ...plan[i], (w) => {
    const f = divided(w / 2, i === 1 ? 0.933 : 0.641, 1.322, 3.172, i === 1 ? 3 : 2, null, true);
    skin(-0.108, w + 0.108, low, 3.58, chalk, [f], -0.191);
    face(new V(f.x - f.r, -0.181, f.low), X.scale(f.r * 2), Z.scale(f.z - f.low), new M(0x9eb2bf, -6));
    for (let j = 1; j < f.columns; ++j)
      B(f.x - f.r + f.r * 2 * j / f.columns - 0.011, -0.207, f.low,
        f.x - f.r + f.r * 2 * j / f.columns + 0.011, -0.177, f.z, milk);
    for (let j = 1; j < 6; ++j) if (j !== 3) {
      const z = f.low + j * (f.z - f.low) / 6;
      B(f.x - f.r, -0.204, z - 0.011, f.x + f.r, -0.177, z + 0.011, milk);
    }
    B(f.x - f.r - 0.042, -0.277, f.low - 0.053, f.x + f.r + 0.042, -0.189, f.low, milk);
    B(-0.036, -0.286, 3.448, w + 0.039, -0.253, 3.528, milk);
    B(-0.027, -0.213, low, w + 0.037, -0.18, low + 0.26, milk);
    B(-0.038, -0.236, low + 0.242, w + 0.026, -0.196, low + 0.281, milk);
  });
  const p = new V(c, 0.076, eave + 0.25);
  for (let i = 0; i < 3; i++) {
    const u = new V(...plan[i], eave - 0.056), v = new V(...plan[i + 1], eave - 0.056);
    quad(u, v, p, p, silver);
    line(u.x, u.y, u.z, p.x, p.y, p.z, 0.026, rain, 4);
  }
}
function stair(f) {
  const { a, b, front, top, count, rise, pad } = f;
  const d = f.flights[0][3], bottom = front - d * (count - 1);
  B(a, front, 0.07, b, 0.036, top - 0.063, ashlar);
  B(a - 0.036, front - 0.031, top - 0.067, b + 0.036, 0.047, top, pale);
  for (let i = 1; i < count; ++i) {
    const z = top - i * rise;
    B(a, front - i * d, 0.135, b, front + (1 - i) * d, z, pale);
    drip(a, b, front - i * d, z - 0.026, 0.031, 0.026, sill);
  }
  B(a - 0.087, bottom - d - 0.452, 0.062, b + 0.087, bottom + 0.018, pad, concrete);
  for (const x of [a + 0.036, b - 0.036]) {
    turn(x, front, 1, () => guard(0, -front - 0.169, 0, top, 0.859, white, 0.133));
    line(x, bottom - 0.048, pad + 0.997, x, front, top + 0.878, 0.031, white);
    line(x, bottom - 0.048, pad, x, bottom - 0.048, pad + 0.997, 0.031, white);
    line(x, bottom - 0.048, pad + 0.997, x, bottom - 0.234, pad + 0.997, 0.031, white);
  }
}
function dormer(c, width, drape) {
  const l = c - width / 2, r = c + width / 2;
  const front = -0.239, high = 9.951;
  const f = divided(c, 0.617, 8.181, 9.681, 2, drape);
  turn(0, front, 0, () => {
    wall(l, r, eave, high, white, [f], 1190 + Math.round(c));
    trimCasement(f);
    drip(l - 0.057, r + 0.057, 0, high - 0.125, 0.129, 0.109, fascia);
  });
  for (const [x, side] of [[l, -1], [r, 1]]) {
    const a = new V(x, front, eave), b = new V(x, 1.527, high), back = new V(x, 1.837, peak);
    const d = new V(x, front, high);
    if (side < 0) {
      quad(a, d, b, b, silver);
      quad(d, back, b, b, silver);
    } else {
      quad(a, b, d, d, silver);
      quad(d, b, back, back, silver);
    }
  }
  const a = new V(l - 0.045, front - 0.103, high), b = new V(r + 0.045, front - 0.103, high);
  const c0 = new V(r + 0.045, 1.864, peak + 0.016), d = new V(l - 0.045, 1.864, peak + 0.016);
  quad(a, b, c0, d, silver);
  line(a.x, a.y, a.z, b.x, b.y, b.z, 0.044, rain);
}
function mansard() {
  const a = -0.189, b = 11.061, edge = -0.239;
  let x = a;
  const upper = (u) => new V(u, 1.837, peak);
  const lower = (u) => new V(u, edge, eave);
  for (const [u, w, drape] of [[1.926, 1.082, null], [4.451, 0.981, 'parted'], [6.368, 1.034, 'slat'], [8.93, 1.115, null]]) {
    const l = u - w / 2;
    quad(lower(x), lower(l), upper(l), upper(x), grey);
    dormer(u, w, drape);
    x = u + w / 2;
  }
  quad(lower(x), lower(b), upper(b), upper(x), grey);
  B(a, edge - 0.048, eave - 0.157, b, 0.081, eave, cream);
  line(a, edge - 0.064, eave, b, edge - 0.064, eave, 0.058, rain);
  for (const u of [0.133, 1.505, 2.564, 4.118, 4.908, 5.801, 6.815, 8.393, 9.46, 10.675]) {
    B(u - 0.052, edge - 0.128, 7.654, u + 0.052, 0.012, eave - 0.071, cream);
    B(u - 0.077, edge - 0.166, 7.778, u + 0.077, edge + 0.049, 7.843, white);
  }
  for (const side of [-1, 1]) {
    const u = side < 0 ? 0 : 10.871;
    const p = lower(u), q = upper(u), r = new V(u, 1.837, eave);
    if (side < 0) quad(p, q, r, r, parget);
    else quad(p, r, q, q, parget);
    line(u, edge - 0.021, eave, u, 1.837, peak, 0.059, cream, 5);
  }
  sheet(-0.141, 11.009, 1.761, 9.659, peak, roof, 1.192, silver);
  for (const u of [-0.111, 5.398, 10.961])
    B(u - 0.061, 1.822, peak - 0.141, u + 0.061, 9.617, peak + 0.115, silver);
  B(-0.106, 9.503, peak - 0.174, 10.995, 9.676, peak + 0.091, silver);
  B(9.047, 4.071, peak - 0.026, 10.065, 5.087, peak + 0.047, tar);
  B(9.135, 4.155, peak + 0.042, 9.982, 5.019, peak + 0.104, silver);
  vent(9.221, 7.314, peak, 0.339, 0.094);
}

function front(f) {
  livingRoom();
  wall(0, 0.411, 0.054, eave, render);
  bay(1.952, 0.697, 0.824, true);
  const east = frontDoor(4.522, 1.103, low, pine, white, false);
  const west = frontDoor(6.344, 1.082, low, walnut, white, false);
  const a = divided(4.482, 0.729, 4.75, 6.793, 2, 'slat');
  const b = divided(6.433, 0.714, 4.766, 6.821, 2, 'parted');
  wall(3.493, 7.37, 0.063, eave, render, [east, west, a, b], 1111);
  trimCasement(a);
  trimCasement(b);
  numbered(east, 11, -1, 1);
  numbered(west, 13, 1, 1);
  for (const x of [4.52, 6.356]) {
    B(x - 0.723, -0.693, 3.347, x + 0.722, 0.012, 3.436, cream);
    drip(x - 0.757, x + 0.761, -0.691, 3.393, 0.092, 0.089, silver);
    for (const k of directions) {
      const u = x + k * 0.669;
      line(u, -0.624, 3.349, u, -0.015, 3.001, 0.029, white, 4);
    }
    downlight(x, -0.483, 3.344, 2.784, 2.639);
  }
  pipe(5.444, 0, 0.91, eave - 0.068, white);
  bay(8.911, 0.726, 0.806, false);
  wall(10.452, 10.871, 0.059, eave, render);
  stair(f);
}

function kitchenWalls(w, top, m, holes, code, base = 0.063) {
  wall(0, w, base, top, m, holes, code);
  for (const f of holes) {
    if (f.columns) trimCasement(f);
    if (f.door) {
      B(f.x - f.r - 0.116, -0.364, 0.087, f.x + f.r + 0.116, 0.025, f.low, sill);
      downlight(f.x, -0.329, 2.721, 1.771, 1.5);
    }
  }
  drip(0, w, 0, top - 0.236, 0.072, 0.112, jamb);
  drip(0, w, 0, top - 0.124, 0.109, 0.079, fascia);
}
function ends() {
  const westFace = [
    divided(1.87, 0.762, 1.448, 3.01, 2, 'parted'), divided(1.951, 0.794, 5.134, 7.173, 2, 'curtain'),
    divided(4.105, 0.716, 2.226, 4.368, 2, 'reed'), divided(6.834, 0.942, 1.551, 3.019, 3, 'slat'),
    divided(6.884, 0.873, 5.143, 7.209, 3, 'slat'),
  ];
  const eastFace = [
    divided(1.476, 0.826, 1.373, 3.133, 2, 'slat'), divided(1.482, 0.842, 5.084, 7.224, 2, null),
    divided(4.409, 0.654, 3.392, 5.575, 2, 'reed'), divided(6.004, 0.886, 5.118, 7.207, 3, 'curtain'),
    divided(7.41, 0.739, 1.739, 3.042, 2, null, true),
  ];
  const upper = (a, b, xs, seed) => {
    const holes = xs.map((x) => divided(x, 0.753, 8.351, 9.652, 2, 'slat'));
    wall(a, b, eave, peak - 0.072, parget, holes, seed);
    holes.forEach((f) => trimCasement(f));
    drip(a, b, 0, peak - 0.222, 0.098, 0.099, fascia);
  };
  turn(10.871, 0, 1, () => {
    wall(0, 9.453, 0.066, eave, render, westFace, 1321);
    westFace.forEach((f) => trimCasement(f));
    upper(1.837, 9.453, [3.544, 7.442], 1331);
    pipe(9.161, 0, 0.271, peak - 0.164, silver);
    meter(8.611, 0, 1.579);
  });
  turn(0, 9.453, 3, () => {
    wall(0, 9.453, 0.062, eave, render, eastFace, 1121);
    eastFace.forEach((f) => trimCasement(f));
    upper(0, 7.616, [2.054, 5.462], 1131);
    pipe(0.191, 0, 0.321, peak - 0.161, silver);
    meter(8.584, 0, 1.608);
    intake(8.583, 0, 0.531, 0.623, 0.368, pine);
  });
  turn(10.871, 9.453, 2, () => {
    wall(0, 0.594, 1.543, 7.259, render);
    wall(10.35, 10.871, 1.537, 7.259, render);
    const high = [
      divided(1.703, 0.898, 7.883, 9.606, 2, 'slat'), divided(3.875, 0.808, 7.858, 9.576, 2, 'reed'),
      divided(7.071, 0.846, 7.879, 9.599, 2, 'curtain'), divided(9.187, 0.873, 7.879, 9.603, 2, null),
    ];
    kitchenWalls(10.871, peak, parget, high, 1113, 7.259);
  });
}

function rearPorches() {
  const d = 17.394;
  turn(0.521, d, 3, () => kitchenWalls(d - 9.453, 7.333, render, [divided(1.642, 0.753, 1.492, 2.974, 2, null),
    divided(1.629, 0.762, 4.803, 6.611, 2, 'parted'), divided(4.109, 0.688, 5.257, 6.411, 2, 'reed'),
    divided(5.608, 0.839, 1.522, 2.865, 2, 'slat')], 1144));
  turn(10.277, 9.453, 1, () => kitchenWalls(d - 9.453, 7.333, parget, [
    divided(1.807, 0.679, 5.211, 6.398, 2, null), divided(1.831, 0.689, 1.847, 2.858, 2, 'reed'),
    divided(4.786, 0.751, 4.821, 6.532, 2, 'slat'), divided(6.479, 0.817, 1.333, 2.786, 2, null)], 1344));
  turn(10.277, d, 2, () => {
    kitchenWalls(9.756, 7.332, parget, [
      rearDoor(1.293, 0.941, sage), divided(3.457, 1.167, 1.169, 2.628, 3, 'slat'),
      divided(6.371, 1.173, 1.193, 2.617, 3, 'parted'), rearDoor(8.417, 0.958, white),
      divided(1.309, 0.847, 4.863, 6.562, 2, null), divided(3.364, 1.038, 4.752, 6.586, 3, 'parted'),
      divided(6.446, 0.846, 4.861, 6.534, 2, 'slat'), divided(8.458, 0.838, 4.845, 6.579, 2, 'slat'),
    ], 1162);
    pipe(0.211, 0, 0.317, 7.3, rain);
    pipe(9.538, 0, 0.284, 7.3, rain);
  });
  const a = 0.53, b = 10.26;
  sheet(0.427, 10.372, 9.414, 17.527, 7.421, roof, 1.214, silver);
  for (const [x, y, h, r] of [[1.074, 14.107, 0.358, 0.117], [1.334, 11.55, 0.247, 0.076],
    [8.559, 10.17, 0.548, 0.153], [7.771, 11.113, 0.389, 0.094]]) vent(x, y, 7.418, h, r, silver);
  B(2.101, 13.249, 7.403, 2.811, 13.941, 7.902, parget);
  B(2.051, 13.218, 7.867, 2.86, 13.983, 7.95, silver);
  line(2.446, 13.592, 7.909, 2.446, 13.592, 8.657, 0.127, zinc, 8);
  line(2.446, 13.592, 8.657, 2.446, 13.592, 8.734, 0.195, silver, 8);
  B(a, d - 0.01, 0.059, b, 19.684, 0.143, concrete);
  for (const [l, r, door, m] of [[0.515, 5.374, 1.843, pine], [5.427, 10.288, 8.984, walnut]]) {
    B(l, d, 0.141, r, 19.512, 0.202, oak);
    B(l, d, 2.722, r, 19.487, 2.828, m);
    for (const x of [l + 0.128, r - 0.133]) {
      B(x - 0.052, 19.225, 0.182, x + 0.052, 19.331, 2.722, m);
      turn(x, d, 1, () => guard(0, 1.826, 0, 0.197, 0.881, m, 0.161));
    }
    if (door < 5) guard(door + 0.845, r - 0.169, 19.308, 0.19, 0.851, m, 0.147);
    else guard(l + 0.156, door - 0.835, 19.296, 0.199, 0.864, m, 0.162);
    for (let x = l + 0.071; x < r - 0.041; x += 0.421)
      B(x - 0.027, d - 0.042, 2.819, x + 0.027, 19.565, 2.884, umber);
  }
  B(5.302, d, 0.19, 5.521, 19.481, 2.73, parget);
  B(0.43, 17.547, 2.887, 10.39, 19.618, 2.944, silver);
}

export function washingtonCream() {
  group('华盛顿大道十一号与十三号 · Washington Ave 11 and 13');
  const f = westPorches.washington1113;
  turn(f.x, f.y, 2, () => {
    front(f);
    mansard();
    ends();
    rearPorches();
  });
  gardenPaths(washingtonPaths.slice(5, 8));
}
