import { box, face, rod, PI, B, tile, steel } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { Wall, Dice, slabs } from './design.js';
import { willPlaza, willRibbon, blind as _blind } from './heritage-willcocks.js';
import { glazing } from './interiors.js';

export const campusBronze = 0x332e2c;

export const neutral = 0x9f9b94;

export const anodized = 0xa6a9a8;

export const spandrel = 0x675044;

export const limestone = 0xcbbfb1;

export const concrete = 0xb2a9a1;

export function soffit(c, w, d, tint = 0xffdda9, light = 2.42) {
  box(c.sub(new V(0.5 * w, 0.5 * d, 0.005)), c.add(new V(0.5 * w, 0.5 * d, 0.054)), new M(0x5f5c58, 0.25));
  face(c.sub(new V(0.466 * w, -0.447 * d, 0.007)), X.scale(0.932 * w), Y.scale(-0.894 * d), new M(tint, light));
}

export function stand(x, y, z, w = 0.735, turn = 0) {
  let axis = new V(Math.sin(turn), Math.cos(turn), 0);
  for (let i of [-1, 1]) {
    let c = new V(x, y, z).add(axis.scale(0.5 * w * i));
    rod(c.clone(), c.add(Z.scale(0.079)), 0.082, new M(0x4d4942, 0.31));
    rod(c.clone(), c.add(Z.scale(0.721)), 0.022, new M(0x999997, 0.63));
  }
  let q = new V(x, y, z + 0.721);
  let last = q.sub(axis.scale(w * 0.5));
  for (let i = 1; i <= 14; i++) {
    let a = (i * PI) / 14;
    let n = q.sub(axis.scale(Math.cos(a) * w * 0.5)).add(Z.scale(0.107 * Math.sin(a)));
    rod(last.clone(), n.clone(), 0.023, new M(0xb4b4ae, 0.64), 7);
    last = n;
  }
  block(x - 0.056, y - 0.32, x + 0.056, y + 0.32);
}

