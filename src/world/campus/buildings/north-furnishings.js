import { M, block, group } from '../../../engine/geometry/context.js';
import { rod, PI, B, quad } from '../core/geometry.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { place, Dice, label } from './design.js';
import { smithStone, smithBronze, smithSlab, smithChrome } from './north-smith.js';
import { ornamental, patioGlass } from './north-patio.js';
import { Front } from './context-skin.js';

// Exterior tables, seating and planting at Sidney Smith. The pole
// detail comes from the St George side of the 17 May walking survey.
export function ballLamp(p) {
  let dark = new M(0x363436, 0.427),
    opal = new M(0xe9ede0, 1.453);
  rod(p.clone(), p.add(Z.scale(0.185)), 0.154, duplicate(dark), 10);
  rod(p.add(Z.scale(0.081)), p.add(Z.scale(3.41)), 0.082, duplicate(dark), 9, 0.053);
  for (let [z, r] of [
    [0.165, 0.133],
    [0.221, 0.106],
    [3.242, 0.105],
    [3.361, 0.146],
    [3.431, 0.219],
  ]) {
    rod(p.add(Z.scale(z)), p.add(Z.scale(z + 0.057)), r, duplicate(dark), 9);
  }
  let c = p.add(Z.scale(3.701));
  for (let i = 0; i < 9; ++i) {
    let a = -0.5 * PI + (PI * i) / 9,
      b = a + PI / 9;
    rod(
      c.add(Z.scale(0.292 * Math.sin(a))),
      c.add(Z.scale(0.292 * Math.sin(b))),
      0.293 * Math.cos(a),
      duplicate(opal),
      12,
      0.293 * Math.cos(b),
    );
  }
  rod(c.sub(Z.scale(0.044)), c.add(Z.scale(0.009)), 0.316, duplicate(dark), 14);
  for (let j = 0; j < 4; ++j) {
    let n = (j % 2 ? X : Y).clone();
    n = n.scale(j < 2 ? 1 : -1);
    rod(c.add(n.scale(0.303)), c.add(n.scale(0.168)).sub(Z.scale(0.271)), 0.019, duplicate(dark), 5);
  }
  block(p.x - 0.144, p.y - 0.144, p.x + 0.144, p.y + 0.144);
}

export function cafeChair(p, angle, folded) {
  let u = new V(Math.cos(angle), Math.sin(angle), 0);
  place(p.clone(), u.clone(), () => {
    let wire = new M(0x595d5a, 0.408),
      finish = new M(0x373c39, 0.269);
    for (let x of [-0.216, 0.216]) {
      let a = new V(x, -0.243, 0.024),
        b = new V(x, 0.245, 0.024);
      rod(a.clone(), new V(x, 0.148, 0.403), 0.016, duplicate(wire), 6);
      rod(b.clone(), new V(x, -0.192, 0.429), 0.016, duplicate(wire), 6);
      rod(new V(x, 0.135, 0.392), new V(x, 0.266, 0.857), 0.018, duplicate(wire), 6);
      rod(new V(x, -0.221, 0.419), new V(x, 0.165, 0.419), 0.019, duplicate(wire), 6);
      for (let f of [a.clone(), b.clone()]) {
        rod(f.sub(Z.scale(0.021)), f.add(Z.scale(0.016)), 0.021, duplicate(finish), 5);
      }
    }
    rod(new V(-0.217, 0.266, 0.856), new V(0.217, 0.266, 0.856), 0.018, duplicate(wire), 5);
    rod(new V(-0.217, 0.149, 0.405), new V(0.217, 0.149, 0.405), 0.018, duplicate(wire), 5);
    for (let j = 0; j < 6; ++j) {
      let a = -0.216 + 0.064 * j;
      B(-0.231, a, 0.431, 0.231, a + 0.058, 0.446, duplicate(finish));
    }
    for (let j = 0; j < (folded ? 2 : 4); ++j) {
      let a = new V(-0.219, 0.224 + 0.014 * j, 0.623 + 0.058 * j),
        b = a.add(X.scale(0.438)),
        d = Y.scale(0.015).add(Z.scale(0.051));
      quad(a.clone(), b.clone(), b.add(d), a.add(d), duplicate(finish));
      quad(a.add(d), b.add(d), b.add(d).add(Y.scale(0.009)), a.add(d).add(Y.scale(0.009)), duplicate(wire));
    }
  });
  block(p.x - 0.277, p.y - 0.277, p.x + 0.277, p.y + 0.277);
}

