// West-side conversions, florists and the east-side Webster corner.
// Each address is a separate span. Split windows only where the storefront
// or a real party line interrupts the row. Clip 53, 950 to 1241 seconds.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  tri,
  span,
  place,
  rod,
  group,
  panel,
  terrace,
  plant,
  plate,
  grille,
  glazing,
  room,
  rect,
  perimeter,
  arch,
  opening,
  oriel,
  rail,
  pane,
  ash,
  iron,
  ink,
  clay,
  claret,
  bronze,
  brass,
  zinc,
  pewter,
  lead,
  stone,
  sand,
  linen,
  chalk,
  cream,
  lamp,
  emitter,
  pair,
  label,
  flowers,
  canopy,
  awning,
  fern,
  red,
  wine,
  brown,
  slate,
  oak,
  ironstone,
} from './fabric.js';
import { gable, returns } from './annex.js';
import { west, east } from './plan.js';
const blue = new M(0x28446a, 0.32),
  yellow = new M(0xe8bd41, 0.349),
  plaster = new M(0xe8ddc6, 0.0212),
  espresso = new M(0x3a2e29, 0.28),
  blackBrick = new M(0x3c3a3a, 0.0215),
  marble = new M(0x829281, 0.0216),
  petal = new M(0xd38cab, 0.304);
