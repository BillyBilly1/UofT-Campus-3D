import { M, block, group } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Z, X } from '../../../simulation/campus/coordinates.js';
import { rod, quad, B as _B, PI } from '../core/geometry.js';
import { glazing, shopPane, upperPane } from './interiors.js';
import { cityscapeRoof } from './context.js';
import { Front } from './context-skin.js';
import { label } from './design.js';
import { cycle as _cycle } from '../../../simulation/campus/context-traffic.js';
import { surface } from '../../../simulation/campus/grade.js';

export const robartsCloseSilver = new M(0x9fa9a7, 0.442);

export const robartsCloseBlack = new M(0x282f32, 0.301);

export const robartsCloseSeal = new M(0x383f40, 0.273);

export const chalk = new M(0xd8d4bf, 0.0218);

export const oak = new M(0xb9854f, 0.0218);

export const robartsCloseSand = new M(0xb8ab97, 0.0214);

export const robartsCloseConcrete = new M(0xa79f92, 0.0214);

export const ceiling = new M(0xbfbbb0, 0.0214);

export const lamp = new M(0xfff3dc, 1.573);

// The two triangular faces over the revolving doors share a single
// lower vertex and split as they rise. The end joints tilt with them.
export class Fold {
  constructor(base = new V(), top = new V()) {
    this.base = base;
    this.top = top;
  }
}

export const skinline = [
  new Fold(new V(347.85, 259.13), new V(347.85, 259.13)),
  new Fold(new V(342.17, 257.681), new V(342.32, 255.79)),
  new Fold(new V(333.68, 259.954), new V(333.97, 258.13)),
  new Fold(new V(333.68, 259.954), new V(330.56, 260.99)),
  new Fold(new V(331.8, 270.58), new V(330.13, 270.59)),
  new Fold(new V(330.64, 291.73), new V(330.117, 291.73)),
  new Fold(new V(331.26, 313.71), new V(330.1, 313.72)),
  new Fold(new V(332.91, 320.14), new V(330.63, 320.14)),
  new Fold(new V(334.34, 325.819), new V(333.14, 327.59)),
  new Fold(new V(338.34, 325.741), new V(338.34, 326.17)),
  new Fold(new V(347.82, 323.63), new V(347.82, 323.63)),
];

export const robartsCloseDeck = [4.853, 9.432, 14.02, 18.611, 23.28];

export function robartsCloseCorner(side, h) {
  let k = skinline[side];
  return k.base
    .add(k.top.sub(k.base.clone()).scale((h - robartsCloseDeck[0]) / (robartsCloseDeck[4] - robartsCloseDeck[0])))
    .add(Z.scale(h));
}

export function screen(i) {
  let width = skinline[i].top.sub(skinline[i + 1].top.clone()).len();
  let n = Math.max(1, Math.trunc(Math.round(width / 1.725)));
  let p = (t, z) => {
    let a = robartsCloseCorner(i, z);
    return a.add(
      robartsCloseCorner(i + 1, z)
        .sub(a)
        .scale(t / n),
    );
  };
  for (let j = 0; j < n; ++j) {
    let a = p(j, robartsCloseDeck[0]),
      b = p(j + 1, robartsCloseDeck[0]);
    if (b.sub(a).len() > 0.06) {
      rod(a.clone(), b.clone(), 0.114, duplicate(robartsCloseSilver), 5);
      rod(a.sub(Z.scale(0.148)), b.sub(Z.scale(0.148)), 0.054, duplicate(robartsCloseSeal), 5);
    }
    rod(p(j, robartsCloseDeck[4]), p(j + 1, robartsCloseDeck[4]), 0.108, duplicate(robartsCloseSeal), 5);
    for (let k = 0; k < 4; ++k) {
      let z = robartsCloseDeck[k],
        h = robartsCloseDeck[k + 1];
      let A = p(j, z),
        B = p(j + 1, z),
        C = p(j + 1, h),
        D = p(j, h);
      let g = glazing(shopPane);
      if (B.sub(A).len() > 0.01) {
        quad(A.clone(), B.clone(), C.clone(), D.clone(), duplicate(g));
      } else {
        quad(A.clone(), C.clone(), D.clone(), D.clone(), duplicate(g));
      }
      rod(A.clone(), D.clone(), j == 0 ? 0.067 : 0.033, duplicate(robartsCloseSeal), 5);
      if (j == n - 1 && i == 9) {
        rod(B.clone(), C.clone(), 0.073, duplicate(robartsCloseSilver), 5);
      }
      for (let z0 of [h - 1.182, h - 0.938, h - 0.074]) {
        rod(p(j, z0), p(j + 1, z0), z0 > h - 0.1 ? 0.041 : 0.023, duplicate(robartsCloseSeal), 5);
      }
      let outward = Z.cross(C.sub(D)).unit();
      let rail = (q, v) => {
        return p(q, v).add(outward.scale(0.012));
      };
      quad(
        rail(j, h - 0.259),
        rail(j + 1, h - 0.259),
        rail(j + 1, h - 0.09),
        rail(j, h - 0.09),
        new M(0x708d98, 0.443),
      );
      quad(
        rail(j, h - 0.981),
        rail(j + 1, h - 0.981),
        rail(j + 1, h - 0.945),
        rail(j, h - 0.945),
        new M(0x8da9b4, 0.478),
      );
      let at = (q, v) => {
        return p(q, v).sub(outward.scale(0.086));
      };
      quad(at(j, h - 0.311), at(j + 1, h - 0.311), at(j + 1, h - 0.062), at(j, h - 0.062), new M(0xbdced1, 0.293));
    }
  }
}

export function robartsCloseSlab(z, roofDeck) {
  let outline = [];
  for (let i = 0; i < 11; ++i) {
    let q = robartsCloseCorner(i, z);
    // The slab meets the inside of the curtain gasket. Shrinking the
    // whole polygon by a fixed percentage left a 47 cm light leak.
    q.x = 347.85 + (q.x - 347.85) * 0.998;
    q.y = 293.5 + (q.y - 293.5) * 0.999;
    if (outline.length > 0 && outline[outline.length - 1].sub(q).len() < 0.03) {
      continue;
    }
    outline.push(q);
  }
  cityscapeRoof(duplicate(outline), z, roofDeck ? new M(0x676e72, 0.0216) : new M(0x9d9587, 0.0216));
  cityscapeRoof(duplicate(outline), z - 0.349, duplicate(ceiling), true);
  for (let i = 0; i < outline.length; ++i) {
    let a = outline[i].clone(),
      b = outline[(i + 1) % outline.length].clone();
    quad(a.clone(), b.clone(), b.sub(Z.scale(0.349)), a.sub(Z.scale(0.349)), new M(0xbcc1b8, 0.0214));
    if (z === robartsCloseDeck[0]) {
      rod(a.sub(Z.scale(0.325)), b.sub(Z.scale(0.325)), 0.044, robartsCloseSilver, 6);
      rod(a.sub(Z.scale(0.074)), b.sub(Z.scale(0.074)), 0.039, robartsCloseSeal, 6);
    }
    if (!roofDeck) {
      rod(a.add(Z.scale(0.115)), b.add(Z.scale(0.115)), 0.061, duplicate(robartsCloseSilver), 5);
      rod(a.add(Z.scale(0.937)), b.add(Z.scale(0.937)), 0.036, duplicate(robartsCloseSilver), 5);
    }
  }
}

