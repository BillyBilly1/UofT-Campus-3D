// Confirmed by the tenants' location listings. Working drawings of the
// narrow entrances from exterior photos, with fitted interiors inferred.
import {
  B,
  v,
  rod,
  zinc,
  ivory,
  glowing,
  black,
  enamel,
  cooler,
  label,
  quad,
  oak,
  ruby,
  panel,
  emitter,
  snow,
  brass,
  stone,
  lead,
  saffron,
  table,
  door,
  glazing,
} from './finishes.js';
function onion(w, h) {
  const m = enamel.wine,
    x = w * 0.651;
  // The dark neighbouring lift entrance occupies the left part of the bay.
  B(0, 4.57, 0.091, w, 4.86, h, stone);
  B(0, 0.12, 2.512, w, 4.86, h, black);
  B(0, 0.12, 0.103, w, 4.86, 0.192, oak);
  for (const p of [1.238, w - 0.048]) B(p - 0.042, 0.032, 0.186, p + 0.043, 4.69, h, stone);
  B(1.36, 2.697, 0.19, w - 0.082, 3.447, 1.109, oak);
  B(1.311, 2.652, 1.09, w - 0.077, 3.469, 1.192, snow);
  B(2.193, 2.741, 1.187, 2.73, 2.807, 1.508, black);
  for (let j = 0; j < 4; j++) B(1.479, 2.684, 0.428 + 0.144 * j, w - 0.137, 2.717, 0.463 + 0.144 * j, brass);
  B(1.312, 0.104, 2.437, w - 0.069, 3.83, 2.472, ivory);
  B(0.064, 0.003, 0.19, 1.221, 0.19, h, black);
  door(0.662, -0.076, 0.19, 1.046, 2.303, black);
  B(1.23, -0.22, 2.539, w, 0.29, h, ivory);
  const u = v(1.361, -0.246, h - 0.062),
    t = v(w - 0.107, -0.246, h - 0.062);
  quad(v(1.622, -0.246, 2.804), v(w - 0.337, -0.246, 2.804), t, u, m);
  for (let j = 0; j < 4; j++) B(1.689, -0.255, 2.86 + j * 0.031, 2.16, -0.248, 2.874 + j * 0.031, snow);
  label('Oklahoma', x, -0.271, 3.057, 2.074, 0.265, snow, 0.243);
  label('Burgers', x + 0.342, -0.274, 2.851, 1.138, 0.147, snow);
  label('FRIED ONION BURGERS', x, -0.237, 2.606, 2.352, 0.113, m);
  const a = 1.314,
    b = 2.619;
  for (const q of [a, b, w - 0.067]) B(q - 0.052, -0.214, 0.185, q + 0.052, 0.184, 2.53, m);
  door((a + b) / 2, -0.146, 0.193, b - a - 0.054, 2.263, m);
  panel(b, w - 0.088, -0.09, 0.222, 2.53, glazing());
  for (let j = 0; j < 22; j++)
    B(b + 0.046, 0.093, 0.23 + j * 0.099, w - 0.114, 0.125, 0.307 + j * 0.099, j % 2 ? oak : stone);
  B(2.875, -0.052, 0.408, 3.676, 0.072, 1.01, m);
  label('CANADIAN', 3.274, -0.069, 0.614, 0.704, 0.088, snow, 0.08);
  for (let z of [2.228, 2.362]) rod(v(a, -0.146, z), v(a, -0.657, z), 0.038, zinc, 6);
  rod(v(a - 0.139, -0.643, 2.321), v(a + 0.139, -0.643, 2.321), 0.348, glowing, 24);
  for (const d of [-1, 1]) rod(v(a + 0.126 * d, -0.643, 2.321), v(a + 0.162 * d, -0.643, 2.321), 0.322, m, 24);
  emitter(v(x, -0.59, 2.56), 5.16, 29, 0xffebd8);
}
function hotpot(w, h) {
  B(0, 0, 0.062, w, 5.5, 0.194, lead);
  B(0, 5.4, 0.181, w, 5.51, h, oak);
  B(0, 0, h - 0.14, w, 5.44, h, black);
  for (let x of [0.123, 1.682, w - 0.12]) B(x - 0.097, -0.02, 0.19, x + 0.097, 1.161, h, black);
  door(0.893, 0.681, 0.19, 1.338, 2.387, black);
  panel(1.723, w - 0.118, 0.061, 0.297, 2.6, glazing());
  B(1.77, 0.03, 0.16, w, 0.23, 0.323, black);
  B(0.086, -0.204, 2.577, w - 0.057, 0.269, h, black);
  const x = w * 0.52;
  label('SOUPER', x, -0.264, 3.536, 3.286, 0.52, saffron);
  label('HOT POT & TEA', x, -0.272, 2.943, 2.167, 0.198, saffron);
  label('HAVE A SOUPER DAY', x, -0.269, 2.713, 1.61, 0.096, glowing);
  for (const dir of [-1, 1]) {
    const p = (i) => v(x + dir * (0.87 + 0.886 * Math.sin(i * 0.161)), -0.264, 3.414 - 0.624 * Math.cos(i * 0.161));
    for (let k = 0; k < 10; k++) rod(p(k), p(k + 1), 0.025, saffron, 5);
    rod(p(10), v(x + dir * 2.206, -0.264, 3.433), 0.026, saffron, 5);
  }
  // Three separate raised Chinese characters on the black fascia.
  const strokes = [
    [
      [0, 5, 10, 5],
      [5, 9, 5, 5, 4, 3, 2, 1, 0, 0],
      [5, 5, 7, 2, 10, 0],
    ],
    [
      [2, 10, 0, 7],
      [1, 8, 4, 8],
      [1, 6, 4, 6],
      [0, 4, 4, 4],
      [2, 6, 2, 0, 4, 2],
      [5, 0, 5, 9, 10, 9, 10, 0, 9, 0],
      [6, 7, 9, 7],
      [6, 2, 6, 5, 9, 5, 9, 2, 6, 2],
    ],
    [
      [2, 10, 0, 7],
      [1, 8, 4, 8],
      [1, 6, 4, 6],
      [0, 4, 4, 4],
      [2, 6, 2, 0, 4, 2],
      [5, 7, 5, 9, 9, 9, 9, 7, 5, 7],
      [5, 0, 5, 5, 10, 5, 10, 0, 9, 0],
      [7, 7, 7, 4, 6, 2],
      [7, 4, 9, 2],
    ],
  ];
  for (const [i, set] of strokes.entries())
    for (const path of set) {
      const pt = (k) => v(x + (i - 1) * 0.626 + (path[k] - 5) * 0.0331, -0.258, 3.187 + 0.0311 * path[k + 1]);
      for (let j = 0; j + 3 < path.length; j += 2) rod(pt(j), pt(j + 2), 0.029, saffron, 5);
    }
  // Display the refrigerated trays visible in the storefront glass.
  for (let j = 0; j < 2; j++) {
    const a = 1.957 + j * 2.004;
    B(a, 1.15, 0.211, a + 1.922, 2.306, 2.341, black);
    B(a, 0.998, 2.042, a + 1.92, 1.223, 2.309, enamel.pine);
    label('SOUPER', a + 0.956, 0.977, 2.136, 0.822, 0.109, saffron);
    for (let k = 0; k < 4; k++) {
      const z = 0.528 + k * 0.369;
      B(a, 0.723, z, a + 1.903, 1.31, z + 0.056, zinc);
      B(a, 0.766, z + 0.327, a + 1.891, 1.136, z + 0.345, cooler);
      for (let q = 0; q < 5; q++) {
        const l = a + 0.074 + q * 0.351;
        B(l, 0.761, z + 0.059, l + 0.32, 1.18, z + 0.131, stone);
        B(
          l + 0.024,
          0.789,
          z + 0.126,
          l + 0.285,
          1.132,
          z + 0.206,
          [ivory, oak, ruby, enamel.green, enamel.amber][(j + k + q) % 5],
        );
      }
    }
  }
  emitter(v(x, 0.31, 2.788), 7.4, 38, 0xffe49c);
}
export function kitchen(f, w, h) {
  if (f.id === 762) {
    onion(w, h);
    return true;
  }
  if (f.id === 476) {
    hotpot(w, h);
    return true;
  }
  return false;
}
