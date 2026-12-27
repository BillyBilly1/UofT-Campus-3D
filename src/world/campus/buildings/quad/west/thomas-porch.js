// Entrance fronts seen from Huron Street. In the local views, the
// congregation approaches from negative Y, right on the page is south.
import { B, V, M, X, Y, Z, turn, line, panel, face, quad, stroke, arch, group, room,
  skin, pane, emitter } from '../../robarts/sussex-detail.js';
import { ivory, zinc, brass, iron, sign, cut, downlight, warm } from '../../robarts/huron-detail.js';
import { thomasSteps as steps } from '../../../../../simulation/campus/quad-west.js';
import { drip, segment, pipe, triangle, gableRoof, directions } from './fabric.js';
import { plum, amber, warmBrick, stone, slate, lead, copper, scarlet, crimson, painted,
  sill, brick, dark, foundation, rubble, churchWall, lancet, ring, rake, cross } from './thomas-stone.js';

const ash = new M(0xc2b6a2, 0.0216);
const lintel = new M(0xb4a48f, 0.0212);
const enamel = new M(0x201c1d, 0.38);
const plaque = new M(0x4a2221, 0.26);
const weather = new M(0xb99159, 0.36);
const inside = new M(0x342627, 0.0218);
const clear = new M(0x93a8ad, -7);
const ruby = new M(0x822b22, -1.164);
const blocks = new M(0xbb9986, 0.0223);
const pad = new M(0xaaa397, 0.0214);
const leaf = new M(0x701d16, 0.0218);
const deck = steps.low + steps.rise * 7;

