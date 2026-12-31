import { Z, X, Y } from '../../../simulation/chinatown/coordinates.js';
import { scene, M } from '../../../engine/geometry/context.js';
import { B, rod, steel, iron, face as _face, quad, pole, ring } from '../core/geometry.js';
import { Panel, paper } from './china-signs.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { glazing, upperPane } from './interiors.js';
import { inscription } from './dundas-inscriptions.js';

export function section(first, last, draw) {
  let delta = last.sub(first),
    right = delta.unit(),
    back = Z.cross(right);
  let start = scene.v.length;
  draw(delta.len());
  let toWorld = (p) => {
    return right.scale(p.x).add(back.scale(p.y)).add(Z.scale(p.z));
  };
  for (let j = start; j < scene.v.length; ++j) {
    let vert = scene.v[j];
    vert.p = first.add(toWorld(vert.p.clone()));
    vert.n = toWorld(vert.n.clone());
  }
}

export function brick(c) {
  return new M(c, 0.0215);
}

export function concrete(c) {
  return new M(c, 0.0214);
}

export const bone = 0xd3cbc0;

export const ash = 0x443c37;

export const aluminium = 0x8c8781;

export const umber = 0x653e2c;

export function lightbox(l, r, bottom, top, d, bg, ink, name, line = '', glow = false) {
  let x = 0.5 * (l + r),
    w = r - l,
    h = top - bottom;
  B(l, d, bottom, r, 0.024, top, new M(0x392e2c, 0.27));
  B(l + 0.039, d - 0.025, bottom + 0.047, r - 0.039, d, top - 0.042, new M(bg, 0.21));
  for (let z of [bottom + 0.019, top - 0.023]) {
    B(l - 0.004, d - 0.041, z - 0.022, r + 0.004, d, z + 0.017, new M(0x887875, 0.32));
  }
  for (let q of [l + 0.018, r - 0.017]) {
    B(q - 0.016, d - 0.04, bottom, q + 0.016, d, top, new M(0x615857, 0.34));
  }
  let p = new Panel(new V(x, d - 0.028, (bottom + top) * 0.5), X.scale(w), Z.scale(h));
  let pigment = new M(ink, glow ? -1.417 : 0.17);
  if (!name.length) {
    // Case and trim only. Hand-lettered runs are fitted to the fascia below.
  } else if (!line.length) {
    p.print(name, 0.5, 0.502, 0.819, 0.476, duplicate(pigment), 0.002, 0.021);
  } else {
    p.print(name, 0.5, 0.654, 0.864, 0.315, duplicate(pigment), 0.002, 0.026);
    p.print(line, 0.5, 0.247, 0.853, 0.143, duplicate(pigment), 0.002, 0.012);
    p.slab(0.5, 0.399, 0.91, 0.009, new M(ink), 0.002);
  }
  for (let q = l + 0.235; q < r; q += 1.22) {
    rod(new V(q, d - 0.018, top - 0.024), new V(q, d - 0.046, top - 0.024), 0.007, new M(bone, 0.56), 6);
  }
}

export function projecting(x, bottom, h, reach, panel, ink, words, promotion = '') {
  let y = -reach - 0.354,
    z = bottom + h,
    r = reach - 0.074;
  let trim = new M(0x342b29, 0.33);
  B(x - 0.116, y, bottom, x + 0.116, -0.354, z, trim);
  for (let f of [bottom + 0.17, z - 0.16]) {
    B(x - 0.082, -0.391, f - 0.032, x + 0.082, 0.035, f + 0.031, trim);
    B(x - 0.116, -0.07, f - 0.125, x + 0.116, 0.019, f + 0.125, new M(steel));
  }
  for (let s of [-1, 1]) {
    let q = x + s * 0.118;
    let p = new Panel(new V(q, y + reach * 0.5, bottom + h * 0.5), Y.scale(r * s), Z.scale(h - 0.093));
    p.slab(0.5, 0.5, 1, 1, new M(panel, 0.12), 0.009, -0.005);
    let j = 0;
    for (let line of words) {
      let f = 1 - (j++ + 0.5) / words.length;
      const height=promotion?.738:1;
      p.print(line, 0.5, 1-height+height*(0.042 + 0.916 * f), 0.776, height*0.69 / words.length, new M(ink, 0.19), 0.005, 0.019);
    }
    if(promotion) {
      p.slab(.5,.138,.985,.245,new M(0xa92533,-1.131),.008,.006);
      section(p.pt(.061,.068,.031),p.pt(.939,.068,.031),width=>{
        inscription(promotion,0,0,0,width,(h-.093)*.142,new M(0xf6e8d8,-1.38),.064);
      });
    }
    for (let t of [0.028, 0.972]) {
      for (let r of [0.016, 0.984]) {
        rod(p.pt(t, r, 0.005), p.pt(t, r, 0.012), 0.009, new M(steel), 6);
      }
    }
  }
  rod(new V(x, 0.048, z + 0.408), new V(x, y + 0.094, z), 0.013, new M(steel), 6);
  rod(new V(x, y + 0.044, z + 0.01), new V(x, y + 0.146, z + 0.01), 0.018, new M(iron), 5);
}

