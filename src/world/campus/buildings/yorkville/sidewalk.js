import {
  B,
  X,
  M,
  v,
  quad,
  place,
  rod,
  group,
  zinc,
  oak,
  ash,
  lead,
  charcoal,
  emitter,
  lamp,
} from '../bloor/detail.js';
import { Tree } from '../../landscape/grove.js';
import { Plane, Linden, Sugar, Elm } from '../../landscape/tree-sites.js';
import { siteAxis } from '../../../../simulation/campus/site-levels.js';
import { paving } from './avenue.js';

const foliage = [0x718443, 0x41562e, 0x566e39, 0x839356].map((c) => new M(c, 0.0217));
const blooms = [new M(0xe99b46, 0.0217), new M(0xe8c6bb, 0.0217)];
const north = [826, 855, 861, 886, 899, 918, 952.7, 977, 983, 1019, 1037, 1056, 1076, 1096, 1120, 1138, 1159];
const south = [1001, 1019, 1032, 1053, 1073, 1093, 1114, 1135];
const beds = [...north.map((x) => [x, siteAxis(x) + 8.66]), ...south.map((x) => [x, siteAxis(x) - 8.56])];
export function yorkTrees(g) {
  const extra = [
    [920.93, 476],
    [920.86, 491],
    [919.86, 565],
    [920.54, 581],
    [920.27, 596],
    [920.91, 609],
  ];
  for (const [i, [x, y]] of [...beds, ...extra].entries()) {
    const type = [Linden, Plane, Sugar, Elm][i % 4],
      curb = i < beds.length;
    g.placements.push(
      new Tree(
        type,
        v(x, y, curb ? 0.197 : 0.149),
        i * 2.4,
        curb ? 0.37 + 0.023 * (i % 4) : 0.77,
        curb ? 0.58 + 0.016 * (i % 5) : 0.97,
        46,
      ),
    );
  }
}
export function yorkPaving() {
  group('布洛尔街花岗岩步道与树池 · Bloor granite sidewalks and planted islands');
  const slab = [0x8d8986, 0x868381, 0x928b84, 0x928e8a].map((c) => new M(c, 0.0214));
  for (const [x, u, y, w] of [
    [781, 928.92, 639.79, 641.2],
    [946.3, 1162, 639, 648.15],
    [976, 990.18, 648.15, 677.5],
    [1018.02, 1022.36, 648.15, 696.4],
    [856.31, 865.01, 640.94, 697.5],
    [1160, 1212, 640.6, 648.1],
  ]) {
    paving(x, y, u, w, 0.191, lead);
    for (let a = x, j = 0; a < u; a += 1.93, j++)
      for (let b = y, k = 0; b < w; b += 1.14, k++)
        paving(
          a + 0.006,
          b + 0.006,
          Math.min(a + 1.921, u),
          Math.min(b + 1.129, w),
          0.197,
          slab[(13 * j + 3 * k + 2 * j * k) % 4],
        );
  }
  for (const [x, y] of beds) {
    const s = y > 630 ? 1 : -1;
    place(v(x, y), X.scale(s), () => {
      B(-2.51, -0.62, 0.176, 2.51, 0.62, 0.433, ash);
      B(-2.57, -0.67, 0.427, 2.57, 0.67, 0.485, lead);
      B(-2.42, -0.536, 0.485, 2.42, 0.536, 0.503, new M(0x4f3b2c, 0.0217));
      for (const side of [-1, 1])
        for (let i = 0; i < 16; i++) {
          const x = side * (0.31 + i * 0.13),
            y = Math.sin(i * 5.1) * 0.245;
          const leaf = v(x, y, 0.509),
            tip = 0.63 + 0.052 * Math.cos(i * 2.35);
          for (let j = 0; j < 9; j++) {
            const a = 2.4 * j + i * 0.33,
              dx = Math.cos(a),
              dy = Math.sin(a);
            const end = v(x + 0.19 * dx, y + 0.19 * dy, tip + 0.044 * (j % 3));
            const mid = leaf
              .add(end)
              .scale(0.5)
              .add(v(0, 0, 0.049));
            const spread = v(0.058 * dy, -0.058 * dx, 0);
            quad(leaf, mid.add(spread), end, mid.sub(spread), foliage[(i + j) % 4]);
          }
          if (i % 3 === 0)
            for (let j = 0; j < 3; j++) {
              const p = v(x + j * 0.036, y + 0.084 * Math.cos(j * 2.5), tip + 0.118 - 0.014 * j);
              rod(leaf, p, 0.008, foliage[1], 4);
              rod(p, p.add(v(0, 0, 0.054)), 0.026, blooms[i % 2], 6, 0.051);
            }
        }
      for (const t of [-1.4, 1.4]) B(t - 0.62, -0.686, 0.485, t + 0.62, -0.49, 0.528, oak);
    });
  }
  for (const x of [985, 1011, 1038, 1066.5, 1089, 1115, 1142, 1167]) {
    const y = siteAxis(x) + 8.11;
    rod(v(x, y, 0.18), v(x, y, 6.1), 0.094, charcoal, 9, 0.061);
    rod(v(x, y, 5.74), v(x, y - 1.74, 6.02), 0.039, zinc, 7);
    B(x - 0.18, y - 2.12, 5.98, x + 0.18, y - 1.22, 6.14, lead);
    B(x - 0.143, y - 2, 5.941, x + 0.143, y - 1.28, 5.98, lamp);
    emitter(v(x, y - 1.65, 5.87), 13, 72, 0xffdfbb);
  }
  for (const x of [819, 868, 882, 989, 1014, 1068, 1090, 1131]) {
    const y = siteAxis(x) + 8.89;
    for (const j of [0, 1, 2]) {
      const a = x + j * 1.43;
      rod(v(a, y, 0.18), v(a, y, 1.29), 0.045, zinc, 8);
      const p = (t) => v(a + 0.325 * Math.cos((t * Math.PI) / 9), y, 0.868 + 0.325 * Math.sin((t * Math.PI) / 9));
      for (let k = 0; k < 18; k++) rod(p(k), p(k + 1), 0.027, charcoal, 5);
    }
  }
}
