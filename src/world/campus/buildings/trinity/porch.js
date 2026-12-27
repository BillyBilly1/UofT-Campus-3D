import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { scene } from '../../../../engine/geometry/context.js';
import { firstTrinity } from '../../../../simulation/campus/traffic.js';
import {
  front,
  pivot,
  landing,
  halfLeaf,
  centre,
  descent,
  count,
  rise,
  tread,
  base,
} from '../../../../simulation/campus/trinity.js';
import {
  M,
  X,
  Y,
  Z,
  B,
  v,
  face,
  rod,
  pole,
  place,
  Dice,
  emitter,
  arch,
  spandrel,
  opening,
  windowBay,
  chain,
  cut,
  ash,
  light,
  honey,
  bed,
  grey,
  dark,
  lead,
  bronze,
  iron,
  oak,
  lamp,
  sides,
  tau,
  turn,
  along,
  patina,
} from './stone.js';

// Strachan portal. Plank widths, stepped strap ends and the paired
// returning C-scrolls are taken from the closed-door Hoskin photograph.
function leaves() {
  const joint = scene.joint,
    d = new Dice(816),
    y = pivot.y - front,
    w = halfLeaf;
  const top = (u) => landing + 2.524 + 0.403 * Math.sqrt(Math.max(0, 1 - (u / w) ** 2)) * (1 - (0.28 * u) / w);
  for (const s of sides) {
    scene.joint = firstTrinity + Number(s > 0);
    for (let j = 0; j < 9; j++) {
      const a = (j * w) / 9,
        b = a + w / 9;
      B(
        s * (a + 0.002),
        y - 0.052,
        landing + 0.016,
        s * (b - 0.002),
        y + 0.058,
        top((a + b) / 2),
        new M(d.tint(0x66391e, 0.067), 0.0218),
      );
      B(s * (a + 0.007), y - 0.057, landing + 0.03, s * (a + 0.014), y - 0.05, top(b) - 0.013, oak);
    }
    for (const z of [landing + 0.57, landing + 2.136]) {
      B(s * 0.121, y - 0.087, z - 0.037, s * (w - 0.022), y - 0.051, z + 0.037, iron);
      B(s * 0.084, y + 0.056, z - 0.062, s * (w - 0.034), y + 0.106, z + 0.062, oak);
      pole(s * w, y, z - 0.205, z + 0.205, 0.049, iron, 9);
      B(s * (w - 0.146), y - 0.094, z - 0.18, s * w, y - 0.05, z + 0.18, iron);
      for (const t of sides) {
        const pts = [];
        for (let i = 0; i <= 15; i++) {
          const a = (2.57 * i) / 15;
          pts.push(v(s * (0.65 + 0.334 * Math.cos(a)), y - 0.091, z + t * 0.286 * Math.sin(a)));
        }
        chain(pts, 0.025, iron, 6);
        for (const [u, h, k] of [
          [0.37, 0.156, -1],
          [0.39, 0.158, 1],
          [0.27, 0.018, 1],
        ]) {
          const p = (a, b) => v(s * (u + a), y - 0.089, z + t * (h + k * b));
          chain(
            [p(0, 0), p(-0.039, 0.045), p(-0.098, 0.064), p(-0.13, 0.041), p(-0.119, 0.011), p(-0.094, 0.018)],
            0.018,
            iron,
          );
        }
      }
      for (let u = 0.166; u < 1.14; u += 0.149)
        rod(v(s * u, y - 0.086, z), v(s * u, y - 0.11, z), 0.021, lead, 7, 0.011);
    }
    const x = 0.146 * s;
    for (const h of [1.019, 1.171, 1.289])
      rod(v(x, y - 0.049, landing + h), v(x, y - 0.096, landing + h), 0.072, iron, 9, 0.059);
    const ring = [];
    for (let j = 0; j <= 16; j++)
      ring.push(
        v(x + 0.074 * Math.cos((tau * j) / 16), y - 0.132, landing + 1.146 + 0.077 * Math.sin((tau * j) / 16)),
      );
    chain(ring, 0.015, iron);
    rod(v(x, y - 0.087, landing + 1.213), v(x, y - 0.142, landing + 1.213), 0.026, iron);
    B(x - 0.021, y + 0.057, landing + 0.96, x + 0.021, y + 0.146, landing + 1.22, iron);
  }
  scene.joint = joint;
}

