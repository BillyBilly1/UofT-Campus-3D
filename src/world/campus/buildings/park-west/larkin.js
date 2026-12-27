// Gerald Larkin Building and George Ignatieff Theatre. The west door to
// the undercroft and the theatre entrance are at different levels.
// Existing municipal walls remain the datum for the upper floors.
import {
  B,
  M,
  v,
  Z,
  rod,
  quad,
  tri,
  metal,
  segment,
  shift,
  letters,
  ash,
  light,
  pale,
  reveal,
  emitter,
  lamp,
  pair,
} from '../park-east/common.js';
import { larkinDoor, stairTop } from '../../../../simulation/campus/park-west.js';
import { glazing } from '../interiors.js';
import { shrubs } from './music-yard.js';

const rough = new M(0x827567, 0.0216),
  shadow = new M(0x383733, 0.26),
  limestone = new M(0xbeb6a5, 0.0216),
  spandrel = new M(0x5c6261, 0.328),
  dark = new M(0x3e403b, 0.37),
  rail = new M(0x374743, 0.391),
  paleRock = new M(0x9b9284, 0.0216),
  deep = new M(0x645c53, 0.0216),
  green = new M(0x4a8176, 0.391);
const terrace = stairTop(larkinDoor),
  soffit = 3.977,
  glass = glazing(-6);
