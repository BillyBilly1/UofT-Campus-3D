import { group, M, scene, block } from '../../../engine/geometry/context.js';
import { place, emitter, label, Dice } from '../buildings/design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, rod, pole, quad } from '../core/geometry.js';
import { firstEntry } from '../../../simulation/campus/traffic.js';
import { entrance, bloor, crown, siteAxis } from '../../../simulation/campus/site-levels.js';
import { ribbon } from '../core/runoff.js';
import { car } from '../../../modeling/vehicles/campus/vehicle.js';
import { soft, bone } from '../buildings/trail-stone.js';

// Architectural details estimated from the project films. All dimensions
// in metres. Glazing is a single sheet between solid stops, never a box.
export function macLeod() {
  group('Macleod / recessed double doors, transom, vestibule and portal');
  let bronze = new M(0x302c29, 0.55),
    seal = new M(0x191e20, 0.25),
    nickel = new M(0xbbb7ac, 0.69),
    red = new M(0xc7352f, 0.34);
  let limestone = new M(0xb6aea0, 0.0214),
    glass = new M(0x7e9594, -8.31);
  place(new V(739.27, -189.12, 0), X.clone(), () => {
    B(-4.24, -0.012, 3.696, 6.14, 4.201, 4.563, duplicate(limestone));
    B(-4.24, 0.014, 0.087, 6.14, 4.26, 0.177, new M(0x756960));
    for (let i = 0; i < 16; ++i) {
      for (let j = 0; j < 7; ++j) {
        let x = -4.225 + 0.641 * i,
          y = 0.112 + 0.574 * j;
        face(new V(x, y, 0.181), X.scale(0.634), Y.scale(0.566), new M((i + j) % 5 ? 0x9c9388 : 0x988d84, 0.0214));
      }
    }
    B(-4.22, 3.97, 0.166, 6.17, 4.22, 3.712, new M(0x766752));
    for (let x of [-4.11, 5.998]) {
      B(x - 0.15, -0.159, 0.076, x + 0.15, 4.17, 4.565, duplicate(limestone));
      B(x - 0.16, -0.17, 0.137, x + 0.16, 4.11, 0.317, new M(0x6a645e));
    }
    for (let x of [-2.92, 2.98]) {
      B(x - 0.148, 1.769, 0.171, x + 0.148, 2.064, 3.733, duplicate(limestone));
      for (let i = 0; i < 13; ++i) {
        B(x - 0.151, 1.763, 0.24 + i * 0.259, x + 0.151, 1.768, 0.25 + i * 0.259, new M(0x857c70));
      }
    }
    for (let y of [0.933, 3.262]) {
      B(-2.53, y, 3.62, 3.64, y + 0.237, 3.718, duplicate(bronze));
      B(-2.482, y + 0.021, 3.598, 3.598, y + 0.217, 3.621, new M(0xffefd6, 1.63));
      emitter(new V(0.47, y + 0.12, 3.526), 5.9, 11.6, 0xffdfb1, 3);
    }
    for (let x of [-2.45, 1.77, 3.35, 4.8]) {
      B(x - 0.613, 3.81, 0.286, x + 0.613, 3.98, 2.59, duplicate(bronze));
      B(x - 0.561, 3.774, 0.39, x + 0.561, 3.826, 2.523, new M(0x394449));
      B(x - 0.566, 3.766, 1.092, x + 0.56, 3.79, 1.18, duplicate(nickel));
    }
    for (let j = 0; j < 14; j++) {
      B(-1.45, 0.155 + j * 0.134, 0.177, 1.45, 0.28 + j * 0.134, 0.189, new M(0x383639));
    }
    for (let row of [0, 1]) {
      let y = row ? 2.512 : 0.106,
        dx = row ? 0.34 : 0;
      B(-4, y - 0.08, 0.17, 5.99, y + 0.103, 0.203, duplicate(nickel));
      B(-4, y - 0.055, 2.474, 5.99, y + 0.074, 2.607, duplicate(bronze));
      B(-4, y - 0.067, 3.618, 5.99, y + 0.1, 3.736, duplicate(seal));
      for (let x of [-3.97, -2.768, -1.234 + dx, dx, 1.234 + dx, 2.692, 4.277, 5.83]) {
        B(x - 0.044, y - 0.065, Math.abs(x - dx) < 0.01 ? 2.511 : 0.175, x + 0.044, y + 0.074, 3.676, duplicate(seal));
      }
      for (let s of [-1, 1]) {
        let bind = scene.joint;
        if (!row) {
          scene.joint = (firstEntry + Math.trunc(s > 0)) >>> 0;
        }
        let x = dx + s * 0.616;
        face(new V(x - 0.568, y, 0.249), X.scale(1.136), Z.scale(2.173), duplicate(glass));
        B(x - 0.566, y - 0.058, 0.214, x + 0.566, y + 0.045, 0.375, duplicate(bronze));
        B(x - 0.566, y - 0.057, 1.036, x + 0.566, y + 0.046, 1.302, duplicate(bronze));
        B(x - 0.566, y - 0.061, 2.374, x + 0.566, y + 0.057, 2.483, duplicate(bronze));
        B(x - 0.421, y - 0.103, 2.306, x + 0.211, y - 0.028, 2.382, duplicate(seal));
        for (let t of [0.103, 1.139]) {
          let a = dx + s * t;
          B(a - 0.036, y - 0.054, 0.202, a + 0.036, y + 0.051, 2.468, duplicate(bronze));
        }
        let a = dx + 0.163 * s;
        for (let h of [0.979, 1.344]) {
          rod(new V(a, y - 0.037, h), new V(a, y - 0.171, h), 0.019, duplicate(nickel), 10);
          rod(new V(a, y - 0.066, h), new V(a, y - 0.08, h), 0.047, duplicate(seal), 10);
        }
        pole(a, y - 0.171, 0.901, 1.426, 0.024, duplicate(red), 12);
        for (let h of [0.927, 1.403]) {
          pole(a, y - 0.171, h, h + 0.018, 0.0247, duplicate(nickel), 12);
        }
        B(x - 0.555, y + 0.056, 1.048, x + 0.555, y + 0.164, 1.139, duplicate(nickel));
        scene.joint = bind;
      }
      face(new V(-3.994, y, 0.199), X.scale(2.785 + dx), Z.scale(2.32), duplicate(glass));
      face(new V(1.209 + dx, y, 0.199), X.scale(4.694 - dx), Z.scale(2.32), duplicate(glass));
      face(new V(-3.994, y, 2.519), X.scale(9.897), Z.scale(1.121), duplicate(glass));
      for (let x of [-3.948, 1.684]) {
        B(x, y - 0.073, 0.219, x + 1.098, y + 0.074, 0.327, duplicate(bronze));
      }
      for (let x = -3.93; x < 5.78; x += 0.155) {
        if (Math.abs(x - dx) > 1.263) {
          B(x, y - 0.015, 1.174, x + 0.053, y - 0.005, 1.203, new M(0xc6cbbe));
        }
      }
    }
    B(-2.95, -0.091, 2.765, 2.899, 0.027, 3.709, new M(0x273332, 0.29));
    label('MACLEOD', new V(0, -0.105, 3.225), X.clone(), 3.412, 0.369, 0.024, new M(0xe6e0cf, 0.236));
    for (let x of [-3.51, 3.544]) {
      B(x - 0.091, -0.081, 1.01, x + 0.091, -0.029, 1.337, duplicate(nickel));
      rod(new V(x, -0.079, 1.187), new V(x, -0.095, 1.187), 0.061, new M(0x264e77, 0.29), 16);
    }
  });
  block(734.98, -189.18, 738.096, -188.96);
  block(740.444, -189.18, 745.424, -188.96);
  block(734.98, -186.708, 745.424, -186.473);
  for (let side of [-1, 1]) {
    let x = entrance.x + side * 1.26;
    block(x - 0.064, -189.08, x + 0.064, -186.671);
  }
  for (let j = 0; j < 24; j++) {
    let y = -195.16 + j * 0.25;
    for (let k = 0; k < 24; ++k) {
      let x = 734.768 + k * 0.46 + (j & 1) * 0.23;
      face(new V(x, y, 0.17), X.scale(0.453), Y.scale(0.244), new M((j + 3 * k) % 7 ? 0x685c54 : 0x6e6057, 0.0221));
    }
  }
}

