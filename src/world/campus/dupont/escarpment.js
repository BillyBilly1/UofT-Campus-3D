import { bluff as profile, shift } from '../../../simulation/campus/walmer-profile.js';
// The vista north from Castle Hill ends at the former lakeshore.
// Baldwin Steps, OSM way 22484699. Heights and planting are inferred.
// No walkable extension onto the escarpment. See docs/spadina-dupont.md.
import { B, M, v, quad, span, rod, group, concrete, lead, stone, iron } from '../buildings/axis-north/fabric.js';
import { turf, limestone } from './details.js';
import { Tree } from '../landscape/grove.js';
import { Norway, Sugar, Linden, Elm, Oak, Birch } from '../landscape/tree-sites.js';

const brush = new M(0x555f38, 0.0217);
const bank = new M(0x647445, 0.0217);
const stairs = [
  [120.65, 1887.63],
  [129.27, 1902.06], [116.76, 1909.16], [123.91, 1920.9], [123.8, 1926.28],
];
function height(y) {
  const i = profile.findIndex(([t]) => t >= y);
  if (i <= 0) return profile[0][1];
  const [a, z] = profile[i - 1], [b, h] = profile[i];
  return z + ((h - z) * (y - a)) / (b - a);
}
function slope() {
  group('达文波特古湖岸 · Davenport escarpment');
  const xs = [-12, 8, 28, 48, 68, 88, 108, 114, 120, 132, 138, 154, 174, 194, 214, 234, 254, 274];
  for (let k = 1; k < xs.length; k++) {
    const l = xs[k - 1], r = xs[k];
    for (let i = 1; i < profile.length; i++) {
      const [a, z] = profile[i - 1], [b, h] = profile[i];
      const m = i < 3 || i >= 9 ? turf : r <= 108 || l >= 138 ? brush : bank;
      quad(v(l, a + shift(l), z), v(r, a + shift(r), z), v(r, b + shift(r), h), v(l, b + shift(l), h), m);
    }
  }
  const west = [ [50.45, 1880.39], [66, 1881.6], [82, 1882.85],
    [98, 1884.13], [102.71, 1885.14], [106.57, 1888.12], [109.46, 1891.62],
    [110.74, 1895.59], [110.99, 1899.7], [110.81, 1907.09], [110.78, 1925.28], ];
  for (let j = 1; j < west.length; j++) {
    const p = west[j - 1], q = west[j], lo = height(p[1]), hi = height(q[1]);
    span(p, q, (w) => {
      const n = Math.ceil(w / 2.5);
      for (let i = 0; i < n; i++) {
        const a = (i * w) / n, b = ((i + 1) * w) / n, z = lo + ((hi - lo) * i) / n, h = lo + ((hi - lo) * (i + 1)) / n + 1.8;
        B(a, -0.17, z - 0.26, b, 0.17, h, stone);
        B(a, -0.23, h, b, 0.23, h + 0.14, limestone);
      }
    });
  }
}
export function escarpment() { slope();
  group('鲍德温阶梯 · Baldwin Steps');
  span([119.54, 1883.91], stairs[0], (w) => B(-0.5, -1.64, 0.02, w, 1.64, 0.16, concrete));
  let z = 0.16;
  for (let j = 0; j < 4; j++) {
    const p = stairs[j],
      q = stairs[j + 1],
      n = [38, 32, 30, 10][j];
    span(p, q, (w) => {
      const run = (w - 2.54) / n;
      B(-1.27, -1.68, z - 1.65, 1.27, 1.68, z, stone);
      for (let i = 0; i < n; i++) {
        const a = 1.27 + i * run,
          h = z + (i + 1) * 0.17;
        B(a, -1.52, h - 1.64, a + run, 1.52, h - 0.046, concrete);
        B(a - 0.02, -1.52, h - 0.046, a + run, 1.52, h, limestone);
      }
      for (const s of [-1, 1]) {
        const y = 1.44 * s;
        const count = Math.ceil(n / 6);
        for (let k = 0; k <= count; k++) {
          const i = Math.round((k * n) / count),
            a = 1.27 + i * run,
            h = z + i * 0.17;
          B(a - 0.041, y - 0.041, h - 0.03, a + 0.041, y + 0.041, h + 1, iron);
        }
        for (const dz of [0.35, 1]) rod(v(1.27, y, z + dz), v(w - 1.27, y, z + n * 0.17 + dz), 0.044, lead, 6);
        B(-0.21, y - 0.22, z - 1.38, 0.21, y + 0.22, z + 1.06, stone);
        B(-0.27, y - 0.27, z + 1.06, 0.27, y + 0.27, z + 1.17, limestone);
      }
      z += n * 0.17;
      B(w - 1.27, -1.68, z - 1.48, w + 1.27, 1.68, z - 0.01, concrete);
    });
  }
  const path = [
    [123.8, 1926.28, z],
    [123.73, 1940, 19.93],
    [123.46, 1958, 21.69],
    [123.2, 1976, 23.06],
  ];
  for (let i = 1; i < path.length; i++) {
    const [x, a, h] = path[i - 1],
      [u, b, t] = path[i];
    quad(v(x - 1.35, a, h), v(x + 1.35, a, h), v(u + 1.35, b, t), v(u - 1.35, b, t), stone);
  }
}
export function ridgeTrees(grove) {
  // Canopy openings at the stair bends, beside the walled gardens and on
  // both sides of the long lawn. The height here is relative to Davenport.
  const stands = [
    [1891, Oak, 1.15, [16, 42, 63, 81, 98, 112, 135, 146, 166, 177, 215, 232, 259]],
    [1897, Birch, 0.95, [52, 72, 92, 103, 117, 141, 156, 181, 207, 227]],
    [1904, Linden, 1.17, [2, 26, 58, 85, 106, 114, 137, 149, 179, 194, 219, 244]],
    [1910, Sugar, 1.05, [18, 42, 71, 98, 108, 131, 143, 161, 204, 235, 261]],
    [1919, Elm, 1.14, [15, 52, 65, 84, 107, 114, 133, 151, 172, 190, 217, 258]],
    [1927, Norway, 1.23, [36, 59, 95, 109, 139, 164, 184, 206, 238]],
    [1936, Oak, 1.09, [50, 79, 105, 116, 131, 152, 172, 199, 223]],
    [1948, Sugar, 1.15, [60, 90, 117, 130, 142, 181, 198]],
  ];
  for (const [row, id, scale, xs] of stands)
    for (const x of xs) {
      const y = row + 1.9 * Math.sin(x * 0.52);
      grove.placements.push(new Tree(id, v(x, y + shift(x), height(y) - 0.09), x * 0.117, scale, scale, 30));
    }
}
