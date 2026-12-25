// #171 at 767, 769.8, 771 and 773s. The sign, right-hand rail, paving
// and light stone steps appear at frame right. Door detailing is inferred
// from the surrounding college masonry; this secondary door stays closed.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { B, pole, rod } from '../core/geometry.js';
import { place } from './design.js';
import { quarryBand, bone, quarryTrim } from './trail-stone.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import {
  eastEntrance as axis,
  eastStair as y0,
  eastRise as rise,
  eastRun as run,
  eastTreads as steps,
} from '../../../simulation/campus/college-entry.js';
const ash = new M(0xcec6b9, 0.0212),
  metal = new M(0x4e4c44, 0.425);
const bronze = new M(0xb49b67, 0.474),
  dark = new M(0x3e3429, 0.31),
  wood = new M(0x68462b, 0.0218);
const letters = new M(0xf0eeeb, 0.326),
  ink = new M(0x152849, 0.235);
export function collegeSide() {
  const x = axis,
    deck = 0.166 + rise * steps,
    landing = y0 + run * steps;
  B(x - 1.186, landing, 0.051, x + 1.191, 3.521, deck, ash);
  for (let i = 0; i < steps; i++) {
    const z = 0.166 + rise * (i + 1),
      y = y0 + i * run;
    B(x - 1.173, y, 0.051, x + 1.173, y + run, z - 0.017, quarryTrim);
    B(x - 1.183, y - 0.019, z - 0.017, x + 1.183, y + run, z, ash);
    B(x - 1.145, y + 0.019, z, x + 1.145, y + 0.036, z + 0.002, metal);
  }
  for (const s of [-1, 1]) {
    const u = x + 1.07 * s;
    const at = (t, d) => new V(u, y0 + run * t, 0.166 + rise * (t + 1) + d);
    for (let j of [0, 2, 4]) rod(at(j, -0.046), at(j, 0.925), 0.023, metal, 8);
    for (const d of [0.466, 0.925]) {
      rod(at(-0.3, d), at(4, d), 0.026, metal, 10);
      rod(at(4, d), new V(u, 2.951, deck + d), 0.026, metal, 10);
    }
    pole(u, 2.951, deck - 0.013, deck + 0.926, 0.023, metal, 9);
    rod(at(-0.3, 0.926), at(-0.3, 0.643), 0.026, metal, 9);
    block(u - 0.033, y0 - 0.092, u + 0.033, 2.992);
  }
  const y = 3.177;
  B(x - 1.181, y, deck, x + 1.185, 3.723, 3.357, dark);
  for (const s of [-1, 1]) {
    B(x + 0.008 * s, y - 0.054, deck + 0.024, x + 0.838 * s, y + 0.021, 3.016, wood);
    B(x + 0.089 * s, y - 0.061, deck + 0.145, x + 0.737 * s, y - 0.05, 1.865, dark);
    B(x + 0.128 * s, y - 0.082, deck + 0.184, x + 0.698 * s, y - 0.057, 1.816, wood);
    for (let j = 0; j < 3; j++)
      B(
        x + (0.102 + j * 0.219) * s,
        y - 0.083,
        1.997,
        x + (0.298 + j * 0.219) * s,
        y - 0.051,
        2.893,
        new M(0x3f4847, 0.411),
      );
    for (let z of [2.271, 2.632]) B(x + 0.097 * s, y - 0.103, z, x + 0.762 * s, y - 0.07, z + 0.021, metal);
    B(x + 0.079 * s, y - 0.139, 1.734, x + 0.199 * s, y - 0.055, 1.977, bronze);
    rod(new V(x + 0.137 * s, y - 0.129, 1.856), new V(x + 0.137 * s, y - 0.212, 1.856), 0.039, bronze, 10, 0.063);
    for (let j = 0; j < 8; j++) {
      const z = deck + j * 0.261;
      B(x + 0.875 * s, y - 0.198, z, x + 1.21 * s, y + 0.283, z + 0.255, j % 4 ? quarryTrim : bone);
    }
    B(x + 0.814 * s, y - 0.271, 2.872, x + 1.26 * s, y + 0.206, 2.984, bone);
  }
  quarryBand(x, y - 0.164, 2.975, 0.86, 0.332, 0.162, 0.211, bone, false);
  quarryBand(x, y - 0.232, 2.975, 1.034, 0.502, 0.123, 0.326, quarryTrim, false);
  B(x - 1.217, 3.205, 3.224, x + 1.218, 3.614, 3.656, quarryTrim);
  B(x - 1.279, 3.114, 3.617, x + 1.285, 3.655, 3.716, bone);
  block(x - 1.159, 3.104, x + 1.159, 3.613);

  // A freestanding double-faced post on the garden side of the link.
  const origin = new V(673.931, -12.791, 0);
  B(origin.x - 0.066, origin.y - 0.416, 0.079, origin.x + 0.066, origin.y + 0.416, 1.998, ink);
  for (const s of [-1, 1])
    place(origin, Y.scale(s), () => {
      B(-0.395, -0.071, 1.636, 0.395, -0.069, 1.643, new M(0x6682ae));
      inscription('15', -0.349, -0.087, 1.821, 0.143, 0.091, letters);
      inscription('KINGS COLLEGE', -0.343, -0.087, 1.744, 0.313, 0.028, letters);
      inscription('CIRCLE', -0.344, -0.087, 1.698, 0.153, 0.029, letters);
      inscription('UNIVERSITY OF', 0.084, -0.087, 1.855, 0.282, 0.024, letters);
      inscription('TORONTO', 0.111, -0.087, 1.789, 0.231, 0.046, letters);
      inscription('UNIVERSITY COLLEGE', -0.364, -0.088, 1.408, 0.724, 0.056, letters);
      const p = new V(-0.327 * s, -0.092, 1.054);
      rod(p, p.add(new V(0.207 * s, 0, 0)), 0.008, letters, 6);
      for (const v of [-1, 1]) rod(p, p.add(new V(0.067 * s, 0, 0.071 * v)), 0.009, letters, 6);
      rod(new V(0.089, -0.103, 0.972), new V(0.089, -0.073, 0.972), 0.081, letters, 12);
      rod(new V(0.089, -0.118, 0.972), new V(0.089, -0.101, 0.972), 0.059, ink, 12);
      rod(new V(0.095, -0.117, 1.104), new V(0.095, -0.117, 0.998), 0.013, letters, 6);
      rod(new V(0.095, -0.117, 0.998), new V(0.173, -0.117, 0.998), 0.013, letters, 6);
      rod(new V(0.173, -0.117, 0.998), new V(0.208, -0.117, 0.933), 0.013, letters, 6);
      rod(new V(0.095, -0.13, 1.151), new V(0.095, -0.103, 1.151), 0.026, letters, 8);
    });
  block(origin.x - 0.085, origin.y - 0.412, origin.x + 0.085, origin.y + 0.412);
}