export function arcadeFloor(mid, a, b, half) {
  let skirting = new M(0x8b8175, 0.0216),
    stone = new M(0xafaa9e, 0.0214),
    dark = new M(0x393a38, 0.297);
  B(mid - half, a, 0.068, mid + half, b, 0.169, new M(0x756d63));
  let rows = Math.trunc(Math.ceil((b - a) / 0.794));
  let d = new Dice((mid * 879) >>> 0);
  for (let j = 0; j < rows; j++) {
    let y = a + ((b - a) * j) / rows,
      end = a + ((b - a) * (j + 1)) / rows;
    for (let k = 0; k < 5; k++) {
      let w = (2 * half - 0.45) / 5,
        l = mid - half + 0.225 + k * w;
      B(l + 0.003, y + 0.003, 0.164, l + w - 0.003, end - 0.003, 0.176, new M(d.tint(0xb6aa99, 0.032), 0.0214));
    }
    for (let s of [-1, 1]) {
      let x = mid + (half - 0.173) * s;
      B(x - 0.045, y, 0.168, x + 0.045, end, 0.173, duplicate(dark));
      for (let u = y; u < end - 0.02; u += 0.065) {
        B(x - 0.048, u, 0.174, x + 0.048, u + 0.018, 0.18, new M(0x8a8a80, 0.52));
      }
      B(x + s * 0.054, y, 0.138, x + s * 0.19, end - 0.006, 0.2, stone);
      B(x + s * 0.096, y, 0.16, x + s * 0.17, end - 0.005, 0.314, duplicate(skirting));
    }
  }
}

