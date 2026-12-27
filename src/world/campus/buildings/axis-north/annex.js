// The cross streets retain the irregular wings, shallow bays and lane
// projections of the City polygons. Street sides are chosen per parcel.
import * as F from './fabric.js';
import {
  B,
  X,
  Y,
  Z,
  v,
  group,
  perimeter,
  plate,
  terrace,
  plant,
  grille,
  pane,
  span,
  pair,
  room,
  rod,
  quad,
  tri,
  panel,
  door,
  oriel,
  arch,
  glazing,
  canopy,
  rail,
  ash,
  brown,
  cream,
  ink,
  iron,
  oak,
  linen,
  slate,
  lead,
  clay,
  zinc,
  stone,
  chalk,
  brass,
} from './fabric.js';
import { sides } from './sidestreets.js';
export function gable(x, w, eave, rise, m, trim = cream, length = 4.32, window = true) {
  const a = v(x - w * 0.5, -0.094, eave),
    b = v(x + w * 0.5, -0.094, eave),
    top = v(x, -0.094, eave + rise),
    deep = Y.scale(length);
  tri(a, b, top, m);
  tri(b.add(deep), a.add(deep), top.add(deep), m);
  for (const t of pair) {
    const u = t < 0 ? a : b,
      l = u.add(X.scale(t * 0.137)),
      p = top.add(Z.scale(0.116));
    if (t < 0) quad(l, p, p.add(deep), l.add(deep), slate);
    else quad(p, l, l.add(deep), p.add(deep), lead);
    rod(l, p, 0.119, trim, 5);
    rod(l.sub(Z.scale(0.19)), p.sub(Z.scale(0.19)), 0.047, brown, 6);
    for (let i = 0; i < 6; i++) {
      const q = l.add(p.sub(l).scale((i + 0.41) / 6));
      rod(q.sub(Z.scale(0.198)), q.sub(Z.scale(0.309)), 0.051, trim, 5);
    }
  }
  rod(top, top.add(deep), 0.078, ink, 7);
  if (window && w > 2.86 && rise > 1.28) {
    const r = Math.min(0.545, w * 0.143),
      z = eave + 0.151,
      t = z + rise * 0.327;
    B(x - r - 0.098, -0.251, eave, x + r + 0.098, 0.05, t + 0.103, trim);
    panel(x - r, x + r, -0.258, z, t, glazing(-7));
    B(x - 0.038, -0.293, z, x + 0.038, -0.244, t, ink);
    B(x - r - 0.179, -0.336, eave, x + r + 0.179, 0.038, eave + 0.078, cream);
  }
}
export function returns(w, z, h, n, m, count, style = 0) {
  if (w < 1.66) {
    panel(0, w, 0, z, h, m);
    return;
  }
  const k = count || Math.max(1, Math.round(w / 3.74)),
    d = w / k,
    dy = (h - z) / n;
  for (let j = 0; j < n; j++) {
    const lo = z + dy * j,
      top = lo + dy;
    const t = top - dy * (style === 2 ? 0.132 : 0.18),
      b = lo + dy * (style === 1 ? 0.16 : 0.271);
    panel(0, w, 0, lo, b, m);
    panel(0, w, 0, t, top, m);
    for (let i = 0; i < k; i++) {
      const p = d * i,
        q = p + d,
        margin = d * (style === 2 ? 0.098 : style === 1 ? 0.138 : 0.227);
      panel(p, p + margin, 0, b, t, m);
      panel(q - margin, q, 0, b, t, m);
      if (j === 0 && style === 0 && k > 2 && i === k - 2) {
        grille(p + margin, q - margin, 0, b, t);
        continue;
      }
      pane(
        p + margin,
        q - margin,
        b,
        t,
        d > 3.25 ? 3 : 2,
        style === 2 ? zinc : iron,
        0,
        i + j,
        1.02,
        style === 1 ? 0.63 : 0.74,
      );
      if (!style || style === 1)
        B(p + margin - 0.05, -0.073, b - 0.097, q - margin + 0.05, 0.149, b, style ? lead : linen);
    }
    if (style === 2) B(-0.017, -0.106, lo, w + 0.017, 0.15, lo + 0.135, ash);
  }
}
function entry(x, w, h, m) {
  const a = x - w / 2,
    b = x + w / 2;
  panel(a, b, 0.78, 0.1, h, m);
  B(a, -0.092, 0.136, a + 0.19, 0.83, h, m);
  B(b - 0.19, -0.092, 0.136, b, 0.83, h, m);
  B(a + 0.19, 0.43, 0.288, b - 0.19, 0.74, h - 0.56, oak);
  B(a - 0.041, -0.154, h - 0.452, b + 0.041, 0.792, h - 0.332, linen);
  panel(a + 0.277, b - 0.277, 0.424, h * 0.546, h - 0.764, glazing());
  for (const u of [a + 0.262, b - 0.262, x]) B(u - 0.019, 0.38, h * 0.53, u + 0.019, 0.431, h - 0.72, ink);
  B(a + 0.381, 0.271, 1.182, a + 0.452, 0.416, 1.267, brass);
  for (let k = 0; k < 2; k++) B(a - 0.072, -0.51 + k * 0.256, 0.086, b + 0.072, 0.493, 0.216 + 0.11 * k, ash);
  for (const s of pair) B(x + s * w * 0.425 - 0.061, -0.454, 0.23, x + s * w * 0.425 + 0.061, -0.312, h, cream);
  B(a - 0.147, -0.624, h - 0.144, b + 0.147, 0.52, h + 0.072, lead);
}
function exterior(w, h, style, n, k, m, seed) {
  const roof = ['gable', 'queen', 'porch', 'bay'].includes(style);
  const porch = style === 'porch',
    bay = style === 'bay' || style === 'queen',
    gothic = style === 'queen';
  if (style === 'terraces') {
    room(0, w, 4.31, '', 'desk', m, ink, Math.ceil(w / 2.55), 2);
    const dy = (h - 4.31) / (n - 1);
    for (let i = 1; i < n; i++) {
      const z = 4.31 + (i - 1) * dy;
      returns(w, z, z + dy, 1, m, k, 2);
      if (i % 4 !== 0) {
        B(0, -0.995, z, w, 0.08, z + 0.186, linen);
        rail(0.04, w - 0.04, -0.952, z + 0.186, 0.969, iron, true);
      }
    }
    return;
  }
  const top = roof ? h - 0.846 : h;
  const ground = style === 'shop' ? 3.48 : Math.min(3.37, top / n + 0.26);
  if (style === 'shop') {
    room(0, w, ground, '', seed % 2 ? 'desk' : 'empty', m, null, Math.max(2, Math.round(w / 2.3)), seed % 2);
    canopy(0.09, w - 0.09, 0, ground - 0.481, 1.05, lead);
  } else {
    const dx = w / k;
    for (let i = 0; i < k; i++) {
      const a = i * dx,
        b = a + dx,
        x = (a + b) * 0.5,
        wd = Math.min(dx * 0.71, 1.904);
      if (i === (seed % 2 ? k - 1 : 0)) {
        panel(a, x - wd / 2, 0, 0.1, ground, m);
        panel(x + wd / 2, b, 0, 0.1, ground, m);
        entry(x, wd, ground, m);
      } else if (bay && dx > 1.94) {
        panel(a, x - dx * 0.424, 0, 0.1, ground, m);
        panel(x + dx * 0.424, b, 0, 0.1, ground, m);
        oriel(x, 0, 0.159, ground, dx * 0.424, 0.552, linen);
      } else {
        panel(a, x - wd / 2, 0, 0.06, ground, m);
        panel(x + wd / 2, b, 0, 0.06, ground, m);
        panel(x - wd / 2, x + wd / 2, 0, 0.06, 0.857, m);
        pane(x - wd / 2, x + wd / 2, 0.857, ground - 0.356, 2, ink);
        panel(x - wd / 2, x + wd / 2, 0, ground - 0.356, ground, m);
        B(x - wd / 2 - 0.081, -0.139, 0.768, x + wd / 2 + 0.081, 0.169, 0.857, cream);
      }
    }
    if (porch) {
      B(0, -1.128, ground - 0.325, w, 0.176, ground - 0.14, lead);
      for (let j = 0; j <= k; j++) {
        const x = 0.132 + ((w - 0.264) * j) / k;
        rod(v(x, -0.936, 0.216), v(x, -0.936, ground - 0.32), 0.089, linen, 7, 0.071);
      }
    }
  }
  if (n > 1) returns(w, ground, top, n - 1, m, k, 1);
  for (const [d, z, c] of [
    [0.1, 0.295, m],
    [0.154, ground, stone],
    [0.214, top - 0.073, lead],
  ])
    B(-0.02, -d, z - 0.145, w + 0.022, 0.049, z, c);
  if (roof) {
    const repeats = Math.max(1, Math.round(w / 8.05)),
      width = w / repeats;
    for (let i = 0; i < repeats; i++) {
      const r = Math.min(2.815, width * 0.387),
        x = (i + 0.5) * width;
      gable(x, width * (gothic ? 0.923 : 0.816), top, r, m, gothic ? stone : lead, 3.32);
      if (gothic || i === 0) B(x - width * 0.328, 0.93, top, x - width * 0.328 + 0.498, 1.563, top + r + 0.51, m);
    }
  }
}
export function annex() {
  for (const [name, lots] of sides) {
    group(name);
    for (const [id, h, ring, side, style, n, k, material] of lots) {
      const m = F[material];
      const street = [0, 1, 0, -1][side],
        dy = [-1, 0, 1, 0][side],
        scale = ([x, y]) => street * x + dy * y;
      const max = Math.max(...ring.map(scale));
      const faces = ring.map((a, i) => {
        const b = ring[(i + 1) % ring.length],
          l = Math.hypot(a[0] - b[0], a[1] - b[1]),
          d = (scale(a) + scale(b)) / 2;
        return [l, ((b[1] - a[1]) * street - (b[0] - a[0]) * dy) / l, max - d];
      });
      const visible = faces
        .map(([w, ang, d], i) => (ang > 0.73 && d < 3.9 && w > 2.43 ? i : -1))
        .filter((j) => j >= 0);
      const width = visible.reduce((s, i) => s + faces[i][0], 0);
      const eave = ['shop', 'terraces'].includes(style) ? h : h - 0.846;
      perimeter(ring, (w, i) => {
        if (visible.includes(i)) exterior(w, h, style, n, Math.max(1, Math.round((k * w) / width)), m, id);
        else if (w > 2.4) returns(w, 0.1, eave, n, m, Math.max(1, Math.round(w / 4.541)), n > 4 ? 2 : 0);
        else panel(0, w, 0, 0.1, eave, m);
      });
      terrace(ring, eave, n > 4 ? zinc : lead);
      if (n > 4) {
        const xs = ring.map((p) => p[0]),
          ys = ring.map((p) => p[1]);
        const x = (Math.max(...xs) + Math.min(...xs)) / 2,
          y = (Math.max(...ys) + Math.min(...ys)) / 2;
        plant(x - 2.21, y - 2.04, h, 4.42, 4.08, 1.18);
      }
    }
  }
}
