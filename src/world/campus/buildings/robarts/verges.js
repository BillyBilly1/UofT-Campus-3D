// Huron north of Harbord. The concrete pedestrian paths lie on x309.6
// and x326.9. Keep planting on the road side of each sidewalk. The
// cross streets, driveways, food hall and Common apron break the rows.
import { group, M, B, v, rod, lamp, zinc, black, pebbles, bronze } from './cast.js';
import { emitter } from '../design.js';
import { campusLawn } from '../../landscape/turf.js';
import { Linden, Sugar, Elm, Norway, Chestnut, Plane } from '../../landscape/tree-sites.js';
import { axis } from '../../../../simulation/campus/plan.js';

const planting = [
  [307.68, 321.47, Linden, 7.78, 0.188],
  [306.57, 250.04, Linden, 5.75, 0.127],
  [312.44, 222.13, Norway, 8.9, 0.221],
  [312.63, 239.33, Elm, 12.88, 0.347],
  [312.4, 258.66, Plane, 12.24, 0.315],
  [311.94, 280.43, Sugar, 10.42, 0.234],
  [312.02, 287.77, Linden, 8.46, 0.18],
  [312.3, 316.99, Chestnut, 10.9, 0.259],
  [312.03, 326.49, Elm, 12.33, 0.344],
  [312.35, 342.32, Sugar, 11.81, 0.306],
  [312.11, 354.86, Plane, 13.4, 0.34],
  [312.31, 371.81, Elm, 12.92, 0.287],
  [312.08, 378.51, Linden, 7.74, 0.149],
  [312.31, 408.66, Plane, 15.14, 0.487],
  [311.98, 425.16, Sugar, 12.72, 0.351],
  [312.08, 442.58, Elm, 15.11, 0.359],
  [312.42, 455.67, Chestnut, 11.91, 0.282],
  [324.2, 335.67, Linden, 9.82, 0.227],
  [324.32, 352.86, Plane, 11.63, 0.324],
  [324.19, 370.32, Norway, 10.17, 0.255],
  [324.04, 398.9, Elm, 12.69, 0.337],
  [324.18, 409.58, Plane, 12.39, 0.33],
  [324.33, 423.37, Elm, 15.29, 0.402],
  [324.42, 437.59, Sugar, 11.92, 0.317],
  [324.29, 453.11, Elm, 14.63, 0.355],
];

export function huronTrees(garden) {
  for (const [x, y, id, h, d] of planting) garden.tree(v(x, y, x < 309 ? 0.136 : 0.176), id, h, d);
}

const post = new M(0x766457, 0.0218),
  cable = new M(0x343331, 0.28);
const poles = [
  [312.35, 226.8],
  [312.41, 253.03],
  [312.14, 285.4],
  [312.26, 310.79],
  [312.02, 345.51],
  [312.15, 377.2],
  [312.19, 403.68],
  [312.14, 432.79],
  [312.22, 459.74],
];

function timberPole([x, y], i) {
  rod(v(x, y, 0.12), v(x, y, 10.28), 0.147, post, 10, 0.093);
  for (const z of [0.34, 1.43, 5.77, 6.91, 9.68]) rod(v(x, y, z), v(x, y, z + 0.056), 0.157, zinc, 10);
  B(x - 1.009, y - 0.062, 9.61, x + 1.01, y + 0.063, 9.76, post);
  for (const s of [-1, 1]) {
    rod(v(x, y, 8.93), v(x + s * 0.71, y, 9.657), 0.028, zinc, 5);
    rod(v(x + s * 0.901, y, 9.75), v(x + s * 0.901, y, 10.031), 0.066, bronze, 7);
  }
  if (i % 2 === 0) {
    rod(v(x, y, 6.91), v(x + 2.36, y, 7.68), 0.059, zinc, 8);
    rod(v(x, y, 7.681), v(x + 2.87, y, 7.68), 0.054, zinc, 8);
    B(x + 2.62, y - 0.159, 7.508, x + 3.226, y + 0.159, 7.736, zinc);
    B(x + 2.7, y - 0.122, 7.467, x + 3.18, y + 0.122, 7.51, lamp);
    emitter(v(x + 2.99, y, 7.39), 12.6, 319, 0xffe7c8);
  }
  if (!i) return;
  const [X, Y] = poles[i - 1];
  for (const [d, h, sag, r] of [
    [0.901, 10.021, 0.517, 0.014],
    [-0.901, 10.021, 0.517, 0.014],
    [0, 5.811, 0.327, 0.028],
  ]) {
    const pt = (t) => v(X + d + (x - X) * t, Y + (y - Y) * t, h - 4 * sag * t * (1 - t));
    for (let k = 0; k < 10; k++) rod(pt(k / 10), pt((k + 1) / 10), r, cable, 4);
  }
}

export function huronVerge() {
  group('Huron Street / grass verges, service lines and timber poles');
  for (const [x, X, patches] of [
    [
      310.99,
      313.33,
      [
        [219.1, 230.67],
        [234.39, 245.81],
        [249.92, 264.78],
        [268.72, 283.13],
        [285.14, 290.19],
        [313.88, 326.95],
        [329.66, 357.96],
        [362.68, 379.53],
        [403.1, 424.81],
        [427.31, 447.12],
        [450.23, 461.34],
      ],
    ],
    [
      322.98,
      325.72,
      [
        [329.65, 349.78],
        [352.12, 376.42],
        [396.38, 414.18],
        [417.17, 437.72],
        [441.17, 461.65],
      ],
    ],
  ])
    for (const [y, Y] of patches) {
      const datum = axis((x + X) / 2);
      campusLawn(x, X, y - datum, Y - datum, 0.182);
      B(x - 0.033, y, 0.054, x + 0.043, Y, 0.186, pebbles);
      B(X - 0.029, y, 0.057, X + 0.038, Y, 0.182, pebbles);
    }
  poles.forEach(timberPole);
  for (const y of [273.26, 274.18, 275.12, 276.03, 301.11, 321.79]) {
    B(310.69, y - 0.342, 0.099, 311.139, y + 0.342, 1.017, new M(y < 274.6 ? 0x42533f : 0x41403a, 0.136));
    B(310.67, y - 0.373, 0.993, 311.17, y + 0.37, 1.086, black);
    B(310.76, y - 0.172, 1.083, 310.85, y + 0.173, 1.126, zinc);
    for (const d of [-0.27, 0.27])
      rod(v(311.055, y + d - 0.04, 0.203), v(311.055, y + d + 0.04, 0.203), 0.105, black, 7);
  }
}
