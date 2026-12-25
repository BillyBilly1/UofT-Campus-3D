// Harbord west of Spadina, and Sussex Mews. Street axes and service turns
// follow OSM 1183691070, 284623219 and 1346501682. Film 167 (155–203 s)
// shows the bike box, zebra crossings and utility cuts. Paving joints,
// lamp clearances and service manholes interpolate between those views.
import { southMast } from './college.js';
import { hydrant } from './curbside.js';
import { trackGauge, trackCentre } from './spadina.js';
import { spadina } from '../../../simulation/campus/plan.js';
import { V } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { B, face, quad, tile, rod, ring, pole } from '../core/geometry.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';

const grey = new M(0x6c6863, 0.0213),
  iron = new M(0x343632, 0.38),
  joint = new M(0x655e53, 0.0214);
const white = new M(0xd9d6c9, 0.17),
  warm = new M(0xc79940, 0.11),
  black = new M(0x373633, 0.0213);
let concrete, basalt;
const p = (x, y, z) => new V(x, y, z);
function panel(x, y, a, b, z, m) {
  face(p(x, y, z), X.scale(a - x), Y.scale(b - y), m);
}
function apron(x, y, a, b, z, cols, rows) {
  B(x, y, -0.104, a, b, z - 0.008, joint);
  const w = (a - x) / cols,
    h = (b - y) / rows;
  for (let i = 0; i < cols; ++i)
    for (let j = 0; j < rows; ++j) {
      const u = x + w * i,
        v = y + h * j;
      panel(u + 0.007, v + 0.007, u + w - 0.007, v + h - 0.007, z, concrete[(i + 2 * j + i * j) % 5]);
    }
}
function drain(x, y, z, rotated = false) {
  const u = rotated ? Y : X,
    v = rotated ? X.scale(-1) : Y;
  const c = p(x, y, z);
  face(c.add(u.scale(-0.341)).add(v.scale(-0.202)), u.scale(0.682), v.scale(0.404), black);
  for (let i = 0; i < 13; ++i)
    face(
      c
        .add(u.scale(-0.318 + i * 0.05))
        .add(v.scale(-0.185))
        .add(new V(0, 0, 0.006)),
      u.scale(0.024),
      v.scale(0.37),
      iron,
    );
}
function lid(x, y, z) {
  pole(x, y, z - 0.02, z + 0.003, 0.371, iron, 24);
  ring(p(x, y, z + 0.005), X, Y, 0.342, 0.012, new M(0x838578, 0.53), 24);
  for (let j = -5; j <= 5; j++) {
    const v = j * 0.056,
      u = Math.sqrt(0.102 - v * v);
    panel(x - u, y + v - 0.007, x + u, y + v + 0.007, z + 0.009, grey);
  }
}
function harbord() {
  const centre = [
    [5.3, 207.33],
    [64.47, 206.64],
    [92.79, 206.18],
    [97.49, 206.11],
    [121.89, 205.63],
    [126.7, 205.72],
  ];
  for (let k = 1; k < centre.length; k++) {
    const [x, y] = centre[k - 1],
      [a, b] = centre[k];
    const P = (t, d, z) => p(x + (a - x) * t, y + (b - y) * t + d, z);
    const strip = (l, r, u, v, z, m) => quad(P(l, u, z), P(r, u, z), P(r, v, z), P(l, v, z), m);
    strip(0, 1, -6.21, 6.21, 0.144, tile('road', 4.82, 0x85817d));
    strip(0, 1, -0.054, 0.054, 0.15, warm);
    for (const s of [-1, 1]) {
      const edge = 6.21 * s;
      strip(0, 1, 4.373 * s - 0.051, 4.373 * s + 0.051, 0.15, white);
      strip(0, 1, 5.95 * s - 0.084, 5.95 * s + 0.084, 0.151, grey);
      const outer = s > 0 ? 9.61 : 11.08;
      const pedestrian = Math.ceil((a - x) / 1.718);
      const v = s > 0 ? 6.21 : -outer,
        w = s > 0 ? outer : -6.21;
      strip(0, 1, v, w, 0.195, joint);
      for (let j = 0; j < pedestrian; j++) {
        const l = (j + 0.004) / pedestrian,
          r = (j + 0.996) / pedestrian;
        for (let i = 0; i < 2; i++) {
          const f = v + ((w - v) * i) / 2;
          strip(l, r, f + 0.007, f + (w - v) / 2 - 0.007, 0.202, concrete[(i * 3 + j) % 5]);
        }
      }
      const l = s > 0 ? 0 : 1,
        r = 1 - l;
      quad(P(l, edge, 0.117), P(r, edge, 0.117), P(r, edge, 0.203), P(l, edge, 0.203), basalt);
      quad(P(r, s * outer, -0.1), P(l, s * outer, -0.1), P(l, s * outer, 0.201), P(r, s * outer, 0.201), basalt);
      strip(0, 1, Math.min(edge, 6.396 * s), Math.max(edge, 6.396 * s), 0.207, basalt);
    }
  }
  // Robert crossing; meet the linework from the southern approach.
  B(-5.61, 197.93, -0.101, 5.3, 216.83, 0.143, tile('road', 4.71, 0x87837e));
  for (const [x, y] of [
    [11.92, 201.54],
    [56.23, 212.25],
    [97.25, 200.49],
    [121.67, 211.34],
  ])
    drain(x, y, 0.155);
  lid(66.4, 207.13, 0.15);
  lid(119.74, 202.63, 0.15);
}
function lane() {
  const patches = [
    [62.93, 158.36, 66.22, 195.66],
    [62.66, 216.19, 67.45, 251.24],
    [62.66, 251.24, 90.11, 256.127],
    [90.11, 250.227, 94.33, 253.844],
    [91.71, 215.68, 94.068, 250.227],
  ];
  for (const [x, y, a, b] of patches) {
    B(x, y, -0.147, a, b, 0.118, tile('road', 3.16, 0x736f6b));
    for (let i = 0; i < 2; i++) {
      const v = i ? x + 0.132 : a - 0.286;
      panel(v, y, v + 0.132, b, 0.123, grey);
    }
  }
  B(62.97, 195.34, 0.101, 66.26, 200.446, 0.213, concrete[0]);
  B(62.71, 212.83, 0.102, 67.45, 216.37, 0.213, concrete[1]);
  B(91.69, 212.39, 0.105, 94.12, 215.96, 0.213, concrete[2]);
  for (const [x, y] of [
    [62.928, 172.21],
    [63.08, 224.55],
    [91.861, 236.41],
  ])
    drain(x + 0.274, y, 0.128, true);
  lid(64.64, 234.23, 0.122);
  lid(92.58, 219.33, 0.122);
  for (let j = 0; j < 6; j++) {
    const x = 63.088 + j * 0.048;
    panel(x, 242.14, x + 0.022, 243.47, 0.128, iron);
  }
  // Recovery patches left by linear trench work, the dark lines gently
  // wander into the court. No rail or gate across either cut-through.
  for (let i = 0; i < 5; i++) {
    const x = 64.37 + 0.063 * Math.cos(i * 7.06),
      y = 218 + 6 * i;
    panel(x, y, x + 0.237, y + 6, 0.122, black);
  }
}
function zebra(x, y, w, h, across) {
  const n = Math.round((across ? w : h) / 1.53);
  for (let i = 0; i < n; ++i) {
    const a = (i + 0.224) / n,
      b = (i + 0.652) / n;
    if (across) panel(x + a * w, y, x + b * w, y + h, 0.187, white);
    else panel(x, y + a * h, x + w, y + b * h, 0.187, white);
  }
  for (const i of [0, 1]) {
    if (across) panel(x, y + i * h - 0.043, x + w, y + i * h + 0.043, 0.19, white);
    else panel(x + i * w - 0.043, y, x + i * w + 0.043, y + h, 0.19, white);
  }
}
function junction() {
  // The older Spadina strip places narrow sidewalk slabs over both mouths.
  // A single repaired asphalt course bridges them and carries all markings.
  B(126.7, 194.19, 0.061, 164.09, 215.896, 0.179, tile('road', 4.69, 0x827e7a));
  for (const y of [195.69, 214.42]) zebra(132.8, y - 1.37, 27.09, 2.74, true);
  for (const x of [131.03, 161.58]) zebra(x - 1.58, 197.054, 3.16, 15.991, false);
  // Eastbound set-back at the south edge, protected green waiting box.
  B(163.37, 199.271, 0.121, 169.83, 203.61, 0.181, new M(0x658347, 0.0213));
  for (const y of [199.33, 203.55]) panel(163.37, y - 0.035, 169.83, y + 0.035, 0.189, white);
  panel(169.83, 199.28, 170.12, 209.821, 0.188, white);
  for (const x of [165.98, 167.24]) ring(p(x, 201.62, 0.192), X, Y, 0.347, 0.031, white, 18);
  for (const [x, y, u, v] of [
    [165.98, 201.62, 166.39, 202.14],
    [166.39, 202.14, 166.73, 201.62],
    [166.73, 201.62, 165.98, 201.62],
    [166.73, 201.62, 167.09, 202.13],
    [167.09, 202.13, 167.24, 201.62],
    [167.09, 202.13, 166.39, 202.14],
  ])
    rod(p(x, y, 0.196), p(u, v, 0.196), 0.025, white, 5);
  for (const side of [-1, 1])
    for (const edge of [-1, 1]) {
      const x = spadina + side * trackCentre + (edge * trackGauge) / 2;
      panel(x - 0.043, 194.19, x + 0.043, 215.896, 0.191, iron);
      panel(x - 0.022, 194.19, x + 0.022, 215.896, 0.195, new M(0xb5b2a6, 0.72));
    }
  panel(125.788, 200.099, 126.194, 205.582, 0.153, white);
  for (const x of [133.78, 156.14]) {
    panel(x - 1.89, 193.75, x + 1.89, 194.096, 0.185, white);
    panel(x - 1.89, 216.14, x + 1.89, 216.478, 0.185, white);
  }
  for (let k = 0; k < 7; k++) {
    const x = 127.249 + k * 0.305;
    B(x, 215.915, 0.203, x + 0.262, 216.39, 0.221, basalt);
  }
  lid(127.87, 216.812, 0.209);
  drain(132.06, 216.49, 0.186, true);
  drain(162.83, 197.69, 0.193, true);
}
function storefronts() {
  // West shopfront, then the wider north-east institutional setback.
  apron(126.428, 215.896, 131.811, 245.84, 0.206, 3, 19);
  apron(126.464, 215.264, 126.7, 215.896, 0.209, 1, 1);
  apron(161.68, 215.896, 168.54, 244.67, 0.205, 4, 18);
  apron(163.647, 244.67, 168.54, 274.18, 0.205, 3, 18);
  apron(168.54, 215.34, 196.32, 219.15, 0.206, 16, 2);
  quad(
    p(168.54, 219.15, 0.21),
    p(196.34, 219.15, 0.21),
    p(196.35, 219.19, 0.21),
    p(168.54, 222.066, 0.21),
    concrete[2],
  );
  panel(128.63, 217.12, 129.02, 245.84, 0.214, black);
  for (let i = 0; i < 12; ++i) {
    const y = 217.22 + i * 2.25;
    panel(128.976, y, 129.027, y + 0.911, 0.217, grey);
  }
  for (let i = 0; i < 4; ++i) {
    const y = 222.64 + 5.915 * i;
    drain(131.547, y, 0.214, true);
  }
  lid(165.08, 217.039, 0.208);
}
// The two carriageways are separate OSM features. The western half
// (126713282, then 30326732) was grass in the old terrain survey.
function southbound() {
  const asphalt = tile('road', 4.33, 0x928e88);
  const x = 131.811;
  B(x, 215.896, 0.071, 144.33, 382.66, 0.149, asphalt);
  B(144.33, 215.896, 0.071, 148.46, 382.66, 0.145, new M(0x857e70, 0.0214));
  apron(126.38, 245.84, x, 382.66, 0.204, 3, 79);
  B(x - 0.215, 215.896, 0.095, x, 382.66, 0.217, basalt);
  panel(133.92, 217.7, 134.014, 382.66, 0.154, white);
  panel(141.053, 216.246, 141.156, 382.66, 0.158, warm);
  for (let y = 219.64; y < 380; y += 9.067) {
    panel(137.17, y, 137.266, y + 2.48, 0.154, white);
    panel(144.41, y, 148.39, y + 0.023, 0.153, joint);
  }
  for (const side of [-1, 1])
    for (const edge of [-1, 1]) {
      const a = spadina + side * trackCentre + (edge * trackGauge) / 2;
      panel(a - 0.068, 215.896, a + 0.068, 382.66, 0.153, iron);
      panel(a - 0.032, 215.896, a + 0.032, 382.66, 0.158, new M(0xaba89e, 0.69));
    }
  for (let y = 231.6; y < 377; y += 23.88) drain(132.09, y, 0.157, true);
  for (let y = 251.69; y < 377; y += 51.76) lid(136.33, y, 0.156);
}
export function harbordWest() {
  concrete = [0xb7b1a6, 0xb0ac9f, 0xb4ab9c, 0xb5b1aa, 0xb9b1a5].map((x) => tile('sidewalk', 2.17, x));
  basalt = tile('curb', 2.34, 0x968b7c);

  group('Harbord / Robert to Spadina, road, cycle lanes and walks');
  harbord();
  group('Sussex Mews / rear service court and Harbord cuts');
  lane();
  group('Spadina × Harbord / zebra stripes, bicycle box and frontages');
  junction();
  storefronts();
  group('Spadina / southbound carriageway north of Harbord');
  southbound();
  group('Harbord / signal heads and fire standpipe at the corner');
  southMast(p(128.26, 215.54, 0), Y, 'Spadina Ave');
  southMast(p(163.927, 216.59, 0), X, 'Harbord St');
  southMast(p(163.891, 194.04, 0), Y.scale(-1), 'Spadina Ave');
  southMast(p(127.23, 195.27, 0), X.scale(-1), 'Harbord St');
  hydrant(130.934, 216.789, 1.57);
}
