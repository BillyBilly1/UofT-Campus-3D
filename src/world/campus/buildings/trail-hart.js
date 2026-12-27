import { laidlaw } from './circle-north-laidlaw.js';
import { memorialClock, memorialLights, dialWall, vaultRibs } from './circle-north-soldiers.js';
import { group, M } from '../../../engine/geometry/context.js';
import { place, Dice, label } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import {
  blocks,
  quarryField,
  soft,
  quarryTrim,
  quarryBand,
  bone,
  quarryWindow,
  mullion,
  quarryLead,
  quarryGable,
  quarryHip,
} from './trail-stone.js';
import { B, quad, PI, rod, pole, ring } from '../core/geometry.js';
import { tri } from './botany.js';

// Site walk 171 at 09:20,10:12,10:34,10:59. Architectural trim is
// constructed in the coordinates of each wall, including both arch reveals.
export function soldiers() {
  group("Soldiers' Tower / archivolts, rib vault, quatrefoils and gilt dial");
  place(new V(693.264, 101.229, 0), new V(0.999657, -0.026177, 0), () => {
    let metal = new M(0xb99453, 0.32),
      black = new M(0x382f24, 0.24),
      stone = new M(0xa0917c, 0.0216);
    for (let s of [-1, 1]) {
      place(new V(), X.scale(s), () => {
        dialWall(s);
        for (let d of [-1, 1]) {
          for (let j = 0; j < 5; j++) {
            let outer = 4.692 - j * 0.125,
              inner = j < 2 ? 3.159 : 2.146 + j * 0.125;
            let w = (outer - inner) * 0.5,
              x = d * (inner + w),
              y = -4.57 + j * 0.125,
              z = j * 6.243;
            B(x - w, y + 0.063, z, x + w, -2.967, z + 6.243, duplicate(quarryField));
            B(x - w - 0.041, y - 0.078, z + 5.834, x + w + 0.041, -3.237, z + 6.143, duplicate(soft));
            B(x - w - 0.006, y - 0.022, z + 6.143, x + w + 0.006, -3.146, z + 6.243, duplicate(quarryTrim));
            let rubble = new Dice((9531 + Math.trunc(x * 67) + j * 95 + s * 271) >>> 0);
            B(x - w, y + 0.014, z, x + w, y + 0.331, z + 5.827, new M(0x534c45, 0.0216));
            for (let low = z; low < z + 5.75; ) {
              let high = Math.min(z + 5.813, low + rubble.sample(0.228, 0.446));
              for (let l = x - w; l < x + w - 0.053; ) {
                let r = Math.min(x + w, l + rubble.sample(0.316, 0.829));
                let count = high - low > 0.304 && rubble.sample() < 0.54 ? 2 : 1;
                for (let k = 0; k < count; k++) {
                  let b = low + ((high - low) * k) / count,
                    t = low + ((high - low) * (k + 1)) / count;
                  let front = y - rubble.sample(0.016, 0.071);
                  let blockStone = new M(
                    rubble.tint(rubble.pick([0x70665e, 0x807469, 0x685e57, 0x736d67, 0x887d76]), 0.09),
                    0.0216,
                  );
                  let A = new V(l + 0.009, front, b + 0.007),
                    B1 = new V(r - 0.009, front, b + 0.012),
                    C = new V(r - 0.014, front, t - 0.011),
                    D = new V(l + 0.015, front, t - 0.008);
                  let ridge = new V((l + r) * 0.5, front - rubble.sample(0.002, 0.022), (b + t) * 0.5);
                  let p = [A.clone(), B1.clone(), C.clone(), D.clone()];
                  for (let m = 0; m < 4; m++) {
                    let f = p[m].clone(),
                      g = p[(m + 1) % 4].clone();
                    tri(f.clone(), g.clone(), ridge.clone(), duplicate(blockStone));
                    quad(f.clone(), f.add(Y.scale(0.089)), g.add(Y.scale(0.089)), g.clone(), duplicate(blockStone));
                  }
                }
                l = r;
              }
              low = high;
            }
            for (let p of [-1, 1]) {
              let a = x + p * w;
              B(a - 0.091, y - 0.075, z, a + 0.091, y + 0.129, z + 5.84, duplicate(soft));
              B(a - 0.082, y - 0.135, z + 5.821, a + 0.082, y + 0.215, z + 6.124, stone);
            }
            if (!j) {
              B(x - w - 0.11, y - 0.114, 0.089, x + w + 0.11, y + 0.636, 1.44, duplicate(soft));
              B(x - w - 0.17, y - 0.207, 1.36, x + w + 0.17, y + 0.627, 1.552, duplicate(quarryTrim));
              B(x - w - 0.048, y - 0.132, 1.549, x + w + 0.048, y + 0.466, 1.752, stone);
            }
          }
        }
        for (let u = 0; u < 5; u++) {
          let r = 2.386 + u * 0.141,
            py = -3.347 - u * 0.229,
            top = 3.424 + u * 0.158;
          let ashlar = new M(u % 2 ? 0xb8ab96 : 0xc4b9a8, 0.0216);
          quarryBand(
            0,
            py,
            4.387,
            r,
            top,
            0.158,
            0.529,
            duplicate(ashlar),
            true,
            32,
            new M(u % 2 ? 0x87796a : 0x9d907d, 0.0216),
          );
          quarryBand(
            0,
            py - 0.039,
            4.387,
            r + 0.033,
            top + 0.033,
            0.048,
            0.055,
            duplicate(bone),
            true,
            32,
            duplicate(soft),
          );
          for (let k = 0; k < 32; k++) {
            let at = (i) => {
              let f = Math.cos((i * PI) / 32);
              return new V(
                f * (r + 0.109),
                py - 0.021,
                4.387 + (top + 0.109) * Math.sqrt(1 - Math.abs(f)) * (1 + 0.233 * Math.abs(f)),
              );
            };
            rod(at(k), at(k + 1), 0.026, duplicate(ashlar), 7);
          }
          for (let d of [-1, 1]) {
            B(d * r, py, 0.12, d * (r + 0.155), py + 0.461, 4.388, duplicate(ashlar));
            pole(d * (r + 0.108), py - 0.017, 2.756, 4.393, 0.027, duplicate(bone), 8);
            B(d * (r - 0.025), py - 0.044, 2.471, d * (r + 0.157), py + 0.477, 2.648, duplicate(bone));
            B(d * (r - 0.021), py - 0.084, 2.644, d * (r + 0.162), py + 0.464, 2.763, duplicate(soft));
            for (let z of [0.621, 1.484, 2.338]) {
              B(d * (r - 0.006), py - 0.009, z, d * (r + 0.142), py + 0.461, z + 0.022, duplicate(quarryField));
            }
          }
        }
        memorialClock();
        memorialLights(-3.552, true);
        for (let x of [-2.5, 2.5]) {
          B(x - 0.141, -4.088, 8.469, x + 0.146, -3.66, 24.279, stone);
          for (let z of [9.984, 17.693, 24.154]) {
            B(x - 0.191, -4.139, z, x + 0.193, -3.617, z + 0.157, duplicate(bone));
            rod(new V(x, -3.944, z + 0.157), new V(x, -3.944, z + 0.854), 0.217, stone, 6, 0.036);
          }
        }
      });
    }
    quarryBand(0, -3.308, 4.387, 2.397, 3.437, 0.174, 6.616, duplicate(soft), true, 32, new M(0x90816c, 0.0216));
    vaultRibs();
    for (let y of [-3.06, 0, 3.06]) {
      quarryBand(0, y, 4.387, 2.28, 3.313, 0.145, 0.183, duplicate(quarryTrim), true, 32, duplicate(quarryTrim));
      for (let d of [-1, 1]) {
        B(d * 2.329, y, 0.123, d * 2.456, y + 0.183, 4.402, duplicate(soft));
        B(d * 2.258, y - 0.027, 4.134, d * 2.439, y + 0.211, 4.391, duplicate(bone));
        B(d * 2.293, y - 0.027, 0.122, d * 2.433, y + 0.211, 0.82, duplicate(quarryTrim));
      }
    }
    for (let d of [-1, 1]) {
      B(d * 2.407, -3.34, 0.082, d * 3.273, 3.34, 4.549, duplicate(soft));
      for (let j = 0; j < 16; j++) {
        let h = 0.171 + 0.264 * j;
        B(d * 2.394, -3.317, h, d * 2.449, 3.317, h + 0.252, new M(j % 3 ? 0xb9ad99 : 0xc2b6a4, 0.0216));
      }
    }
    for (let s of [-1, 1]) {
      let p = new V(1.728 * s, 0, 0.091);
      rod(p.clone(), p.add(Z.scale(0.913)), 0.092, duplicate(black), 10, 0.074);
      rod(p.add(Z.scale(0.774)), p.add(Z.scale(0.847)), 0.084, metal, 10);
      for (let i = 0; i < 8; i++) {
        let at = (t) => {
          return p.add(X.scale(s * 0.715 * t)).add(Z.scale(0.712 - 0.182 * Math.sin(t * PI)));
        };
        rod(at(i * 0.125), at((i + 1) * 0.125), 0.014, duplicate(quarryLead), 5);
      }
    }
  });
  group('West cloister / portal and UC north elevation');
  place(new V(682.961, 99.315, 0), X.scale(-1), () => {
    B(-3.312, -0.113, 0, 2.14, 0.197, 8.83, duplicate(quarryField));
    blocks(-3.316, 2.14, -0.116, 0.27, 8.83, 0x76685d, 126);
    quarryWindow(-0.282, -0.156, 0.286, 3.026, 1.307, 1.238, 0.231, true, 2);
    for (let s of [-1, 1]) {
      quarryWindow(-0.282 + s * 0.792, -0.174, 5.322, 6.691, 0.411, 0.676, 0.136, true);
    }
    quarryGable(-0.46, -0.191, 6.149, 13.972, 8.682, 11.112, duplicate(soft));
    quarryBand(-0.282, -0.566, 3.025, 1.567, 1.46, 0.169, 0.429, duplicate(soft), true);
  });
  // 137804 runs north-south. An east-west ridge used to project nine
  // metres past the survey and float over the lane outside Laidlaw.
  place(new V(682.624, 92.068, 0), Y, () => quarryHip(0, 0, 14.406, 7.892, 8.721, 10.352, 1.138));
  // The southwest chamfer wraps back from the small corner window.
  for (const [a, b, c, d] of [
    [678.913, 85.862, 680.999, 84.711],
    [680.999, 84.711, 682.142, 84.752],
    [682.142, 84.752, 682.123, 86.232],
    [681.316, 99.393, 678.791, 97.984],
  ]) {
    const axis = new V(c - a, d - b),
      w = axis.len();
    place(new V(a, b), axis.unit(), () => {
      blocks(-0.103, w + 0.109, -0.119, 0.115, 8.714, 0x686055, 191712, 0.235);
      for (const z of [0.521, 2.427, 6.936, 8.458]) B(-0.127, -0.228, z, w + 0.107, 0.21, z + 0.196, quarryTrim);
      if (w > 1.78) quarryWindow(w * 0.5, -0.196, 3.217, 5.084, 0.442, 0.734, 0.146, true);
    });
  }
  place(new V(678.791, 97.984, 0), new V(0.14, -12.104, 0).unit(), () => {
    blocks(0, 12.173, -0.012, 0.129, 8.677, 0x685e51, 19093, 0.241);
    for (let i = 0; i < 4; i++) {
      const x = (i + 0.5) * 3.024;
      quarryWindow(x, -0.079, 2.695, 4.918, 0.631, 1.142, 0.147, true);
      mullion(x, -0.371, 2.658, 5.012, 0.064);
    }
    B(-0.078, -0.212, 8.369, 12.221, 0.183, 8.688, quarryTrim);
  });
  place(new V(686.342, 86.249, 0), new V(-0.16, 13.11, 0).unit(), () => {
    B(0.018, 0, 0.105, 13.067, 0.271, 8.611, quarryField);
    blocks(0.018, 13.067, -0.025, 0.233, 8.696, 0x695c55, 171, 0.197);
    B(-0.119, -0.198, 0.197, 13.181, 0.034, 0.83, duplicate(soft));
    B(-0.068, -0.249, 0.782, 13.141, 0.066, 0.939, duplicate(quarryTrim));
    B(-0.139, -0.239, 8.349, 13.22, 0.179, 8.647, duplicate(quarryTrim));
    for (let i = 0; i < 4; i++) {
      let x = 1.653 + 3.244 * i;
      quarryWindow(x, -0.081, 2.668, 5.148, 0.67, 1.116, 0.167, true);
      mullion(x, -0.361, 2.678, 5.286, 0.072, duplicate(quarryTrim));
      ring(new V(x, -0.318, 5.596), X.clone(), Z.clone(), 0.172, 0.055, duplicate(bone), 10);
      B(x - 0.915, -0.397, 2.521, x + 0.922, 0.096, 2.691, duplicate(quarryTrim));
      for (let j = 0; j < 4; j++) {
        B(x - 0.85 + j * 0.471, -0.176, 7.967, x - 0.661 + j * 0.471, 0.037, 8.372, duplicate(soft));
      }
    }
    for (let i = 0; i <= 4; i++) {
      let x = 0.19 + i * 3.165;
      for (let j = 0; j < 3; j++) {
        let z = 0.142 + j * 2.369;
        B(x - 0.208, -0.546 + j * 0.156, z, x + 0.208, 0.075, z + 2.162, duplicate(soft));
        B(x - 0.249, -0.587 + j * 0.156, z + 2.161, x + 0.249, 0.092, z + 2.376, duplicate(quarryTrim));
      }
    }
  });
  place(new V(682.058, 86.179, 0), new V(4.28, 0.05, 0).unit(), () => {
    B(-0.019, 0, 0.124, 4.312, 0.271, 8.645, quarryField);
    blocks(-0.019, 4.312, -0.043, 0.137, 8.646, 0x675953, 888, 0.201);
    quarryGable(2.112, -0.184, 4.61, 11.97, 8.511, 10.241, duplicate(quarryField));
    B(-0.119, -0.294, 0.242, 4.384, 0.151, 0.968, duplicate(soft));
    B(-0.137, -0.316, 8.37, 4.46, 0.186, 8.677, duplicate(quarryTrim));
    for (let x of [1.039, 2.133, 3.227]) {
      quarryWindow(x, -0.109, 2.453, 5.116, 0.386, 1.134, 0.119, true);
    }
    ring(new V(2.133, -0.289, 7.186), X.clone(), Z.clone(), 0.479, 0.127, duplicate(bone), 26);
  });
  B(688.824, 106.739, 0.071, 689.551, 106.991, 2.015, new M(0xcac7be, 0.24));
  B(688.787, 106.647, 0.063, 689.585, 107.051, 0.234, duplicate(soft));
  B(688.971, 106.984, 1.438, 689.427, 107.004, 1.822, new M(0x786c65, 0.19));
  for (let i = 0; i < 7; i++) {
    B(689.01, 107.001, 1.448 + i * 0.047, 689.047 + i * 0.054, 107.012, 1.721 + i * 0.014, duplicate(quarryTrim));
  }
  label("Soldiers' Tower", new V(689.198, 106.993, 1.289), X.scale(-1), 0.611, 0.074, 0.006, new M(0x3a3c41));
  label('University of Toronto', new V(689.198, 106.993, 1.137), X.scale(-1), 0.598, 0.049, 0.006, new M(0x474247));
  for (let k = 0; k < 4; k++) {
    for (let j = 0; j < 6; j++) {
      let z = 0.974 - 0.171 * k - 0.0175 * j;
      B(688.927 + 0.061 * Math.trunc(j % 5 == 0), 106.991, z, 689.459, 106.998, z + 0.008, new M(0x6c6a65, 0.14));
    }
  }
  for (let j = 0; j < 17; j++) {
    let a = (j * PI) / 17,
      b = ((j + 1) * PI) / 17;
    let p = new V(689.355, 105.437, 0.219),
      u = X.scale(Math.cos(a)).add(Y.scale(Math.sin(a))),
      v = X.scale(Math.cos(b)).add(Y.scale(Math.sin(b)));
    quad(
      p.add(u.scale(2.133)),
      p.add(u.scale(2.261)),
      p.add(v.scale(2.261)),
      p.add(v.scale(2.133)),
      duplicate(quarryTrim),
    );
    quad(
      p.add(u.scale(2.261)),
      p.add(v.scale(2.261)),
      p.add(v.scale(2.261)).sub(Z.scale(0.149)),
      p.add(u.scale(2.261)).sub(Z.scale(0.149)),
      duplicate(soft),
    );
  }
  for (let i = 0; i < 2; i++) {
    let x = i ? 686.37 : 699.79,
      y = i ? 140.17 : 130.33;
    pole(x, y, 0.073, 6.17, 0.052, new M(0x353434, 0.351), 8);
    for (let z of [3.03, 5.774]) {
      rod(new V(x - 0.024, y, z), new V(x + 1.027, y, z), 0.026, duplicate(quarryLead), 6);
    }
    for (let j = 0; j < 9; j++) {
      let a = new V(x + 0.091 + j * 0.103, y + 0.026 * Math.sin(j), 3.067);
      let b = new V(x + 0.091 + (j + 1) * 0.103, y + 0.026 * Math.sin(j + 1), 3.067);
      quad(
        a.clone(),
        b.clone(),
        b.add(Z.scale(2.692)),
        a.add(Z.scale(2.692)),
        new M(j < 5 ? 0x7c3662 : 0xb43255, 0.139),
      );
    }
    label('Hart House', new V(x + 0.548, y + 0.033, 4.51), X.scale(-1), 0.802, 0.15, 0.011, new M(0xf4e3da));
  }
  let aisle = (width, count) => {
    B(0, -0.203, -0.01, width, 0.294, 14.19, duplicate(quarryField));
    B(-0.116, -0.366, 1.73, width + 0.114, 0.087, 1.956, duplicate(quarryTrim));
    B(-0.099, -0.403, 0.132, width + 0.079, 0.164, 0.623, duplicate(soft));
    B(-0.079, -0.34, 7.472, width + 0.092, 0.122, 7.707, duplicate(quarryTrim));
    blocks(0, width, -0.221, 0.654, 14.14, 0x74695c, count, 0.291);
    for (let j = 0; j < count; j++) {
      let x = ((j + 0.5) * width) / count;
      for (let s of [-1, 1]) {
        quarryWindow(x + s * 0.731, -0.273, 2.686, 5.576, 0.492, 0.641, 0.131, false, 1);
        quarryWindow(x + s * 0.731, -0.274, 8.811, 11.822, 0.512, 0.677, 0.137, false, 1);
      }
      quarryBand(x, -0.617, 11.653, 1.41, 1.555, 0.104, 0.398, duplicate(quarryTrim));
      mullion(x, -0.611, 8.636, 11.848, 0.131);
      B(x - 1.673, -0.447, 0.296, x - 1.48, 0.121, 14.167, duplicate(soft));
    }
    B(-0.144, -0.521, 13.879, width + 0.147, 0.596, 14.223, duplicate(quarryTrim));
    for (let x = 0.26; x < width; x += 0.481) {
      B(x - 0.098, -0.416, 13.634, x + 0.119, -0.232, 13.878, duplicate(bone));
    }
  };
  laidlaw();
  // East frontage and Senate entrance are continuous in circle-north-flanks.js.
  place(new V(679.471, 80.372, 0), X.scale(-1), () => {
    aisle(11.104, 3);
    quarryGable(5.55, -0.349, 11.522, 12.128, 14.173, 18.719, duplicate(quarryField));
  });
  for (let j = 0; j < 46; j++) {
    let y = 106.423 + j * 2.147;
    B(683.182, y, 0.127, 683.242, y + 0.052, 1.371, duplicate(quarryLead));
    for (let z of [0.258, 1.284]) {
      B(683.19, y, z, 683.259, y + 2.149, z + 0.047, duplicate(quarryLead));
    }
    for (let i = 0; i < 15; i++) {
      B(683.196, y + i * 0.143, 0.262, 683.221, y + i * 0.143 + 0.024, 1.329, duplicate(quarryLead));
    }
  }
  for (let j = 0; j < 5; j++) {
    let y = 128.861 + j * 15.68;
    B(684.719, y, 0.092, 685.239, y + 3.942, 0.692, new M(0xb3aca3, 0.0214));
    B(684.697, y, 0.689, 685.276, y + 3.944, 0.753, duplicate(bone));
  }
}

export { hartHouse } from './hart-house.js';
