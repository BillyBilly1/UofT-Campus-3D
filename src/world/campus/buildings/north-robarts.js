import { commonReturns, northScreen } from './robarts/site.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { rod, quad, B as _B, PI } from '../core/geometry.js';
import { glazing, shopPane } from './interiors.js';
import { floorDeck, curtainBracing, mullion } from './robarts/common-frame.js';
import { readingRoom } from './robarts/common-reading.js';
import { apron, revolving, vestibule } from './robarts/common-entry.js';
import { commonRoof } from './robarts/common-roof.js';
import { boardForm } from '../../../engine/materials/masonry.js';
import { Front } from './context-skin.js';
import { label } from './design.js';
import { cycle as _cycle } from '../../../simulation/campus/context-traffic.js';

export const robartsCloseSilver = new M(0x9fa9a7, 0.442);

export const robartsCloseBlack = new M(0x282f32, 0.301);

export const robartsCloseSeal = new M(0x383f40, 0.273);

export const chalk = new M(0xd8d4bf, 0.0218);

export const oak = new M(0xb9854f, 0.0218);

export const robartsCloseSand = new M(0xb8ab97, boardForm);

export const robartsCloseConcrete = new M(0xa79f92, boardForm);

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
  new Fold(new V(333.14, 327.59), new V(333.14, 327.59)),
  new Fold(new V(338.34, 326.17), new V(338.34, 326.17)),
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
      mullion(A, D, Z.cross(C.sub(D)).unit(), j === 0);
      if (j == n - 1 && i == 7) {
        mullion(B, C, Z.cross(C.sub(D)).unit(), true);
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

export function robartsCloseSlab(z, level) {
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
  const poly = outline.map((q) => [q.x, q.y]);
  floorDeck(poly, z, level);
  if (level === 4) commonRoof(poly);
}

export function barrel(w, c) {
  revolving(w, c);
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
  vestibule(w);
  w.panel(0, w.width, 2.918, 4.603, 0.002, glazing());
  for (const [a, b] of [
    [0, 2.591],
    [4.156, 4.273],
    [5.826, w.width],
  ])
    w.panel(a, b, 0.163, 2.918, 0.002, glazing());
  w.ledge(0, w.width, 3.928, 4.095, -0.09, 0.152, duplicate(robartsCloseSilver));
  for (let j = 0; j <= 9; j++) {
    let x = (w.width * j) / 9;
    w.ledge(x - 0.032, x + 0.032, j == 0 || j == 9 ? 0 : 2.901, 4.576, 0.015, 0.104, duplicate(robartsCloseSilver));
  }
  for (let x of [1.832, 6.665]) {
    w.ledge(x - 0.673, x + 0.677, 2.656, 2.772, 0.029, 0.12, duplicate(robartsCloseBlack));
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
  if (glass) {
    w.panel(0, w.width, 0.138, 4.588, -2.623, new M(0xbe9764, 1.178));
    w.ledge(0, w.width, 0.128, 0.22, -2.656, 0.103, robartsCloseConcrete);
    for (const t of [0, w.width]) w.ledge(t - 0.022, t + 0.021, 0.198, 4.411, -2.66, 0.045, robartsCloseSeal);
    for (let t = 0.13; t < w.width - 0.373; t += 1.812) {
      const end = Math.min(t + 1.567, w.width - 0.089);
      w.ledge(t, end, 4.226, 4.528, -1.9, -1.811, lamp);
      w.ledge(t, end, 0.537, 0.612, -2.559, -1.831, oak);
      for (const x of [t, end]) w.ledge(x - 0.041, x + 0.041, 0.184, 0.552, -2.448, -1.996, robartsCloseSeal);
    }
  }
  for (let k = 0; k < count; ++k) {
    let l = (w.width * k) / count,
      r = (w.width * (k + 1)) / count;
    if (glass && k % 5 < 3) {
      w.panel(l, r, 0.194, 4.394, 0.087, glazing());
      w.ledge(l, l + 0.049, 0.154, 4.364, 0.021, 0.146, duplicate(robartsCloseSilver));
      w.ledge(l, r, 3.13, 3.186, 0.021, 0.146, duplicate(robartsCloseSilver));
    } else {
      w.panel(l, r, 0.062, 4.635, -0.047, robartsCloseBlack);
      w.panel(l + 0.008, r - 0.008, 0.146, 4.352, 0.044, new M(k % 3 ? 0x413c3b : 0x3e3938, 0.21));
      w.ledge(l, l + 0.023, 0.127, 4.383, 0.029, 0.077, duplicate(robartsCloseSeal));
    }
  }
  w.ledge(0, w.width, 4.303, 4.581, -0.294, 0.21, duplicate(robartsCloseSilver));
  w.ledge(0, w.width, 0.078, 0.213, -0.167, 0.141, duplicate(robartsCloseConcrete));
}

export function lower() {
  apron();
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
    for (const x of [332.535, 335.107]) {
      _B(x, y + 0.022, 4.223, x + 0.041, y + 0.197, 4.296, robartsCloseSilver);
    }
    if (y > 307) continue;
    for (const x of [331.822, 333.371, 334.92, 336.469]) {
      _B(x, y + 0.222, 4.495, x + 0.016, y + 3.139, 4.509, robartsCloseSilver);
    }
    _B(331.815, y + 1.671, 4.491, 337.141, y + 1.687, 4.511, robartsCloseSilver);
  }
}

export function robartsCloseCommon() {
  group('Robarts Common / west curtain and protected cycle parking');
  for (let i = 0; i < 8; i++) screen(i);
  for (const i of [8, 9]) northScreen(new Front(skinline[i].top, skinline[i + 1].top));
  commonReturns();
  for (let j = 0; j < 5; ++j) {
    robartsCloseSlab(robartsCloseDeck[j], j);
  }
  for (let j = 0; j < 4; ++j) {
    readingRoom(robartsCloseDeck[j], robartsCloseDeck[j + 1], j);
  }
  curtainBracing(robartsCloseCorner, robartsCloseDeck);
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