function notice(x, y, z) {
  B(x - 1.096, y - 0.173, z, x + 1.096, y + 0.014, z + 0.629, enamel);
  B(x - 1.038, y - 0.203, z + 0.058, x + 1.038, y - 0.161, z + 0.584, plaque);
  B(x - 1.116, y - 0.233, z + 0.607, x + 1.12, y + 0.013, z + 0.667, lead);
  for (const [name, rise, width] of [['SAINT THOMAS', 0.416, 1.769], ['ANGLICAN CHURCH', 0.267, 1.876],
    ['383 HURON STREET', 0.109, 1.138]])
    sign(name, x, y - 0.211, z + rise, width, 0.092, weather);
}
function gothicGate(x, size, z, footing, y, oak) {
  const w = size / 2, split = z - 0.247, top = z + w * 0.514;
  for (const k of directions) {
    const l = k < 0 ? x - w : x + 0.014;
    const r = k < 0 ? x - 0.014 : x + w;
    const jamb = k < 0 ? l : r;
    B(l, y + 0.071, footing, r, y + 0.123, footing + 0.349, crimson);
    B(l, y + 0.061, split - 0.091, r, y + 0.145, split + 0.025, scarlet);
    B(l, y + 0.052, footing + 0.965, r, y + 0.144, footing + 1.071, scarlet);
    for (const v of [l, l + (r - l) * 0.5, r]) {
      const m = v === l ? l : v - 0.059, n = v === r ? r : v + 0.059;
      B(m, y, footing, n, y + 0.183, split, scarlet);
      B(m + 0.013, y - 0.009, footing + 0.057, n - 0.013, y + 0.011, split - 0.054, leaf);
    }
    for (const v of [l + w * 0.236, l + w * 0.719]) {
      const s = w * 0.117;
      for (const u of [v - s, v + s])
        B(u - 0.017, y + 0.024, footing + 0.273, u + 0.018, y + 0.078, split - 0.049, crimson);
      for (const z of [footing + 0.281, footing + 0.992, footing + 1.534, split - 0.067])
        B(v - s, y + 0.024, z, v + s, y + 0.104, z + 0.046, crimson);
      for (const z of [footing + 0.337, footing + 1.081]) {
        const h = Math.min(z + 0.648, split - 0.071);
        panel(v - s, v + s, y + 0.108, z, h, clear);
        for (let q = z + 0.081; q < h - 0.071; q += 0.156) {
          stroke(v - s + 0.024, y + 0.076, q - 0.067, v + s - 0.015, q + 0.067, 0.012, lead);
          stroke(v + s - 0.024, y + 0.075, q - 0.067, v - s + 0.015, q + 0.067, 0.013, lead);
        }
      }
    }
    const u = x + k * 0.156;
    B(u - 0.115, y - 0.071, footing + 0.931, u + 0.117, y + 0.043, footing + 1.097, enamel);
    for (const z of [footing + 1.013, footing + 1.347])
      line(u, y - 0.122, z, u, y + 0.074, z, 0.029, brass);
    line(u, y - 0.122, footing + 1.009, u, y - 0.122, footing + 1.354, 0.029, brass);
    for (const z of [footing + 0.214, split - 0.211]) {
      const end = jamb - k * 0.186;
      line(jamb, y - 0.041, z, end, y - 0.041, z, 0.033, enamel, 5, 0.013);
    }
  }
  // Red oak mullions rise from transom to pointed fanlight.
  B(x - w - 0.032, y - 0.038, split - 0.06, x + w + 0.032, y + 0.119, split + 0.044, scarlet);
  for (let i = -5; i <= 5; ++i) {
    const u = i / 6, high = z + (top - z) * Math.sqrt((1 - Math.abs(u)) * (3 + Math.abs(u)) / 3);
    const c = x + u * w;
    B(c - 0.032, y + 0.016, split + 0.038, c + 0.032, y + 0.129, high - 0.011, oak);
  }
  for (const u of [x - w, x + w]) B(u - 0.056, y - 0.036, footing, u + 0.056, y + 0.135, z, oak);
  arch(x, y - 0.049, z, w, top - z, 0.087, 0.221, oak, true, 20, crimson);
  const opening = cut(x, size, footing, z, { rise: top - z, pointed: true });
  pane(opening, y + 0.179, clear);
  room(opening, 383, y + 0.212, 2.411, 'vestibule');
  B(x - w - 0.102, y - 0.441, footing - 0.103, x + w + 0.104, y + 0.261, footing + 0.02, lintel);
  downlight(x, y + 0.533, top + 0.034, 1.945, 1.421);
}
function portals(south) {
  const w = south ? 4.224 : 3.897, half = w / 2;
  const d = south ? 3.276 : 2.904, x = south ? 331.156 : 331.527;
  const centre = south ? steps.centre : steps.north;
  const eave = south ? 5.251 : 4.961, peak = south ? 6.969 : 6.484;
  const rad = south ? 1.559 : 1.421, spring = south ? 3.554 : 3.493;
  const outer = 1.111;
  turn(x, centre, 3, () => {
    skin(-half, half, 0.057, eave, warmBrick, [cut(0, 2 * rad, deck - 0.032, spring, { rise: outer, pointed: true })]);
    triangle(0, 0, eave, half, peak - eave, warmBrick);
    // Three orders of moulded brick continue through to the red door.
    for (const [i, t, y, width] of [[0, 0, -0.093, 0.198], [1, 0.145, 0.069, 0.139], [2, 0.281, 0.233, 0.128]]) {
      const r = rad - t;
      ring(0, spring, y, r, outer - t, width, 0.207, true, 34 + (2 - i) * 4);
      for (const k of directions) {
        const a = k * (r + width / 2);
        B(a - width * 0.5, y, deck - 0.126, a + width * 0.5, y + 0.211, spring, warmBrick);
        for (let q = deck + 0.09; q < spring; q += 0.15)
          panel(a - width * 0.442, a + width * 0.442, y - 0.006, q, q + 0.065, i === 2 ? dark : brick);
      }
    }
    const opening = rad - 0.354;
    skin(-rad, rad, deck - 0.014, eave, dark,
      [cut(0, opening * 2, deck - 0.014, spring, { pointed: true, rise: opening * 0.514 })], 0.426);
    gothicGate(0, 2 * opening, spring, deck, 0.403, scarlet);
    B(-half, -0.041, 0.123, half, 0.452, deck, foundation);
    for (const k of directions) {
      const u = k * (half - 0.139);
      B(u - 0.13, -0.137, 0.119, u + 0.13, 0.241, eave + 0.455, warmBrick);
      triangle(u, -0.139, eave + 0.454, 0.13, 0.228, amber);
      gableRoof(u, -0.189, 0.242, eave + 0.446, eave + 0.718, 0.306, lead, zinc, 0);
    }
    for (const k of directions) {
      turn(k * half, k < 0 ? d : 0, k < 0 ? 3 : 1, () => {
        const sides = south ? [1.648, 2.146, 2.644] : [0.844, 1.307, 1.77];
        const cuts = (k > 0) === south ? sides.map(u => cut(u, 0.244, 2.198, 3.011, { empty: true })) : [];
        skin(0, d, 0.088, eave, amber, cuts);
        for (const f of cuts) {
          const x = f.x;
          pane(f, 0.183, clear);
          room(f, 433, 0.204, 0.513, 'chapel');
          for (const s of directions) B(x + s * 0.123 - 0.021, -0.004, 2.184,
            x + s * 0.123 + 0.021, 0.204, 3.039, dark);
          B(x - 0.146, -0.038, 2.131, x + 0.146, 0.201, 2.199, sill);
        }
        rubble(0, d, deck - 0.113);
        if (south && k > 0) {
          line(0.799, 0.026, 1.958, 0.799, -0.06, 1.958, 0.184, brass, 14);
          line(0.799, -0.062, 1.958, 0.799, -0.067, 1.958, 0.159, painted, 14);
          sign('1892', 0.799, -0.077, 1.927, 0.238, 0.069, brass);
        }
        pipe(d - 0.173, 0, 0.279, eave - 0.054, copper);
      });
    }
    gableRoof(0, -0.047, d + 0.145, eave - 0.035, peak + 0.047, w + 0.208, slate, lead, 0);
    rake(0, -0.119, eave - 0.078, half + 0.098, peak + 0.034);
  });
}

