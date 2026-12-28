import { unionDoors, playbills } from './playhouse-union.js';
import { tile, B, rod } from '../core/geometry.js';
import { M, group } from '../../../engine/geometry/context.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Wall, Dice, place, rosette, slabs, hedge } from './design.js';
import { playhouseSash, playhouseTrim } from './playhouse.js';
import { Y as _Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { rearPavers } from '../landscape/context-garden.js';
import { cycle } from '../../../simulation/campus/context-traffic.js';

export const umber = 0x746c65;

export const theatreLimestone = 0xbaa993;

export const wood = 0xc4bcb0;

export function theatreClay() {
  return tile('wine', 3.1, 0x86473c);
}

export function board() {
  let f = new Wall(126.043, 1);
  let left = 502.376,
    right = 505.477,
    c = (left + right) * 0.5;
  let trim = new M(0xd5cfc2, -0.719);
  f.part(left, right, 0.061, 7.13, 0.099, 9.087, theatreClay());
  f.part(left + 0.072, right - 0.053, -0.031, 0.019, 0.131, 0.895, trim);
  f.part(left + 0.072, right - 0.053, -0.031, 0.019, 1.998, 2.517, trim);
  for (const u of [c-.694,c+.694]) f.frame(u-.695,u+.695,-.056,.019,.841,2.071,.179,trim);
  f.part(left + 0.022, right - 0.028, -0.096, 0.043, 0.108, 0.358, new M(theatreLimestone));
  for (let x of [left + 0.121, c, right - 0.121]) {
    f.part(x - 0.084, x + 0.084, -0.153, 0.081, 0.247, 2.443, trim);
  }
  f.part(left + 0.084, right - 0.086, -0.132, 0.094, 2.041, 2.522, trim);
  f.part(left - 0.008, right, -0.195, 0.085, 2.479, 2.571, new M(0xaaa196));
  f.part(left - 0.047, right + 0.039, -0.297, 0.114, 2.566, 2.713, trim);
  f.part(left - 0.121, right + 0.104, -0.361, 0.139, 2.708, 2.774, new M(0x716961, 0.279));
  f.text('HELEN GARDINER PHELAN', c, -0.142, 2.367, 1.466, 0.094, 0.015, new M(0x312d2c));
  f.text('P L A Y H O U S E', c, -0.143, 2.19, 1.631, 0.116, 0.018, new M(0x2a2625));
  for (let x of [c - 1.073, c + 1.073]) {
    f.line(x, -0.129, 2.368, x, -0.161, 2.368, 0.026, new M(0x393431), 8);
  }
  playbills(f, c);
  for (let z of [2.971, 5.185, 8.781]) {
    f.part(left, right, -0.032, 0.114, z, z + 0.054, new M(0x714e43));
  }
  f.part(left, right, -0.077, 0.121, 9.029, 9.279, new M(0x716a66));
  f.part(left, right, 0.114, 7.117, 9.068, 9.19, new M(0x605c5a, .367));
  for (let d = .617; d < 7; d += .786) {
    f.part(left + .129, right, d, d + .027, 9.189, 9.204, new M(0x453e38, .391));
  }
  let r = new Dice(2918347);
  playhouseSash(f, c, 5.371, 2.435, 1.324, -0.053, r);
  f.line(right - 0.093, -0.172, 0.354, right - 0.093, -0.172, 9.223, 0.068, new M(0x343333, 0.198), 8);
  f.line(right - 0.093, -0.172, 0.363, right - 0.093, -0.446, 0.149, 0.071, new M(0x343333, 0.221), 8);
  place(new V(left, 0, 0), _Y.clone(), () => {
    let f = new Wall(0, -1);
    f.part(126.038, 133.121, -0.026, 0.094, 0.14, 9.197, theatreClay());
    f.part(126.043, 133.087, -0.081, 0.063, 9.176, 9.31, new M(0x77726c));
    f.line(128.577, -0.016, 2.547, 128.577, -0.166, 2.547, 0.178, new M(0x93918c, 0.38), 12);
    f.part(128.386, 128.772, -0.217, -0.127, 2.352, 2.569, new M(0x898884, 0.379));
    f.panel(128.421, 128.74, -0.224, 2.366, 2.469, new M(0x343635));
    f.line(126.652, -0.019, 8.564, 130.87, -0.019, 8.636, 0.013, new M(0x23231f), 6);
    playhouseSash(f, 130.389, 5.385, 2.413, 1.398, -0.061, r);
  });
  let returnWall = new Wall(133.021, 1);
  returnWall.part(497.085, left, -0.023, 0.151, 0.125, 9.58, theatreClay());
  for (let x of [498.115, 501.223]) {
    playhouseSash(returnWall, x, 1.279, 2.39, 1.213, -0.047, r);
    playhouseSash(returnWall, x, 5.586, 2.27, 1.213, -0.047, r);
  }
  unionDoors(returnWall);
  returnWall.part(497.041, 505.113, -0.121, 0.523, 9.492, 9.772, new M(0x605e5b));
  place(new V(497.139, 0, 0), _Y.clone(), () => {
    let f = new Wall(0, 1);
    for (let y of [128.637, 131.515]) {
      playhouseSash(f, y, 1.248, 2.471, 1.204, -0.065, r);
      playhouseSash(f, y, 5.189, 2.349, 1.184, -0.066, r);
    }
    f.part(126.972, 133.092, -0.135, 0.168, 0.112, 0.727, tile('grit', 2.2, 0x9b8d7a));
    f.part(126.958, 133.142, -0.145, 0.147, 8.254, 8.539, new M(wood));
  });
}

export function returnNorth() {
  let r = new Dice(812265);
  let f = new Wall(144.297, -1);
  f.part(497.156, 532.812, 0.031, 0.281, 0.079, 7.998, theatreClay());
  f.part(497.16, 532.81, -0.066, 0.054, 0.083, 0.91, tile('grit', 2.2, 0x95877a));
  f.part(497.16, 532.82, -0.131, 0.064, 0.897, 1.015, new M(theatreLimestone));
  for (let i = 0; i < 10; i++) {
    let x = 498.883 + 3.565 * i;
    if (i != 1) {
      playhouseSash(f, x, 1.148, 2.464, 1.501, -0.054, r, true);
    }
    playhouseSash(f, x, 4.909, 2.341, 1.44, -0.054, r);
  }
  f.part(501.09, 503.786, -0.173, 0.064, 0.128, 3.56, new M(0x524640));
  f.doors(502.438, -0.249, 0.152, 1.082, 2.828, 0xab9d8a);
  f.part(501.01, 503.867, -0.72, 0.16, 3.494, 3.732, new M(0x7b756b, 0.193));
  for (let x of [499.919, 504.993, 518.671, 531.984]) {
    f.line(x, -0.153, 0.33, x, -0.153, 7.998, 0.072, new M(0x433a35, 0.183), 9);
    f.line(x, -0.153, 0.356, x, -0.338, 0.158, 0.076, new M(0x4a413c, 0.198), 9);
  }
  for (let z of [4.197, 7.487]) {
    f.part(497.173, 532.786, -0.062, 0.089, z, z + 0.061, new M(0x6b4941));
  }
  playhouseTrim(f, 497.113, 532.859, 7.642);
  let low = new Wall(142.064, -1);
  low.part(483.248, 497.129, 0.028, 0.414, 0.093, 8.483, tile('wine', 3.1, 0x795851));
  for (let x of [484.773, 487.516, 490.294, 493.09, 495.78]) {
    for (let z of [1.421, 5.102]) {
      playhouseSash(low, x, z, 2.211, 1.125, -0.061, r);
    }
  }
  playhouseTrim(low, 483.315, 497.129, 8.235);
  B(497.037, 142.064, 7.944, 497.218, 144.297, 9.61, theatreClay());
}

export function theatreGarden() {
  let r = new Dice(316697);
  rearPavers(497.233, 502.337, 122.922, 132.997, 0.145, false, r);
  rearPavers(502.337, 505.262, 122.922, 125.968, 0.145, true, r);
  let lime = tile('grit', 2.2, 0xddd4c7);
  B(505.292, 123.762, 0.117, 508.893, 124.641, 0.227, new M(0x776e62));
  for (let j = 0; j < 2; j++) {
    let x = 505.284 + j * 1.813;
    B(x, 123.745, 0.219, x + 1.808, 124.633, 0.579, duplicate(lime));
    B(x + 0.128, 123.851, 0.572, x + 1.671, 124.538, 0.596, new M(0x42322a, -0.693));
    B(x, 123.745, 0.563, x + 1.796, 123.85, 0.633, duplicate(lime));
    B(x, 124.538, 0.568, x + 1.796, 124.637, 0.633, duplicate(lime));
    for (let k of [x, x + 1.706]) {
      B(k, 123.849, 0.573, k + 0.097, 124.536, 0.638, duplicate(lime));
    }
    for (let k = 0; k < 5; k++) {
      rosette(new V(x + 0.218 + 0.328 * k, 124.177 + r.sample(-0.11, 0.11), 0.594), r.sample(0.531, 0.773), 17, r);
    }
  }
  for (let y of [128.327, 130.547]) {
    let root = new V(501.377, y, 0.145);
    for (let s of [-1, 1]) {
      rod(root.add(X.scale(s * 0.337)), root.add(X.scale(s * 0.337)).add(Z.scale(0.761)), 0.041, new M(0x676664), 7);
    }
    rod(
      root.sub(X.scale(0.337)).add(Z.scale(0.761)),
      root.add(X.scale(0.337)).add(Z.scale(0.761)),
      0.043,
      new M(0x676664),
      7,
    );
  }
  cycle(501.426, 128.553, 0.057, 0x26445b);
  cycle(501.217, 130.402, 3.091, 0x725c39);
  slabs(482.77, 531.863, 145.573, 147.202, 0.159, 0.53, 0.371, 0xaeaaa2, 0.006, true);
  for (let j = 0; j < 4; j++) {
    let a = 507.44 + 6.207 * j;
    B(a, 144.491, 0.121, a + 4.091, 145.273, 0.222, new M(0x45392e, -0.693));
    hedge(new V(a + 0.16, 144.882, 0.221), new V(a + 3.883, 144.882, 0.221), 0.699, 0.667, 0x344d2c, 23);
  }
  slabs(529.163, 531.862, 147.21, 149.277, 0.158, 0.477, 0.399, 0xb8ab9e, 0.006, true);
  slabs(501.068, 503.89, 144.272, 145.577, 0.159, 0.483, 0.414, 0xafa59b, 0.006, true);
}

export function theatreBuild() {
  group('Playhouse / show cases and north court');
  board();
  returnNorth();
  theatreGarden();
}