export function roofPlant(p, h) {
  let zinc = new M(0x676862, 0.273),
    cold = new M(0x535856, 0.296);
  cityscapeRoof(duplicate(p), h, duplicate(zinc));
  for (let i = 0; i < p.length; ++i) {
    let w = new Front(p[i].clone(), p[(i + 1) % p.length].clone());
    w.panel(0, w.width, 23.112, h, 0.008, duplicate(cold));
    w.ledge(0, w.width, h - 0.14, h + 0.027, -0.016, 0.182, duplicate(robartsCloseSilver));
    for (let x = 0.022; x < w.width - 0.046; x += 0.482) {
      w.ledge(x, x + 0.043, 23.28, h - 0.073, 0.005, 0.091, duplicate(zinc));
    }
    if (w.width > 4) {
      for (let j = 1; j < 16; ++j) {
        w.ledge(0.144, w.width - 0.121, 23.311 + j * 0.282, 23.366 + j * 0.282, 0.098, 0.171, duplicate(zinc));
      }
    }
  }
}

export function studyFloor(floor) {
  let z = robartsCloseDeck[floor],
    h = robartsCloseDeck[floor + 1];
  _B(346.62, 263.37, z, 347.71, 319.91, h, new M(0x65737c, 0.0218));
  for (let k = 0; k < 10; ++k) {
    let y = 265.04 + k * 5.872;
    _B(337.156, y - 0.221, z, 337.641, y + 0.226, h - 0.312, duplicate(chalk));
    _B(344.156, y - 0.223, z, 344.641, y + 0.226, h - 0.312, duplicate(chalk));
    _B(333.526, y - 0.147, h - 0.624, 346.639, y + 0.139, h - 0.338, duplicate(ceiling));
    for (let a of [335.47, 341.47]) {
      _B(a, y + 0.528, h - 0.749, a + 0.084, y + 4.818, h - 0.693, duplicate(lamp));
    }
    if ((k + floor) % 3 == 1) {
      _B(341.21, y - 0.064, z, 346.75, y + 3.973, z + 3.23, duplicate(oak));
      _B(341.17, y + 0.141, z + 0.427, 341.23, y + 3.777, z + 3.011, new M(0x4a565b, 0.32));
      _B(341.11, y + 1.9, z + 0.395, 341.17, y + 1.949, z + 3.037, duplicate(robartsCloseSeal));
      _B(341.56, y - 0.081, z + 2.817, 346.354, y - 0.061, z + 2.904, duplicate(lamp));
    }
    if (k == 0 || k == 9) {
      continue;
    }
    let x = k % 2 ? 333.049 : 333.14;
    _B(x, y + 0.135, z + 0.719, x + 0.804, y + 5.571, z + 0.79, duplicate(chalk));
    for (let yy of [y + 0.301, y + 2.81, y + 5.421]) {
      _B(x + 0.117, yy, z, x + 0.702, yy + 0.054, z + 0.723, duplicate(robartsCloseSeal));
      _B(x + 0.06, yy, z + 0.789, x + 0.738, yy + 0.061, z + 1.173, new M(0xb7ab86, 0.0218));
    }
    for (let j = 0; j < 4; ++j) {
      let u = y + 0.852 + j * 1.22,
        t = x + 1.151 + 0.119 * Math.sin(u * 3.1);
      let fabric = new M((j + floor) % 3 ? 0x526a6c : 0xb56747, 0.0218);
      _B(t - 0.209, u - 0.239, z + 0.414, t + 0.206, u + 0.242, z + 0.481, duplicate(fabric));
      _B(t + 0.176, u - 0.212, z + 0.466, t + 0.232, u + 0.208, z + 0.889, duplicate(fabric));
      rod(new V(t, u, z + 0.036), new V(t, u, z + 0.432), 0.036, duplicate(robartsCloseSeal), 5);
      _B(t - 0.157, u - 0.163, z, t + 0.162, u + 0.163, z + 0.064, duplicate(robartsCloseSeal));
    }
  }
  let x = 336.487,
    dy = floor % 2 ? -1 : 1,
    y = dy > 0 ? 261.91 : 270.59;
  for (let i = 0; i < 26; ++i) {
    let s = y + dy * i * 0.333,
      k = z + ((h - z) * (i + 1)) / 26;
    _B(x, s, k - 0.138, x + 2.211, s + dy * 0.353, k, duplicate(chalk));
  }
  for (let a of [x, x + 2.211]) {
    let p = new V(a, y, z + 0.948),
      q = new V(a, y + dy * 8.658, h + 0.948);
    rod(p.clone(), q.clone(), 0.038, duplicate(robartsCloseSilver), 6);
    for (let j = 0; j <= 10; ++j) {
      let a = p.add(q.sub(p).scale(j * 0.1));
      rod(a.sub(Z.scale(0.98)), a.clone(), 0.016, duplicate(robartsCloseSilver), 5);
    }
  }
}

export function barrel(w, c) {
  let q = w.at(c, 0.169, 0);
  let anodized = new M(0x9da49d, 0.498);
  rod(q.add(Z.scale(2.54)), q.add(Z.scale(2.861)), 0.797, duplicate(anodized), 24);
  rod(q.add(Z.scale(2.523)), q.add(Z.scale(2.559)), 0.809, duplicate(robartsCloseSeal), 24);
  rod(q.add(Z.scale(2.856)), q.add(Z.scale(2.881)), 0.812, duplicate(robartsCloseBlack), 24);
  rod(q.clone(), q.add(Z.scale(2.531)), 0.048, duplicate(robartsCloseSilver), 8);
  for (let side of [-1, 1]) {
    let arc = (angle) => {
      return q.add(w.u.scale(0.776 * Math.cos(angle) * side)).add(w.n.scale(0.776 * Math.sin(angle)));
    };
    for (let j = 0; j < 7; ++j) {
      let a = arc(-0.91 + 0.26 * j),
        b = arc(-0.91 + 0.26 * (j + 1));
      quad(a.clone(), b.clone(), b.add(Z.scale(2.529)), a.add(Z.scale(2.529)), glazing());
      rod(a.clone(), b.clone(), 0.031, duplicate(anodized), 6);
      if (j == 0 || j == 6) {
        let p = (j ? b : a).clone();
        rod(p.clone(), p.add(Z.scale(2.554)), 0.031, duplicate(robartsCloseSilver), 5);
      }
    }
  }
  for (let j = 0; j < 3; ++j) {
    let angle = (2 * PI * j) / 3 + c;
    let b = q.add(w.u.scale(0.754 * Math.cos(angle))).add(w.n.scale(0.754 * Math.sin(angle)));
    quad(q.clone(), b.clone(), b.add(Z.scale(2.51)), q.add(Z.scale(2.51)), glazing());
    rod(b.clone(), b.add(Z.scale(2.515)), 0.022, duplicate(robartsCloseSeal), 5);
    rod(q.add(Z.scale(0.984)), b.add(Z.scale(0.984)), 0.028, duplicate(anodized), 5);
  }
  block(q.x - 0.736, q.y - 0.572, q.x + 0.736, q.y + 0.562);
}

