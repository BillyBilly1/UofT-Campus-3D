import {
  quad,
  tri,
  M,
  metal,
  pale,
  ash,
  flat,
  letters,
  shop,
  shift,
  rod,
  segment,
  v,
  sash,
  bronze,
  light,
  porcelain,
  aluminium,
  blue,
  ice,
  clear,
  smoked,
  charcoal,
  graphite,
  storeys,
  windowRun,
  equipment,
  emitter,
} from './frame.js';
import { block } from '../../../../engine/geometry/context.js';
import { hedge } from '../design.js';
const brittle = new M(0xcfc9bc, 0.0216),
  roseMirror = new M(0xaa7887, -6),
  mulberry = new M(0x815965, 0.37),
  granite = new M(0x948677, 0.0216),
  pink = new M(0xaa725b, 0.0215),
  russet = new M(0x9f5947, 0.0215),
  champagne = new M(0xb89974, 0.44);
function britt(f, z, h, pts, id) {
  const w = f.width,
    mid = f.at(w / 2, 0);
  if (id === 139867 || (id === 139861 && z > 24)) return equipment(f, z, h);
  // The old hotel footprint is still legible below the recessed glass slab.
  if (h < 33) {
    if (w < 1.21 || (mid.x > 1412 && w < 7)) {
      f.panel(0, w, z, h, 0, brittle);
      return;
    }
    const bay = f.n.x < -0.97 && w > 37,
      n = bay ? 14 : Math.max(1, Math.round(w / 3.47));
    if (z < 0.5) {
      const x = (w * 6) / 14;
      shop(shift(f, -0.34), 0.107, 4.89, bay ? [x, w * 0.84, w * 0.118] : pts, charcoal, 1.496);
      if (bay) {
        f.ledge(x - 3.62, x + 3.62, 4.05, 4.53, -0.5, 2.71, charcoal);
        letters(f, 'THE BRITT', x, 4.13, 2.46, 0.255, 2.751, porcelain);
        emitter(f.at(x, 3.973, 1.22), 5.43, 66, 0xffead5);
      }
      f.ledge(0, w, 4.85, 5.236, -0.62, 0.22, porcelain);
      z = 5.236;
    }
    storeys(z, h, 5.236, 3.281, (a, b, i) => {
      if (b - a < 0.79) {
        f.panel(0, w, a, b, 0, brittle);
        return;
      }
      windowRun(f, 0, w, a, b - 0.421, blue, charcoal, w / (n * 3), 0.247, 0.31);
      f.ledge(0, w, b - 0.424, b, -0.41, 0.018, i === 0 || b === h ? porcelain : graphite);
    });
    for (let i = 0; i <= n; i++) {
      const x = (i * w) / n,
        r = i % 3 === 0 ? 0.309 : 0.205;
      f.ledge(x - r, x + r, 0.065, h, -0.663, 0.38, brittle);
      if (bay && i % 3 === 0) f.ledge(x - 0.062, x + 0.061, 5.25, h - 0.29, 0.321, 0.541, porcelain);
      const a = x + w / (2 * n);
      if (i < n) f.ledge(a - 0.097, a + 0.097, 5.21, h - 0.291, -0.316, 0.211, brittle);
    }
    return flat(f, h, brittle, 0.44);
  }
  const gallery = f.n.x < -0.89 || Math.abs(f.n.y) > 0.88;
  if (w < 0.71) {
    f.panel(0, w, z, h, 0, graphite);
    return;
  }
  storeys(z, h, 31.51, 3.046, (a, b, i) => {
    if (b - a < 0.386) {
      f.panel(0, w, a, b, 0, charcoal);
      return;
    }
    windowRun(f, 0, w, a + 0.187, b, smoked, graphite, 1.914, 0.233);
    const d = gallery && i % 9 !== 8 && w > 3.1 ? 1.118 : 0.196;
    f.ledge(-0.041, w + 0.041, a, a + 0.19, -0.33, d, graphite);
    if (d > 0.5) {
      f.panel(0, w, a + 0.19, a + 1.13, 1.067, blue);
      f.ledge(0, w, a + 1.11, a + 1.17, 0.987, 1.11, metal);
      for (let x = 0.05; x < w; x += 3.63) f.panel(x - 0.037, x + 0.037, a + 0.173, a + 1.148, 1.079, metal);
    }
  });
  flat(f, h, graphite);
}
function mirrored(f, z, h, pts, id) {
  const w = f.width,
    p = f.at(w / 2, 0);
  if (id === 139409) return equipment(f, Math.max(95.1, z), h, aluminium);
  const west = f.n.x < -0.94 && w > 18 && p.x < 1361;
  const rose = west || (p.x < 1373 && f.n.x < -0.53 && h > 79) || (f.n.y > 0.83 && p.x > 1387);
  if (z < 0.36) {
    const x = w * 0.576;
    shop(shift(f, -0.38), 0.121, 4.28, west ? [x] : pts, graphite, 1.64, 0x685858);
    f.ledge(-0.044, w + 0.044, 4.18, 5.06, -0.523, west ? 0.844 : 0.286, granite);
    if (west) {
      for (const j of [-1, 1]) {
        const t = x + 3.712 * j,
          c = f.at(t, 0, 3.085);
        rod(f.at(t, 0.127, 3.085), f.at(t, 4.274, 3.085), 0.172, light, 12);
        block(c.x - 0.29, c.y - 0.29, c.x + 0.29, c.y + 0.29);
        f.ledge(t - 0.96, t + 0.96, 3.746, 4.211, -0.364, 3.686, aluminium);
      }
      f.ledge(x - 4.93, x + 4.93, 4.034, 4.439, -0.152, 4.74, granite);
      f.ledge(x - 4.99, x + 4.99, 4.418, 4.522, -0.35, 4.811, metal);
      for (const side of [-1, 1]) {
        const a = x + side * 4.02,
          b = x + side * 9.27;
        const lo = f.at(a, 0.491, 3.19),
          ro = f.at(b, 0.491, 4.07),
          hi = f.at(a, 3.85, 0.53),
          ri = f.at(b, 3.85, 1.16);
        quad(lo, ro, ri, hi, ice);
        quad(hi, ri, ro, lo, ice);
        for (let i = 0; i < 4; i++) {
          const left = lo.add(ro.sub(lo).scale(i / 3)),
            right = hi.add(ri.sub(hi).scale(i / 3));
          rod(left, right, 0.053, aluminium, 5);
        }
        rod(hi, ri, 0.157, light, 6);
        f.ledge(Math.min(a, b), Math.max(a, b), 0.13, 0.52, 0.12, 4.15, granite);
      }
      emitter(f.at(x, 3.893, 2.69), 5.34, 84, 0xffeedc);
    }
    z = 5.06;
  }
  if (w < 0.34) {
    f.panel(0, w, z, h, 0, aluminium);
    return;
  }
  storeys(z, h, 5.06, 3.009, (a, b, i) => {
    const mirror = rose && (i < 4 || (h > 79 && i > 19)),
      frame = mirror ? mulberry : aluminium;
    if (b - a < 0.41) {
      f.panel(0, w, a, b, 0, frame);
      return;
    }
    windowRun(f, 0, w, a, b - 0.192, mirror ? roseMirror : blue, frame, 1.814, 0.065, mirror ? 0 : 0.222);
    f.ledge(0, w, b - 0.196, b, -0.149, mirror ? 0.025 : 0.218, frame);
    if (!mirror && w > 9.1) {
      for (let k = 0; k < 2; k++) {
        const x = w * (0.101 + k * 0.762);
        f.ledge(x - 0.47, x + 0.48, a, b, -0.075, 0.423, graphite);
        f.ledge(x - 0.084, x + 0.088, a, b, 0.316, 0.455, aluminium);
      }
    }
  });
  flat(f, h, aluminium, 0.17);
}
function garden() {
  // Sloping glass at the 1001 Bay terrace, separate from its freestanding plaque.
  const f = segment([1354.38, 128.54], [1370.71, 143.41]);
  f.ledge(0, f.width, 0, 0.631, -1, 0.382, granite);
  windowRun(f, 0, f.width, 0.614, 3.42, clear, graphite, 2.54, 0.04);
  f.ledge(0, f.width, 3.42, 4.71, -3, 0.359, granite);
  const plaque = segment([1352.98, 107.72], [1352.89, 112.18]);
  plaque.ledge(0, plaque.width, 0.164, 1.43, -0.341, 0.05, granite);
  letters(plaque, '1001 BAY', 2.21, 0.81, 3.224, 0.397, 0.075, metal);
  block(1352.84, 107.72, 1353.35, 112.18);
  for (const y of [104.45, 126.94]) {
    const b = segment([1354.27, y - 2.56], [1354.14, y + 2.56]);
    b.ledge(0, b.width, 0.068, 0.664, -3.12, 0.36, light);
    hedge(v(1355.33, y - 2.43, 0.67), v(1355.17, y + 2.43, 0.67), 0.92, 0.484, 0x466339, 8);
    block(1353.81, y - 2.56, 1357.45, y + 2.56);
  }
}
function plateMedallion(f, x, p) {
  const point = ([a, b]) => f.at(x + a, b, 4.887);
  for (let j = 0; j < p.length; j++) tri(point([0.004, 3.778]), point(p[j]), point(p[(j + 1) % p.length]), porcelain);
}
function poloTwo(f, z, h, pts, id) {
  const w = f.width,
    p = f.at(w / 2, 0);
  if (id === 139392) return equipment(f, Math.max(81.8, z), h, pink);
  if (id !== 139390) {
    const drive = f.n.y < -0.91 && p.x < 1375 && w > 7.9,
      bay = f.n.x < -0.92 && w > 22;
    const x = w * 0.52;
    if (w < 1.5 || z > 4) {
      f.panel(0, w, z, h, 0, pink);
      return;
    }
    shop(f, 0.137, 4.07, drive ? [x] : bay ? [0.174 * w, 0.72 * w] : pts, bronze);
    f.ledge(0, w, 4.02, 4.64, -0.24, 0.422, russet);
    if (drive) {
      const navy = new M(0x173c72, 0.27);
      const peak = f.at(x, 5.05, 4.862);
      tri(f.at(x + 2.926, 3.51, 4.862), f.at(x - 2.926, 3.51, 4.862), peak, navy);
      f.ledge(x - 2.92, x + 2.92, 3.16, 3.54, -0.161, 4.86, navy);
      for (const s of [-1, 1]) {
        const e = f.at(x + 2.926 * s, 3.5, 4.858),
          b = f.at(x + s * 2.926, 3.5, 0),
          c = f.at(x, 5.05, 0);
        quad(e, peak, c, b, navy);
        quad(b, c, peak, e, navy);
        const t = x + 2.82 * s;
        rod(f.at(t, 0.133, 4.697), f.at(t, 3.312, 4.697), 0.056, aluminium, 8);
        const l = x + 4.21 * s;
        f.ledge(l - 1.12, l + 1.12, 0.135, 0.762, 0.643, 4.75, pink);
        f.ledge(l - 1.16, l + 1.16, 0.739, 0.84, 0.616, 4.79, granite);
        hedge(f.at(l, 0.84, 0.88), f.at(l, 0.84, 4.53), 0.528, 0.594, 0x497039, 6);
        const v = f.at(l, 0, 2.71);
        block(v.x - 1.073, v.y - 2, v.x + 1.073, v.y + 2);
      }
      letters(f, '44 ST JOSEPH STREET', x, 3.238, 4.38, 0.179, 4.886, porcelain);
      for (const [s, z, w, h] of [
        ['THE', 4.479, 0.524, 0.121],
        ['POLO', 4.241, 0.726, 0.166],
        ['CLUB II', 4.043, 0.815, 0.121],
      ])
        letters(f, s, x, z, w, h, 4.889, porcelain);
      const crest = [
        [0.211, 3.617],
        [-0.186, 3.617],
        [-0.113, 3.816],
        [-0.091, 3.974],
        [0.218, 3.816],
        [0.22, 3.735],
        [0.113, 3.777],
      ];
      plateMedallion(f, x, crest);
      for (const t of [1.15, 2.574, 3.981, 4.794]) {
        for (const s of [-1, 1]) rod(f.at(x + 2.808 * s, 3.19, t), f.at(x, 4.487, t), 0.029, aluminium, 6);
        rod(f.at(x - 2.77, 3.171, t), f.at(x + 2.77, 3.171, t), 0.025, aluminium, 6);
      }
    }
    for (let j = 0; j < 2; j++) {
      const a = 4.64 + ((h - 4.64) * j) / 2,
        b = 4.64 + ((h - 4.64) * (j + 1)) / 2;
      windowRun(f, 0, w, a, b - 1.25, ice, champagne, 1.41, 0.22);
      f.ledge(0, w, b - 1.25, b, -0.3, 0.16, pink);
    }
    const n = Math.max(1, Math.round(w / 5.44));
    for (let i = 0; i <= n; i++) f.ledge((w * i) / n - 0.234, (w * i) / n + 0.234, 0.12, h, -0.134, 0.463, pink);
    return flat(f, h, granite);
  }
  const end = p.x < 1360 || w < 3.03;
  if (w < 0.81) {
    f.panel(0, w, z, h, 0, champagne);
    return;
  }
  const n = Math.max(1, Math.round(w / 4.261));
  storeys(z, h, 14.21, 3.08, (a, b) => {
    if (b - a < 1.29) {
      f.panel(0, w, a, b, 0, pink);
      return;
    }
    if (end) {
      windowRun(f, 0, w, a, b - 0.239, ice, champagne, 1.156, 0.02, 0.29);
      f.ledge(0, w, b - 0.239, b, -0.089, 0.11, pink);
      return;
    }
    for (let i = 0; i < n; i++) {
      const l = (i * w) / n,
        r = ((i + 1) * w) / n;
      if (i % 3 === 1) {
        sash(f, l, r, a, b, a + 0.51, b - 0.371, pink, null, {
          ratio: 0.742,
          frame: bronze,
          glass: clear,
          divisions: 2,
          transom: 0.27,
        });
      } else {
        windowRun(f, l, r, a, b - 0.438, ice, champagne, 1.27, 0.071, 0.282);
        f.ledge(l, r, b - 0.438, b, -0.126, 0.22, pink);
      }
    }
  });
  if (!end) for (let i = 0; i <= n; i++) f.ledge((i * w) / n - 0.284, (i * w) / n + 0.285, z, h, -0.181, 0.424, russet);
  flat(f, h, granite);
}
function poloOne(f, z, h, pts, id) {
  const w = f.width,
    p = f.at(w / 2, 0);
  if (id === 139386 || id === 139387) return equipment(f, Math.max(60.173, z), h, pink);
  const corners = p.x < 1363 && p.y > 275 && p.y < 286 && id === 139385;
  if (id === 139388) {
    z = Math.max(6.35, z);
    if (z > 4 && w > 3) {
      windowRun(f, 0, w, z, h - 0.55, smoked, champagne, 1.36, 0.17);
      f.ledge(0, w, z, z + 0.34, -0.37, 0.84, pink);
    } else f.panel(0, w, z, h, 0, pink);
    f.ledge(0, w, h - 0.622, h, -0.099, 0.59, russet);
    return;
  }
  if (z < 0.7) {
    const lobby = f.n.x < -0.94 && w > 9 && p.x < 1354,
      x = w * 0.42;
    shop(shift(f, -0.43), 0.121, 3.874, lobby ? [x] : pts, bronze, 1.584);
    f.ledge(0, w, 3.861, 4.389, -0.57, 0.751, porcelain);
    if (lobby) {
      f.ledge(x + 1.56, x + 3.438, 0.113, 4.19, -0.539, 0.28, graphite);
      letters(f, 'POLO CLUB', x + 2.501, 2.22, 1.427, 0.152, 0.295, porcelain);
      letters(f, '1055', x + 2.504, 1.43, 1.19, 0.206, 0.295, porcelain);
      f.ledge(x - 1.76, x + 3.787, 3.221, 3.46, -0.49, 1.463, granite);
    }
    if (id === 139389) {
      f.panel(0, w, 4.38, h, 0, pink);
      return flat(f, h, light);
    }
    z = 4.389;
  }
  const wide = w > 12;
  if (w < 0.45) {
    f.panel(0, w, z, h, 0, pink);
    return;
  }
  storeys(z, h, 4.389, 3.101, (a, b) => {
    if (b - a < 1.16) {
      f.panel(0, w, a, b, 0, pink);
      return;
    }
    if (corners) {
      windowRun(f, 0, w, a, b - 0.169, clear, champagne, 1.22, 0.038, 0.21);
      f.ledge(0, w, b - 0.169, b, -0.12, 0.189, porcelain);
    } else if (wide) {
      f.ledge(0, w, a, a + 0.553, -0.218, 0.092, pink);
      windowRun(f, 0, w, a + 0.553, b, ice, champagne, 1.253, 0.154, 0.364);
    } else
      sash(f, 0, w, a, b, a + 0.42, b - 0.54, pink, null, { ratio: 0.561, frame: bronze, divisions: 2, glass: clear });
  });
  if (wide)
    for (let i = 1; i < Math.floor(w / 5); i++) {
      const x = (w * i) / Math.floor(w / 5);
      f.ledge(x - 0.154, x + 0.154, z, h, -0.22, 0.179, pink);
    }
  flat(f, h, granite);
}
export const baySouth = [
  [
    '海湾街九五五号 · The Britt / former hotel piers and recessed balconies',
    britt,
    [
      139854, 139856, 139858, 139860, 139861, 139863, 139864, 139866, 139867, 139868, 139869, 139870, 139872, 139873,
      139874, 139875, 139876, 139877, 139878, 139879,
    ],
  ],
  [
    '海湾街一〇〇一号 · 1001 Bay / reflective terrace and garden',
    mirrored,
    [139404, 139405, 139406, 139407, 139408, 139409, 139410],
    garden,
  ],
  ['马球会二期 · Polo Club II / 44 St Joseph and 1033 Bay', poloTwo, [139390, 139391, 139392, 139393]],
  ['马球会一期 · Polo Club I / 1055 Bay', poloOne, [139385, 139386, 139387, 139388, 139389]],
];
