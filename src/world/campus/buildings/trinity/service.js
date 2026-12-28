// West return of Trinity. At the back of Strachan the 2017–25 city
// orthos show three separate ranges, a lower service block, twin pale
// duct elbows and a completely flat strip west of the roof lights.
// Equipment profiles and the doors of the delivery yard are inferred.
import {
  B,
  v,
  X,
  Y,
  Z,
  place,
  rod,
  pole,
  quad,
  face,
  M,
  opening,
  elevation,
  lead,
  bed,
  copper,
  patina,
  iron,
  grey,
  ash,
  light,
  sides,
  along,
  stonework,
  turn,
} from './stone.js';
import { westYard } from './yard.js';
import { hip } from './pitched.js';
import { chimney, drain } from './skyline.js';
import { flue } from '../flues.js';
import { glazing, upperPane } from '../interiors.js';

const pad = 12.743;
const cover = new M(0x675f59, 0.0213),
  flint = new M(0x807870, 0.0213);
const white = new M(0xd1d1c8, 0.35),
  ironwork = new M(0x6c7775, 0.36);
const verdigris = new M(0x508f83, 0.443),
  rolled = new M(0x3e4244, 0.38);
const ridge = 682.947;
const axis = 319.69;

function kerb(x, y, a, b, z, edge) {
  along(x, y, a, b, (w) => {
    B(0, -0.046, z - 0.13, w, 0.198, z + edge, grey);
    B(-0.043, -0.079, z + edge - 0.036, w + 0.045, 0.242, z + edge + 0.044, bed);
    B(-0.047, -0.087, z + edge + 0.042, w + 0.047, 0.241, z + edge + 0.067, white);
    quad(v(0, 0.431, z + 0.008), v(0, 0.196, z + 0.174), v(w, 0.196, z + 0.174), v(w, 0.431, z + 0.008), rolled);
    for (let i = 0.59; i < w; i += 1.541)
      B(i - 0.015, -0.086, z + edge + 0.064, i + 0.015, 0.245, z + edge + 0.081, rolled);
  });
}

function membrane(x, y, t, z) {
  const depth = t - y;
  B(x, y, z - 0.291, 676.036, t, z, depth > 14 ? cover : flint);
  for (let i = y + 0.323; i < t - 0.05; i += 1.114) {
    face(v(x + 0.017, i, z + 0.009), X.scale(676.001 - x), Y.scale(0.023), depth > 14 ? flint : cover);
  }
  for (const u of [x + 0.833, 674.102]) {
    const a = y + depth * (u < 670 ? 0.153 : 0.793);
    B(u - 0.292, a - 0.296, z, u + 0.292, a + 0.301, z + 0.021, rolled);
    pole(u, a, z + 0.019, z + 0.064, 0.142, iron, 10);
    for (let j = -2; j < 3; j++)
      B(u + j * 0.046 - 0.009, a - 0.116, z + 0.061, u + j * 0.046 + 0.009, a + 0.116, z + 0.083, ironwork);
  }
}

function copperVent() {
  // An eight-sided ventilator sits astride the dining hall ridge.
  const z = 17.651;
  place(v(ridge, axis, z), X, () => {
    pole(0, 0, -0.954, 0.17, 0.937, patina, 8);
    pole(0, 0, 0.098, 0.217, 0.979, verdigris, 8);
    pole(0, 0, 0.182, 1.215, 0.759, lead, 8);
    const p = (i, r, z) => v(r * Math.cos((Math.PI * i) / 4), r * Math.sin((Math.PI * i) / 4), z);
    for (let i = 0; i < 8; i++) {
      const a = p(i, 0.842, 0),
        b = p(i + 1, 0.842, 0);
      along(a.x, a.y, b.x, b.y, (w) => {
        B(-0.042, -0.072, 0.17, 0.045, 0.122, 1.247, verdigris);
        B(0, -0.071, 1.174, w, 0.117, 1.252, copper);
        for (let j = 0; j < 7; j++) {
          const h = 0.198 + j * 0.139;
          quad(
            v(0.052, -0.062, h),
            v(w - 0.052, -0.062, h),
            v(w - 0.052, 0.04, h + 0.108),
            v(0.052, 0.04, h + 0.108),
            patina,
          );
          B(0.054, -0.069, h - 0.024, w - 0.055, -0.021, h + 0.008, verdigris);
        }
      });
      const profile = [
        [1.068, 1.229],
        [0.925, 1.322],
        [0.861, 1.605],
        [0.622, 1.876],
        [0.373, 1.994],
        [0.109, 2.173],
      ];
      for (let j = 1; j < profile.length; j++) {
        const u = profile[j - 1],
          w = profile[j];
        quad(p(i, ...u), p(i + 1, ...u), p(i + 1, ...w), p(i, ...w), i % 3 ? verdigris : copper);
        rod(p(i, ...u), p(i, ...w), 0.026, patina, 5);
      }
    }
    pole(0, 0, 2.16, 2.392, 0.129, patina, 8);
    turn(0, 0, 2.331, 2.741, 0.123, 0.026, verdigris);
  });
}

