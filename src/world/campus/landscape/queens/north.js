import {
  M,
  B,
  place,
  quad,
  rod,
  v,
  X,
  block,
  group,
  inscription,
  Dice,
  iron,
  edge,
  granite,
  ash,
  flint,
  hex,
  band,
  gravel,
  soil,
  bronze,
  high,
  low,
  tau,
  along,
  turn,
  rim,
  disc,
  seatWall,
  path,
  island,
  cast,
  bead,
  cord,
  bench,
  lantern,
} from './grounds.js';
import { plaza, paths, fountain, gateway } from './plan.js';
import { equestrian } from './casting.js';

function guideBoard(x, y, angle) {
  const green = new M(0x275044, 0.37),
    letters = new M(0xece5c9, 0.23);
  along(x, y, angle, () => {
    for (const s of [-1, 1]) {
      B(0.652 * s - 0.043, -0.051, 0.16, 0.652 * s + 0.043, 0.062, 2.03, iron);
      turn(0.652 * s, 0, 2.02, 2.113, 0.071, 0.022, iron, 6);
    }
    B(-0.629, -0.054, 0.53, 0.629, 0.066, 1.934, green);
    B(-0.601, -0.073, 0.586, 0.601, -0.043, 1.612, letters);
    inscription('QUEENS PARK', -0.525, -0.068, 1.751, 1.05, 0.099, letters);
    for (let j = 0; j < 9; j++) B(0.098, -0.081, 0.76 + j * 0.082, 0.51, -0.071, 0.782 + j * 0.082, green);
    B(-0.536, -0.081, 0.655, 0.012, -0.071, 1.516, new M(0x778d59, 0.28));
    for (const x of [-0.488, -0.278, -0.066]) rod(v(x, -0.091, 0.71), v(-0.278, -0.091, 1.444), 0.011, letters, 4);
  });
  block(x - 0.62, y - 0.14, x + 0.62, y + 0.14);
}
function bins(x, y, a) {
  along(x, y, a, () => {
    for (let j = 0; j < 2; j++) {
      const u = (j - 0.5) * 0.726;
      turn(u, 0, 0.16, 0.24, 0.302, 0.358, edge, 12);
      turn(u, 0, 0.23, 1.06, 0.341, 0.354, iron, 12);
      turn(u, 0, 1.06, 1.26, 0.369, 0.27, j ? edge : new M(0x385362, 0.39), 12);
      turn(u, 0, 1.26, 1.271, 0.182, 0.18, low, 12);
      for (let k = 0; k < 12; k++) {
        const t = (tau * k) / 12,
          r = u + 0.341 * Math.cos(t),
          s = 0.341 * Math.sin(t);
        rod(v(r, s, 0.272), v(r, s, 1.05), 0.017, edge, 4);
      }
    }
  });
  block(x - 0.682, y - 0.353, x + 0.682, y + 0.353);
}
function plazaGarden() {
  const [x, y, a, b] = plaza;
  guideBoard(944.67, 161.42, Math.PI + 0.36);
  bins(931.04, 161.67, 0.2);
  bins(956.27, 139.76, -0.1);
  guideBoard(855.92, 231.09, -1.11);
  disc(x, y, a, b, 0.194, hex, 88);
  rim(x, y, a + 0.47, b + 0.47, 0.19, a, b, 0.194, band, 0, tau, 88);
  rim(x, y, a + 0.51, b + 0.51, 0.079, a + 0.47, b + 0.47, 0.19, granite, 0, tau, 88);
  // Double granite step, two ramps for inscriptions, two sloping planting crescents.
  const pale = new M(0xcdcfc2, 0.0212);
  for (const [r, d, z, t, u, w, m] of [
    [7.3, 8.22, 0.13, 7.3, 8.22, 0.444, granite],
    [7.3, 8.22, 0.444, 7.24, 8.16, 0.47, pale],
    [7.24, 8.16, 0.47, 6.18, 7.24, 0.47, ash],
    [6.18, 7.24, 0.47, 6.18, 7.24, 0.79, granite],
    [6.18, 7.24, 0.79, 6.11, 7.17, 0.826, pale],
    [6.11, 7.17, 0.826, 5.28, 6.27, 0.826, ash],
    [5.28, 6.27, 0.821, 2.58, 3.57, 1.716, new M(0x697345, 0.0217)],
  ])
    rim(x, y, r, d, z, t, u, w, m, 0, tau, 64);
  island(x, y, 7.26, 8.19);
  place(v(x, y), X, () => {
    for (const s of [-1, 1]) {
      along(0, 0, s > 0 ? Math.PI : 0, () => {
        const p = (u, t, h) => v(u, -t, h);
        // Flared hardstone ramp, with an exposed joint down each side.
        quad(p(-3.917, 6.076, 0.835), p(3.917, 6.076, 0.835), p(2.54, 3.14, 1.83), p(-2.54, 3.14, 1.83), ash);
        for (const k of [-1, 1]) {
          const q = [
            p(k * 1.13, 7.03, 0.786),
            p(k * 1.13, 7.03, 1.41),
            p(k * 1.13, 2.66, 1.94),
            p(k * 1.13, 2.66, 0.788),
          ];
          quad(...(k < 0 ? q : q.reverse()), granite);
        }
        quad(p(-1.13, 7, 1.41), p(1.13, 7, 1.41), p(1.13, 2.66, 1.94), p(-1.13, 2.66, 1.94), pale);
        B(-1.13, -7.05, 0.78, 1.13, -6.91, 1.41, granite);
        quad(p(-0.94, 6.66, 1.477), p(0.94, 6.66, 1.477), p(0.94, 3.14, 1.858), p(-0.94, 3.14, 1.858), bronze);
        for (let j = 0; j < 13; j++) {
          const d = 4.02 + j * 0.145,
            r = j % 4 === 3 ? 0.52 : 0.69;
          rod(p(-r, d, 1.486 + (6.66 - d) * 0.108), p(r, d, 1.486 + (6.66 - d) * 0.108), 0.012, high, 4);
        }
        // Barrel-topped tablet at the foot of the sloping panel.
        B(-0.78, -7.32, 0.46, 0.78, -6.74, 1.136, pale);
        rod(v(0, -7.36, 0.906), v(0, -6.87, 0.906), 0.746, pale, 24);
        rod(v(0, -7.398, 0.906), v(0, -7.341, 0.906), 0.633, granite, 24);
        B(-0.811, -7.415, 0.784, 0.811, -7.317, 1.176, ash);
        B(-0.909, -7.441, 0.768, 0.909, -7.289, 0.899, flint);
        B(-0.789, -7.35, 1.241, 0.789, -6.122, 1.396, high);
        B(-0.854, -7.422, 0.457, 0.854, -6.866, 0.772, granite);
      });
    }
    const plinth = (z, h, r, l, m) => {
      const p = [
        [r, -l + 0.44],
        [r, l - 0.44],
        [r - 0.44, l],
        [-r + 0.44, l],
        [-r, l - 0.44],
        [-r, -l + 0.44],
        [-r + 0.44, -l],
        [r - 0.44, -l],
      ];
      for (let i = 0; i < p.length; i++) {
        const u = p[i],
          w = p[(i + 1) % 8];
        quad(v(...u, z), v(...w, z), v(...w, h), v(...u, h), m);
        quad(v(...u, h), v(...w, h), v(0, 0, h), v(0, 0, h), m);
      }
    };
    plinth(0.815, 1.78, 2.75, 3.68, ash);
    plinth(1.78, 1.956, 2.804, 3.703, pale);
    plinth(1.956, 2.62, 1.375, 2.341, pale);
    plinth(2.62, 2.914, 1.401, 2.362, bronze);
    const patina = new M(0x48695e, 0.38);
    for (const sign of [-1, 1]) {
      place(v(1.385 * sign, 0, 0), v(0, sign), () => {
        inscription('EDWARD VII', -1.29, -0.017, 2.134, 2.58, 0.28, patina);
        for (let j = 0; j < 9; j++) {
          const x = (j - 4) * 0.382;
          const point = (t) => v(x + 0.143 * Math.cos(t), -0.06, 2.767 + 0.107 * Math.sin(t));
          for (let k = 0; k < 8; k++) rod(point((k * tau) / 8), point(((k + 1) * tau) / 8), 0.019, high, 4);
        }
      });
    }
    for (const s of [-1, 1]) {
      for (let i = -5; i <= 5; i++) bead(s * 1.398, i * 0.331, 2.768, 0.034, 0.13, 0.092, high, 6);
      for (let i = -2; i <= 2; i++) bead(i * 0.347, s * 2.36, 2.771, 0.133, 0.04, 0.096, high, 6);
    }
    plinth(2.914, 3.052, 1.356, 2.322, ash);
    plinth(3.05, 3.218, 1.147, 2.147, low);
    place(v(0, 0, 3.212), X, equestrian);
  });
  for (const side of [-1, 1]) {
    for (const t of [-0.96, -0.49, 0.12, 0.62, 0.99]) {
      if (side < 0 && t === 0.62) continue;
      const u = side * Math.cos(t),
        w = Math.sin(t);
      bench(x + (a - 0.94) * u, y + (b - 0.98) * w, Math.atan2(-u / a, w / b), 0.194, 2);
    }
  }
  for (const [x, y] of [
    [921, 144.3],
    [922.7, 126.1],
    [948.76, 117.19],
    [954.1, 132.4],
    [951.6, 153.1],
    [926.48, 157.34],
  ])
    lantern(x, y);
}

