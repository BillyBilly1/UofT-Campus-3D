import {side} from './detail.js';
import {
  M,
  B,
  v,
  quad,
  tri,
  panel,
  wall,
  paint,
  ink,
  iron,
  cream,
  satin,
  sandstone,
  deep,
  shadow,
  casing,
  ring,
  ellipse,
  ledge,
  lights,
  line,
  lit,
  glow,
  under,
  brass,
  flood,
} from './detail.js';

const teal = new M(0x008899, 0.41),
  grey = new M(0x77818a, 0.0214),
  mica = new M(0x65717d, 0.39),
  ruby = new M(0xd6251f, 0.425),
  dark = new M(0x153e3c, 0.384),
  olive = new M(0x514926, 0.347),
  bronze = new M(0x71623d, 0.38),
  lagoon = new M(0x337c89, 0.0215),
  sea = new M(0x6fa5ad, 0.0215),
  surf = new M(0xb7d1c9, 0.0215),
  peach = new M(0xec8549, 0.0215);
export function pharmacyWall(q, z, t) {
  const { start: a, end: b } = q,
    w = b - a,
    l = a + w * 0.105,
    r = b - w * 0.229;
  const x = l + (r - l) * 0.61,
    u = z + (t - z) * 0.53;
  panel(a, b, 0, z, t, grey);
  for (let j = 0; j < 13; j++) {
    const p = a + (j * w) / 13;
    panel(p, p + 0.032, -0.009, z, t, mica);
  }
  for (let j = 0; j < 7; j++) {
    const y = z + (j * (t - z)) / 7;
    panel(a, b, -0.012, y, y + 0.026, mica);
  }
  B(l, -0.195, z, r, 0.011, t + 0.164, teal);
  for (let j = 0; j <= 5; j++) {
    const p = l + (j * (r - l)) / 5;
    B(p - 0.015, -0.219, z, p + 0.014, -0.166, t + 0.187, dark);
  }
  for (let j = 0; j < 5; j++) {
    const y = z + (j * (t - z + 0.154)) / 4;
    panel(l, r, -0.226, y, y + 0.026, dark);
  }
  line('Rexall', x, -0.359, u + 0.389, w * 0.342, 1.247, lit.white, 1, 0.13);
  line('Drugstore', x + w * 0.027, -0.348, u - 0.594, w * 0.25, 0.54, lit.white, 2, 0.109);
  const p = r + (b - r) * 0.508;
  B(p - 1.016, -0.207, u - 0.883, p + 1.016, -0.024, u + 0.938, ink);
  ellipse(p, -0.215, u, 2.121, 2.122, ink, 28);
  ring(p, -0.22, u, 1.021, 1.021, mica, 0.026, 22);
  for (const [text, d, h] of [
    ['OPEN', 0.39, 0.28],
    ['Until', 0.046, 0.239],
    ['Midnight', -0.327, 0.237],
  ])
    line(text, p, -0.231, u + d, 1.727, h, lit.white, 0, 0.008);
  ledge(a, b, 0.271, z - 0.074, 0.183, mica);
  B(a, -0.102, t - 0.109, b, 0.13, t + 0.012, satin);
  for (let i = 0; i <= 5; i++) {
    const v = l + ((r - l) * (i + 0.51)) / 6;
    B(v - 0.218, -0.283, z + 0.084, v + 0.221, -0.145, z + 0.182, dark);
  }
}

