// Storeys are measured against the municipal eaves, with separate schedules
// for each frontage. Numbers describe centres and clear widths as fractions of
// the frontage; the rows also carry sill and crown positions in storey units.
// c casement, s sash, t tripartite, m industrial steel, v ventlight,
// a segmental arch, r semicircle, f divided fanlight. The blinds and repairs
// are interpretations where the upper panes aren't visible in the photographs.
import {
  B,
  v,
  quad,
  panel,
  lit, ring,
  paint,
  wall,
  lights,
  ledge,
  rail,
  stile,
  tube,
  pipe,
  cream,
  stone,
  deep,
  iron,
  zinc,
  lead,
  ash,
  brass,
  satin,
  enamel,
  limestone,
  ink,
  ellipse,
  side,
  under,
  M,
  line,
} from './detail.js';

const marigold = new M(0xbc7952, 0.0215),
  clinker = new M(0x783f36, 0.0215),
  roseBrick = new M(0xc26f74, 0.0215),
  whitewash = new M(0xd1c5ab, 0.0215),
  soot = new M(0x4a4542, 0.0215),
  cedar = new M(0x855b43, 0.0218),
  putty = new M(0xebe3d5, 0.365);
function course(a, b, z, d, h, m) {
  rail(a, -d, z, b, 0.034, z + h, m);
  side(a, -d, 0.012, z, z + h, m, true);
  side(b, -d, 0.012, z, z + h, m);
}
function trimArch(x, r, k, rise, m, fine) {
  const p = (i, u, y) =>
    v(x - (r + u) * Math.cos((i * Math.PI) / 16), y, k + (rise + u) * Math.sin((i * Math.PI) / 16));
  for (let i = 0; i < 16; i++) {
    quad(p(i, 0.166, -0.085), p(i + 1, 0.166, -0.085), p(i + 1, 0.221, -0.085), p(i, 0.221, -0.085), m);
    quad(p(i, 0.221, -0.085), p(i + 1, 0.221, -0.085), p(i + 1, 0.221, 0.024), p(i, 0.221, 0.024), m);
    if (fine && i % 2 === 0)
      quad(
        p(i, 0.172, -0.089),
        p(i + 0.077, 0.172, -0.089),
        p(i + 0.077, 0.221, -0.089),
        p(i, 0.221, -0.089),
        stone,
      );
  }
}
function valance(l, r, z, t, extent, slats) {
  const h = (t - z) * extent,
    b = t - h;
  panel(l + 0.052, r - 0.052, 0.347, b, t - 0.041, slats ? ash : putty);
  panel(l + 0.044, r - 0.041, 0.33, b - 0.031, b + 0.017, slats ? cream : lead);
  if (slats)
    for (let u = t - 0.062; u > b + 0.043; u -= 0.133) panel(l + 0.052, r - 0.052, 0.338, u - 0.022, u, cream);
}
function coolingUnit(x, sill) {
  const z = sill + 0.008;
  B(x - 0.326, -0.303, z, x + 0.326, 0.146, z + 0.338, enamel);
  panel(x - 0.298, x + 0.299, -0.306, z + 0.055, z + 0.284, deep);
  for (let i = 0; i < 6; i++)
    panel(x - 0.296, x + 0.296, -0.309, z + 0.068 + i * 0.038, z + 0.084 + i * 0.038, enamel);
  B(x - 0.345, -0.261, z - 0.057, x + 0.343, 0.014, z, satin);
}
function aperture(a, b, z, t, m, trim, bed, setting, arch) {
  const [sill, crown, ...items] = setting,
    base = z + (t - z) * sill,
    head = z + (t - z) * crown;
  let prev = a;
  for (const [xFrac, w, kind, shade = 0, ac = false] of items) {
    const x = a + (b - a) * xFrac,
      r = w * (b - a) * 0.5,
      l = x - r,
      u = x + r;
    const rise =
      kind === 'a'
        ? Math.min(0.238, r * 0.361)
        : kind === 'r' || kind === 'f'
          ? Math.min(r, (head - base) * 0.422)
          : 0;
    const k = head - rise,
      paneTop = k - 0.013;
    panel(prev, l, 0, z, t, m);
    panel(l, u, 0, z, base, m);
    if (rise) {
      arch(l, u, k, rise, t, m, bed, rise > 0.275 ? 13 : 9, 0.146);
      if (t - head > 0.241) trimArch(x, r, k, rise, m, kind === 'f');
      if (kind === 'f') {
        for (const d of [-0.668, 0, 0.668]) {
          const reach = Math.sqrt(1 - d * d);
          tube(v(x, 0.036, k + 0.009), v(x + d * r, 0.036, k + rise * reach), 0.021, trim, 4);
        }
        ellipse(x, 0.021, k + 0.051, 0.167, 0.136, trim, 9);
      }
    } else {
      panel(l, u, 0, k, t, m);
      course(l - 0.088, u + 0.088, k, 0.102, 0.133, bed);
      if (kind === 'c' || kind === 's') {
        for (let i = 0; i < 5; i++) {
          const a = l - 0.071 + (i * (2 * r + 0.142)) / 5;
          panel(a, a + 0.009, -0.104, k + 0.001, k + 0.129, stone);
        }
      }
    }
    const n =
      kind === 'm'
        ? Math.max(3, Math.round((r * 2) / 0.649))
        : kind === 't'
          ? 3
          : kind === 'c' || kind === 'f' || r > 0.839
            ? 2
            : 1;
    lights(l, u, base, paneTop, n, trim, 0, 1.128);
    if (rise) panel(l, u, 0.011, k - 0.047, k + 0.048, trim);
    for (let i = 0; i <= n; i++) {
      const p = l + ((u - l) * i) / n,
        th = i === 0 || i === n ? 0.043 : kind === 'm' ? 0.018 : 0.031;
      stile(p - th, 0.031, base, p + th, 0.143, paneTop, trim);
    }
    for (const p of [base, paneTop - 0.062]) rail(l, 0.025, p, u, 0.142, p + 0.067, trim);
    const h = paneTop - base;
    if (kind === 'm') {
      for (const f of [0.235, 0.532]) panel(l, u, 0.02, base + h * f, base + h * f + 0.041, trim);
    } else if ((kind !== 'c' && kind !== 'v') || h <= 1.8) {
      const y = base + h * (kind === 'v' ? 0.746 : kind === 's' ? 0.51 : kind === 'a' ? 0.437 : 0.561);
      rail(l, 0.02, y - 0.029, u, 0.143, y + 0.032, trim);
    }
    course(l - 0.084, u + 0.084, base - 0.124, 0.166, 0.123, bed === m ? stone : bed);
    if (shade) valance(l, u, base, paneTop, Math.abs(shade), shade < 0);
    if (ac) coolingUnit(x, base);
    prev = u;
  }
  panel(prev, b, 0, z, t, m);
}
function cornice(a, b, t, m, mode) {
  if (mode === 'metal') {
    course(a, b, t - 0.139, 0.181, 0.151, zinc);
    panel(a, b, -0.189, t - 0.071, t - 0.054, iron);
    return;
  }
  const n = Math.round((b - a) / (mode === 'dental' ? 0.223 : 0.337));
  if (mode === 'brick' || mode === 'dental') {
    course(a, b, t - 0.396, 0.078, 0.069, m);
    for (let j = 0; j < n; j++) {
      const x = a + ((j + 0.5) * (b - a)) / n;
      rail(x - 0.068, -0.166, t - 0.314, x + 0.068, -0.022, t - 0.161, m);
      if (mode === 'brick') rail(x - 0.098, -0.213, t - 0.214, x + 0.098, -0.041, t - 0.121, m);
    }
  }
  course(a, b, t - 0.172, 0.217, 0.116, m);
  course(a, b, t - 0.051, 0.253, 0.092, mode === 'lime' ? limestone : lead);
}
function pier(x, z, h, w, m) {
  stile(x - w, -0.125, z, x + w, 0.019, h, m);
  for (const d of [z + 0.102, h - 0.213, h - 0.39])
    rail(x - w - 0.026, -0.179, d, x + w + 0.026, 0.011, d + 0.086, m);
}
function downpipe(x, z, h) {
  pipe(x, -0.187, z + 0.032, h - 0.081, 0.044, zinc, 7);
  for (let k = z + 0.279; k < h - 0.297; k += 1.86) B(x - 0.061, -0.243, k, x + 0.061, 0.011, k + 0.036, iron);
}

