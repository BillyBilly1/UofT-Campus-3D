// 253 Yonge. Yorkville stone arches spring from four separate reveals.
// Primary geometry following Toronto Heritage Planning, figures 10–12.
import {
  B,
  v,
  M,
  rod,
  rodZ,
  quad,
  tri,
  span,
  tube,
  panel,
  glazing,
  text,
  board,
  shop,
  lintel,
  brass,
  lead,
  zinc,
  ash,
  stone,
  cream,
  ivory,
  iron,
  oak,
  bronze,
  coal,
  lamp,
  white,
  brickRed,
  amber,
  red,
  pair,
  slate,
  emitter,
} from './parts.js';
const buff = new M(0xc2a784, 0.0212),
  plum = new M(0x773050, 0.36),
  navy = new M(0x203463, 0.42),
  pitch = new M(0x30333a, 0.42);
export function hawk(x, z) {
  tube(v(x, -0.14, z), v(x, -0.62, z + 0.28), 0.023, brass);
  tube(v(x, -0.62, z + 0.28), v(x, -0.86, z + 0.2), 0.02, brass);
  rodZ(x, -0.86, z + 0.065, z + 0.21, 0.124, brass, 9, 0.039);
  rodZ(x, -0.86, z + 0.03, z + 0.081, 0.083, lamp, 8);
}
function sash(x, y, z, top, r) {
  const p = (i, R, d) => v(x + R * Math.cos((i * Math.PI) / 12), y + d, top + R * Math.sin((i * Math.PI) / 12));
  const a = x - r,
    b = x + r;
  panel(a, b, y + 0.205, z, top, glazing());
  panel(a, b, y + 1.27, z, top, pitch);
  for (const dx of [a, b]) B(dx - 0.026, y + 0.11, z, dx + 0.026, y + 0.31, top + 0.02, iron);
  for (const t of [z, z + (top - z) * 0.56, top - 0.03]) B(a, y + 0.125, t, b, y + 0.24, t + 0.052, iron);
  for (let j = 0; j < 12; j++) {
    tri(v(x, y + 0.205, top), p(j, r, 0.205), p(j + 1, r, 0.205), glazing());
    quad(p(j, r, 0), p(j, r, 0.24), p(j + 1, r, 0.24), p(j + 1, r, 0), iron);
    const dr = j === 5 || j === 6 ? 0.27 : 0.194;
    quad(
      p(j, r, -0.119),
      p(j, r + dr, -0.119),
      p(j + 1, r + dr, -0.119),
      p(j + 1, r, -0.119),
      j % 3 === 0 ? stone : buff,
    );
    tube(p(j, r + 0.01, -0.127), p(j, r + dr, -0.127), 0.008, cream);
  }
}
export function paramount(w, h) {
  const redWall = new M(0x844438, 0.0215),
    dark = new M(0x433931, 0.37);
  // Four cream panelled folding leaves, then the offset recessed entry.
  shop(0, w, 4.23, [0, 0.16, 0.316, 0.474, 0.637, 0.701, 1], [5], ivory, 1.17, oak);
  for (let i = 0; i < 4; i++) {
    const x = 0.72 + i * 1.273;
    B(x - 0.612, -0.033, 0.182, x + 0.612, 0.128, 0.944, cream);
    B(x - 0.41, -0.058, 0.338, x + 0.41, 0.067, 0.792, ivory);
    for (const s of pair) B(x + s * 0.42 - 0.113, -0.048, 0.89, x + s * 0.42 + 0.113, 0.108, 3.23, ivory);
    B(x - 0.62, -0.074, 2.86, x + 0.62, 0.114, 3.29, ivory);
    B(x + 0.31, -0.126, 1.12, x + 0.38, -0.026, 1.33, brass);
  }
  for (const x of [0.19, 5.41, w - 0.208]) {
    B(x - 0.19, -0.14, 0.178, x + 0.19, 0.428, 3.43, cream);
    for (const t of [0.24, 0.39, 1.06, 3.07, 3.21]) B(x - 0.254, -0.213, t, x + 0.254, 0.418, t + 0.094, ivory);
  }
  B(5.73, 0.11, 0.23, 8.04, 1.051, 0.276, lead);
  for (const y of [1.87, 3.72]) {
    B(0.56, y, 0.21, 4.73, y + 0.52, 0.81, dark);
    B(0.56, y, 0.784, 4.73, y + 0.47, 0.911, oak);
    for (const x of [1.16, 2.57, 4.18]) rodZ(x, y + 0.19, 0.916, 1.13, 0.19, brass, 8, 0.063);
  }
  B(0, -0.252, 3.31, w, 0.2, 4.53, iron);
  rod(v(1.58, -0.262, 3.89), v(1.58, -0.341, 3.89), 0.414, ivory, 22);
  text('P', 1.58, -0.358, 3.89, 0.47, 0.51, coal, 0.1);
  text('PARAMOUNT', 4.068, -0.292, 4.019, 3.58, 0.424, white);
  text('MIDDLE EASTERN KITCHEN', 4.09, -0.29, 3.581, 3.41, 0.127, ivory);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) {
      const x = 6.57 + i * 0.331 + (j % 2) * 0.16,
        z = 3.54 + 0.318 * j;
      const pt = (a) =>
        v(x + 0.177 * Math.cos((a * Math.PI) / 3), -0.27, z + 0.177 * Math.sin((a * Math.PI) / 3));
      for (let q = 0; q < 6; q++) tube(pt(q), pt(q + 1), 0.012, ash);
    }
  for (const x of [1.05, 3.11, 5.23, 7.37]) hawk(x, 4.59);
  lintel(0, w, 4.69, ivory, 0.26);
  const starts = [1.38, 2.62, 5.49, 6.76],
    r = 0.409;
  let left = 0;
  for (const x of starts) {
    B(left, 0.003, 4.73, x - r, 0.473, h - 0.16, redWall);
    B(x - r, 0.003, 4.73, x + r, 0.482, 5.09, redWall);
    for (const s of pair) B(x + s * r - 0.027, 0.01, 5.085, x + s * r + 0.027, 0.41, 7.17, bronze);
    for (let i = 0; i < 12; i++) {
      const a = ((i - 6) * r) / 6,
        b = a + r / 6;
      const f = (t) => v(x + t, 0.001, 7.17 + Math.sqrt(Math.max(0, r * r - t * t)));
      quad(f(a), f(b), v(x + b, 0.001, h - 0.16), v(x + a, 0.001, h - 0.16), redWall);
    }
    sash(x, 0, 5.08, 7.17, r);
    B(x - 0.55, -0.114, 4.962, x + 0.55, 0.337, 5.092, buff);
    left = x + r;
  }
  B(left, 0.003, 4.73, w, 0.478, h - 0.16, redWall);
  lintel(0, w, h - 0.09, cream, 0.36, 0, true);
  const pt = (x, y) => v(x, y, h + 0.091 + Math.min(y, 9.3 - y) * 0.497);
  for (const y of [-0.27, 9.57]) {
    quad(pt(0, y), pt(w, y), pt(w, 4.65), pt(0, 4.65), slate);
    for (let x = 0.17; x < w; x += 0.514) tube(pt(x, y), pt(x, 4.65), 0.024, zinc);
  }
  for (const x of [0, w]) tri(pt(x, 0), pt(x, 9.3), pt(x, 4.65), redWall);
  tube(pt(0, 4.65), pt(w, 4.65), 0.063, lead);
  for (const x of [2.13, 6.13]) {
    B(x - 0.78, 0.84, h + 0.281, x + 0.78, 3.77, h + 1.57, pitch);
    sash(x, 0.556, h + 0.536, h + 1.02, 0.37);
    for (const s of pair) {
      const dx = x + s * 0.99;
      quad(v(dx, 0.521, h + 1.38), v(dx, 3.12, h + 1.38), v(x, 4.12, h + 2.038), v(x, 0.521, h + 2.038), iron);
      tube(v(dx, 0.521, h + 1.38), v(x, 0.521, h + 2.038), 0.061, lead);
    }
    tri(v(x - 0.96, 0.62, h + 1.38), v(x + 0.96, 0.62, h + 1.38), v(x, 0.62, h + 2.032), lead);
  }
  for (const x of [0.416, w - 0.416]) {
    B(x - 0.317, 3.82, h, x + 0.317, 4.68, h + 3.76, redWall);
    for (const t of [3.37, 3.59, 3.74]) B(x - 0.382, 3.75, h + t, x + 0.382, 4.75, h + t + 0.1, brickRed);
    B(x - 0.212, 3.91, h + 3.85, x + 0.212, 4.52, h + 3.88, coal);
  }
  emitter(v(3.5, 0.518, 2.86), 4.5, 1.53, 0xffb166);
}
export function jewellery(w, h) {
  shop(0, w, 3.74, [0, 0.198, 0.41, 0.61, 0.85, 1], [0, 4], bronze, 0.514, cream);
  B(1.53, 0.668, 0.237, 5.75, 1.64, 0.947, lead);
  for (let x = 1.61; x < 5.81; x += 0.627) {
    B(x, 0.651, 0.943, x + 0.028, 1.66, 1.614, brass);
    panel(x, x + 0.59, 0.671, 0.963, 1.584, glazing());
    rodZ(x + 0.302, 1.013, 0.953, 1.359, 0.167, x < 4 ? ivory : lead, 8, 0.095);
    tube(v(x + 0.183, 0.912, 1.283), v(x + 0.302, 0.844, 1.108), 0.018, brass);
    tube(v(x + 0.418, 0.922, 1.283), v(x + 0.302, 0.844, 1.108), 0.018, brass);
  }
  B(1.53, 0.61, 1.599, 5.77, 1.62, 1.64, glazing());
  B(1.53, 0.612, 1.586, 5.73, 0.659, 1.612, lamp);
  for (let i = 0; i < 8; i++) rodZ(0.67 + 0.829 * i, 2.86, 0.23, 3.14, 0.053, brass, 6);
  B(1.53, -0.19, 3.081, w, 0.25, 4.38, ivory);
  B(1.51, -0.38, 2.827, w, 0.197, 3.091, navy);
  text('DOWNTOWN', 3.57, -0.213, 4.175, 1.64, 0.167, iron);
  text('JEWELLERY', 3.979, -0.213, 3.839, 2.58, 0.343, iron);
  text('MART', 5.487, -0.213, 3.651, 0.711, 0.168, iron);
  board(2.36, 5.84, -0.216, 3.162, 0.35, 'I BUY YOUR JEWELLERY', new M(0xf5ce32), coal, 0.52);
  for (const x of [2.066, 6.289]) {
    for (let i = -2; i < 3; i++)
      B(x - 0.093, -0.243, 3.782 + i * 0.199, x + 0.094, -0.195, 3.963 + i * 0.199, brass);
    rod(v(x, -0.249, 3.869), v(x, -0.28, 3.869), 0.267, brass, 12);
    rod(v(x, -0.285, 3.869), v(x, -0.302, 3.869), 0.209, iron, 12);
    tube(v(x, -0.316, 3.869), v(x + 0.132, -0.316, 3.936), 0.015, lamp);
  }
  B(0, 0.21, 4.368, w, 0.66, h, coal);
  for (let x = 0; x < w; x += 1.37) B(x, -0.12, 4.31, x + 0.081, 0.29, h, lead);
  const m = new M(0xf1b647, 0.73);
  board(0.027, 6.66, -0.243, 6.58, 0.862, 'PSYCHIC STUDIO', plum, m, 0.456);
  board(0.058, 1.479, -0.151, 3.21, 1.117, '257', plum, m, 0.39);
  const sun = (i, r) =>
    v(1.71 + r * Math.cos((i * Math.PI) / 12), -0.126, 5.57 + r * Math.sin((i * Math.PI) / 12));
  for (let i = 0; i < 24; i++) tube(sun(i, i % 2 ? 0.44 : 0.738), sun(i + 1, i % 2 ? 0.738 : 0.44), 0.026, red);
  for (let i = -6; i < 6; i++)
    tube(
      v(5.859 + 0.54 * Math.cos(i * 0.272), -0.116, 5.6 + 0.671 * Math.sin(i * 0.272)),
      v(5.859 + 0.54 * Math.cos((i + 1) * 0.272), -0.116, 5.6 + 0.671 * Math.sin((i + 1) * 0.272)),
      0.064,
      amber,
    );
  text('PSYCHIC', 3.93, -0.102, 5.643, 1.59, 0.23, red);
  lintel(0, w, h, iron, 0.18);
  for (const s of pair)
    span(
      ...(s < 0
        ? [
            [6.67, -0.14],
            [6.67, -1.284],
          ]
        : [
            [6.722, -1.284],
            [6.722, -0.14],
          ]),
      (u) => {
        B(0, 0, 4.63, u, 0.06, 6.83, m);
        for (const [k, t] of ['WE BUY', 'GOLD', 'CASH', 'FOR', 'GOLD'].entries())
          text(t, u / 2, -0.018, 6.55 - k * 0.416, 0.936, 0.212, iron);
      },
    );
}