function vestryNotice(span, arrow) {
  const x = span / 2;
  B(x - 0.906, -0.105, 1.926, x + 0.902, 0.004, 2.626, iron);
  B(x - 0.867, -0.127, 1.961, x + 0.865, -0.096, 2.592, plaque);
  B(x - 0.915, -0.16, 2.601, x + 0.92, 0.021, 2.668, lead);
  if (arrow) {
    sign('SAINT THOMAS', x, -0.138, 2.433, 1.374, 0.103, weather);
    sign('PARISH HALL', x - 0.246, -0.139, 2.226, 1.096, 0.106, weather);
    sign('383', x - 0.604, -0.139, 2.041, 0.329, 0.111, ivory);
    for (const k of directions) stroke(x + 0.587, -0.148, 2.184 + 0.092 * k, x + 0.721, 2.184, 0.036, ivory);
    panel(x + 0.461, x + 0.71, -0.145, 2.163, 2.203, ivory);
  } else {
    for (const u of [x - 0.614, x - 0.228, x + 0.173]) {
      panel(u - 0.16, u + 0.163, -0.139, 2.081, 2.482, ivory);
      for (const z of [2.396, 2.346, 2.269, 2.224]) panel(u - 0.103, u + 0.137, -0.145, z, z + 0.015, lead);
    }
    panel(x - 0.837, x + 0.434, -0.159, 2.027, 2.539, clear);
    sign('PRAY', x + 0.632, -0.144, 2.276, 0.346, 0.085, weather);
  }
}
function baptistery() {
  const shape = [[334.821, 469.836], [336.794, 467.881], [339.763, 467.881], [341.529, 469.763],
    [341.447, 472.767], [339.441, 474.862], [336.684, 474.862], [334.821, 473.006]];
  const centre = new V(338.175, 471.336, 11.608), z = 8.963;
  const p = j => new V(shape[j][0], shape[j][1], z);
  const eave = j => new V(centre.x, centre.y, z).add(new V(p(j).x - centre.x, p(j).y - centre.y).scale(1.057));
  for (const [i, a] of shape.entries()) {
    const j = (i + 1) % shape.length;
    segment(...a, ...shape[j], w => {
      const light = lancet(w / 2, Math.min(1.634, w * 0.635), 5.293, 7.482, 0.992,
        { pointed: true, colour: [0, 1, 1, 2, 3, 1, 0, 2][i], depth: 0.32, room: 1.161 });
      churchWall(0, w, 0.079, z - 0.047, plum, i === 5 ? [] : [light], 383 + i, 0.385);
      drip(0, w, 0, 8.651, 0.054, 0.119, sill);
      drip(-0.045, w + 0.037, 0, 8.766, 0.113, 0.113, stone);
      if (i === 0 || i === 7) vestryNotice(w, !i);
    });
    const u = eave(i), v = eave(j);
    quad(u, v, centre, centre, slate);
    line(u.x, u.y, u.z, centre.x, centre.y, centre.z, 0.041, lead, 5);
    quad(u.sub(Z.scale(0.147)), v.sub(Z.scale(0.147)), v, u, lead);
    quad(v.sub(Z.scale(0.123)), u.sub(Z.scale(0.123)), p(i).sub(Z.scale(0.123)), p(j).sub(Z.scale(0.123)), copper);
  }
  line(centre.x, centre.y, centre.z - 0.077, centre.x, centre.y, 11.794, 0.153, stone, 10, 0.061);
  line(centre.x, centre.y, 11.76, centre.x, centre.y, 11.94, 0.11, sill, 9, 0.053);
}
function narthex() {
  const shape = [[334.111, 483.136], [331.643, 483.136], [329.753, 481.139],
    [329.753, 478.658], [331.192, 477.105], [334.226, 477.105]];
  const z = 7.103;
  const centre = new V(332.492, 479.933, 9.532);
  for (let i = 0; i < shape.length - 1; i++) {
    const a = shape[i], b = shape[i + 1];
    segment(...a, ...b, w => {
      const holes = [0, 4].includes(i) ? [] :
        [lancet(w * 0.5, 0.531, 4.989, 6.265, 0.318, { width: 0.194, depth: 0.273, fine: true, colour: 1 })];
      churchWall(0, w, 0.077, z, amber, holes, 381 + 11 * i, 1.271);
      drip(-0.016, w + 0.019, 0, z - 0.188, 0.081, 0.087, dark);
      if (i === 2) notice(w * 0.5, -0.017, 1.917);
    });
    const outer = p => new V(p[0], p[1], z).add(new V(p[0] - centre.x, p[1] - centre.y).scale(0.048));
    const u = outer(a), v = outer(b);
    const top = new V(334.383, centre.y, centre.z);
    if (!i) quad(u, v, centre, top, slate);
    else if (i === 4) quad(u, v, top, centre, slate);
    else quad(u, v, centre, centre, slate);
    line(u.x, u.y, z, v.x, v.y, z, 0.081, lead, 7);
    quad(u.sub(Z.scale(0.097)), v.sub(Z.scale(0.097)), v, u, lead);
    if (i > 0) line(u.x, u.y, z, centre.x, centre.y, centre.z, 0.039, lead, 5);
  }
  line(centre.x, centre.y, centre.z, 334.383, centre.y, centre.z, 0.069, zinc);
  line(329.438, 478.593, 0.19, 329.438, 478.593, 11.36, 0.057, zinc, 8, 0.027);
  line(329.438, 478.593, 11.327, 329.438, 478.593, 11.461, 0.074, brass, 7);
  line(329.453, 478.601, 5.234, 329.89, 478.577, 5.381, 0.023, zinc);
  line(329.442, 478.593, 2.494, 329.921, 478.564, 2.496, 0.023, zinc);
}
function lightPost(x, y, z) {
  line(x, y, z, x, y, z + 0.195, 0.151, iron, 9, 0.074);
  line(x, y, z + 0.167, x, y, z + 2.418, 0.049, enamel, 8, 0.031);
  line(x, y, z + 2.342, x, y, z + 2.559, 0.043, enamel, 8, 0.137);
  line(x, y, z + 2.548, x, y, z + 2.969, 0.122, warm, 6, 0.179);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    line(x + 0.132 * Math.cos(a), y + 0.132 * Math.sin(a), z + 2.547,
      x + 0.186 * Math.cos(a), y + 0.186 * Math.sin(a), z + 2.982, 0.013, enamel, 5);
  }
  line(x, y, z + 2.956, x, y, z + 3.062, 0.231, enamel, 6, 0.031);
  line(x, y, z + 3.049, x, y, z + 3.157, 0.043, zinc, 6, 0.009);
  emitter(new V(x, y, z + 2.717), 5.128, 5.714, 0xffc67a);
}

