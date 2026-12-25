import { collegeSide } from './college-side.js';
import { collegiateEntry, southBelfry } from './college-carving.js';
import { hallInterior } from './college-carving-hall.js';
import { group, M } from '../../../engine/geometry/context.js';
import { B, PI, quad, rod, ring, pole } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { place } from './design.js';
import {
  blocks,
  quarryField,
  quarryTrim,
  damp,
  mullion,
  soft,
  quarryWindow,
  quarryLead,
  quarryBand,
  bone,
  quarryHip,
  finial,
  quarryGable,
  quarryChimney,
  quarrySlate,
} from './trail-stone.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { polar } from './botany.js';

// UC south range, clockless Romanesque tower, end pavilions and rotunda.
// Elevation cues: U of T Landmark Project front view and 171 12:40–14:20.
export function universityCollege() {
  group('University College / paired round arches, entry gable and tower');
  let tower = () => {
    let ashlar = new M(0x6a6056, 0.0216);
    let pale = new M(0xb9a98e, 0.0216);
    B(-4.68, -4.65, 4.64, 4.68, 4.65, 30.063, duplicate(ashlar));
    for (let i = 0; i < 4; i++) {
      let a = i * 0.5 * PI;
      place(new V(0, 0, 0), new V(Math.cos(a), Math.sin(a), 0), () => {
        B(-4.74, -4.843, 4.71, 4.74, -4.551, 29.821, duplicate(ashlar));
        blocks(-4.33, 4.33, -4.856, 5.04, 29.61, 0x665b53, 1703 + i, 0.305);
        for (let s of [-1, 1]) {
          let x = 4.196 * s;
          B(x - 0.455, -5.146, 0.025, x + 0.455, -4.01, 29.517, duplicate(quarryField));
          B(x - 0.62, -5.366, 0.02, x + 0.62, -4.411, 1.225, duplicate(quarryTrim));
          for (let z of [1.237, 8.322, 14.255, 18.887, 26.115, 28.51, 29.573]) {
            B(x - 0.56, -5.253, z, x + 0.56, -4.578, z + 0.221, duplicate(pale));
            B(x - 0.494, -5.216, z + 0.23, x + 0.494, -4.72, z + 0.335, duplicate(damp));
          }
          mullion(x, -5.164, 19.26, 26.037, 0.108, duplicate(soft));
        }
        for (let j = -1; j <= 1; ++j) {
          let x = j * 1.839;
          quarryWindow(x, -4.927, 20.383, 23.325, 0.66, 1.023, 0.191, false, 0);
          for (let k = 0; k < 9; k++) {
            B(x - 0.59, -5.15, 20.472 + k * 0.317, x + 0.59, -5.037, 20.57 + k * 0.317, duplicate(quarryLead));
          }
          quarryBand(x, -5.32, 23.325, 0.905, 1.27, 0.105, 0.27, duplicate(bone));
        }
        for (let j = -2; j <= 2; j++) {
          quarryWindow(j * 1.184, -4.932, 16.17, 17.282, 0.378, 0.435, 0.103);
        }
        if (i === 0) southBelfry();
        else
          for (let j = -1; j <= 1; j++) {
            quarryWindow(j * 1.737, -4.951, 10.04, 11.397, 0.658, 0.756, 0.122);
          }
        quarryBand(0, -5.431, 10.418, 2.874, 2.848, 0.279, 0.612, duplicate(bone));
        quarryBand(0, -5.331, 10.418, 3.179, 3.125, 0.158, 0.483, duplicate(damp));
        for (let top of [14.331, 18.817, 24.913, 27.693, 28.573, 29.873]) {
          B(-4.61, -5.081, top - 0.101, 4.61, -4.737, top + 0.099, duplicate(quarryTrim));
          B(-4.565, -5.128, top + 0.09, 4.565, -4.717, top + 0.151, duplicate(pale));
        }
        for (let j = -7; j <= 7; j++) {
          let x = j * 0.481;
          B(x - 0.117, -5.131, 27.255, x + 0.117, -4.825, 27.76, duplicate(soft));
          B(x - 0.139, -5.212, 27.564, x + 0.139, -4.873, 27.718, duplicate(pale));
          B(x - 0.109, -5.121, 15.18, x + 0.109, -4.775, 15.529, duplicate(bone));
        }
        B(-4.46, -4.93, 29.981, 4.46, -4.58, 30.793, duplicate(quarryField));
        B(-4.565, -5.072, 30.65, 4.565, -4.511, 30.898, quarryTrim);
        B(-4.573, -5.113, 30.9, 4.573, -4.503, 30.965, quarryLead);
      });
    }
    // Broad, bracketed parapet around a recessed low, lead-covered roof.
    // The previous 7 m spire obscured the four flat corner caps.
    B(-4.54, -4.56, 30.018, 4.541, 4.56, 30.492, quarryLead);
    for (let x of [-4.135, 4.135])
      for (let y of [-4.135, 4.135]) {
        B(x - 0.785, y - 0.772, 29.249, x + 0.785, y + 0.772, 31.096, quarryField);
        B(x - 0.836, y - 0.805, 30.838, x + 0.836, y + 0.805, 31.236, quarryTrim);
        B(x - 0.838, y - 0.833, 31.24, x + 0.838, y + 0.833, 31.33, quarryLead);
      }
  };
  place(new V(641.72, 5.124, 0), X.clone(), tower);
  place(new V(641.72, 0.237, 0), X.clone(), () => {
    for (let s of [-1, 1]) {
      let x = s * 3.46;
      B(x - 0.823, -2.42, 0.026, x + 0.823, 1.511, 6.971, duplicate(quarryField));
      B(x - 0.897, -2.567, 0.023, x + 0.897, 0.479, 0.679, duplicate(quarryTrim));
      B(x - 0.899, -2.566, 3.256, x + 0.899, 0.039, 3.454, duplicate(bone));
    }
    collegiateEntry();
    B(-4.211, -2.415, 6.451, 4.211, 0.316, 6.956, duplicate(quarryField));
    quarryGable(0, -2.45, 8.809, 3.492, 6.804, 10.873, duplicate(quarryTrim));
    for (let k = 0; k < 24; k++) {
      let point = (k) => {
        let a = (k * PI) / 24;
        return new V(3.317 * Math.cos(a), -2.428, 3.372 + 3.442 * Math.sin(a));
      };
      let a = point(k),
        b = point(k + 1),
        c = b.clone(),
        d = a.clone();
      c.z = d.z = 6.924;
      quad(a.clone(), d.clone(), c.clone(), b.clone(), duplicate(quarryField));
    }
    finial(0, -2.402, 10.891, 1.209);
  });
  hallInterior();
  collegeSide();
  let wing = (a, b, y, y2, n, end) => {
    let v = new V(b - a, y2 - y, 0).unit();
    let w = Math.hypot(y2 - y, b - a);
    place(new V(a, y - 0.123, 0), v.clone(), () => {
      let h = end ? 16.132 : 14.337;
      B(0, -0.019, -0.144, w, 0.317, h, duplicate(quarryField));
      blocks(0.01, w - 0.01, -0.025, 0.02, h - 0.226, 0x605850, Math.trunc(a * 48), 0.273);
      B(-0.025, -0.249, 0.015, w + 0.037, 0.109, 0.795, duplicate(soft));
      for (let z of [0.841, 3.381, 8.455, 13.138]) {
        B(0, -0.201, z, w, 0.14, z + 0.121, duplicate(soft));
        B(0, -0.227, z + 0.129, w, 0.131, z + 0.186, duplicate(quarryTrim));
      }
      let stride = w / n;
      for (let i = 0; i < n; i++) {
        let x = (i + 0.5) * stride,
          r = Math.min(0.833, 0.211 * stride);
        for (let j of [-1, 1]) {
          let a = x + j * r * 1.142;
          quarryWindow(a, -0.109, 9.021, 11.778, r * 0.841, r * 0.958, 0.093);
          quarryWindow(a, -0.111, 4.216, 5.281, r * 0.816, r * 0.886, 0.137);
          if (r > 0.657 && !(n === 6 && y === 3.673 && ((i === 4 && j > 0) || (i === 5 && j < 0)))) {
            quarryWindow(a, -0.112, 1.46, 2.573, r * 0.69, 0.282, 0.112, false, 1);
          }
        }
        quarryBand(x, -0.439, 5.252, 2.065 * r, 2.427, 0.22, 0.429, duplicate(bone));
        quarryBand(x, -0.397, 5.252, 2.065 * r + 0.226, 2.644, 0.161, 0.311, duplicate(soft));
        mullion(x, -0.413, 4.067, 5.34, 0.083);
        mullion(x, -0.408, 8.973, 11.811, 0.083);
        for (let j of [-1, 1]) {
          mullion(x + j * r * 2.1, -0.389, 3.802, 5.288, 0.103, duplicate(soft));
        }
        ring(new V(x, -0.307, 6.978), X.clone(), Z.clone(), 0.263, 0.063, duplicate(bone), 12);
        if (i) {
          B(
            stride * i - 0.132,
            -0.342,
            n === 6 && y === 3.673 && i === 5 ? 3.666 : 0.224,
            stride * i + 0.132,
            0.017,
            h - 0.323,
            duplicate(damp),
          );
          B(stride * i - 0.181, -0.403, 8.461, stride * i + 0.181, 0.041, 8.689, duplicate(bone));
        }
      }
      for (let j = 0, N = Math.trunc(Math.round(w / 0.417)); j < N; j++) {
        let x = ((j + 0.5) * w) / N;
        B(x - 0.104, -0.349, h - 0.833, x + 0.104, 0.114, h - 0.211, duplicate(soft));
        B(x - 0.133, -0.406, h - 0.465, x + 0.133, -0.196, h - 0.188, duplicate(quarryTrim));
      }
      B(-0.086, -0.458, h - 0.272, w + 0.092, 0.077, h - 0.072, duplicate(quarryTrim));
      B(-0.171, -0.405, h - 0.084, w + 0.168, 12.4, h + 0.081, duplicate(quarryLead));
      if (end) {
        B(0.018, 0.051, 13.87, w - 0.016, 12.116, h + 0.01, duplicate(quarryField));
        quarryHip(w * 0.5, 5.944, w + 0.37, 12.66, h + 0.149, h + 6.193, 3.043);
        for (let i = 0; i < 2; i++) {
          let x = 0.933 + i * (w - 1.866);
          finial(x, 2.38, h + 3.151, 1.382);
        }
        quarryGable(w * 0.5, -0.266, w * 0.651, 5.055, h, 21.452, duplicate(soft));
        quarryWindow(w * 0.5, -0.373, h + 0.591, h + 1.812, 0.743, 1.091, 0.201);
      } else {
        quarryHip(w * 0.5, 6.7, w + 0.073, 14.18, h + 0.157, h + 5.677, 0.451);
      }
    });
  };
  wing(596.46, 609.78, 1.11, 1.241, 3, true);
  wing(609.62, 631.54, 5.16, 5.34, 5, false);
  wing(631.41, 637.11, 2.21, 2.24, 1, false);
  wing(646.44, 650.97, 1.41, 1.52, 1, false);
  wing(650.87, 675.07, 3.673, 3.846, 6, false);
  wing(675.01, 687.17, 1.876, 1.954, 3, true);
  for (let x of [611.955, 613.989, 668.317, 670.317]) {
    quarryChimney(x, 9.926, 19.381, 23.502, 3);
  }
  for (let x of [600.41, 606.08, 677.71, 684.04]) {
    quarryChimney(x, 12.18, 15.186, 22.832, 3);
  }
  group('University College / west rotunda and stone lancet towers');
  let turret = (x, y, r, base, top) => {
    pole(x, y, base - 0.54, top, r, duplicate(quarryField), 12);
    for (let z of [base + 1, top - 3.477, top - 0.537, top - 0.176]) {
      pole(x, y, z, z + 0.195, r + 0.158, duplicate(quarryTrim), 12);
    }
    for (let i = 0; i < 12; i += 2) {
      let v = polar((i * PI) / 6),
        n = v.cross(Z);
      place(new V(x, y, 0).add(n.scale(r)), v.clone(), () => {
        quarryWindow(0, -0.07, top - 3.17, top - 1.907, r * 0.242, r * 0.26, 0.105);
      });
    }
    rod(new V(x, y, top), new V(x, y, top + 2.562 * r), r + 0.21, duplicate(quarrySlate), 12, 0.041);
    finial(x, y, top + 2.562 * r, 1.624);
  };
  turret(685.822, 15.743, 3.51, 12, 21.728);
  turret(681.001, 48.78, 4.766, 13.72, 23.761);
  turret(594.575, -2.694, 2.722, 10.102, 20.884);
  let c = new V(578.58, -1.488, 0);
  pole(c.x, c.y, -0.179, 13.595, 8.777, duplicate(quarryField), 32);
  for (let z of [1.303, 7.249, 12.951, 13.483]) {
    pole(c.x, c.y, z, z + 0.228, 8.931, duplicate(quarryTrim), 32);
  }
  for (let k = 0; k < 20; k++) {
    let u = polar((k * 2 * PI) / 20),
      n = u.cross(Z);
    place(c.add(n.scale(8.732)), u.clone(), () => {
      for (let s of [-1, 1]) {
        quarryWindow(s * 0.581, -0.098, 8.257, 10.473, 0.44, 0.621, 0.112);
      }
      quarryBand(0, -0.382, 10.44, 1.183, 1.752, 0.147, 0.286, duplicate(soft));
      mullion(0, -0.395, 8.147, 10.485, 0.076);
      B(-1.446, -0.203, -0.14, -1.289, 0.12, 13.502, duplicate(soft));
    });
  }
  rod(c.add(Z.scale(13.62)), c.add(Z.scale(18.389)), 9.115, duplicate(quarrySlate), 32, 3.682);
  pole(c.x, c.y, 18.19, 19.441, 3.58, duplicate(soft), 20);
  rod(c.add(Z.scale(19.416)), c.add(Z.scale(21.62)), 3.817, duplicate(quarryLead), 20, 0.243);
  finial(c.x, c.y, 21.432, 1.55);
  place(new V(686.12, 43.855, 0), Y.clone(), () => {
    quarryHip(0, 9.1, 54.811, 17.69, 14.427, 21.215, 5.1);
  });
  place(new V(603.67, 45.43, 0), Y.clone(), () => {
    quarryHip(0, 5.76, 57.355, 12.606, 14.44, 20.244, 3.112);
  });
  quarryHip(637.81, 76.021, 57.434, 23.722, 14.22, 20.943, 4.81);
}