export function bloorStreet() {
  group('Alexandra / Bloor Street West, cycle lanes, granite curbs, drains');
  let asphalt = new M(0x5d5e60, 0.0213),
    edge = new M(0xb7afa3, 0.0214),
    paint = new M(0xd4cfc3, 0.118);
  let d = new Dice(190027);
  for (let j = 1; j < bloor.length; j++) {
    let a = bloor[(j - 1) >>> 0].clone(),
      b = bloor[j].clone();
    let count = Math.trunc(Math.ceil((b.x - a.x) / 1.79));
    for (let i = 0; i < count; i++) {
      let u = b.sub(a).scale(1 / count),
        p = a.add(u.scale(i));
      let strip = (l, r, h, k, m, width = 1) => {
        let A = p.add(Y.scale(l)).add(Z.scale(h)),
          C = p.add(Y.scale(r)).add(Z.scale(k));
        quad(A.clone(), A.add(u.scale(width)), C.add(u.scale(width)), C.clone(), m);
      };
      for (let s of [-1, 1]) {
        let h = crown(7.13);
        if (s < 0) {
          strip(-7.13, 0, h, 0.133, duplicate(asphalt));
        } else {
          strip(0, 7.13, 0.133, h, duplicate(asphalt));
        }
        let y = s * 7.13;
        strip(y, y, s < 0 ? 0.184 : h, s < 0 ? h : 0.184, new M(0x807e79));
        strip(Math.min(y, y + s * 0.26), Math.max(y, y + s * 0.26), 0.184, 0.184, duplicate(edge), 0.997);
        let f = s < 0 ? -10.43 : 12.284;
        strip(Math.min(f, y + s * 0.26), Math.max(f, y + s * 0.26), 0.178, 0.178, new M(0x8d8882, 0.0214));
        for (let k = 0; k < 2; k++) {
          let l = y + s * 0.26 + (f - y - s * 0.26) * k * 0.5,
            r = l + (f - y - s * 0.26) * 0.5;
          strip(
            Math.min(l, r) + 0.006,
            Math.max(l, r) - 0.006,
            0.183,
            0.183,
            new M(d.tint(0xb4afa7, 0.025), 0.0214),
            0.995,
          );
        }
        for (let t of [0.104, 3.18, 5.459]) {
          if (t > 3 && t < 4 && i % 4 > 0) {
            continue;
          }
          let z = crown(t) + 0.003;
          strip(t * s - 0.054, t * s + 0.054, z, z, t < 1 ? new M(0xc79b48, 0.13) : paint);
        }
        if ((((i >>> 0) + (Math.imul(3, j) >>> 0)) >>> 0) % 11 == 2) {
          let t = s * 6.871,
            h = crown(6.81) + 0.009;
          strip(t - 0.204, t + 0.204, h, h, new M(0x313234), 0.48);
          for (let k = 0; k < 8; k++) {
            strip(t - 0.19 + k * 0.049, t - 0.168 + k * 0.049, h + 0.002, h + 0.002, new M(0x787671, 0.48), 0.47);
          }
          let edgeOfDrain = p.add(Y.scale(t - s * 0.184)).add(Z.scale(crown(t - s * 0.184) + 0.0027));
          let len = Math.min(3.85, p.x - a.x - 0.072);
          if (len > 0.76) {
            ribbon(
              edgeOfDrain.sub(u.unit().scale(len)),
              edgeOfDrain.sub(X.scale(0.142)),
              0.182,
              (p.x * 139) >>> 0,
              0.011,
              0.87,
            );
          }
        }
      }
    }
  }
  B(787.24, 614.69, 0.059, 807.18, 618.24, 0.174, duplicate(edge));
  for (let i = 0; i < 12; i++) {
    B(787.246 + i * 1.66, 614.771, 0.169, 788.898 + i * 1.66, 618.054, 0.18, new M(d.tint(0xb9b2a7, 0.02), 0.0214));
  }
  for (let j = -7; j < 14; j++) {
    let x = 714.5 + j * 24.6,
      s = j % 2 ? 1 : -1,
      y = siteAxis(x) + s * 7.927;
    pole(x, y, 0.15, 0.752, 0.137, new M(0x434843));
    rod(new V(x, y, 0.728), new V(x, y, 7.408), 0.094, new M(0x767873, 0.37), 10, 0.061);
    let tip = new V(x, y - s * 2.68, 7.779);
    rod(new V(x, y, 7.316), tip.clone(), 0.049, new M(0x858887), 8);
    B(x - 0.23, tip.y - 0.479, 7.691, x + 0.23, tip.y + 0.479, 7.839, new M(0x444849));
    B(x - 0.213, tip.y - 0.445, 7.667, x + 0.212, tip.y + 0.445, 7.694, new M(0xe8e4d6, 1.413));
    emitter(tip.sub(Z.scale(0.17)), 17, 84, 0xffddb6);
    block(x - 0.11, y - 0.11, x + 0.11, y + 0.11);
  }
  for (let i = 0; i < 6; i++) {
    let x = [746, 767, 785, 802, 815, 846][i];
    let side = i % 2 ? 1 : -1,
      dy = side * 4.29;
    let y = siteAxis(x) + dy;
    place(new V(x, y, crown(dy)), X.scale(side), () => {
      car(0, 0, [0x355260, 0xb9b9b6, 0x474b54, 0x682529, 0xe1e2db, 0x394652][i], true);
      scene.obstacles.pop();
    });
    block(x - 2.38, y - 0.988, x + 2.38, y + 0.988);
  }
  for (let i = 0; i < 14; i++) {
    let x = 748.34 + i * 7.312,
      y = siteAxis(x) + 11.89;
    place(new V(x, y, 0), X.clone(), () => {
      let trim = new M(i % 3 ? 0x393c3e : 0x66605a, 0.245),
        pier = new M(i % 2 ? 0xaba293 : 0x9d8973, 0.0216);
      let backing = new M(d.pick([0x374344, 0x283134, 0x453930, 0x393632]), 0.37916 + 0.000055 * (i % 6));
      let awning = new M(d.pick([0x56372f, 0x2b3e41, 0x414535, 0x814734, 0x27374a]), 0.192);
      let oak = new M(0x856749, 0.147),
        nickel = new M(0xb8b5a8, 0.634);
      B(0, 0.336, 0.078, 7.309, 1.422, 4.222, duplicate(pier));
      B(0.196, 0.242, 0.211, 7.118, 0.372, 3.339, duplicate(backing));
      B(0.19, -0.384, 0.148, 7.132, 0.246, 0.206, duplicate(edge));
      for (let u of [0.01, 7.094]) {
        B(u, -0.329, 0.154, u + 0.196, 0.43, 3.377, duplicate(pier));
      }
      let door = 1 + ((i * 3) % 4);
      for (let k = 0; k < 6; k++) {
        let a = 0.246 + k * 1.139;
        let entry = k == door;
        B(a, -0.333, 0.195, a + 0.066, 0.26, 3.263, trim);
        B(a, -0.337, 2.524, a + 1.148, -0.233, 2.587, trim);
        B(a, -0.328, 3.151, a + 1.139, 0.251, 3.251, trim);
        face(new V(a + 0.063, -0.286, 0.219), X.scale(1.078), Z.scale(2.939), new M(0x829494, -8.31));
        if (entry) {
          B(a + 0.057, -0.312, 0.203, a + 1.15, -0.255, 0.296, trim);
          B(a + 0.087, -0.343, 0.197, a + 0.148, -0.211, 2.52, trim);
          B(a + 1.032, -0.343, 0.197, a + 1.13, -0.211, 2.52, trim);
          pole(a + 0.92, -0.441, 0.968, 1.761, 0.019, duplicate(nickel), 8);
          for (let z of [1.033, 1.69]) {
            rod(new V(a + 0.92, -0.441, z), new V(a + 0.92, -0.307, z), 0.018, duplicate(nickel), 7);
          }
          B(a + 0.294, 0.221, 1.338, a + 0.812, 0.247, 1.617, new M(0xe5cfaa, 0.48));
          continue;
        }
        B(a, -0.364, 0.205, a + 1.14, 0.37, 0.428, duplicate(edge));
        B(a, -0.35, 0.418, a + 1.14, 0.37, 0.476, trim);
        if (i % 3 == 0) {
          let z = 1.742 + d.sample(-0.16, 0.116);
          for (let u of [a + 0.233, a + 0.963]) {
            pole(u, 0.038, z, 2.94, 0.006, duplicate(nickel), 5);
          }
          B(a + 0.21, 0.011, z - 0.786, a + 0.983, 0.064, z, duplicate(oak));
          B(a + 0.252, -0.01, z - 0.751, a + 0.948, 0.025, z - 0.036, new M(k % 2 ? 0xe1cc96 : 0xbb8660, 0.37941));
        } else {
          for (let j = 0; j < (i % 2 ? 3 : 2); ++j) {
            let z = 0.533 + 0.411 * j;
            B(a + 0.065, -0.163, z - 0.043, a + 1.134, 0.222, z, duplicate(oak));
            for (let n = 0; n < 5; n++) {
              if (d.sample() < 0.32) {
                continue;
              }
              let u = a + 0.106 + n * 0.2,
                v = d.sample(-0.126, -0.021);
              B(
                u,
                v,
                z,
                u + d.sample(0.089, 0.176),
                v + 0.156,
                z + d.sample(0.091, 0.281),
                new M(d.pick([0xb8a28c, 0x70645a, 0xdfc398, 0x544844, 0x884f34])),
              );
            }
          }
        }
      }
      B(0.152, -0.613, 3.271, 7.136, 0.21, 3.461, trim);
      B(0.12, -0.26, 3.49, 7.221, 0.361, 4.09, duplicate(awning));
      B(0.06, -0.382, 4.11, 7.241, 0.327, 4.223, duplicate(pier));
      if (i % 4 != 1) {
        let r = d.sample(0.983, 1.68);
        face(new V(0.212, -r, 2.984), X.scale(6.886), new V(0, r - 0.25, 0.581), duplicate(awning));
        B(0.21, -r - 0.042, 2.819, 7.113, -r + 0.03, 2.994, duplicate(awning));
        for (let a of [0.233, 3.61, 7.052]) {
          rod(new V(a, -r, 2.947), new V(a, -0.316, 2.634), 0.023, trim, 7);
        }
      }
      for (let k = 0; k < 4; k++) {
        B(0.612 + k * 1.75, -0.478, 3.248, 1.224 + k * 1.75, -0.334, 3.277, new M(0xffdea5, 1.34));
      }
      emitter(new V(3.54, -0.648, 2.536), 6.5, i % 3 ? 8.1 : 4.1, 0xffd194, 2);
    });
  }
}

