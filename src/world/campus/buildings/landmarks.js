import { M, group, block } from '../../../engine/geometry/context.js';
import { Z, X } from '../../../simulation/campus/coordinates.js';
import { rod, B, pole, steel, white, iron2 } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';

import { place, label } from './design.js';

import { northFacade, banks } from './heritage.js';
import { platformFinish } from './campus-detail-stop.js';
import { offcut } from './debris.js';
import { eastWing } from './heritage-wings.js';

export const southStone = new M(0xc7b393, 0.0216);

export const southPale = new M(0xd9c9ab, 0.0216);

export const southBuff = new M(0xb3a083, 0.0216);

export const southSlate = new M(0x48505a, 0.22);

export const brass = new M(0x917049, 0.62);

export const chrome = new M(0xb3b1a9, 0.63);

export function rail(root, far, along) {
  let u = root.add(Z.scale(0.94)),
    b = far.add(Z.scale(0.94));
  for (let i = 0; i <= 4; i++) {
    let a = root.add(far.sub(root).scale(0.25 * i));
    rod(a.sub(Z.scale(0.083)), a.add(Z.scale(0.94)), 0.027, duplicate(chrome), 7);
  }
  for (let z of [0, -0.32]) {
    rod(u.add(Z.scale(z)).sub(along.scale(0.22)), b.add(Z.scale(z)).add(along.scale(0.22)), 0.033, duplicate(chrome));
  }
}

export function southNorth() {
  northFacade();
  banks();
}