export function robartsCloseEntrance() {
  let w = new Front(new V(342.02, 258.32), new V(334.1, 260.42));
  w.panel(0, w.width, 0.161, 4.603, 0.002, glazing());
  w.ledge(0, w.width, 3.928, 4.095, -0.09, 0.152, duplicate(robartsCloseSilver));
  for (let j = 0; j <= 9; j++) {
    let x = (w.width * j) / 9;
    w.ledge(x - 0.032, x + 0.032, j == 0 || j == 9 ? 0 : 2.901, 4.576, 0.015, 0.104, duplicate(robartsCloseSilver));
  }
  for (let x of [1.832, 6.665]) {
    w.ledge(x - 0.673, x + 0.677, 0.161, 2.772, 0.029, 0.12, duplicate(robartsCloseBlack));
    w.panel(x - 0.542, x + 0.541, 0.342, 2.611, 0.123, new M(0x344347, 0.357));
    w.panel(x - 0.542, x + 0.541, 0.342, 2.611, 0.147, glazing());
    for (let s of [x - 0.613, x + 0.562]) {
      w.ledge(s, s + 0.067, 0.164, 2.764, 0.126, 0.201, duplicate(robartsCloseSilver));
    }
    w.ledge(x - 0.616, x + 0.631, 2.713, 2.822, 0.054, 0.196, duplicate(robartsCloseSilver));
    w.ledge(x - 0.626, x + 0.629, 0.134, 0.325, 0.085, 0.19, duplicate(robartsCloseSilver));
    rod(w.at(x + 0.415, 0.998, 0.289), w.at(x + 0.415, 1.329, 0.289), 0.021, duplicate(robartsCloseSilver), 6);
  }
  barrel(w, 3.381);
  barrel(w, 5.049);
  w.ledge(-0.061, w.width + 0.076, 4.192, 4.569, -0.043, 0.697, duplicate(robartsCloseSeal));
  label('Robarts Common', w.at(4.196, 4.357, 0.706), w.u.scale(-1), 3.628, 0.226, 0.018, duplicate(chalk));
  for (let i = 0; i < 8; ++i) {
    let a = (w.width * i) / 8,
      b = (w.width * (i + 1)) / 8;
    w.ledge(a, b, 0.122, 0.181, -2.173, 0.876, new M(0x55514b, 0.0216));
    let l = w.at(a, 0.16, 0.093),
      r = w.at(b, 0.16, 0.093);
    block(
      Math.min(l.x, r.x) - 0.023,
      Math.min(l.y, r.y) - 0.023,
      Math.max(l.x, r.x) + 0.023,
      Math.max(l.y, r.y) + 0.023,
    );
  }
  _B(334.23, 264.43, 0.165, 343.267, 264.68, 4.734, new M(0x706458, 0.0218));
  for (let i = 0; i < 5; ++i) {
    let x = 334.43 + i * 1.763;
    _B(x, 261.16, 4.179, x + 0.124, 264.86, 4.243, duplicate(lamp));
    _B(x, 264.378, 0.175, x + 1.66, 264.405, 3.19, new M(0x424748, 0.278));
    _B(x, 264.353, 3.246, x + 1.68, 264.356, 3.339, duplicate(lamp));
  }
}

export function rainScreen(a, b, glass) {
  let w = new Front(a.clone(), b.clone());
  let count = Math.max(1, Math.trunc(Math.round(w.width / 0.914)));
  w.panel(0, w.width, 0.062, 4.635, -0.047, new M(0x303336, 0.0218));
  for (let k = 0; k < count; ++k) {
    let l = (w.width * k) / count,
      r = (w.width * (k + 1)) / count;
    if (glass && k % 5 < 3) {
      w.panel(l, r, 0.223, 4.276, 0.012, new M(0x34464a, 0.182));
      w.panel(l, r, 0.194, 4.394, 0.087, glazing());
      w.ledge(l, l + 0.049, 0.154, 4.364, 0.021, 0.146, duplicate(robartsCloseSilver));
      w.ledge(l, r, 3.13, 3.186, 0.021, 0.146, duplicate(robartsCloseSilver));
    } else {
      w.panel(l + 0.008, r - 0.008, 0.146, 4.352, 0.044, new M(k % 3 ? 0x413c3b : 0x3e3938, 0.21));
      w.ledge(l, l + 0.023, 0.127, 4.383, 0.029, 0.077, duplicate(robartsCloseSeal));
    }
  }
  w.ledge(0, w.width, 4.303, 4.581, -0.294, 0.21, duplicate(robartsCloseSilver));
  w.ledge(0, w.width, 0.078, 0.213, -0.167, 0.141, duplicate(robartsCloseConcrete));
}

export function lower() {
  robartsCloseEntrance();
  rainScreen(new V(334.1, 260.42), new V(331.626, 265.029), true);
  rainScreen(new V(331.626, 265.029), new V(331.978, 274.21), true);
  rainScreen(new V(331.978, 274.21), new V(337.238, 278.481), false);
  rainScreen(new V(337.238, 278.481), new V(337.148, 308.386), false);
  rainScreen(new V(337.148, 308.386), new V(333.917, 312.603), false);
  rainScreen(new V(333.917, 312.603), new V(334.49, 324.371), true);
  rainScreen(new V(334.49, 324.371), new V(347.826, 321.761), false);
  rainScreen(new V(347.851, 260.298), new V(342.02, 258.32), false);
  for (let y of [278.41, 308.348]) {
    rod(new V(333.81, y, 0.109), new V(333.81, y, 4.684), 0.466, duplicate(robartsCloseConcrete), 13);
    rod(new V(333.81, y, 0.133), new V(333.81, y, 0.278), 0.496, duplicate(robartsCloseSand), 13);
    block(333.347, y - 0.454, 334.283, y + 0.454);
  }
  _B(332.51, 276.12, 0.002, 337.183, 310.732, 0.139, duplicate(robartsCloseConcrete));
  for (let i = 0; i < 20; ++i) {
    let y = 280.3 + i * 1.357;
    for (let x of [333.687, 334.567]) {
      rod(new V(x, y, 0.134), new V(x, y, 0.858), 0.027, duplicate(robartsCloseSilver), 6);
    }
    rod(new V(333.685, y, 0.858), new V(334.569, y, 0.858), 0.027, duplicate(robartsCloseSilver), 6);
    if (i % 3 == 1) {
      _cycle(334.118, y + 0.172, i % 2 ? 3.148 : 0.026, i % 2 ? 0x254766 : 0x803c2a);
    }
  }
  block(333.163, 280.138, 335.137, 306.843);
  for (let y = 277.13; y < 311; y += 3.133) {
    _B(331.316, y, 4.287, 337.469, y + 0.226, 4.537, duplicate(ceiling));
    _B(332.563, y + 0.037, 4.238, 335.116, y + 0.182, 4.301, duplicate(lamp));
    for (const x of [332.535,335.107]) {
      _B(x,y+.022,4.223,x+.041,y+.197,4.296,robartsCloseSilver);
    }
    if(y>307)continue;
    for(const x of [331.822,333.371,334.92,336.469]) {
      _B(x,y+.222,4.495,x+.016,y+3.139,4.509,robartsCloseSilver);
    }
    _B(331.815,y+1.671,4.491,337.141,y+1.687,4.511,robartsCloseSilver);
  }
}