export function chinatownCanopy(l, r, z, depth, color) {
  let front = 0.036 - depth;
  let a = new V(l, -0.02, z),
    span = X.scale(r - l),
    slope = new V(0, front + 0.02, -0.327);
  _face(a.clone(), slope.clone(), span.clone(), new M(color, 0.11));
  _face(a.add(slope).sub(Z.scale(0.117)), span.clone(), Z.scale(0.117), new M(color, 0.09));
  for (let i = 0; i < 2; i++) {
    let p = a.add(span.scale(i));
    quad(p.clone(), p.add(slope), p.sub(Y.scale(depth)), p.clone(), new M(color, 0.07));
    rod(p.clone(), p.add(slope), 0.019, new M(aluminium, 0.26), 7);
    rod(p.add(slope), p.sub(Z.scale(0.66)), 0.015, new M(iron), 5);
    rod(p.add(slope), p.add(Z.scale(0.52)), 0.011, new M(steel), 6);
  }
  for (let q = l + 0.389; q < r - 0.15; q += 0.39) {
    rod(new V(q, front, z - 0.327), new V(q, -0.02, z), 0.004, new M(0x86595a), 5);
  }
  rod(a.add(slope), a.add(slope).add(span), 0.028, new M(color, 0.18), 8);
  rod(a.add(slope).sub(Z.scale(0.119)), a.add(slope).add(span).sub(Z.scale(0.119)), 0.01, new M(0xb3a496), 6);
}

export function airUnit(x, z) {
  B(x - 0.284, -0.281, z, x + 0.284, 0.086, z + 0.319, new M(0x9d9584, 0.24));
  B(x - 0.252, -0.29, z + 0.045, x + 0.141, -0.28, z + 0.291, new M(iron));
  for (let j = 0; j < 6; j++) {
    B(x - 0.252, -0.306, z + 0.069 + j * 0.037, x + 0.159, -0.29, z + 0.084 + j * 0.037, new M(0xb2a996));
  }
  for (let u of [x - 0.227, x + 0.227]) {
    rod(new V(u, -0.239, z), new V(u, 0.025, z - 0.271), 0.019, new M(steel), 4);
  }
}

export function sash(l, r, low, high, n, seed) {
  let mid = low + (high - low) * 0.304;
  let frame = seed % 2 ? 0x474340 : 0x77736a;
  B(l, 0.432, low, r, 0.54, high, new M(0x322f2d));
  B(l - 0.093, -0.102, low - 0.083, r + 0.096, 0.299, low, concrete(0xc5b8a7));
  B(l - 0.034, -0.066, high, r + 0.034, 0.34, high + 0.054, new M(0x645944));
  for (let z of [low, mid, high - 0.056]) {
    B(l, 0.01, z, r, 0.197, z + 0.057, new M(frame, 0.33));
  }
  for (let i = 0; i < n; i++) {
    let a = l + ((r - l) * i) / n,
      b = l + ((r - l) * (i + 1)) / n;
    B(a, 0.034, low, a + 0.056, 0.216, high, new M(frame, 0.28));
    B(a + 0.048, 0.064, low + 0.062, b, 0.083, low + 0.102, new M(0x242527));
    _face(new V(a + 0.06, 0.104, low + 0.025), X.scale(b - a - 0.066), Z.scale(high - low - 0.046), glazing(upperPane));
    let k = (i + seed) % 7;
    let hem = clamp(high - (high - low) * (0.19 + 0.12 * k), low + 0.1, high - 0.13);
    B(
      a + 0.03,
      0.27,
      hem,
      b - 0.02,
      0.293,
      high - 0.02,
      new M([0x9a9381, 0x585e64, 0x888579, 0x635f55, 0xafa38f][k % 5]),
    );
    B(a + 0.06, 0.255, hem, b - 0.04, 0.268, hem + 0.022, new M(0x625847));
    if (k == 2 || k == 6) {
      for (let z = hem + 0.052; z < high - 0.02; z += 0.066) {
        B(a + 0.068, 0.261, z, b - 0.048, 0.272, z + 0.015, new M(0xc5b9a2));
      }
    }
    if (k == 3 && b - a > 0.789) {
      airUnit((a + b) * 0.5, low + 0.037);
    }
  }
  B(r - 0.052, 0.033, low, r, 0.211, high, new M(frame, 0.33));
}

