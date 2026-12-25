import { group, M } from '../../../engine/geometry/context.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { rod, PI, pole, B } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { polar } from './botany.js';
import {
  finial,
  blocks,
  quarryWindow,
  quarryBand,
  quarryGable,
  mullion,
  quarryLead,
  soft,
  quarryHip,
  quarryChimney,
} from './trail-stone.js';
import { label, place } from './design.js';

// Old Vic's front is asymmetrical. The tall cone rises to the east of
// the entrance stair, with a shorter gable facing the lawn to the west.
export function oldVic() {
  group('Victoria College / sandstone voussoirs, spandrels and paired turrets');
  let warm = new M(0x98644f, 0.0216),
    shade = new M(0x795243, 0.0216),
    accent = new M(0xa76b52, 0.0216),
    pale = new M(0xbfaa8e, 0.0216),
    russet = new M(0x964731, 0.222),
    roof = new M(0x535557, 0.197),
    ridge = new M(0x603a2b, 0.227),
    glass = new M(0x3e4446, 0.316),
    metal = new M(0x493a2e, 0.223);
  let cone = (root, r, height, n, copper) => {
    let peak = root.add(Z.scale(height));
    rod(root.clone(), peak.clone(), r, duplicate(copper), n, 0.082);
    for (let j = 0; j < n; j++) {
      let a = root.add(polar((j * 2 * PI) / n).scale(r));
      rod(a.clone(), peak.clone(), 0.038, duplicate(ridge), 5, 0.009);
    }
    pole(root.x, root.y, root.z - 0.116, root.z + 0.101, 1.027 * r, duplicate(ridge), n);
    finial(root.x, root.y, peak.z, 1.222);
  };
  let turret = (x, y, z, top, r) => {
    pole(x, y, z, top, r, duplicate(pale), 12);
    for (let j = 1; j < 11; j++) {
      let h = z + ((top - z) * j) / 11;
      let h2 = j == 3 || j == 7 || j == 10 ? 0.263 : 0.036;
      pole(x, y, h, h + h2, r * (h2 > 0.15 ? 1.117 : 1.009), duplicate(j % 4 ? warm : shade), 12);
    }
    for (let h of [z + 0.004, top - 1.023, top - 0.367]) {
      pole(x, y, h, h + 0.209, r * 1.168, duplicate(accent), 12);
    }
    cone(new V(x, y, top), 1.162 * r, 4.061 * r, 12, duplicate(russet));
  };
  let set = (x, y, z, h, w, n) => {
    B(x - w * 0.5 - 0.131, y - 0.273, z - 0.122, x + w * 0.5 + 0.117, y - 0.019, h + 0.149, duplicate(warm));
    let q = w / n;
    for (let i = 0; i < n; i++) {
      let left = x - w * 0.5 + i * q;
      B(left + 0.107, y - 0.349, z, left + q - 0.114, y - 0.247, h, duplicate(glass));
      B(left - 0.101, y - 0.544, z - 0.093, left + 0.082, y - 0.153, h + 0.164, duplicate(pale));
      B(left + 0.16, y - 0.381, h - 0.641, left + q - 0.152, y - 0.322, h - 0.577, metal);
      B(left + q * 0.5 - 0.03, y - 0.38, z, left + q * 0.5 + 0.031, y - 0.335, h - 0.016, metal);
    }
    B(x + w * 0.5 - 0.094, y - 0.513, z - 0.086, x + w * 0.5 + 0.099, y - 0.163, h + 0.172, duplicate(pale));
    for (let t of [z - 0.16, h + 0.011]) {
      B(x - w * 0.5 - 0.188, y - 0.643, t, x + w * 0.5 + 0.171, y - 0.041, t + 0.167, duplicate(accent));
    }
  };
  let broad = (x, y, base, top, w, tip) => {
    B(x - w * 0.5, y - 0.212, -0.083, x + w * 0.5, y + 0.493, top, duplicate(warm));
    blocks(x - w * 0.5, x + w * 0.5, y - 0.223, 0.249, top, 0x9a775d, Math.trunc(x) + 471, 0.313);
    for (let z of [1.149, 5.262, 10.393, top - 0.426]) {
      B(x - w * 0.5 - 0.137, y - 0.533, z, x + w * 0.5 + 0.132, y + 0.137, z + 0.183, duplicate(shade));
      B(x - w * 0.5 - 0.193, y - 0.571, z + 0.169, x + w * 0.5 + 0.183, y + 0.211, z + 0.308, duplicate(accent));
    }
    if (w > 6.41) {
      for (let s of [-1, 1]) {
        set(x + s * w * 0.238, y - 0.251, 1.72, 4.116, w * 0.269, 2);
        set(x + s * w * 0.234, y - 0.267, 6.031, 9.701, w * 0.338, 2);
      }
      let r = w * 0.334;
      quarryWindow(x, y - 0.296, 11.421, 14.151, r, r * 0.969, 0.316);
      for (let s of [-1, 1]) {
        let a = x + s * r * 0.331;
        B(a - 0.163, y - 0.761, 11.431, a + 0.161, y - 0.362, 14.231 + r * 0.823, duplicate(pale));
      }
      B(x - r - 0.17, y - 0.779, 13.881, x + r + 0.179, y - 0.382, 14.227, duplicate(accent));
      quarryBand(x, y - 0.848, 14.151, r + 0.319, r * 0.969 + 0.347, 0.244, 0.424, duplicate(warm), false, 27);
    } else {
      for (let z of [1.716, 6.034, 11.36]) {
        set(x, y - 0.279, z, z + 3.117, w * 0.732, 3);
      }
    }
    if (tip) {
      quarryGable(x, y - 0.286, w + 0.32, 14.699, top - 0.239, top + w * 0.456, duplicate(shade));
      for (let j = -1; j <= 1; j++) {
        quarryWindow(x + j * 0.967, y - 0.353, top + 0.219, top + 1.246, 0.295, 0.462, 0.134);
      }
      for (let s of [-1, 1]) {
        rod(
          new V(x + w * 0.511 * s, y - 0.476, top - 0.243),
          new V(x, y - 0.476, top + w * 0.467),
          0.178,
          duplicate(accent),
          6,
        );
      }
      finial(x, y - 0.445, top + w * 0.456, 1.073);
    }
  };
  broad(1037.181, 371.316, 0, 17.844, 12.683, true);
  broad(1047.973, 373.703, 0, 17.823, 8.711, true);
  broad(1053.614, 375.311, 0, 17.534, 4.322, false);
  broad(1069.279, 373.346, 0, 17.876, 9.81, true);
  B(1043.289, 371.141, 0.054, 1056.049, 376.932, 6.772, duplicate(shade));
  blocks(1043.27, 1056.09, 371.123, 0.218, 6.771, 0x965e48, 177, 0.327);
  B(1042.914, 370.361, 6.703, 1056.201, 375.69, 7.351, duplicate(accent));
  B(1042.768, 370.226, 7.298, 1056.109, 373.84, 7.616, duplicate(pale));
  B(1043.122, 371.084, 7.249, 1056.41, 375.88, 19.776, duplicate(warm));
  blocks(1043.121, 1056.24, 371.061, 7.396, 19.738, 0xaf916d, 138, 0.289);
  for (let s of [-1, 1]) {
    set(1049.468 + s * 2.752, 370.93, 8.012, 10.793, 4.44, 3);
  }
  quarryWindow(1049.41, 370.969, 11.776, 14.386, 4.206, 3.613, 0.361);
  quarryBand(1049.41, 370.278, 14.386, 4.677, 4.071, 0.297, 0.647, duplicate(warm));
  for (let i = -1; i <= 1; i++) {
    mullion(1049.41 + i * 2.103, 370.413, 11.592, 17.864 - Math.abs(i) * 0.55, 0.124, duplicate(pale));
  }
  B(1044.898, 370.375, 14.232, 1053.986, 371.037, 14.53, duplicate(warm));
  B(1043.332, 370.531, 19.389, 1056.114, 371.235, 19.717, duplicate(accent));
  quarryGable(1049.473, 370.887, 12.651, 12.414, 19.633, 24.241, duplicate(warm));
  for (let k = -1; k <= 1; k++) {
    quarryWindow(1049.471 + k * 1.331, 370.687, 20.227, 21.154, 0.422, 0.573, 0.092);
  }
  finial(1049.451, 370.773, 24.169, 1.135);
  for (let j of [-1, 1]) {
    let x = 1050.08 + j * 1.24;
    B(x - 1.026, 370.773, 0.527, x + 1.026, 371.056, 3.983, metal);
    for (let i = -1; i < 2; i++) {
      B(x + i * 0.572 - 0.246, 370.761, 1.716, x + i * 0.572 + 0.238, 370.83, 3.744, duplicate(glass));
      for (let k = 0; k < 2; k++) {
        B(
          x + i * 0.572 - 0.224,
          370.714,
          0.782 + k * 0.434,
          x + i * 0.572 + 0.21,
          370.778,
          1.109 + k * 0.434,
          duplicate(shade),
        );
      }
    }
    B(x - j * 0.817, 370.634, 1.114, x - j * 0.758, 370.829, 1.762, new M(0xb99861, 0.447));
    B(x - 1.023, 370.715, 2.691, x + 1.017, 370.849, 2.822, metal);
  }
  quarryWindow(1050.08, 371.029, 0.626, 3.25, 2.77, 2.784, 0.379, false, 2);
  for (let k = 0; k < 4; k++) {
    quarryBand(
      1050.08,
      370.651 - k * 0.12,
      3.25,
      2.891 + 0.201 * k,
      2.914 + 0.201 * k,
      0.221,
      0.532,
      duplicate(k & 1 ? accent : warm),
      false,
      27,
    );
  }
  for (let s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      mullion(1050.08 + s * (2.903 + 0.257 * j), 370.517 - 0.112 * j, 0.218, 3.228, 0.128, duplicate(accent));
    }
    let a = new V(1050.08 + s * 2.432, 367.267, 1.219),
      b = new V(a.x, 370.624, 1.694);
    rod(a.clone(), b.clone(), 0.044, duplicate(quarryLead), 7);
    for (let j = 0; j <= 10; j++) {
      let p = a.add(b.sub(a).scale(j * 0.1));
      rod(p.clone(), p.sub(Z.scale(1.129)), 0.017, duplicate(quarryLead), 6);
    }
  }
  for (let i = 0; i < 6; i++) {
    B(1047.356, 367.324 + i * 0.511, 0.157, 1052.719, 367.841 + i * 0.511, 0.208 + 0.058 * i, duplicate(soft));
  }
  label('Victoria College', new V(1050.06, 370.316, 7.127), X.clone(), 4.614, 0.283, 0.026, new M(0xd9c49d));
  let tower = (root, scale, east) => {
    place(root.clone(), X.clone(), () => {
      let w = 4.407 * scale,
        h = east ? 24.07 : 22.831;
      B(-w, -0.356, 0.042, w, 8.797, h, duplicate(shade));
      blocks(-w, w, -0.362, 0.41, h, 0xa07c61, 71, 0.291);
      for (let z of [1.741, 5.312, 10.413, 17.747, h - 0.179]) {
        B(-w - 0.18, -0.667, z, w + 0.18, 8.966, z + 0.294, duplicate(warm));
      }
      set(0, -0.392, 2.344, 4.818, w * 1.286, 3);
      set(0, -0.421, 6.36, 9.865, w * 1.227, 3);
      quarryWindow(0, -0.426, 11.311, 14.861, w * 0.499, 2.357, 0.271);
      B(-w * 0.537, -0.969, 14.155, w * 0.537, -0.602, 14.419, duplicate(warm));
      B(-0.138, -0.911, 11.257, 0.137, -0.644, 16.863, duplicate(pale));
      quarryBand(0, -0.992, 14.861, w * 0.501 + 0.292, 2.681, 0.215, 0.411, duplicate(accent));
      for (let j = -1; j <= 1; j++) {
        quarryWindow(j * 1.312, -0.441, 18.681, 20.412, 0.418, 0.566, 0.156);
      }
      for (let s of [-1, 1]) {
        turret(s * (w - 0.351), -0.692, 5.343, h - 0.214, 0.761 * scale);
      }
      quarryGable(0, -0.682, w * 1.597, 2.48, h - 2.53, h + 1.987, duplicate(warm));
      for (let s of [-1, 1]) {
        rod(new V(s * w * 0.817, -0.887, h - 2.641), new V(0, -0.887, h + 2.064), 0.131, duplicate(pale), 6);
      }
      quarryWindow(0, -0.793, h - 0.941, h + 0.143, 0.391, 0.671, 0.121);
      cone(new V(0, 4.221, h), w * 1.374, east ? 11.463 : 9.124, 8, duplicate(russet));
    });
  };
  tower(new V(1059.373, 371.646, 0), 0.976, true);
  tower(new V(1069.617, 383.472, 0), 0.889, false);
  for (let x of [1030.958, 1043.299, 1056.134, 1073.644]) {
    turret(x, 373.487, 5.137, 17.356, 0.519);
  }
  quarryHip(1052.575, 390.728, 45.103, 30.214, 17.713, 24.165, 7.013, duplicate(roof));
  for (let x of [1036.213, 1047.014, 1065.692, 1071.221]) {
    quarryChimney(x, 381.832, 15.976, 23.713, 2);
  }
  let side = (w, n) => {
    B(0, -0.226, 0.052, w, 0.313, 17.786, duplicate(warm));
    blocks(0, w, -0.23, 0.384, 17.526, 0x97755b, 177 + n, 0.333);
    for (let i = 0; i < n; i++) {
      let x = ((i + 0.5) * w) / n;
      for (let z of [1.692, 6.217, 11.124]) {
        quarryWindow(x, -0.273, z, z + 2.891, 1.149, 1.231, 0.177);
        B(x - 0.059, -0.672, z, x + 0.066, -0.431, z + 4.025, duplicate(pale));
      }
      B(x - w / (2 * n), -0.531, 0.284, x - w / (2 * n) + 0.277, 0.173, 17.681, duplicate(accent));
    }
    for (let z of [1.163, 5.786, 10.483, 16.217, 17.291]) {
      B(-0.11, -0.487, z, w + 0.122, 0.081, z + 0.266, duplicate(warm));
    }
  };
  place(new V(1074.286, 373.734, 0), Y.clone(), () => {
    side(30.832, 7);
  });
  place(new V(1030.386, 405.159, 0), Y.scale(-1), () => {
    side(33.601, 8);
  });
  place(new V(1074.279, 405.573, 0), X.scale(-1), () => {
    side(43.189, 10);
  });
  for (let p of [new V(1051.181, 404.47, 0), new V(1073.29, 387.301, 0)]) {
    pole(p.x, p.y, -0.041, 19.266, 5.781, duplicate(shade), 18);
    cone(p.add(Z.scale(19.261)), 6.213, 8.631, 18, duplicate(roof));
    for (let k = 0; k < 18; k++) {
      let u = polar((k * PI) / 9);
      place(p.add(u.cross(Z).scale(5.717)), u.clone(), () => {
        for (let z of [2.317, 6.891, 11.719]) {
          quarryWindow(0, -0.096, z, z + 2.798, 0.566, 0.736, 0.113);
        }
      });
    }
  }
}