// 241 Yonge. Art Metropole. The bronze band and both rectangular window
// walls sit in one stone opening. The top is a separate arched light.
export function metropole(w, h) {
  const cx = w / 2, spring = 13.146, radius = 2.323;
  const limestone = new M(0xbab1a1, 0.0214), oxide = new M(0x48534e, 0.36),
    ruby = new M(0xa3222a, 0.38), dark = new M(0x23242b, 0.29);
  shop(0.516, w - 0.516, 3.479, [0, 0.201, 0.377, 0.654, 0.822, 1], [0, 2], dark, 0.823, oak);
  B(0.526, 3.19, 0.211, 5.61, 4.012, 1.099, lead);
  B(0.492, 3.122, 1.097, 5.68, 4.05, 1.17, ivory);
  for (const x of [1.427, 3.037, 4.647]) {
    B(x - 0.811, 3.413, 1.161, x - 0.732, 3.56, 2.887, iron);
    panel(x - 0.729, x + 0.804, 3.472, 1.307, 2.878, glazing());
    B(x - 0.597, 1.873, 2.962, x + 0.574, 2.035, 3.029, lamp);
  }
  for (const x of [4.299, 5.179]) {
    panel(x - 0.301, x + 0.301, 0.171, 1.188, 2.029, ruby);
    panel(x - 0.303, x + 0.303, 0.161, 1.146, 1.32, ivory);
    rod(v(x, 0.159, 1.687), v(x, 0.126, 1.687), 0.211, ivory, 10);
  }
  for (const a of [0, w - 0.54]) {
    B(a, -0.046, 0.178, a + 0.54, 0.532, 0.995, dark);
    B(a, -0.025, 0.994, a + 0.54, 0.481, h, limestone);
    for (let z = 1.705; z < h; z += 0.741) panel(a, a + 0.54, -0.029, z, z + 0.017, ash);
    for (const x of [a + 0.066, a + 0.411]) B(x, -0.091, 6.192, x + 0.042, 0.112, 12.971, stone);
  }
  B(0.49, 0.004, 3.384, w - 0.49, 0.679, 6.24, limestone);
  B(0.532, -0.217, 3.223, w - 0.532, 0.071, 5.136, ruby);
  for (const x of [0.36, w - 0.36]) B(x - 0.112, -0.373, 4.109, x + 0.112, 0.024, 4.984, iron);
  rod(v(1.627, -0.224, 4.176), v(1.627, -0.251, 4.176), 0.811, ivory, 28);
  rod(v(1.627, -0.258, 4.176), v(1.627, -0.271, 4.176), 0.744, ruby, 28);
  text('MONEY', 1.627, -0.291, 4.327, 1.136, 0.234, white);
  text('MART', 1.627, -0.292, 4.008, 1.01, 0.237, white);
  text('MONEY MART', 4.018, -0.256, 4.582, 2.943, 0.371, white);
  text('LOANS   CHEQUE CASHING', 4.018, -0.257, 4.147, 2.922, 0.139, ivory);
  B(2.667, -0.234, 3.269, w - 0.544, -0.178, 3.783, ivory);
  rod(v(2.968, -0.245, 3.529), v(2.968, -0.276, 3.529), 0.187, ruby, 17);
  text('MONEYGRAM', 4.364, -0.26, 3.512, 2.151, 0.207, coal, 0.131);
  for (const z of [6.198, 8.883, 12.947]) B(0.416, 0.044, z - 0.134, w - 0.416, 5.254, z, pitch);
  for (const [low, high] of [[6.221, 8.795], [9.844, 12.023]]) {
    panel(0.518, w - 0.518, 0.306, low, high, glazing(-8));
    panel(0.518, w - 0.518, 4.957, low, high, low < 7 ? oak : dark);
    for (let j = 0; j <= 9; j++) {
      const x = 0.53 + (j * (w - 1.06)) / 9;
      const a = j % 3 === 0 ? 0.078 : 0.018;
      B(x - a, 0.192, low, x + a, 0.344, high, oxide);
    }
    for (const t of [low, high - 0.63, high - 0.051]) B(0.51, 0.167, t, w - 0.51, 0.33, t + 0.052, oxide);
    for (const y of [1.14, 3.07]) B(0.937, y, high - 0.214, w - 0.937, y + 0.115, high - 0.138, lamp);
  }
  B(0.516, 0.008, 8.791, w - 0.516, 0.629, 9.846, oxide);
  for (const t of [8.794, 8.931, 9.69, 9.807]) B(0.517, -0.067, t, w - 0.517, 0.133, t + 0.051, lead);
  for (let k = -1; k <= 1; k++) {
    const x = cx + k * 1.704;
    for (const s of pair) {
      B(x + s * 0.803 - 0.042, -0.086, 8.793, x + s * 0.803 + 0.042, 0.153, 9.847, lead);
      const pt = i => v(x + s * (0.095 + 0.051 * i), -0.059, 9.37 - 0.154 * Math.sin(i * Math.PI / 11));
      for (let j = 0; j < 11; j++) tube(pt(j), pt(j + 1), 0.031, ash);
      for (const j of [1, 3, 5, 7, 9]) tube(pt(j), v(x + s * (0.223 + 0.05 * j), -0.041, 9.474), 0.027, lead);
    }
    rod(v(x, 0, 9.384), v(x, -0.116, 9.384), 0.142, ash, 8);
    rod(v(x, -0.117, 9.385), v(x, -0.146, 9.385), 0.084, oxide, 8);
  }
  B(0.502, -0.019, 12.03, w - 0.502, 0.51, spring, limestone);
  lintel(0, w, 6.184, oxide, 0.268);
  lintel(0, w, 13.048, stone, 0.306);
  const arc = (j, dr, y) => v(cx + (radius + dr) * Math.cos(Math.PI * j / 32), y, spring + (radius + dr) * Math.sin(Math.PI * j / 32));
  B(0.523, 0.003, spring, cx - radius, 0.471, h, limestone);
  B(cx + radius, 0.003, spring, w - 0.523, 0.471, h, limestone);
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 32, b = (i + 1) * Math.PI / 32;
    tri(v(cx, 0.347, spring), arc(i, 0, 0.347), arc(i + 1, 0, 0.347), glazing(-8));
    quad(v(cx + radius * Math.cos(a), 0.005, h), v(cx + radius * Math.cos(b), 0.005, h), arc(i + 1, 0, 0.005), arc(i, 0, 0.005), limestone);
    for (const [r, dr, y, stoneType] of [[0, 0.082, -0.017, iron], [0.082, 0.152, -0.13, stone], [0.234, 0.074, -0.194, cream], [0.308, 0.143, -0.127, limestone], [0.451, 0.069, -0.18, stone]]) {
      quad(arc(i, r, y), arc(i, r + dr, y), arc(i + 1, r + dr, y), arc(i + 1, r, y), stoneType);
      quad(arc(i, r, y), arc(i + 1, r, y), arc(i + 1, r, r === 0 ? 0.391 : 0.023), arc(i, r, r === 0 ? 0.391 : 0.023), stoneType);
    }
    if (i % 2 === 1) tube(arc(i, 0.112, -0.144), arc(i, 0.431, -0.144), 0.011, ash);
  }
  for (let i = -4; i <= 4; i++) {
    const u = i * 0.486;
    B(cx + u - 0.028, 0.241, spring, cx + u + 0.028, 0.373, spring + Math.sqrt(radius * radius - u * u), oxide);
  }
  for (const dz of [0.198, 1.123, 1.482]) {
    const l = Math.sqrt(radius * radius - dz * dz);
    B(cx - l, 0.223, spring + dz, cx + l, 0.373, spring + dz + 0.063, oxide);
  }
  B(cx - 0.152, -0.248, 15.613, cx + 0.152, 0.193, 16.024, stone);
  B(cx - 0.206, -0.284, 15.944, cx + 0.206, 0.211, 16.103, cream);
  B(0.07, -0.129, h - 0.596, w - 0.07, 0.39, h + 0.191, dark);
  lintel(0, w, h, dark, 0.517, -0.123, true);
  for (let j = 0; j < 5; j++) B(0.078 + j * 1.391, -0.282, h + 0.103, 0.469 + j * 1.391, 0.231, h + 0.263, iron);
}