function roofLight(y, eave, rise, r) {
  // Deep, four-lobed lead flashing frames the west-facing light. A dark
  // internal blind sits below the tilted glass, on top of the roof plane.
  const fall = rise / r;
  const p = (u, w, h) => v(eave + u, y + w, pad + u * fall + h);
  const sheet = (u, w, a, b, z, m) => quad(p(u, w, z), p(a, w, z), p(a, b, z), p(u, b, z), m);
  sheet(0.113, -1.204, 1.949, 1.204, 0.037, ironwork);
  sheet(0.24, -1.112, 1.866, 1.112, 0.066, lead);
  sheet(0.281, -1.068, 1.793, 1.068, 0.163, glazing(upperPane));
  for (const s of sides) {
    const u = s > 0 ? 1.823 : 0.254;
    rod(p(u, -1.144, 0.145), p(u, 1.144, 0.145), 0.076, ironwork, 6);
    rod(p(0.256, s * 1.099, 0.143), p(1.847, s * 1.099, 0.143), 0.076, ironwork, 6);
    rod(p(0.256, s * 0.369, 0.174), p(1.847, s * 0.369, 0.174), 0.022, ironwork, 5);
  }
  rod(p(1.057, -1.099, 0.17), p(1.057, 1.099, 0.17), 0.032, rolled, 5);
}

