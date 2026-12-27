// Northbound, March 2026, clip 53 at 36–43 and 56–61 seconds.
// Two cobalt supports carry a transverse directory; they are distinct
// from the shop fronts, whose blue sign channels are left unlettered.
import {
  B,
  M,
  Y,
  v,
  place,
  quad,
  rod,
  label,
  glazing,
  ash,
  stone,
  iron,
  ink,
  cream,
  lamp,
  bronze,
  pewter,
  zinc,
  clay,
} from '../axis-north/fabric.js';
import { black, snow, ruby, glowing } from '../bloor-mink/fittings.js';
const cobalt = new M(0x1760ae, 0.37),
  leaf = new M(0x7fba3f, 0.28),
  cyan = new M(0x3899c8, 0.31),
  teal = new M(0x1b8687, 0.29),
  oldBrick = new M(0xa76443, 0.0215),
  stucco = new M(0x28272b, 0.0213),
  paint = new M(0xd1cabc, 0.32);
const upright = (u, z, h, r, m, y = 0) => rod(v(u, y, z), v(u, y, h), r, m, 14);
function directory() {
  for (let x of [-4.48, -0.344]) {
    upright(x, -0.157, 5.33, 0.167, cobalt, 0.221);
    upright(x, 0.164, 0.276, 0.236, zinc, 0.221);
    for (let h of [3.13, 4.331, 5.217]) upright(x, h, h + 0.049, 0.188, bronze, 0.221);
  }
  B(-6.271, -0.109, 2.824, -0.416, 0.136, 5.319, black);
  B(-6.184, -0.126, 4.523, -0.581, -0.104, 5.219, snow);
  B(-6.184, -0.128, 2.917, -3.355, -0.092, 3.653, snow);
  B(-3.284, -0.128, 2.917, -0.581, -0.091, 3.653, cyan);
  B(-3.336, -0.149, 2.843, -3.271, -0.123, 5.279, ink);
  label('VARIETY', -1.933, -0.155, 4.728, 2.257, 0.313, ruby, 0.134);
  // Omit the portraits on the small central strip in this empty world.
  for (let j = 0; j < 4; j++) {
    const u = -6.179 + j * 1.421;
    B(u, -0.127, 3.692, u + 1.386, -0.101, 4.473, [cream, stone, paint, ash][j]);
    for (let i = 0; i < 5; i++) {
      const x = u + 0.046 + i * 0.265;
      B(
        x,
        -0.149,
        3.757,
        x + 0.202,
        -0.128,
        3.981 + 0.171 * Math.sin((i + j) * 1.722),
        [zinc, bronze, cream, oldBrick, ink][(j + i) % 5],
      );
      B(x, -0.168, 3.811, x + 0.158, -0.149, 3.846, lamp);
    }
  }
  label('DAVENHILL', -4.416, -0.155, 3.251, 1.908, 0.243, iron, 0.116);
  label('SENIOR LIVING', -4.421, -0.157, 3.059, 1.822, 0.096, ash);
  label('DAVENHILL', -1.977, -0.164, 3.264, 1.586, 0.141, glowing);
  for (let u of [-2.329, -1.713, -1.171]) B(u - 0.245, -0.164, 3.121, u + 0.25, -0.125, 3.149, cream);
  const o = v(-6.058, -0.173, 3.047);
  for (let i = 0; i < 3; i++) {
    const p = v(-5.993 + 0.117 * i, -0.174, 3.322 - 0.09 * i),
      q = v(-5.766 + 0.155 * i, -0.174, 3.507 - 0.162 * i);
    quad(o, p.add(v(0.106, 0, -0.089)), q, p, [cyan, teal, leaf][i]);
  }
  for (let i = 0; i < 6; i++) {
    const a = (i - 2) * Math.PI * 0.147;
    const p = (t) => v(-5.849 + 0.247 * Math.cos(t), -0.181, 3.282 + 0.216 * Math.sin(t));
    rod(p(a), p(a + 0.462), 0.039, cyan, 5);
  }
  B(-0.399, -0.121, 4.643, 0, 1.987, 4.839, iron);
}
function happy() {
  // Four horizontal-slatted white patio panels facing south.
  for (let i = 0; i < 4; i++) {
    const x = -5.246 + i * 1.291;
    for (let j = 0; j < 8; j++) B(x, -0.082, 0.311 + j * 0.114, x + 1.264, 0.036, 0.411 + j * 0.114, snow);
    for (let t of [0.269, 1.187]) B(x, -0.101, t, x + 1.279, 0.087, t + 0.059, paint);
  }
  for (let j = 0; j < 5; j++) {
    const x = -5.267 + j * 1.291;
    B(x - 0.066, -0.096, 0.191, x + 0.068, 0.087, 1.326, snow);
    B(x - 0.083, -0.116, 1.314, x + 0.077, 0.113, 1.371, pewter);
    B(x - 0.116, -0.195, 0.193, x + 0.112, 0.226, 0.248, iron);
  }
  B(-5.296, -0.005, 0.194, -5.231, 4.973, 1.209, glazing(-8));
  for (let y of [1.179, 2.361, 3.557, 4.902]) B(-5.302, y - 0.057, 0.18, -5.193, y + 0.06, 1.329, snow);
  for (let j = 0; j < 8; j++) B(-5.291, 0.074, 0.323 + j * 0.111, -5.222, 4.981, 0.414 + j * 0.111, snow);
  B(-5.329, 0, 1.189, -5.168, 5.057, 1.269, paint);
}
function tireBiter() {
  // The gable belongs to 885. Blank return rendered over the old side
  // windows. The low chimneys and easel supports are estimated.
  B(0, -0.287, -0.41, 5.214, 0.131, 8.961, stucco);
  const peak = v(2.604, -0.29, 10.856);
  quad(v(0, -0.291, 8.953), v(5.214, -0.291, 8.953), peak, peak, stucco);
  for (const u of [0, 5.214]) {
    const a = v(u, -0.326, 8.97),
      b = peak.add(v(0, -0.052, 0));
    rod(a, b, 0.113, iron, 4);
    quad(a, b, b.add(Y.scale(5.11)), a.add(Y.scale(5.11)), ink);
  }
  for (let x of [1.031, 4.243]) {
    B(x - 0.213, 0.193, 8.797, x + 0.201, 0.64, 10.982, oldBrick);
    B(x - 0.26, 0.146, 10.92, x + 0.266, 0.692, 11.14, stucco);
  }
  B(0.626, -0.412, 4.869, 4.371, -0.222, 5.972, black);
  B(0.691, -0.434, 4.935, 4.295, -0.393, 5.901, cream);
  B(0.733, -0.448, 4.983, 1.588, -0.422, 5.867, cyan);
  rod(v(1.151, -0.454, 5.352), v(1.151, -0.476, 5.352), 0.177, cream, 10);
  for (let j = 0; j < 4; j++) {
    const a = (j + 0.39) * 0.851;
    const p = v(1.151 + 0.261 * Math.cos(a), -0.461, 5.337 + 0.289 * Math.sin(a));
    rod(p, p.add(Y.scale(-0.032)), 0.068, cream, 6);
  }
  label('TIRE BITER', 2.931, -0.457, 5.371, 2.29, 0.263, ink);
  for (const x of [1.914, 2.956, 3.871]) B(x - 0.263, -0.449, 5.155, x + 0.268, -0.414, 5.214, stone);
}
export function jackman(id, w, h) {
  if (id === 869) place(v(w + 0.136, 0), Y, directory);
  if (id === 881) place(v(w - 0.083, 0), Y, happy);
  if (id === 885) place(v(w, 0), Y, tireBiter);
  if (id === 869 || id === 871 || id === 873) {
    B(0.014, -0.216, h - 0.963, w - 0.016, 0.179, h - 0.057, cobalt);
    B(0.01, -0.264, h - 0.958, w - 0.01, 0.156, h - 0.924, zinc);
    B(0.015, -0.087, 0.183, w - 0.016, 0.132, 0.536, clay);
    if (id !== 869) upright(0.14, 0.176, h + 0.377, 0.209, cobalt, -1.154);
    B(0.002, -1.395, h - 0.087, w - 0.011, 0.129, h + 0.142, iron);
    for (let x = 0.29; x < w - 0.093; x += 0.322) B(x, -1.308, h - 0.062, x + 0.107, 0.032, h + 0.034, teal);
  } else if (id === 877) {
    for (let u of [0.47, w - 0.47]) {
      upright(u, -0.083, h - 0.355, 0.388, paint, -1.463);
      for (let t of [0.273, 1.81, 3.02]) upright(u, t, t + 0.037, 0.399, stone, -1.463);
      upright(u, h - 0.53, h - 0.314, 0.454, stone, -1.463);
    }
    B(0.018, -2.076, h - 1.377, w - 0.016, 0.121, h - 0.051, paint);
    B(0.036, -2.141, h - 1.284, w - 2.039, -2.033, h - 0.132, ink);
    label('NANCY & ED JACKMAN PERFORMANCE CENTRE', w * 0.429, -2.165, h - 0.676, w - 0.2 - 2.538, 0.274, glowing);
    label('NIGHTWOOD THEATRE  TAPESTRY OPERA', w * 0.429, -2.164, h - 1.047, w * 0.559, 0.173, cream);
    label('877', w - 0.975, -2.114, h - 0.629, 1.063, 0.323, black);
    label('YONGE', w - 0.975, -2.114, h - 0.886, 1.037, 0.178, ink);
    label('STREET', w - 0.975, -2.114, h - 1.112, 1.037, 0.178, ink);
    for (let i = 0; i < 9; i++) upright(((i + 0.51) * w) / 9, h - 1.406, h - 1.372, 0.134, lamp, -1.127);
    for (let u of [3.094, w - 3.421]) {
      rod(v(u, -1.643, 0.95), v(u, -0.005, 1.279), 0.037, pewter, 7);
      for (let y of [-1.647, -0.132]) upright(u, 0.157, 1.241 + 0.174 * y, 0.039, zinc, y);
    }
  } else if (id === 879) {
    B(0.013, -0.287, h - 1.179, w - 0.017, 0.063, h - 0.231, snow);
    B(0.014, -0.116, 0.196, w - 0.012, 0.136, 0.529, clay);
  } else if (id === 881) {
    B(0.047, -0.337, h - 1.242, w - 0.031, 0.119, h - 0.044, ink);
    B(0.169, -0.366, h - 1.114, w - 0.176, -0.313, h - 0.157, snow);
    label('HAPPY BURGER', w * 0.502, -0.395, h - 0.874, w * 0.827, 0.448, black);
    B(0.097, -1.021, h - 1.487, w - 0.105, 0.069, h - 1.344, black);
    for (let x = 0.442; x < w - 0.245; x += 0.442)
      for (let s of [-1, 1])
        rod(v(x - 0.175, -1.036, h - 1.426 + s * 0.107), v(x + 0.175, -1.036, h - 1.426 - s * 0.107), 0.021, snow, 4);
  }
}