export function cafeTable(p, d, number) {
  let rim = new M(0x487765, 0.343),
    surface = new M(0x639887, 0.273),
    steel = new M(0x525853, 0.361);
  rod(p.clone(), p.add(Z.scale(0.036)), 0.284, duplicate(steel), 12);
  rod(p.add(Z.scale(0.032)), p.add(Z.scale(0.726)), 0.064, duplicate(steel), 8);
  rod(p.add(Z.scale(0.691)), p.add(Z.scale(0.734)), 0.497, duplicate(rim), 20);
  rod(p.add(Z.scale(0.733)), p.add(Z.scale(0.743)), 0.482, duplicate(surface), 20);
  block(p.x - 0.488, p.y - 0.488, p.x + 0.488, p.y + 0.488);
  for (let j = 0; j < number; j++) {
    let a = (j * 2 * PI) / number + d.sample(-0.187, 0.187);
    let u = new V(Math.cos(a), Math.sin(a));
    cafeChair(p.add(u.scale(d.sample(0.793, 1.017))), a - PI * 0.5 + d.sample(-0.185, 0.235), j == 3);
  }
  if (number == 4) {
    let q = p.add(X.scale(0.256)).add(Z.scale(0.742));
    rod(q.clone(), q.add(Z.scale(0.123)), 0.029, new M(0xcebd9d, 0.0218), 9, 0.042);
    rod(q.add(Z.scale(0.028)), q.add(Z.scale(0.085)), 0.039, new M(0x916147, 0.0218), 9);
    rod(q.add(Z.scale(0.12)), q.add(Z.scale(0.131)), 0.046, new M(0x38302a, 0.215), 9);
    rod(q.add(Z.scale(0.131)), q.add(Z.scale(0.138)), 0.041, new M(0x322e28, 0.228), 9);
  }
}

export function planter(p, d, round = false) {
  if (round) {
    rod(p.add(Z.scale(0.034)), p.add(Z.scale(0.644)), 0.335, duplicate(smithStone), 12, 0.419);
    rod(p.add(Z.scale(0.634)), p.add(Z.scale(0.659)), 0.361, new M(0x4d3e29, 0.0217), 12);
  } else {
    B(p.x - 0.342, p.y - 0.342, p.z, p.x + 0.342, p.y + 0.342, p.z + 0.082, duplicate(smithBronze));
    B(p.x - 0.384, p.y - 0.384, p.z + 0.069, p.x + 0.384, p.y + 0.384, p.z + 0.635, duplicate(smithSlab));
    B(p.x - 0.338, p.y - 0.338, p.z + 0.631, p.x + 0.338, p.y + 0.338, p.z + 0.643, new M(0x564731, 0.0217));
  }
  block(p.x - 0.376, p.y - 0.376, p.x + 0.376, p.y + 0.376);
  for (let i = 0; i < 5; i++) {
    let q = p.add(new V(d.sample(-0.19, 0.19), d.sample(-0.19, 0.19), 0.64));
    ornamental(q.clone(), d, d.sample(0.474, 0.893), !round || i == 1);
  }
}

export function benchPlanter(x, y, end, d, north) {
  let s = north ? 1 : -1;
  B(x, y - 0.426, 2.061, end, y + 0.426, 2.721, duplicate(smithStone));
  B(x + 0.088, y - 0.343, 2.716, end - 0.088, y + 0.343, 2.736, new M(0x4f3d2a, 0.0217));
  for (let a = x + 0.361; a < end - 0.126; a += 0.409) {
    ornamental(new V(a, y + d.sample(-0.109, 0.125), 2.728), d, d.sample(0.381, 0.775), d.sample() < 0.57);
  }
  for (let j = 0; j < 7; ++j) {
    let k = y + s * (0.436 + j * 0.066);
    B(x + 0.034, k - 0.03, 2.453, end - 0.034, k + 0.03, 2.495, new M(j % 2 ? 0x887358 : 0x76634c, 0.0218));
  }
  for (let a = x + 0.266; a < end - 0.119; a += 1.46) {
    B(a, y + s * 0.373, 2.405, a + 0.057, y + s * 0.887, 2.452, duplicate(smithBronze));
    B(a, y + s * 0.758 - 0.022, 2.066, a + 0.057, y + s * 0.758 + 0.022, 2.411, duplicate(smithBronze));
  }
  block(x, y - (north ? 0.437 : 0.899), end, y + (north ? 0.899 : 0.437));
}

export function trellis() {
  let steel = new M(0x737a78, 0.381),
    dark = new M(0x525c5d, 0.315);
  for (let x of [424.18, 428.92]) {
    for (let y of [52.07, 57.72, 63.37, 69.02]) {
      let p = new V(x, y, 2.068);
      rod(p.clone(), p.add(Z.scale(0.149)), 0.143, duplicate(dark), 8);
      rod(p.add(Z.scale(0.119)), p.add(Z.scale(3.062)), 0.071, duplicate(steel), 8);
      rod(p.add(Z.scale(2.83)), p.add(Z.scale(2.939)), 0.097, duplicate(dark), 8);
      block(x - 0.103, y - 0.103, x + 0.103, y + 0.103);
      if (x < 426) {
        B(x - 0.047, y - 0.079, 5.058, x + 4.806, y + 0.076, 5.178, duplicate(steel));
        B(x - 0.047, y - 0.068, 5.049, x + 4.801, y + 0.068, 5.072, duplicate(dark));
      }
    }
    B(x - 0.083, 51.979, 4.901, x + 0.083, 69.11, 5.059, duplicate(steel));
  }
  for (let j = 0; j < 34; ++j) {
    let y = 52.188 + j * 0.501;
    let a = new V(424.104, y, 5.115),
      b = a.add(X.scale(4.926)),
      m = new V(0, 0.184, 0.056);
    quad(a.clone(), b.clone(), b.add(m), a.add(m), duplicate(steel));
    quad(a.clone(), b.clone(), b.sub(Z.scale(0.023)), a.sub(Z.scale(0.023)), duplicate(dark));
  }
}

