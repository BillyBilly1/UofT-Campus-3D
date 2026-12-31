// 459 Queen W. Stainless hot line, folded kraft take-out cartons,
// till, chilled mango lassi and the two tall dark-framed coolers are
// based on the dining-room photo. Depth viewed from the street is inferred.
import { B, v, panel, quad, pole, rod, letters, glass, cream, tin, zinc, iron, oak, daylight, roundel } from './kit.js';
import { paint, black, chalk, mould, surround } from './joinery.js';
import { lemon, ruby, orange, deep, prussian, sea } from './display.js';
const kraft = paint(0xc28d63, 0.0218),
  cedar = paint(0xb0977d, 0.0218),
  steel = paint(0x393b3d, 0.358),
  bright = paint(0xc8dded, 1.113),
  amber = paint(0xdfaa44),
  curry = paint(0xac5721),
  wine = paint(0xa32c3d);
function carton(x, z, h, w) {
  const a = w * 0.431,
    d = w * 0.492,
    c = z + h - 0.127;
  const p = v(x - a, 1.15, z),
    q = v(x + a, 1.15, z),
    r = v(x + d, 1.083, c),
    s = v(x - d, 1.083, c);
  quad(p, q, r, s, kraft);
  quad(q, v(x + a, 1.414, z), v(x + d, 1.437, c), r, kraft);
  quad(p, s, v(x - d, 1.437, c), v(x - a, 1.414, z), kraft);
  const top = v(x, 1.208, c + 0.105);
  quad(s, r, top, top, kraft);
  quad(s, top, v(x, 1.322, c + 0.105), v(x - d, 1.437, c), cedar);
  quad(r, v(x + d, 1.437, c), v(x, 1.322, c + 0.105), top, cedar);
  pole(x, 1.266, c + 0.061, c + 0.109, 0.009, oak, 4);
}
function menu(x, y, z, w, h) {
  B(x, y, z, x + w, y + 0.087, z + h, black);
  panel(x + 0.034, x + w - 0.038, y - 0.011, z + 0.028, z + h - 0.033, bright);
  for (let i = 0; i < 5; i++) {
    const s = z + 0.091 + i * 0.072;
    panel(x + w * 0.3, x + w * 0.68, y - 0.021, s, s + 0.014, iron);
    panel(x + w * 0.77, x + w * 0.91, y - 0.021, s, s + 0.014, wine);
  }
  roundel(x + w * 0.163, y - 0.019, z + h * 0.407, w * 0.114, orange, 8);
  letters('SAFFRON', x + w * 0.493, y - 0.029, z + h * 0.801, w * 0.672, h * 0.142, wine, 0);
}
function cooler(a, b, z, n, colour) {
  B(a, 1.416, 0.174, b, 2.022, z, steel);
  const w = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const p = a + w * i,
      q = p + w;
    B(p + 0.018, 0.821, 0.186, q - 0.017, 1.513, 0.317, iron);
    B(p + 0.018, 0.818, z - 0.207, q - 0.017, 1.481, z, iron);
    for (const u of [p + 0.018, q - 0.065]) B(u, 0.839, 0.287, u + 0.047, 1.479, z - 0.113, steel);
    panel(p + 0.043, q - 0.043, 0.853, 0.312, z - 0.077, glass);
    surround(p + 0.034, q - 0.039, 0.296, z - 0.064, 0.783, 0.874, black, 0.032);
    panel(p + 0.07, q - 0.07, 0.807, z - 0.207, z - 0.093, colour);
    B(p + 0.05, 1.119, z - 0.269, q - 0.054, 1.398, z - 0.234, daylight);
    pole(q - 0.085, 0.756, 0.538, z - 0.342, 0.014, tin, 6);
    for (let j = 0; j < (n === 1 ? 2 : 4); j++) {
      const y = 0.342 + j * 0.291;
      B(p + 0.061, 0.898, y, q - 0.051, 1.472, y + 0.021, tin);
      for (let u = p + 0.131; u < q - 0.105; u += 0.131) {
        const m = [deep, sea, ruby, lemon][j];
        pole(u, 1.013, y + 0.021, y + 0.216, 0.056, m, 6);
        if (j === 3) pole(u, 1.013, y + 0.213, y + 0.234, 0.058, chalk, 6);
        else {
          pole(u, 1.013, y + 0.082, y + 0.14, 0.058, cream, 6);
          pole(u, 1.013, y + 0.208, y + 0.264, 0.031, m, 6);
        }
      }
    }
  }
}
export function saffronDisplay(l, r, t, left) {
  const w = r - l;
  if (left) {
    B(l + 0.022, 1.01, 0.143, r - 0.032, 1.948, 0.954, oak);
    for (let j = 0; j < 4; j++) {
      const s = 0.166 + 0.198 * j;
      mould(l + 0.028, r - 0.039, 1.002, 1.118, s, s + 0.192, j === 1 ? cream : cedar);
    }
    B(l + 0.014, 0.981, 0.934, r - 0.022, 2.017, 1.014, zinc);
    for (const x of [l + 0.055, r - 0.058]) pole(x, 1.07, 0.991, 1.557, 0.023, tin, 6);
    panel(l + 0.02, r - 0.017, 1.061, 0.986, 1.543, glass);
    B(l + 0.01, 1.04, 1.512, r - 0.026, 1.576, 1.563, tin);
    B(l + 0.068, 1.089, 1.476, r - 0.064, 1.142, 1.512, daylight);
    const n = (w - 0.216) / 6;
    for (let j = 0; j < 6; j++) {
      const a = l + 0.088 + n * j,
        b = a + n - 0.041;
      B(a, 1.214, 1.015, b, 1.695, 1.122, tin);
      B(a + 0.014, 1.231, 1.121, b - 0.011, 1.666, 1.132, [curry, amber, ruby, orange, amber, sea][j]);
      rod(v(a + 0.032, 1.254, 1.138), v(b - 0.089, 1.584, 1.352), 0.011, zinc, 5);
      if(j===1||j===4)carton((a+b)*.5,1.563,j===4?.427:.572,n*.893);
      else if(j===0)for(let i=0;i<4;i++)pole((a+b)/2,1.283,1.563+i*.052,1.615+i*.052,.153,cream,9);
      else if(j===5){
        B(a,1.093,1.563,b,1.402,1.664,steel);
        for(const u of [a+.103,b-.115]){
          pole(u,1.227,1.664,1.864,.053,u<b-.151?ruby:orange,8);
          pole(u,1.227,1.864,1.917,.026,cream,5);
        }
      }
    }
    B(l+.068,2.687,.173,r-.073,3.089,1.114,iron);
    B(l+.053,2.618,1.077,r-.068,3.198,1.16,zinc);
    for(const p of [l+.478,l+1.399,r-.713]){
      pole(p,2.842,1.16,1.523,.201,p<l+1?steel:tin,10);
      pole(p,2.842,1.523,1.553,.226,black,10);
      pole(p,2.842,1.553,1.608,.037,zinc,6);
      B(p-.142,2.623,1.251,p+.144,2.713,1.308,cream);
    }
    B(l+.039,2.493,2.051,r-.026,3.321,t,steel);
    B(l+.122,2.456,2.017,r-.116,2.539,2.088,daylight);
    menu(l + 0.083, 1.674, 2.092, w * 0.384, 0.593);
    menu(l + w * 0.419, 1.674, 2.092, w * 0.394, 0.593);
    mould(l + 0.091, l + 0.731, 0.916, 1.089, 0.213, 0.812, black);
    for (const [j, tag] of ['KOTTU', 'RICE', 'CURRY'].entries())
      letters(tag, l + 0.417, 0.901, 0.664 - 0.128 * j, 0.458, 0.076, chalk, 1);
  } else {
    const split = l + w * 0.303;
    cooler(l + 0.063, split, 0.982, 1, sea);
    cooler(split + 0.031, r - 0.049, 1.741, 2, prussian);
    B(l + 0.169, 1.077, 0.968, split - 0.118, 1.423, 1.081, steel);
    B(l + 0.222, 1.251, 1.063, split - 0.144, 1.321, 1.424, iron);
    panel(l + 0.248, split - 0.172, 1.22, 1.107, 1.396, bright);
    B(l + 0.149, 0.893, 1.018, l + 0.346, 1.233, 1.13, black);
    B(split, 2.027, 0.201, r - 0.011, 2.104, t - 0.012, cream);
    letters('SPICE UP YOUR LIFE', (split + r) * 0.5, 2.011, 2.036, (r - split) * 0.893, 0.166, wine, 0);
    menu(split + 0.049, 1.784, 2.273, (r - split) * 0.519, 0.479);
    for (let z = 1.747; z < 1.931; z += 0.054) pole(split + 0.252, 1.111, z, z + 0.047, 0.085, sea, 7);
  }
}