export function robartsCloseCommon() {
  group('Robarts Common / west curtain and protected cycle parking');
  for (let i = 0; i < 10; i++) {
    screen(i);
  }
  for (let j = 0; j < 5; ++j) {
    robartsCloseSlab(robartsCloseDeck[j], j == 4);
  }
  for (let j = 0; j < 4; ++j) {
    studyFloor(j);
  }
  roofPlant(
    [new V(347.83, 293.24), new V(347.85, 263.7), new V(337.15, 266.56), new V(336.12, 270.41), new V(336.11, 290.1)],
    28.28,
  );
  roofPlant(
    [new V(347.83, 299.62), new V(336.2, 302.73), new V(336.1, 311.05), new V(338.6, 320.4), new V(347.82, 317.94)],
    28.28,
  );
  _B(347.857, 296.45, 4.037, 357.941, 299.217, 23.216, duplicate(robartsCloseConcrete));
  _B(347.86, 263.048, 0.094, 358.02, 276.413, 4.796, duplicate(robartsCloseConcrete));
  _B(347.86, 317.346, 0.085, 357.88, 323.589, 4.805, duplicate(robartsCloseConcrete));
  rainScreen(new V(347.85, 263.549), new V(347.85, 259.13), false);
  for (let h of [4.786, 9.37, 13.981, 18.55]) {
    _B(347.733, 263.13, h, 347.854, 323.672, h + 0.367, duplicate(ceiling));
    _B(347.743, 263.13, h + 0.363, 347.836, 323.671, h + 4.51, glazing());
  }
  lower();
}

// Shallow relief in the exposed aggregate concrete. The course spacing
// stays in world coordinates across split wings. A narrow return at each
// joint catches light even when the sun strikes almost parallel to it.
export const robartsCloseJoint = new M(0x726d61, 0.0214);

// Shallow relief in the exposed aggregate concrete. The course spacing
// stays in world coordinates across split wings. A narrow return at each
// joint catches light even when the sun strikes almost parallel to it.
export const robartsCloseBuff = new M(0xc5beac, 0.0214);

// Shallow relief in the exposed aggregate concrete. The course spacing
// stays in world coordinates across split wings. A narrow return at each
// joint catches light even when the sun strikes almost parallel to it.
export const robartsCloseRim = new M(0xd1c8b5, 0.0214);

// Shallow relief in the exposed aggregate concrete. The course spacing
// stays in world coordinates across split wings. A narrow return at each
// joint catches light even when the sun strikes almost parallel to it.
export const flint = new M(0x484841, 0.0213);

// Shallow relief in the exposed aggregate concrete. The course spacing
// stays in world coordinates across split wings. A narrow return at each
// joint catches light even when the sun strikes almost parallel to it.
export const robartsCloseShade = new M(0x354247, 0.231);

export function courses(w, a, b, z, h, d) {
  if (b - a < 0.147) {
    return;
  }
  let module = 0.715;
  for (let s = Math.ceil(z / module) * module; s < h - 0.024; s += module) {
    w.panel(a, b, s, s + 0.023, d + 0.014, duplicate(robartsCloseJoint));
    if (s < 20 && b - a > 0.95) {
      quad(
        w.at(a, s + 0.023, d + 0.013),
        w.at(b, s + 0.023, d + 0.013),
        w.at(b, s + 0.041, d + 0.028),
        w.at(a, s + 0.041, d + 0.028),
        duplicate(robartsCloseRim),
      );
    }
  }
}

export function rainLight(w, a, b, z, h, d) {
  w.panel(a, b, z, h, d, duplicate(robartsCloseShade));
  w.panel(a, b, z, h, d + 0.034, glazing(upperPane));
  w.ledge(a, b, z, z + 0.098, d - 0.009, d + 0.138, duplicate(robartsCloseBlack));
  w.ledge(a, b, h - 0.075, h, d - 0.009, d + 0.138, duplicate(robartsCloseBlack));
  for (let k = a + 0.035; k < b - 0.119; k += 1.376) {
    w.ledge(k, k + 0.049, z, h, d - 0.006, d + 0.128, duplicate(robartsCloseSeal));
  }
}

export function robartsCloseSoffit(w, a, b, low, high, d, e, face) {
  if (b <= a || high <= low) {
    return;
  }
  quad(w.at(a, low, d), w.at(b, low, d), w.at(b, high, e), w.at(a, high, e), duplicate(face));
  for (let x of [a, b]) {
    quad(w.at(x, low, d), w.at(x, high, d), w.at(x, high, e), w.at(x, high, e), duplicate(robartsCloseConcrete));
  }
}

// Southwest and southeast exterior returns of the Bissell Building.
// Exterior passages 27991232, 1514597987, 1227523308 run immediately
// south of the original footprint. Preserve the overhang at level 2.
export function robartsCloseLanding(x, y) {
  let z = surface(x, y);
  return Number.isFinite(z) && z > 0.042 && z < 5.4 ? z : 0.165;
}

