// No. 100 bpNichol. The 2014 street photograph resolves the gambrel,
// board direction, recessed former garage doors, half-round black canopy,
// meter, the two-sided glazed lamp and the row of flowering tubs.
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { B, V, M, X, Y, Z, turn, line, panel, face, quad, stroke, arch, group, red,
  concrete } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, cut, entry, sign, downlight, intake } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, pipe, meter, jack, drip, triangle, vent, directions } from './fabric.js';

const brick = red(0x925348), pressed = red(0x7c3830);
const sage = new M(0x768886, 0.0218), seam = new M(0x627473, 0.0218);
const backJoint = new M(0x657775, 0.0218);
const dark = new M(0x2a2828, 0.0218), black = new M(0x201f20, 0.337);
const timber = new M(0x363234, 0.0218);
const aluminium = new M(0xb5b5a9, 0.4);
const slate = new M(0x504849, roofSlate), moss = new M(0x483827, 0.0217);
const shade = new M(0x2b3035, 0.088);
const leaves = [new M(0x527036, 0.084), new M(0x3e652b, 0.084), new M(0x466531, 0.084)];
const width = 6.286, depth = 9.914, peak = 6.357, shoulder = 5.461, eave = 3.728;
const half = width / 2, knee = 1.074;

// The two unequal pitches continue along the full length of the ridge.
function roof() {
  const profile = [[-0.103, eave - 0.105], [knee, shoulder + 0.019], [half, peak + 0.056],
    [width - knee, shoulder + 0.019], [width + 0.103, eave - 0.105]];
  for (let i = 1; i < profile.length; i++) {
    const a = new V(profile[i - 1][0], -0.088, profile[i - 1][1]);
    const b = new V(profile[i][0], -0.088, profile[i][1]);
    const v = Y.scale(depth + 0.204);
    quad(a, b, b.add(v), a.add(v), slate);
    const n = Math.ceil(b.sub(a).len() / 0.233);
    for (let j = 1; j < n; j++) {
      const p = a.add(b.sub(a).scale(j / n)).add(Z.scale(0.012));
      face(p, b.sub(a).unit().scale(0.021), v, black);
    }
    for (const y of [-0.146, depth + 0.044]) stroke(a.x, y, a.z - 0.013, b.x, b.z - 0.013,
      0.086, dark, 0.156);
    line(a.x, a.y, a.z, a.x, a.y + depth + 0.222, a.z, 0.038, black, 5);
  }
  for (const x of [-0.096, width + 0.096]) {
    B(x - 0.063, -0.122, eave - 0.217, x + 0.057, depth + 0.104, eave - 0.101, dark);
    B(x - 0.093, -0.113, eave - 0.112, x + 0.079, depth + 0.117, eave - 0.066, black);
  }
  // Short rear vent with flashing, kept behind the ridge.
  vent(half - 0.649, depth - 2.079, peak - 0.296, 0.491, 0.101);
}
function endBoard(rear) {
  const left = half - 0.328, right = half + 0.328;
  const bottom = 3.224;
  wall(knee, width - knee, bottom, shoulder, sage,
    [cut(half, 0.507, 4.363, 5.307, {
      trim: black, drape: rear ? 'closed' : 'reed', sill: black, depth: 0.097, bar: 0.051, split: 0, room: 1.056,
    })], rear ? 102 : 100);
  for (const k of directions) {
    const a = k < 0 ? 0 : width, b = k < 0 ? knee : width - knee;
    panel(Math.min(a, b), Math.max(a, b), 0, bottom, eave, sage);
    const p = new V(b, 0, shoulder);
    quad(new V(Math.min(a,b), 0, eave), new V(Math.max(a,b), 0, eave), p, p, sage);
  }
  triangle(half, 0, shoulder, half - knee, peak - shoulder, sage);
  const courses = rear ? 47 : 83;
  const colour = rear ? backJoint : seam;
  for (let i = 1; i < courses; i++) {
    const x = width * i / courses, u = Math.min(x, width - x);
    const z = u <= knee ? eave + (shoulder - eave) * u / knee :
      shoulder + (peak - shoulder) * (u - knee) / (half - knee);
    if (x < left || x > right) panel(x - 0.008, x + 0.008, -0.01, bottom, z - 0.021, colour);
    else {
      panel(x - 0.008, x + 0.008, -0.01, bottom, 4.307, colour);
      panel(x - 0.008, x + 0.008, -0.01, 5.588, z - 0.029, colour);
    }
  }
  for (const u of [left + 0.031, right - 0.031])
    B(u - 0.039, -0.053, 4.317, u + 0.039, 0.103, 5.412, dark);
  drip(left, right, 0, 4.276, 0.074, 0.095, black);
  drip(left, right, 0, 5.307, 0.065, 0.104, black);
  arch(half, -0.073, 5.41, 0.284, 0.121, 0.056, 0.104, dark, false, 12, dark);
  for (let j = 0; j < 12; ++j) {
    const p = j * Math.PI / 12, q = (j + 1) * Math.PI / 12;
    const a = new V(half + 0.284 * Math.cos(p), -0.018, 5.41 + 0.123 * Math.sin(p));
    const b = new V(half + 0.284 * Math.cos(q), -0.018, 5.41 + 0.123 * Math.sin(q));
    const c = new V(half, -0.018, 5.41);
    quad(c, a, b, b, timber);
  }
}