// A low relief shield, scrolls and mitre. The small figures and
// escutcheon are an interpretation, without invented lettering.
export function arms(x, y, z, r, paint) {
  place(v(x, y, z), X, () => {
    for (let i = 0; i < 9; i++) {
      const w = r * Math.sqrt(1 - ((i + 0.5) / 9) ** 2);
      B(-w, -0.062, (-r * 1.14 * (i + 1)) / 9, w, 0.014, (-r * 1.14 * i) / 9, paint);
    }
    for (const s of sides) {
      const p = (u, h) => v(u * r * s, -0.091, h * r);
      chain([p(0, -1.17), p(0.51, -0.96), p(0.84, -0.64), p(1, -0.27), p(1, 0), p(0, 0)], 0.027, light);
      chain([p(0.23, 0.05), p(0.68, 0.41), p(0.91, 0.36), p(0.81, 0.21)], 0.026, ash);
      chain([p(0.79, -0.91), p(1.14, -0.92), p(1.4, -0.63), p(1.28, -0.36), p(1.15, -0.47)], 0.029, ash);
      chain([p(0, -0.26), p(0.57, -0.58)], 0.026, light);
    }
    turn(0, -0.064, 0.01, r * 0.43, r * 0.16, r * 0.28, ash, 6);
    turn(0, -0.064, r * 0.43, r * 0.73, r * 0.28, 0.012, light, 6);
    for (const [u, h] of [
      [-0.49, -0.244],
      [0.49, -0.244],
      [0, -0.724],
    ])
      rod(v(r * u, -0.04, r * h), v(r * u, -0.108, r * h), 0.055, light, 6, 0.032);
  });
}
function mask(x, y, z) {
  B(x - 0.153, y, z - 0.18, x + 0.153, y + 0.106, z + 0.159, bed);
  turn(x, y, z - 0.154, z + 0.089, 0.081, 0.147, ash, 9);
  for (const s of sides) {
    rod(v(x + s * 0.121, y - 0.089, z + 0.07), v(x + s * 0.012, y - 0.128, z + 0.041), 0.024, light);
    rod(v(x + s * 0.058, y - 0.088, z + 0.013), v(x + s * 0.058, y - 0.129, z + 0.013), 0.018, dark);
  }
  rod(v(x, y - 0.122, z + 0.042), v(x, y - 0.171, z - 0.044), 0.016, light, 5, 0.031);
  B(x - 0.054, y - 0.106, z - 0.096, x + 0.054, y - 0.082, z - 0.083, dark);
}
function shaft(s) {
  const x = s * 2.137,
    y = -1.183;
  for (let i = 0; i < 25; i++) {
    const a = landing + i * 0.345;
    turn(
      x,
      y,
      a,
      a + 0.336,
      0.456,
      0.456,
      cut([0x9f8e77, 0xad9a82, 0xb09b7e, 0xbdaa90, 0xa99a85][(i * 3 + s + 1) % 5]),
    );
  }
  for (const [z, h, r, R] of [
    [0.08, 1.57, 0.562, 0.562],
    [1.57, 1.679, 0.562, 0.477],
    [1.679, 1.744, 0.488, 0.488],
    [1.752, 1.88, 0.51, 0.455],
    [9.822, 9.932, 0.511, 0.511],
    [9.942, 10.042, 0.489, 0.442],
    [10.042, 11.452, 0.441, 0.441],
    [11.452, 11.563, 0.466, 0.507],
    [11.564, 11.644, 0.501, 0.501],
    [11.642, 11.702, 0.513, 0.465],
  ])
    turn(x, y, z, h, r, R, z > 11.64 ? lead : z > 9.472 ? honey : ash);
  for (let j = 0; j < 8; j++) {
    const a = (j * tau) / 8,
      u = v(Math.cos(a), Math.sin(a));
    place(v(x, y).add(u.cross(Z).scale(0.426)), u, () => {
      B(-0.126, -0.007, 10.172, 0.126, 0.049, 11.221, bed);
      for (const t of sides) pole(t * 0.147, -0.033, 10.072, 11.192, 0.031, light, 6);
      arch(0, -0.073, 11.162, 0.145, 0.214, 0.035, 0.093, light, 10, 0.51);
    });
  }
}
function oriel() {
  // Two centre lights and a separate angled light on either side.
  for (const [x, y, u, w, n] of [
    [-0.747, -1.825, 0.747, -1.825, 2],
    [-1.584, -1.444, -0.747, -1.825, 1],
    [0.747, -1.825, 1.584, -1.444, 1],
  ]) {
    along(x, y, u, w, (len) => {
      B(0, -0.056, 5.423, len, 1.244, 5.847, honey);
      windowBay(opening(len / 2, len / 2, 5.84, 9.4, n, 'oriel'), 18 + n, 0.96);
      for (const [a, b, d, m] of [
        [5.482, 5.551, 0.125, ash],
        [5.56, 5.599, 0.142, lead],
        [9.456, 9.785, 0.069, honey],
        [9.788, 9.842, 0.117, light],
        [9.842, 9.901, 0.149, bed],
        [9.902, 9.942, 0.151, lead],
        [9.942, 10.272, 0.058, ash],
        [10.277, 10.599, 0.064, honey],
        [10.604, 10.794, 0.081, ash],
        [10.792, 10.864, 0.122, light],
        [10.862, 10.914, 0.14, lead],
      ])
        B(-0.029, -d, a, len + 0.029, 0.987, b, m);
    });
  }
  B(-0.48, -1.965, 10.055, 0.48, -1.57, 11.132, ash);
  B(-0.537, -1.994, 11.112, 0.537, -1.606, 11.189, lead);
  // A stepped drip mould goes up over the escutcheon, including the
  // returns to the sloping lead cap on each side of the cant.
  for (const side of sides) {
    const line = [
      v(0, -1.999, 11.209),v(side*0.491,-1.999,11.209),
      v(side*0.497,-1.997,10.977),v(side*0.588,-1.984,10.921),
      v(side*0.754,-1.979,10.926),v(side*1.317,-1.732,10.882),
      v(side*1.648,-1.636,10.853),
    ];
    chain(line,0.049,dark,7);
    chain(line.map(p=>p.add(v(0,-0.024,-0.053))),0.021,bed,6);
    chain(line.map(p=>p.add(v(0,-0.014,0.046))),0.031,lead,6);
    for(const h of [10.552,10.733,10.929]){
      turn(side*0.96,-1.91,h,h+0.092,0.064,0.078,bed,6);
    }
    // Small flanking leaves below the label stop.
    for(let i=0;i<4;i++) {
      const x = side*(0.096+i*0.072);
      rod(v(x,-1.997,10.946),v(x+side*0.065,-2.043,11.025+0.034*(i%2)),0.039,bed,6,0.017);
    }
  }
  arms(0, -1.981, 10.796, 0.342, bed);
  for (const s of sides) {
    const x = s * 1.691;
    B(x - 0.173, -1.511, 5.381, x + 0.173, 0.117, 10.902, honey);
    B(x - 0.159, -1.534, 5.716, x + 0.159, -1.365, 9.462, ash);
    shaft(s);
  }
  B(-1.807, -0.951, 5.461, 1.807, 0.151, 10.888, dark);
  B(-1.858, -1.805, 10.733, 1.858, 0.124, 10.802, lead);
}
export function portal() {
  const z = landing + 2.542;
  // Rear rebate and head immediately behind the archivolt.
  for (const s of sides) {
    B(s * 1.19, 0.082, 0.11, s * 1.97, 0.36, 4.79, ash);
    B(s * 1.172, 0.052, landing, s * 1.242, 0.224, z, bronze);
    B(s * 1.52, -1.324, 0.073, s * 2.18, 0.172, 5.522, ash);
    for (let i = 0; i < 8; i++)
      B(
        s * 1.47,
        -1.351,
        landing + i * 0.32,
        s * 1.83,
        -1.267,
        landing + (i + 1) * 0.32 - 0.009,
        i % 3 === 0 ? honey : ash,
      );
    B(s * 1.396, -1.467, 0.041, s * 2.361, 0.21, 1.513, honey);
    mask(s * 1.923, -1.505, z + 0.032);
  }
  spandrel(0, 0.071, z, 1.183, 0.43, 4.82, 0.306, ash);
  arch(0, 0.015, z, 1.159, 0.427, 0.088, 0.196, bronze, 24);
  arch(0, 0.004, z, 1.254, 0.523, 0.163, 0.079, honey, 24);
  spandrel(0, -1.287, z, 1.488, 0.756, 5.47, 1.36, ash, 0.105);
  for (const [r, t, y, m] of [
    [1.372, 0.068, -1.331, bed],
    [1.426, 0.067, -1.372, light],
    [1.479, 0.104, -1.402, honey],
    [1.58, 0.038, -1.443, light],
    [1.616, 0.061, -1.392, bed],
    [1.672, 0.059, -1.471, ash],
    [1.726, 0.055, -1.515, light],
  ]) {
    arch(0, y, z, r, r - 0.73, t, 0.247, m, 32, 0.105);
    for (const s of sides) {
      const x = s * (r + t * 0.5);
      B(x - t * 0.53, y, 1.48, x + t * 0.53, -1.242, z, m);
      if (t > 0.062) {
        pole(x, y, 1.763, z - 0.154, t * 0.49, m, 8);
        for (const q of [1.755, z - 0.196, z - 0.112]) turn(x, y, q, q + 0.078, t * 0.7, t * 0.98, light);
      }
    }
  }
  for (const s of sides) {
    B(s * 1.37, -1.309, landing, s * 1.67, 0.089, z, ash);
    for (let k = 0; k < 8; k++)
      B(
        s * 1.359,
        -1.263,
        landing + k * 0.318,
        s * 1.402,
        0.034,
        landing + (k + 1) * 0.318 - 0.008,
        k % 2 ? ash : honey,
      );
    B(s * 1.47, -1.38, 1.52, s * 2.42, -1.122, 1.657, light);
  }
  for (const [h, y, m] of [
    [4.847, -1.54, ash],
    [4.934, -1.58, light],
    [5.026, -1.54, honey],
    [5.383, -1.63, light],
    [5.46, -1.681, bed],
  ])
    B(-2.274, y, h, 2.274, -1.204, h + 0.074, m);
  B(-1.952, -1.483, 4.923, 1.952, -1.079, 5.446, honey);
  B(-0.477, -1.67, 4.88, 0.477, -1.364, 5.534, bed);
  B(-0.396, -1.695, 4.949, 0.396, -1.627, 5.468, light);
  B(-0.341, -1.713, 5.001, 0.341, -1.621, 5.423, ash);
  for (const [i, word] of ['IOHANNES', 'STRACHAN', 'FUNDATOR', 'MDCCCLI'].entries())
    inscription(word, -0.287, -1.717, 5.326 - i * 0.092, 0.574, 0.066, bed);
  // Recesses of the portal spandrels, radial joints in the hood and the
  // small carved leaves on either side of the foundation inscription.
  for (const s of sides) {
    for (let j = 1; j < 8; j++) {
      const a = j * Math.PI / 16;
      const p = r => v(s*r*Math.sin(a),-1.519,z+(r-0.73)*Math.cos(a)*(1-0.105*Math.sin(a)));
      rod(p(1.728),p(1.779),0.009,bed,4);
    }
    const u = s*1.668;
    for (let j=0; j<4; j++) {
      const p = (k,h) => v(u-k*s,-1.395,4.755-h);
      rod(p(0.031,0.021),p(0.113+j*0.096,0.335-0.074*j),0.034,bed,6,0.049);
      rod(p(0.113+j*0.096,0.335-0.074*j),p(0.184+j*0.096,0.307-0.074*j),0.052,ash,6,0.014);
    }
    for (const h of [9.904,10.385,10.745]) {
      turn(s*1.053,-1.865,h,h+0.096,0.079,0.114,bed,6);
      turn(s*1.053,-1.865,h+0.082,h+0.219,0.114,0.067,lead,6);
    }
    pole(s*1.053,-1.865,9.958,10.905,0.054,lead,6);
  }
  leaves();
  oriel();
  emitter(v(0, -0.677, 4.179), 4.1, 6.5, 0xffda99, 3);
}
export function passage() {
  const d = new Dice(1103);
  for (let j = 0; j < count; j++) {
    const y = descent + tread * j,
      h = landing - (j + 1) * rise;
    B(centre - 1.933, y, base - 0.088, centre + 1.933, y + tread, h, bed);
    B(centre - 1.916, y, h - 0.048, centre + 1.916, y + tread + 0.016, h, ash);
    B(centre - 1.91, y + tread - 0.034, h, centre + 1.91, y + tread - 0.006, h + 0.004, bronze);
  }
  for (const s of sides) {
    const x = centre + s * 1.825;
    B(x + s * 0.09, front + 0.323, 0.064, x + s * 0.482, 290.97, 4.814, grey);
    for (const [a, b] of [
      [front + 0.362, descent],
      [descent + count * tread, 291.264],
    ]) {
      const f = a < descent ? landing : base;
      for (const q of [f + 0.09, f + 0.246, f + 1.1, 3.62, 4.373])
        B(x, a, q, x + s * 0.207, b, q + 0.084, q > 3 ? ash : oak);
      B(x + s * 0.024, a, f, x + s * 0.129, b, f + 1.16, bronze);
      for (let u = a + 0.026; u < b - 0.509; u += 0.536)
        B(
          x + s * 0.009,
          u,
          f + 0.309,
          x + s * 0.026,
          u + 0.483,
          f + 1.063,
          new M(d.tint(0x785039, 0.061), 0.0218),
        );
    }
    const hand = (u, h) => v(x - 0.147 * s, u, h + 0.916);
    chain(
      [
        hand(descent - 0.49, landing),
        hand(descent, landing),
        hand(descent + tread * count, base),
        hand(descent + tread * count + 0.49, base),
      ],
      0.038,
      oak,
      8,
    );
    for (let i = 0; i <= count; i += 2) {
      const p = hand(descent + i * tread, landing - i * rise);
      rod(p, p.add(v(s * 0.277, 0, -0.149)), 0.024, iron);
    }
  }
  for (let j = 0; j < 6; j++) {
    const y = 273.45 + j * 3.099,
      h = j < 3 ? landing : base;
    const spring = j < 4 ? 3.733 : 3.268;
    arch(centre, y, spring, 1.678, 4.584 - spring, 0.183, 0.237, ash, 20);
    arch(centre, y - 0.063, spring, 1.642, 4.55 - spring, 0.049, 0.339, light, 20);
    for (const s of sides) {
      const x = centre + s * 1.798;
      pole(x, y + 0.115, h, spring, 0.127, ash);
      for (const z of [h + 0.167, spring - 0.219, spring - 0.113])
        turn(x, y + 0.115, z, z + 0.092, 0.153, 0.183, light);
    }
    const yy = y - 0.978;
    pole(centre, yy, 4.373, 4.813, 0.037, bronze);
    turn(centre, yy, 4.227, 4.393, 0.193, 0.045, bronze);
    pole(centre, yy, 3.966, 4.227, 0.147, lamp, 8);
    turn(centre, yy, 3.907, 3.976, 0.067, 0.181, bronze);
    for (let i = 0; i < 6; i++)
      pole(
        centre + 0.147 * Math.cos((tau * i) / 6),
        yy + 0.147 * Math.sin((tau * i) / 6),
        3.963,
        4.237,
        0.011,
        iron,
        5,
      );
    emitter(v(centre, yy, 4.06), 5.61, 8.9, 0xffdaa1, 3);
  }
  B(centre - 2.18, front + 0.328, 4.678, centre + 2.18, 291.146, 4.801, bed);
}