// The photographs of 350–358 show a shared bonded brick arcade.
// The restaurant at the corner has two narrow bays; the adjacent taller-
// looking arches contain a divided lunette and a bank of paired lights.
function phoBlock(q, z, h, arch) {
  const { no, start: a, end: b } = q,
    w = b - a;
  const row = {
    350: [
      wall.red,
      paint.bronze,
      [
        [0.26, 0.232, 'r', 0.18],
        [0.729, 0.225, 'r', -0.58],
      ],
      [
        [0.26, 0.217, 'r', 0.34],
        [0.729, 0.219, 'r'],
      ],
    ],
    352: [
      wall.red,
      putty,
      [[0.508, 0.687, 'f', -0.19]],
      [
        [0.295, 0.223, 'r', -0.12],
        [0.712, 0.221, 'r', 0.231, true],
      ],
    ],
    354: [
      wall.red,
      cream,
      [[0.49, 0.653, 'f']],
      [
        [0.252, 0.202, 'r', 0.46],
        [0.694, 0.213, 'r', -0.28],
      ],
    ],
    356: [
      clinker,
      putty,
      [[0.498, 0.723, 'f', -0.31]],
      [
        [0.274, 0.226, 'r'],
        [0.719, 0.233, 'r', 0.17],
      ],
    ],
    358: [
      wall.red,
      cream,
      [[0.497, 0.666, 'f', 0.266]],
      [
        [0.261, 0.206, 'r', -0.433],
        [0.697, 0.213, 'r', 0.45, true],
      ],
    ],
  }[no];
  const [m, f, low, high] = row,
    y = z + (h - z) * 0.535;
  aperture(a, b, z, y, m, f, m, [0.157, 0.881, ...low], arch);
  aperture(a, b, y, h, m, f, m, [0.118, 0.814, ...high], arch);
  for (const p of [a + 0.153, b - 0.153]) {
    pier(p, z, y, 0.142, m);
    for (const k of [y - 1.462, y - 1.338]) rail(p - 0.168, -0.211, k, p + 0.174, 0.013, k + 0.071, clinker);
  }
  if (no === '350') pier(a + w * 0.492, z, y, 0.099, m);
  else {
    const x = a + w * low[0][0],
      r = (w * low[0][1]) / 2,
      sill = z + (y - z) * 0.157;
    for (const sign of [-1, 1]) {
      const u = x + sign * r * 0.5;
      stile(u - 0.022, 0.017, sill, u + 0.024, 0.128, y - 1.551, f);
    }
  }
  course(a, b, y - 0.117, 0.143, 0.085, clinker);
  course(a, b, y + 0.043, 0.176, 0.087, stone);
  cornice(a, b, h, m, 'brick');
  if (no === '350' || no === '356') downpipe(b - 0.062, z, h);
  if (no === '352') {
    B(a + 0.172, -0.159, z - 0.072, b - 0.171, 0.083, z + 0.442, paint.indigo);
    line('NULAND REALTY INC.', (a + b) / 2, -0.171, z + 0.204, w * 0.722, 0.183, paint.ivory);
  }
}