// Wilson Hall, 40 and 30. Two storeys of colonnade below narrower
// residential ribbons, independent blind depths and inset glazed corners.
export function campusWilson() {
  group('New College / Wilson Hall and north court');
  let f = new Wall(11.55, 1);
  let a = 182.75,
    b = 230.05,
    bay = (b - a) / 7;
  let rnd = new Dice(40073);
  B(172.57, 29.23, 0.145, 179.92, 67.71, 8.02, tile('wine', 3.1, 0xb3a296));
  B(175.2, 15.67, 0.14, 181.6, 39.7, 14.59, tile('wine', 3.1, 0xc3aca4));
  for (let x of [175.34, 176.86, 178.39, 179.93]) {
    for (let j = 0; j < 4; j++) {
      let z = 1.73 + j * 3.11;
      B(x, 15.54, z, x + 1.31, 15.687, z + 1.355, new M(0x3b3d39, 0.24));
      B(x - 0.05, 15.38, z - 0.133, x + 1.36, 15.675, z, new M(0xc3bbb2, 0.14));
      B(x + 0.56, 15.45, z, x + 0.61, 15.61, z + 1.365, new M(campusBronze, 0.47));
    }
  }
  B(178.63, 24.7, 0.14, 232, 25.138, 17.77, tile('wine', 3.1, 0xb4998a));
  B(180.9, 13.79, 0.14, 183.07, 25.19, 17.69, tile('wine', 3.1, 0xd1a69b));
  f.part(a, b, 6.09, 13.41, 0.139, 17.9, tile('wine', 3.1, 0xd4b5a9));
  f.part(a, b, 1.17, 6.17, 17.51, 18.13, new M(0x6e6862));
  f.part(a - 0.1, b + 0.1, 0.49, 6.3, 5.72, 6.31, new M(0xaba49f));
  f.part(a, b, 0.344, 5.99, 3.02, 3.228, new M(0xb3ada2));
  f.part(a, b, 0.58, 6.17, 0.125, 0.19, tile('sidewalk', 1.8, 0xb7aaa0));
  slabs(177.4, 230.56, 9.49, 13.47, 0.155, 1.696, 1.4, 0xdbcfc3);
  for (let j = 0; j <= 7; j++) {
    let x = a + j * bay;
    f.col(x, 0.215, 0.153, 5.812, 0.571, 1.235, tile('grit', 2.13, 0xb4ada6), 4);
    f.part(x - 0.292, x + 0.292, 0.206, 1.48, 0.155, 0.328, new M(0x776d65));
    if (j != 7) {
      let l = x + 0.296,
        r = x + bay - 0.296;
      f.part(l, r, 0.264, 0.707, 2.75, 3.854, tile('grit', 2.34, 0xc2bbb3));
      f.part(l, r, 0.29, 0.44, 3.845, 3.904, new M(0x908780, 0.27));
      for (let i = 1; i < 4; i++) {
        let m = l + (r - l) * i * 0.25;
        f.part(m - 0.006, m + 0.006, 0.262, 0.279, 2.758, 3.851, new M(0x807870));
      }
      f.glass(l, r, 0.59, 3.901, 5.712, 4, 0.067, campusBronze);
      willPlaza(f, l, r, j);
      f.part(l, l + 0.093, 1.31, 6.12, 0.164, 5.73, new M(0x837872));
      f.panel(l, r, 6.053, 0.176, 5.74, new M(0x81715e));
      for (let h of [2.973, 5.638]) {
        soffit(f.p(l + 1.39, 1.89, h - 0.051), 1.75, 0.199, 0xffe0c7, 2.69);
        soffit(f.p(r - 1.68, 1.541, h - 0.058), 1.75, 0.199, 0xffe3cb, 2.79);
        f.part(l + 0.36, r - 0.35, 3.44, 4.02, h - 2.035, h - 1.982, new M(0x9d7a57));
        for (let u = l + 0.6; u < r - 0.7; u += 1.02) {
          f.part(u, u + 0.482, 4.032, 4.22, h - 2.49, h - 1.82, new M(rnd.pick([0x6c5446, 0x6d4d38, 0x55392b])));
        }
      }
      if (!j) {
        let mid = (l + r) * 0.5;
        f.doors(mid, 0.968, 0.176, 1.056, 2.324, campusBronze, 4);
        f.glass(l, mid - 2.158, 0.968, 0.176, 2.704, 1, 0.059, campusBronze);
        f.glass(mid + 2.158, r, 0.968, 0.176, 2.704, 1, 0.059, campusBronze);
        f.panel(mid - 2.17, mid + 2.17, 0.976, 2.536, 2.73, glazing());
        for (let k = 0; k < 4; k++) {
          let c = f.p(mid + (k - 1.5) * 1.056, 0.936, 1.477);
          rod(c.clone(), c.sub(Y.scale(0.004)), 0.067, new M(0xc1c4bf, 0.09), 14);
          f.part(c.x - 0.23, c.x + 0.23, 0.923, 0.936, 0.66, 0.673, new M(0xc2c3bb));
        }
        f.text('40', mid - 0.965, 0.235, 3.307, 1.547, 0.566, 0.042, new M(0x2f292a));
        f.text('WILSON', mid + 1.449, 0.234, 3.473, 1.767, 0.214, 0.037, new M(0x30282b));
        f.text('HALL', mid + 1.451, 0.234, 3.117, 1.083, 0.196, 0.037, new M(0x30282b));
        for (let dx of [-1.517, 1.517]) {
          soffit(f.p(mid + dx, 0.644, 2.711), 0.607, 0.23, 0xfce1a7, 2.51);
        }
      } else {
        f.glass(l, r, 1.616, 0.175, 2.763, 4, 0.052, campusBronze);
        f.part(l, r, 1.607, 1.78, 0.19, 0.306, new M(0x3a332c));
        for (let k = 1; k < 4; k++) {
          stand(l + 0.48 + k * 1.391, 10.464, 0.154, 0.72, 0.041 * (k - 1));
        }
      }
    }
  }
  for (let j = 0; j < 3; j++) {
    let z = 6.28 + j * 3.258;
    f.part(a, b, -0.031, 0.44, z, z + 2.043, new M(0x94847b));
    f.bond(a, b, z, z + 2.04, -0.051, rnd.tint(0x81534b, 0.04), 0.211, 0.073);
    f.part(a - 0.034, b + 0.034, -0.099, 0.61, z + 2.036, z + 2.121, new M(0xcbbcb0, 0.3));
    f.part(a, b, -0.039, 6.093, z + 3.118, z + 3.259, new M(0x82796c));
    f.part(a, b, 0.064, 6.128, z - 0.055, z + 0.07, new M(0xb6a799));
    f.part(a, a + 0.16, 0.046, 6.29, z, z + 3.204, tile('wine', 3.1, 0xaa8c7e));
    f.part(b - 0.16, b, 0.046, 6.29, z, z + 3.204, tile('wine', 3.1, 0xc3a7a1));
    for (let i = 0; i < 28; i++) {
      let l = a + 0.12 + ((b - a - 0.24) * i) / 28,
        r = a + 0.12 + ((b - a - 0.24) * (i + 1)) / 28;
      willRibbon(f, l, r, z, i, j);
      let drop = rnd.sample(0.061, 1.04);
      if (drop > 0.26) {
        let tint = rnd.pick([0xa99681, 0xc3beb3, 0x8c8582, 0x717274, 0xb8ae9a, 0x746d6b]);
        _blind(f, l, r, z + 3.154, drop, tint);
      }
      if (i % 2 == 0) {
        f.part(l, l + 0.073, 0.271, 6.11, z + 0.063, z + 3.106, new M(0x8a8074));
        f.panel(l, l + 3.42, 5.984, z + 0.062, z + 3.121, new M(rnd.pick([0xa09a8b, 0x675c52, 0x766958, 0x93836d])));
        if (rnd.sample() < 0.37) {
          soffit(f.p(l + 1.16, 2.41, z + 3.04), 0.71, 0.225, 0xffd599, 2.023);
        }
      }
    }
  }
  f.part(a, b, -0.029, 4.57, 16.034, 18.197, new M(0x815950));
  f.bond(a, b, 16.034, 18.198, -0.049, 0x79504a, 0.211, 0.073);
  f.part(a - 0.099, b + 0.092, -0.14, 4.62, 18.192, 18.277, new M(0x6d6a6a, 0.34));
  f.part(a, b, 0.08, 4.579, 18.278, 18.387, new M(0x99928a, 0.396));
  f.part(a, b, -0.059, 0.657, 5.714, 6.334, tile('grit', 2.9, 0xc1bcb3));
  f.part(181.58, 182.527, 0.22, 1.877, 0.144, 5.698, tile('grit', 2.8, 0xa29b98));
  f.part(181.65, 182.417, 0.07, 0.248, 0.85, 1.71, new M(0xb6b1aa));
  for (let i = 0; i < 16; i++) {
    f.part(181.693, 182.386, 0.047, 0.074, 0.9 + i * 0.047, 0.915 + i * 0.047, new M(steel));
  }
  block(181.61, 11.695, 230.16, 25.0);
  block(175.2, 15.539, 181.61, 31);
  block(180.9, 13.79, 181.61, 15.54);
}
