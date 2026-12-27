// Edward Johnson Building. The entrance is four metal-framed doors between
// brick returns. The lettering and the two circular marks sit on different planes.
import { M, rod, quad, Z, letters, metal, light, aluminium, lamp, pair, bronze, reveal } from '../park-east/common.js';
import { glazing } from '../interiors.js';
const dark = new M(0x27272b, 0.35),
  ink = new M(0x853b48, 0.274),
  paint = new M(0xb23f62, 0.217),
  paper = new M(0xefe7da, 0.18),
  board = new M(0x213b54, 0.27),
  trim = new M(0xbcb8ad, 0.39),
  brick = new M(0x90513b, 0.0215),
  maple = new M(0x8a5c41, 0.0218);

export function fascia(f, x, z, w, depth, west = false) {
  const scale = w / 6.62;
  const word = (a, u, l, y, h) => letters(f, a, x + u * scale, z + y * scale, l * scale, h * scale, depth, ink);
  word('FACULTY', 1.318, 2.867, -0.18, 0.387);
  word('MUSIC', -1.728, 2.108, -0.18, 0.387);
  // The smaller, italic "of" actually descends below the capitals.
  const o = (t, h) => f.at(x + (t - 0.405) * scale, z + h * scale, depth + 0.011);
  const line = (p, q) => rod(o(...p), o(...q), 0.019, ink, 5);
  for (let i = 0; i < 10; i++) {
    const point = (j) => {
      const a = (Math.PI * j) / 5;
      return [0.173 + 0.072 * Math.cos(a) - 0.034 * Math.sin(a), -0.079 + 0.125 * Math.sin(a)];
    };
    line(point(i), point(i + 1));
  }
  for (const [p, q] of [
    [
      [0.051, -0.269],
      [-0.041, 0.09],
    ],
    [
      [-0.041, 0.09],
      [-0.093, 0.165],
    ],
    [
      [-0.093, 0.165],
      [-0.147, 0.141],
    ],
    [
      [0.05, 0.009],
      [-0.112, 0.009],
    ],
    [
      [0.051, -0.269],
      [0.118, -0.325],
    ],
    [
      [0.118, -0.325],
      [0.157, -0.305],
    ],
  ])
    line(p, q);
  for (const s of pair) {
    const t = x + (s * w) / 2;
    const at = (a, y) => f.at(t + 0.316 * Math.sin(a), z + y, 0.695 + 0.316 * Math.cos(a));
    for (let i = 0; i < 14; i++) {
      const a = (i - 7) * 0.181,
        b = a + 0.181;
      quad(at(b, -0.422), at(a, -0.422), at(a, 0.422), at(b, 0.422), west ? board : paint);
    }
    // Off-centre white arcs on the two column sleeves.
    for (const [r, start, end] of [
      [0.354, 1.17, 4.955],
      [0.177, -1.27, 2.52],
    ]) {
      const point = (j, l) => {
        const a = start + ((end - start) * j) / 16;
        const angle = 0.22 + (l * Math.cos(a) - 0.02) / 0.316;
        return f.at(t + 0.324 * Math.sin(angle), z + l * Math.sin(a), 0.695 + 0.324 * Math.cos(angle));
      };
      for (let j = 0; j < 16; j++)
        quad(point(j, r), point(j + 1, r), point(j + 1, r + 0.059), point(j, r + 0.059), paper);
    }
  }
}

function notice(f, m, z, d, large) {
  const w = large ? 0.134 : 0.071;
  const h = large ? 0.324 : 0.153;
  f.panel(m - w, m + w, z, z + h, d, paper);
  f.panel(m - w + 0.013, m + w - 0.013, z + h - 0.049, z + h - 0.012, d + 0.005, board);
  for (let j = 0; j < (large ? 6 : 3); j++)
    f.panel(m - w * 0.69, m + w * 0.676, z + 0.028 + j * h * 0.113, z + 0.038 + j * h * 0.113, d + 0.005, light);
}

// Keep the interior visible along the east-west axis. The real lobby has a
// balcony and large circular openings to the ceiling (HP 2020, photograph 50).
function foyer(f, m, z, h) {
  const y = -5.863;
  f.panel(m - 3.32, m + 3.32, z, h, y - 0.131, brick);
  f.ledge(m - 3.294, m + 3.294, z + 2.712, z + 2.959, y - 0.219, y + 0.329, trim);
  for (let j = -8; j <= 8; j++) {
    const x = m + 0.377 * j;
    f.ledge(x - 0.023, x + 0.023, z + 2.95, h - 0.12, y - 0.119, y + 0.122, metal);
  }
  f.ledge(m - 1.65, m + 1.65, z, z + 2.66, y - 0.093, y, metal);
  for (let k = -2; k < 2; k++) {
    const u = m + 0.764 * k;
    f.panel(u + 0.043, u + 0.724, z + 0.096, z + 2.523, y + 0.032, glazing());
  }
  f.ledge(m - 2.959, m - 1.106, z, z + 0.849, -4.01, -3.297, maple);
  f.ledge(m - 3, m - 1.026, z + 0.846, z + 0.91, -4.094, -3.19, trim);
  f.ledge(m + 2.013, m + 2.564, z, z + 2.265, -3.73, -3.277, board);
  f.panel(m + 2.06, m + 2.517, z + 1.071, z + 2.193, -3.253, light);
  for (let i = 0; i < 7; i++)
    f.panel(m + 2.08, m + 2.42 + 0.063 * (i % 2), z + 1.264 + 0.102 * i, z + 1.303 + 0.102 * i, -3.239, board);
  const centre = f.at(m, h - 0.115, -3.341);
  const pt = (a, z, r) =>
    centre
      .add(f.u.scale(Math.cos(a) * r))
      .add(f.n.scale(Math.sin(a) * r))
      .add(z);
  for (let j = 0; j < 28; j++) {
    const a = (Math.PI * j) / 14,
      b = (Math.PI * (j + 1)) / 14;
    const rise = Z.scale(0.106),
      zero = Z.scale(0);
    quad(pt(a, zero, 1.46), pt(b, zero, 1.46), pt(b, zero, 1.61), pt(a, zero, 1.61), lamp);
    quad(pt(a, zero, 1.46), pt(b, zero, 1.46), pt(b, rise, 1.46), pt(a, rise, 1.46), trim);
  }
}