export function breezeway() {
  group('Bissell / covered south walk');
  let edge = [
    new V(440.62, 339.21),
    new V(432.48, 334.69),
    new V(424.83, 338.67),
    new V(424.68, 338.61),
    new V(415.09, 334.91),
    new V(409.01, 338.41),
    new V(408.7, 347.94),
  ];
  let rear = [
    new V(440.62, 341.69),
    new V(432.48, 337.21),
    new V(424.83, 341.26),
    new V(424.68, 341.19),
    new V(415.09, 337.42),
    new V(411.16, 339.76),
    new V(410.91, 347.94),
  ];
  for (let i = 0; i < 6; ++i) {
    let w = new Front(rear[i].clone(), rear[i + 1].clone());
    let W = w.width;
    quad(
      edge[i].add(Z.scale(6.261)),
      edge[i + 1].add(Z.scale(6.261)),
      rear[i + 1].add(Z.scale(6.261)),
      rear[i].add(Z.scale(6.261)),
      duplicate(robartsCloseSand),
    );
    quad(
      edge[i].add(Z.scale(0.152)),
      rear[i].add(Z.scale(0.152)),
      rear[i + 1].add(Z.scale(0.152)),
      edge[i + 1].add(Z.scale(0.152)),
      new M(0x99958c, 0.0224),
    );
    w.panel(0, W, -0.046, 6.27, 0, duplicate(robartsCloseBuff));
    if (W < 1) {
      continue;
    }
    w.ledge(0, i == 3 ? W - 3.614 : W, 0.073, 0.537, -0.042, 0.146, duplicate(robartsCloseConcrete));
    w.ledge(0.013, W - 0.013, 4.118, 5.703, -0.076, 0.398, duplicate(robartsCloseBuff));
    courses(w, 0, W, 4.27, 5.61, 0.398);
    let last = i == 3 ? W - 3.623 : W - 0.222;
    rainLight(w, 0.216, last, 0.474, 4.16, 0.092);
    w.ledge(0.203, last, 2.539, 2.626, 0.096, 0.317, duplicate(robartsCloseSeal));
    if (i == 3) {
      pairDoors(w, W - 2.097, 0.161, false);
      w.ledge(W - 3.609, W - 0.63, 0.122, 0.157, 0.001, 2.821, new M(0xa39e94, 0.0224));
    }
    w.ledge(0.074, 0.425, -0.021, 6.29, 0.062, 0.615, duplicate(robartsCloseRim));
    w.ledge(W - 0.41, W - 0.077, -0.022, 6.27, 0.061, 0.62, duplicate(robartsCloseBuff));
    for (let j = 0; j < 2; ++j) {
      let c = W * (0.264 + 0.472 * j);
      w.ledge(c - 0.584, c + 0.584, 6.157, 6.269, 0.939, 1.296, duplicate(robartsCloseBlack));
      w.ledge(c - 0.54, c + 0.54, 6.148, 6.195, 0.96, 1.265, duplicate(lamp));
    }
  }
  new Front(edge[6].clone(), rear[6].clone()).panel(0, 2.24, -0.062, 6.27, 0, duplicate(robartsCloseBuff));
}

export function bissell(w, z, h) {
  let W = w.width;
  let end = w.at(W, 0);
  let aboveWalk = Math.min(w.o.y, end.y) < 339.27 && w.o.x < 440.635 && end.x <= w.o.x + 0.005;
  if (w.o.x > 440.54 && end.y < w.o.y - 8) {
    aboveWalk = false;
  }
  if (aboveWalk) {
    z = Math.max(6.259, z);
  }
  w.panel(0, W, z - 0.018, h, 0, duplicate(robartsCloseBuff));
  if (W < 3.91 || h - z < 3.04) {
    courses(w, 0, W, z, h, 0.0);
    return;
  }
  let toe = Math.max(z, 6.314);
  if (z < 6.21) {
    rainLight(w, 0.117, W - 0.113, z + 0.388, 6.07, 0.021);
    w.ledge(0.012, W - 0.012, z + 0.024, z + 0.469, 0.011, 0.217, duplicate(robartsCloseConcrete));
  }
  let bays = Math.max(1, Math.trunc(Math.round(W / 4.59)));
  for (let j = 0; j < bays; ++j) {
    let a = (W * j) / bays,
      b = (W * (j + 1)) / bays;
    w.ledge(a + 0.026, a + 0.474, z, h - 0.587, 0.012, 0.426, duplicate(robartsCloseRim));
    w.ledge(b - 0.431, b - 0.016, z, h - 0.588, 0.008, 0.427, duplicate(robartsCloseBuff));
    courses(w, a + 0.026, a + 0.474, z, h - 0.611, 0.426);
    let lo = toe + 0.41,
      hi = h - 2.27;
    rainLight(w, a + 0.489, b - 0.446, lo, hi, 0.039);
    for (let x of [a + 0.572, b - 1.172]) {
      w.ledge(x, x + 0.586, lo, hi - 1.486, 0.028, 0.799, duplicate(robartsCloseBuff));
    }
    w.ledge(a + 0.539, b - 0.548, hi - 1.494, hi - 0.741, 0.046, 0.807, duplicate(robartsCloseRim));
    for (let y = lo + 3.84; y < hi - 1.495; y += 3.97) {
      w.ledge(a + 1.122, b - 1.112, y, y + 0.273, 0.065, 0.242, duplicate(robartsCloseSeal));
    }
    robartsCloseSoffit(w, a + 0.513, b - 0.458, hi, hi + 0.512, 0.055, 0.572, duplicate(robartsCloseConcrete));
  }
  w.ledge(0.004, W - 0.004, toe - 0.042, toe + 0.58, -0.043, 0.658, duplicate(robartsCloseConcrete));
  w.ledge(0.009, W - 0.009, h - 1.839, h + 0.03, 0.0, 0.512, duplicate(robartsCloseRim));
  courses(w, 0.009, W - 0.009, h - 1.84, h, 0.512);
}

