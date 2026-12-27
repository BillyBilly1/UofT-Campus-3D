// Hart House quadrangle. The west oriels and south study windows are
// different families: compare U of T Student Life DSCF3448 and DSCF3449
// with EVOQ's DSC05221 and the 1924 Architectural Forum plates 4 and 5.
// Use Front coordinates: positive depth projects towards the grass.
import { M, quad, rod, pair, shift, reveal, metal } from '../park-east/common.js';
import { Dice } from '../design.js';

const edge = new M(0xb7ab96, 0.0212),
  old = new M(0x928676, 0.0212),
  warm = new M(0xc7bba5, 0.0212),
  dressed = new M(0x786e63, 0.0212),
  mortar = new M(0x948a7c, 0.0216),
  copper = new M(0x628c81, 0.34),
  iron = new M(0x332e2a, 0.32),
  bronze = new M(0x605140, 0.41),
  timber = new M(0x644733, 0.0218),
  plaque = new M(0x353630, 0.41),
  liner = new M(0x75695a, 0.23),
  glassLight = new M(0xffe8bf, 1.21);

// Narrow split courses, lighter recessed mortar, occasional deep headers.
// Build only between windows, so no backing passes behind an oriel.
function blocks(f, l, r, lo, hi, d = 0) {
  if (r - l < 0.006 || hi - lo < 0.006) return;
  f.panel(l, r, lo, hi, d, mortar);
  const dice = new Dice(Math.round(4032 + l * 6421 + 467 * lo + 81 * r));
  for (let z = lo; z < hi - 0.04;) {
    let t = Math.min(z + dice.pick([0.146, 0.157, 0.209, 0.23, 0.271]), hi);
    if (t > hi - 0.109) t = hi;
    for (let x = l; x < r - 0.05;) {
      let end = x + dice.sample(0.304, 0.789);
      if (end > r - 0.153) end = r;
      const h = d + dice.sample(0.011, 0.043);
      const m = new M(dice.tint(dice.pick([0x6b6661, 0x736d68, 0x6b645b, 0x5e5b57]), 0.127), 0.0212);
      f.panel(x + 0.006, end - 0.006, z + 0.006, t - 0.006, h, m);
      if (h - d > 0.028) {
        const a = f.at(x + 0.006, z + 0.006, h), b = f.at(end - 0.006, z + 0.006, h);
        const back = f.n.scale(d - h);
        quad(a, b, b.add(back), a.add(back), dressed);
        const p = f.at(x + 0.006, t - 0.006, h);
        quad(a, a.add(back), p.add(back), p, m);
      }
      x = end;
    }
    z = t;
  }
}

function hood(f, a, b, z, deep) {
  const d = deep ? 0.247 : 0.154;
  f.ledge(a - 0.178, b + 0.178, z, z + 0.104, -0.084, d - 0.077, old);
  f.ledge(a - 0.207, b + 0.207, z + 0.098, z + 0.178, -0.047, d, edge);
  f.ledge(a - 0.238, b + 0.238, z + 0.173, z + 0.22, 0.041, d + 0.012, dressed);
  for (const x of [a - 0.168, b + 0.168]) {
    f.ledge(x - 0.052, x + 0.052, z - 0.267, z + 0.136, 0.018, d, old);
    f.ledge(x - 0.078, x + 0.078, z - 0.291, z - 0.226, 0.029, d + 0.057, edge);
  }
}

// The bronze grid remains behind the carved stone. The three cusps fit
// within each light; the bottom row has a single low segmental arch.
function tracery(f, c, z, r, triple) {
  const count = triple ? 3 : 1;
  for (let j = 0; j < count; j++) {
    const q = c - r + (j + 0.5) * 2 * r / count;
    const h = triple && j !== 1 ? 0.087 : 0.143;
    const p = i => f.at(q + r * Math.cos(i * Math.PI / 6) / count, z + h * Math.sin(i * Math.PI / 6), -0.048);
    for (let i = 0; i < 6; i++) {
      const a = p(i), b = p(i + 1);
      const left = q + r * Math.cos((i + 1) * Math.PI / 6) / count;
      const right = q + r * Math.cos(i * Math.PI / 6) / count;
      quad(a, b, f.at(left, z + 0.177, -0.048), f.at(right, z + 0.177, -0.048), triple ? old : bronze);
      quad(b, a, a.add(f.n.scale(-0.087)), b.add(f.n.scale(-0.087)), bronze);
    }
  }
}

