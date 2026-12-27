// Former McColl-Frontenac offices, 246 Bloor St W. Compare the ACO
// southwest photograph, U of T's Bedford view and the north wall visible
// over the St George station in June 2025. The loggia is a cut in the roof.
import {
  B,
  M,
  v,
  rod,
  place,
  segment,
  ash,
  pale,
  metal,
  light,
  letters,
  reveal,
  sash,
  lamp,
  emitter,
  pair,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
import { shrubs } from './music-yard.js';
const clay = new M(0x955b51, 0.0215),
  brown = new M(0x814733, 0.0215),
  limestone = new M(0xcbc2ad, 0.0216),
  buff = new M(0xbdb39d, 0.0216),
  ink = new M(0x373439, 0.376),
  screen = new M(0x434141, 0.288),
  zinc = new M(0x60625f, 0.379),
  copper = new M(0x405551, 0.39),
  palePanel = new M(0xa59c8b, 0.0214),
  height = 22.78;
function panels(f, a, b, z, h) {
  // Square shoulders in the stone spandrels. The middle course is offset.
  f.panel(a, b, z, h, 0, limestone);
  for (let j = 0; j < 2; j++) {
    const t = z + 0.027 + (j * (h - z)) / 2;
    for (let i = 0; i < 3; i++) {
      const x = a + ((b - a) * (i + 0.121)) / 3;
      f.panel(x, x + (b - a) * 0.199, t, t + 0.046, 0.011, i === j ? buff : palePanel);
      f.panel(x, x + 0.021, t, t + (h - z) * 0.406, 0.012, buff);
    }
  }
}
function bay(f, a, b) {
  const x = (a + b) * 0.5,
    d = 0.939,
    l = x - d,
    r = x + d,
    lo = 4.867,
    hi = 22.029;
  f.panel(a, l, 4.078, height, 0, clay);
  f.panel(r, b, 4.078, height, 0, clay);
  f.panel(l, r, 4.078, lo, 0, clay);
  f.panel(l, r, hi, height, 0, clay);
  for (const u of [l, r]) f.ledge(u - 0.081, u + 0.081, lo - 0.111, hi + 0.141, -0.217, 0.078, limestone);
  f.ledge(l - 0.079, r + 0.077, lo - 0.112, lo + 0.052, -0.219, 0.103, buff);
  f.ledge(l - 0.081, r + 0.081, hi - 0.014, hi + 0.139, -0.215, 0.054, limestone);
  for (let k = 0; k < 5; k++) {
    const s = lo + k * 3.757,
      t = k === 4 ? hi : s + 2.13;
    reveal(f, l, r, s, t, { frame: ink, plane: -0.211, depth: 1.393, transom: 0.205, sill: false, tint: 0x263638 });
    if (k < 4) panels(f, l, r, t, s + 3.757);
  }
}
function entrance(f, w) {
  const pitch = (w - 1.129) / 6,
    a = 0.565,
    d = a + pitch * 2,
    b = a + pitch * 4,
    t = w - a;
  f.panel(0, a, -0.141, 4.078, 0, brown);
  f.panel(t, w, -0.141, 4.078, 0, brown);
  for (const [u, j] of [
    [a, d],
    [d, b],
    [b, t],
  ]) {
    const gate = u === a;
    reveal(f, u, j, 0.168, 3.639, {
      plane: gate ? -0.893 : -0.396,
      depth: 3.579,
      frame: copper,
      glass: glazing(-6),
      divisions: gate ? 4 : 3,
      transom: 0.717,
      sill: false,
    });
    for (const y of [0.281, 2.568]) f.ledge(u, j, y, y + 0.048, -0.416, -0.327, copper);
    if (gate) {
      for (const x of [(u + j) * 0.5 - 1.127, (u + j) * 0.5 + 1.127]) {
        for (const s of pair)
          rod(f.at(x + 0.123 * s, 1.152, -0.712), f.at(x + 0.123 * s, 1.732, -0.712), 0.03, ash, 6);
      }
      f.ledge(u, j, 2.871, 3.371, -0.928, -0.416, screen);
      letters(f, '246 BLOOR STREET WEST', (u + j) * 0.5, 3.015, 3.611, 0.186, -0.389, pale);
      emitter(f.at((u + j) * 0.5, 2.848, -0.69), 4.721, 2.463, 0xffdbac, 4);
    }
  }
  for (const x of [a, d, b, t]) f.ledge(x - 0.169, x + 0.169, 0.064, 3.791, -0.917, 0.096, limestone);
  f.ledge(0, w, 3.624, 4.098, -0.339, 0.11, ash);
  f.ledge(-0.077, w + 0.074, 4.025, 4.193, -0.149, 0.289, zinc);
  f.ledge(a - 0.092, t + 0.133, 3.579, 3.803, -0.209, 0.067, limestone);
  f.ledge(d + 0.315, b - 1.111, 0.124, 3.526, -0.356, -0.266, new M(0x8c9491, 0.37));
  letters(f, 'U OF T', d + 1.972, 2.758, 1.971, 0.294, -0.237, pale);
  letters(f, 'FACTOR INWENTASH', d + 1.972, 1.641, 2.909, 0.174, -0.239, ink);
  letters(f, 'FACULTY OF SOCIAL WORK', d + 1.972, 1.403, 2.92, 0.136, -0.239, ink);
  for (const x of [1.879, 4.012, 11.772, 14.119]) f.ledge(x - 0.312, x + 0.314, 3.593, 3.626, -0.776, -0.389, lamp);
}
function loggia(f, h) {
  const w = f.width,
    l = 0.743,
    r = w - 0.75;
  f.panel(0, l, height, h, 0, clay);
  f.panel(r, w, height, h, 0, clay);
  f.panel(l, r, h - 0.586, h, 0, clay);
  const z = height + 0.152,
    t = h - 0.563;
  f.ledge(l - 0.107, r + 0.109, height - 0.183, z, -3.115, 0.128, buff);
  f.ledge(l - 0.081, r + 0.092, t, h - 0.438, -3.117, 0.049, limestone);
  f.panel(l, r, z, t, -3.091, screen);
  for (const x of [l, r]) f.ledge(x - 0.09, x + 0.09, height, t, -3.107, 0.074, limestone);
  for (let i = 1; i < 6; i++) {
    const x = l + ((r - l) * i) / 6;
    f.ledge(x - 0.163, x + 0.152, z, t, -3.102, -0.041, buff);
    f.panel(x - 0.165, x + 0.153, z, t, -0.031, light);
  }
  for (let x = l + 0.12; x < r; x += 0.154) f.panel(x, x + 0.031, z, z + 0.919, -0.157, ink);
  f.ledge(l, r, z + 0.876, z + 0.929, -0.225, -0.107, screen);
}
export function faculty(f, z, h) {
  const w = f.width,
    front = f.n.y < -0.92;
  if (w < 3.64) {
    f.panel(0, w, z, height, 0, clay);
    f.ledge(0, w, height - 0.173, height + 0.087, -0.143, 0.146, zinc);
    return;
  }
  const n = w < 26 ? 6 : 14,
    offset = w < 19 ? 0.421 : w < 24 ? 2.397 : 1.318;
  f.panel(0, offset, 4.078, height, 0, clay);
  f.panel(w - offset, w, 4.078, height, 0, clay);
  if (front) entrance(f, w);
  else {
    f.panel(0, offset, z, 4.078, 0, clay);
    f.panel(w - offset, w, z, 4.078, 0, clay);
  }
  for (let i = 0; i < n; i++) {
    const a = offset + ((w - 2 * offset) * i) / n,
      b = offset + ((w - 2 * offset) * (i + 1)) / n;
    bay(f, a, b);
    if (front) continue;
    if (f.n.y > 0.94 && i === 0) {
      reveal(f, a, b, 0.127, 3.044, { plane: -0.316, frame: metal, divisions: 2, blind: false, transom: 0.773 });
      f.panel(a, b, 3.044, 4.078, 0, clay);
      f.ledge(a - 0.06, b + 0.062, 3.019, 3.213, -0.283, 1.316, zinc);
      continue;
    }
    sash(f, a, b, z, 4.078, 0.617, 3.419, clay, limestone, {
      ratio: 1.719 / (b - a),
      plane: -0.246,
      frame: ink,
      transom: 0.282,
      head: true,
      jamb: true,
    });
  }
  if (front) return loggia(f, h);
  f.ledge(-0.14, w + 0.131, height - 0.146, height + 0.059, -0.241, 0.169, zinc);
}
export function facultyRoof() {
  B(633.795, 645.764, height - 0.117, 655.037, 685.751, height - 0.012, ash);
  B(636.044, 647.755, 26.944, 652.459, 685.724, 27.134, new M(0xaaa7a2, 0.0214));
  const west = segment([636.036, 645.512], [636.129, 685.737]),
    east = segment([652.593, 685.735], [652.474, 645.147]);
  for (const f of [west, east]) {
    for (let i = 0; i < 14; i++) {
      const a = (i * f.width) / 14,
        b = ((i + 1) * f.width) / 14;
      sash(f, a, b, height - 0.124, 27.111, height + 0.038, height + 1.163, clay, null, {
        ratio: 0.484,
        plane: -0.132,
        frame: ink,
        transom: 0,
      });
    }
    f.ledge(0, f.width, 27.064, 27.237, -0.129, 0.067, screen);
  }
  B(636.08, 685.45, height - 0.082, 652.54, 685.752, 27.111, clay);
  B(636.031, 644.821, 26.944, 652.456, 647.821, 27.114, clay);
  B(636.729, 652.463, 27.097, 650.624, 679.697, 27.514, ash);
  B(636.618, 652.363, 27.458, 650.781, 679.841, 27.647, pale);
  for (const [x, y, h] of [
    [642.249, 674.294, 28.463],
    [642.911, 674.283, 28.354],
    [645.821, 668.231, 28.175],
    [641.93, 678.868, 28.166],
  ]) {
    rod(v(x, y, 27.543), v(x, y, h), 0.214, metal, 8);
    rod(v(x, y, h - 0.184), v(x, y, h), 0.312, zinc, 8);
  }
  B(636.024, 644.813, 22.751, 636.175, 645.617, 27.111, clay);
  B(652.329, 644.747, 22.741, 652.519, 645.345, 27.111, clay);
  B(637.426, 680.948, 27.113, 640.832, 683.331, 27.821, screen);
  B(632.118, 648.611, 0.145, 634.043, 673.049, 0.381, buff);
  B(635.926, 643.517, 0.11, 641.239, 644.877, 0.523, buff);
  shrubs(636.103, 640.892, 644.066, 0.427, 0.544);
  place(v(632.711, 649.031), v(0, 1), () => {
    shrubs(0, 8.815, 0.079, 0.329, 0.621);
    shrubs(10.466, 23.114, 0.019, 0.271, 0.556);
  });
  for (const x of [637.512, 640.779, 646.361, 650.79]) {
    rod(v(x, 639.728, 0.141), v(x, 639.728, 1.183), 0.043, metal, 6);
    const p = (i) => v(x + 0.286 * Math.cos((i * Math.PI) / 6), 639.728, 0.742 + 0.288 * Math.sin((i * Math.PI) / 6));
    for (let i = 0; i < 12; i++) rod(p(i), p(i + 1), 0.023, metal, 5);
  }
}
