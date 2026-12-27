import { group, M, block } from '../../../engine/geometry/context.js';
import { B, face, pole, rod } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { place, label, emitter } from './design.js';
import { curtain } from './portals.js';
import { Y, Z, X } from '../../../simulation/campus/coordinates.js';
import { glazing, shopPane, railPane } from './interiors.js';
import { myhalEnvelope } from './myhal-envelope.js';
import { postAndRing } from './cycling.js';

// Short tangents to the pale timber enclosure, with a dark joint between
// leaves and a single narrow light set in the lower return of the soffit.
function auditorium() {
  const planks = [0xcca076, 0xc6996a, 0xc99972, 0xc79468].map((c) => new M(c, 0.0218));
  const edge = new M(0x785235, 0.0218),
    trim = new M(0x575957, 0.386);
  const x0 = -21.979,
    w = 43.964,
    n = 92;
  const at = (x) =>
    new V(x, 8.063 + 0.482 * (1 - Math.cos(Math.PI * Math.min(1, Math.max(-6 - x, x - 12, 0) / 5))) * 0.5);
  for (let k = 0; k < n; k++) {
    const a = at(x0 + (k * w) / n),
      b = at(x0 + ((k + 1) * w) / n);
    const extent = b.sub(a),
      l = extent.len();
    place(a, extent.unit(), () => {
      B(0.009, 0, 0.293, l - 0.007, 0.116, 5.456, planks[(k + Math.floor(k / 4)) % 4]);
      B(0.016, -0.017, 0.292, 0.04, 0.026, 5.448, edge);
      B(0, 0.015, 0.174, l, 0.201, 0.305, trim);
      B(0, -0.097, 5.37, l, 0.21, 5.529, edge);
      B(0, -0.124, 5.38, l, -0.09, 5.419, new M(0xffd7ac, 1.44));
    });
  }
}

function landing(steel, hand, wood) {
  const pane = glazing(railPane);
  const a = 9.538,
    b = 12.383;
  B(9.904, 5.243, 0.172, b, 8.174, 3.107, steel);
  B(9.911, 5.218, 3.092, b, 8.114, 3.145, wood);
  face(new V(3.44, 5.312, 0.358), new V(a - 3.44, 0, 2.8), Z.scale(0.886), pane);
  face(new V(a, 5.312, 3.146), X.scale(b - a), Z.scale(0.899), pane);
  face(new V(b, 5.312, 3.146), Y.scale(2.761), Z.scale(0.899), pane);
  for (const x of [10.841, b]) pole(x, 5.338, 3.097, 4.068, 0.026, hand, 7);
  for (const y of [6.704, 8.071]) pole(b, y, 3.095, 4.068, 0.026, hand, 7);
  rod(new V(a, 5.338, 4.062), new V(b, 5.338, 4.062), 0.038, hand, 8);
  rod(new V(b, 5.338, 4.062), new V(b, 8.082, 4.062), 0.038, hand, 8);
  for (let k = 0; k < 11; k++) {
    const x = 9.925 + k * 0.222;
    B(x, 5.189, 0.243, x + 0.205, 5.277, 3.058, wood);
  }
}

