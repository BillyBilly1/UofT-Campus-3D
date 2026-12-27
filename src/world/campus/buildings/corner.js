import { inscription } from './bloor/detail.js';
import { group, M, block } from '../../../engine/geometry/context.js';
import { B, face, pole, rod, quad } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { label, emitter, place } from './design.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { glazing, shopPane } from './interiors.js';
import { curtain } from './portals.js';

// Street reference 2026-04. The two faces share a corner entrance and one floor.
// All brackets, lettering, product rows and small cases have real depth.
export function shops264() {
  group('455 Spadina / College, recessed corner, convenience shop and cafes');
  B(163.21, -379.941, -0.108, 167.711, -345.098, 0.161, new M(0xaba8a0, 0.0214));
  for (let i = 0; i < 19; i++) {
    B(163.232, -379.491 + 1.849 * i, 0.15, i ? 167.526 : 166.647, -379.476 + 1.849 * i, 0.163, new M(0x77716b));
  }
  B(166.65, -380.71, -0.158, 198.69, -378.12, 0.163, new M(0xaaa59d, 0.0214));
  for (let j = 0; j < 17; j++) {
    B(167.522 + j * 1.873, -380.712, 0.161, 167.537 + j * 1.873, -378.59, 0.165, new M(0x756e69));
  }
  let green = new M(0x136448, 0.0219),
    white = new M(0xf2efe4, -1.42),
    orange = new M(0xf27523, -1.42),
    scarlet = new M(0xcc2729, -1.42);
  let steel = new M(0xb3b5ae, 0.48),
    gold = new M(0xa48759, 0.43),
    sand = new M(0xd0b373, 0.0214),
    base = new M(0x92816e, 0.0216);
  let iron = new M(0x303233, 0.0219),
    cedar = new M(0x6d452b, 0.0218),
    coal = new M(0x4b4745, 0.0216);
  let lamp = new M(0xffecc2, 1.67),
    chalk = new M(0xe7ded2, -1.42);
  let seven = (x, y, z, r) => {
    B(x - r * 0.496, y - 0.019, z - r * 0.477, x + r * 0.496, y + 0.034, z + r * 0.491, duplicate(white));
    label('7', new V(x, y - 0.031, z - 0.006), X.clone(), r * 0.719, r * 0.865, 0.033, duplicate(scarlet));
    B(x - r * 0.354, y - 0.069, z + r * 0.274, x + r * 0.024, y - 0.05, z + r * 0.441, duplicate(orange));
    B(x - r * 0.436, y - 0.099, z - r * 0.209, x + r * 0.436, y - 0.062, z - r * 0.004, duplicate(white));
    label('ELEVEN', new V(x, y - 0.106, z - 0.109), X.clone(), r * 0.819, r * 0.139, 0.024, duplicate(green));
  };
  let strip = (end, logo) => {
    B(-0.224, -0.425, 3.111, end, 0.29, 4.151, duplicate(green));
    B(-0.222, -0.439, 3.198, end, -0.419, 3.927, duplicate(white));
    for (let k = 0; k < 3; k++) {
      B(
        -0.219,
        -0.464,
        3.231 + k * 0.254,
        end,
        -0.427,
        3.372 + k * 0.254,
        duplicate(k == 0 ? scarlet : k == 1 ? green : orange),
      );
    }
    B(-0.219, -0.497, 4.112, end, -0.208, 4.172, new M(0x406c50));
    B(-0.218, -0.486, 3.091, end, -0.071, 3.147, new M(0x344e39));
    for (let x = 1.608; x < end; x += 1.623) {
      B(x, -0.472, 3.114, x + 0.009, -0.436, 4.129, new M(0x6c776c));
    }
    seven(logo, -0.485, 3.603, 0.956);
  };
  let store = (x, end, west) => {
    let w = end - x;
    B(x, 2.698, 0.136, end, 2.739, 3.238, new M(0x836e57, -1.42));
    B(x, -0.009, 0.061, end, 2.719, 0.175, new M(0x9f9385, 0.36));
    B(x, -0.127, 2.479, end, 2.707, 3.222, duplicate(sand));
    B(x, -0.159, 0.025, end, 0.328, 0.584, duplicate(base));
    B(x, -0.14, 0.47, x + 0.588, 0.36, 2.593, duplicate(sand));
    B(end - 0.416, -0.14, 0.47, end, 0.491, 2.592, duplicate(sand));
    for (let z of [0.534, 2.427]) {
      B(x + 0.537, -0.166, z, end - 0.369, 0.19, z + 0.071, duplicate(steel));
    }
    let panes = Math.max(2, Math.trunc((w - 0.83) / 1.522));
    let d = (w - 1.004) / panes;
    for (let i = 0; i < panes; i++) {
      let a = x + 0.588 + d * i,
        b = a + d;
      face(new V(a, 0.026, 0.566), X.scale(d), Z.scale(1.876), glazing(shopPane));
      B(a - 0.031, -0.069, 0.551, a + 0.031, 0.104, 2.471, duplicate(steel));
      if (i == panes - 1) {
        B(b - 0.026, -0.069, 0.551, b + 0.029, 0.104, 2.471, duplicate(steel));
      }
      B(a + 0.047, 0.428, 2.358, b - 0.049, 0.537, 2.408, duplicate(lamp));
      if (i % 2 == 0) {
        emitter(new V((a + b) * 0.5, -0.453, 2.274), 6.94, 6.25, 0xffdfa9, 2);
      }
      B(a + 0.048, 1.904, 2.354, b - 0.049, 2.02, 2.395, duplicate(lamp));
      if(west){
        B(a+0.025,-0.033,0.568,b-0.029,-0.005,1.156,new M(0xcccfcf,0.39));
        for(const [offset,color] of [[0,scarlet],[0.078,green],[0.152,orange]])
          B(a+0.025,-0.046,1.194+offset,b-0.023,-0.034,1.238+offset,color);
      }
      if (i + 1 == panes && west) {
        B(a + 0.081, 0.363, 0.497, b - 0.034, 0.514, 2.367, new M(0xbbad9f));
        for (let j = 0; j < 23; j++) {
          B(a + 0.09, 0.326, 0.528 + j * 0.078, b - 0.048, 0.364, 0.541 + j * 0.078, new M(0x827668));
        }
        continue;
      }
      let depth = i % 3 ? 0.301 : 0.782;
      B(a + 0.087, depth + 0.486, 0.376, b - 0.027, depth + 0.516, 2.124, new M(0x504d4c));
      for (let k = 0; k < 5; k++) {
        let z = 0.567 + 0.307 * k;
        B(a + 0.056, depth, z, b - 0.031, depth + 0.579, z + 0.053, new M(0x9b9892));
        B(a + 0.071, depth - 0.021, z + 0.012, b - 0.036, depth, z + 0.044, new M(0xc8bd9b));
        let count = Math.trunc(d / 0.143);
        for (let e = 0; e < count; e++) {
          let m = a + 0.144 + ((d - 0.225) * e) / count;
          let col = [0x9c2e26, 0x3b5c7a, 0x4e6842, 0xb68851, 0xdfad40, 0x377176, 0x633f2b, 0xb3a878, 0xac4f22][
            (i * 31 + Math.trunc(e / 3) + 5 * k) % 9
          ];
          if ((i + k) % 3) {
            let top = z + 0.201 + (k % 3) * 0.03;
            B(m - 0.054, depth + 0.074, z + 0.052, m + 0.054, depth + 0.214, top, new M(col, -1.411));
            B(m - 0.048, depth + 0.071, top - 0.058, m + 0.048, depth + 0.078, top - 0.037, new M(0xe1d5ac));
            B(m - 0.051, depth + 0.086, top, m + 0.051, depth + 0.194, top + 0.011, new M(0xb99561, 0.12));
            B(m - 0.038, depth + 0.068, top - 0.114, m + 0.021, depth + 0.075, top - 0.097, new M(0xdec08d));
          } else {
            pole(m, depth + 0.083, z + 0.052, z + 0.218, 0.04, new M(col, -1.41), 7);
            pole(m, depth + 0.083, z + 0.218, z + 0.267, 0.022, new M(0xd5cbb2), 6);
            pole(m, depth + 0.083, z + 0.116, z + 0.168, 0.041, new M(0xdec6a4), 7);
          }
          if (e % 3 == 0) {
            B(m - 0.047, depth - 0.034, z + 0.003, m + 0.052, depth - 0.017, z + 0.047, new M(0xf1e6ce));
            B(m - 0.032, depth - 0.038, z + 0.021, m + 0.027, depth - 0.033, z + 0.035, new M(0x683e27));
          }
        }
      }
    }
  };
  let cafe = (a, b, name, wall, sign, awning) => {
    let c = (a + b) * 0.5,
      width = b - a;
    let check = name === 'POUTINERIE',
      coffee = name === 'Tim Hortons',
      grill = name === 'Jerk King';
    B(a, 2.711, 0.078, b, 2.99, 3.979, new M(0x745143, -1.42));
    B(a, -0.207, 0.037, b, 2.869, 0.171, duplicate(base));
    B(a, -0.086, 2.537, b, 2.735, 4.083, duplicate(wall));
    B(a, -0.12, 0.09, a + 0.347, 2.83, 2.561, duplicate(wall));
    B(b - 0.241, -0.12, 0.127, b, 2.837, 2.562, duplicate(wall));
    B(a, -0.186, 4.026, b, 0.04, 4.118, duplicate(base));
    let cut = a + 1.862;
    for (let k = 0; k < 2; k++) {
      curtain(a + 0.347 + k * 0.724, 0.724, 0.351, 0.168, 2.532, duplicate(steel), true, k == 0);
    }
    B(cut - 0.073, -0.161, 0.167, cut + 0.079, 2.672, 2.552, duplicate(wall));
    B(cut, -0.14, 0.149, b - 0.213, 0.459, 0.54, duplicate(wall));
    let windows = Math.max(2, Math.trunc((b - cut) / 1.435));
    for (let j = 0; j < windows; j++) {
      let d = (b - cut - 0.274) / windows,
        x = cut + d * j;
      face(new V(x, 0.034, 0.528), X.scale(d), Z.scale(2.018), glazing(shopPane));
      B(x - 0.044, -0.071, 0.468, x + 0.043, 0.132, 2.564, duplicate(iron));
      B(x, -0.056, 2.073, x + d, 0.124, 2.127, duplicate(iron));
      B(x + 0.044, -0.02, 2.133, x + d - 0.043, 0.009, 2.491, new M(coffee ? 0x885f3d : 0x575346, 0.219));
      for (let k = 0; k < 5; k++) {
        let p = x + 0.05 + (d - 0.1) * k * 0.2;
        B(p, -0.046, 2.142, p + 0.021, -0.014, 2.492, duplicate(steel));
      }
      B(x + 0.007, -0.223, 0.466, x + d - 0.007, 0.031, 0.554, duplicate(base));
      B(x + 0.044, -0.192, 0.433, x + d - 0.044, 0.08, 0.464, duplicate(iron));
      B(x + 0.041, -0.094, 0.557, x + d - 0.039, 0.041, 0.589, duplicate(steel));
      for (let p of [x + 0.053, x + d - 0.052]) {
        B(p - 0.012, -0.023, 0.551, p + 0.012, 0.073, 2.096, duplicate(steel));
      }
      B(x + 0.073, 0.462, 0.186, x + d - 0.076, 0.546, 1.083, duplicate(cedar));
      B(x + 0.024, 0.382, 1.071, x + d - 0.021, 0.894, 1.124, new M(0xb19466));
      pole(x + 0.342, 0.636, 1.124, 1.274, 0.046, new M(0xcae3d5), 9);
      pole(x + 0.342, 0.636, 1.273, 1.284, 0.051, new M(0xffffff), 9);
      if (j % 2 == 0) {
        let p = x + d * 0.681;
        B(p - 0.178, 0.49, 1.124, p + 0.176, 0.777, 1.157, duplicate(iron));
        for (let k = -1; k <= 1; k++) {
          let u = p + 0.106 * k,
            t = 1.339 + k * 0.045;
          pole(u, 0.62, 1.156, t, 0.044, new M(k == 1 ? 0x954532 : k ? 0x8c743a : 0x44533d, 0.217), 8);
          pole(u, 0.62, t, t + 0.048, 0.028, duplicate(steel), 8);
          pole(u, 0.62, t - 0.093, t - 0.049, 0.0453, new M(0xe1cca4), 8);
        }
      }
      if (j == windows - 1) {
        let m = x + d * 0.535;
        B(m - 0.291, 0.243, 0.542, m + 0.298, 0.433, 0.614, duplicate(iron));
        for (let p of [m - 0.206, m + 0.206]) {
          pole(p, 0.281, 0.609, 1.756, 0.012, duplicate(steel), 6);
        }
        B(m - 0.28, 0.215, 1.241, m + 0.28, 0.273, 1.943, duplicate(cedar));
        B(m - 0.251, 0.205, 1.274, m + 0.251, 0.22, 1.912, new M(0xd1bd92, -1.42));
        B(m - 0.245, 0.193, 1.777, m + 0.245, 0.21, 1.894, duplicate(grill ? scarlet : green));
        for (let k = 0; k < 4; k++) {
          let z = 1.683 - k * 0.109;
          rod(new V(m - 0.183, 0.213, z), new V(m - 0.183, 0.183, z), 0.042, new M(k % 2 ? 0x9b4423 : 0xb6833a), 9);
          B(m - 0.109, 0.197, z + 0.012, m + 0.074, 0.211, z + 0.033, new M(0x4b382a));
          B(m - 0.111, 0.196, z - 0.029, m + 0.116, 0.207, z - 0.013, new M(0x937953));
          B(m + 0.168, 0.194, z + 0.007, m + 0.229, 0.21, z + 0.029, new M(0x6a3020));
        }
      }
      pole(x + 0.532, 1.119, 1.709, 2.589, 0.008, duplicate(iron), 5);
      rod(
        new V(x + 0.532, 1.119, 1.935),
        new V(x + 0.532, 1.119, 1.738),
        0.048,
        duplicate(coffee ? scarlet : gold),
        11,
        0.161,
      );
      pole(x + 0.532, 1.119, 1.714, 1.738, 0.145, duplicate(lamp), 11);
      if (coffee) {
        emitter(new V(x + 0.532, -0.223, 1.739), 5.22, 5.4, 0xff9957, 2);
      }
      B(x + 0.011, 2.483, 1.387, x + d - 0.048, 2.601, 2.129, new M(0x221c19));
      for (let k = 0; k < 4; k++) {
        B(x + 0.146, 2.457, 1.484 + 0.144 * k, x + d - 0.292, 2.49, 1.511 + 0.144 * k, new M(0xcca97a));
      }
      B(x + 0.024, 2.016, 0.19, x + d - 0.02, 2.706, 1.036, duplicate(cedar));
      B(x + 0.006, 1.933, 1.032, x + d - 0.009, 2.655, 1.097, duplicate(steel));
      B(x + 0.061, 1.922, 0.912, x + d - 0.075, 2.27, 0.963, duplicate(lamp));
      for (let k = 0; k < 3; k++) {
        let p = x + 0.199 + k * 0.252;
        pole(p, 2.208, 1.095, 1.303, 0.091, new M(k % 2 ? 0x8e653e : 0x59453b, 0.168), 8);
        pole(p, 2.208, 1.303, 1.328, 0.096, duplicate(steel), 8);
      }
    }
    if (name.length > 0) {
      let w = width - 0.59;
      B(a + 0.119, -0.296, 2.665, b - 0.121, -0.103, 3.935, duplicate(sign));
      B(a + 0.088, -0.386, 3.929, b - 0.096, -0.147, 4.014, duplicate(steel));
      B(a + 0.108, -0.359, 2.634, b - 0.129, -0.129, 2.685, duplicate(iron));
      for (let u of [a + 0.323, b - 0.343]) {
        for (let z of [2.779, 3.819]) {
          rod(new V(u, -0.284, z), new V(u, -0.349, z), 0.016, duplicate(steel), 6);
        }
      }
      for (let u of [a + 1.052, c, b - 1.052]) {
        B(u - 0.092, -0.286, 4.113, u + 0.093, 0.009, 4.305, duplicate(iron));
        rod(new V(u, -0.218, 4.238), new V(u, -0.894, 4.279), 0.027, duplicate(iron), 7);
        rod(new V(u, -0.894, 4.279), new V(u, -0.894, 4.148), 0.027, duplicate(iron), 7);
        rod(new V(u, -0.894, 4.19), new V(u, -0.838, 4.017), 0.063, duplicate(iron), 10, 0.177);
        rod(new V(u, -0.838, 4.017), new V(u, -0.827, 3.989), 0.145, duplicate(lamp), 10);
      }
      if (check) {
        for (let i = 0; i < 22; i++) {
          for (let j = 0; j < 5; j++) {
            let t = a + 0.126 + (i * (width - 0.254)) / 22;
            B(
              t,
              -0.321,
              2.681 + j * 0.247,
              t + (width - 0.254) / 22,
              -0.298,
              2.928 + j * 0.247,
              new M((i + j) % 2 ? 0x72252b : i % 2 ? 0xa62a2d : 0x442026),
            );
          }
        }
        label("Smoke's", new V(c, -0.347, 3.566), X.clone(), w * 0.44, 0.374, 0.044, duplicate(white));
        label(name, new V(c, -0.341, 3.037), X.clone(), w * 0.813, 0.36, 0.055, duplicate(white));
      } else {
        if(grill)inscription('JERK KING',c-w*0.354,-0.326,3.154,w*0.707,0.497,scarlet,0.112);
        else label(
          name,
          new V(c, -0.318, 3.379),
          X.clone(),
          w * 0.879,
          coffee ? 0.823 : 0.591,
          0.109,
          coffee || grill ? new M(0xe4332b, -1.47) : duplicate(white),
        );
        if (grill) {
          inscription('CARIBBEAN GRILL',c-w*0.272,-0.326,2.831,w*0.544,0.174,new M(0x9fbb57));
        }
      }
    }
    if (awning) {
      for (let k = 0; k < 28; k++) {
        let t = a + 0.06 + (k * (width - 0.12)) / 28,
          d = (width - 0.12) / 28;
        let cloth = new M(k % 4 ? 0x921830 : 0xece1d3);
        for (let j = 0; j < 5; j++) {
          let p = (n) => {
            return new V(0, -0.136 - 1.096 * Math.sin(n * 0.298), 2.549 + 0.994 * Math.cos(n * 0.298));
          };
          quad(
            p(j).add(X.scale(t)),
            p(j + 1).add(X.scale(t)),
            p(j + 1).add(X.scale(t + d)),
            p(j).add(X.scale(t + d)),
            duplicate(cloth),
          );
        }
        B(t, -1.238, 2.382, t + d, -1.203, 2.636, duplicate(cloth));
      }
      for (let x of [a + 0.124, b - 0.124]) {
        rod(new V(x, -1.219, 2.495), new V(x, -0.061, 2.245), 0.026, duplicate(iron));
      }
    }
  };
  place(new V(167.49, -378.59, 0), new V(0.9999626, -0.00865, 0), () => {
    strip(14.86, 7.376);
    store(3.713, 14.86, false);
    B(-0.02, -0.016, 2.546, 3.759, 2.574, 3.238, duplicate(sand));
    B(-0.027, -0.039, 0.014, 3.724, 2.472, 0.192, duplicate(base));
    B(0.073, 0.036, 0.11, 0.374, 0.356, 2.751, duplicate(steel));
    B(0.027, 0.066, 2.402, 3.75, 2.582, 2.612, new M(0xe6d8bb));
    for (let i = 0; i < 3; i++) {
      curtain(0.368 + i * 1.116, 1.116, 1.913, 0.192, 2.455, duplicate(steel), i < 2, i == 0);
    }
    B(0.314, 2.679, 0.083, 3.711, 2.774, 2.478, new M(0x5e574b));
    for (let i = 0; i < 3; i++) {
      B(0.588 + i * 1.016, 0.877, 2.356, 1.302 + i * 1.016, 1.016, 2.437, duplicate(lamp));
    }
    inscription('260',1.436,1.751,2.218,0.391,0.163,white);
    cafe(14.86, 20.851, 'Tim Hortons', new M(0x78614f, 0.0216), new M(0x644e40, 0.0218), false);
    cafe(20.851, 31.214, '', new M(0x943f39, 0.0215), duplicate(scarlet), true);
    inscription('KFC',24.82,-1.288,2.599,2.005,0.416,white);
    for(const x of [15.15,17.79,20.47]){
      pole(x,-2.123,0.159,1.113,0.039,steel);
    }
    for(const h of [0.452,1.093])rod(new V(15.15,-2.123,h),new V(20.47,-2.123,h),0.043,steel);
  });
  place(new V(167.49, -378.59, 0), new V(-0.008357, -0.999965, 0), () => {
    B(-10.135, -0.425, 3.111, 0.101, 0.152, 4.151, duplicate(green));
    B(-10.135, -0.438, 3.197, 0.105, -0.418, 3.928, duplicate(white));
    for (let k = 0; k < 3; k++) {
      B(
        -10.135,
        -0.467,
        3.232 + k * 0.254,
        0.101,
        -0.439,
        3.372 + k * 0.254,
        duplicate(k == 0 ? scarlet : k == 1 ? green : orange),
      );
    }
    seven(-5.12, -0.483, 3.601, 0.956);
    store(-10.135, -2.446, true);
    B(-2.513, -0.061, 2.437, 0.063, 0.43, 3.243, duplicate(sand));
    face(new V(-2.458, 1.681, 0.226), X.scale(2.109), Z.scale(2.157), glazing(shopPane));
    B(-2.483, 1.607, 0.18, -2.421, 1.754, 2.591, duplicate(steel));
    B(-2.522, 1.667, 0.041, -0.184, 1.791, 0.313, duplicate(steel));
    cafe(-16.32, -13.5, '', new M(0x72685c, 0.0216), duplicate(green), false);
    B(-13.51,0.021,0.032,-10.121,2.416,0.173,base);
    B(-13.51,0,2.422,-10.123,2.416,4.111,iron);
    B(-13.51,2.394,0.17,-10.135,2.42,2.44,cedar);
    for(let j=0;j<2;j++){
      const x=-12.809+j*0.916;
      curtain(x,0.916,0.43,0.173,2.43,steel,true,j===0);
    }
    for(const [a,b] of [[-13.51,-12.806],[-10.978,-10.135]]){
      B(a,-0.043,0.156,b,1.048,2.549,base);
      for(let t=a+0.08;t<b;t+=0.149)B(t-0.023,-0.089,0.183,t+0.023,0,2.539,sand);
    }
    B(-12.61,0.556,2.319,-11.113,0.731,2.396,lamp);
    B(-13.5,-0.361,2.631,-10.145,0.146,3.77,green);
    inscription('455',-12.209,-0.389,3.273,0.723,0.251,white);
    inscription('SPADINA AVENUE',-12.947,-0.389,2.949,2.206,0.166,white);
    cafe(-24.11, -16.32, 'Jerk King', new M(0x946a50, 0.0215), duplicate(iron), false);
    cafe(-33.481, -24.11, 'POUTINERIE', duplicate(coal), duplicate(scarlet), false);
    for (let i = 0; i < 9; i++) {
      let x = -33.09 + 0.162 * i;
      for (let k = 0; k < 5; k++) {
        for (let s of [-1, 1]) {
          let z = 0.189 + k * 0.412;
          rod(new V(x, 0.113, z), new V(x + s * 0.081, 0.113, z + 0.206), 0.009, duplicate(steel), 5);
          rod(new V(x + s * 0.081, 0.113, z + 0.206), new V(x, 0.113, z + 0.412), 0.009, duplicate(steel), 5);
        }
      }
    }
  });
  place(new V(166.906, -379.134, 0), new V(0.703, -0.7112, 0), () => {
    B(-0.655, -0.124, 3.046, 0.655, 0.17, 4.24, duplicate(green));
    seven(0, -0.143, 3.629, 1.066);
  });
  block(167.46, -378.62, 167.94, -378.11);
}