function tide(a, b, y, z, wave, d, mat) {
  const point = (k) =>
    v(a + ((b - a) * k) / 18, y, z + wave * Math.sin(k * 0.622) + 0.027 * Math.cos(k * 1.71));
  for (let j = 0; j < 18; j++) {
    const p = point(j),
      q = point(j + 1);
    quad(p, q, v(q.x, y, q.z + d), v(p.x, y, p.z + d), mat);
  }
}
function carp(x, y, z, s, d) {
  const p = (t, h) => v(x + s * t * d, y, z + s * (h + t * 0.415));
  for (const [a, b, c, m] of [
    [[0.31, 0], [0.023, 0.112], [-0.247, 0.031], cream],
    [[0.311, 0], [0.023, -0.107], [-0.247, 0.03], peach],
    [[-0.203, 0.018], [-0.398, 0.127], [-0.337, 0.007], ruby],
    [[-0.218, 0.015], [-0.384, -0.108], [-0.338, 0.007], peach],
    [[0.177, 0.133], [0.11, -0.045], [-0.086, -0.197], peach],
  ]) {
    tri(p(...a), p(...b), p(...c), m);
  }
  const dot = p(0.2, 0.036);
  ellipse(dot.x, y - 0.005, dot.z, 0.034 * s, 0.034 * s, ink, 7);
}
function water(a, b, t, returnWall = false) {
  const w = b - a;
  panel(a, b, -0.006, 0.09, 2.149, lagoon);
  panel(a, b, -0.007, 2.15, 2.644, sea);
  panel(a, b, -0.006, 2.644, 2.871, peach);
  tide(a, b, -0.009, 2.763, 0.055, 0.089, paint.mango);
  tide(a, b, -0.01, 2.46, 0.093, 0.099, surf);
  tide(a, b, -0.009, 0.756, 0.089, 0.248, sea);
  for (let j = 0; j < 5; j++) {
    const x = a + (w * (j + 0.11)) / 5,
      u = x + 0.131 * w;
    tide(x, u, -0.011, 1.207 + 0.21 * (j % 3), 0.084, 0.063, surf);
    tide(x + 0.04, u, -0.013, 1.513 + 0.16 * (j % 3), 0.049, 0.037, sea);
    carp(x + w * 0.018, -0.016, 0.412 + 0.155 * (j % 5), 1 + 0.127 * j, j % 2 ? 1 : -1);
  }
  // A newly drawn swirl over the corner waves. The photographic mural
  // remains reference-only and no graphic is embedded as a texture.
  if (returnWall) {
    const x = b - 2.011,
      z = 3.46;
    for (const [dx, dz, r, lo, hi, k] of [
      [0, 0, 1.812, -1.403, 0.536, dark],
      [-0.121, 0.067, 1.571, -1.647, 0.692, paint.leaf],
      [-0.22, 0.079, 1.37, -1.566, 0.584, paint.gold],
    ]) {
      const p = (i, d) =>
        v(
          x + dx + (r - d) * Math.cos(lo + (i * (hi - lo)) / 19),
          -0.029,
          z + dz + (r - d) * Math.sin(lo + (i * (hi - lo)) / 19),
        );
      for (let i = 0; i < 19; i++) {
        quad(p(i, 0.021), p(i + 1, 0.021), p(i + 1, 0.196), p(i, 0.196), k);
        tri(p(i, 0), p(i + 0.6, -0.084), p(i + 1, 0), k);
      }
    }
  }
}
function redTiles(a, b, z, t, n) {
  const h = t - z,
    w = b - a;
  panel(a, b, -0.042, z, t, dark);
  panel(a, b, -0.046, z + h * 0.162, z + h * 0.764, ruby);
  for (let j = 1; j < n; j++) {
    const x = a + (w * j) / n;
    panel(x - 0.008, x + 0.008, -0.049, z, t, sandstone);
  }
  for (let y = z; y < t; y += 0.237) panel(a, b, -0.052, y, y + 0.012, sandstone);
  casing(a, b, -0.058, z, t, iron, 0.032);
}
function vintageSign(l, r, z, h, full) {
  const x = (l + r) / 2,
    w = r - l;
  B(l, -0.207, z - h * 0.5, r, -0.031, z + h * 0.5, olive);
  casing(l, r, -0.212, z - h / 2, z + h / 2, brass, 0.038);
  ellipse(x, -0.215, z, h * 0.542, h * 0.872, bronze, 16);
  for (let j = 0; j < 6; j++)
    ellipse(x + 0.117 * Math.sin(j * 2.4), -0.217, z - 0.217 + j * 0.083, 0.113, 0.104, olive, 9);
  line('LCBO', x, -0.257, z, Math.min(w * 0.88, 2.093), h * 0.63, lit.white, 3, 0.033);
  if (full) {
    line('WINE    SPIRITS    BEER', l + w * 0.215, -0.222, z - 0.121, w * 0.328, 0.152, cream, 2);
    line('VINS    SPIRITUEUX    BIERES', r - w * 0.212, -0.222, z - 0.121, w * 0.344, 0.154, cream, 2);
  }
}
export function lcboWall(w, h) {
  panel(0, w, 0, 0.039, h, wall.sand);
  water(0, w, h, true);
  for (let i = 0; i < 5; i++) {
    const x = w - 5.603 - i * 3.983;
    redTiles(x - 0.858, x + 0.857, 0.131, 5.139, 8);
    if (i < 4) flood(x, -0.024, 5.578, 0.147);
  }
  vintageSign(w - 3.723, w - 0.592, h - 0.959, 1.052, false);
  ledge(0, w, 0.114, h - 0.166, 0.216, iron);
}
export function lcboFace(q, h, entry) {
  const cell = q.cells.find((c) => c.key === 'D'),
    { a, b } = cell,
    w = q.end;
  const edge = a - 1.366;
  const cols = [1.723, 5.674, 9.478];
  let last = 0;
  for (const x of cols) {
    const l = x - 0.842,
      r = x + 0.842;
    panel(last, l, 0, 0.011, h, wall.sand);
    panel(l, r, 0, 0.052, 3.014, wall.sand);
    panel(l, r, 0, 4.931, h, wall.sand);
    lights(l, r, 3.014, 4.931, 2, iron, 0, 1.203);
    casing(l, r, 0.018, 3.013, 4.932, iron, 0.066);
    panel(l, r, 0.023, 3.938, 4.002, iron);
    redTiles(l, r, 0.187, 3.013, 8);
    last = r;
  }
  panel(last, edge, 0, 0.021, h, wall.sand);
  water(0, edge, h);
  vintageSign(0.886, edge - 0.251, h - 0.791, 1.079, true);
  for (const x of [3.724, 7.53, 10.377]) flood(x, -0.021, 4.837, 0.129);
  for (const [l, r] of [
    [edge, a],
    [b, w],
  ]) {
    panel(l, r, 0, 0.01, h, dark);
    redTiles(l, r, 0.194, h - 0.227, Math.max(2, Math.round((r - l) / 0.196)));
  }
  panel(a, b, 0, 3.922, h, dark);
  redTiles(a, b, 3.922, h - 0.23, 8);
  B(edge, -0.636, 3.714, w, 0.037, 3.946, dark);
  B(a - 0.312, -0.785, 3.887, b + 0.319, -0.056, 5.761, ink);
  line('LCBO', (a + b) / 2, -0.793, 4.888, b - a + 0.153, 0.557, cream, 3);
  under(a + 0.149, b - 0.186, -0.514, -0.277, 3.705, glow, true);
  // Side returns of the entrance are visible through the glazed doors.
  for(const u of [a,b])side(u,.671,1.833,.153,3.944,wall.sand,u===b);
  under(a,b,.682,1.833,3.944,ink,true);
  panel(a, b, 1.826, 0.091, 3.944, shadow);
  under(a, b, 0.132, 1.84, 0.166, deep);
  entry(cell, q, 3.934, satin);
  ledge(0, w, 0.081, h - 0.165, 0.191, iron);
}
