import { larkinPlant } from './larkin-plant.js';
// Gerald Larkin Building and George Ignatieff Theatre. The west door to
// the undercroft and the theatre entrance are at different levels.
// Existing municipal walls remain the datum for the upper floors.
import {
  B,
  plate,
  zinc,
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
  let row = 0;
  for (let t = z; t < h - 0.04; t += 0.144, row++) {
    f.panel(a, b, t, t + 0.012, 0.009, paleRock);
    const run = [0.691, 0.534, 0.752, 0.612, 0.441];
    let i = row;
    for (let x = a + run[row % 5] * (row % 2 ? 0.41 : 0.94); x < b - 0.024; x += run[i++ % 5])
      f.panel(x, x + 0.012, t + 0.012, Math.min(t + 0.144, h), 0.01, deep);
  }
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
  for (const x of [0.14, b, c, w - 0.135])
    f.ledge(x - 0.154, x + 0.156, soffit - 0.117, h, -0.156, 0.098, limestone);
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
  for (const x of [a * 0.25, a * 0.5, a * 0.75])
    doors.ledge(x - 0.041, x + 0.041, terrace, 3.863, -0.306, -0.174, dark);
  for (const z of [terrace + 0.192, terrace + 1.025])
    doors.ledge(a * 0.25, a * 0.75, z - 0.054, z + 0.048, -0.307, -0.157, dark);
  for (const s of pair)
    for (const z of [terrace + 0.829, terrace + 1.392])
      rod(doors.at(a / 2 + s * 0.148, z, -0.291), doors.at(a / 2 + s * 0.148, z, -0.087), 0.021, metal, 6);
  doors.ledge(a * 0.199, a * 0.802, terrace + 0.025, terrace + 0.037, -2.325, -0.476, rail);
  doors.ledge(0.629, a - 0.621, 3.723, 3.754, -2.571, -2.31, lamp);
  emitter(doors.at(2.411, 3.624, -1.377), 3.277, 18.597, 0xffebcc, 3);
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
  // Coffered soffit and twin rows of downlights above the sheltered
  // approach. The threshold remains on the stair landing.
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 7; j++) {
      const x = 0.089 + i * 0.815,
        d = -5.967 + j * 0.843;
      f.ledge(x, x + 0.791, 3.746, 3.807, d, d + 0.821, pale);
      if ((i === 1 || i === 4) && j % 2 === 0) {
        rod(f.at(x + 0.397, 3.727, d + 0.41), f.at(x + 0.397, 3.753, d + 0.41), 0.116, rail, 10);
        rod(f.at(x + 0.397, 3.719, d + 0.41), f.at(x + 0.397, 3.731, d + 0.41), 0.082, lamp, 10);
      }
    }
  }
  for (const d of [1.239, 3.884]) {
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
      // The west vestibule closes this end of the undercroft. The old
      // brick return across the full stair width filled its door glazing.
      B(610.432, 353.031, -0.017, 610.679, 353.216, soffit, rough);
      B(610.432, 358.121, -0.017, 610.679, 358.23, soffit, rough);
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
        f.ledge(l + 0.073, r - 0.088, z - 0.018, z + 0.049, -0.482, -0.196, metal);
        f.ledge(l + 0.089, r - 0.082, t - 0.062, t, -0.492, -0.303, rail);
        // Convectors are set back from the glass. Preserve the tall clear light.
        f.ledge(l + 0.173, r - 0.128, z + 0.072, z + 0.392, -1.084, -0.877, ash);
        f.ledge(l + 0.142, r - 0.135, z + 0.392, z + 0.414, -1.101, -0.862, zinc);
      }
      f.panel(l, r, soffit, 4.126, -0.327, spandrel);
      f.panel(l, r, 6.734, 8.161, -0.328, spandrel);
      f.panel(l, r, 10.886, h, -0.326, spandrel);
      f.ledge(l - 0.113, l + 0.112, soffit - 0.025, h, -0.471, 0.127, limestone);
      f.ledge(l - 0.093, l + 0.091, h - 0.071, h + 0.044, -0.424, 0.154, light);
      for (const t of [5.398, 6.746, 8.117, 9.529, 10.904]) {
        f.panel(l - 0.111, l + 0.111, t, t + 0.019, 0.132, paleRock);
      }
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
// The entry and corner lights look into the same room. Toronto Fringe's
// venue guide, pp. 5, 9–11, shows the angled corner, timber doors and desk.
// Do not box each glazed bay into its own dark pocket.
const mullion = new M(0x262c2c, 0.395),
  walnut = new M(0x75432e, 0.0218),
  maple = new M(0xb88155, 0.0218);
