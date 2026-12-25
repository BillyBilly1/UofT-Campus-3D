// #171 598, 605, 610 s. Tower Road looks south. The side door is on
// Hart House, while the banners point to the two Art Museum sites.
// Match the narrow western projection of massing polygon 138590.
// Reveal depth, leaded transom and woodwork are interpretations.
import { group, M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { B, pole, quad, rod } from '../core/geometry.js';
import { place, emitter, Dice } from './design.js';
import { trainIvy } from './trail-ivy.js';
import { quarryBand, bone, quarryTrim } from './trail-stone.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';

const grey = new M(0x796e65, 0.0216),
  bronze = new M(0x594535, 0.452),
  pale = new M(0xbfaf97, 0.0212);
const oak = new M(0x664332, 0.0218),
  iron = new M(0x322d28, 0.391),
  white = new M(0xe4dfcd, 0.47);
const banner = new M(0xc73832, 0.158),
  amethyst = new M(0x7e416a, 0.203);
function westEntry() {
  const a = 2.38,
    r = 0.941,
    h = 1.219;
  const top = (t) => a + h * Math.sqrt(Math.max(0, 1 - Math.abs(t))) * (1 + 0.233 * Math.abs(t));
  quarryBand(0, -0.027, a, r, h, 0.165, 1.238, quarryTrim, true, 24, pale);
  quarryBand(0, -0.095, a, r + 0.168, h + 0.168, 0.077, 0.143, bone, true, 24);
  // Spandrels and inset glazing, cut to the same 24 voussoirs.
  const pt = (t, y) => new V(r * t, y, top(t));
  for (let i = 0; i < 24; i++) {
    let p = pt(Math.cos((Math.PI * i) / 24), 0.016),
      q = pt(Math.cos((Math.PI * (i + 1)) / 24), 0.016);
    quad(q, p, new V(p.x, 0.016, 4.852), new V(q.x, 0.016, 4.852), grey);
    B(p.x, 1.195, a, q.x, 1.228, Math.max(p.z, q.z), new M(0x27302f, 0.31));
    if (i % 3 === 0 && i > 0) rod(new V(p.x, 1.183, a), new V(p.x, 1.183, p.z), 0.018, bronze, 6);
  }
  for (let s of [-1, 1]) {
    B(s * r, -0.018, 0.155, s * 1.156, 1.252, a, grey);
    for (let j = 0; j < 8; j++) {
      const z = 0.164 + j * 0.277;
      B(s * r, -0.113, z, s * 1.181, 0.035, z + 0.273, j % 3 ? quarryTrim : pale);
    }
    B(0.007 * s, 1.137, 0.212, 0.941 * s, 1.214, a, oak);
    for (let j = 0; j < 4; j++) {
      const x = s * (0.129 + 0.179 * j);
      B(x, 1.123, 0.316, x + s * 0.169, 1.143, 1.044, new M(j & 1 ? 0x513829 : 0x553c31, 0.0218));
    }
    B(s * 0.129, 1.117, 1.169, s * 0.841, 1.135, 2.259, new M(0x3a3835, 0.346));
    for (let j = 0; j < 3; j++) B(s * 0.139, 1.088, 1.436 + 0.273 * j, s * 0.837, 1.119, 1.458 + 0.273 * j, bronze);
    for (let j = 1; j <= 2; j++) B(s * (0.14 + j * 0.232), 1.077, 1.168, s * (0.164 + j * 0.232), 1.118, 2.257, bronze);
    B(s * 0.061, 1.073, 0.88, s * 0.147, 1.122, 1.29, bronze);
    rod(new V(s * 0.097, 1.018, 0.961), new V(s * 0.097, 1.018, 1.2), 0.021, white, 8);
    for (let z of [0.961, 1.2]) rod(new V(s * 0.097, 1.018, z), new V(s * 0.097, 1.087, z), 0.018, white, 7);
  }
  B(-0.95, 1.073, a - 0.079, 0.95, 1.235, a + 0.092, bronze);
  B(-0.982, -0.246, 0.127, 0.982, 1.226, 0.194, pale);
  B(-0.949, 0.795, 0.194, 0.949, 1.193, 0.218, bronze);
  pole(0, 0.555, 3.11, 3.651, 0.024, iron);
  pole(0, 0.555, 2.962, 3.177, 0.116, new M(0xffebb5, 1.731), 8);
  for (const z of [2.949, 3.159]) pole(0, 0.555, z, z + 0.041, 0.136, iron, 8);
  emitter(new V(0, 0.558, 2.931), 4.183, 14.77, 0xffe1bf, 5);
  inscription('HART HOUSE', -0.544, 1.045, 2.332, 1.088, 0.102, white);
}
function leaves() {
  const climb = (x, y, w, h, z, k) => trainIvy(new V(x, y, 0), new V(x, y - w, 0), Math.min(1.134, w), h, k, z);
  const pitch = 26.883 / 7;
  for (let j = 0; j <= 7; j++) {
    const y = 153.895 - j * pitch;
    climb(706.647, y + 0.39, 0.974, [4.84, 8.78, 11.03, 8, 5.938, 10.092, 7.962, 9.44][j], 0.159, 7029 + j);
    if (j === 7) break;
    const mid = y - 0.5 * pitch;
    climb(706.761, y - 0.187, pitch - 0.37, [3.104, 2.866, 2.841, 3.51, 2.766, 2.103, 1.394][j], 0.16, 581 + j);
    if (j === 1 || j === 2 || j === 4 || j === 5) climb(706.739, mid + 1.838, 3.671, 0.946, 5.646, 18542 + j);
    if (j === 1 || j === 2 || j === 5) climb(706.673, mid + 2.123, 4.087, 1.795, 9.282, 14516 + j);
    if (j === 2 || j === 5) climb(706.591, mid - 1.233, 0.526, 4.11, 2.93, 224 + j);
  }
  for (let y of [126.04, 121.862]) climb(y > 124 ? 706.475 : 706.228, y, 0.918, 5.781, 0.178, Math.floor(181 * y));
  climb(705.284, 124.941, 2.166, 1.462, 4.131, 9235);
  climb(707.094, 119.992, 1.089, 8.399, 0.132, 9491);
}
export function towerRoad() {
  group('Tower Road / west oak door, vine tracery and Art Museum banners');
  place(new V(705.288, 123.812, 0), Y.scale(-1), westEntry);
  // The existing recessed oriel was inside the projecting wall. Wrap
  // masonry and lead lights onto the surveyed upper face and its returns.
  place(new V(705.285, 123.806, 0), Y.scale(-1), () => {
    const stone = new M(0x8c8172, 0.0216);
    for (const z of [4.911, 8.622, 10.287]) B(-1.275, -0.183, z, 1.276, 1.256, z + 0.158, pale);
    for (const s of [-1, 1]) {
      B(0.046 * s, -0.114, 5.317, 1.021 * s, 0.064, 8.544, stone);
      B(0.099 * s, -0.139, 5.43, 0.93 * s, -0.112, 8.392, iron);
      for (const z of [5.472, 6.993]) {
        B(0.149 * s, -0.151, z, 0.903 * s, -0.134, z + 1.39, new M(0x403c3d, 0.339));
        for (let i = 1; i < 5; i++)
          B(0.149 * s, -0.172, z + i * 0.277, 0.903 * s, -0.149, z + i * 0.277 + 0.014, bronze);
        for (let i = 1; i < 4; i++)
          B((0.139 + i * 0.193) * s, -0.174, z, (0.157 + i * 0.193) * s, -0.15, z + 1.38, bronze);
      }
      quarryBand(0.525 * s, -0.245, 8.016, 0.369, 0.29, 0.094, 0.202, quarryTrim, true);
      B(0.095 * s, -0.214, 6.859, 0.933 * s, 0.021, 6.975, bone);
      B(0.921 * s, -0.191, 5.155, 1.116 * s, 0.113, 8.62, bone);
      for (const z of [1.156, 4.768, 8.543]) {
        B(1.127 * s, 0.091, z, 2.318 * s, 1.355, z + 0.121, quarryTrim);
      }
    }
    B(-0.089, -0.197, 5.221, 0.089, 0.097, 8.621, bone);
    B(-1.084, -0.283, 5.141, 1.088, 0.042, 5.33, bone);
    B(-1.096, -0.236, 9.346, 1.096, 0.031, 9.483, quarryTrim);
  });
  // Thin leaded lights, weep slots and a pair of projecting window
  // units below the gables, facing the playing fields.
  place(new V(707.124, 153.895, 0), Y.scale(-1), () => {
    const pitch = 26.883 / 7;
    for (let j = 0; j < 7; j++)
      for (const s of [-1, 1]) {
        const centre = (j + 0.5) * pitch + s * 0.612;
        for (const z of [3.13, 6.761]) {
          for (let k = 1; k < 5; k++)
            B(centre - 0.516, -0.527, z + k * 0.464, centre + 0.51, -0.499, z + k * 0.464 + 0.018, iron);
          for (let k = 1; k < 4; k++)
            B(centre - 0.554 + 0.272 * k, -0.532, z, centre - 0.537 + 0.272 * k, -0.489, z + 2.318, iron);
        }
        if ((j === 2 || j === 4) && s === 1) {
          // #171, 598 s. The unit above the gallery plaque occupies a
          // higher pane. Its diagonal brackets must clear the top rail.
          const rise = j === 4 ? 0.748 : 0;
          B(centre - 0.357, -1.017, 3.097 + rise, centre + 0.367, -0.502, 3.541 + rise, grey);
          B(centre - 0.329, -1.031, 3.134 + rise, centre + 0.329, -1, 3.508 + rise, iron);
          for (let k = 0; k < 10; k++)
            B(centre - 0.305, -1.047, 3.152 + rise + k * 0.032, centre + 0.308, -1.027, 3.166 + rise + k * 0.032, pale);
          for (let dx of [-0.29, 0.29])
            rod(new V(centre + dx, -0.537, 2.818 + rise), new V(centre + dx, -0.987, 3.089 + rise), 0.016, bronze, 5);
        }
      }
  });
  leaves();
  // Horizontal and pole banners seen in the same unbroken shot.
  place(new V(706.265, 137.651, 0), Y.scale(-1), () => {
    B(-3.071, 0.027, 2.463, 3.071, 0.064, 3.454, iron);
    B(-2.987, 0.007, 2.494, 0.65, 0.031, 3.429, new M(0x3781a0, 0.26));
    B(0.65, 0.007, 2.494, 2.989, 0.031, 3.429, banner);
    inscription('UNIVERSITY OF TORONTO', -2.779, -0.014, 3.006, 3.261, 0.256, white);
    inscription('ART MUSEUM', 0.862, -0.017, 2.786, 1.944, 0.328, white);
    const d = new Dice(171598);
    for (let i = 0; i < 24; i++) {
      const x = -2.788 + i * 0.131;
      B(
        x,
        -0.003,
        2.594,
        x + 0.122,
        0.008,
        d.sample(2.695, 2.944),
        new M(d.pick([0xa68e73, 0x96b2b0, 0xbcdae1, 0x754b40, 0xede3d3])),
      );
    }
    for (const x of [-2.993, 2.991])
      for (const z of [2.541, 3.375]) rod(new V(x, -0.008, z), new V(x, 0.655, z), 0.027, bronze, 6);
  });
  place(new V(701.711, 128.863, 0), Y.scale(-1), () => {
    for (const s of [-1, 1]) {
      B(0.059 * s, -0.055, 4.185, 0.747 * s, -0.027, 8.399, s < 0 ? amethyst : banner);
      inscription(s < 0 ? 'ART' : 'U', s < 0 ? -0.678 : 0.144, -0.071, 4.986, 0.526, 0.37, white);
    }
  });
  // Short link from the fence onto the walk, cut kerbs and drains.
  B(684.248, 137.438, 0.119, 689.759, 139.029, 0.174, new M(0xa6a39a, 0.0214));
  for (const y of [137.42, 139.06]) B(684.326, y, 0.131, 689.212, y + 0.078, 0.202, grey);
  const d = new Dice(171610);
  for (const [y0, y1] of [
    [117.598, 137.435],
    [139.066, 155.312],
  ]) {
    for (let y = y0; y < y1; y += 1.461)
      B(689.013, y, 0.103, 689.191, Math.min(y + 1.452, y1), 0.208, new M(d.tint(0xa29888, 0.077), 0.0212));
    for (let i = 0; i < 3; i++) {
      const y = y0 + 1.624 + i * 5.691;
      B(688.72, y, 0.124, 689.014, y + 0.393, 0.152, iron);
      for (let k = 0; k < 12; k++) B(688.743, y + k * 0.0315, 0.151, 689.007, y + k * 0.0315 + 0.012, 0.159, bronze);
    }
  }
}
