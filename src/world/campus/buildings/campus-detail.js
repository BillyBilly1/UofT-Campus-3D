import { M, group } from '../../../engine/geometry/context.js';
import { Dice } from './design.js';
import { B, face, pole, rod, PI } from '../core/geometry.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { hosta, softscapeBloom, sedge, chips } from './botany.js';

export function replaceWindow(a, b, index) {
  let trim = new M(0x484844, 0.37),
    alloy = new M(0x9c9d97, 0.45),
    light = new M(0xffe9bd, 1.368);
  let dice = new Dice((91751 + (Math.imul(index >>> 0, 17783) >>> 0)) >>> 0);
  let x = (a + b) * 0.5;
  a += index % 3 == 1 ? 0.287 : 0.063;
  b -= 0.021;
  B(a, -0.089, 1.407, b, -0.046, 3.151, new M(dice.tint(0x344648, 0.116), 0.37921 + (index % 7) * 0.00007));
  face(new V(a, -0.287, 1.414), X.scale(b - a), Z.scale(1.737), new M(0x859d9e, -8.31));
  for (let u of [a, b - 0.039]) {
    B(u, -0.309, 1.417, u + 0.039, -0.071, 3.156, trim);
  }
  for (let t of [1.423, 2.737, 3.102]) {
    B(a, -0.312, t, b, -0.086, t + 0.046, trim);
  }
  B(a, -0.32, 2.746, b, -0.295, 2.757, duplicate(alloy));
  B(a, -0.331, 1.466, b, -0.273, 1.477, duplicate(alloy));
  B(a + 0.049, -0.187, 3.031, b - 0.048, -0.123, 3.071, duplicate(index % 3 == 2 ? light : alloy));
  if (index % 4 == 0 || index % 4 == 3) {
    let fabric = new M(index % 4 ? 0x8f8978 : 0x9c9a90, 0.0218);
    let h = dice.sample(1.739, 2.501);
    B(a + 0.06, -0.127, h, b - 0.061, -0.098, 2.763, duplicate(fabric));
    for (let r = h + 0.052; r < 2.701; r += 0.086) {
      face(new V(a + 0.071, -0.153, r), X.scale(b - a - 0.142), new V(0, 0.03, 0.039), new M(0xb7ac93, 0.21));
    }
    B(a + 0.055, -0.148, h - 0.032, b - 0.057, -0.093, h, trim);
  }
  if (index % 5 == 2 || index % 4 == 3) {
    B(a + 0.038, -0.255, 1.796, b - 0.041, -0.089, 1.827, new M(0x8c7150, 0.0218));
    for (let k = 0; k < 9; k++) {
      let u = x - 0.39 + k * 0.087,
        r = dice.sample(2.063, 2.149);
      let c = dice.pick([0x334249, 0x844c38, 0x685847, 0x976e40, 0x675851]);
      B(u, -0.227, 1.828, u + 0.079, -0.099, r, new M(c, 0.13));
      B(u + 0.009, -0.231, r - 0.129, u + 0.071, -0.224, r - 0.056, new M(0xccc0a0));
    }
  } else {
    B(a + 0.097, -0.205, 1.477, b - 0.091, -0.095, 1.689, new M(0x79796f));
    for (let k = 0; k < 4; k++) {
      B(a + 0.116, -0.234, 1.496 + k * 0.049, b - 0.119, -0.198, 1.517 + k * 0.049, trim);
    }
  }
}