export function lectureEnd(w, count) {
  let dx = w.width / count;
  for (let i = 0; i < count; i++) {
    let l = i * dx;
    w.ledge(l, l + dx, 5.816, 10.411, -0.21, 0.033, new M(i % 2 ? 0xbfb29f : 0xb3aa9e, 0.0214));
    w.ledge(l, l + 0.251, 2.056, 10.718, -0.27, 0.471, duplicate(smithStone));
    w.ledge(l + 0.285, l + 0.831, 6.384, 10.192, 0.029, 0.054, new M(0x484d48, 0.321));
    w.ledge(l + 0.317, l + 0.367, 6.384, 10.192, 0.051, 0.142, duplicate(smithChrome));
    w.ledge(l + 0.813, l + 0.857, 6.384, 10.192, 0.051, 0.142, duplicate(smithChrome));
  }
  w.ledge(0.004, w.width, 5.876, 6.179, -0.47, 0.284, duplicate(smithStone));
  w.ledge(0.004, w.width, 10.296, 10.538, -0.31, 0.224, duplicate(smithChrome));
  patioGlass(w, 2.062, 5.757, false);
}

export function outdoor() {
  group('Sidney Smith / terrace tables, silver trellis and glazed returns');
  let d = new Dice(1377493);
  ballLamp(new V(449.031, 54.09, 0.145));
  ballLamp(new V(449.104, 75.283, 0.145));
  for (let y of [51.08, 71.26]) {
    for (let x of [424.28, 428.73]) {
      planter(new V(x, y, 2.067), d);
    }
  }
  for (let y of [53.59, 56.73, 60.54, 64.48, 67.92]) {
    planter(new V(423.55, y, 2.067), d, true);
  }
  for (let y of [57.13, 62.56, 67.94]) {
    planter(new V(429.26, y, 2.065), d);
  }
  B(423.868, 51.732, 2.059, 429.294, 69.694, 2.082, new M(0x47613d, 0.0217));
  for (let y of [54.381, 58.517, 62.683, 66.979]) {
    cafeTable(new V(426.49, y, 2.083), d, y < 62 ? 4 : 3);
  }
  trellis();
  for (let p of [
    new V(435.47, 75.43, 2.065),
    new V(435.47, 82.803, 2.065),
    new V(417.08, 77.68, 2.065),
    new V(343.676, 75.31, 2.065),
    new V(346.41, 84.896, 2.065),
    new V(364.04, 76.49, 2.065),
  ]) {
    planter(p.clone(), d);
  }
  benchPlanter(348.311, 84.586, 353.511, d, false);
  benchPlanter(357.56, 84.586, 362.27, d, false);
  benchPlanter(351.71, 75.426, 356.98, d, true);
  benchPlanter(415, 84.596, 420, d, false);
  benchPlanter(424.683, 84.596, 429.861, d, false);
  patioGlass(new Front(new V(367.866, 85.902), new V(345.172, 85.902)), 2.091, 4.041, true);
  patioGlass(new Front(new V(436.321, 85.902), new V(413.387, 85.902)), 2.091, 4.041, true);
  patioGlass(new Front(new V(345.14, 85.945), new V(345.14, 104.946)), 0.898, 3.724, false);
  for (let x of [367.916, 413.354]) {
    let east = x > 400;
    let w = east ? new Front(new V(x, 85.873), new V(x, 76.64)) : new Front(new V(x, 73.45), new V(x, 85.873));
    for (let j = 0; j < 3; ++j) {
      let z = 5.792 + j * 2.86;
      w.ledge(0, w.width, z, z + 0.42, 0.001, 0.188, duplicate(smithStone));
      w.ledge(0, w.width, z + 0.46, z + 2.846, 0.002, 0.056, new M(0xa69e91, 0.0214));
      for (let t = 0.356; t < w.width - 0.09; t += 2.621) {
        w.ledge(t, t + 0.073, z + 0.457, z + 2.859, 0.049, 0.103, duplicate(smithSlab));
      }
    }
  }
  lectureEnd(new Front(new V(337.218, 73.224), new V(367.885, 73.224)), 6);
  lectureEnd(new Front(new V(413.472, 73.563), new V(422.238, 73.563)), 2);
  B(413.433, 73.599, 0.087, 422.638, 76.67, 2.061, duplicate(smithStone));
  label('SIDNEY SMITH HALL', new V(428.148, 48.899, 5.355), X.scale(-1), 5.162, 0.272, 0.026, duplicate(smithBronze));
}