// Enamel sill, floating top rail, door in its own recess and a wall-depth
// transom. The open area between the extrusions remains optically transparent.
export function vitrine(l, r, d, z, n, frame, grille = false) {
  let bar = 2.34;
  B(l, d - 0.061, z - 0.102, r, d + 0.244, z, concrete(0xb0a695));
  for (let a of [z, bar, 2.815]) {
    B(l, d - 0.018, a, r, d + 0.129, a + 0.064, new M(frame, 0.29));
  }
  for (let i = 0; i < n; i++) {
    let a = l + (i * (r - l)) / n,
      b = l + ((i + 1) * (r - l)) / n;
    B(a, d - 0.044, z, a + 0.065, d + 0.223, 2.87, new M(frame, 0.42));
    _face(new V(a + 0.061, d + 0.023, z + 0.064), X.scale(b - a - 0.062), Z.scale(2.821 - z - 0.064), glazing());
    B(a + 0.064, d + 0.019, z + 0.122, b, d + 0.037, z + 0.14, new M(0x383131));
    if (grille) {
      let nn = Math.max(2, Math.trunc((b - a) / 0.207));
      for (let k = 0; k < nn; k++) {
        let u = a + 0.068 + ((b - a - 0.081) * k) / nn,
          w = (b - a - 0.081) / nn;
        for (let j = 0; j < 5; j++) {
          let base = z + 0.086 + (j * (bar - z - 0.092)) / 5,
            h = (bar - z - 0.092) / 5;
          for (let s of [0, 1]) {
            rod(
              new V(u + w * s, d + 0.097, base),
              new V(u + w * (1 - s), d + 0.097, base + h),
              0.011,
              new M(0xaaa59d, 0.37),
              4,
            );
          }
        }
      }
    }
  }
  B(r - 0.058, d - 0.044, z, r, d + 0.218, 2.87, new M(frame, 0.35));
}

// Flush threshold at the sidewalk. An opaque interior jamb separates the entry
// from the adjacent window without laying a second pane over the whole door.
export function entry(l, r, d, frame, showOpen = true) {
  let metal = new M(frame, 0.32),
    brass = new M(0x958165, 0.56);
  for (let x of [l, r - 0.079]) {
    B(x, 0.012, 0.142, x + 0.079, d + 0.145, 2.898, metal);
    for (let z of [0.455, 1.091, 2.139]) {
      pole(x + 0.047, d - 0.027, z, z + 0.122, 0.014, duplicate(brass), 7);
    }
  }
  B(l, -0.014, 0.14, r, d + 0.18, 0.182, concrete(0x776959));
  for (let j = 0; j < 3; j++) {
    B(l + 0.08, d - 0.176 + j * 0.043, 0.182, r - 0.08, d - 0.161 + j * 0.043, 0.191, new M(steel));
  }
  B(l, d - 0.06, 0.184, r, d + 0.054, 0.374, metal);
  for (let z of [1.012, 2.279, 2.811]) {
    B(l + 0.07, d - 0.04, z, r - 0.07, d + 0.092, z + 0.055, metal);
  }
  _face(new V(l + 0.067, d, 0.338), X.scale(r - l - 0.133), Z.scale(2.49), glazing());
  let x = l + 0.192;
  rod(new V(x, d - 0.101, 0.935), new V(x, d - 0.101, 1.421), 0.021, duplicate(brass));
  for (let z of [0.935, 1.421]) {
    rod(new V(x, d - 0.104, z), new V(x, d + 0.01, z), 0.02, duplicate(brass));
  }
  if (!showOpen) return;
  B(l + 0.218, d - 0.038, 2.114, r - 0.21, d - 0.012, 2.159, new M(0x433633));
  B(l + 0.214, d - 0.039, 1.821, r - 0.208, d - 0.027, 2.116, new M(0x38302d));
  let p = new Panel(new V((l + r) * 0.5, d - 0.04, 1.958), X.scale(r - l - 0.53), Z.scale(0.178));
  p.print('OPEN', 0.5, 0.5, 0.899, 0.871, new M(0xf4b754, -1.422), 0.002, 0.006);
}