function duct(points, h) {
  // Mitre the changes of direction. The return ducts have different
  // cranks where they turn into the west wall of the hall.
  const half = 0.367;
  function section(i) {
    const [x, y] = points[i];
    const u = i ? v(x - points[i - 1][0], y - points[i - 1][1]).unit() : null;
    const w = i + 1 < points.length ? v(points[i + 1][0] - x, points[i + 1][1] - y).unit() : u;
    const n = Z.cross(w.add(u ?? w).unit());
    return (s, z) => v(x, y, h + z).add(n.scale((s * half) / (n.y * w.x - n.x * w.y)));
  }
  for (let i = 1; i < points.length; i++) {
    const a = section(i - 1),
      b = section(i);
    quad(a(-1, 0.64), b(-1, 0.64), b(1, 0.64), a(1, 0.64), white);
    quad(a(1, 0), b(1, 0), b(-1, 0), a(-1, 0), rolled);
    quad(a(-1, 0), b(-1, 0), b(-1, 0.64), a(-1, 0.64), white);
    quad(b(1, 0), a(1, 0), a(1, 0.64), b(1, 0.64), white);
    along(...points[i - 1], ...points[i], (w) => {
      for (let t = 0.304; t < w; t += 0.981) {
        B(t - 0.019, -half - 0.017, h - 0.016, t + 0.019, half + 0.017, h + 0.669, ironwork);
        if (t > 0.521) B(t - 0.044, -half - 0.071, pad, t + 0.044, half + 0.071, h + 0.013, rolled);
      }
    });
  }
}
function box(x, y, h, w, d, top) {
  B(x - w / 2 + 0.114, y - d / 2 + 0.125, h, x + w / 2 - 0.114, y + d / 2 - 0.125, h + 0.274, rolled);
  B(x - w / 2, y - d / 2, h + 0.242, x + w / 2, y + d / 2, top - 0.021, ironwork);
  B(x - w / 2 - 0.042, y - d / 2 - 0.042, top - 0.083, x + w / 2 + 0.042, y + d / 2 + 0.042, top, white);
  const count = Math.ceil(d / 1.36);
  for (let j = 1; j < count; j++) {
    const t = y - d / 2 + (d * j) / count;
    B(x - w / 2 - 0.048, t - 0.019, h + 0.24, x + w / 2 + 0.048, t + 0.019, top + 0.021, rolled);
  }
  for (const s of sides) {
    const a = x + (s * w) / 2;
    B(a - 0.011, y - d * 0.372, h + 0.327, a + 0.011, y + d * 0.372, top - 0.156, lead);
    for (let t = h + 0.371; t < top - 0.168; t += 0.102)
      B(a - 0.037, y - d * 0.366, t, a + 0.037, y + d * 0.366, t + 0.023, ironwork);
  }
}
function kitchenPlant() {
  const h = pad + 0.157;
  box(669.334, 321.336, h, 1.863, 5.083, h + 1.314);
  for (let i = 0; i < 2; i++) {
    const y = 320.34 + i * 1.217;
    duct(
      [
        [670.133, y],
        [671.303, y],
        [672.244, y - 0.486],
        [674.03, y - 0.486],
        [674.992, y - 0.221],
        [676.642, y - 0.221],
      ],
      h + 0.504,
    );
  }
  for (const [x, y] of [
    [669.912, 330.347],
    [669.876, 331.643],
    [669.844, 332.945],
  ])
    box(x, y, h, 0.992, 1.155, h + 0.933);
  for (let i = 0; i < 3; i++) {
    const x = 672.861 - i * 0.054,
      y = 330.39 + i * 1.047;
    pole(x, y, h, h + 0.226, 0.501, rolled, 12);
    turn(x, y, h + 0.224, h + 0.343, 0.489, 0.279, ironwork, 12);
    pole(x, y, h + 0.333, h + 0.716, 0.287, ironwork, 12);
    pole(x, y, h + 0.694, h + 0.892, 0.338, lead, 12);
    // Rain hats stay closed, with an annular opening below the brim.
    turn(x, y, h + 0.858, h + 1.084, 0.484, 0.313, white, 12);
    pole(x, y, h + 1.058, h + 1.107, 0.318, white, 12);
    for (let j = 0; j < 7; j++) {
      const a = (j * 2 * Math.PI) / 7;
      rod(
        v(x + 0.268 * Math.cos(a), y + 0.268 * Math.sin(a), h + 0.69),
        v(x + 0.36 * Math.cos(a), y + 0.36 * Math.sin(a), h + 0.886),
        0.024,
        ironwork,
        4,
      );
    }
  }
  for (const [x, y] of [
    [667.067, 334.392],
    [673.326, 325.667],
    [673.351, 326.427],
    [668.801, 315.394],
  ]) {
    const z = y < 318 ? pad : h;
    B(x - 0.318, y - 0.311, z, x + 0.318, y + 0.311, z + 0.064, rolled);
    turn(x, y, z + 0.059, z + 0.211, 0.234, 0.149, ironwork, 10);
    flue(x, y, z + 0.207, 0.576, 0.123, { metal: true });
  }
  const x = 671.923,
    y = 327.073;
  B(x - 1.137, y - 1.12, h, x + 1.137, y + 1.206, h + 0.269, rolled);
  for (let j = 0; j < 3; j++) {
    const a = x - 1.081 + j * 0.737;
    B(a, y - 1.088, h + 0.241, a + 0.693, y + 1.18, h + 0.325, ironwork);
    for (const k of [0, 1])
      B(a + 0.038, y - 1.038 + 1.108 * k, h + 0.311, a + 0.644, y + 0.016 + 1.108 * k, h + 0.367, lead);
  }
}

