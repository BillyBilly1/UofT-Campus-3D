// Huron front gardens and the paved yards on the west of bpNichol Lane.
// Keep the sidewalk, and leave the individual rear kitchen gaps open.
import { B, V, M, X, Y, Z, turn, line, quad, panel, face, group, concrete } from '../../robarts/sussex-detail.js';
import { iron, zinc, sill, soil, ivory } from '../../robarts/huron-detail.js';
import { huronCourts } from '../../../../../simulation/campus/quad-west.js';
import { folded } from '../../../landscape/house-flora.js';

const drive = new M(0x77716a, 0.0213);
const path = new M(0xaaa89e, 0.0214);
const mortar = new M(0x827e77, 0.0214);
const mark = new M(0xd3c8b3, 0.13);
const steel = new M(0x8b8c85, 0.32);
const walk = new M(0xb6a99c, 0.0214);
const shadows = new M(0x374622, -0.76);

function paving(a, b, c, d, z, type) {
  B(a, b, 0.066, c, d, z, [drive, walk, path][type]);
  if (type < 1) return;
  const dx = type === 1 ? 1.16 : 0.432;
  const dy = type === 1 ? 1.118 : 0.634;
  const nx = Math.max(1, Math.round((c - a) / dx)), ny = Math.max(1, Math.round((d - b) / dy));
  for (let j = 1; j < nx; ++j)
    face(new V(a + (c - a) * j / nx, b, z + 0.003), X.scale(0.012), Y.scale(d - b), mortar);
  for (let j = 1; j < ny; ++j)
    face(new V(a, b + (d - b) * j / ny, z + 0.004), X.scale(c - a), Y.scale(0.013), mortar);
}

function grille(x, y, z) {
  B(x - 0.336, y - 0.292, z, x + 0.336, y + 0.292, z + 0.012, iron);
  for (let i = -5; i <= 5; ++i) {
    const u = x + i * 0.058;
    B(u - 0.018, y - 0.277, z + 0.009, u + 0.018, y + 0.277, z + 0.019, zinc);
  }
}

// Box shrubs on the two sides of the narrow concrete walks.
function shrub(x, y, w, d, h, tint = 0x4a6432) {
  const at = (j, i) => {
    const t = (i + 0.099 * j) * Math.PI / 6, q = j * Math.PI / 8;
    return new V(x + 0.842 * w * Math.cos(t) * Math.cos(q), y + 0.881 * d * Math.sin(t) * Math.cos(q),
      0.122 + 0.926 * h * Math.sin(q));
  };
  for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++)
    quad(at(j, i), at(j, i + 1), at(j + 1, i + 1), at(j + 1, i), shadows);
  for (let i = 0; i < 67; i++) {
    const t = i * 2.399964, v = (i + 0.436) / 67;
    const r = Math.sqrt(1 - v * v);
    const axis = new V(w * Math.cos(t), d * Math.sin(t));
    const p = new V(x, y, 0.129).add(axis.scale(r * 0.847)).add(Z.scale(h * v * 0.916));
    const wing = Z.cross(axis).scale(0.136);
    const q = p.add(axis.scale(0.298)).add(Z.scale(h * 0.121));
    folded(p.sub(wing), q.add(wing), axis.scale(0.2).add(Z.scale(0.094)), Z.scale(0.055), tint, i % 5 === 0);
  }
}
function bed(a, b, c, d, positions) {
  B(a, b, 0.081, c, d, 0.139, soil);
  for (const p of positions) shrub(...p);
}

function seat(x, y) {
  // Empty pale metal bench seen beside the clinic's accessible path.
  turn(x, y, 1, () => {
    for (const u of [-0.843, 0.843]) {
      for (const v of [0.079, 0.488]) line(u, v, 0.125, u, v, 0.849, 0.032, steel);
      line(u, 0.045, 0.832, u, 0.512, 0.832, 0.029, steel);
      line(u, 0.482, 0.612, u, 0.628, 1.114, 0.031, steel);
    }
    for (let i = 0; i < 6; i++) B(-0.947, i * 0.084, 0.546, 0.947, i * 0.084 + 0.074, 0.595, sill);
    for (let i = 0; i < 4; i++) B(-0.917, 0.512 + i * 0.023, 0.76 + i * 0.09,
      0.917, 0.562 + i * 0.023, 0.833 + i * 0.09, sill);
  });
}

export function huronCourtyards() {
  group('Huron 395 to 409 / Garden approaches and service courts');
  for (const p of huronCourts) paving(...p);
  bed(331.306, 496.598, 332.321, 500.779, [
    [331.871, 499.854, 0.535, 0.761, 0.783], [331.934, 498.907, 0.534, 0.661, 0.498],
    [331.781, 497.485, 0.466, 0.721, 0.546, 0x5a7047],
  ]);
  bed(330.226, 510.277, 332.505, 515.528, [
    [331.181, 514.643, 0.852, 0.917, 1.032, 0x4a5f30], [331.315, 513.451, 0.957, 0.992, 1.369, 0x47592f],
    [331.407, 512.356, 0.827, 0.976, 1.002, 0x4e6130], [331.579, 511.139, 0.557, 0.796, 0.473],
  ]);
  bed(331.513, 526.284, 332.475, 530.497, [
    [332.015, 529.593, 0.487, 0.632, 0.611], [331.844, 528.488, 0.552, 0.561, 1.358, 0x405a31],
    [332.095, 527.331, 0.296, 0.514, 0.436],
  ]);
  bed(331.176, 539.514, 332.916, 541.931, [
    [332.021, 540.842, 0.512, 0.739, 0.769, 0x557438], [332.48, 540.029, 0.4, 0.404, 0.479],
    [331.664, 541.474, 0.362, 0.335, 0.552, 0x63844e],
  ]);
  bed(331.189, 551.757, 334.281, 557.341, [
    [333.316, 556.342, 0.682, 0.942, 0.697], [332.207, 552.334, 0.752, 0.548, 0.929],
    [332.611, 553.465, 0.767, 0.79, 1.164, 0x374e32],
  ]);
  seat(328.972, 543.306);
  grille(367.481, 517.621, 0.129);
  grille(374.367, 551.722, 0.132);
  grille(382.616, 539.549, 0.134);
  // The 2025 ortho shows two opposed rows of spaces with a clear drive
  // aisle. Leave the spaces at the rear entrances unmarked for access.
  for (const [x, y, n] of [[362.902, 494.18, 4], [360.357, 520.841, 4], [373.177, 515.471, 6]]) {
    for (let j = 0; j <= n; j++) {
      const v = y + j * 2.786;
      face(new V(x, v, 0.136), X.scale(4.773), Y.scale(0.051), mark);
    }
  }
  for (let j = 0; j <= 4; j++)
    face(new V(364.791 + j * 2.704, 555.869, 0.137), X.scale(0.05), Y.scale(5.128), mark);
}