const fronts = {
  // sign, use, pier, fascia (null means raised letters), panes, door, letters, wall, upper bay count, trim
  82: ['', 'desk', sand, ink, 4, 2, cream, sand, 4, lead],
  84: ['', 'desk', slate, null, 4, 1, cream, slate, 3, linen],
  86: ['', 'desk', cream, null, 3, 1, ink, cream, 2, iron],
  88: ['KANDL', 'care', ink, null, 4, 1, brass, blackBrick, 3, ink],
  90: ['', 'desk', stone, null, 4, 2, ink, brown, 3, linen],
  92: ['SPQR', 'coffee', linen, ink, 3, 0, chalk, linen, 2, ink],
  '92 1/2': ['CONTINENTAL HAIR', 'desk', ink, ink, 2, 1, chalk, claret, 2, cream],
  94: ['', 'desk', blackBrick, null, 2, 1, chalk, blackBrick, 2, iron],
  96: ['POSH AND POLISH', 'care', stone, ink, 3, 0, cream, claret, 2, brown],
  98: ['INJEX', 'care', plaster, null, 3, 0, ink, clay, 2, ink],
  100: ['', 'empty', lead, null, 3, 2, cream, clay, 2, lead],
  102: ['', 'desk', clay, null, 3, 1, ink, claret, 3, linen],
  104: ['LOURO AND SONS', 'jewel', espresso, null, 4, 3, brass, clay, 3, cream],
  106: ['', 'desk', clay, null, 3, 2, cream, claret, 2, brown],
  108: ['DLK ON AVENUE', 'care', blackBrick, ink, 4, 2, cream, blackBrick, 4, ink],
  110: ['', 'empty', brickTint(), null, 3, 1, chalk, clay, 2, ink],
  112: ['', 'empty', clay, null, 3, 1, chalk, claret, 2, ink],
  114: ['', 'empty', brown, null, 3, 2, chalk, brown, 2, cream],
  118: ['', 'desk', chalk, null, 3, 2, ink, chalk, 3, ink],
  120: ['SOTTO SOTTO', 'diner', espresso, null, 4, 1, brass, clay, 2, claret],
  122: ['', 'empty', claret, null, 3, 2, cream, clay, 2, linen],
  124: ['', 'empty', stone, null, 3, 1, cream, clay, 2, iron],
  126: ["GROWER'S FLOWER MARKET & GIFTS", 'market', brown, fern, 4, 1, yellow, brown, 3, cream],
  128: ['JONG YOUNG', 'market', linen, stone, 3, 0, ink, claret, 2, linen],
  130: ["KEN'S FLOWERS", 'market', cream, chalk, 3, 2, ink, claret, 2, stone],
  132: ["YANG'S FLOWER MART", 'market', brown, wine, 3, 0, chalk, blackBrick, 3, cream],
  134: ['OSTERIA GIULIA', 'diner', ink, null, 3, 1, cream, brown, 3, cream],
  136: ['', 'empty', fern, fern, 3, 1, chalk, brown, 3, stone],
  138: ['ADRAK', 'diner', ink, espresso, 3, 2, brass, brown, 3, stone],
  140: ['', 'empty', chalk, null, 2, 1, ink, slate, 2, cream],
  142: ['SKETCHLEY CLEANERS', 'desk', lead, blue, 3, 1, chalk, brown, 2, cream],
  148: ['SUPER CONVENIENCE', 'market', linen, blue, 5, 1, chalk, clay, 3, stone],
  150: ['', 'desk', ink, null, 3, 1, plaster, ink, 2, red],
  152: ['', 'empty', ink, null, 3, 2, chalk, ink, 2, red],
  156: ['', 'desk', ash, null, 3, 0, chalk, clay, 2, linen],
  158: ['', 'desk', stone, null, 3, 1, ink, clay, 2, stone],
  131: ['5 ELEMENTS', 'coffee', bronze, oak, 3, 1, cream, brown, 3, cream],
  133: ['', 'fashion', ironstone, null, 3, 2, chalk, claret, 2, linen],
  135: ['YORKVILLE ANIMAL HOSPITAL', 'care', red, null, 2, 0, ink, clay, 3, chalk],
  137: ['JADE', 'diner', marble, null, 3, 0, brass, marble, 2, brass],
  175: ['', 'empty', plaster, null, 5, 0, ink, stone, 5, pewter],
  177: ['', 'desk', brown, null, 3, 1, chalk, clay, 2, linen],
  179: ['', 'desk', clay, null, 3, 2, cream, claret, 2, linen],
  181: ['', 'desk', linen, null, 3, 0, ink, brown, 2, sand],
  183: ['', 'desk', claret, null, 3, 2, cream, claret, 3, cream],
  185: ['', 'empty', linen, null, 3, 0, ink, sand, 2, ink],
};
function brickTint() {
  return new M(0x9e5840, 0.0215);
}
function cornice(w, t, m, modillions) {
  for (const [depth, z, h, mt] of [
    [0.114, t - 0.381, 0.176, m],
    [0.192, t - 0.187, 0.075, m],
    [0.228, t - 0.112, 0.119, lead],
    [0.293, t + 0.009, 0.047, zinc],
  ])
    B(-0.006, -depth, z, w, 0.13, z + h, mt);
  if (modillions)
    for (let x = 0.163; x < w - 0.16; x += 0.318)
      B(x - 0.054, -0.181, t - 0.358, x + 0.054, -0.086, t - 0.179, m);
}
function scaffold(w, h, net = false) {
  const n = Math.ceil(w / 2.23),
    pitch = w / n;
  const steel = new M(0x8a8c86, 0.423);
  const d = net ? -0.97 : -1.47;
  for (let i = 0; i <= n; i++) {
    const x = pitch * i;
    for (let y of [d, -0.093]) rod(v(x, y, 0.14), v(x, y, h), 0.039, steel, 6);
    for (let z = 2.95; z < h; z += 2.72) {
      rod(v(x, d, z), v(x, 0, z), 0.044, steel, 6);
      if (i < n) {
        rod(v(x, d, z - 2.46), v(x + pitch, d, z), 0.032, steel, 5);
        B(x, d, z, x + pitch, -0.062, z + 0.136, stone);
        rod(v(x, d, z - 0.99), v(x + pitch, d, z - 0.99), 0.043, steel, 6);
      }
    }
  }
  if (net) {
    B(0, d - 0.036, h - 0.739, w, -0.076, h, new M(0x679732, 0.29));
    B(0.093, d - 0.057, 0.127, w - 0.092, -0.075, 2.174, new M(0x4d4944, 0.37));
  }
}
// Pots cluster to the side of the entry, rather than blocking the doorway.
// Two-height racks and tall leaf sprays follow the silhouettes in clip 53.
const leaves = [0x39713a, 0x4a6742, 0x69823a, 0x265941].map((c) => new M(c, 0.299));
const blooms = [petal, cream, yellow, wine, new M(0xdc684d, 0.29), new M(0x9872ad, 0.3)];
function bouquet(x, y, z, h, colour, index) {
  const base = z + h * 0.38,
    r = Math.min(0.182, h * 0.23);
  rod(v(x, y, z), v(x, y, base), r * 0.68, index % 3 ? iron : bronze, 9, r);
  rod(v(x, y, base - 0.021), v(x, y, base + 0.012), r + 0.012, zinc, 10);
  rod(v(x, y, base + 0.012), v(x, y, base + 0.015), r - 0.01, ink, 10);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4 + index * 0.76,
      u = Math.cos(a),
      d = Math.sin(a);
    const origin = v(x + u * 0.067, y + d * 0.067, base);
    const tip = v(
      x + u * (0.06 + 0.016 * i),
      y + d * (0.06 + 0.016 * i),
      z + h * (0.976 - 0.027 * i + 0.062 * Math.sin(a * 3)),
    );
    rod(origin, tip, 0.008, leaves[i % 4], 4);
    const mid = origin.add(tip.sub(origin).scale(0.49));
    quad(
      origin,
      mid.add(v(-d * 0.051, u * 0.051, 0)),
      mid.add(v(u * 0.117, d * 0.117, h * 0.23)),
      mid.add(v(d * 0.051, -u * 0.051, 0)),
      leaves[(i + index) % 4],
    );
    if (i === 9 || colour < 0) continue;
    const c = blooms[i === 3 ? (colour + 1) % 6 : colour];
    const size = 0.046 + 0.012 * Math.cos(i + index);
    const centre = tip.add(v(u * 0.014, d * 0.014, 0.041));
    rod(tip, centre, 0.016, c, 6, size);
    for (let k = 0; k < 5; k++) {
      const b = a + k * 1.257;
      const pt = (t) => centre.add(v(Math.cos(t) * size, Math.sin(t) * size, 0));
      quad(
        centre,
        pt(b - 0.629),
        centre.add(v(Math.cos(b) * size * 1.3, Math.sin(b) * size * 1.3, 0.028)),
        pt(b + 0.629),
        c,
      );
    }
    rod(centre, centre.add(Z.scale(0.013)), 0.012, yellow, 5);
  }
}
function flowersOutside(w, addr) {
  const racks =
    addr === '126'
      ? [
          [0.22, 1.95, 0.37],
          [4.05, w - 0.24, 0.56],
        ]
      : addr === '128'
        ? [[2.39, w - 0.17, 0.298]]
        : [
            [2.38, 4.02, 0.38],
            [4.14, w - 0.21, 0.603],
          ];
  let j = Number(addr);
  for (const [a, b, z] of racks) {
    for (const x of [a + 0.056, b - 0.056])
      for (const y of [-0.74, -0.24]) B(x - 0.027, y - 0.028, 0.163, x + 0.027, y + 0.028, z, iron);
    for (let k = 0; k < 5; k++) B(a, -0.828 + k * 0.135, z - 0.047, b, -0.702 + k * 0.135, z, oak);
    for (let x = a + 0.221; x < b - 0.149; x += 0.43) {
      const h = [0.736, 0.562, 0.948, 0.871, 0.49, 0.643, 0.61][j % 7];
      bouquet(x, -0.389 + 0.077 * Math.sin(j * 3.67), z, h, [1, 1, 4, 4, 2, -1, 3, 0, 0, 5][j % 10], j);
      if (j % 3 !== 1) bouquet(x - 0.071, -0.707, z, h * 0.62, j % 2 ? 3 : 0, j + 3);
      j++;
    }
  }
  awning(0.21, w - 0.21, 0, 2.591, addr === '132' ? 0.79 : 1.141, addr === '132' ? ink : linen);
  if (addr === '132') {
    const q = w - 0.647;
    for (let k = 0; k < 10; k++) {
      const p = (a) => v(q + 0.307 * Math.cos(a), -0.216, 3.17 + 0.252 * Math.sin(a));
      tri(v(q, -0.223, 3.17), p(k * 0.628), p(k * 0.628 + 0.44), k % 2 ? red : fern);
    }
    rod(v(q, -0.223, 3.17), v(q, -0.241, 3.17), 0.061, yellow, 8);
  }
}
function shopfront(addr, w, t, style) {
  const [name, kind, piers, sign, n, entry, col, m, k, trim] = fronts[addr];
  const shopTop = style === 'studios' ? 3.99 : t < 7 ? 3.337 : style === 'stone' ? 3.95 : 3.557;
  room(
    0,
    w,
    shopTop,
    name,
    kind,
    piers,
    sign,
    n,
    entry,
    col,
    0,
    name.length > 15 ? 0.254 : 0.357,
    addr === '134' || addr === '138' ? 1.115 : 0,
  );
  const old = [
    'buff',
    'gable',
    'pearl',
    'slate',
    'porch',
    'dormer',
    'attic',
    'ivy',
    'rose',
    'double',
    'hip',
    'plum',
    'charcoal',
    'loft',
    'convenience',
    'safe',
    'cleaner',
    'bay',
    'sand',
    'site',
  ].includes(style);
  const h = old ? Math.max(shopTop + 2.31, t - 1.56) : t;
  const levels = (t >= 8.8 && !old) || t >= 10 ? 2 : 1;
  if (style === 'white' || style === 'black') {
    pane(0.3, w - 0.3, shopTop, h - 0.38, 3, ink);
    for (let a of [0, w - 0.3]) B(a, -0.083, shopTop, a + 0.3, 0.22, h, m);
    for (let j = 0; j < 3; j++)
      B(0.12, -0.217, h - 0.381 + j * 0.075, w - 0.12, 0.085, h - 0.328 + j * 0.075, trim);
    panel(0.3, w - 0.3, 0, h - 0.38, h, m);
  } else
    for (let j = 0; j < levels; j++) {
      const dy = (h - shopTop) / levels,
        lo = shopTop + dy * j,
        hi = lo + dy;
      const count = style === 'double' && j === 0 ? 4 : k;
      for (let i = 0; i < count; i++) {
        const width = w / count,
          x = width * (i + 0.5),
          a = width * i,
          b = a + width;
        const florist = addr === '128' || addr === '130';
        const radius =
            width *
            (florist
              ? 0.243
              : addr === '132'
                ? 0.205
                : addr === '134'
                  ? 0.261
                  : style === 'studios'
                    ? 0.282
                    : old
                      ? 0.263
                      : 0.309),
          sill = lo + dy * (florist ? 0.139 : addr === '132' ? 0.216 : 0.183),
          head = hi - dy * (florist ? 0.19 : 0.223);
        const curved =
          old &&
          (style === 'ivy' || style === 'double' || style === 'hip' || style === 'buff' || style === 'attic');
        panel(a, x - radius, 0, lo, hi, m);
        panel(x + radius, b, 0, lo, hi, m);
        panel(x - radius, x + radius, 0, lo, sill, m);
        if (curved) opening(x, 0, sill, head, radius * 2, hi, m, trim, true, 2, i + 5);
        else {
          pane(
            x - radius,
            x + radius,
            sill,
            head,
            i === 0 && style === 'bay' ? 3 : addr === '132' || addr === '134' ? 1 : 2,
            florist ? bronze : trim,
            0,
            j + 2 + i,
            1.39,
            florist ? (j ? 0.36 : 0.29) : addr === '132' ? 0.61 : 0.495,
          );
          panel(x - radius, x + radius, 0, head, hi, m);
          B(x - radius - 0.085, -0.141, sill - 0.123, x + radius + 0.085, 0.17, sill, trim);
          B(x - radius - 0.062, -0.072, head, x + radius + 0.062, 0.046, head + 0.149, old ? m : stone);
        }
        if (florist || addr === '132' || addr === '134') {
          for (const end of pair) {
            const edge = x + end * radius;
            B(edge - 0.042, -0.036, sill, edge + 0.042, 0.094, head, florist ? bronze : trim);
          }
          if (florist || addr === '132') {
            const drop = 0.14 + 0.097 * ((i * 7 + j + Number(addr)) % 4);
            panel(x - radius + 0.07, x + radius - 0.07, 0.225, head - drop, head, linen);
            for (let h = head - drop; h < head; h += 0.063)
              B(x - radius + 0.079, 0.198, h, x + radius - 0.079, 0.224, h + 0.017, stone);
          }
        }
        if (old && style !== 'black')
          for (let t = 0; t < 6; t++) {
            const u = x - radius + ((2 * radius) / 6) * t;
            B(u, -0.112, head + 0.016, u + radius / 3 - 0.013, -0.058, head + 0.166, trim);
          }
        if (['market', 'blooms', 'brick', 'adrak', 'osteria'].includes(style) && i === 0) {
          B(0.033, -0.163, lo, 0.223, 0.118, hi, m);
          for (let z = lo + 0.127; z < hi; z += 0.228) B(0.027, -0.174, z, 0.215, -0.132, z + 0.061, clay);
        }
      }
    }
  if (old) {
    gable(
      w * (style === 'double' ? 0.638 : 0.5),
      w * (style === 'double' ? 0.622 : 0.933),
      h,
      Math.min(w * 0.44, Math.max(1.71, t - h + 0.792)),
      m,
      trim,
      4.811,
      style !== 'safe',
    );
    if (style === 'hip' || style === 'ivy' || style === 'buff') {
      const x = 0.34;
      B(x, 0.83, h, x + 0.467, 1.36, h + 2.67, m);
      B(x - 0.071, 0.77, h + 2.64, x + 0.541, 1.44, h + 2.78, stone);
    }
  } else cornice(w, h, m, style === 'market' || style === 'brick' || style === 'blooms');
  if (['126', '128', '132'].includes(addr)) flowersOutside(w, addr);
  if (addr === '132' || addr === '128' || addr === '130') {
    const a = addr === '130' ? 0.27 : 2.27;
    B(a, 0.304, 0.19, a + 3.64, 0.743, 0.506, bronze);
    for (let j = 0; j < 7; j++)
      bouquet(a + 0.277 + j * 0.513, 0.513, 0.51, 0.641 + 0.262 * Math.sin(j * 2), (Number(addr) + j) % 6, j);
  }
  if (addr === '126') {
    rod(v(0.487, -0.207, 3.133), v(0.487, -0.244, 3.133), 0.213, yellow, 14);
    label('126', 0.489, -0.257, 3.058, 0.344, 0.147, ink);
    for (let j = 0; j < 11; j++)
      flowers(0.46 + j * 0.593, 0.324, 0.917 + (j % 4) * 0.071, j % 2 ? yellow : petal);
  }
  if (addr === '128' || addr === '130') {
    for (let j = 0; j < 2; j++) {
      const x = (w * (j + 0.5)) / 2,
        r = w * 0.153;
      // Recessed diamond brickwork under segmental caps in the City's
      // heritage photograph, p.10. The glass itself is rectangular.
      for (let k = 0; k < 18; k++) {
        const a = (Math.PI * k) / 18,
          b = (Math.PI * (k + 1)) / 18;
        const p = (u, d) => v(x + Math.cos(u) * d, -0.114, h - 0.951 + Math.sin(u) * d * 0.744);
        quad(p(a, r), p(a, r + 0.127), p(b, r + 0.127), p(b, r), k % 2 ? brown : clay);
      }
      for (let k = 0; k < 2; k++) {
        const u = x + (k - 0.5) * 0.37;
        rod(v(u - 0.182, -0.098, h - 0.493), v(u, -0.098, h - 0.331), 0.015, linen, 4);
        rod(v(u, -0.098, h - 0.331), v(u + 0.182, -0.098, h - 0.493), 0.015, linen, 4);
      }
    }
    for (let z = 3.56; z < h - 0.168; z += 0.375) {
      B(0.013, -0.186, z, 0.311, 0.12, z + 0.366, stone);
      B(w - 0.26, -0.171, z, w - 0.013, 0.12, z + 0.366, stone);
    }
  }
  if (style === 'brick' || style === 'blooms' || style === 'adrak' || style === 'osteria') {
    for (let j = 0; j < 24; j++)
      B((j * w) / 24, -0.195, h - 0.334, ((j + 0.52) * w) / 24, 0.01, h - 0.283, brown);
    for (let z of [shopTop + 0.137, h - 0.576])
      for (let j = 0; j < 21; j++)
        B((j * w) / 21, -0.061, z, ((j + 0.959) * w) / 21, 0.011, z + 0.123, j % 2 ? clay : claret);
  }
  if (old) {
    const x = w - 0.154;
    rod(v(x, -0.168, 0.17), v(x, -0.168, h - 0.13), 0.051, lead, 7);
    for (let z = 0.38; z < h - 0.121; z += 1.616) B(x - 0.071, -0.236, z, x + 0.071, 0.017, z + 0.063, ink);
    for (let z = shopTop; z < h - 0.32; z += 0.277) {
      const u = Math.round(z / 0.277) % 2 ? 0.265 : 0.411;
      B(0.027, -0.063, z, u, 0.051, z + 0.252, m);
    }
  }
  if (style === 'site') scaffold(w - 0.032, h + 0.369, addr === '124');
  if (addr === '148') {
    B(0.02, -0.135, 2.92, w * 0.49, 0.16, 3.452, blue);
    rod(v(2.52, -0.205, 3.53), v(2.52, -0.241, 3.53), 0.426, red, 16);
    label('SUPER', 2.53, -0.253, 3.447, 1.03, 0.146);
  }
  if (addr === '88') {
    awning(0.25, w - 0.25, 0, 3.784, 0.777, ink);
    label('SUSHI MASAKI SAITO', w * 0.5, -0.211, shopTop + 0.304, 4.03, 0.166, brass);
  }
  if (addr === '120' || addr === '92' || addr === '131') {
    awning(0.23, w - 0.237, 0, 2.873, 1.029, addr === '120' ? wine : espresso);
    flowers(0.346, -0.41, 1.21);
    flowers(w - 0.4, -0.433, 0.971);
  }
  if (addr === '131') {
    for (const x of [0.99, 2.42]) {
      rod(v(x, -1.42, 0.198), v(x, -1.42, 0.911), 0.051, ink, 6);
      rod(v(x, -1.42, 0.911), v(x, -1.42, 0.968), 0.43, bronze, 12);
      B(x - 0.272, -0.871, 0.326, x + 0.299, -0.516, 0.596, iron);
    }
    rail(0.14, 3.6, -1.921, 0.214, 0.81, iron, false);
  }
  if (addr === '134' || addr === '138') {
    bouquet(0.36, -0.403, 0.187, 1.094, addr === '134' ? 3 : 1, 7);
    canopy(0.17, w - 0.18, 0, 2.792, 0.99, ink);
  }
  if (addr === '140') {
    tri(v(0.012, -0.221, 3.417), v(w - 0.02, -0.221, 3.417), v(w / 2, -0.221, 4.63), chalk);
    for (const q of [0, w]) rod(v(q, -0.233, 3.424), v(w / 2, -0.233, 4.64), 0.087, cream, 5);
  }
  if (addr === '94') {
    for (let j = -4; j <= 4; j++)
      rod(
        v(w * 0.5, -0.125, 0.69),
        v(w * 0.5 + j * 0.182, -0.136, 1.99 - Math.abs(j) * 0.071),
        0.026,
        cream,
        6,
      );
  }
  if (addr === '175') {
    for (let j = 0; j <= 5; j++)
      B(0.125 + (j * (w - 0.38)) / 5, -0.164, shopTop, 0.26 + (j * (w - 0.38)) / 5, 0.081, t, pewter);
  }
  if (addr === '150' || addr === '152') label(addr, w * 0.5, -0.173, 1.628, 0.77, 0.179, cream);
  if (style === 'studios') canopy(0.391, w * 0.43, 0, 3.17, 0.932, ink);
  if (!name && style !== 'site')
    label(addr === '92 1/2' ? '92' : addr, 0.093, -0.104, 1.468, 0.166, 0.063, cream);
  return h;
}
export function rows() {
  for (const [side, sites] of [
    [1, west],
    [-1, east],
  ])
    for (const [i, [oid, address, x, y, t, r, h, style]] of sites.entries()) {
      const [name, , , , , , , m] = fronts[address];
      group('林荫大道 ' + address + ' 号 · ' + address + ' Avenue Road' + (name ? ' / ' + name : ''));
      const width = t - y,
        depth = Math.abs(r - x);
      place(v(x, side === 1 ? y : t), Y.scale(side), () => {
        const eave = shopfront(address, width, h, style);
        const points = rect(0, 0, width, depth);
        // Step down the coach houses behind the Victorian street range.
        const stepped = depth > 19.7 && style !== 'stone',
          d = stepped ? Math.min(depth * 0.68, 16.32) : depth;
        const rearHeight = stepped ? Math.min(eave - 0.879, 5.257) : eave;
        for (const edge of pair) {
          const q = edge < 0 ? 0 : width;
          const j = i + edge * side,
            neighbour = sites[j];
          const party = neighbour && Math.abs(edge * side > 0 ? neighbour[3] - t : y - neighbour[4]) < 0.166;
          place(v(q, edge < 0 ? depth : 0), Y.scale(edge), () => {
            const a = edge < 0 ? depth - d : 0,
              b = edge < 0 ? depth : d;
            if (party) panel(a, b, 0.005, 0.08, eave, m);
            else
              span([a, 0], [b, 0], (w) => {
                if (address === '148' && edge < 0) {
                  room(0, w, 3.45, 'AVENUE DINER', 'diner', m, wine, 6, 2);
                  returns(w, 3.45, eave, 1, m, 6);
                  awning(0.16, w - 0.16, 0, 2.661, 0.994, wine);
                } else if (address === '142' && edge > 0) {
                  room(0, w, 3.26, 'SKETCHLEY', 'desk', m, blue, 6, 3);
                  returns(w, 3.26, eave, 1, m, 5);
                } else returns(w, 0.12, eave, eave > 8.79 ? 3 : 2, m);
              });
            if (stepped) panel(edge < 0 ? 0 : d, edge < 0 ? depth - d : depth, 0.009, 0.08, rearHeight, m);
          });
        }
        if (stepped) {
          span([width, d], [0, d], (w) =>
            returns(w, rearHeight, eave, 1, m, Math.max(1, Math.round(w / 3.54))),
          );
          terrace(rect(0, d, width, depth), rearHeight, lead);
        }
        span([width, depth], [0, depth], (w) => returns(w, 0.08, rearHeight, 2, m));
        terrace(rect(0, 0, width, d), eave, lead);
        if (style !== 'site') {
          const x = width * 0.257;
          plant(x, d * 0.63, eave, Math.min(width * 0.464, 2.431), 1.58, 0.552 + (oid % 4) * 0.11, ironstone);
          rod(v(width - 0.61, d * 0.81, eave), v(width - 0.61, d * 0.81, eave + 1.24), 0.108, zinc, 8);
          rod(v(width - 0.61, d * 0.81, eave + 1.173), v(width - 0.61, d * 0.81, eave + 1.29), 0.18, iron, 8);
        }
      });
    }
}
export { scaffold };