// One-storey projection in the service yard. Maintain the open lane
// along the theatre and the route around the north-west corner.
function loading() {
  const x = 656.466,
    y = 328.726,
    a = 665.842,
    b = 336.641,
    z = 4.289;
  const roll = new M(0x656861, 0.398),
    jamb = new M(0x55524f, 0.0214);
  const caps = [
    [x, y, 661.932, 331.288, z + 0.27],
    [x, 331.288, 661.932, b, z + 0.497],
    [661.932, y, a, b, z],
    [661.932, 335.174, a, b, z + 0.606],
  ];
  for (const [u, w, r, t, h] of caps) {
    B(u, w, 0.034, r, t, h - 0.066, grey);
    B(u - 0.034, w - 0.043, h - 0.133, r + 0.031, t + 0.037, h, cover);
    for (const q of [w, t]) B(u - 0.088, q - 0.092, h - 0.138, r + 0.071, q + 0.092, h + 0.175, light);
    for (const q of [u, r]) B(q - 0.1, w - 0.046, h - 0.146, q + 0.1, t + 0.041, h + 0.183, ash);
    for (let j = w + 0.617; j < t - 0.23; j += 0.941)
      B(u + 0.059, j - 0.011, h, r - 0.063, j + 0.014, h + 0.013, iron);
  }
  box(661.072, 332.811, z + 0.497, 0.903, 1.179, z + 1.102);
  for (const [u, w, h] of [
    [658.923, 329.632, z + 0.27],
    [658.232, 334.057, z + 0.497],
    [662.861, 332.559, z],
  ]) {
    pole(u, w, h, h + 0.267, 0.152, rolled, 10);
    turn(u, w, h + 0.243, h + 0.437, 0.276, 0.134, ironwork, 12);
    pole(u, w, h + 0.397, h + 0.437, 0.152, ironwork, 10);
  }
  // Vertical stone returns and a slatted exhaust follow the old lane.
  along(x, b, x, y, (w) => {
    stonework(0, w, 0.117, z + 0.214, 1309, [], true, 0.188);
    for (const t of [0.027, 2.471, 4.847, 7.833]) {
      B(t - 0.123, -0.138, 0.141, t + 0.145, 0.157, z + 0.213, bed);
      B(t - 0.149, -0.162, 3.991, t + 0.171, 0.205, 4.072, ash);
    }
    B(0, -0.142, 0.088, w, 0.221, 0.471, jamb);
    for (const t of [1.304, 3.629, 6.449]) {
      B(t - 0.784, -0.09, 2.861, t + 0.784, -0.038, 3.624, iron);
      B(t - 0.842, -0.146, 3.618, t + 0.842, 0.13, 3.751, ash);
      for (let j = 0; j < 7; j++)
        B(t - 0.773, -0.137, 2.913 + j * 0.097, t + 0.773, -0.083, 2.943 + j * 0.097, ironwork);
    }
    drain(5.286, 0, 4.332);
  });
  for (const [u, w, h] of [
    [x, y, a - x],
    [a, b, x - a],
  ]) {
    place(v(u, w), X.scale(Math.sign(h)), () => {
      const width = Math.abs(h);
      stonework(
        0,
        width,
        0.131,
        z + 0.014,
        813 + Math.sign(h),
        [opening(3.122, 2.091, 0.084, 3.477, 0), opening(7.467, 0.549, 0.09, 2.372, 0)],
        true,
        0.083,
      );
      B(1.006, -0.182, 3.431, 5.268, 0.089, 3.766, ash);
      B(1.032, -0.023, 0.138, 5.221, 0.177, 3.46, rolled);
      for (let j = 0; j < 26; j++) {
        const low = 0.198 + j * 0.124;
        B(1.089, -0.052, low, 5.134, 0.011, low + 0.109, roll);
        if (j === 14)
          for (let i = 0; i < 4; i++) {
            const a = 1.391 + 0.894 * i;
            B(a, -0.062, low - 0.073, a + 0.721, -0.029, low + 0.138, lead);
          }
      }
      for (const t of [1.024, 5.2]) {
        B(t - 0.084, -0.119, 0.103, t + 0.084, 0.2, 3.464, jamb);
        pole(t, -0.46, 0.084, 0.981, 0.079, iron, 10);
        pole(t, -0.46, 0.691, 0.87, 0.081, new M(0xd7a84b, 0.291), 10);
      }
      B(6.898, -0.087, 0.116, 8.035, 0.134, 2.404, iron);
      B(6.969, -0.102, 0.131, 7.974, -0.081, 2.317, roll);
      B(7.11, -0.12, 1.337, 7.832, -0.088, 2.146, lead);
      B(7.119, -0.192, 1.06, 7.174, -0.102, 1.31, iron);
      B(6.741, -0.222, 2.391, 8.167, 0.112, 2.562, ash);
      B(6.699, -0.539, 2.561, 8.187, 0.12, 2.657, patina);
    });
  }
}