// The two rows of display cabinets are visible from the footway through the
// entrance and the side window. Use shallow solids to retain silhouette in RT.
export function wares(x, y, z, count, step, seed) {
  for (let i = 0; i < count; i++) {
    let a = x + i * step,
      h = 0.109 + ((i * 7 + seed) % 4) * 0.034,
      w = step * 0.818;
    let c = [0xb39464, 0x845a37, 0x795040, 0xcdc093, 0xc98337, 0x675037][(seed + i) % 6];
    B(a, y, z, a + w, y + 0.174, z + h, new M(c, 0.23));
    B(a + 0.004, y - 0.004, z + 0.028, a + w - 0.004, y, z + h - 0.037, new M((i + seed) % 3 ? 0xd9c89e : 0x91182a));
    B(
      a - 0.004,
      y - 0.003,
      z + h,
      a + w + 0.004,
      y + 0.181,
      z + h + 0.019,
      new M((i + seed) % 2 ? 0x342a26 : 0x9f2d24),
    );
  }
}

export function foodStrip(l, r, y, z, count) {
  B(l, y, z, r, y + 0.025, z + 0.551, new M(0x6c3821));
  for (let j = 0; j < count; j++) {
    let a = l + ((r - l) * j) / count,
      step = (r - l) / count;
    let p = new Panel(new V(a + step * 0.5, y - 0.003, z + 0.283), X.scale(step - 0.019), Z.scale(0.512));
    p.slab(0.5, 0.5, 1, 1, new M(j % 3 ? 0xc6a770 : 0x8f563e));
    p.dish(0.5, 0.568, 0.845, 0.776, j);
    p.slab(0.5, 0.091, 0.704, 0.04, new M(paper), 0.004, 0.01);
  }
}

export function room(w, kind) {
  let lamp = new M(0xffedce, 2.64),
    shelf = new M(0x876647, 0.15);
  B(0, 0, 0.011, w, 5.273, 0.163, concrete(0x9f947d));
  B(0, 0.04, 2.877, w, 5.244, 3.01, new M(0x948771));
  B(0, 5.126, 0.154, w, 5.284, 2.876, new M(kind == 1 ? 0x654936 : 0xa67e55));
  if (kind != 0) {
    B(w - 0.126, 0.02, 0.151, w, 5.23, 2.872, new M(0x9e815c));
  }
  B(0.005, 0.003, 0.151, 0.13, 5.23, 2.874, new M(0x8a704f));
  for (let y of [0.792, 3.123]) {
    for (let x of [w * 0.246, w * 0.745]) {
      B(x - 0.462, y, 2.825, x + 0.474, y + 0.184, 2.874, new M(0x413834));
      B(x - 0.429, y + 0.022, 2.815, x + 0.428, y + 0.16, 2.832, duplicate(lamp));
    }
  }
  if (!kind) {
    B(1.22, 3.61, 0.16, 4.73, 4.124, 1.02, new M(0x5c3021));
    B(1.14, 3.529, 1.001, 4.81, 4.172, 1.06, duplicate(shelf));
    for (let i = 0; i < 4; i++) {
      let x = 1.46 + i * 0.86;
      pole(x, 2.73, 2.491, 2.883, 0.011, new M(iron), 6);
      rod(new V(x, 2.73, 2.291), new V(x, 2.73, 2.49), 0.208, new M(0xa43a1c), 12, 0.07);
      pole(x, 2.73, 2.277, 2.292, 0.158, duplicate(lamp), 9);
      B(x - 0.312, 1.221, 0.776, x + 0.316, 1.909, 0.825, duplicate(shelf));
      pole(x, 1.57, 0.16, 0.775, 0.046, new M(iron), 6);
      for (let y of [0.987, 2.098]) {
        B(x - 0.169, y - 0.148, 0.54, x + 0.169, y + 0.147, 0.604, new M(0x793f28));
        B(x - 0.115, y - 0.082, 0.16, x + 0.115, y + 0.082, 0.541, new M(iron));
      }
    }
    foodStrip(0.438, 4.22, 5.02, 1.699, 6);
  } else {
    for (let x of [0.482, w * 0.522]) {
      B(x, 4.694, 0.173, x + 2.036, 4.786, 2.421, new M(0x795232));
      for (let j = 0; j < 5; j++) {
        let z = 0.429 + 0.383 * j;
        B(x, 4.208, z, x + 2.03, 4.699, z + 0.036, duplicate(shelf));
        wares(x + 0.042, 4.218, z + 0.036, 8, 0.244, j + kind);
      }
    }
    for (let k = 0; k < 2; k++) {
      let x = 0.433 + k * w * 0.489,
        y = kind == 2 ? 0.602 : 1.619;
      B(x, y, 0.165, x + 2.143, y + 0.632, 0.808, new M(0x704331));
      B(x - 0.04, y - 0.063, 0.808, x + 2.19, y + 0.71, 0.854, new M(aluminium));
      wares(x + 0.035, y + 0.03, 0.854, 10, 0.202, k + kind);
      _face(new V(x, y - 0.027, 0.856), X.scale(2.112), Z.scale(0.371), glazing());
      B(x - 0.024, y - 0.047, 1.231, x + 2.173, y + 0.677, 1.26, new M(steel));
      for (let a of [x, x + 2.113]) {
        pole(a, y - 0.028, 0.854, 1.25, 0.021, new M(steel), 5);
      }
    }
  }
}

