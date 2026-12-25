import { group, M, block } from '../../../engine/geometry/context.js';
import { B, face, pole, rod } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { place, label } from './design.js';
import { curtain } from './portals.js';
import { Y, Z, X } from '../../../simulation/campus/coordinates.js';
import { glazing, shopPane } from './interiors.js';
import { myhalEnvelope } from './myhal-envelope.js';
import { postAndRing } from './cycling.js';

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
        if (k===0 && j<3) continue; // vestibule shared with the north door
        curtain(a, 1.38675, 2.633, 0.173, 5.548, duplicate(steel), door, j == 1);
        if (!door) {
          B(a, 2.57, 1.062, a + 1.386, 2.605, 1.117, duplicate(white));
        }
        B(a + 0.065, 1.071, 5.427, a + 1.282, 1.158, 5.541, duplicate(light));
        B(a + 0.065, 3.823, 5.41, a + 1.282, 3.913, 5.501, duplicate(light));
      }
    }
    // The north glass meets the return of the west portico.
    face(new V(-22.242,.073,.172),X.scale(4.24),Z.scale(4.841),glazing(shopPane));
    B(-22.246,.011,3.998,-18.031,2.753,5.552,ash);
    B(-22.253,-.043,.108,-18.003,.133,.529,ash);
    for(let i=0;i<=3;i++){
      const t=-22.239+1.401*i;
      B(t-.043,-.025,.193,t+.037,.154,4.039,steel);
    }
    B(-18.064,2.556,.178,-17.969,2.689,5.515,steel);
    face(new V(-18.031,.059,.176),Y.scale(2.584),Z.scale(5.312),glazing(shopPane));
    {
      for (let j = 0; j < 2; j++) {
        let x = 22.21;
        face(new V(x, 1.318 * j, 0.178), Y.scale(1.326), Z.scale(5.357), glazing(shopPane));
        B(x - 0.042, j * 1.31, 0.153, x + 0.042, j * 1.31 + 0.067, 5.537, duplicate(steel));
      }
    }
    for (let k = 0; k < 88; k++) {
      let x = -21.925 + k * 0.502;
      B(x, 8.068, 0.16, x + 0.475, 8.36, 5.567, duplicate(fir));
      B(x + 0.02, 8.056, 0.221, x + 0.04, 8.261, 5.414, new M(0x785538));
    }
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
    for (let j = 0; j < 4; j++) {
      let x = -18.273 + j * 3.46;
      B(x, 5.211, 0.176, x + 1.219, 5.873, 0.963, new M(0x725842));
      B(x - 0.021, 5.169, 0.961, x + 1.294, 5.931, 1.033, duplicate(fir));
      B(x + 0.414, 5.815, 1.034, x + 1.013, 5.915, 1.45, duplicate(steel));
    }
    B(-5.516, -0.328, 3.482, 5.528, 2.61, 3.627, duplicate(steel));
    B(-5.532, -0.351, 3.542, 5.53, -0.312, 4.138, new M(0x41474b));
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
