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
  label,
  quad,
  oak,
  panel,
  emitter,
  snow,
  brass,
  stone,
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
// 476 Yonge now occupies its surveyed storefront in quad/east/grenville-souper.js.
export function kitchen(f, w, h) {
  if (f.id === 762) {
    onion(w, h);
    return true;
  }
  return false;
}