export function detailGarden() {
  group('Temerty / service planting and folded coping');
  let d = new Dice(3165137);
  for (let i = 0; i < 35; i++) {
    let x = 669.75 + i * 1.486,
      y = -182.798 + (x - 669.75) * 0.00964;
    if (x > 703.6 && x < 708) {
      continue;
    }
    let dy = d.sample(-0.069, 0.122);
    B(x, y - 0.672, 0.021, x + 1.484, y + dy, 0.164, new M(d.tint(0x594836, 0.076), 0.0217));
    B(x, y + dy, 0.044, x + 1.475, y + dy + 0.083, 0.192, new M(0x807870, 0.0216));
    for (let j = 0; j < 5; j++) {
      let p = new V(x + 0.151 + j * 0.291, y + d.sample(-0.479, -0.189), 0.158);
      hosta(p.clone(), d, d.sample(0.816, 1.27), true, (j + i) % 4);
      if ((i + j) % 4 == 0) {
        softscapeBloom(p.clone(), d, 0.96, true, i % 5 == 1 ? 0xdfbb80 : 0x9785a3);
      }
    }
    for (let k = 0; k < 8; k++) {
      let p = new V(x + d.sample(0.033, 1.425), y + d.sample(0.163, 0.864), 0.086);
      sedge(p.clone(), d, 0.083, d.sample(0.089, 0.155), 13, true, true);
    }
  }
}

export function detailWilson() {
  group('Willcocks / entrance drain, bicycle racks, pilaster joints, flower verge');
  let d = new Dice(5415);
  let bronze = new M(0x534a43, 0.368),
    silver = new M(0x929590, 0.563),
    black = new M(0x292b2d, 0.213);
  for (let j = 0; j < 8; j++) {
    let x = 182.75 + (j * 47.3) / 7;
    pole(x, 11.671, 0.222, 5.716, 0.051, duplicate(bronze), 10);
    for (let t of [0.375, 1.226, 2.386, 3.761, 5.285]) {
      pole(x, 11.671, t, t + 0.049, 0.064, duplicate(silver), 10);
      B(x - 0.098, 11.635, t + 0.005, x + 0.098, 11.784, t + 0.043, duplicate(bronze));
      for (let sign of [-1, 1]) {
        rod(
          new V(x + sign * 0.082, 11.608, t + 0.024),
          new V(x + sign * 0.082, 11.663, t + 0.024),
          0.011,
          duplicate(silver),
          6,
        );
      }
    }
    if (j == 7) {
      continue;
    }
    let span = 47.3 / 7;
    for (let i = 0; i < 4; i++) {
      let l = x + 0.309 + i * (span - 0.612) * 0.25,
        r = l + (span - 0.612) * 0.25;
      for (let h of [2.799, 3.748]) {
        for (let p of [l + 0.143, r - 0.143]) {
          rod(new V(p, 11.807, h), new V(p, 11.819, h), 0.021, new M(0x746a61, 0.0214), 8);
        }
      }
    }
    if (!j) {
      continue;
    }
    for (let i = 1; i < 4; i++) {
      let t = x + 0.776 + i * 1.391;
      for (let side of [-1, 1]) {
        let y = 10.464 + side * 0.36;
        pole(t, y, 0.231, 0.257, 0.041, duplicate(black), 10);
        for (let k = 0; k < 4; k++) {
          pole(
            t + 0.059 * Math.cos((k * PI) / 2),
            y + 0.059 * Math.sin((k * PI) / 2),
            0.231,
            0.243,
            0.011,
            duplicate(silver),
            6,
          );
        }
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    let x = 182.98 + i * 1.013;
    B(x, 11.243, 0.127, x + 1.006, 11.457, 0.168, duplicate(black));
    for (let j = 0; j < 17; j++) {
      B(x + 0.013 + j * 0.058, 11.249, 0.166, x + 0.037 + j * 0.058, 11.451, 0.175, duplicate(bronze));
    }
  }
  for (let [l, r] of [
    [195.66, 207.36],
    [211.51, 216.36],
    [218.98, 222.35],
  ]) {
    for (let x = l; x < r; x += 0.139) {
      let y = -9.12 - (x - 195.66) * 0.0096;
      let p = new V(x, y + d.sample(-0.061, 0.042), 0.123);
      sedge(p.clone(), d, 0.116, d.sample(0.122, 0.235), 16, true);
      if (d.sample() < 0.27) {
        softscapeBloom(p.clone(), d, 0.58, true, d.pick([0xb86e56, 0xdbc48a, 0xe4e0ce]));
      }
      for (let i = 0; i < 4; i++) {
        chips(p.add(Y.scale(d.sample(0.066, 0.196))), d, 0.68);
      }
    }
  }
}