function climb(n, run, length, width, foot) {
  const h = steps.rise;
  for (let i = 0; i < n; ++i) {
    const z = foot + h * (i + 1), a = i * run, b = i === n - 1 ? length : a + run;
    B(-width, a, 0.107, width, b, z - 0.038, ash);
    B(-width - 0.014, a - 0.041, z - 0.044, width + 0.014, b, z, lintel);
    for (const u of [-0.664, 0.267, 0.831]) {
      const d = u + (i % 2 ? 0.219 : 0.023);
      if (Math.abs(d) > width - 0.155) continue;
      face(new V(d, a - 0.044, z + 0.004), X.scale(0.011), Y.scale(b - a + 0.035), sill);
    }
  }
}
function rail(x, y, u, v, z, h) {
  line(x, y, z + 0.914, u, v, h + 0.914, 0.026, iron);
  for (const [a, b, t] of [[x, y, z], [u, v, h]]) {
    line(a, b, t - 0.041, a, b, t + 0.912, 0.019, enamel);
    line(a, b, t - 0.025, a, b, t + 0.031, 0.044, iron);
  }
}
function forecourt() {
  const { west, foot, landing, corner, start, head, back, centre, low, upper, lower, north, rise } = steps;
  // Intermediate landing wraps the corner between the two approaches.
  B(327.804, 468.064, 0.076, 334.862, 477.153, low, blocks);
  B(327.858, 483.186, 0.088, 334.686, 487.502, low, pad);
  B(landing, corner, 0.107, start + 0.0001, centre + 1.491, low + rise * 3, ash);
  turn(west, centre, 3, () => climb(3, lower, landing - west, 1.501, low));
  turn(start, centre, 3, () => climb(4, upper, back - start, 1.497, low + rise * 3));
  turn(330.251, foot, 0, () => climb(3, lower, 473.444 - foot, 1.339, low));
  const hip = low + 3 * rise;
  for (const k of directions) {
    const y = centre + k * 1.318;
    rail(328.019, y, 328.699, y, low + rise, hip);
    rail(328.701, y, 329.602, y, hip, hip);
    rail(329.611, y, 330.812, y, hip, deck);
  }
  rail(331.423, foot + 0.049, 331.423, corner + 0.029, low + rise, hip);
  rail(331.423, corner + 0.029, 331.423, 473.406, hip, hip);
  B(328.034, 472.242, 0.093, landing + 0.004, 473.44, hip - 0.09, ash);
  B(328.001, 472.222, hip - 0.111, landing + 0.032, 473.471, hip, lintel);
  lightPost(328.541, 472.926, hip);
  B(327.991, 476.418, 0.107, 329.931, 477.739, hip - 0.057, ash);
  B(327.951, 476.378, hip - 0.116, 329.967, 477.781, hip, lintel);
  B(328.078, 476.502, hip - 0.038, 329.67, 477.652, hip + 0.012, foundation);
  B(331.552, 471.761, 0.108, 334.713, 473.121, 0.548, ash);
  B(331.499, 471.707, 0.492, 334.773, 473.168, 0.631, lintel);
  B(331.63, 471.86, 0.605, 334.547, 473.017, 0.648, foundation);
  turn(steps.nStart, north, 3, () =>
    climb(7, (steps.nHead - steps.nStart) / 6, steps.nBack - steps.nStart, 1.359, low));
  for (const k of directions) {
    const y = north + k * 1.196;
    rail(steps.nStart + 0.054, y, steps.nHead + 0.041, y, low + rise, deck);
    rail(steps.nHead + 0.041, y, steps.nBack - 0.425, y, deck, deck);
    B(329.139, y + k * 0.262 - 0.124, 0.125, 331.654, y + k * 0.262 + 0.124, 0.501, ash);
    B(329.101, y + k * 0.262 - 0.16, 0.497, 331.703, y + k * 0.262 + 0.16, 0.559, lintel);
  }
  lightPost(329.437, north + 1.471, 0.541);
  // Raised low wall around the winter planting bed of the apse.
  B(328.091, 477.756, 0.107, 329.692, 483.118, 0.217, foundation);
  B(328.016, 477.726, 0.067, 328.192, 483.164, 0.261, lintel);
}
export function thomasPorches() {
  group('圣多马堂西门与洗礼堂 · St Thomas West Porches and Baptistery');
  forecourt();
  portals(true);
  portals(false);
  narthex();
  baptistery();
}