function highlanders() {
  // Existing subway remains operable underneath. Keep the whole north apron
  // clear of the railings and the street. Measured plan, estimated elevations.
  const x = 940.36,
    y = 305.18;
  const grey = new M(0x96938a, 0.0212),
    sand = new M(0xb2ac9f, 0.0212),
    cut = new M(0x7f7d79, 0.0212);
  place(v(x, y), X, () => {
    const slab = (a, b, z, h, m) => B(-a, -b, z, a, b, h, m);
    for (let i = 0; i < 6; i++) {
      const r = 4.69 - i * 0.357,
        d = 3.336 - i * 0.31,
        z = 0.193 + i * 0.158;
      slab(r, d, z - 0.09, z + 0.146, grey);
      slab(r + 0.013, d + 0.013, z + 0.141, z + 0.158, sand);
      for (let j = -2; j <= 2; j++)
        for (const s of [-1, 1]) B(j * 1.22 - 0.007, s * d - 0.014, z, j * 1.22 + 0.007, s * d + 0.014, z + 0.149, cut);
    }
    slab(2.76, 1.722, 1.128, 1.329, cut);
    slab(2.53, 1.627, 1.319, 1.98, sand);
    slab(2.58, 1.655, 1.978, 2.117, grey);
    slab(2.387, 1.486, 2.114, 2.65, sand);
    const taper = (z, h, a, b, r, d, m) => {
      const at = (i, z, a, b) => v((i === 1 || i === 2 ? 1 : -1) * a, (i < 2 ? -1 : 1) * b, z);
      for (let i = 0; i < 4; i++)
        quad(at(i, z, a, b), at((i + 1) % 4, z, a, b), at((i + 1) % 4, h, r, d), at(i, h, r, d), m);
    };
    taper(2.648, 3.53, 2.384, 1.489, 1.716, 1.051, grey);
    for (let j = 0; j < 16; j++) {
      const d = 1.74 - j * 0.047,
        b = 1.071 - j * 0.023,
        z = 3.53 + j * 0.607;
      taper(z, z + 0.594, d, b, d - 0.046, b - 0.022, j % 4 === 3 ? grey : sand);
      taper(z + 0.594, z + 0.607, d - 0.046, b - 0.022, d - 0.047, b - 0.023, cut);
    }
    // Crenellated shoulders and open cross at the crown.
    slab(0.984, 0.711, 13.239, 13.352, grey);
    for (const s of [-1, 1]) {
      B(0.581 * s - 0.154, -0.552, 13.34, 0.581 * s + 0.154, 0.55, 14.057, sand);
      B(0.364 * s - 0.074, -0.246, 13.37, 0.364 * s + 0.074, 0.245, 13.694, cut);
      B(0.162 * s - 0.074, -0.246, 13.685, 0.162 * s + 0.074, 0.245, 13.944, cut);
      B(0.313 * s - 0.224, -0.246, 13.924, 0.313 * s + 0.224, 0.246, 14.084, sand);
      turn(0.586 * s, 0, 14.039, 14.283, 0.192, 0.095, grey, 6);
    }
    slab(0.104, 0.147, 14.074, 14.562, sand);
    slab(0.265, 0.154, 14.238, 14.38, sand);
    for (const i of [-1, 1]) {
      for (const j of [-1, 1]) {
        B(i * 0.813 - 0.136, j * 0.554 - 0.132, 12.458, i * 0.813 + 0.136, j * 0.554 + 0.132, 13.741, sand);
        turn(i * 0.813, j * 0.554, 13.734, 13.945, 0.149, 0.04, grey, 4);
      }
      along(0, 0, i > 0 ? Math.PI : 0, () => {
        B(-0.787, -1.217, 2.66, 0.787, -0.919, 4.225, grey);
        rod(v(0, -1.202, 3.537), v(0, -1.255, 3.537), 0.374, flint, 16);
        inscription('48', -0.249, -1.276, 3.387, 0.498, 0.297, ash);
        for (let j = 0; j < 16; j++) {
          const d = -1.083 + j * 0.023,
            z = 3.54 + j * 0.607;
          for (const k of [-1, 1]) {
            const w = k * (j % 2 ? 0.452 : 0.714);
            B(w - 0.009, d - 0.016, z, w + 0.009, d + 0.029, z + 0.596, cut);
          }
        }
        for (let j = 0; j < 7; j++) {
          const a = (tau * j) / 7;
          rod(
            v(0.346 * Math.sin(a), -0.856, 11.502 + 0.346 * Math.cos(a)),
            v(0.353 * Math.sin(a), -0.902, 11.502 + 0.353 * Math.cos(a)),
            0.119,
            grey,
            7,
          );
        }
        rod(v(0, -1.108, 4.33), v(0, -0.799, 12.472), 0.085, grey, 5, 0.022);
        B(-0.315, -0.873, 11.379, 0.315, -0.742, 11.503, cut);
        for (let k = -1; k <= 1; k += 2)
          for (let j = 0; j < 18; j++) {
            const w = (1.29 - 0.034 * j) * k,
              z = 4.48 + j * 0.339,
              d = -1.056 + j * 0.0128;
            B(w - 0.234, d - 0.018, z, w + 0.234, d + 0.044, z + 0.043, cut);
          }
      });
    }
  });
  block(x - 4.636, y - 3.303, x + 4.636, y + 3.299);
}