// Vertical brick piers separating the two- and three-window runs above
// Red Lounge and its neighbours. The upper arched brickwork is continuous.
function lounge(q, z, h, arch) {
  const { no, start: a, end: b } = q,
    y = 7.181,
    m = wall.red;
  const set = {
    440: [
      [0.221, 0.189, 's', 0.26],
      [0.493, 0.191, 's', -0.52],
      [0.779, 0.193, 's', 0.17],
    ],
    442: [
      [0.31, 0.221, 's', -0.53],
      [0.671, 0.221, 's', 0.154],
    ],
    444: [
      [0.198, 0.197, 's', 0.126],
      [0.499, 0.197, 's', -0.451],
      [0.785, 0.198, 's', 0.23],
    ],
  }[no];
  aperture(a, b, z, y, m, putty, stone, [0.104, 0.817, ...set], arch);
  const top = set.map(([x, w], i) => [
    x,
    w * 0.985,
    'r',
    no === '442' ? 0.754 : no === '444' ? [0.431, -0.336, 0.149][i] : [0.26, 0.423, 0.19][i],
    no === '444' && i === 0,
  ]);
  aperture(a, b, y, h, m, cream, clinker, [0.072, 0.773, ...top], arch);
  course(a, b, y - 0.13, 0.134, 0.124, clinker);
  course(a, b, y + 0.033, 0.168, 0.081, wall.brick);
  for (const x of [a + 0.129, b - 0.131]) {
    pier(x, y, h + 0.121, 0.114, m);
    for (let i = 0; i < 4; i++)
      B(x - 0.13, -0.151, y + 0.419 + i * 0.187, x + 0.134, 0.013, y + 0.521 + i * 0.187, wall.brick);
  }
  if (no === '440') cornice(a, b, h, m, 'dental');
  else {
    course(a, b, h - 0.391, 0.057, 0.077, m);
    course(a, b, h - 0.063, 0.127, 0.108, iron);
  }
}

