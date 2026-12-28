// 6 Hoskin. The grey walling, pale trim and weathered amber oriel have
// different bed heights. All cuts are in the local XZ plane, back is +Y.
import { M } from '../../../../engine/geometry/context.js';
import { splitFace, roofSlate } from '../../../../engine/materials/masonry.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { B, face, quad, rod, pole } from '../../core/geometry.js';
import { place, Dice, emitter } from '../design.js';
import { glazing, upperPane, shopPane } from '../interiors.js';
export { M, V, X, Y, Z, B, face, quad, rod, pole, place, Dice, emitter };
export const cut = (c) => new M(c, 0.0212),
  ash = cut(0xada699),
  light = cut(0xc9bfad),
  honey = cut(0xb69e81),
  bed = cut(0x787571),
  grey = new M(0x606164, 0.0216),
  dark = cut(0x323439),
  slate = new M(0x657176, roofSlate),
  lead = new M(0x30333a, 0.39),
  bronze = new M(0x312f30, 0.33),
  copper = new M(0x438f8d, 0.4),
  patina = new M(0x296469, 0.38),
  iron = new M(0x23252a, 0.44),
  oak = new M(0x593324, 0.0218),
  lamp = new M(0xffe2ad, 1.37),
  sides = [-1, 1],
  tau = 2 * Math.PI;
export const v = (x = 0, y = 0, z = 0) => new V(x, y, z);
export function along(x, y, u, w, make) {
  const axis = v(u - x, w - y);
  place(v(x, y), axis.unit(), () => make(axis.len()));
}
export function turn(x, y, z, h, r, R, m, n = 8) {
  rod(v(x, y, z), v(x, y, h), r, m, n, R);
}
export function chain(points, r, m, n = 5) {
  for (let i = 1; i < points.length; i++) rod(points[i - 1], points[i], r, m, n);
}
// Four-centred outline. Each course has an inner soffit and an outer return.
// A pure ellipse would flatten the tip of the hood over the door.
export function arch(x, y, z, r, h, t, d, m, count = 16, point = 0.28) {
  const p = (j, o, b = 0) => {
    const a = (j / count - 0.5) * Math.PI,
      u = Math.sin(a);
    return v(x + (r + o) * u, y + b, z + (h + o) * (Math.cos(a) * (1 - point * Math.abs(u))));
  };
  for (let j = 0; j < count; j++) {
    const a = p(j, 0),
      b = p(j + 1, 0),
      c = p(j + 1, t),
      e = p(j, t);
    quad(a, b, c, e, m);
    quad(a, p(j, 0, d), p(j + 1, 0, d), b, m);
    quad(e, c, p(j + 1, t, d), p(j, t, d), m);
    quad(p(j, t, d), p(j + 1, t, d), p(j + 1, 0, d), p(j, 0, d), m);
  }
}
export function spandrel(x, y, z, r, h, top, depth, m, point = 0.28) {
  const p = (j, b = 0) => {
    const a = (j / 20 - 0.5) * Math.PI,
      u = Math.sin(a);
    return v(x + r * u, y + b, z + h * Math.cos(a) * (1 - point * Math.abs(u)));
  };
  for (let j = 0; j < 20; j++) {
    const a = p(j),
      b = p(j + 1);
    quad(a, b, v(b.x, y, top), v(a.x, y, top), m);
    quad(a, p(j, depth), p(j + 1, depth), b, m);
    quad(p(j + 1, depth), p(j, depth), v(a.x, y + depth, top), v(b.x, y + depth, top), m);
  }
}
// A common set of beds spans successive openings. Break the bond at the
// jambs. Reserve projecting split faces for walls seen from the paths.
// Broad charcoal beds, narrow shims and occasional buff repairs. The weathered
// arris steps out of a light joint, rather than drawing a grid over the face.
const tones = [
  0x515861, 0x60686e, 0x66727b, 0x444851, 0x5e6265, 0x3e454d, 0x787a79, 0x596066, 0x4c545b, 0x4b535f, 0x565a60,
];
export const lime = cut(0xc7c8bf);
function rock(x, end, lo, hi, d, fracture, detail) {
  const y = -d.sample(0.008, 0.024),
    t = d.sample(-0.005, 0.006),
    col = new M(d.tint(d.pick(tones), 0.046), splitFace);
  // Fine pale mortar follows a slightly irregular arris. The sloping
  // beds give a mix of narrow wedges and full-depth face stones.
  const gap = () => (detail ? fracture.sample(0.008, 0.018) : 0.011);
  const A = v(x + gap(), y, lo + gap()),
    D = v(x + gap(), y + t, hi - gap()),
    C = v(end - gap(), y + t, hi - gap()),
    E = v(end - gap(), y, lo + gap());
  if (detail && end - x > 0.3) {
    // A split edge and a long mineral shelf instead of a regular pyramid.
    const k = fracture.sample(0.31, 0.78);
    const chip = fracture.sample(0.005, 0.023);
    const l = v(x + fracture.sample(0.017, 0.041), y - chip, lo + (hi - lo) * (k - 0.14));
    const r = v(end - fracture.sample(0.018, 0.043), y - chip * 0.74, lo + (hi - lo) * k);
    const h = v(x + (end - x) * fracture.sample(0.25, 0.7), y - chip * 1.52, lo + (hi - lo) * (k + 0.04));
    quad(A, E, r, l, col);
    quad(l, r, h, h, col);
    quad(l, h, D, D, col);
    quad(h, r, C, D, col);
    quad(A, l, D, D, col);
    quad(E, C, r, r, col);
  } else quad(A, E, C, D, col);
  quad(D, C, v(C.x, 0.002, C.z), v(D.x, 0.002, D.z), col);
  quad(E, v(E.x, 0.002, E.z), v(C.x, 0.002, C.z), C, col);
  if (y < -0.018 || detail) {
    quad(A, D, v(D.x, 0.002, D.z), v(A.x, 0.002, A.z), col);
    quad(E, A, v(A.x, 0.002, A.z), v(E.x, 0.002, E.z), dark);
  }
}