function rotunda() {
  const [x, y] = fountain;
  disc(x, y, 9.014, 9.014, 0.17, band);
  disc(x, y, 6.56, 6.56, 0.182, granite);
  // Radial drain slots and stone joints at the fountain court. Leave
  // the east/west through-walk clear of the curving seat walls.
  for(let j=0;j<48;j++){
    const a=j*tau/48,dx=Math.cos(a),dy=Math.sin(a);
    const p=(r,d,h)=>v(x+dx*r-dy*d,y+dy*r+dx*d,h);
    quad(p(2.23,-.009,.186),p(5.946,-.009,.186),p(5.946,.009,.186),p(2.23,.009,.186),flint);
    if(j%6===3)for(let k=-4;k<=4;k++)quad(p(2.36,k*.031,.19),p(2.51,k*.031,.19),p(2.51,k*.031+.017,.19),p(2.36,k*.031+.017,.19),iron);
    for(const r of [3.72,5.28]){
      const b=a+tau/48;
      const q=(t)=>v(x+t*Math.cos(b),y+t*Math.sin(b),.187);
      quad(p(r,0,.187),p(r+.019,0,.187),q(r+.019),q(r),ash);
    }
  }
  for (const s of [0, Math.PI]) {
    seatWall(x, y, 8.871, 2.75, s + 0.302, s + 2.861, 0.12, 0.41, 20, soil);
    seatWall(x, y, 6.313, 0.217, s + 0.294, s + 2.868, 0.149, 0.502, 19);
    for (let i = 0; i < 26; i++) {
      const a = s + 0.326 + i * 0.099,
        q = Math.cos(a),
        d = Math.sin(a);
      block(x + 6.2 * q - 0.305, y + 6.2 * d - 0.305, x + 6.2 * q + 0.305, y + 6.2 * d + 0.305);
    }
  }
  turn(x, y, 0.12, 0.276, 2.183, 2.109, flint, 48);
  turn(x, y, 0.274, 0.667, 1.283, 1.197, granite, 40);
  for (const [r, z, r2, h, m] of [
    [1.176, 0.605, 1.854, 0.919, granite],
    [1.854, 0.919, 2.071, 1.093, ash],
    [2.071, 1.093, 2.071, 1.166, granite],
    [2.071, 1.166, 1.775, 1.166, ash],
    [1.775, 1.166, 1.493, 0.98, flint],
  ])
    rim(x, y, r, r, z, r2, r2, h, m);
  disc(x, y, 1.642, 1.642, 1.076, new M(0x567169, 0.455), 48);
  turn(x, y, 1.022, 1.189, 0.046, 0.037, bronze, 8);
  island(x, y, 2.033, 2.033);
  bench(916.12, 56.719, 0.028, 0.176, 2);
}