export function entrance(f, a, b, z, h, west = false) {
  const m = (a + b) / 2,
    n = west ? 2 : 4,
    half = west ? 1.255 : 2.196,
    d = west ? -0.214 : -0.442,
    pitch = (half * 2) / n,
    head = z + (west ? 2.275 : 2.484);
  reveal(f, a, b, z, h, {
    depth: west ? 3.14 : 5.73,
    plane: d,
    frame: metal,
    glass: glazing(),
    blind: false,
    sill: false,
    tint: 0x86684a,
  });
  if (!west) {
    foyer(f, m, z, h);
    for (const s of pair) {
      const x = m + s * half;
      const l = s < 0 ? a : x,
        r = s < 0 ? x : b;
      f.ledge(l, r, z, h, -0.639, -0.337, brick);
      f.ledge(l, r, z + 0.078, h - 0.121, -0.438, -0.326, bronze);
      f.ledge(l + 0.084, r - 0.081, z + 0.14, h - 0.182, -0.387, -0.319, brick);
      f.ledge(x - 0.061, x + 0.061, z, h, -0.476, -0.121, metal);
    }
  }
  f.ledge(m - half, m + half, head, head + 0.124, d - 0.079, d + 0.172, trim);
  f.ledge(m - half, m + half, z - 0.04, z + 0.025, d, 0.119, aluminium);
  for (let j = 0; j < n; j++) {
    const l = m - half + j * pitch,
      r = l + pitch;
    for (const x of [l + 0.031, r - 0.031]) f.ledge(x - 0.03, x + 0.03, z, head, d - 0.072, d + 0.114, aluminium);
    if (j > 0) f.ledge(l - 0.037, l + 0.037, head + 0.108, h, d - 0.086, d + 0.113, dark);
    f.ledge(l, r, z, z + 0.157, d - 0.054, d + 0.115, trim);
    f.ledge(l, r, z + 1.015, z + 1.098, d - 0.043, d + 0.122, trim);
    f.ledge(l, r, head - 0.082, head + 0.003, d - 0.031, d + 0.127, trim);
    const x = j % 2 === 0 ? r - 0.134 : l + 0.134;
    for (const y of [0.923, 1.433]) rod(f.at(x, z + y, d + 0.035), f.at(x, z + y, d + 0.239), 0.018, trim, 6);
    rod(f.at(x, z + 0.87, d + 0.234), f.at(x, z + 1.479, d + 0.234), 0.022, aluminium, 8);
    if (!west) {
      notice(f, (l + r) / 2, z + 1.376, d + 0.023, j !== 1);
      notice(f, (l + r) / 2 + 0.179, z + 1.74, d + 0.022, false);
    }
  }
  if (west) f.ledge(m - half, m + half, h - 0.218, h - 0.113, -1.792, -1.466, lamp);
}

// Pattern of alternating wide and narrow mullions, with drapes behind the
// glazing. Two vertical steel fins per bay carry the floor-to-floor panes.
export function windowBay(f, a, b, z, h, divisions) {
  const w = b - a;
  const phase = Math.abs(Math.round(f.at(a, z).y * 7 + f.at(a, z).x * 5));
  reveal(f, a, b, z, h, {
    depth: 3.57,
    plane: -0.274,
    frame: metal,
    glass: glazing(z > 4 ? -7 : -6),
    blind: false,
    sill: false,
    tint: phase % 3 ? 0x72604c : 0x57463d,
  });
  for (let i = 0; i <= divisions; i++) {
    const x = a + (i * w) / divisions;
    const wide = i % 2 === 0;
    const radius = wide ? 0.086 : 0.023;
    f.ledge(x - radius, x + radius, z, h, -0.305, wide ? -0.041 : -0.193, wide ? dark : aluminium);
    if (i === divisions) continue;
    const u = x + w / divisions;
    f.ledge(x, u, z, z + 0.073, -0.349, -0.193, trim);
    f.ledge(x, u, h - 0.091, h, -0.384, -0.132, metal);
    if ((i + phase) % 6 < 2) {
      const bottom = z + (h - z) * [0.041, 0.303, 0.717, 0.81][(phase + i) % 4];
      f.panel(x + 0.016, u - 0.017, bottom, h - 0.074, -0.578, new M(phase % 2 ? 0x9b917e : 0x817865, 0.0218));
      f.ledge(x + 0.021, u - 0.024, bottom, bottom + 0.054, -0.613, -0.54, bronze);
    }
  }
  f.ledge(a + 0.137, b - 0.137, z + 0.269, z + 0.842, -3.52, -2.941, maple);
  f.ledge(a + 0.067, b - 0.071, z + 0.842, z + 0.914, -3.56, -2.842, light);
  f.ledge(a + 0.43, b - 0.36, h - 0.257, h - 0.188, -3.098, -2.864, lamp);
}