function front() {
  // The broad green infill occupies the former double coach doors. The
  // operable pedestrian leaf sits inside its leftmost jamb.
  wall(0, width, 0.069, 3.227, brick,
    [cut(1.809, 2.986, 0.152, 2.638, { empty: true }),
      cut(4.681, 2.711, 0.152, 2.638, { empty: true })], 100);
  wall(0.286, 6.041, 0.119, 2.692, sage, [
    entry(0.939, 0.984, 0.174, 2.513, { trim: dark, wood: true, depth: 0.173, split: 2.319,
      drape: 'closed', room: 1.569, bar: 0.11 }),
  ], 101, 0.068);
  for (const u of [0.306, 3.308, 6.028])
    B(u - 0.057, -0.051, 0.135, u + 0.053, 0.113, 2.696, dark);
  for (const [a, b] of [[0.284, 3.297], [3.374, 6.081]]) {
    B(a, -0.079, 2.556, b, 0.111, 2.726, timber);
    const n = Math.round((b - a) / 0.101);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      if (x > 0.39 && x < 1.474) continue;
      panel(x - 0.011, x + 0.011, 0.059, 0.177, 2.565, seam);
    }
  }
  for (const x of [0.429, 1.454]) B(x - 0.055, 0.022, 0.142, x + 0.057, 0.176, 2.562, black);
  B(0.49, 0.166, 1.062, 1.383, 0.223, 1.123, dark);
  for (const z of [0.516, 0.988]) drip(0.562, 1.314, 0.142, z, 0.025, 0.022, timber);
  // Radius of the shallow metal hood and the metal lip along the return.
  for (let i = 0; i < 16; i++) {
    const a = Math.PI * i / 16, b = Math.PI * (i + 1) / 16;
    const p = t => new V(0.93 + 0.655 * Math.cos(t), -0.758, 2.342 + 0.569 * Math.sin(t));
    const f = p(a), t = p(b);
    face(f, Y.scale(0.791), t.sub(f), shade);
    face(t.sub(Z.scale(0.018)), Y.scale(0.793), f.sub(t), black);
  }
  arch(0.93, -0.781, 2.331, 0.619, 0.532, 0.065, 0.093, black, false, 16);
  downlight(0.941, -0.188, 2.745, 2.531, 2.331);
  for (const x of [0.847, 1.041]) B(x - 0.018, -0.262, 2.458, x + 0.021, -0.139, 2.751, black);
  sign('100', 0.938, -0.283, 2.485, 0.215, 0.104, ivory);
  line(5.617, -0.108, 2.228, 5.617, -0.108, 4.823, 0.033, aluminium);
  B(5.498, -0.171, 1.948, 5.777, 0.066, 2.273, aluminium);
  line(5.635, -0.163, 2.091, 5.635, -0.306, 2.091, 0.109, zinc, 10);
  line(5.635, -0.304, 2.091, 5.635, -0.328, 2.091, 0.088, ivory, 10);
  line(5.634, -0.106, 1.979, 3.697, -0.106, 1.979, 0.026, aluminium);
  pipe(6.216, -0.002, 0.328, 3.603, black, 0.047);
  endBoard(false);
}