function poet() {
  // Dam de Nogales, Al Purdy. Compare the artist's portrait with the
  // east profile. The book hangs closed, the other palm bears his weight.
  const x = 1010.54,
    y = 213.74;
  disc(x, y, 3.31, 3.31, 0.181, band);
  const patina = new M(0x515555, 0.394),
    rubbed = new M(0x838478, 0.446),
    rock = new M(0x3f413f, 0.0216),
    ledge = new M(0x4d504e, 0.0216);
  along(x, y, 2.823, () => {
    // Two offsets leave an actual step for the sole. Keep the back edge
    // of the ledge clear of the shirt and wrap the rock down to the pad.
    const shelf = (cx, cy, z, a, b, h, phase, m) => {
      const p = (i, k) => {
        const t = (i * tau) / 20;
        const r = 1 + 0.043 * Math.sin(i * 4.082 + phase + k * 0.757) + 0.025 * Math.cos(k * 2.6 + i * 2.8);
        const f = (n) => Math.sign(n) * Math.abs(n) ** 0.445;
        return v(
          cx + a * r * f(Math.cos(t)),
          cy + b * r * f(Math.sin(t)),
          z + (h * k) / 4 + 0.016 * Math.sin(i * 2.8 + k + phase),
        );
      };
      for (let i = 0; i < 20; i++) {
        const j = (i + 1) % 20;
        for (let k = 0; k < 4; k++) quad(p(i, k), p(j, k), p(j, k + 1), p(i, k + 1), m);
        quad(
          p(i, 4),
          p(j, 4),
          v(cx + (p(j, 4).x - cx) * 0.23, cy + (p(j, 4).y - cy) * 0.23, z + h),
          v(cx + (p(i, 4).x - cx) * 0.23, cy + (p(i, 4).y - cy) * 0.23, z + h),
          ledge,
        );
      }
      B(cx - a * 0.32, cy - b * 0.32, z + 0.061, cx + a * 0.32, cy + b * 0.32, z + h - 0.002, ledge);
    };
    shelf(0, 0.142, 0.129, 0.823, 0.821, 0.553, 0, rock);
    shelf(-0.027, -0.153, 0.646, 0.798, 0.634, 0.404, 1.716, rock);
    shelf(-0.026, -0.145, 1.017, 0.822, 0.656, 0.181, 2.12, ledge);
    for (let i = 0; i < 9; i++) {
      const t = (i * tau) / 9;
      bead(
        0.737 * Math.cos(t),
        0.679 * Math.sin(t) + 0.143,
        0.401 + 0.074 * Math.sin(t * 3),
        0.118,
        0.143,
        0.129,
        rock,
        6,
      );
    }
    // The right leg extends diagonally across the front of the lower rock.
    for (const s of [-1, 1]) {
      const knee = s < 0 ? [-0.204, 0.764, 1.313] : [0.326, 0.789, 1.189];
      const ankle = s < 0 ? [-0.278, 0.842, 0.806] : [0.636, 1.081, 0.391];
      rod(v(0.147 * s, 0.207, 1.304), v(...knee), 0.175, patina, 11, 0.133);
      bead(...knee, 0.132, 0.161, 0.134, patina);
      rod(v(...knee), v(...ankle), 0.141, patina, 11, 0.092);
      const [a, b, c] = ankle;
      bead(a, b + 0.072, c - 0.062, 0.096, 0.198, 0.084, high);
      bead(a, b + 0.081, c - 0.118, 0.105, 0.208, 0.029, low);
      bead(a, b, c + 0.061, 0.116, 0.124, 0.053, patina);
      for (let i = 0; i < 3; i++)
        rod(
          v(a - 0.071, b + 0.074 + i * 0.031, c + 0.001),
          v(a + 0.065, b + 0.06 + i * 0.031, c + 0.009),
          0.009,
          rubbed,
          6,
        );
    }
    cast(
      [
        [0.015, 0.217, 1.192, 0.22, 0.16],
        [0.008, 0.216, 1.351, 0.274, 0.204],
        [-0.04, 0.187, 1.491, 0.227, 0.157],
        [-0.086, 0.191, 1.689, 0.257, 0.174],
        [-0.126, 0.204, 1.856, 0.328, 0.151],
        [-0.127, 0.209, 1.919, 0.236, 0.129],
        [-0.126, 0.212, 1.958, 0.121, 0.107],
      ],
      patina,
      16,
    );
    quad(v(-0.326, 0.333, 1.849), v(-0.221, 0.369, 1.864), v(-0.211, 0.371, 1.715), v(-0.311, 0.332, 1.71), high);
    rod(v(-0.332, 0.342, 1.832), v(-0.217, 0.383, 1.846), 0.01, patina, 5);
    for (let j = 0; j < 4; j++) {
      const a = 1.399 + j * 0.052;
      cord(
        [
          [-0.251, 0.266, a + 0.094],
          [-0.127, 0.355, a + 0.021],
          [0.011, 0.364, a],
          [0.184, 0.277, a + 0.038],
        ],
        high,
        0.013,
      );
    }
    for (const s of [-1, 1]) {
      cord(
        [
          [-0.131, 0.364, 1.799],
          [-0.122 + s * 0.113, 0.357, 1.841],
          [-0.126 + s * 0.076, 0.291, 1.967],
        ],
        high,
        0.024,
        6,
      );
      const shoulder = v(-0.117 + s * 0.263, 0.21, 1.837),
        elbow = s < 0 ? v(-0.467, 0.212, 1.555) : v(0.267, 0.382, 1.571),
        wrist = s < 0 ? v(-0.58, 0.18, 1.241) : v(0.113, 0.721, 1.299);
      rod(shoulder, elbow, 0.118, patina, 11, 0.094);
      bead(shoulder.x, shoulder.y, shoulder.z, 0.11, 0.132, 0.105, patina);
      bead(elbow.x, elbow.y, elbow.z, 0.107, 0.105, 0.052, high);
      rod(elbow, wrist, 0.083, patina, 10, 0.051);
    }
    bead(-0.606, 0.193, 1.233, 0.114, 0.072, 0.045, patina);
    for (let j = 0; j < 4; j++) {
      const b = 0.123 + j * 0.036;
      rod(v(-0.616, b, 1.234), v(-0.758 + Math.abs(j - 1) * 0.018, b + 0.011, 1.205), 0.015, high, 6);
    }
    // Bronze book cover with a recessed fore edge and the thumb across its spine.
    B(0.029, 0.691, 1.002, 0.108, 0.888, 1.312, low);
    B(0.042, 0.875, 1.012, 0.097, 0.895, 1.302, patina);
    bead(0.109, 0.783, 1.249, 0.068, 0.076, 0.12, patina);
    for (let i = 0; i < 4; i++)
      rod(v(0.124, 0.748 + i * 0.031, 1.244), v(0.124, 0.767 + i * 0.031, 1.115 + 0.009 * i), 0.014, high, 5);
    // Turned head and swept hair, looking away from the hand with the book.
    rod(v(-0.128, 0.217, 1.891), v(-0.148, 0.224, 2.037), 0.092, patina, 10);
    along(-0.142, 0.24, 0.932, () => {
      cast(
        [
          [0, 0.051, 1.984, 0.065, 0.074],
          [0, 0.05, 2.042, 0.103, 0.103],
          [0, 0.017, 2.131, 0.131, 0.144],
          [0, -0.004, 2.213, 0.133, 0.152],
          [0, -0.023, 2.271, 0.107, 0.121],
          [0, -0.024, 2.302, 0.043, 0.072],
        ],
        patina,
        14,
      );
      bead(0, 0.154, 2.117, 0.022, 0.038, 0.039, high);
      bead(0, 0.142, 2.037, 0.066, 0.023, 0.039, patina);
      for (const s of [-1, 1]) {
        bead(0.12 * s, -0.008, 2.111, 0.022, 0.036, 0.042, high);
        bead(0.055 * s, 0.138, 2.142, 0.039, 0.014, 0.011, low);
        rod(v(0.022 * s, 0.158, 2.166), v(0.103 * s, 0.117, 2.18), 0.008, rubbed, 5);
        for (let j = 0; j < 5; j++) {
          const a = j * 0.017;
          cord(
            [
              [s * 0.034, 0.121 - a, 2.23 + a * 0.63],
              [s * (0.116 - a * 0.49), 0.051, 2.209 + a],
              [s * (0.13 - a * 0.36), -0.061, 2.204 + a],
              [s * 0.062, -0.149, 2.103 + a],
            ],
            high,
            0.014,
          );
        }
      }
      rod(v(-0.04, 0.159, 2.069), v(0.037, 0.159, 2.067), 0.006, low, 5);
    });
  });
  island(x, y, 0.986, 1.055);
}
export function northPark() {
  group('Queen’s Park North / King Edward VII oval, granite steps and bronze');
  plazaGarden();
  group('Queen’s Park North / 48th Highlanders memorial and Museum approach');
  // Keep the subway opening clear under every layer of the paving.
  B(930.48, 301.69, 0.084, 950.22, 308.84, 0.19, hex);
  B(930.48, 291.39, 0.087, 936.92, 301.72, 0.193, hex);
  B(943.08, 291.39, 0.087, 950.22, 301.72, 0.193, hex);
  highlanders();
  group('Queen’s Park North / fountain garden and Al Purdy');
  rotunda();
  poet();
  group('Queen’s Park North / Hoskin gate, radial walks and benches');
  for (const [i, [w, ...points]] of paths.entries())
    path(points, w, 0.171 + i * 0.0017, i === 0 ? hex : gravel, i === 0 ? 0.41 : 0.093);
  const [x, y] = gateway;
  disc(x, y, 13.96, 13.96, 0.191, hex, 64);
  rim(x, y, 14.61, 14.61, 0.19, 13.96, 13.96, 0.191, band, 0, tau, 64);
  for (const [a, b] of [
    [-0.438, 0.126],
    [0.377, 0.701],
    [-1.313, -0.674],
  ]) {
    seatWall(x, y, 14.21, 0.644, a, b, 0.111, 0.708, 9);
    for (let i = 0; i < 11; i++) {
      const t = a + ((b - a) * (i + 0.5)) / 11,
        u = x + 13.88 * Math.cos(t),
        w = y + 13.88 * Math.sin(t);
      block(u - 0.289, w - 0.289, u + 0.289, w + 0.289);
    }
  }
  disc(1034.92, 21.38, 7.12, 7.12, 0.191, hex);
  rim(1034.92, 21.38, 7.57, 7.57, 0.19, 7.12, 7.12, 0.193, band);
  for (const [a, b] of [
    [0.28, 1.76],
    [2.9, 4.77],
  ]) {
    seatWall(1034.92, 21.38, 7.41, 0.641, a, b, 0.09, 0.677, 16);
    for (let i = 0; i < 17; i++) {
      const t = a + ((b - a) * i) / 16,
        x = 1034.92 + 7.07 * Math.cos(t),
        y = 21.38 + 7.07 * Math.sin(t);
      block(x - 0.32, y - 0.32, x + 0.32, y + 0.32);
    }
    for (const t of [a + 0.32, b - 0.34])
      bench(1034.92 + 5.88 * Math.cos(t), 21.38 + 5.88 * Math.sin(t), t - Math.PI * 0.5, 0.195);
  }
  bins(1036.08, 15.34, 0.34);
  bench(856.06, 229.62, -1.071, 0.19, 2);
  bench(854.83, 217.48, -2.232, 0.19);
  for (const s of [-1, 1]) {
    for (const y of [167.18, 172.47, 179.32, 198.53, 205.21, 221.45, 230.31, 267.36, 284.69]) {
      const x = 937.64 + 0.0163 * (y - 158) + s * 4.246;
      if (!(s > 0 && y === 230.31)) bench(x, y, -Math.PI * 0.5 * s - 0.015, 0.177, y < 208 ? 2 : 1);
    }
    for (const y of [175.48, 202.01, 227.21, 254.68, 280.37]) lantern(937.64 + 0.0163 * (y - 158) + s * 5.012, y);
  }
  for (const [x, y, a] of [
    [887.63, 239.31, 0.12],
    [892.26, 239.94, 0.12],
    [929.7, 246.6, 0.1],
    [960.27, 243.74, -0.119],
    [981.77, 142.32, 0.036],
    [910.08, 133.76, 0.43],
    [905.5, 131.67, 0.43],
    [888.18, 181.37, -0.693],
    [954.64, 104.38, -0.89],
  ])
    bench(x, y, a, 0.174, 2);
  for (const q of [
    [859.7, 233.41],
    [881.44, 239],
    [900.12, 242.49],
    [922.46, 246.53],
    [966.77, 243.44],
    [998.08, 257.41],
    [1019.35, 277.08],
    [971.63, 141.42],
    [996.64, 142.83],
    [1023, 143.21],
    [902.45, 131.74],
    [875.27, 119.33],
    [886, 44.3],
    [891, 63.13],
    [907.27, 91.64],
    [920.05, 115.56],
    [977.68, 72.36],
    [1000, 58.54],
    [1022.67, 36.28],
  ])
    lantern(...q);
}