export function shopSouth(w, kind) {
  let baseColors = [0xdbd4c5, 0x85786e, 0xbbb5a4, 0xc6b8b3];
  let frames = [0x7f7871, 0x201f22, 0x493637, 0x544039];
  let frame = frames[kind];
  let height = kind == 2 ? 9.404 : kind < 2 ? 6.664 : 6.6;
  let wall = brick(baseColors[kind]);
  room(w, kind);
  let dl = kind == 0 ? 0.493 : kind == 1 ? 2.61 : kind == 2 ? 3.41 : 1.94,
    dr = dl + 1.134;
  for (let x of [0, w - 0.23]) {
    B(x, -0.022, 0.15, x + 0.23, 1.11, 3.143, duplicate(wall));
  }
  B(0, -0.036, 0.141, dl, 0.368, 0.653, duplicate(wall));
  B(dr, -0.036, 0.141, w, 0.368, 0.653, duplicate(wall));
  entry(dl, dr, 0.621, frame);
  if (dl > 0.93) {
    vitrine(0.221, dl, 0.019, 0.661, kind == 2 ? 3 : 2, frame, kind == 1);
  } else {
    B(0.208, -0.046, 0.153, dl, 0.688, 2.97, duplicate(wall));
  }
  vitrine(dr, w - 0.216, 0.032, 0.661, kind == 0 ? 4 : 2, frame, kind == 1);
  B(0, -0.019, 2.872, w, 0.782, 4.32, duplicate(wall));
  B(0, 0.579, 3.001, w, 5.284, height - 0.218, duplicate(wall));
  B(0, -0.031, 6.204, w, 0.615, kind == 2 ? 7.279 : height, duplicate(wall));
  B(0, 0.02, height - 0.203, w, 18.92, height, new M(0x554f49));
  B(0, -0.091, height - 0.094, w, 0.702, height + 0.046, new M(0x524a44, 0.19));
  B(-0.016, -0.12, height - 0.018, w + 0.017, 0.762, height + 0.021, new M(0x898177, 0.33));
  for (let x of [0, w - 0.274]) {
    B(x, -0.018, 4.26, x + 0.274, 0.715, 6.265, duplicate(wall));
  }
  sash(0.259, w - 0.264, 4.319, 6.207, kind == 2 ? 4 : 5, kind + 1);
  if (kind == 0) {
    lightbox(0.137, w - 0.09, 2.913, 4.162, -0.231, 0x9c1d37, paper, '新鴻發美食軒', 'NEW HONG FATT BBQ RESTAURANT');
    projecting(w - 0.102, 4.272, 2.141, 0.602, 0xe8dcc6, 0x9c2133, ['鴻', '發', '飯', '店']);
    foodStrip(2.414, w - 0.358, -0.054, 1.191, 5);
    B(2.386, -0.04, 0.85, w - 0.301, 0.017, 1.115, new M(0x406463));
    B(1.699, 0.011, 2.002, w - 0.299, 0.03, 2.325, new M(0xa69872));
    for (let x of [2, 4.812]) {
      pole(x, 0.028, 1.116, 2.318, 0.012, new M(ash), 5);
    }
  } else {
    if (kind == 1) {
      B(0.083, -0.191, 2.929, 0.861, 0.024, 4.099, new M(0x211e25));
      lightbox(
        0.854,
        w - 0.07,
        2.929,
        4.099,
        -0.19,
        0x211e25,
        0xe9e2d6,
        '大偉珠寶鐘表行',
        'David Jewellery & Watch Co.',
      );
      projecting(w - 0.526, 4.227, 2.024, 0.665, 0x1e1b24, bone, ['大', '偉', '珠', '寶']);
      chinatownCanopy(0.143, w - 0.155, 2.929, 0.534, 0x2f3330);
      let face = new V(0.462, -0.211, 3.514);
      ring(face.clone(), X.clone(), Z.clone(), 0.264, 0.019, new M(0xd4c6a4), 18);
      for (let ray of [X.scale(0.154), Z.scale(0.164)]) {
        rod(face.clone(), face.add(ray), 0.019, new M(0xe9d796), 5);
      }
    } else {
      if (kind == 2) {
        lightbox(
          0.07,
          w - 0.094,
          2.973,
          4.169,
          -0.25,
          0x941e2a,
          0xeadfc9,
          '',
        );
        // #164 at 243 s, south side of Dundas, 439. The existing
        // inscription atlas holds a different name for this storefront.
        const cream=new M(0xf1dfc6,-1.263);
        inscription('僑信燕窩參茸海味行',.248,-.299,3.681,w-.515,.361,cream);
        inscription('KYU SHON HONG CO. LTD.',.337,-.297,3.354,w-.693,.203,cream);
        inscription('CHINESE HERBS AND DRIED FOODS',.481,-.297,3.117,w-.987,.117,cream);
        projecting(w - 0.313, 4.218, 3.016, 0.852, 0x982331, 0xeee2ca, ['僑', '信', '行']);
        chinatownCanopy(0.017, w - 0.039, 2.934, 1.037, 0x702135);
        B(0.057, -0.037, 8.828, w - 0.023, 0.641, 9.277, duplicate(wall));
        for (let x of [0.012, w - 0.532]) {
          B(x, -0.034, 7.263, x + 0.52, 0.641, 8.841, duplicate(wall));
        }
        sash(0.531, w - 0.526, 7.28, 8.828, 4, 5);
        lightbox(0.139, w - 1.121, 6.255, 7.174, -0.097, 0xb8976a, 0x5b2f26, 'HERBS');
        for (let z of [7.263, 8.941]) {
          B(0.03, -0.073, z, w - 0.032, 0.021, z + 0.073, new M(0x85766a));
        }
        B(w - 0.007, 0.139, 6.646, w + 0.069, 16.216, 9.355, concrete(0xa6a29a));
      } else {
        lightbox(0.086, w - 0.068, 2.972, 3.988, -0.18, 0x53202f, 0xe4dfce, 'APOLLO OPTICAL');
        projecting(w - 0.735, 3.432, 1.181, 1.532, 0x282033, 0xead1a0, ['FANTASY', 'SPA']);
        chinatownCanopy(0.176, w - 0.165, 2.938, 0.691, 0x564344);
      }
    }
  }
  for (let x of [0.164, w - 0.173]) {
    B(x - 0.03, -0.103, 4.234, x + 0.03, -0.024, height - 0.171, new M(0x675850));
    for (let z of [4.39, 5.322, 6.043]) {
      B(x - 0.043, -0.127, z, x + 0.043, -0.013, z + 0.046, new M(aluminium, 0.38));
    }
  }
  if (kind != 0) {
    B(0.11, 5.244, 0, w, 18.954, height - 0.104, duplicate(wall));
  } else {
    B(0.01, 5.257, 0, w - 0.728, 18.934, height - 0.001, duplicate(wall));
  }
}