// The Fisher stacks sit above a deep, sharply splayed underside rather
// than a continuous run of punched windows stretching down to the lawn.
export function fisher(w, id, z, h) {
  let W = w.width;
  w.panel(0, W, z - 0.052, h, 0, duplicate(robartsCloseBuff));
  let shaft = id == 138787;
  let base = shaft ? 27.628 : 14.237,
    lip = shaft ? 30.326 : 17.14;
  courses(w, 0, W, z, Math.min(h, base), 0);
  if (h - z < 1.2 || W < (shaft ? 1.3 : 5) || z > base) {
    courses(w, 0, W, Math.max(z, base), h, 0);
    return;
  }
  let d = shaft ? 1.376 : 1.863;
  let miter = (p) => {
    if (shaft) {
      return p.y < 230.49 ? 0.574 : 0.0;
    }
    if ((p.x < 413 && p.y < 241) || (p.x > 428 && p.y < 256.755)) {
      return 0.58;
    }
    return 0;
  };
  let l = -d * miter(w.o.clone()),
    r = W + d * miter(w.at(W, 0));
  let a = w.at(0, base),
    b = w.at(W, base),
    c = w.at(r, lip, d),
    e = w.at(l, lip, d);
  quad(a.clone(), b.clone(), c.clone(), e.clone(), duplicate(robartsCloseSand));
  quad(a.clone(), e.clone(), w.at(0, lip), w.at(0, lip), duplicate(robartsCloseSand));
  quad(b.clone(), w.at(W, lip), c.clone(), c.clone(), duplicate(robartsCloseSand));
  let joints = Math.max(1, Math.trunc(Math.round((r - l) / 0.613)));
  for (let j = 1; j < joints; ++j) {
    let x = a.add(b.sub(a).scale(j / joints)).add(w.n.scale(0.014));
    let y = e.add(c.sub(e).scale(j / joints)).add(w.n.scale(0.014));
    quad(x.clone(), x.add(w.u.scale(0.027)), y.add(w.u.scale(0.027)), y.clone(), duplicate(robartsCloseJoint));
  }
  for (let s of [0, 1]) {
    let p = w.at(s * W, lip),
      q = w.at(l + (r - l) * s, lip, d);
    quad(p.clone(), q.clone(), q.add(Z.scale(h - lip)), p.add(Z.scale(h - lip)), duplicate(robartsCloseConcrete));
  }
  w.ledge(l, r, lip, lip + 0.436, -0.009, d + 0.054, duplicate(robartsCloseRim));
  w.ledge(l, r, h - 0.438, h + 0.038, -0.014, d + 0.083, duplicate(robartsCloseRim));
  if (shaft) {
    w.panel(l, r, lip + 0.417, h - 0.413, d, duplicate(robartsCloseBuff));
    courses(w, l, r, lip + 0.432, h - 0.425, d);
    return;
  }
  let lo = lip + 0.407,
    hi = h - 0.419;
  w.panel(l, r, lo, hi, d - 0.36, duplicate(flint));
  let count = Math.max(2, Math.trunc(Math.round((r - l) / 1.47)));
  for (let i = 0; i < count; ++i) {
    let a = l + ((r - l) * i) / count,
      b = l + ((r - l) * (i + 1)) / count;
    w.ledge(a + 0.007, b - 0.374, lo, hi, d - 0.368, d, duplicate(robartsCloseConcrete));
    for (let x = a + 0.115; x < b - 0.423; x += 0.168) {
      w.panel(x, x + 0.028, lo, hi, d + 0.013, new M(0x817c70, 0.0214));
    }
    w.panel(b - 0.373, b - 0.008, lo + 0.053, hi - 0.074, d - 0.17, glazing(upperPane));
    w.ledge(b - 0.371, b - 0.014, lo + 2.791, lo + 2.871, d - 0.265, d - 0.078, duplicate(robartsCloseBlack));
  }
  if (w.o.x >= 401 && w.o.x < 402 && w.o.y < 232 && z < 0.7) {
    for (let x of [2.72, 4.04, 6.57, 7.88]) {
      w.panel(x, x + 0.623, 0.397, 1.228, 0.067, duplicate(flint));
      for (let t = 0.416; t < 1.197; t += 0.087) {
        w.ledge(x, x + 0.622, t, t + 0.042, 0.071, 0.139, duplicate(robartsCloseSeal));
      }
    }
  }
}

// The small south stair reaches a pair of leaves in the first full
// opening, between the two concrete rises. Clear approach at 388 / 258.
export function stacksEntry(w) {
  let a = 0.363,
    b = 3.604;
  w.ledge(a, b, 0.138, 3.156, 0.017, 0.249, duplicate(robartsCloseBlack));
  w.ledge(a - 0.124, b + 0.122, 0.057, 0.154, 0.017, 1.617, duplicate(robartsCloseConcrete));
  for (let i = 0; i < 2; ++i) {
    let l = a + 0.123 + i * 1.516,
      r = l + 1.467;
    w.panel(l, r, 0.368, 2.778, 0.257, new M(0x485753, 0.232));
    w.panel(l, r, 0.362, 2.772, 0.278, glazing());
    for (let q of [l, r - 0.064]) {
      w.ledge(q, q + 0.065, 0.171, 2.868, 0.218, 0.323, duplicate(robartsCloseSilver));
    }
    w.ledge(l, r, 0.147, 0.351, 0.238, 0.316, duplicate(robartsCloseSilver));
    w.ledge(l, r, 2.758, 2.85, 0.248, 0.318, duplicate(robartsCloseSilver));
    let x = i ? l + 0.182 : r - 0.182;
    rod(w.at(x, 0.957, 0.386), w.at(x, 1.427, 0.386), 0.024, duplicate(robartsCloseSilver), 6);
    for (let z of [0.958, 1.418]) {
      rod(w.at(x, z, 0.272), w.at(x, z, 0.397), 0.024, duplicate(robartsCloseSilver), 6);
    }
  }
  w.ledge(0.142, 3.833, 3.014, 3.509, -0.06, 0.926, duplicate(robartsCloseSeal));
  w.ledge(0.197, 3.79, 3.508, 3.605, -0.04, 0.979, duplicate(robartsCloseSilver));
  w.ledge(0.479, 3.617, 2.992, 3.073, 0.441, 0.572, duplicate(lamp));
}