// The gate over the east walk has its own rooftop enclosure. The three
// surface surveys give a peak near 19 m, north of the centre of the gate.
// The copper seams, intake slots and access panel are inferred.
function eastGateDeck() {
  const deck = 16.086;
  const membrane = new M(0x8c8176, 0.0213);
  const skin = new M(0x699284, 0.419);
  const rib = new M(0x49766b, 0.393);
  const x = 736.181,
    y = 327.343;
  B(730.934, 322.422, deck - 0.019, 744.235, 329.652, deck + 0.031, membrane);
  for (let u = 731.18; u < 744.143; u += 1.076)
    B(u, 322.416, deck + 0.028, u + 0.025, 329.674, deck + 0.043, cover);
  for (const a of [322.537, 329.481]) B(730.63, a, deck - 0.008, 744.623, a + 0.091, deck + 0.146, rolled);
  B(x - 1.462, y - 1.251, deck, x + 1.463, y + 1.252, 16.417, lead);
  B(x - 1.336, y - 1.164, 16.331, x + 1.336, y + 1.164, 18.411, skin);
  for (const side of sides) {
    const u = x + side * 1.337;
    for (let k = -2; k <= 2; k++)
      B(u - 0.024, y + k * 0.521 - 0.018, 16.407, u + 0.024, y + k * 0.521 + 0.018, 18.406, rib);
    const a = y + side * 1.173;
    B(x - 1.168, a - 0.027, 17.203, x + 1.163, a + 0.027, 18.214, iron);
    for (let k = 0; k < 10; k++) {
      const z = 17.247 + 0.097 * k;
      B(x - 1.14, a - 0.079, z, x + 1.139, a + 0.079, z + 0.038, patina);
    }
    for (const k of [-1.18, 0, 1.18]) B(x + k - 0.031, a - 0.094, 17.18, x + k + 0.031, a + 0.094, 18.25, rib);
  }
  B(x - 1.409, y - 1.253, 18.366, x + 1.411, y + 1.25, 18.513, patina);
  for (let j = 0; j < 6; j++) {
    const u = x - 1.364 + 0.54 * j;
    B(u, y - 1.222, 18.509, u + 0.034, y + 1.235, 18.568, skin);
  }
  B(735.354, 327.73, 18.502, 736.314, 328.441, 18.757, lead);
  B(735.282, 327.686, 18.733, 736.379, 328.482, 18.836, patina);
  box(736.452, 325.637, deck + 0.027, 1.29, 1.185, 17.308);
  // The smaller horizontal hood sits behind the north battlements.
  B(733.577, 328.156, deck + 0.027, 734.443, 329.365, 17.421, ironwork);
  B(732.291, 328.54, 17.371, 734.99, 329.486, 18.039, skin);
  for (let j = 0; j < 5; j++) {
    const a = 732.434 + j * 0.496;
    B(a, 328.507, 17.493, a + 0.348, 328.549, 17.851, iron);
  }
  B(732.235, 328.45, 18.007, 735.06, 329.538, 18.098, patina);
  for (const a of [738.64, 739.38]) {
    pole(a, 326.18, deck, 16.394, 0.262, rolled, 10);
    pole(a, 326.18, 16.378, 16.834, 0.137, ironwork, 10);
    turn(a, 326.18, 16.812, 16.993, 0.23, 0.082, white);
  }
  for (const j of [0, 1]) B(733.54 + j * 0.487, 325.233, deck, 733.712 + j * 0.487, 326.998, 16.48, rolled);
  B(733.519, 325.221, 16.455, 734.316, 327.027, 16.68, skin);
}

export function serviceWing() {
  // Ridges on either side of the central room turn into two shorter
  // ranges, each with its own height and eaves. The smaller range over
  // the chapel joins the south court under the copper lanterns.
  westYard();
  hip(ridge, axis, Y, 31.991, 14.497, pad, 17.651, 0);
  hip(681.606, 341.775, Y, 14.226, 12.224, 12.665, 16.866, 4.196, [339.51], [339.753]);
  // Attached return above the north-east end of the hall.
  hip(686.07, 337.346, X, 8.457, 5.429, 12.713, 15.531, 2.372);
  B(683.937, 332.482, 12.619, 690.393, 335.563, 12.751, lead);
  for (const y of [310.015, 314.352, 318.697, 323.083, 327.405, 331.736])
    roofLight(y, ridge - 14.497 / 2, 17.651 - pad, 14.497 / 2);
  copperVent();
  const g = (x, y) =>
    Math.max(
      pad + (17.651 - pad) * (1 - Math.abs(x - ridge) / 7.2485),
      12.665 + Math.min(1 - Math.abs(x - 681.606) / 6.112, (y - 334.662) / 4.196) * (16.866 - 12.665),
    );
  chimney(682.929, 335.054, 19.052, g);
  const x = 665.68;
  membrane(x, 306.549, 318.448, pad);
  membrane(x, 318.448, 337.04, pad + 0.157);
  membrane(x, 337.04, 344.115, pad);
  for (const y of [318.431, 337.076]) kerb(x, y, 675.973, y, pad, 0.392);
  kerb(x, 344.131, x, 306.513, pad, 0.436);
  kerb(x, 306.513, 676.38, 306.513, pad, 0.313);
  B(665.613, 306.569, 12.147, 676.134, 306.737, pad, bed);
  B(669.589, 303.619, 12.142, 681.056, 306.621, 12.699, flint);
  for (const a of [669.701, 671.824]) kerb(a, 306.584, a, 303.714, 12.693, 0.202);
  for (const y of [313.392, 337.661, 343.11]) place(v(x - 0.014, y), Y.scale(-1), () => drain(0, 0, 12.91));
  kitchenPlant();
  loading();
  eastGateDeck();
}