function theatreLight(f, a, b, d, n, doors = false) {
  const dz = 0.174,
    top = 3.105;
  f.panel(a, b, dz, top, d, glass);
  for (let j = 0; j <= n; j++) {
    const x = a + ((b - a) * j) / n;
    const r = doors ? 0.044 : 0.036;
    f.ledge(x - r, x + r, dz, top, d - 0.064, d + 0.051, mullion);
    f.panel(x - r + 0.007, x - r + 0.015, dz, top, d + 0.055, rail);
  }
  f.ledge(a, b, 3.02, top, d - 0.045, d + 0.054, mullion);
  f.ledge(a, b, 0.163, 0.251, d - 0.078, d + 0.148, metal);
  if (!doors) return;
  for (const t of [0.286, 1.039, 2.507]) f.ledge(a, b, t - 0.061, t + 0.059, d - 0.066, d + 0.064, mullion);
  for (const s of pair) {
    const x = (a + b) * 0.5 + 0.142 * s;
    for (const z of [1.073, 1.642]) rod(f.at(x, z, d + 0.032), f.at(x, z, d + 0.201), 0.021, metal, 7);
    rod(f.at(x, 1.071, d + 0.201), f.at(x, 1.643, d + 0.201), 0.024, light, 7);
    const u = (a + b) * 0.5 + 0.52 * s;
    f.ledge(u - 0.333, u + 0.333, 2.416, 2.492, d - 0.154, d - 0.031, rail);
    f.ledge(u - 0.336, u + 0.336, 0.18, 0.339, d + 0.009, d + 0.063, metal);
  }
  f.ledge(a, b, 0.124, 0.174, d - 0.108, 0.017, ash);
  f.ledge(a, b, 3.098, 3.164, d - 0.037, 0.072, pale);
}
function lobby(f, z, h) {
  const a = 2.702,
    b = 6.744;
  theatreLight(f, 0.13, a, -0.165, 2);
  theatreLight(f, a + 0.121, b - 0.13, -0.644, 4, true);
  theatreLight(f, b, f.width - 0.072, -0.161, 4);
  f.ledge(0, f.width, z, 0.164, -0.719, 0.011, deep);
  for (const x of [0.105, a, b, f.width - 0.081]) {
    f.ledge(x - 0.131, x + 0.131, 0.151, 3.212, -0.746, 0.042, limestone);
    for (let t = 0.616; t < 3; t += 0.573) f.panel(x - 0.133, x + 0.132, t, t + 0.014, 0.046, paleRock);
  }
  f.ledge(0, f.width, 3.098, 3.224, -0.612, 0.087, limestone);
  bed(f, 0, f.width, 3.224, h);
  f.ledge(a + 0.68, a + 0.854, 3.375, 3.681, 0.014, 0.174, rail);
  f.ledge(a + 0.691, a + 0.843, 3.343, 3.385, 0.062, 0.166, lamp);
  f.ledge(b + 0.091, b + 0.239, 1.055, 1.314, -0.202, 0.061, rail);
  rod(f.at(b + 0.166, 1.187, 0.057), f.at(b + 0.166, 1.187, 0.079), 0.056, light, 10);
  const plan = [
    [607.992, 381.237],
    [607.99, 392.935],
    [613.503, 398.628],
    [614.293, 398.624],
    [614.293, 381.237],
  ];
  plate(plan, 0.172, new M(0x595253, 0.0227));
  plate(plan, 3.117, pale, true);
  for (let y = 381.855; y < 393.1; y += 0.751) B(608.235, y, 0.169, 614.246, y + 0.015, 0.178, paleRock);
  for (let x = 608.703; x < 614.029; x += 0.751)
    B(x, 381.25, 0.167, x + 0.015, 392.932 + (x - 608) * 1.027, 0.178, paleRock);
  B(608.626, 383.918, 0.178, 610.872, 387.716, 0.196, mullion);
  B(614.217, 381.209, 0.158, 614.371, 398.692, 3.124, limestone);
  B(614.153, 391.15, 0.172, 614.228, 398.605, 3.112, walnut);
  for (let j = 0; j < 6; j++) {
    const t = 0.231 + j * 0.159;
    B(613.267, 387.572, t, 614.097, 390.737, t + 0.16, j % 2 ? maple : metal);
  }
  B(613.196, 387.495, 1.18, 614.156, 390.791, 1.294, walnut);
  for (const y of [387.826, 390.552]) rod(v(613.375, y, 0.174), v(613.375, y, 0.255), 0.054, metal, 6);
  for (const y of [383.146, 386.886, 390.615, 393.753])
    for (const x of [609.376, 612.412]) {
      rod(v(x, y, 3.077), v(x, y, 3.127), 0.114, metal, 10);
      rod(v(x, y, 3.067), v(x, y, 3.082), 0.084, lamp, 10);
    }
  emitter(f.at(4.735, 2.847, -1.327), 3.646, 2.978, 0xffebc6, 4);
  emitter(f.at(9.653, 2.865, -3.914), 4.384, 2.318, 0xffe2be, 4);
}
function corner(f, z, h) {
  const a = 4.336;
  theatreLight(f, 0.021, a, -0.117, 4);
  f.ledge(0, a, z, 0.172, -0.229, 0.037, deep);
  f.ledge(0, a, 3.087, 3.228, -0.272, 0.061, ash);
  bed(f, 0, a, 3.219, h);
  bed(f, a, f.width, z, h);
  f.ledge(a - 0.119, a + 0.121, z, h, -0.172, 0.056, light);
  const c = (a + f.width) / 2;
  f.ledge(a + 0.159, f.width - 0.078, 0.148, 3.112, -0.241, -0.106, walnut);
  f.panel(c - 1.312, c + 1.312, 0.18, 2.806, -0.259, mullion);
  // Interior-facing doors. The auditorium itself remains beyond the lobby.
  const inside = segment([613.48, 398.77], [607.92, 392.97]);
  for (const s of pair) {
    const x = f.width - c + 0.639 * s;
    inside.ledge(x - 0.618, x + 0.618, 0.181, 2.744, 0.268, 0.349, walnut);
    for (const h of [0.72, 1.31, 1.91, 2.498]) inside.panel(x - 0.616, x + 0.616, h, h + 0.016, 0.355, deep);
    rod(inside.at(x - s * 0.466, 1.218, 0.351), inside.at(x + s * 0.466, 1.218, 0.397), 0.029, light, 6);
  }
}
function ignatieff(f, z, h) {
  const w = f.width;
  if (f.n.x < -0.9 && w > 10) lobby(f, z, h);
  else if (w > 7.354 && f.n.x < -0.61) corner(f, z, h);
  else {
    bed(f, 0, w, z, h);
    f.ledge(0, w, 0.197, 0.391, -0.031, 0.074, deep);
    f.ledge(0, w, 0.128, 0.206, -0.018, 0.082, paleRock);
    if (w > 3.77) {
      const x = w - 0.364;
      rod(f.at(x, 0.298, 0.136), f.at(x, h - 0.092, 0.136), 0.061, zinc, 7);
      for (let t = 0.721; t < h; t += 1.772) f.ledge(x - 0.076, x + 0.076, t, t + 0.052, 0.014, 0.21, rail);
      rod(f.at(x, 0.319, 0.136), f.at(x, 0.197, 0.315), 0.061, zinc, 7);
    }
  }
  f.ledge(-0.075, w + 0.073, h - 0.143, h + 0.138, -0.176, 0.137, limestone);
  f.ledge(-0.077, w + 0.077, h + 0.134, h + 0.176, -0.194, 0.147, zinc);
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
  letters(sign, 'TRINITY COLLEGE', 1.661, 0.823, 1.442, 0.087, 0.11, deep);
  for (const z of [0.446, 0.942]) sign.panel(0.114, sign.width - 0.117, z, z + 0.021, 0.104, dark);
  for (const x of [600.122, 604.631]) B(x - 0.184, 390.017, 0.096, x + 0.184, 390.45, 0.452, ash);
  B(599.54, 389.956, 0.426, 605.146, 390.531, 0.566, limestone);
  rod(v(600.344, 391.363, 0.094), v(600.344, 391.363, 3.064), 0.051, rail, 8);
  rod(v(600.344, 391.363, 0.098), v(600.344, 391.363, 0.445), 0.105, metal, 8);
  for (let j = 0; j < 8; j++) {
    const r = (i) => Math.max(0.018, 0.206 * Math.sin((i * Math.PI) / 8));
    rod(
      v(600.344, 391.363, 3.05 - 0.206 * Math.cos((j * Math.PI) / 8)),
      v(600.344, 391.363, 3.05 - 0.206 * Math.cos(((j + 1) * Math.PI) / 8)),
      r(j),
      lamp,
      10,
      r(j + 1),
    );
  }
  B(606.158, 381.91, 0.066, 607.973, 393.1, 0.167, limestone);
  larkinPlant();
}