export function stacks(w, z, h, key) {
  let W = w.width;
  let entry = Math.abs(w.o.x - 387.91) < 0.1 && Math.abs(w.o.y - 259.14) < 0.1;
  w.panel(0, W, z - 0.053, h, 0, duplicate(robartsCloseBuff));
  if (W < 4.388 || h - z < 2) {
    courses(w, 0, W, z, h, 0);
    return;
  }
  let toe = 16.66;
  if (z < toe - 0.18) {
    if (toe - z > 3.87) {
      rainLight(w, 0.083, W - 0.072, z + 0.41, toe - 0.347, 0.039);
      for (let t = 4.017; t < toe - 0.96; t += 4.041) {
        if (t > z) {
          w.ledge(0.021, W - 0.027, t, t + 0.691, 0.052, 0.298, duplicate(robartsCloseConcrete));
        }
      }
      let bays = Math.max(1, Math.trunc(Math.round(W / 4.867)));
      for (let k = 0; k <= bays; k++) {
        if (entry && k == 0) {
          continue;
        }
        let x = ((W - 0.856) * k) / bays;
        w.ledge(x, x + 0.836, z, toe + 0.21, 0.056, 0.581, duplicate(robartsCloseBuff));
        courses(w, x, x + 0.836, z, toe + 0.21, 0.581);
      }
      if (entry) {
        stacksEntry(w);
      }
    }
    w.ledge(0, W, toe - 0.452, toe + 0.113, -0.036, 0.779, duplicate(robartsCloseRim));
  }
  if (h < toe + 0.774) {
    return;
  }
  let lo = Math.max(z, toe),
    hi = h - 0.633;
  let n = Math.max(1, Math.trunc(Math.round(W / 3.52)));
  for (let i = 0; i < n; ++i) {
    let a = (W * i) / n,
      b = (W * (i + 1)) / n;
    let reader = (i == 0 || i == n - 1) && W > 10 && n > 2;
    let s = reader ? 0.538 : 0.362,
      d = reader ? 1.868 : 1.293;
    let sill = reader ? lo + 2.643 : lo + 0.713;
    robartsCloseSoffit(w, a, b, lo - 0.026, sill, 0.019, d, duplicate(robartsCloseSand));
    w.ledge(a, b, sill, sill + 0.347, 0.01, d + 0.071, duplicate(robartsCloseBuff));
    w.ledge(a, b, hi, h + 0.027, -0.006, d + 0.081, duplicate(robartsCloseRim));
    w.panel(a, b, sill + 0.317, hi, d - 0.341, duplicate(robartsCloseShade));
    for (let x of [a, b - s]) {
      w.ledge(x, x + s, sill + 0.293, hi, d - 0.455, d, duplicate(robartsCloseRim));
      if (reader) {
        courses(w, x, x + s, sill + 0.35, hi, d);
      }
    }
    if (reader) {
      w.panel(a + s, b - s, sill + 0.327, hi, d - 0.127, glazing(upperPane));
      for (let y = sill + 0.38; y < hi - 0.181; y += 4.062) {
        w.ledge(a + s, b - s, y, Math.min(y + 0.669, hi), d - 0.317, d + 0.117, duplicate(robartsCloseSeal));
        w.ledge(a + s, b - s, y, Math.min(y + 0.098, hi), d - 0.024, d + 0.159, duplicate(robartsCloseSilver));
      }
      let c = (a + b) * 0.5;
      w.ledge(c - 0.046, c + 0.046, sill + 0.314, hi, d - 0.321, d + 0.154, duplicate(robartsCloseBlack));
    } else {
      let l = a + s + 0.376,
        r = b - s - 0.377;
      if (r > l) {
        w.ledge(
          l,
          r,
          sill + 0.36,
          hi,
          d - 0.389,
          d - 0.043,
          duplicate(((key + (i >>> 0)) >>> 0) % 3 ? robartsCloseConcrete : robartsCloseBuff),
        );
        for (let t = l + 0.123; t < r - 0.048; t += 0.173) {
          w.panel(t, t + 0.039, sill + 0.36, hi, d - 0.023, duplicate(robartsCloseJoint));
        }
      }
      w.panel(a + s, l, sill + 0.33, hi, d - 0.214, glazing(upperPane));
      w.panel(r, b - s, sill + 0.33, hi, d - 0.214, glazing(upperPane));
      for (let y = sill + 0.55; y < hi - 0.28; y += 4.062) {
        for (let t of [a + s, r]) {
          w.panel(t, t + 0.373, y, y + 0.268, d - 0.141, duplicate(robartsCloseBlack));
        }
      }
    }
  }
}

// Doors depend on the final baked approach elevation. The two Fisher
// links share an upper level, reached from Harbord and St George.
export function pairDoors(w, c, z, text) {
  let a = c - 1.37,
    b = c + 1.37;
  w.ledge(a, b, z - 0.184, z + 3.193, -0.036, 0.154, duplicate(robartsCloseBlack));
  for (let j = 0; j < 2; ++j) {
    let l = a + 0.126 + j * 1.271,
      r = l + 1.221;
    w.panel(l, r, z + 0.246, z + 2.672, 0.182, new M(0x4b5651, 0.329));
    w.panel(l, r, z + 0.231, z + 2.684, 0.209, glazing());
    for (let x of [l, r - 0.064]) {
      w.ledge(x, x + 0.062, z - 0.027, z + 2.737, 0.162, 0.269, duplicate(robartsCloseSeal));
    }
    for (let h of [0.011, 0.99, 2.56]) {
      w.ledge(l, r, z + h, z + h + (h < 0.1 ? 0.186 : 0.085), 0.161, 0.258, duplicate(robartsCloseSilver));
    }
    let x = j ? l + 0.177 : r - 0.177;
    rod(w.at(x, z + 0.947, 0.329), w.at(x, z + 1.361, 0.329), 0.018, duplicate(robartsCloseSilver), 6);
    for (let t of [0.947, 1.361]) {
      rod(w.at(x, z + t, 0.229), w.at(x, z + t, 0.332), 0.018, duplicate(robartsCloseSilver), 6);
    }
  }
  w.ledge(a - 0.107, b + 0.109, z + 2.726, z + 3.074, 0.063, 0.441, duplicate(robartsCloseSeal));
  w.ledge(a - 0.168, b + 0.167, z + 3.069, z + 3.328, 0.023, 0.664, duplicate(robartsCloseRim));
  w.ledge(a + 0.373, b - 0.332, z + 3.064, z + 3.084, 0.464, 0.537, duplicate(lamp));
  if (text) {
    label('Robarts Library', w.at(c, z + 2.895, 0.459), w.u.scale(-1), 2.321, 0.156, 0.019, duplicate(chalk));
  }
}

export function fisherBridge(w, z, h, east) {
  let W = w.width;
  w.panel(0, W, z - 0.037, h, 0, duplicate(robartsCloseBuff));
  let c = east ? 10.398 : 9.233;
  let floor = east ? robartsCloseLanding(416.42, 264.06) : robartsCloseLanding(400.32, 255.39);
  for (let k = 8.237; k < h - 1; k += 6.882) {
    let top = Math.min(k + 4.718, h - 0.567);
    rainLight(w, 0.154, W - 0.156, k, top, 0.079);
    w.ledge(0, W, k - 0.541, k + 0.071, -0.026, 0.593, duplicate(robartsCloseRim));
    w.ledge(0, W, top - 0.018, top + 0.456, -0.021, 0.475, duplicate(robartsCloseBuff));
    w.ledge(0.051, W - 0.027, k + 3.136, k + 3.255, 0.11, 0.238, duplicate(robartsCloseSeal));
    courses(w, 0.029, W - 0.028, top + 0.435, Math.min(h, k + 6.28), 0);
  }
  for (let x of [0, W - 1.092]) {
    w.ledge(x, x + 1.092, z, h + 0.079, -0.066, 0.636, duplicate(robartsCloseBuff));
    courses(w, x, x + 1.092, z, h, 0.636);
  }
  for (let side of [-1, 1]) {
    let a = side > 0 ? c + 1.704 : 1.279,
      b = side > 0 ? W - 1.24 : c - 1.704;
    rainLight(w, a, b, floor + 0.279, Math.min(7.593, floor + 4.15), 0.033);
    w.ledge(a, b, floor + 2.676, floor + 2.873, 0.091, 0.252, duplicate(robartsCloseSeal));
    for (let o of [a - 0.147, b + 0.019]) {
      w.ledge(o, o + 0.157, floor - 0.064, 7.748, 0.066, 0.311, duplicate(robartsCloseConcrete));
    }
  }
  w.ledge(1.13, W - 1.13, floor - 0.36, floor - 0.002, -0.026, 0.246, duplicate(robartsCloseConcrete));
  for (let j = -2; j < 2; ++j) {
    w.ledge(
      c + j * 1.27 + 0.009,
      c + (j + 1) * 1.27 - 0.007,
      floor - 0.084,
      floor - 0.008,
      0.231,
      1.836,
      duplicate(robartsCloseConcrete),
    );
  }
  w.ledge(1.104, W - 1.122, floor + 3.563, floor + 3.967, 0.078, 1.587, duplicate(robartsCloseRim));
  for (let x = 1.278; x < W - 1.077; x += 1.57) {
    w.ledge(x, x + 0.097, floor + 3.374, floor + 3.587, 0.07, 1.524, duplicate(robartsCloseSeal));
    w.ledge(x + 0.098, x + 0.226, floor + 3.531, floor + 3.613, 0.36, 1.342, duplicate(lamp));
  }
  pairDoors(w, c, floor, true);
}