export function streetDetails() {
  macLeod();
  bloorStreet();
  group('Trinity / flagstones, granite plinths and channel drains');
  arcadeFloor(715.94, 270.53, 291.67, 1.969);
  for (let y = 273.45; y < 290; y += 3.099) {
    for (let s of [-1, 1]) {
      let x = 715.941 + s * 1.837;
      B(x - 0.199, y - 0.138, 0.161, x + 0.201, y + 0.304, 0.296, duplicate(soft));
      B(x - 0.174, y - 0.106, 0.29, x + 0.174, y + 0.267, 0.368, duplicate(bone));
    }
  }
  group('Galbraith / paving to both thresholds');
  arcadeFloor(527.58, -255.84, -235.317, 1.767);
  arcadeFloor(527.58, -235.317, -225.92, 2.24);
  for (let s of [-1, 1]) {
    let x = 527.58 + 2.19 * s;
    B(x, -235.52, 0.051, x + 3.7 * s, -228.95, 0.178, new M(0x978979));
    B(x, -235.31, 0.177, x + 3.7 * s, -229.6, 0.239, duplicate(soft));
  }
  B(525.33, -256.16, 0.124, 529.84, -255.84, 0.177, new M(0xb1a390));
  B(525.29, -235.44, 0.102, 529.87, -235.27, 0.178, new M(0xb1a390));
}
