import { quad, face, PI } from '../core/geometry.js';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X } from '../../../simulation/chinatown/coordinates.js';

export function maple(at, hue) {
  let outline = [
    [0, 0.48],
    [0.087, 0.312],
    [0.161, 0.353],
    [0.115, 0.078],
    [0.255, 0.233],
    [0.272, 0.171],
    [0.413, 0.201],
    [0.367, 0.062],
    [0.419, 0.03],
    [0.207, -0.139],
    [0.233, -0.226],
    [0.022, -0.191],
    [0.026, -0.43],
    [0, -0.43],
  ];
  for (let s of [-1, 1]) {
    let center = at(0, -0.06);
    for (let j = 1; j < outline.length; j++) {
      let a = at(outline[j - 1][0] * s, outline[j - 1][1]),
        b = at(outline[j][0] * s, outline[j][1]);
      if (s > 0) {
        [a, b] = [b, a];
      }
      if (j <= 11) {
        quad(center.clone(), a.clone(), b.clone(), center.clone(), new M(hue));
      }
    }
  }
  quad(at(-0.02, -0.43), at(0.02, -0.43), at(0.022, -0.167), at(-0.022, -0.167), new M(hue));
}

export function souvenir(p, seed) {
  let bg = [0xb02132, 0x344567, 0x253c49, 0xbc2a35, 0xe9d3aa, 0x6b5266][seed % 6];
  let fg = seed % 6 == 4 ? 0x921f2d : 0xe7d6b4;
  if (p.w > 0.36 && p.h > 0.115) {
    bg = 0xda7826;
    fg = 0x49181b;
  }
  p.slab(0.5, 0.5, 0.96, 0.95, new M(bg, 0.28), 0.001, 0.0006);
  if (p.w > 0.36) {
    p.print(p.h > 0.115 ? '10 FOR 8.99' : 'CANADA', 0.5, 0.539, 0.86, 0.63, new M(fg, 0.21), 0.002, 0.003);
    return;
  }
  if (seed % 3 == 0 || p.h > p.w * 1.56) {
    maple((x, y) => {
      return p.pt(0.5 + x * 0.854, 0.516 + y * 0.705, 0.0034);
    }, fg);
    p.slab(0.5, 0.117, 0.601, 0.022, new M(fg), 0.001, 0.0021);
  } else {
    p.slab(0.5, 0.178, 0.689, 0.036, new M(fg), 0.001, 0.002);
    p.slab(0.55, 0.527, 0.058, 0.636, new M(fg), 0.001, 0.002);
    p.slab(0.55, 0.612, 0.251, 0.064, new M(fg), 0.001, 0.002);
    for (let i = 0; i < 3; i++) {
      p.slab(0.231 + i * 0.083, 0.267 + i * 0.039, 0.062, 0.17 + 0.079 * i, new M(fg), 0.001, 0.002);
    }
  }
}

export function packet(p, seed) {
  let bg = [0x832333, 0x1e3545, 0xa0322b, 0x295570, 0x574437][seed % 5];
  let fg = seed % 2 ? 0xe1c29a : 0xe6d9c6;
  face(p.pt(0.037, 0.753, 0.001), p.u.scale(p.w * 0.926), p.t.scale(p.h * 0.148), new M(bg, 0.24));
  face(p.pt(0.183, 0.795, 0.0015), p.u.scale(p.w * 0.653), p.t.scale(p.h * 0.036), new M(0xe7d7bf, 0.12));
  if (seed % 6 == 0) {
    return;
  }
  let relief = (x, y, z) => {
    return p.pt(x, y, z);
  };
  if (seed % 3 == 1) {
    maple((x, y) => {
      return relief(0.5 + x * 0.665, 0.438 + y * 0.567, 0.0014);
    }, 0xa11d2a);
  } else {
    let a = relief(0.139, 0.159, 0.0006);
    face(a.clone(), p.u.scale(p.w * 0.72), p.t.scale(p.h * 0.56), new M(bg, 0.27));
    for (let i = 0; i < 5; i++) {
      let k = i == 2 ? 0.432 : 0.093 + 0.053 * ((i + seed) % 4);
      face(
        relief(0.202 + i * 0.13, 0.223, 0.0011),
        p.u.scale(p.w * (i == 2 ? 0.041 : 0.093)),
        p.t.scale(p.h * k),
        new M(fg, 0.26),
      );
    }
    face(relief(0.382, 0.494, 0.0017), p.u.scale(p.w * 0.223), p.t.scale(p.h * 0.042), new M(fg, 0.19));
  }
}

export function banner(x, front, back) {
  let at = (f, t) => {
    let crease = 0.008 * Math.cos(27 * f + 4 * t) + 0.007 * Math.cos(57 * f - 2 * t);
    return new V(
      x - 0.116 + crease,
      back - 0.074 - f * (back - front - 0.141),
      1.299 + 0.673 * t - 0.013 * Math.sin(PI * f),
    );
  };
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 8; j++) {
      let a = i / 24,
        b = (i + 1) / 24,
        z = j / 8,
        h = (j + 1) / 8;
      quad(at(a, z), at(b, z), at(b, h), at(a, h), new M(i < 6 || i >= 18 ? 0xae1e31 : 0xddd7c8, 0.107));
    }
  }
  maple((f, t) => {
    return at(0.5 + f * 0.446, 0.505 + t * 0.842).sub(X.scale(0.027));
  }, 0xb02537);
}