// Left and right rakes terminate on the slope. The shadow of the coping
// covers the thin wedges at the ends. Never carry a bed across the lights.
export function gableBeds(r, base, peak, cuts = []) {
  const d = new Dice(70019 + Math.round(r * 131));
  const fracture = new Dice(24782);
  const height = peak - base;
  for (let a = base; a < peak - 0.15; ) {
    const b = Math.min(peak - 0.08, a + d.pick([0.102, 0.145, 0.176, 0.195, 0.251]));
    const w = (r * (peak - b)) / height;
    let cursor = -w;
    for (const cut of [...cuts, { x: w, r: 0, z: base, h: peak }]) {
      if (cut.z >= b || cut.h <= a) continue;
      const stop = Math.min(cut.x - cut.r, w);
      while (cursor < stop - 0.06) {
        let end = cursor + d.sample(0.247, 0.731);
        if (end > stop - 0.12) end = stop;
        rock(cursor, end, a, b, d, fracture, true);
        cursor = end;
      }
      cursor = Math.max(cursor, cut.x + cut.r);
    }
    a = b;
  }
}
export function stonework(a, b, z, h, seed, cuts = [], fine = true, depth = 0.48) {
  const d = new Dice(seed * 173 + 891);
  // Keep wall courses stable when changing the chips and surface finish.
  const fracture = new Dice(seed * 227 + 181);
  const levels = [z, h, ...cuts.flatMap((o) => [o.z, o.h]).filter((q) => q > z && q < h)].sort((a, b) => a - b);
  const gaps = (lo, hi) => {
    const free = [];
    let cursor = a;
    for (const o of cuts.filter((o) => o.z < hi - 0.001 && o.h > lo + 0.001).sort((l, r) => l.x - r.x)) {
      if (o.x - o.r > cursor + 0.001) free.push([cursor, Math.min(b, o.x - o.r)]);
      cursor = Math.max(cursor, o.x + o.r);
    }
    if (cursor < b - 0.001) free.push([cursor, b]);
    return free;
  };
  for (let i = 1; i < levels.length; i++) {
    const lo = levels[i - 1],
      hi = levels[i];
    if (hi - lo < 0.001) continue;
    for (const [l, r] of gaps(lo, hi)) if (l < r) B(l, 0, lo, r, depth, hi, fine || seed === 621 ? lime : grey);
  }
  if (!fine) return;
  const principal = seed === 874 || seed === 126 || seed === 926;
  const heights = principal
    ? [0.128, 0.149, 0.164, 0.175, 0.194, 0.238, 0.286]
    : [0.135, 0.178, 0.194, 0.237, 0.278, 0.315];
  for (let lo = z; lo < h - 0.03; ) {
    let hi = lo + d.pick(heights);
    if (hi > h - 0.112) hi = h;
    for (const [l, r] of gaps(lo, hi)) {
      let x = l;
      while (x < r - 0.03) {
        let end = x + (principal ? d.sample(0.217, 0.835) : d.sample(0.29, 1.03));
        if (end > r - 0.19) end = r;
        const detail = principal || lo < 3.9 || fracture.sample() < 0.21;
        if (principal && hi - lo > 0.207 && end - x > 0.45 && fracture.sample() < 0.39) {
          // Small pinnings break up the bed on one side of the block.
          const middle = x + (end - x) * fracture.sample(0.356, 0.66);
          const half = lo + (hi - lo) * fracture.sample(0.42, 0.538);
          if (fracture.sample() < 0.5) {
            rock(x, end, lo, half, d, fracture, true);
            rock(x, middle, half, hi, d, fracture, true);
            rock(middle, end, half, hi, d, fracture, true);
          } else {
            rock(x, middle, lo, hi, d, fracture, true);
            rock(middle, end, lo, half, d, fracture, true);
            rock(middle, end, half, hi, d, fracture, true);
          }
        } else if (detail && hi - lo > 0.25 && end - x > 0.48 && fracture.sample() < 0.21) {
          const seam = lo + (hi - lo) * fracture.sample(0.37, 0.59);
          rock(x, end, lo, seam, d, fracture, true);
          rock(x, end, seam, hi, d, fracture, true);
        } else rock(x, end, lo, hi, d, fracture, detail);
        x = end;
      }
    }
    // Narrow slivers at lintels and sills take a dressed stone instead.
    for (const o of cuts)
      for (const [q, w] of [
        [lo, o.z],
        [o.h, hi],
      ])
        if (q >= lo && w <= hi && w - q > 0.012) B(o.x - o.r, -0.029, q, o.x + o.r, 0.003, w, grey);
    lo = hi;
  }
}
export const opening = (x, r, z, h, n = 2, style = 'plain') => ({ x, r, z, h, n, style });
export function cusps(x, y, h, r, m) {
  for (const s of sides) {
    const p = (a, b) => v(x + s * a * r, y, h - b * r);
    chain(
      [
        p(0.98, 0.91),
        p(0.86, 0.68),
        p(0.66, 0.62),
        p(0.58, 0.67),
        p(0.65, 0.49),
        p(0.62, 0.32),
        p(0.49, 0.24),
        p(0.32, 0.24),
        p(0.24, 0.34),
        p(0.22, 0.18),
        p(0.13, 0.07),
        p(0, 0),
      ],
      0.034,
      m,
      4,
    );
  }
}
export function windowBay(o, seed, deep = 0.79) {
  const { x, r, z, h, n, style } = o,
    ornate = style === 'oriel' || style === 'arch' || style === 'hall';
  const attic = style === 'lancet';
  const m = style === 'oriel' ? honey : attic ? cut(0x837d73) : ash,
    a = x - r,
    b = x + r,
    span = (2 * r) / n,
    H = h - z;
  if (attic || style === 'transom' || style === 'oriel') deep += 0.055;
  const pane = 0.156,
    d = new Dice(seed * 841 + 28);
  // Only the room side of the recess picks up lamplight. Night
  // reflections in the clear leaded lights and the blinds stay independent.
  const occupied = style === 'oriel' || (style === 'transom' ? seed % 3 !== 0 : seed % 5 === 0 || seed % 7 === 2);
  const shade = new M(
    attic || style === 'transom' || style === 'oriel'
      ? 0xbfd2df
      : d.pick([0x545e65, 0x464f5c, 0x404954, 0x566469, 0x615e5a]),
    occupied ? 0.37937 : 0.15,
  );
  face(v(a, deep, z), X.scale(r * 2), Z.scale(H), shade);
  // Individual leaded lights vary slightly in reflection and reveal the
  // fittings behind them. Offset their normals with a real shallow bow.
  const glass = glazing(z < 4.3 ? shopPane : upperPane);
  const leaded = attic || style === 'oriel' || style === 'transom';
  if (leaded) {
    const random = new Dice(seed + 8712);
    const ny = Math.ceil(H / 0.233);
    // Diffuse light from the opposite wall and ceiling in the deep bay.
    // Its pale rebates are visible through the individually bowed lights.
    for (let i = 0; i < n; i++) {
      const l = a + i * span,
        r = l + span;
      for (let j = 0; j < 3; j++) {
        const low = z + (H * j) / 3;
        const m = new M(
          random.pick(j === 0 ? [0x818d9c, 0x6b7888, 0x8999a4] : [0xcedeeb, 0xb9cede, 0xe7eef1]),
          occupied ? 0.37917 + 0.00016 * j + (i % 2) * 0.000039 : 0.143,
        );
        B(l + 0.008, deep - 0.022, low, r - 0.008, deep - 0.004, low + H / 3 - 0.005, m);
      }
    }
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < n * 4; i++) {
        const u = a + (i * span) / 4,
          w = u + span / 4;
        const lo = z + (H * j) / ny,
          hi = z + (H * (j + 1)) / ny;
        const k = random.sample(-0.004, 0.004);
        const paint = new M(random.pick([0xcde3f3, 0x728da5, 0x526e8c, 0xf1f9ff, 0xe8f2fd]), glass.g);
        quad(v(u, pane, lo), v(w, pane + k, lo), v(w, pane + k, hi), v(u, pane, hi), paint);
      }
    }
  } else if (o.casement !== undefined) {
    // The lower leaf pivots under the fixed transom. The lead grid belongs
    // to the moving timberwork and the reveals stay open behind it.
    const lo = a + o.casement * span;
    const high = z + H * 0.673;
    face(v(a, pane, high), X.scale(2 * r), Z.scale(h - high), glass);
    if (lo > a) face(v(a, pane, z), X.scale(lo - a), Z.scale(high - z), glass);
    if (o.casement < n - 1) face(v(lo + span, pane, z), X.scale(b - lo - span), Z.scale(high - z), glass);
    const hinge = v(lo + 0.082, 0.046, z + 0.028);
    const t = high - z - 0.096,
      w = span - 0.172,
      axis = v(0.817, -0.576).unit();
    place(hinge, axis, () => {
      face(v(0, 0.014), X.scale(w), Z.scale(t), glass);
      for (const u of [0, w]) B(u - 0.023, -0.021, 0, u + 0.023, 0.038, t, bronze);
      for (const q of [0, t]) B(-0.021, -0.019, q - 0.025, w + 0.021, 0.041, q + 0.025, bronze);
      for (const u of [w / 3, (w * 2) / 3]) B(u - 0.007, -0.006, 0, u + 0.007, 0.009, t, lead);
      for (let j = 1; j < 5; j++) B(0, -0.012, (t * j) / 5 - 0.007, w, 0.012, (t * j) / 5 + 0.007, lead);
      pole(w + 0.014, 0.046, 0.411, 0.51, 0.013, bronze, 6);
    });
    for (const q of [0.079, t - 0.218]) pole(hinge.x, hinge.y, hinge.z + q, hinge.z + q + 0.123, 0.026, bronze, 6);
    rod(v(lo + span - 0.212, 0.087, z + 0.044), hinge.add(axis.scale(w - 0.077)), 0.012, bronze, 5);
  } else face(v(a, pane, z), X.scale(2 * r), Z.scale(H), glass);
  for (const s of sides) {
    const u = x + s * r;
    B(u - 0.083, -0.099, z - 0.046, u + 0.083, deep, attic ? h - 0.461 : h + 0.043, m);
    B(u - 0.048, -0.123, z, u + 0.048, 0.019, attic ? h - 0.461 : h, bed);
    B(u - s * 0.078 - 0.033, 0.069, z, u - s * 0.078 + 0.033, pane + 0.021, h, bronze);
  }
  B(a - 0.131, -0.19, z - 0.137, b + 0.131, deep, z + 0.013, m);
  B(a - 0.152, -0.212, z - 0.061, b + 0.152, 0.087, z + 0.002, light);
  if (leaded) {
    for (let i = 0; i < n; i++) {
      const l = a + i * span + 0.064;
      const u = l + span - 0.129;
      B(l, 0.183, z + 0.018, u, 0.235, z + 0.062, bronze);
      if (!attic) {
        const top = h - (style === 'oriel' ? 0.282 : 0.044);
        B(l, 0.178, top - 0.026, u, 0.212, top, bronze);
        for (let j = 1; j < 4; j++) B(l, 0.354, z + (H * j) / 4 - 0.021, u, 0.379, z + (H * j) / 4, bed);
      }
    }
  }
  if (attic) {
    const spring = h - r * 0.646;
    spandrel(x, -0.068, spring, r, r * 0.623, h + 0.039, deep, grey, 0.38);
    for (const [k, y, t, ink] of [
      [0, -0.129, 0.064, bed],
      [0.057, -0.179, 0.037, ash],
      [0.09, -0.151, 0.05, cut(0x514d48)],
    ])
      arch(x, y, spring, r + k, r * 0.625 + k, t, 0.251, ink, 18, 0.38);
    for (const s of sides) {
      const u = x + s * r * 0.46;
      arch(u, -0.095, spring - 0.066, r * 0.431, r * 0.425, 0.047, 0.184, m, 12, 0.42);
      cusps(u, -0.102, spring + r * 0.305, r * 0.37, m);
      for (let j = 0; j < 3; j++) {
        const a = z + (j * (spring - z)) / 3;
        B(
          x + s * (r + 0.042),
          -0.119,
          a,
          x + s * (r + (j % 2 ? 0.139 : 0.204)),
          0.066,
          a + (spring - z) / 3 - 0.016,
          bed,
        );
      }
    }
  } else {
    B(a - 0.131, -0.117, h - 0.02, b + 0.131, deep, h + 0.136, m);
    B(a - 0.169, -0.166, h + 0.105, b + 0.169, 0.137, h + 0.159, light);
    B(a - 0.15, -0.16, h + 0.061, b + 0.15, -0.097, h + 0.093, bed);
  }
  const cross = attic
    ? []
    : style === 'oriel'
      ? [0.352, 0.684]
      : style === 'transom'
        ? [0.617]
        : H > 3.1
          ? [0.445, 0.747]
          : H > 1.44
            ? [0.673]
            : [];
  for (const ratio of cross) {
    const q = z + ratio * H;
    B(a, 0.013, q - 0.043, b, 0.177, q + 0.043, ornate ? m : bronze);
    if (ornate) B(a, -0.055, q - 0.036, b, 0.041, q + 0.013, bed);
    if (style === 'oriel') {
      B(a, -0.067, q - 0.004, b, -0.022, q + 0.032, honey);
      B(a, -0.028, q - 0.061, b, 0.126, q - 0.039, dark);
    }
    if (style === 'transom') {
      B(a - 0.016, -0.066, q - 0.044, b + 0.016, 0.034, q + 0.057, bed);
      B(a - 0.021, -0.081, q + 0.019, b + 0.021, -0.056, q + 0.051, ash);
    }
  }
  for (let i = 0; i < n; i++) {
    const l = a + span * i,
      c = l + span / 2;
    if (i) {
      B(l - 0.057, -0.069, z, l + 0.057, 0.203, h, m);
      B(l - 0.036, -0.099, z, l + 0.036, -0.06, h, attic ? m : ornate ? ash : bed);
    }
    if (attic || ornate || z > 11) {
      for (const u of [l + 0.073, l + span - 0.073]) {
        B(u - 0.02, 0.018, z + 0.021, u + 0.02, 0.148, attic ? h - 0.458 : h, bronze);
        B(u - 0.013, 0.005, z + 0.06, u + 0.013, 0.027, attic ? h - 0.491 : h - 0.052, lead);
      }
      for (const t of [z + 0.037, attic ? h - 0.49 : h - 0.038])
        B(l + 0.067, 0.021, t - 0.018, l + span - 0.067, 0.145, t + 0.018, bronze);
    }
    if (ornate) cusps(c, -0.064, h - 0.025, span * 0.438, m);
    if (style !== 'small') {
      // Thin lead cames sit just forward of one continuous optical surface.
      const nx = ornate || leaded || z > 11 ? 4 : 3,
        ny = Math.ceil(H / (attic || leaded || z > 11 ? 0.233 : 0.283));
      const foot = o.casement === i ? z + H * 0.673 : z;
      for (let j = 1; j < nx; j++) {
        const u = l + (j * span) / nx;
        B(u - 0.008, 0.121, foot, u + 0.008, 0.145, h, lead);
      }
      for (let j = 1; j < ny; j++) {
        const f = z + (j * H) / ny;
        if (f < foot) continue;
        // Centre the horizontal lead over the joint in the glass.
        const half = leaded ? 0.009 : 0.0075;
        face(v(l, 0.119, f - half), X.scale(span), Z.scale(2 * half), lead);
      }
    }
    // Narrow returned quoin blocks are stepped around the tall upper lights.
    if (style === 'transom' && (i === 0 || i === n - 1)) {
      const sign = i === 0 ? -1 : 1,
        p = x + sign * r;
      for (let j = 0; j < 5; j++) {
        const low = z + (H * j) / 5;
        B(
          p + sign * 0.048,
          -0.107,
          low + 0.01,
          p + sign * (j % 2 ? 0.112 : 0.187),
          0.061,
          low + H / 5 - 0.008,
          j % 3 === 1 ? ash : bed,
        );
      }
    }
    if (!leaded && d.sample() < 0.36) {
      const low = h - H * d.sample(0.14, 0.73);
      B(l + 0.052, 0.292, low, l + span - 0.051, 0.323, h, new M(d.pick([0x756657, 0x8e8172, 0x6b6761]), 0.14));
      B(l + 0.048, 0.282, low - 0.022, l + span - 0.044, 0.33, low + 0.014, bronze);
    }
    if (z < 4.4 && i === seed % n) {
      B(l + 0.066, deep - 0.27, z + 0.154, l + span - 0.066, deep, z + 0.21, oak);
      for (let j = 0; j < 5; j++) {
        const u = l + 0.12 + j * 0.063;
        B(
          u,
          deep - 0.218,
          z + 0.21,
          u + 0.055,
          deep - 0.043,
          z + d.sample(0.375, 0.526),
          new M(d.pick([0x594137, 0x68423a, 0x404758]), 0.17),
        );
      }
    }
  }
  if (seed % 4 === 0 || style === 'oriel')
    B(x - 0.21, deep - 0.31, h - 0.24, x + 0.21, deep - 0.092, h - 0.16, lamp);
  if (style === 'arch') {
    spandrel(x, -0.052, h - r * 0.61, r, r * 0.585, h + 0.065, 0.19, m);
    arch(x, -0.176, h - r * 0.61, r, r * 0.585, 0.097, 0.213, light);
  }
}
export function elevation(a, b, z, h, seed, lights, fine = true) {
  stonework(a, b, z, h, seed, lights, fine);
  lights.forEach((o, i) => {
    if (o.n) windowBay(o, seed + 7 * i);
  });
}
