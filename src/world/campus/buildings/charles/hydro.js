// Hydro Place / 700 University. Survey 141746 lies inside the existing
// quarter-circle mass of 141747. Its side walls must not appear through glass.
import {
  B,
  M,
  v,
  faces,
  plate,
  rod,
  shop,
  letters,
  shift,
  reveal,
  metal,
  aluminium,
  group,
  ash,
  pale,
  quad,
  light,
  flat,
} from '../park-east/common.js';
import { block } from '../../../../engine/geometry/context.js';
import { hedge } from '../design.js';
import { lot141747 as footprint } from './university-plans.js';
const reflector = new M(0x335973, -7),
  spandrel = new M(0x345970, -7),
  navy = new M(0x293844, 0.42),
  stone = new M(0x7f807b, 0.0214),
  steel = new M(0xb8b8b2, 0.43);
function curtain(f, i) {
  const w = f.width,
    front = i >= 2 && i <= 19,
    entry = [8, 11, 12, 13, 14, 15].includes(i);
  const base = 6.9,
    level = (84.4 - base) / 18;
  const count = Math.max(1, Math.round(w / 1.422));
  if (w < 1.04) {
    f.panel(0, w, 0.081, 84.4, 0, navy);
    return;
  }
  const set = front ? 2.968 : 0.616;
  shop(shift(f, -set), 0.21, base, entry ? [w * 0.5] : [], metal, 1.81, 0x36536a);
  f.ledge(0, w, base - 0.127, base, -set - 0.612, 0.034, navy);
  f.ledge(0, w, 0.043, 0.214, -set - 0.327, front ? 3.4 : 0.053, ash);
  if (front) {
    for (let k = 0; k < Math.ceil(w / 6); k++) {
      const x = (w * (k + 0.5)) / Math.ceil(w / 6);
      if (!entry) f.ledge(x - 0.241, x + 0.241, 0.186, base + 0.014, -1.112, -0.512, stone);
    }
    if (entry) {
      f.ledge(-0.11, w + 0.11, 3.955, 4.179, -set - 0.032, 3.173, steel);
      f.ledge(-0.12, w + 0.14, 4.17, 4.278, 2.946, 3.177, navy);
      for (const a of [0.071, w - 0.071]) rod(f.at(a, 0.207, 2.793), f.at(a, 4.023, 2.793), 0.092, steel, 8);
      if (i === 12) {
        f.ledge(-0.04, w + 0.022, 3.72, 4.193, 3.064, 3.211, navy);
        letters(f, '700 UNIVERSITY', w / 2, 3.829, 3.827, 0.241, 3.233, pale);
      }
    }
  }
  // The curtain is continuous across the bowed elevation. Recessed floor
  // plates end inside the dark blue spandrels, without projecting masonry.
  for (let j = 0; j < 18; j++) {
    const z = base + j * level;
    reveal(f, 0, w, z, z + level, {
      frame: navy,
      glass: reflector,
      divisions: count,
      plane: -0.048,
      depth: 1.977,
      blind: false,
      sill: false,
      tint: 0x283d51,
    });
    f.panel(0, w, z, z + 0.606, -0.031, spandrel);
    f.panel(0, w, z + 0.602, z + 0.638, 0.016, navy);
    f.panel(0, w, z + level - 0.036, z + level, 0.003, metal);
    if (front && j % 4 === 1) f.panel(0.142, w - 0.15, z + level - 0.236, z + level - 0.122, -1.01, light);
  }
  for (let j = 0; j < count; j++) {
    const x = (w * j) / count;
    f.panel(x, x + 0.032, base, 84.41, 0.006, navy);
  }
  f.ledge(0, w, 84.397, 84.58, -0.39, 0.011, metal);
}
export function intact() {
  group('安达保险中心 · Intact Centre / 700 University Avenue and Hydro Place');
  faces(footprint, curtain);
  // The lower frontage is partly cut into the plaza. Keep a flat route
  // around the flagpoles to the subway, including the junction with College.
  B(883, -495.181, 0.009, 923.845, -417.924, 0.166, ash);
  B(845, -416.94, 0.043, 922.412, -410.41, 0.163, ash);
  for (let j = 0; j < 30; j++) {
    const y = -490.865 + j * 2.176;
    B(884.852, y, 0.162, 922.956, y + 0.038, 0.174, stone);
  }
  for (let j = 0; j < 12; j++) {
    const x = 887.286 + 2.861 * j;
    B(x, -488.781, 0.164, x + 0.029, -426.121, 0.175, stone);
  }
  for (const x of [915.438, 919.011]) {
    const y = -449.47 + (x - 915) * 0.427;
    B(x - 0.496, y - 0.496, 0.069, x + 0.497, y + 0.496, 0.419, steel);
    rod(v(x, y, 0.378), v(x, y, 16.648), 0.103, steel, 8, 0.039);
    block(x - 0.496, y - 0.496, x + 0.497, y + 0.496);
    const red = new M(0xb5202f, 0.156);
    const p = (i, d) =>
      v(x - 0.579 * i, y + 0.227 * Math.sin(i * 1.28), 16.32 - 0.094 * i + 0.126 * Math.sin(i * 1.43) - d);
    for (let k = 0; k < 6; k++) {
      const m = x > 918 || k < 2 || k > 3 ? red : pale;
      quad(p(k, 0), p(k, 1.569), p(k + 1, 1.569), p(k + 1, 0), m);
      quad(p(k + 1, 0), p(k + 1, 1.569), p(k, 1.569), p(k, 0), m);
    }
    if (x < 918) {
      rod(p(3, 0.705), p(3, 0.852), 0.307, red, 7);
      for (let k = -1; k <= 1; k++) rod(p(3, 0.931), p(3 + k * 0.481, 0.341 + 0.146 * Math.abs(k)), 0.117, red, 5);
    }
  }
  for (const [x, y] of [
    [906.21, -438.3],
    [915.33, -432.6],
    [917.51, -465.62],
    [913.717, -476.662],
  ]) {
    B(x - 3.765, y - 1.288, 0.094, x + 3.765, y + 1.288, 0.736, stone);
    B(x - 3.856, y - 1.337, 0.712, x + 3.856, y + 1.337, 0.831, ash);
    hedge(v(x - 2.953, y, 0.811), v(x + 2.953, y, 0.811), 1.994, 0.981, 0x596d44, 16);
    block(x - 3.781, y - 1.322, x + 3.781, y + 1.322);
  }
  plate(footprint, 84.399, stone);
  B(847.81, -452.91, 84.397, 866.44, -428.21, 85.775, metal);
  for (let j = 0; j < 3; j++) {
    const y = -446.11 + j * 5.183;
    rod(v(856.11, y, 85.761), v(856.11, y, 86.24), 2.037, steel, 16);
    rod(v(856.11, y, 86.218), v(856.11, y, 86.309), 1.818, navy, 16);
    for (let i = 0; i < 6; i++)
      rod(
        v(856.11, y, 86.362),
        v(856.11 + 1.756 * Math.sin(i * 1.047), y + 1.756 * Math.cos(i * 1.047), 86.387),
        0.106,
        metal,
        5,
      );
  }
  // The long south-west entrance canopy runs below the mirrored tower.
  // Its shallow arch is seen obliquely across University Avenue.
  for (let j = 0; j < 13; j++) {
    const a = 884.057 + 2.94 * j,
      b = a + 2.942;
    const p = (x, t) => v(x, -418.667 + t * 5.619, 4.094 + 1.294 * Math.sin(t * Math.PI));
    for (let k = 0; k < 8; k++) {
      const u = k / 8,
        t = (k + 1) / 8;
      quad(p(a, u), p(b, u), p(b, t), p(a, t), new M(0x709494, -6));
      rod(p(a, u), p(a, t), 0.078, steel, 6);
    }
    rod(p(a, 0), p(b, 0), 0.111, steel, 6);
    rod(p(a, 1), p(b, 1), 0.08, steel, 6);
    rod(p(a, 1), v(a + 1.476, -413.14, 3.653), 0.04, pale, 6);
    rod(p(b, 1), v(a + 1.476, -413.14, 3.653), 0.04, pale, 6);
  }
}