function vine(x, y, h, radius, colour) {
  // Two climbing vines and the single tall sunflower documented in the
  // photograph. All leaf clusters are grown along the fixed trellis wires.
  const stem = new M(0x466134, 0.0218), flower = new M(colour, 0.14);
  line(x, y, 0.503, x, y + 0.208, h - 0.051, 0.013, stem, 5);
  for (let j = 0; j < 116; ++j) {
    const t = j * 2.399963, q = j / 116;
    const r = radius * Math.sqrt(1 - (q - 0.515) * (q - 0.515) * 3.751);
    const p = new V(x + r * Math.cos(t), y + 0.164 + 0.173 * Math.sin(t), 0.438 + q * (h - 0.422));
    const axis = new V(0.174 * Math.sin(t), -0.149, -0.173);
    const wing = new V(-0.081, 0.012, -0.066 * Math.sin(t));
    const mid = p.add(axis.scale(0.476)).sub(Y.scale(0.057));
    const top = p.add(axis.scale(0.208)).sub(Y.scale(0.041));
    const low = p.add(axis.scale(0.656)).sub(Y.scale(0.036));
    const end = p.add(axis);
    quad(p, top.add(wing), low.add(wing.scale(0.879)), mid, leaves[j % 3]);
    quad(p, mid, low.sub(wing.scale(0.879)), top.sub(wing), leaves[(j + 1) % 3]);
    quad(mid, low.add(wing.scale(0.879)), end, low.sub(wing.scale(0.879)), leaves[j % 3]);
  }
  // Shadowed cordons tying the foliage together behind the trellis.
  for (let j = 0; j < 12; j++) {
    const z = q => 0.461 + (h - 0.501) * q / 12;
    const r = q => radius * Math.sin(Math.PI * (q + 0.522) / 13.05) * 0.916;
    quad(new V(x - r(j), y + 0.235, z(j)), new V(x + r(j), y + 0.235, z(j)),
      new V(x + r(j + 1), y + 0.233, z(j + 1)), new V(x - r(j + 1), y + 0.233, z(j + 1)),
      new M(0x365126, 0.081));
  }
  const dots = [[0.145, 0.598], [-0.672, 0.643], [-0.131, 0.307], [0.584, 0.566]];
  for (const [u, v] of dots) {
    const p = new V(x + u * radius, y - 0.108, 0.55 + (h - 0.479) * v);
    for (let k = 0; k < 6; ++k) {
      const t = k * Math.PI / 3;
      const d = new V(0.067 * Math.cos(t), -0.017, 0.067 * Math.sin(t));
      const a = new V(-0.033 * Math.sin(t), 0, 0.033 * Math.cos(t));
      quad(p, p.add(d).sub(a), p.add(d.scale(1.37)), p.add(d).add(a), flower);
    }
  }
}
function garden() {
  B(-0.403, -1.521, 0.089, 6.488, 0.132, 0.167, concrete);
  for (const [u, r] of [[0.144, 0.199], [2.344, 0.523], [3.416, 0.266], [4.313, 0.486], [5.446, 0.421]]) {
    B(u - r, -0.688, 0.204, u + r, -0.121, 0.586, timber);
    B(u - r - 0.025, -0.713, 0.574, u + r + 0.025, -0.099, 0.621, black);
    B(u - r + 0.049, -0.649, 0.618, u + r - 0.049, -0.143, 0.636, moss);
    for (const k of directions) B(u + k * (r - 0.046) - 0.027, -0.614, 0.166,
      u + k * (r - 0.046) + 0.029, -0.167, 0.231, black);
  }
  vine(2.373, -0.511, 2.354, 0.766, 0xc05567);
  vine(4.214, -0.476, 2.28, 0.831, 0xc3456c);
  vine(5.45, -0.518, 1.856, 0.476, 0xbd452f);
  vine(0.113, -0.458, 0.859, 0.157, 0x987692);
  const stem = new M(0x456428, 0.17), yellow = new M(0xe5af23, 0.174);
  line(3.418, -0.348, 0.617, 3.34, -0.554, 2.656, 0.024, stem, 6);
  for (let i = 0; i < 13; i++) {
    const a = 2 * Math.PI * i / 13;
    const p = new V(3.336, -0.591, 2.653);
    const v = new V(Math.cos(a), 0, Math.sin(a));
    const u = new V(-Math.sin(a), 0, Math.cos(a));
    quad(p, p.add(v.scale(0.094)).sub(u.scale(0.031)), p.add(v.scale(0.157)),
      p.add(v.scale(0.096)).add(u.scale(0.031)), yellow);
  }
  line(3.336, -0.565, 2.653, 3.336, -0.612, 2.653, 0.068, dark, 12);
}