// The address schedules below deliberately retain changes in fenestration,
// refaced brickwork and upper tenants within a single City massing footprint.
const rows = {
  275: [
    wall.brown,
    iron,
    stone,
    'metal',
    [
      [0.134, 0.831, [0.258, 0.407, 'm', 0.229], [0.747, 0.406, 'm', -0.45]],
      [0.149, 0.842, [0.259, 0.406, 't'], [0.749, 0.406, 't', 0.162]],
      [0.186, 0.806, [0.261, 0.398, 'v', -0.39], [0.747, 0.398, 'v', -0.19]],
    ],
  ],
  '277–279': [
    wall.brown,
    paint.bronze,
    stone,
    'metal',
    [
      [0.144, 0.831, [0.183, 0.268, 'c'], [0.542, 0.291, 'v', 0.173], [0.847, 0.094, 's', -0.49]],
      [0.148, 0.842, [0.183, 0.268, 'c', -0.44], [0.542, 0.291, 'c'], [0.847, 0.094, 's', 0.162]],
      [0.187, 0.806, [0.183, 0.268, 'c'], [0.542, 0.291, 'c', -0.72], [0.847, 0.094, 's']],
    ],
  ],
  281: [
    wall.rust,
    putty,
    stone,
    'dental',
    [
      [0.107, 0.837, [0.244, 0.249, 's', 0.291], [0.692, 0.368, 'c', -0.666]],
      [0.199, 0.804, [0.241, 0.232, 'a', 0.697], [0.699, 0.222, 'a', 0.213, true]],
    ],
  ],
  283: [
    wall.ox,
    paint.bronze,
    wall.rust,
    'brick',
    [
      [0.175, 0.891, [0.508, 0.714, 'm', -0.215]],
      [0.176, 0.799, [0.151, 0.184, 'r', -0.51], [0.476, 0.184, 'r'], [0.807, 0.184, 'r', 0.182]],
    ],
  ],
  446: [
    soot,
    putty,
    ash,
    'metal',
    [
      [0.103, 0.829, [0.268, 0.346, 'c', -0.207], [0.717, 0.389, 'c', -0.407]],
      [0.132, 0.831, [0.248, 0.267, 'a', 0.162], [0.698, 0.272, 'a', -0.544]],
    ],
  ],
  448: [
    soot,
    iron,
    lead,
    'metal',
    [
      [0.116, 0.812, [0.193, 0.231, 'v', 0.21], [0.496, 0.229, 'v'], [0.796, 0.228, 'v', -0.291]],
      [0.147, 0.784, [0.187, 0.212, 'r', -0.45], [0.499, 0.224, 'r', 0.28], [0.797, 0.219, 'r', 0.15, true]],
    ],
  ],
  452: [
    whitewash,
    paint.bronze,
    stone,
    'brick',
    [
      [
        0.154,
        0.834,
        [0.143, 0.141, 's', 0.225],
        [0.386, 0.152, 'a', -0.416],
        [0.597, 0.146, 's'],
        [0.861, 0.143, 's', -0.619],
      ],
      [
        0.178,
        0.774,
        [0.138, 0.143, 'r', 0.39],
        [0.386, 0.152, 'r', -0.343],
        [0.597, 0.146, 'r', 0.214],
        [0.86, 0.142, 'r', 0.441],
      ],
    ],
  ],
  '454–456': [
    wall.brick,
    cream,
    wall.ox,
    'brick',
    [
      [0.129, 0.801, [0.207, 0.219, 'c', 0.625], [0.499, 0.218, 'c', -0.369], [0.788, 0.221, 'c', 0.362]],
      [0.189, 0.775, [0.201, 0.156, 'r', -0.43], [0.504, 0.157, 'r'], [0.79, 0.157, 'r', -0.31, true]],
    ],
  ],
  458: [
    wall.clay,
    paint.ink,
    limestone,
    'lime',
    [
      [0.211, 0.828, [0.218, 0.193, 'v', 0.281], [0.637, 0.42, 't', -0.48]],
      [0.197, 0.811, [0.236, 0.211, 'a', 0.55], [0.72, 0.197, 'a', -0.195, true]],
    ],
  ],
  460: [
    marigold,
    putty,
    clinker,
    'dental',
    [
      [0.141, 0.794, [0.284, 0.25, 's', -0.49], [0.714, 0.249, 's', 0.211]],
      [0.136, 0.769, [0.288, 0.223, 'r'], [0.714, 0.223, 'r', 0.277]],
    ],
  ],
  466: [
    wall.red,
    paint.bronze,
    wall.rust,
    'dental',
    [
      [0.088, 0.85, [0.249, 0.232, 's', -0.37, true], [0.754, 0.231, 's', 0.161]],
      [0.144, 0.77, [0.246, 0.236, 'a', 0.331], [0.749, 0.232, 'a', 0.644]],
    ],
  ],
  468: [
    clinker,
    cream,
    wall.red,
    'brick',
    [
      [0.171, 0.859, [0.312, 0.376, 'c', 0.209], [0.773, 0.204, 's', -0.362]],
      [0.169, 0.786, [0.242, 0.214, 'r', -0.218], [0.737, 0.217, 'r', 0.379, true]],
    ],
  ],
  441: [
    wall.red,
    paint.ink,
    stone,
    'metal',
    [
      [0.018, 0.851, [0.26, 0.174, 's', 0.184], [0.736, 0.178, 's', -0.38]],
      [0.179, 0.841, [0.26, 0.173, 's', 0.339], [0.736, 0.179, 's', -0.536]],
    ],
  ],
  437: [
    wall.red,
    paint.ink,
    marigold,
    'dental',
    [
      [0.021, 0.855, [0.191, 0.16, 's', 0.265], [0.615, 0.163, 's', -0.282]],
      [0.159, 0.796, [0.222, 0.195, 'r', 0.384], [0.501, 0.19, 'r', 0.36], [0.782, 0.193, 'r', -0.277]],
    ],
  ],
  435: [
    wall.brick,
    putty,
    stone,
    'lime',
    [
      [0.164, 0.801, [0.251, 0.303, 'c', 0.611], [0.745, 0.301, 'c', 0.526]],
      [0.217, 0.823, [0.253, 0.247, 'a', 0.429], [0.748, 0.247, 'a', 0.234]],
    ],
  ],
  433: [
    wall.ox,
    cream,
    clinker,
    'brick',
    [
      [0.111, 0.815, [0.479, 0.706, 't', -0.36]],
      [0.139, 0.781, [0.242, 0.233, 'r', -0.277, true], [0.738, 0.233, 'r', 0.124]],
    ],
  ],
  '425–427': [
    wall.red,
    satin,
    limestone,
    'metal',
    [[0.201, 0.811, [0.184, 0.277, 'c', -0.371], [0.534, 0.292, 't'], [0.842, 0.166, 's', 0.19, true]]],
  ],
  419: [
    wall.ox,
    iron,
    wall.ox,
    'brick',
    [[0.096, 0.774, [0.176, 0.174, 's', -0.315], [0.575, 0.442, 'c', 0.425]]],
  ],
  415: [
    wall.red,
    cedar,
    wall.brick,
    'brick',
    [
      [0.18, 0.812, [0.233, 0.248, 's', 0.209], [0.716, 0.245, 's', -0.437]],
      [0.109, 0.774, [0.212, 0.203, 'r', -0.345], [0.698, 0.211, 'r', 0.443, true]],
    ],
  ],
  413: [
    wall.warm,
    putty,
    stone,
    'dental',
    [
      [0.103, 0.876, [0.506, 0.664, 't', -0.266]],
      [0.174, 0.812, [0.287, 0.23, 'a', 0.61], [0.719, 0.232, 'a', 0.38]],
    ],
  ],
  411: [
    wall.red,
    cedar,
    limestone,
    'lime',
    [
      [0.168, 0.82, [0.254, 0.31, 'c', 0.139], [0.713, 0.31, 'c', -0.194]],
      [0.132, 0.808, [0.251, 0.269, 'a', -0.523, true], [0.716, 0.272, 'a', 0.122]],
    ],
  ],
  409: [
    wall.red,
    paint.bronze,
    limestone,
    'lime',
    [
      [0.168, 0.82, [0.254, 0.31, 'c', -0.652], [0.713, 0.31, 'c', 0.338]],
      [0.132, 0.808, [0.251, 0.269, 'a', 0.18], [0.716, 0.272, 'a', -0.231]],
    ],
  ],
  407: [
    whitewash,
    putty,
    wall.rust,
    'brick',
    [
      [0.064, 0.846, [0.197, 0.234, 's', 0.118], [0.5, 0.235, 's', 0.123], [0.807, 0.232, 's', 0.217]],
      [0.149, 0.793, [0.201, 0.182, 'r', -0.317], [0.493, 0.188, 'r', 0.213], [0.805, 0.184, 'r', -0.562]],
    ],
  ],
  405: [
    wall.honey,
    paint.bronze,
    wall.ox,
    'dental',
    [
      [0.19, 0.83, [0.237, 0.24, 's', -0.515], [0.673, 0.33, 'c', 0.231]],
      [0.12, 0.804, [0.257, 0.222, 'r', 0.431], [0.711, 0.225, 'r', -0.262]],
    ],
  ],
  403: [
    wall.brown,
    iron,
    clinker,
    'brick',
    [
      [0.105, 0.853, [0.51, 0.752, 'm', 0.132]],
      [0.129, 0.791, [0.26, 0.261, 'a', -0.512], [0.726, 0.259, 'a', 0.305, true]],
    ],
  ],
  401: [
    soot,
    iron,
    lead,
    'metal',
    [
      [0.137, 0.821, [0.211, 0.213, 's', 0.43], [0.493, 0.215, 's', -0.188], [0.788, 0.212, 's', 0.612]],
      [0.18, 0.849, [0.236, 0.268, 'c', 0.234], [0.745, 0.27, 'c', -0.515]],
    ],
  ],
  399: [
    roseBrick,
    paint.ivory,
    cream,
    'lime',
    [
      [0.202, 0.796, [0.232, 0.252, 'v', -0.314], [0.729, 0.256, 'v', 0.448]],
      [0.148, 0.809, [0.239, 0.224, 'a', 0.189], [0.737, 0.222, 'a', -0.33]],
    ],
  ],
  397: [
    wall.rust,
    cream,
    stone,
    'brick',
    [
      [0.153, 0.861, [0.182, 0.197, 'v', -0.577], [0.644, 0.447, 't', 0.267]],
      [0.137, 0.791, [0.293, 0.22, 'r', 0.223], [0.739, 0.222, 'r', 0.184, true]],
    ],
  ],
  395: [
    wall.red,
    satin,
    clinker,
    'brick',
    [
      [0.107, 0.802, [0.284, 0.297, 'c', 0.288], [0.751, 0.212, 's', -0.532]],
      [0.138, 0.791, [0.288, 0.231, 'r', -0.661], [0.741, 0.217, 'r']],
    ],
  ],
  393: [
    marigold,
    putty,
    limestone,
    'dental',
    [
      [0.124, 0.839, [0.266, 0.254, 'a', 0.157], [0.731, 0.249, 'a', -0.284]],
      [0.188, 0.773, [0.266, 0.204, 'r', -0.63, true], [0.731, 0.208, 'r', 0.159]],
    ],
  ],
  '389–391': [
    wall.brown,
    iron,
    clinker,
    'metal',
    [
      [0.095, 0.868, [0.247, 0.379, 'm', -0.206], [0.749, 0.377, 'm', 0.277]],
      [
        0.142,
        0.825,
        [0.146, 0.151, 'a', 0.19],
        [0.386, 0.145, 'a', -0.337],
        [0.613, 0.154, 'a', -0.168],
        [0.853, 0.148, 'a', 0.312],
      ],
    ],
  ],
  387: [
    wall.rust,
    paint.bronze,
    wall.ox,
    'brick',
    [
      [0.127, 0.833, [0.207, 0.207, 's', -0.415], [0.498, 0.197, 's', 0.384], [0.783, 0.196, 's', 0.187, true]],
      [0.181, 0.786, [0.256, 0.237, 'r', 0.11], [0.753, 0.237, 'r', -0.221]],
    ],
  ],
  385: [
    wall.cream,
    paint.charcoal,
    ash,
    'metal',
    [
      [0.152, 0.835, [0.479, 0.685, 'm', -0.188]],
      [0.148, 0.806, [0.26, 0.267, 'a', 0.223], [0.72, 0.267, 'a', -0.418]],
    ],
  ],
  383: [
    wall.red,
    putty,
    wall.rust,
    'dental',
    [
      [0.073, 0.789, [0.219, 0.211, 's', 0.216], [0.653, 0.399, 'c', -0.291]],
      [0.169, 0.812, [0.246, 0.222, 'r', 0.44], [0.725, 0.222, 'r', 0.115]],
    ],
  ],
  381: [
    wall.red,
    paint.bronze,
    stone,
    'dental',
    [
      [0.18, 0.816, [0.284, 0.309, 'c', -0.161], [0.735, 0.214, 's', 0.64, true]],
      [0.169, 0.812, [0.246, 0.222, 'r', 0.199], [0.725, 0.222, 'r', -0.331]],
    ],
  ],
  412: [
    wall.rust,
    cream,
    clinker,
    'brick',
    [
      [0.134, 0.861, [0.248, 0.237, 's', -0.517], [0.713, 0.262, 'c', 0.12]],
      [0.151, 0.782, [0.24, 0.201, 'r', 0.179, true], [0.719, 0.204, 'r', -0.383]],
    ],
  ],
  414: [
    whitewash,
    putty,
    limestone,
    'lime',
    [
      [0.172, 0.81, [0.17, 0.193, 's', 0.19], [0.494, 0.196, 's', -0.503], [0.811, 0.188, 's', 0.219]],
      [0.146, 0.839, [0.243, 0.229, 'a', 0.339], [0.691, 0.219, 'a', -0.287]],
    ],
  ],
  416: [
    wall.ox,
    iron,
    wall.red,
    'brick',
    [
      [0.113, 0.845, [0.249, 0.325, 'c', -0.334], [0.742, 0.315, 'c', 0.123]],
      [0.118, 0.807, [0.246, 0.251, 'r', -0.277], [0.731, 0.256, 'r', 0.118]],
    ],
  ],
  418: [
    wall.rust,
    putty,
    wall.ox,
    'brick',
    [
      [0.116, 0.829, [0.194, 0.182, 's', 0.44], [0.501, 0.188, 's', 0.33], [0.807, 0.188, 's', -0.184]],
      [0.133, 0.798, [0.194, 0.178, 'r', 0.713], [0.501, 0.178, 'r', 0.22, true], [0.807, 0.178, 'r', -0.289]],
    ],
  ],
  420: [
    wall.sand,
    paint.bronze,
    stone,
    'metal',
    [
      [0.121, 0.867, [0.499, 0.804, 'm', -0.273]],
      [0.122, 0.836, [0.216, 0.225, 'a', -0.47], [0.686, 0.317, 'c', 0.14]],
    ],
  ],
  422: [
    wall.warm,
    paint.ink,
    wall.rust,
    'dental',
    [
      [0.168, 0.808, [0.232, 0.238, 'v', 0.592], [0.687, 0.312, 'c', -0.184]],
      [0.147, 0.778, [0.235, 0.194, 'r', -0.391], [0.702, 0.213, 'r', 0.256]],
    ],
  ],
  424: [
    wall.red,
    cream,
    clinker,
    'brick',
    [
      [0.169, 0.83, [0.251, 0.263, 's', 0.132], [0.716, 0.263, 's', -0.418]],
      [0.123, 0.814, [0.251, 0.243, 'a', 0.277], [0.716, 0.243, 'a', 0.526]],
    ],
  ],
  426: [
    wall.brick,
    paint.bronze,
    limestone,
    'dental',
    [
      [0.132, 0.846, [0.283, 0.328, 'c', -0.314], [0.721, 0.271, 's', 0.247, true]],
      [0.189, 0.767, [0.18, 0.179, 'r', 0.223], [0.499, 0.179, 'r', -0.283], [0.81, 0.176, 'r', 0.44]],
    ],
  ],
  428: [
    wall.gold,
    iron,
    marigold,
    'dental',
    [
      [0.209, 0.811, [0.214, 0.217, 's', -0.22], [0.67, 0.391, 't', -0.314]],
      [0.141, 0.769, [0.263, 0.244, 'r', -0.612], [0.74, 0.234, 'r', 0.241]],
    ],
  ],
  6: [
    wall.brick,
    paint.leaf,
    limestone,
    'lime',
    [
      [0.126, 0.853, [0.485, 0.748, 'm', -0.282]],
      [0.156, 0.809, [0.277, 0.213, 'a', 0.326], [0.728, 0.222, 'a', -0.439]],
    ],
  ],
  8: [
    wall.brick,
    putty,
    wall.rust,
    'dental',
    [
      [0.208, 0.844, [0.247, 0.225, 'v', 0.196], [0.694, 0.357, 'c', 0.244]],
      [0.153, 0.783, [0.237, 0.237, 'r', -0.275, true], [0.724, 0.24, 'r', 0.197]],
    ],
  ],
  382: [
    wall.gold,
    putty,
    stone,
    'dental',
    [
      [0.148, 0.804, [0.219, 0.183, 's', -0.36], [0.644, 0.399, 'c', 0.214]],
      [0.176, 0.837, [0.277, 0.29, 'c', -0.311], [0.721, 0.284, 'c', 0.23]],
      [0.127, 0.803, [0.265, 0.236, 'a', 0.439], [0.729, 0.236, 'a', -0.173]],
    ],
  ],
  388: [
    wall.rust,
    iron,
    wall.ox,
    'metal',
    [
      [
        0.061,
        0.901,
        [0.161, 0.158, 's'],
        [0.402, 0.156, 's'],
        [0.633, 0.151, 's'],
        [0.851, 0.141, 's'],
      ],
    ],
  ],
  368: [
    wall.brown,
    paint.bronze,
    stone,
    'lime',
    [[0.179, 0.793, [0.252, 0.274, 'c', 0.387], [0.73, 0.289, 'c', -0.212]]],
  ],
  362: [wall.grey, satin, stone, 'metal', [[0.155, 0.841, [0.521, 0.742, 'm', -0.282]]]],
  '366–366A': [
    wall.grey,
    putty,
    stone,
    'metal',
    [[0.166, 0.846, [0.211, 0.232, 's', 0.448], [0.669, 0.402, 't', -0.415]]],
  ],
  359: [
    wall.red,
    iron,
    wall.ox,
    'brick',
    [
      [0.096, 0.829, [0.25, 0.259, 'c', 0.326], [0.739, 0.259, 'c', -0.416]],
      [0.136, 0.811, [0.251, 0.238, 'r', 0.278], [0.735, 0.24, 'r', -0.139]],
    ],
  ],
  351: [
    clinker,
    paint.bronze,
    stone,
    'metal',
    [
      [0.194, 0.843, [0.231, 0.247, 's', 0.357], [0.704, 0.313, 'c', -0.421]],
      [0.154, 0.839, [0.273, 0.238, 'a', -0.198], [0.736, 0.225, 'a', 0.128]],
    ],
  ],
  349: [
    wall.red,
    putty,
    wall.rust,
    'brick',
    [
      [0.107, 0.852, [0.201, 0.184, 's', 0.388], [0.499, 0.181, 's', -0.214], [0.793, 0.189, 's', 0.467]],
      [0.168, 0.782, [0.249, 0.229, 'r', -0.326], [0.704, 0.229, 'r', 0.241, true]],
    ],
  ],
  345: [
    roseBrick,
    putty,
    roseBrick,
    'metal',
    [[0.098, 0.85, [0.246, 0.194, 's', 0.39], [0.753, 0.195, 's', -0.225]]],
  ],
  339: [
    wall.ox,
    paint.ink,
    wall.red,
    'dental',
    [[0.149, 0.791, [0.247, 0.303, 'a', 0.219], [0.739, 0.292, 'a', -0.356]]],
  ],
  257: [
    wall.grey,
    iron,
    ash,
    'metal',
    [
      [0.094, 0.838, [0.254, 0.395, 'm', -0.272], [0.755, 0.396, 'm', 0.297]],
      [0.164, 0.821, [0.183, 0.225, 'c', -0.468], [0.505, 0.225, 'c', 0.11], [0.822, 0.219, 'c', -0.173]],
    ],
  ],
};
export function customBays(id, q, z, h, arch) {
  if (id === 140654) {
    phoBlock(q, z, h, arch);
    return true;
  }
  if (['440', '442', '444'].includes(q.no)) {
    lounge(q, z, h, arch);
    return true;
  }
  if(q.no==='390'){
    const a=q.start,b=q.end,w=b-a,c=(a+b)/2;
    aperture(a,b,z,h,wall.cream,iron,limestone,[.071,.848,[.524,.761,'t']],arch);
    course(a-.046,b+.036,h-.196,.243,.19,limestone);
    for(const u of [a+.253,a+.477,b-.241,b-.454]){
      B(u-.058,-.218,h-.441,u+.055,.076,h-.098,stone);
      B(u-.069,-.259,h-.301,u+.064,.061,h-.183,limestone);
    }
    const top=h+.764;
    for(const [l,r,x0,x1]of [[a-.023,c,h,top],[c,b+.036,top,h]]){
      const u=v(l,-.127,h-.026),p=v(r,-.127,h-.026),k=v(l,-.127,x0),s=v(r,-.127,x1);
      quad(u,p,s,k,wall.cream);
      quad(v(r,.439,h-.023),v(l,.439,h-.023),v(l,.439,x0),v(r,.439,x1),stone);
      quad(k,s,v(r,.442,x1),v(l,.442,x0),lead);
      tube(k,s,.109,limestone,5);
      tube(v(l,-.173,x0-.284),v(r,-.173,x1-.284),.054,stone,5);
    }
    return true;
  }
  const form = rows[q.no];
  if (!form) return false;
  const [m, f, bed, mode, levels] = form;
  const { start: a, end: b, no } = q;
  if(no==='388'){
    const w=b-a,ball=a+.633*w,word=a+.402*w,high=z+(h-z)*.651;
    for(const x of [word,ball]){
      B(x-.388,.047,high-.347,x+.388,.116,high+.34,paint.blue);
      for(const dx of [-.321,.321])pipe(x+dx,.083,high+.328,h-.266,.009,satin,4);
    }
    line('Mr.',word,.024,high,.633,.343,lit.blue,2,.012);
    ring(ball,.026,high,.303,.302,lit.blue,.023,28);
    ellipse(ball+.036,.02,high+.032,.293,.291,lit.white,20);
    line('8',ball+.038,.014,high+.032,.138,.167,ink,3);
    for(const [i,k]of Array.from('OPEN').entries())
      line(k,ball-.218+i*.143,.019,z+(h-z)*.302,.113,.159,[lit.red,lit.gold,lit.mint,lit.blue][i],2);
    for(const [u,r] of [[.161,.158],[.402,.156],[.633,.151],[.851,.141]]){
      const x=a+u*w,d=w*r/2,q=z+(h-z)*.225;
      B(x-d,.014,q,x+d,.106,q+.047,iron);
      B(x-.019,.009,z+(h-z)*.061,x+.02,.102,q+.044,iron);
    }
  }
  const cut = [z];
  const split =
    { 407: 0.483, 411: 0.519, 409: 0.519, 345: 1, 448: 0.538, 401: 0.495, 428: 0.568, 403: 0.528 }[no] || 0.512;
  if (levels.length === 2) cut.push(z + (h - z) * split);
  if (levels.length === 3) cut.push(z + (h - z) * 0.344, z + (h - z) * 0.676);
  cut.push(h);
  for (let j = 0; j < levels.length; j++) {
    aperture(a, b, cut[j], cut[j + 1], m, f, bed, levels[j], arch);
    if (j) {
      course(a, b, cut[j] - 0.129, mode === 'metal' ? 0.077 : 0.131, 0.073, mode === 'metal' ? lead : bed);
      if (mode === 'brick') course(a, b, cut[j] + 0.003, 0.093, 0.049, m);
    }
  }
  cornice(a, b, h, m, mode);
  if (
    [
      '411',
      '409',
      '413',
      '407',
      '448',
      '452',
      '454–456',
      '466',
      '468',
      '425–427',
      '428',
      '401',
      '403',
      '387',
      '349',
      '359',
      '412',
      '418',
      '426',
      '382',
    ].includes(no)
  ) {
    for (const p of [a + 0.093, b - 0.097]) pier(p, z, h - 0.142, 0.089, m);
  }
  if (['466', '452', '403', '381', '349', '382', '446', '435', '283', '420', '399', '8'].includes(no))
    downpipe(a + 0.069, z, h);
  if (no === '345') {
    for (let i = 0; i < 18; i++) {
      const u = a + 0.129 + (i * (b - a - 0.258)) / 17;
      const lift = Math.min(i, 17 - i) * 0.06;
      B(u - 0.069, -0.139, h - 0.225 + lift, u + 0.069, 0.126, h - 0.112 + lift, roseBrick);
    }
    for (const sign of [-1, 1]) {
      const x = (a + b) * 0.5,
        p = x + (b - a) * 0.5 * sign;
      const front = v(p, -0.05, h - 0.131),
        ridge = v(x, -0.05, h + 0.521);
      quad(front, ridge, v(x, -0.05, h - 0.279), v(p, -0.05, h - 0.278), roseBrick);
      tube(v(p, -0.152, h - 0.116), v(x, -0.152, h + 0.501), 0.088, lead, 4);
    }
  }
  if (no === '403') {
    B(a + 0.206, -0.113, z + 0.012, b - 0.204, 0.018, z + 0.334, ink);
    line('NAIL DIARY', (a + b) / 2, -0.118, z + 0.176, b - a - 0.65, 0.187, cream);
  }
  return true;
}

