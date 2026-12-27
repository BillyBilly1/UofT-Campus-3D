// Surface joints, secondary equipment and access clearances are inferred.
// Cast parallel lines through the actual parapet, including each re-entrant
// corner. Reserve clearance for the main equipment group and all setbacks.
import {
  v,
  X,
  Y,
  Z,
  B,
  M,
  quad,
  face,
  rod,
  place,
  ash,
  lead,
  zinc,
  iron,
  ink,
  stone,
  pewter,
  glazing,
} from '../axis-north/fabric.js';
const lap = new M(0x5d5957, 0.0219),
  caulk = new M(0x8b857e, 0.0219);
const silver = new M(0xbbbbb6, 0.0215);
const felt = new M(0x525158, 0.0216);
const safety = new M(0xb5883f, 0.39);
const rib = new M(0x777e80, 0.42);
function strips(p, b) {
  const hits = [];
  for (let i = 0; i < p.length; i++) {
    const [x, y] = p[i],
      [u, t] = p[(i + 1) % p.length];
    if (y > b !== t > b) hits.push(x + ((b - y) * (u - x)) / (t - y));
  }
  hits.sort((x, y) => x - y);
  const chords = [];
  for (let i = 0; i < hits.length; i += 2)
    if (hits[i + 1] - hits[i] > 1.8) chords.push([hits[i], hits[i + 1]]);
  return chords;
}
function clearance(x, y, p) {
  let d = 1e9;
  for (let i = 0; i < p.length; i++) {
    const [a, b] = p[i],
      [c, e] = p[(i + 1) % p.length];
    const u = c - a,
      t = e - b;
    const k = Math.min(1, Math.max(0, ((x - a) * u + (y - b) * t) / (u * u + t * t || 1)));
    d = Math.min(d, (x - a - k * u) ** 2 + (y - b - k * t) ** 2);
  }
  return Math.sqrt(d);
}
function cooler(w, d) {
  for (const x of [-w * 0.85, w * 0.85]) B(x - 0.083, -d, 0.021, x + 0.083, d, 0.297, iron);
  B(-w, -d, 0.28, w, d, 1.131, ash);
  for (const k of [-1, 1]) {
    const edge = d * k;
    for (let j = 0; j < 7; j++)
      B(-w + 0.078, edge - 0.058, 0.357 + j * 0.102, w - 0.081, edge + 0.057, 0.401 + j * 0.102, zinc);
  }
  B(-w - 0.071, -d - 0.055, 1.11, w + 0.07, d + 0.052, 1.227, silver);
  for (const x of [-w * 0.49, w * 0.49]) {
    let r = Math.min(d * 0.83, w * 0.39);
    const p = v(x, 0, 1.217);
    rod(p, p.add(Z.scale(0.223)), r, lead, 12);
    rod(p.add(Z.scale(0.221)), p.add(Z.scale(0.234)), r * 0.881, ink, 12);
    for (let i = 0; i < 5; i++) {
      const t = (i * Math.PI) / 2.5,
        q = v(Math.cos(t) * r * 0.73, Math.sin(t) * r * 0.73, 0);
      rod(p.add(Z.scale(0.246)), p.add(q).add(Z.scale(0.249)), 0.054, zinc, 4);
    }
    rod(p.add(Z.scale(0.241)), p.add(Z.scale(0.31)), 0.12, silver, 8);
  }
  for (const j of [-1, 1]) {
    const a = v(w * 0.57 * j, -d, 0.643),
      b = v(w * 0.57 * j, -d - 0.43, 0.643);
    rod(a, b, 0.067, iron, 5);
    rod(b, b.add(Z.scale(-0.634)), 0.067, iron, 5);
  }
}
function vault(w, d) {
  B(-w, -d, 0.014, w, d, 0.268, lead);
  B(-w + 0.053, -d + 0.05, 0.27, w - 0.053, d - 0.05, 0.292, ink);
  const ring = (x, t) => v(x, d * Math.cos(t), 0.276 + 0.423 * Math.sin(t));
  for (let j = 0; j < 7; j++) {
    const a = (j * Math.PI) / 7,
      b = ((j + 1) * Math.PI) / 7;
    quad(ring(-w, a), ring(-w, b), ring(w, b), ring(w, a), glazing());
    const n = Math.ceil(w * 1.38);
    for (let k = 0; k <= n; k++) {
      const x = w * ((2 * k) / n - 1);
      rod(ring(x, a), ring(x, b), 0.031, pewter, 5);
    }
    for (let x of [-w, w])
      quad(v(x, d * Math.cos(a), 0.261), ring(x, a), ring(x, b), v(x, d * Math.cos(b), 0.261), rib);
  }
}
function duct(w, d) {
  B(-w, -d, 0.026, w, -d + 0.182, 0.242, ash);
  B(-w, d - 0.182, 0.026, w, d, 0.242, ash);
  B(-w, -d, 0.202, w, d, 0.568, rib);
  for (let i = -w + 0.095; i < w; i += 0.594) B(i, -d - 0.034, 0.181, i + 0.046, d + 0.031, 0.61, silver);
  const x = -w * 0.71;
  for (let s of [-1, 1]) {
    const a = v(x * s, 0, 0.551);
    rod(a, a.add(Z.scale(0.642)), 0.257, iron, 8);
    rod(a.add(Z.scale(0.632)), a.add(Z.scale(0.766)), 0.341, ash, 8);
    rod(a.add(Z.scale(0.76)), a.add(Z.scale(0.786)), 0.226, ink, 8);
  }
}
function hatch(w, d) {
  B(-w, -d, 0.013, w, d, 0.176, ash);
  B(-w + 0.059, -d + 0.071, 0.14, w - 0.069, d - 0.074, 0.322, zinc);
  for (let i = -d + 0.16; i < d - 0.102; i += 0.214)
    B(-w + 0.132, i, 0.32, w - 0.132, i + 0.044, 0.339, silver);
  for (let x of [-w, w]) {
    for (let y of [-d, d]) B(x - 0.031, y - 0.031, 0.087, x + 0.031, y + 0.031, 1.211, safety);
    for (const z of [0.67, 1.197]) rod(v(x, -d, z), v(x, d, z), 0.032, safety, 5);
  }
  rod(v(-w, d, 1.197), v(w, d, 1.197), 0.033, safety, 5);
}
export function weathering(q, p) {
  const {
    oid,
    h,
    kind,
    roof: [cx, cy, r],
    name,
  } = q;
  if (r < 1.43) return;
  const a = p.map(([x, y]) => [x - cx, y - cy]);
  const dx = Math.max(...a.map((x) => x[0])) - Math.min(...a.map((x) => x[0]));
  const dy = Math.max(...a.map((x) => x[1])) - Math.min(...a.map((x) => x[1]));
  const flip = dy > dx,
    u = flip ? Y : X;
  const plan = flip ? a.map(([x, y]) => [y, -x]) : a;
  const start = Math.min(...plan.map((x) => x[1])),
    end = Math.max(...plan.map((x) => x[1]));
  const area = plan.reduce((s, [x, y], i) => {
    const [b, t] = plan[(i + 1) % plan.length];
    return s + (x * t - y * b) / 2;
  }, 0);
  const house = ['bay', 'gables'].includes(kind);
  const mat = house || (h < 32 && oid % 2 === 0) ? caulk : lap;
  const slots = [];
  const core = Math.min(r * 0.94, 9.15);
  const step = house ? 1.07 : kind === 'works' ? 1.312 : 2.19;
  place(v(cx, cy, h), u, () => {
    for (let b = start + 0.68; b < end - 0.33; b += step) {
      for (const [l, t] of strips(plan, b)) {
        const len = t - l;
        face(v(l + 0.196, b - 0.024, 0.023), X.scale(len - 0.392), Y.scale(0.048), mat);
        if (len > 11.6) {
          const x = l + 0.61 * len;
          if (clearance(x, b, plan) > 1.66) face(v(x, b - 0.024, 0.025), X.scale(0.054), Y.scale(1.61), mat);
        }
        if (area < 101 || house) continue;
        for (let i = l + 1.82; i < t - 1.44; i += 2.22) {
          const d = Math.min(clearance(i, b, plan) - 0.33, Math.hypot(i, b) - core - 0.57);
          if (d > 1.57) slots.push([i, b, Math.min(d, 3.8)]);
        }
      }
    }
    // Many adjacent city records describe parts of one building. Keep
    // stairs and fans on the broad faces, not on narrow leftover ledges.
    if (house || !slots.length) return;
    const limit = Math.min(5, Math.ceil(area / 694));
    const placed = [];
    const uses =
      kind === 'office' || kind === 'tower' || name.includes('Hydro')
        ? [cooler, duct, hatch, cooler, duct]
        : kind === 'masonry' || kind === 'civic'
          ? [vault, duct, vault, hatch, cooler]
          : kind === 'flats' || kind === 'wrap'
            ? [hatch, cooler, duct, duct, cooler]
            : [duct, vault, cooler, hatch, duct];
    slots.sort((a, b) => b[2] - a[2]);
    for (const [x, y, d] of slots) {
      if (placed.some(([a, b, r]) => Math.hypot(x - a, y - b) < d + r + 3.63)) continue;
      const fn = uses[placed.length];
      const w = Math.min(d * 0.685, fn === hatch ? 1.149 : 2.48);
      const w2 = Math.min(d * 0.338, fn === hatch ? 0.76 : 1.06);
      place(v(x, y, 0.021), X, () => fn(w, w2));
      placed.push([x, y, d]);
      if (placed.length === limit) break;
    }
    // Access pads stop at the first intervening setback.
    if (area > 410 && placed.length) {
      const [tx, ty] = placed[0],
        length = Math.hypot(tx, ty);
      for (let i = core + 0.52; i < length - placed[0][2]; i += 0.699) {
        let x = (tx * i) / length,
          y = (ty * i) / length;
        if (clearance(x, y, plan) < 0.77) break;
        place(v(x, y, 0.014), v(tx / length, ty / length), () =>
          B(-0.31, -0.54, 0.018, 0.31, 0.54, 0.091, stone),
        );
      }
    }
  });
}
