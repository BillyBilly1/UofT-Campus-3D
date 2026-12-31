import { speciality } from './exchange.js';
import { fittings } from './fittings.js';
// Fixtures are true solids in the room behind each inner and outer pane.
import { M, v, B, panel, pole, rod, roundel, iron, zinc, oak, daylight, red, glass, bronze, slate } from './kit.js';
const milk = new M(0xded7c9),
  green = new M(0x537c37),
  gold = new M(0xeab446),
  blue = new M(0x3a6477),
  orange = new M(0xec8a2b);
const food = [green, red, gold, orange, new M(0xcbdf85)],
  wrappers = [milk, red, gold, blue, green, oak];
const low = (a, b, u, z, d, h, m) => B(a, u, z, b, u + d, z + h, m);

function cafe(l, r, kind) {
  const w = r - l;
  // Wall banquette and light-wood tabletops set behind the transom.
  low(l + 0.11, r - 0.11, 2.71, 0.16, 0.49, 0.43, kind === 'eat' ? red : oak);
  low(l + 0.11, r - 0.11, 3.05, 0.55, 0.12, 0.66, kind === 'tea' ? green : bronze);
  const n = Math.max(1, Math.floor((w - 0.5) / 1.7));
  for (let i = 0; i < n; i++) {
    const x = l + ((i + 0.5) * w) / n;
    pole(x, 2.25, 0.19, 0.87, 0.059, zinc, 5);
    low(x - 0.39, x + 0.39, 1.84, 0.84, 0.74, 0.075, kind === 'pub' ? bronze : oak);
    low(x - 0.21, x + 0.21, 1.26, 0.18, 0.38, 0.42, kind === 'coffee' ? slate : red);
    low(x - 0.18, x + 0.18, 1.23, 0.55, 0.054, 0.51, oak);
    pole(x + 0.17, 2.1, 0.914, 1.046, 0.055, milk, 6);
    pole(x, 2.25, 2.65, 3.29, 0.012, iron, 4);
    rod(v(x, 2.25, 2.41), v(x, 2.25, 2.66), 0.21, kind === 'noodles' ? red : bronze, 8, 0.076);
    pole(x, 2.25, 2.39, 2.416, 0.167, daylight, 8);
    if (kind === 'noodles')
      for (const dz of [0.04, 0.12]) pole(x, 2.25, 2.41 + dz, 2.43 + dz, 0.214 - dz * 0.51, gold, 8);
  }
}
function textiles(l, r, kind) {
  const n = Math.max(2, Math.floor((r - l) / 0.51));
  rod(v(l + 0.06, 1.15, 2.06), v(r - 0.06, 1.15, 2.06), 0.032, zinc, 5);
  for (let i = 0; i < n; i++) {
    const x = l + ((i + 0.5) * (r - l)) / n,
      t = kind === 'shirts' ? wrappers[i % 6] : [milk, oak, blue, red, iron][i % 5];
    low(x - 0.12, x + 0.12, 1.12, 0.78 + (i % 3) * 0.07, 0.27, 1.2 - (i % 3) * 0.07, t);
    panel(x - 0.073, x + 0.073, 1.11, 1.45, 1.59, milk);
    rod(v(x - 0.1, 1.16, 1.98), v(x, 1.16, 2.076), 0.018, iron, 4);
  }
}
function display(l, r, kind) {
  const n = Math.max(1, Math.floor((r - l) / 0.92));
  if (kind === 'record') {
    const p = [blue, red, oak, green, gold, slate];
    for (let i = 0; i < n; i++)
      for (const z of [1.17, 1.96]) {
        const x = l + ((i + 0.5) * (r - l)) / n;
        panel(x - 0.328, x + 0.328, 0.77, z - 0.34, z + 0.34, p[(i + (z > 1.5 ? 2 : 0)) % 6]);
        roundel(x, 0.764, z, 0.257, iron, 12);
        roundel(x, 0.76, z, 0.078, gold, 7);
      }
    low(l + 0.08, r - 0.08, 0.69, 0.2, 0.41, 0.58, oak);
    return;
  }
  const short = ['gold', 'bakery', 'counter', 'beauty'].includes(kind);
  const back = short ? 0.67 : 1.03;
  low(l + 0.09, r - 0.09, back, 0.15, 0.48, 0.42, short ? oak : zinc);
  if (short) {
    panel(l + 0.11, r - 0.11, back - 0.014, 0.572, 1.215, glass);
    low(l + 0.09, r - 0.09, back - 0.044, 1.206, 0.58, 0.045, bronze);
    low(l + 0.13, r - 0.14, back + 0.22, 1.25, 0.084, 0.19, slate);
  }
  for (let j = 0; j < (short ? 2 : 4); j++) {
    const z = 0.58 + j * (short ? 0.294 : 0.426);
    low(l + 0.09, r - 0.09, back, z, 0.47, 0.047, kind === 'herbs' ? bronze : milk);
    for (let i = 0; i < 2 * n; i++) {
      const x = l + 0.15 + ((i + 0.5) * (r - l - 0.3)) / (2 * n);
      const p = wrappers[(i + 2 * j) % 6];
      if (kind === 'gold') {
        low(x - 0.14, x + 0.14, back + 0.11, z + 0.05, 0.21, 0.088, iron);
        roundel(x, back + 0.1, z + 0.097, 0.032, gold, 7);
      } else if (kind === 'shoes') {
        low(x - 0.146, x + 0.146, back + 0.075, z + 0.05, 0.16, 0.093, p);
        low(x - 0.126, x - 0.015, back + 0.08, z + 0.14, 0.13, 0.074, p);
      } else if (kind === 'bakery') pole(x, back + 0.15, z + 0.045, z + 0.146, 0.114, j ? oak : gold, 6);
      else if (kind === 'herbs' || kind === 'chemist') {
        pole(x, back + 0.19, z + 0.05, z + 0.317, 0.105, kind === 'herbs' ? bronze : milk, 6);
        pole(x, back + 0.19, z + 0.316, z + 0.343, 0.108, kind === 'herbs' ? red : blue, 6);
        panel(x - 0.068, x + 0.068, back + 0.079, z + 0.126, z + 0.237, kind === 'herbs' ? milk : p);
      } else {
        const t = z + 0.25 + ((i + j) % 4) * 0.034;
        low(x - 0.148, x + 0.148, back + 0.07, z + 0.05, 0.25, t - z - 0.05, p);
        panel(x - 0.128, x + 0.128, back + 0.06, z + 0.15, z + 0.195, j % 2 ? slate : milk);
      }
    }
  }
}
export function marketStand(l, r, kind) {
  if (r - l < 1.1) return;
  const count = Math.max(1, Math.floor((r - l) / 0.94)),
    step = (r - l) / count;
  for (let i = 0; i < count; i++) {
    const x = l + step * (i + 0.5),
      a = x - step * 0.473,
      b = x + step * 0.473;
    B(a, -0.904, 0.152, b, -0.18, 0.813, kind === 'produce' ? oak : slate);
    for (const z of [0.22, 0.49, 0.79]) panel(a, b, -0.913, z, z + 0.051, bronze);
    if (kind === 'produce' || kind === 'flower') {
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 2; k++) {
          const xx = a + ((b - a) * (j + 0.5)) / 3,
            y = -0.69 + k * 0.316;
          pole(xx, y, 0.813, 0.921 + 0.052 * k, 0.115, food[(i + 2 * k) % 5], 6);
          if (kind === 'flower') {
            pole(xx, y, 0.9, 1.34 + 0.093 * j, 0.019, green, 4);
            pole(xx, y, 1.33 + 0.093 * j, 1.451 + 0.093 * j, 0.092, food[(i + j + k + 1) % 5], 5);
          }
        }
    } else {
      B(a + 0.07, -0.81, 0.81, b - 0.06, -0.26, 1.06, wrappers[(i + 1) % 6]);
      panel(a + 0.144, b - 0.14, -0.817, 0.871, 1.0, milk);
    }
    panel(x - 0.102, x + 0.102, -0.918, 0.69, 0.815, gold);
  }
}
export function furnish(l, r, bay) {
  const [, num, name, sub, bg, fg, kind, door] = bay;
  if (speciality(l, r, bay)) return;
  if (fittings(l, r, name, kind)) return;
  if (r - l < 1.1) return;
  if (['noodles', 'coffee', 'eat', 'burger', 'pub', 'tea'].includes(kind)) return cafe(l, r, kind);
  if (['shirts', 'gifts'].includes(kind)) return textiles(l, r, kind);
  if (['lobby', 'office', 'mall', 'bank', 'gym'].includes(kind)) {
    low(l + 0.14, r - 0.19, 2.01, 0.16, 0.55, 0.93, kind === 'bank' ? green : oak);
    low(l + 0.12, r - 0.16, 1.94, 1.08, 0.74, 0.064, milk);
    const x = (l + r) * 0.5;
    low(x - 0.31, x + 0.31, 2.2, 1.14, 0.085, 0.428, iron);
    if (kind === 'gym') {
      for (let c = l + 0.51; c < r - 0.41; c += 1.53) {
        B(c - 0.37, 0.73, 0.23, c + 0.37, 1.86, 0.38, slate);
        for (let d of [-0.28, 0.28]) rod(v(c + d, 1.77, 0.37), v(c + d, 1.61, 1.36), 0.029, zinc, 4);
        B(c - 0.36, 1.48, 1.33, c + 0.36, 1.71, 1.58, iron);
      }
    }
    return;
  }
  display(l, r, kind);
}