export function hundred() {
  group('bpNichol Lane 100 / Green gambrel');
  // The flower tubs stand on a single slab let into the concrete apron
  // where the rear driveway of Croll meets the east wall.
  B(384.436, 561.164, 0.056, 388.249, 568.146, 0.151, concrete);
  B(372.859, 561.129, 0.061, 375.297, 567.873, 0.135, concrete);
  B(372.881, 567.859, 0.063, 388.228, 569.418, 0.133, concrete);
  for (const y of [562.487, 564.715, 566.942])
    face(new V(386.261, y, 0.154), X.scale(1.962), Y.scale(0.014), seam);
  for (let x = 374.452; x < 387.462; x += 1.849)
    face(new V(x, 567.879, 0.136), X.scale(0.016), Y.scale(1.524), seam);
  turn(384.742, 561.597, 1, () => {
    front();
    turn(0, depth, 3, () => {
      wall(0, depth, 0.089, eave, brick, [sash(1.612, 1.297, 1.124, 1.663, 2, timber,
        { drape: 'parted' }), sash(5.495, 0.699, 1.613, 1.142, 1, dark), sash(7.183, 0.73, 1.568, 1.192, 1, dark)], 105);
      for (const u of [1.612, 5.495, 7.183]) jack(u, 0, 2.807, u < 2 ? 1.278 : 0.694, pressed, null, 0.207);
      pipe(0.168, 0, 0.344, eave, black);
      intake(3.22, 0, 0.598, 1.288, 0.441, zinc);
    });
    turn(width, 0, 1, () => {
      wall(0, depth, 0.087, eave, brick, [sash(3.969, 1.421, 1.204, 1.688, 2, timber),
        sash(7.107, 1.486, 1.205, 1.689, 2, timber, { drape: 'reed' })], 109);
      for (const u of [3.969, 7.107]) jack(u, 0, 2.904, 1.468, pressed, null, 0.21);
      meter(2.345, 0, 1.199);
      pipe(depth - 0.281, 0, 0.313, eave, black);
    });
    turn(width, depth, 2, () => {
      wall(0, width, 0.073, 3.224, brick, [entry(1.224, 1.054, 0.165, 2.468, { wood: true, trim: timber }),
        sash(4.361, 1.982, 0.918, 1.566, 3, dark, { drape: 'closed' })], 103);
      jack(1.224, 0, 2.47, 1.04, pressed);
      jack(4.361, 0, 2.486, 1.96, pressed);
      endBoard(true);
    });
    roof();
    garden();
  });
}