function light(f, c, w, lo, hi, n, mode) {
  const pitch = w / n, a = c - w / 2, b = c + w / 2;
  const attic = mode === 'attic', fleur = mode === 'oriel';
  const depth = fleur ? 2.143 : attic ? 1.043 : 1.507;
  reveal(f, a, b, lo, hi, { plane: -0.213, depth, divisions: n, frame: bronze, blind: false, tint: 0x49423a });
  // Lining, rail and individual lights inside the study rooms.
  f.ledge(a, b, lo + 0.103, lo + 0.176, -depth, -depth * 0.571, timber);
  if (!attic) {
    f.ledge(a, b, hi - 0.192, hi - 0.122, -depth, -0.587, liner);
    f.ledge(c - w * 0.284, c + w * 0.284, hi - 0.226, hi - 0.175, -1.038, -0.894, glassLight);
  }
  for (const s of pair) {
    const x = c + s * (w / 2 + 0.064);
    f.ledge(x - 0.078, x + 0.078, lo - 0.089, hi + 0.098, -0.209, 0.102, edge);
    const count = Math.ceil((hi - lo) / 0.404);
    for (let i = 0; i < count; i++) {
      const z = lo + i * (hi - lo) / count;
      const len = i % 2 ? 0.081 : 0.112;
      const u = x + s * len * 0.5;
      f.ledge(u - len, u + len, z + 0.005, z + (hi - lo) / count - 0.007, -0.024, 0.11, i % 2 ? old : edge);
    }
  }
  for (let i = 0; i < n; i++) {
    const x = a + pitch * (i + 0.5), half = pitch * 0.5 - 0.052;
    if (i) {
      const u = x - pitch / 2;
      f.ledge(u - 0.055, u + 0.055, lo, hi, -0.191, 0.014, old);
      f.ledge(u - 0.031, u + 0.031, lo, hi, 0.002, 0.058, edge);
    }
    for (let k = 1; k < 4; k++) {
      const t = x - half + k * half / 2;
      f.panel(t - 0.008, t + 0.008, lo, hi - 0.054, -0.147, iron);
    }
    for (let z = lo + 0.221; z < hi - 0.091; z += 0.219)
      f.panel(x - half, x + half, z, z + 0.014, -0.149, iron);
    tracery(f, x, hi - 0.166, half + 0.006, fleur);
  }
  if (!attic) {
    const t = lo + (hi - lo) * (fleur ? 0.63 : 0.652);
    f.ledge(a, b, t, t + 0.074, -0.184, 0.034, fleur ? edge : bronze);
    f.ledge(a, b, t - 0.032, t + 0.002, -0.14, 0.056, dressed);
  }
  f.ledge(a - 0.153, b + 0.153, lo - 0.122, lo + 0.021, -0.19, 0.189, edge);
  f.ledge(a - 0.137, b + 0.137, lo - 0.178, lo - 0.121, -0.017, 0.134, dressed);
  hood(f, a, b, hi, !attic);
}

export function studyBay(f, l, r, z, h, lo, hi, n, width, mode = 'study') {
  const c = (l + r) / 2;
  const a = c - width / 2, b = c + width / 2;
  blocks(f, l, a, z, h);
  blocks(f, b, r, z, h);
  if (mode === 'basement') {
    // Small paired panes beneath the outer casements, inside the existing
    // area rail. The heads sit below the projecting ground-floor sills.
    blocks(f, a, b, z, 0.19);
    blocks(f, a, b, 0.649, lo);
    reveal(f, a, b, 0.19, 0.649, { plane: -0.24, depth: 1.145, divisions: 2, frame: iron, blind: false });
    for (const u of [a, c, b]) f.ledge(u - 0.052, u + 0.052, 0.173, 0.653, -0.229, 0.052, edge);
    f.ledge(a - 0.11, b + 0.11, 0.632, 0.755, -0.223, 0.09, old);
  } else blocks(f, a, b, z, lo);
  blocks(f, a, b, hi, h);
  light(f, c, width, lo, hi, n, mode);
}