export function eastCorner() {
  group('Robarts Library / east stilt and cantilever');
  let back = new Front(new V(439.49, 298.11), new V(439.53, 291.66));
  for (let j = 0; j < 5; ++j) {
    let y = 290.811 + 1.524 * j;
    _B(439.501, y, 0.088, 445.416, y + 1.515, 0.151, new M(0x9c998e, 0.0224));
  }
  _B(441.089, 290.835, 0.136, 441.111, 298.367, 0.153, duplicate(robartsCloseSeal));
  _B(443.578, 290.835, 0.136, 443.601, 298.367, 0.153, duplicate(robartsCloseSeal));
  rainLight(back, 0.021, back.width - 0.019, 0.191, 34.83, 0.016);
  for (let z = 4.129; z < 34; z += 4.174) {
    back.ledge(0, back.width, z, z + 0.468, -0.059, 0.347, duplicate(robartsCloseBuff));
    back.ledge(0.015, back.width - 0.018, z + 0.529, z + 0.711, 0.012, 0.283, duplicate(robartsCloseSeal));
  }
  for (let y of [291.901, 297.218]) {
    _B(439.47, y, 0.074, 440.809, y + 0.819, 34.798, duplicate(robartsCloseBuff));
    let p = new Front(new V(440.809, y + 0.819), new V(440.809, y));
    courses(p, 0, p.width, 0.225, 34.763, 0);
  }
  _B(443.805, 294.413, 0.073, 444.832, 295.657, 31.552, duplicate(robartsCloseBuff));
  let pier = new Front(new V(444.832, 295.657), new V(444.832, 294.413));
  courses(pier, 0, pier.width, 0, 31.451, 0);
  for (let y of [294.413, 295.657]) {
    let side =
      y > 295 ? new Front(new V(443.805, y), new V(444.832, y)) : new Front(new V(444.832, y), new V(443.805, y));
    courses(side, 0, side.width, 0, 31.466, 0);
  }
  for (let side of [-1, 1]) {
    let corner = new V(445.48, 295.07),
      root = side < 0 ? new V(439.53, 291.66) : new V(439.49, 298.11);
    let w = new Front((side < 0 ? corner : root).clone(), (side < 0 ? root : corner).clone());
    let W = w.width;
    for (let z of [6.746, 14.082, 22.837, 30.271]) {
      w.ledge(0.002, W - 0.002, z, z + 0.879, -1.417, 0.012, duplicate(robartsCloseRim));
      courses(w, 0.004, W - 0.004, z, z + 0.847, 0.012);
    }
    for (let z of [6.717, 14.049]) {
      for (let j = 0; j < 6; ++j) {
        let x = 0.464 + j * 1.03;
        w.ledge(x, x + 0.136, z - 0.288, z, -1.241, -0.093, duplicate(robartsCloseSeal));
      }
    }
    let tip = corner.add(X.scale(3.08));
    quad(
      root.add(Z.scale(31.094)),
      corner.add(Z.scale(31.094)),
      tip.add(Z.scale(34.722)),
      root.add(Z.scale(34.722)),
      duplicate(robartsCloseSand),
    );
    let prow = new Front((side < 0 ? tip : root).clone(), (side < 0 ? root : tip).clone());
    let L = prow.width;
    for (let j = 0; j < 6; ++j) {
      let t = 34.741 + 4.078 * j;
      rainLight(prow, 0.013, L - 0.021, t, t + 3.621, 0.0);
      prow.ledge(0, L, t + 3.614, t + 4.108, -0.196, 0.166, duplicate(robartsCloseSeal));
      prow.ledge(0, L, t + 3.606, t + 3.735, -0.168, 0.241, duplicate(robartsCloseRim));
      let x = side < 0 ? L - 1.362 : 0;
      prow.ledge(x, x + 1.352, t, t + 4.073, -0.128, 0.232, duplicate(robartsCloseBuff));
    }
  }
  quad(
    new V(445.48, 295.07, 31.094),
    new V(439.53, 291.66, 31.094),
    new V(439.49, 298.11, 31.094),
    new V(439.49, 298.11, 31.094),
    duplicate(robartsCloseConcrete),
  );
  cityscapeRoof(
    [new V(439.49, 298.11), new V(448.56, 295.07), new V(439.53, 291.66)],
    59.241,
    duplicate(robartsCloseConcrete),
  );
}

export function robartsCloseFront(w, id, z, h, key) {
  if (id == 138783) {
    return true;
  }
  if (id == 138795 && w.width > 15 && z < 0.294) {
    fisherBridge(w, z, h, w.n.x > 0);
    return true;
  }
  if (id == 138770 || id == 138771 || id == 138774) {
    bissell(w, z, h);
    return true;
  }
  if (id == 138787 || id == 138800) {
    fisher(w, id, z, h);
    return true;
  }
  if (id == 138792) {
    stacks(w, z, h, key);
    return true;
  }
  if ((id == 138781 || id == 138782 || id == 138793 || id == 138798 || id == 138779 || id == 138784) && z < h - 0.044) {
    w.panel(0, w.width, z - 0.052, h, 0, duplicate(robartsCloseBuff));
    courses(w, 0, w.width, z, h, 0);
    w.ledge(0, w.width, h - 0.302, h + 0.054, -0.038, 0.109, duplicate(robartsCloseRim));
    if (id == 138798 && w.n.x > 0.31 && w.n.y < -0.74 && w.width > 3.3 && z < 0.14) {
      pairDoors(w, w.width * 0.5, robartsCloseLanding(438.89, 285.968), false);
      w.ledge(0, w.width, 0.079, 0.152, -0.022, 2.274, new M(0xa19c93, 0.0224));
    }
    if (w.width > 3.3 && h - z > 9) {
      for (let x of [0.249, w.width - 0.574]) {
        w.ledge(x, x + 0.261, z + 0.017, h - 0.336, 0.006, 0.085, duplicate(robartsCloseConcrete));
      }
    }
    return true;
  }
  return false;
}

export function robartsCloseBuild() {
  robartsCloseCommon();
  breezeway();
  eastCorner();
}