// The upper storey above the three red canvas drops on the BIA photograph.
// Short opening vents are cut into the bottom of the narrow white lights.
export function tapPhongAbove(q, z, h) {
  const { start: a, end: b } = q;
  const centres = [0.096, 0.274, 0.495, 0.718, 0.913];
  const widths = [0.105, 0.115, 0.127, 0.116, 0.104];
  const low = z + 0.319,
    high = h - 0.626;
  const m = wall.grey;
  let prev = a;
  for (const [i, s] of centres.entries()) {
    const u = a + (b - a) * s,
      w = (b - a) * widths[i];
    const l = u - w * 0.5,
      r = u + w * 0.5;
    panel(prev, l, 0, z, h, m);
    panel(l, r, 0, z, low, m);
    panel(l, r, 0, high, h, m);
    lights(l, r, low, high, 1, putty, 0, 1.467);
    for (const p of [l, r]) stile(p - 0.042, 0.027, low, p + 0.042, 0.148, high, putty);
    for (const k of [low, low + 0.806, high - 0.065]) rail(l, 0.019, k, r, 0.144, k + 0.064, putty);
    if (i === 3) {
      coolingUnit(u, low);
    } else {
      const p = low + 0.053;
      const y = i === 0 || i === 2 ? -0.113 : 0.021;
      quad(
        v(l + 0.069, y, p),
        v(r - 0.061, y, p),
        v(r - 0.061, 0.033, p + 0.063),
        v(l + 0.069, 0.033, p + 0.063),
        cream,
      );
      for (const u of [l + 0.058, r - 0.058])
        quad(
          v(u - 0.021, y, p),
          v(u + 0.022, y, p),
          v(u + 0.022, 0.036, low + 0.779),
          v(u - 0.021, 0.036, low + 0.779),
          cream,
        );
    }
    valance(l, r, low, high, [0.472, -0.136, 0.223, -0.358, 0.156][i], i === 1 || i === 3);
    course(l - 0.069, r + 0.067, low - 0.083, 0.131, 0.092, stone);
    prev = r;
  }
  panel(prev, b, 0, z, h, m);
  for (const x of [a + 0.052, b - 0.061]) downpipe(x, z, h);
  course(a, b, h - 0.229, 0.139, 0.146, ash);
  course(a, b, h - 0.089, 0.199, 0.123, zinc);
}