export function southDetails() {
  group('College & Spadina / streetcar stop, loading court & lane');
  for (let s of [1, -1]) {
    let x = 146.316 + s * 4.508,
      y = -386.65 + s * 31.78;
    B(x - 0.95, y - 15.41, 0.024, x + 0.95, y + 15.41, 0.189, new M(0xb2aaa1, 0.0214));
    platformFinish(x, y, s);
    pole(x, y - 9.29, 0.182, 3.743, 0.061, new M(steel));
    B(x - 0.649, y - 9.367, 2.611, x + 0.649, y - 9.211, 3.74, new M(0xac2027));
    for (let q of [1, -1]) {
      label('510 SPADINA', new V(x, y - 9.29 - q * 0.083, 3.182), X.scale(q), 1.114, 0.184, 0.025, new M(white));
    }
    block(x + 0.754 * s - 0.034, y - 14, x + 0.754 * s + 0.034, y + 14);
  }
  let dock = (x, y, extension, width, large) => {
    place(new V(x, y, 0), new V(-0.999967, 0.008108, 0), () => {
      let r = width * 0.5;
      let paint = new M(large ? 0x747672 : 0x56635f, 0.0219),
        edge = new M(0x323437, 0.0219),
        caution = new M(0xd4a246, 0.0219);
      B(-r - 0.122, -0.124, 0.047, r + 0.119, 0.23, 3.2, duplicate(edge));
      for (let i = 0; i < 22; i++) {
        let z = 0.205 + i * 0.129;
        B(-r, -0.146, z, r, -0.101, z + 0.118, paint);
        B(-r, -0.155, z, r, -0.127, z + 0.012, new M(0x52555a));
        if (i % 4 == 0) {
          for (let s of [-1, 1]) {
            B(s * r * 0.677 - 0.065, -0.186, z - 0.086, s * r * 0.677 + 0.065, -0.146, z + 0.104, new M(0x747268));
            rod(new V(s * r * 0.677, -0.186, z), new V(s * r * 0.677, -0.204, z), 0.018, new M(steel), 6);
          }
        }
      }
      for (let s of [-1, 1]) {
        B(s * r - 0.074, -0.215, 0.108, s * r + 0.074, 0.115, 3.103, duplicate(edge));
        B(s * r - 0.099, -0.188, 0.117, s * r + 0.099, 0.057, 0.72, new M(0x55534c));
        B(s * 0.528 - 0.113, -0.199, 0.639, s * 0.528 + 0.113, -0.143, 0.711, duplicate(edge));
        let a = s * (r + 0.202);
        pole(a, -0.523, 0.108, 1.024, 0.071, duplicate(caution), 10);
        pole(a, -0.523, 0.149, 0.204, 0.127, new M(0x5b5c57), 10);
        for (let z of [0.681, 0.829]) {
          pole(a, -0.523, z, z + 0.06, 0.072, duplicate(edge), 10);
        }
        if (extension > 6) {
          B(a - 0.077, -extension, 0.016, a + 0.083, -0.651, 0.159, new M(0x8f8b82, 0.0214));
          for (let k = 1; k < extension - 1; k += 2.711) {
            B(a - 0.071, -k, 0.157, a + 0.08, -k + 0.043, 0.163, duplicate(caution));
          }
        }
      }
      B(-r - 0.21, -0.687, 3.014, r + 0.212, 0.13, 3.167, duplicate(edge));
      B(-r - 0.21, -0.703, 3.152, r + 0.212, 0.085, 3.204, new M(0x77746d));
      B(-0.361, -0.495, 2.986, 0.361, -0.384, 3.017, new M(0xf5deaf, 1.443));
      B(-r - 0.15, -extension, -0.134, r + 0.153, -0.121, 0.143, new M(0x89857e, 0.0214));
      for (let k = 0.713; k < extension - 0.17; k += 1.417) {
        B(-r - 0.13, -k, 0.137, r + 0.133, -k + 0.017, 0.146, new M(0x605e58));
      }
      for (let k = -r; k < r; k += 0.103) {
        B(k, -0.423, 0.144, k + 0.068, -0.271, 0.151, new M(0x424446));
      }
      let a = r + 0.29;
      B(a - 0.141, -0.299, 1.45, a + 0.141, 0.017, 1.82, new M(0x727473));
      B(a - 0.124, -0.31, 1.534, a + 0.124, -0.264, 1.714, new M(0x313433));
      pole(a, -0.116, 1.64, 3.341, 0.022, new M(steel), 7);
    });
    for (let s of [-1, 1]) {
      block(x + s * (width * 0.5 + 0.201) - 0.081, y + 0.418, x + s * (width * 0.5 + 0.201) + 0.081, y + 0.604);
    }
  };
  dock(171.484, -345.152, 2.3, 3.21, true);
  dock(180.1, -345.21, 2.36, 3.04, false);
  dock(189.12, -360.07, 15.56, 3.648, true);
  dock(195.19, -360.121, 15.623, 3.164, false);
  B(185.943, -360.081, -0.089, 199.126, -344.467, 0.139, new M(0x686765, 0.0213));
  B(199.027, -360.067, 0.026, 199.225, -344.33, 0.356, new M(0x908d86, 0.0214));
  for (let i = 0; i < 6; i++) {
    pole(199.12, -359.74 + i * 3.018, 0.21, 1.943, 0.062, new M(steel), 8);
    if (i < 5) {
      for (let z of [0.384, 1.881]) {
        rod(new V(199.12, -359.74 + i * 3.018, z), new V(199.12, -356.722 + i * 3.018, z), 0.043, new M(steel), 6);
      }
      for (let k = 0; k < 21; k++) {
        pole(199.123, -359.66 + i * 3.018 + k * 0.141, 0.351, 1.92, 0.013, new M(iron2), 5);
      }
    }
  }
  block(199.04, -360.1, 199.219, -344.383);
  for (let x of [172.133, 177.294, 193.915]) {
    for (let s of [1, -1]) {
      let a = x + 0.489 * s,
        y = x > 186 ? -345.223 : -344.103;
      B(a - 0.23, y - 0.241, 0.133, a + 0.241, y + 0.248, 0.314, new M(0x61554a));
      for (let k = 0; k < 4; k++) {
        B(a - 0.199, y + 0.197, 0.152 + k * 0.04, a + 0.187, y + 0.268, 0.171 + k * 0.04, new M(0x837261));
      }
    }
  }
  for (let j = 0; j < 7; j++) {
    let x = 168.994 + j * 4.62,
      y = -336.06 - 0.026 * (x - 168);
    let color = [0x45443e, 0x264937, 0x3b5462][j % 3];
    B(x - 0.64, y - 0.44, 0.292, x + 0.64, y + 0.44, 1.36, new M(color));
    for (let u of [-0.53, 0.53]) {
      for (let v of [-0.324, 0.324]) {
        pole(x + u, y + v, 0.147, 0.293, 0.066, new M(iron2), 6);
      }
    }
    B(x - 0.73, y - 0.51, 1.344, x + 0.73, y + 0.51, 1.465, new M(0x323435));
    for (let t of [-0.37, 0.37]) {
      B(x + t - 0.101, y - 0.484, 1.14, x + t + 0.104, y - 0.459, 1.201, new M(0xe2bb5b));
    }
    block(x - 0.65, y - 0.44, x + 0.65, y + 0.44);
    for (let i = 0; i < 21; i++) {
      offcut(new V(x + 0.651 * Math.cos(i), y - 0.497 - 0.337 * Math.sin(i), 0.164), (349 * i + j) >>> 0);
    }
  }
  for (let j = 0; j < 178; j++) {
    let x = 162.3 + 0.25 * j;
    B(
      x,
      -335.58 - 0.0256 * (x - 162),
      -0.065,
      x + 0.233,
      -335.465 - 0.0256 * (x - 162),
      1.927 + 0.042 * Math.sin(j),
      new M(j % 3 ? 0x886845 : 0x715a43),
    );
  }
}

export function sideWings() {
  eastWing();
}

export { koffler } from './koffler.js';

export { daniels } from './daniels.js';