// Myhal. Local x follows St George south, local y is east. The auditorium
// enclosure faces a glazed double-height hall behind an open colonnade.
export function myhal() {
  group('Myhal / west portico, transparent hall, timber stair and forecourt');
  let ash = new M(0xc8c2b5, 0.0214),
    edge = new M(0xe0ddd4, 0.0214),
    steel = new M(0x333a3e, 0.39);
  let fir = new M(0xb47f50, 0.0218),
    hand = new M(0x7d8587, 0.51),
    light = new M(0xffedc5, 1.731),
    white = new M(0xe9e6df, -1.42);
  B(472.088, -189.87, -0.088, 483.69, -142.36, 0.159, new M(0xb0aba4, 0.0214));
  for (let j = 0; j < 19; j++) {
    let y = -189.533 + j * 2.481;
    B(472.18, y, 0.158, 483.64, y + 0.019, 0.161, new M(0x766f67));
  }
  for (let j = 0; j < 6; j++) {
    let x = 472.698 + j * 1.922;
    B(x, -189.86, 0.158, x + 0.013, -142.363, 0.162, new M(0x746e67));
  }
  let o = new V(483.523, -164.581, 0),
    u = new V(0.15, -44.38, 0).unit();
  place(o.clone(), u.clone(), () => {
    B(-22.271, 0.045, 0.093, 22.28, 8.87, 0.174, new M(0xb4b0aa, 0.0214));
    B(-22.271, 8.67, 0.031, 22.28, 8.89, 6.128, new M(0x5b5149, -1.42));
    B(-22.21, -0.478, 5.496, 22.23, 8.922, 5.983, duplicate(ash));
    B(-22.225, -0.493, 5.972, 22.25, 0.27, 6.204, duplicate(edge));
    for (let k = 0; k <= 8; k++) {
      let x = (k - 4) * 5.547;
      B(x - 0.268, -0.252, 0.094, x + 0.269, 0.721, 5.746, duplicate(ash));
      B(x - 0.277, -0.276, 0.081, x + 0.28, 0.741, 0.411, new M(0x87827b));
      for (const z of [0.41, 2.872, 5.417])
        B(x - 0.271, -0.256, z, x + 0.271, 0.718, z + 0.018, new M(0x756f68, 0.0214));
      B(x - 0.279, -0.293, 5.322, x + 0.283, 0.717, 5.532, edge);
      for (let y of [0.241, 4.62]) {
        B(x - 0.235, y, 0.042, x + 0.235, y + 0.532, 5.442, duplicate(ash));
        B(x - 0.338, y - 0.364, 5.343, x + 0.337, y + 3.77, 5.697, duplicate(edge));
      }
      if (k == 8) {
        continue;
      }
      for (let j = 0; j < 4; j++) {
        let a = x + j * 1.38675;
        let door = (k == 3 || k == 4) && (j == 1 || j == 2);
        if (k === 0 && j < 3) continue; // vestibule shared with the north door
        curtain(a, 1.38675, 2.633, 0.173, 5.548, duplicate(steel), door, j == 1);
        if (!door) {
          B(a, 2.57, 1.062, a + 1.386, 2.605, 1.117, duplicate(white));
        } else {
          const hinge = a + (j === 1 ? 0.096 : 1.291);
          for (const z of [0.423, 1.381, 2.225]) pole(hinge, 2.565, z, z + 0.129, 0.023, hand, 7);
          const h = a + (j === 1 ? 0.258 : 1.128);
          B(h - 0.174, 2.457, 2.348, h + 0.179, 2.572, 2.452, steel);
          rod(new V(h, 2.471, 2.438), new V(a + 0.692, 2.553, 2.512), 0.017, hand, 5);
          B(a + 0.072, 2.701, 1.008, a + 1.306, 2.77, 1.085, hand);
          if (j === 1) {
            B(a - 0.084, 2.499, 1.143, a + 0.053, 2.58, 1.387, steel);
            B(a - 0.065, 2.485, 1.337, a + 0.033, 2.512, 1.352, new M(0x74c097, 1.09));
          }
        }
        B(a + 0.065, 1.071, 5.427, a + 1.282, 1.158, 5.541, duplicate(light));
        B(a + 0.065, 3.823, 5.41, a + 1.282, 3.913, 5.501, duplicate(light));
      }
    }
    // The north glass meets the return of the west portico.
    face(new V(-22.242, 0.073, 0.172), X.scale(4.24), Z.scale(4.841), glazing(shopPane));
    B(-22.246, 0.011, 3.998, -18.031, 2.753, 5.552, ash);
    B(-22.253, -0.043, 0.108, -18.003, 0.133, 0.529, ash);
    for (let i = 0; i <= 3; i++) {
      const t = -22.239 + 1.401 * i;
      B(t - 0.043, -0.025, 0.193, t + 0.037, 0.154, 4.039, steel);
    }
    B(-18.064, 2.556, 0.178, -17.969, 2.689, 5.515, steel);
    face(new V(-18.031, 0.059, 0.176), Y.scale(2.584), Z.scale(5.312), glazing(shopPane));
    B(-18.078, 1.293, 0.174, -17.982, 1.354, 4.039, steel);
    for (const z of [0.175, 2.456, 3.932]) B(-18.076, 0.042, z, -17.985, 2.703, z + 0.067, steel);
    B(-18.044, 2.617, 0.17, -17.999, 2.869, 4.011, steel);
    {
      for (let j = 0; j < 2; j++) {
        let x = 22.21;
        face(new V(x, 1.318 * j, 0.178), Y.scale(1.326), Z.scale(5.357), glazing(shopPane));
        B(x - 0.042, j * 1.31, 0.153, x + 0.042, j * 1.31 + 0.067, 5.537, duplicate(steel));
      }
    }
    auditorium();
    for (const x of [-9.587, 6.655]) emitter(new V(x, 4.314, 4.996), 6.455, 8.27, 0xffdeb8);
    for (let j = 0; j < 17; j++) {
      let x = 3.44 + j * 0.381,
        z = 0.321 + j * 0.175;
      B(x, 5.24, 0.17, x + 0.382, 8.05, z, duplicate(ash));
      B(x, 5.217, z - 0.069, x + 0.38, 8.03, z + 0.024, duplicate(fir));
      if (j % 4 == 0) {
        pole(x, 5.338, z, z + 0.94, 0.026, duplicate(hand), 7);
      }
    }
    rod(new V(3.44, 5.338, 1.261), new V(9.538, 5.338, 4.062), 0.038, duplicate(hand), 8);
    landing(steel, hand, fir);
    for (let j = 0; j < 4; j++) {
      let x = -18.273 + j * 3.46;
      B(x, 5.211, 0.176, x + 1.219, 5.873, 0.963, new M(0x725842));
      B(x - 0.021, 5.169, 0.961, x + 1.294, 5.931, 1.033, duplicate(fir));
      B(x + 0.414, 5.815, 1.034, x + 1.013, 5.915, 1.45, duplicate(steel));
    }
    B(-5.516, -0.328, 3.482, 5.528, 2.61, 3.627, duplicate(steel));
    B(-5.532, -0.351, 3.542, 5.53, -0.312, 4.138, new M(0x41474b));
    B(-5.54, -0.384, 4.116, 5.54, 2.532, 4.172, steel);
    B(-5.537, -0.377, 3.474, 5.538, -0.301, 3.529, hand);
    B(-5.467, -0.305, 3.468, 5.464, 2.594, 3.489, new M(0x777b7a, 0.42));
    for (let i = -3; i <= 3; i++) {
      const x = i * 1.387;
      B(x - 0.011, -0.323, 3.459, x + 0.012, 2.587, 3.481, steel);
    }
    for (const x of [-4.224, -1.354, 1.354, 4.224]) {
      B(x - 0.026, -0.341, 3.622, x + 0.026, 2.65, 4.127, steel);
      B(x - 1.209, 0.119, 3.439, x + 1.209, 0.172, 3.504, light);
      B(x - 1.209, 1.775, 3.442, x + 1.209, 1.843, 3.496, light);
    }
    label('MYHAL CENTRE', new V(0, -0.368, 3.827), X.clone(), 4.677, 0.341, 0.056, duplicate(white));
    B(-20.017, 6.113, 2.12, -7.081, 6.287, 4.02, new M(0x293849));
    label('ENGINEERING', new V(-13.549, 6.068, 3.162), X.clone(), 9.077, 0.747, 0.054, new M(0xe6e3d7));
  });
  myhalEnvelope();
  for (let i = 0; i <= 8; i++) {
    let t = o.add(u.scale((i - 4) * 5.547));
    block(t.x - 0.266, t.y - 0.271, t.x + 0.694, t.y + 0.271);
  }
  for (let sign of [-1, 1]) {
    let y = -164.581 + sign * 11.39;
    B(475.04, y - 4.299, 0.104, 478.537, y + 4.299, 0.476, duplicate(ash));
    B(475.127, y - 4.188, 0.461, 478.41, y + 4.182, 0.497, new M(0x5f4932, 0.0217));
    for (let k = -6; k <= 6; k++) {
      let yy = y + 0.644 * k;
      B(474.87, yy - 0.308, 0.45, 475.521, yy + 0.308, 0.531, new M(k % 3 ? 0x956340 : 0x815538, 0.0218));
    }
    block(474.901, y - 4.27, 478.561, y + 4.27);
    for (let k = 0; k < 4; k++) {
      let p = new V(473.686, -164.56 + sign * (4.988 + 1.283 * k), 0.159);
      postAndRing(p.clone(), Y.clone());
      block(p.x - 0.059, p.y - 0.317, p.x + 0.059, p.y + 0.317);
    }
  }
}