function bed(f, a, b, z, h) {
  f.panel(a, b, z, h, 0, rough);
  for (let t = z + 0.186; t < h - 0.05; t += 0.211) f.panel(a, b, t, t + 0.018, 0.006, paleRock);
}
function relief(f, x, z) {
  // A green bronze wall relief with a slotted perimeter above the stair.
  const p = (i, r, d) => f.at(x + r * Math.cos((i * Math.PI) / 8), z + 0.89 * r * Math.sin((i * Math.PI) / 8), d);
  const c = f.at(x + 0.076, z, 0.624);
  for (let i = 0; i < 16; i++) {
    const a = p(i, 0.839, 0.181),
      b = p(i + 1, 0.839, 0.181);
    tri(a, c, b, i % 4 ? green : rail);
    quad(p(i, 0.879, 0.111), a, b, p(i + 1, 0.879, 0.111), rail);
    if (i > 6) rod(p(i, 0.836, 0.244), f.at(x - 0.454, z + 0.248, 0.592), 0.013, rail, 4);
  }
  rod(f.at(x - 0.512, z + 0.211, 0.537), f.at(x + 0.348, z + 0.222, 0.461), 0.219, green, 6, 0.281);
}
function west(f, h) {
  const w = f.width,
    a = 5.058,
    b = 9.08,
    c = 16.942;
  for (const [x, u] of [
    [0, b],
    [c, w],
  ])
    bed(f, x, u, soffit, h);
  bed(f, b, c, soffit, 9.314);
  reveal(f, b, c, 9.314, 10.771, {
    frame: metal,
    plane: -0.249,
    depth: 1.63,
    divisions: 8,
    transom: 0.288,
    blind: false,
  });
  bed(f, b, c, 10.771, h);
  f.ledge(b, c, 9.224, 9.373, -0.237, 0.119, light);
  for (const x of [0.14, b, c, w - 0.135]) f.ledge(x - 0.154, x + 0.156, soffit - 0.117, h, -0.156, 0.098, limestone);
  relief(f, 6.885, 5.981);
  f.panel(a, w, -0.161, 0.427, 0, rough);
  reveal(f, a, w, 0.427, soffit, { frame: metal, plane: -0.142, depth: 2.721, divisions: 18, transom: 0.872 });
  for (const x of [a, b, c, w - 0.243]) f.ledge(x - 0.164, x + 0.161, 0.101, soffit, -0.561, 0.086, limestone);
  f.ledge(0, w, soffit - 0.061, soffit + 0.157, -0.65, 0.093, light);
  f.ledge(0, a, soffit - 0.18, soffit + 0.068, -7.874, 0.051, limestone);
  const doors = shift(f, -5.976, 0, a);
  reveal(doors, 0, a, terrace, soffit - 0.096, {
    glass,
    frame: metal,
    divisions: 4,
    transom: 0.81,
    plane: -0.261,
    depth: 3.171,
    blind: false,
    sill: false,
  });
  doors.panel(0, a, -0.167, terrace, 0, rough);
  for (const s of pair)
    rod(
      doors.at(a / 2 + s * 0.148, terrace + 0.757, -0.091),
      doors.at(a / 2 + s * 0.148, terrace + 1.436, -0.091),
      0.029,
      metal,
      7,
    );
  const side = segment([610.447, 358.175], [604.409, 358.175]);
  reveal(side, 0, side.width, terrace, soffit - 0.095, {
    frame: dark,
    plane: -0.046,
    divisions: 6,
    transom: 0.798,
    depth: 1.391,
    sill: false,
  });
  side.panel(0, side.width, -0.148, terrace, 0, light);
  for (const d of [1.239, 3.884]) {
    f.ledge(2.244, 2.767, 3.713, 3.826, -d - 0.218, -d, lamp);
    emitter(f.at(2.486, 3.685, -d), 3.943, 2.671, 0xffedc2, 3);
  }
}
function south(f, h) {
  const n = 6,
    k = f.width / n;
  for (let j = 0; j < n; j++) {
    const a = j * k,
      b = a + k,
      x = (a + b) / 2;
    const opening = j === n - 1;
    if (!opening) {
      reveal(f, a, b, 0.463, soffit, { frame: metal, plane: -0.236, divisions: 6, transom: 0.729 });
      f.panel(a, b, -0.173, 0.467, 0, rough);
    } else {
      f.ledge(a, b, soffit - 0.177, soffit + 0.104, -4.273, 0.067, ash);
      f.panel(a, b - 5.661, -0.174, soffit, 0, rough);
      B(610.432, 353.031, -0.017, 610.679, 358.23, soffit, rough);
    }
    f.ledge(a - 0.12, a + 0.24, -0.179, h, -0.601, 0.21, limestone);
    for (let m = 0; m < 6; m++) {
      const l = a + 0.197 + ((k - 0.217) * m) / 6,
        r = l + (k - 0.217) / 6;
      for (const [z, t] of [
        [4.116, 6.748],
        [8.122, 10.918],
      ]) {
        reveal(f, l, r, z, t, { frame: dark, plane: -0.459, depth: 1.457, transom: 0.286, blind: false });
      }
      f.panel(l, r, soffit, 4.126, -0.327, spandrel);
      f.panel(l, r, 6.734, 8.161, -0.328, spandrel);
      f.panel(l, r, 10.886, h, -0.326, spandrel);
      f.ledge(l - 0.113, l + 0.112, soffit - 0.025, h, -0.471, 0.127, limestone);
    }
    f.ledge(a, b, soffit - 0.183, soffit + 0.139, -0.478, 0.04, paleRock);
    if (!opening) f.ledge(a, b, 0.072, 0.453, -0.138, 0.016, rough);
  }
  f.ledge(f.width - 0.174, f.width + 0.104, -0.043, h, -0.29, 0.183, limestone);
}
function common(f, h) {
  const w = f.width,
    n = w > 37 ? 5 : 3;
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    if (f.n.y > 0.84 && f.at((a + b) / 2, 0).x < 627.611) {
      bed(f, a, b, -0.148, 4.644);
    } else {
      f.panel(a, b, -0.159, 0.737, 0, rough);
      reveal(f, a, b, 0.737, 3.851, { frame: metal, plane: -0.197, divisions: 6, transom: 0.732 });
      bed(f, a, b, 3.851, 4.644);
    }
    bed(f, a, b, 4.644, 5.342);
    bed(f, a, b, 6.821, 8.777);
    bed(f, a, b, 10.376, h);
    for (const [lo, t] of [
      [5.342, 6.821],
      [8.777, 10.376],
    ]) {
      reveal(f, a, b, lo, t, { frame: dark, plane: -0.233, divisions: 8, transom: 0.267, blind: false });
      f.ledge(a, b, lo - 0.084, lo + 0.019, -0.227, 0.067, ash);
    }
    f.ledge(a - 0.101, a + 0.137, 3.836, h, -0.286, 0.057, paleRock);
  }
}
function ignatieff(f, z, h) {
  const w = f.width;
  // The inherited marker 929627699 leads to these doors from Devonshire.
  if (f.n.x < -0.9 && w > 10) {
    const a = 2.616,
      b = 7.748;
    reveal(f, 0, a, 0.351, 3.129, { frame: metal, plane: -0.224, divisions: 2, depth: 2.778 });
    f.panel(0, a, z, 0.35, 0, rough);
    reveal(f, a, b, 0.168, 3.129, {
      frame: dark,
      plane: -0.449,
      depth: 4.017,
      divisions: 4,
      transom: 0.758,
      glass,
      sill: false,
      blind: false,
    });
    reveal(f, b, w, 0.351, 3.129, { frame: metal, plane: -0.22, divisions: 4, depth: 2.714 });
    f.panel(b, w, z, 0.351, 0, rough);
    for (const x of [a, b, w - 0.156]) f.ledge(x - 0.123, x + 0.123, z, 3.194, -0.451, 0.09, limestone);
    f.ledge(a, b, 0.291, 0.447, -0.475, -0.36, dark);
    f.ledge(a, b, 1.111, 1.212, -0.48, -0.361, dark);
    for (const x of [a + 1.231, a + 3.887]) rod(f.at(x, 0.991, -0.284), f.at(x, 1.476, -0.284), 0.031, light, 6);
    f.ledge(0, w, 3.107, 3.191, -0.271, 0.071, limestone);
    bed(f, 0, w, 3.191, h);
    emitter(f.at(4.735, 2.772, -0.728), 3.646, 2.978, 0xffebc6, 4);
  } else if (w > 7.354 && f.n.x < -0.61) {
    bed(f, 0, w, z, 0.429);
    reveal(f, 0, w, 0.421, 3.163, { frame: dark, plane: -0.183, divisions: 7, transom: 0.873 });
    bed(f, 0, w, 3.153, h);
  } else {
    bed(f, 0, w, z, h);
    f.ledge(0, w, 0.197, 0.391, -0.031, 0.074, deep);
  }
  f.ledge(-0.075, w + 0.073, h - 0.143, h + 0.138, -0.176, 0.137, limestone);
}
export function larkin(f, z, h, p, id) {
  if (id === 138548) return ignatieff(f, z, h);
  if (f.n.x < -0.91) west(f, h);
  else if (f.n.y < -0.91) south(f, h);
  else common(f, h);
  f.ledge(-0.046, f.width + 0.046, h - 0.273, h + 0.013, -0.343, 0.031, ash);
  f.ledge(-0.074, f.width + 0.071, h - 0.019, h + 0.135, -0.461, 0.068, dark);
}
function entrance() {
  const p = larkinDoor,
    l = p.y - p.half,
    r = p.y + p.half,
    a = p.x - p.tread * p.count;
  B(p.x, l, 0.08, 610.428, r, terrace, paleRock);
  for (let j = 0; j < p.count; j++) {
    const x = p.x - p.tread * j,
      t = terrace - j * p.rise;
    B(x - p.tread, l, 0.019, x, r, t, ash);
    B(x - p.tread - 0.009, l - 0.014, t - 0.059, x - p.tread + 0.091, r + 0.011, t, limestone);
  }
  B(596.839, l - 0.461, 0.059, a, r + 0.172, 0.177, paleRock);
  const s = v(a, p.y, 0.973),
    e = v(p.x, p.y, terrace + 0.818);
  for (let j = 0; j <= 14; j++) {
    const q = s.add(e.sub(s).scale(j / 14));
    rod(q.sub(Z.scale(0.891)), q, 0.021, rail, 5);
  }
  rod(s, e, 0.042, rail, 6);
  for (const y of [l, r]) {
    B(a - 0.133, y - 0.147, 0.06, p.x + 0.062, y + 0.121, terrace + 0.351, rough);
    B(a - 0.163, y - 0.179, terrace + 0.337, p.x + 0.071, y + 0.161, terrace + 0.416, limestone);
  }
  B(a, r, 0.064, 604.396, 378.837, terrace + 0.349, rough);
  B(a - 0.042, r, terrace + 0.331, 604.409, 378.864, terrace + 0.411, limestone);
  B(597.973, 351.326, 0.041, 604.412, l, terrace + 0.444, rough);
  B(597.928, 351.294, terrace + 0.393, 604.426, l, terrace + 0.543, light);
  for (let y = r + 0.042; y < 378.739; y += 0.186)
    rod(v(a + 0.173, y, terrace + 0.411), v(a + 0.173, y, terrace + 1.443), 0.017, metal, 5);
  rod(v(a + 0.172, r, terrace + 1.304), v(a + 0.172, 378.8, terrace + 1.304), 0.031, metal, 6);
  shrubs(598.135, 603.877, 352.956, terrace + 0.49, 0.711);
  const f = segment([597.92, 351.317], [597.92, l]);
  f.ledge(0.346, f.width - 0.331, 0.774, 1.281, -0.082, 0.067, paleRock);
  letters(f, 'GERALD LARKIN', f.width * 0.5, 1.004, 1.62, 0.113, 0.089, dark);
  letters(f, 'ACADEMIC BUILDING', f.width * 0.5, 0.861, 1.773, 0.101, 0.088, dark);
  const board = segment([597.994, 359.934], [597.994, 362.987]);
  for (const x of [0.018, 3.018]) board.ledge(x - 0.042, x + 0.043, 0.101, 1.575, -0.021, 0.072, metal);
  board.ledge(0, 3.036, 0.563, 1.541, 0.032, 0.147, dark);
  board.panel(0.056, 2.984, 0.647, 1.482, 0.159, pale);
  letters(board, 'LARKIN', 1.566, 0.959, 1.41, 0.288, 0.19, metal);
  // In plan the dark perimeter returns along Devonshire Place and the
  // north side of Munk. The light line at the head of the lawn is a
  // raised planting bed, not another fence.
  for (const [a, b] of [
    [
      [599.386, 350.773],
      [600.179, 335.864],
    ],
    [
      [600.179, 335.864],
      [644.068, 335.331],
    ],
  ]) {
    const f = segment(a, b),
      n = Math.round(f.width / 2.362);
    for (let i = 0; i <= n; i++) {
      const x = (i * f.width) / n;
      rod(f.at(x, 0.113), f.at(x, 1.935), 0.044, dark, 5);
      if (i < n)
        for (let k = 1; k < 14; k++) {
          const l = x + (f.width * k) / (14 * n);
          rod(f.at(l, 0.124), f.at(l, 1.83), 0.017, rail, 4);
        }
    }
    for (const h of [0.319, 1.706]) rod(f.at(0, h), f.at(f.width, h), 0.032, rail, 6);
  }
  B(605.531, 349.614, 0.047, 647.934, 352.588, 0.338, rough);
  B(605.51, 349.592, 0.316, 647.968, 349.919, 0.431, limestone);
  for (let i = 0; i < 5; i++) {
    const x = 607.723 + 8.431 * i;
    shrubs(x, x + 5.471, 351.833, 0.296, 0.749);
    shrubs(x + 0.587, x + 6.346, 350.978, 0.309, 0.597);
  }
}
// Two low spreading flowering trees in the middle of the line of
// larger mapped trees. See the view towards the south classroom bays.
function flowering(x, y, h, phase) {
  const bark = new M(0x483831, 0.0218),
    petals = [0xe1a6ae, 0xc8758b, 0x945d64, 0xdca7aa, 0x954358, 0xa07079].map((c) => new M(c, 0.219));
  const foot = v(x, y, 0.266),
    fork = v(x + 0.124, y - 0.174, h * 0.287);
  rod(foot, fork, 0.097, bark, 7, 0.069);
  const radial = (a, r, d) => v(r * Math.cos(a), r * Math.sin(a), d);
  for (let i = 0; i < 7; i++) {
    const t = phase + i * 2.397,
      a = fork.add(radial(t, 0.721, h * 0.253 + 0.17 * Math.cos(t)));
    rod(fork, a, 0.054, bark, 6, 0.032);
    for (let j = 0; j < 4; j++) {
      const angle = t - 0.549 + j * 0.365,
        b = a.add(radial(angle, 1.153 + 0.376 * Math.sin(i + j), h * 0.297 + 0.287 * Math.cos(angle * j)));
      rod(a, b, 0.028, bark, 5, 0.009);
      for (let k = 0; k < 12; k++) {
        const theta = k * 2.399 + j,
          offset = 0.346 + 0.151 * Math.sin(k + angle);
        const centre = b.add(radial(theta, offset, 0.433 * Math.cos(theta * 1.148)));
        const tip = centre.add(v(0.031, 0.071, 0.214)),
          bottom = centre.sub(v(0.038, 0.116, 0.271));
        const r = 0.18 + 0.087 * Math.sin(1.081 * k + t);
        for (let m = 0; m < 4; m++) {
          const p = centre.add(radial(m * 1.571 + theta, r, 0.037)),
            q = centre.add(radial((m + 1) * 1.571 + theta, r, -0.026));
          tri(p, q, tip, petals[(i + j + k + m) % 5]);
          tri(q, p, bottom, petals[((i + k) % 3) + 2]);
        }
      }
    }
  }
}
export function larkinRoof() {
  entrance();
  flowering(615.047, 350.375, 4.563, 0.178);
  flowering(625.511, 350.388, 5.083, 1.137);
  const sign = segment([599.44, 387.971], [599.44, 391.285]);
  sign.ledge(0, sign.width, 0.363, 1.053, -0.064, 0.074, metal);
  sign.panel(0.057, sign.width - 0.057, 0.408, 0.984, 0.092, pale);
  for (const x of [0.035, sign.width - 0.05]) sign.ledge(x - 0.035, x + 0.035, 0.079, 1.052, -0.067, 0.066, metal);
  letters(sign, 'GEORGE IGNATIEFF THEATRE', 1.661, 0.582, 2.974, 0.166, 0.107, dark);
  B(599.54, 389.957, 0.096, 605.146, 390.41, 0.493, ash);
  B(606.158, 381.91, 0.066, 607.973, 393.1, 0.167, limestone);
  // The 2026 aerial shows two photovoltaic fields with an aisle through
  // the middle. The pointed north shoulder of the theatre remains low.
  for (const [y, rows] of [
    [353.627, 6],
    [367.416, 2],
    [375.083, 2],
  ]) {
    for (let j = 0; j < rows; j++) {
      const a = y + j * 1.777,
        x = 605.313,
        u = y === 367.416 ? 625.213 : 648.706;
      const p = (t) => v(t, a, 12.09),
        q = (t) => v(t, a + 1.617, 12.639);
      quad(p(x), p(u), q(u), q(x), new M(0x314e6a, 0.417));
      quad(q(x), q(u), p(u), p(x), metal);
      for (let i = 0; i <= 27; i++) {
        const x = 605.313 + ((u - 605.313) * i) / 27;
        const t = Z.scale(0.019);
        rod(p(x).add(t), q(x).add(t), 0.02, light, 4);
      }
      B(x, a + 1.551, 11.815, u, a + 1.667, 12.581, metal);
    }
  }
  B(630.136, 364.103, 11.782, 638.881, 366.873, 12.842, light);
  B(630.057, 364.06, 12.789, 638.962, 366.932, 13.049, ash);
}