export function orielBay(f, l, r, z, h, west, centre = false) {
  const c = (l + r) / 2, half = west ? 1.119 : 0.998;
  const d = west ? 0.689 : 0.768;
  const lo = west ? 5.343 : 5.003, hi = west ? 7.974 : 7.266;
  const top = hi + (west ? 1.327 : 1.044);
  const g = shift(f, d);
  const a = c - half, b = c + half;
  if (centre) {
    studyBay(f, l, a, z, h, lo, hi, 1, 0.768, 'oriel');
    studyBay(f, b, r, z, h, lo, hi, 1, 0.768, 'oriel');
  } else {
    blocks(f, l, a, z, h);
    blocks(f, b, r, z, h);
  }
  blocks(f, a, b, z, lo);
  blocks(f, a, b, hi, h);
  for (const s of pair) {
    const x = c + s * half;
    f.ledge(x - 0.084, x + 0.084, lo - 0.376, top - 0.013, -0.095, d + 0.081, edge);
    const y = c + s * (half - 0.133);
    g.ledge(y - 0.077, y + 0.077, lo - 0.197, hi + 0.197, -0.21, 0.051, dressed);
    // Corner quoins alternate with darker stone on the flat spandrel.
    for (let i = 0; i < 3; i++)
      g.ledge(y - 0.092, y + 0.092, hi + 0.21 + i * 0.25, hi + 0.447 + i * 0.25, -0.118, 0.079, i % 2 ? edge : warm);
  }
  // The recess behind the three lights remains open into the room.
  light(g, c, half * 2 - 0.394, lo, hi, 3, 'oriel');
  // The west oriels have pale dressed panels below green sheet-metal
  // copings. The two south ones keep their shorter split-stone spandrel.
  if (west) {
    g.panel(a, b, hi, top, 0, old);
    for (let i = 0; i < 3; i++) {
      const x = c + (i - 1) * 0.61;
      g.ledge(x - 0.3, x + 0.3, hi + 0.206, top - 0.095, -0.083, 0.052, edge);
      for (const h of [hi + 0.393, top - 0.256]) {
        const p = j => g.at(x + 0.179 * Math.cos(j * Math.PI / 2), h + 0.107 * Math.sin(j * Math.PI / 2), 0.074);
        for (let j = 0; j < 4; j++) rod(p(j), p(j + 1), 0.031, old, 5);
      }
    }
  } else blocks(g, a, b, hi, top);
  blocks(g, a, b, lo - 0.424, lo);
  f.ledge(a, b, top - 0.118, top, -0.086, d + 0.102, old);
  f.ledge(a - 0.071, b + 0.071, top, top + 0.094, -0.068, d + 0.172, copper);
  f.ledge(a - 0.032, b + 0.032, hi + 0.138, hi + 0.234, -0.077, d + 0.11, edge);
  for (let j = 0; j < 5; j++) {
    const width = half - 0.333 + j * 0.108;
    const t = lo - 0.911 + j * 0.109;
    f.ledge(c - width, c + width, t, t + 0.111, -0.118, d * (0.39 + j * 0.19), j % 2 ? old : edge);
  }
  for (let j = -4; j <= 4; j++) {
    const u = c + j * 0.221;
    f.ledge(u - 0.054, u + 0.054, lo - 0.574, lo - 0.441, 0.125, d + 0.159, dressed);
  }
  if (centre) g.ledge(c - 0.735, c + 0.735, lo - 0.357, lo - 0.138, 0.013, 0.074, plaque);
}

export function westArch(f) {
  const c = f.width / 2;
  for (const s of pair) {
    const x0 = c + s * 1.96, x1 = c + s * 2.874;
    blocks(f, Math.min(x0, x1), Math.max(x0, x1), 0.178, 4.707, 0.002);
    for (let i = 0; i < 4; i++) {
      const d = 0.056 - 0.136 * i, radius = 1.813 - 0.059 * i;
      const p = k => {
        const t = Math.cos(Math.PI * k / 24);
        return f.at(c + s * radius * t, 2.168 + (2.098 - i * 0.057) * Math.sqrt(1 - t) * (1 + 0.196 * t), d);
      };
      for (let k = 0; k < 12; k++) rod(p(k), p(k + 1), 0.052, i % 2 ? old : edge, 7);
      rod(f.at(c + s * radius, 0.179, d), p(0), 0.052, edge, 7);
    }
    // Bronze closer and rail brackets terminate against the glazing.
    const x = c + s * 0.104;
    for (const z of [1.031, 1.599]) rod(f.at(x, z, -0.296), f.at(x, z, -0.482), 0.025, bronze, 6);
    f.ledge(c + s * 1.27 - 0.196, c + s * 1.27 + 0.196, 1.953, 2.026, -0.482, -0.379, metal);
    for (const t of [c + s * 0.89, c + s * 1.697])
      f.ledge(t - 0.039, t + 0.039, 0.171, 2.186, -0.414, -0.376, warm);
  }
  f.ledge(c - 1.706, c + 1.706, 2.134, 2.229, -0.423, -0.341, edge);
  // The gallery's two continuous rows of wall trim are seen behind the door.
  for (const s of pair) {
    const x = c + 1.53 * s;
    for (const z of [0.344, 3.407]) f.ledge(x - 0.051, x + 0.051, z, z + 0.081, -17.769, -0.626, old);
  }
}
