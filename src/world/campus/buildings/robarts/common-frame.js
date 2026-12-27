// The black ties follow the folded glazing. Heavy white members stand
// independently along the inner edge of the reading gallery. Coordinates
// of the three tie nodes are fitted to Diamond Schmitt's west elevation.
import { M, B, v, rod, quad, Z, zinc, wall, edges, lid, black } from './cast.js';

const ivory = new M(0xe6e0d5, 0.23);
const coated = new M(0x242929, 0.389);
const metal = new M(0xa4a39a, 0.39);
const anodized = new M(0x535753, 0.421);
const lining = new M(0xeae3d8, 1.114);
const edge = new M(0xd3cabe, 0.33);
const floorMat = new M(0x535259, 0.119);
const warm = new M(0xdcb07c, 0.0218);
const felt = new M(0x7a7775, 0.0213);
const east = v(1, 0, 0);

export function section(a, b, depth, width, mat, normal = east) {
  const d = b.sub(a).unit(),
    r = d.cross(normal).unit(),
    s = r.cross(d).unit();
  const u = r.scale(width * 0.5),
    t = s.scale(depth * 0.5);
  const ring = [u.add(t), u.sub(t), t.add(u).scale(-1), t.sub(u)];
  for (let i = 0; i < 4; i++) {
    const p = ring[i],
      q = ring[(i + 1) % 4];
    quad(a.add(p), a.add(q), b.add(q), b.add(p), mat);
  }
  quad(...ring.map((p) => b.add(p)), mat);
  quad(...ring.reverse().map((p) => a.add(p)), mat);
}

export function mullion(a, b, normal, corner) {
  const at = (p, d) => p.add(normal.scale(d));
  const w = corner ? 0.123 : 0.061;
  section(at(a, -0.129), at(b, -0.129), 0.219, w, corner ? ivory : metal, normal);
  section(at(a, 0.014), at(b, 0.014), 0.069, w + 0.014, coated, normal);
  section(at(a, 0.055), at(b, 0.055), 0.029, w - 0.012, anodized, normal);
}

export function curtainBracing(corner, deck) {
  const low = deck[0],
    high = deck[4];
  const west = (y, z) => {
    for (let k = 3; k < 8; k++) {
      const a = corner(k, z),
        b = corner(k + 1, z);
      if (y <= b.y || k === 7) return a.add(b.sub(a).scale((y - a.y) / (b.y - a.y)));
    }
  };
  const nodes = [
    [327.488, low + 0.172],
    [319.819, high - 0.253],
    [300.987, low + 0.111],
    [261.106, high - 0.258],
  ];
  for (let i = 0; i < 3; i++) {
    const [y, z] = nodes[i],
      [end, h] = nodes[i + 1];
    const n = Math.ceil((y - end) / 1.76);
    const p = (t) => west(y + (end - y) * t, z + (h - z) * t);
    for (let j = 0; j < n; j++) {
      const a = p(j / n),
        b = p((j + 1) / n);
      const pa = a.sub(east.scale(0.171)),
        pb = b.sub(east.scale(0.171));
      section(pa, pb, 0.139, 0.163, coated);
      section(pa.sub(east.scale(0.069)), pb.sub(east.scale(0.069)), 0.016, 0.054, anodized);
      if (j % 2 === 0) {
        B(a.x - 0.164, a.y - 0.091, a.z - 0.078, a.x + 0.086, a.y + 0.091, a.z + 0.079, coated);
        rod(pa.sub(east.scale(0.096)), pa.sub(east.scale(0.06)), 0.049, metal, 6);
      }
    }
  }
  for (const [y, z] of nodes) {
    const p = west(y, z);
    B(p.x - 0.284, y - 0.254, z - 0.162, p.x + 0.13, y + 0.244, z + 0.163, coated);
    for (const s of [-1, 1])
      for (const t of [-1, 1]) {
        const q = v(p.x - 0.314, y + s * 0.145, z + t * 0.096);
        rod(q, q.add(east.scale(0.06)), 0.028, zinc, 6);
      }
  }
  // The inverted truss is behind the desks. It lands on a pier on
  // each floor, clear of the south stair and of the study alcoves.
  for (const [y, end, x] of [
    [317.46, 299.719, 336.518],
    [299.719, 272.996, 336.518],
  ]) {
    const p = (t) =>
      v(x, y + (end - y) * t, (y === 317.46 ? high : low) + (y === 317.46 ? -1 : 1) * (high - low) * t);
    for (let j = 0; j < 4; j++) {
      const a = p(j / 4),
        b = p((j + 1) / 4);
      section(a, b, 0.387, 0.546, ivory);
      section(a, a.add(b.sub(a).scale(0.052)), 0.414, 0.582, edge);
    }
  }
  for (const y of [272.996, 299.719, 317.46]) B(336.301, y - 0.208, low, 336.732, y + 0.208, high - 0.278, ivory);
  for (const y of [272.997, 288.69, 302.88, 317.432]) {
    const p = west(y, low + 0.027),
      q = west(y, high - 0.24);
    section(p.add(east.scale(0.388)), q.add(east.scale(0.388)), 0.36, 0.399, ivory);
  }
}

// Subdivide the polygon about each void. The outer, oblique margins of
// each floor continue to meet the glass while the openings remain clear.
const stair = [336.421, 261.872, 338.765, 270.226];
const reading = [337.764, 305.464, 345.436, 312.821];
function clip(ring, axis, side, at) {
  const out = [];
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length],
      d = (a[axis] - at) * side,
      e = (b[axis] - at) * side;
    if (d >= 0) out.push(a);
    if (d * e < 0) {
      const t = d / (d - e);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  });
  return out;
}
function cut(ring, [x, y, r, t]) {
  const mid = clip(clip(ring, 1, 1, y), 1, -1, t);
  return [clip(ring, 1, -1, y), clip(ring, 1, 1, t), clip(mid, 0, -1, x), clip(mid, 0, 1, r)].filter(
    (p) => p.length >= 3,
  );
}

function balcony(a, b, z) {
  const f = wall(a, b),
    w = f.width;
  const n = Math.ceil(w / 0.136);
  f.ledge(0, w, z + 0.043, z + 0.104, -0.03, 0.03, anodized);
  f.ledge(0, w, z + 1.046, z + 1.114, -0.046, 0.046, warm);
  for (let j = 0; j <= n; j++) {
    const x = (j * w) / n,
      r = j % 7 === 0 || j === n ? 0.021 : 0.009;
    f.ledge(x - r, x + r, z + (r > 0.02 ? 0 : 0.074), z + 1.052, -r, r, anodized);
  }
}

export function floorDeck(outline, z, level) {
  const roofDeck = level === 4,
    foot = level === 0;
  const wells = [];
  if (!roofDeck && !foot) wells.push(stair);
  if (level === 3) wells.push(reading);
  let surfaces = [outline];
  for (const hole of wells) {
    const [a, b, c, d] = hole;
    surfaces = surfaces.flatMap((p) => cut(p, hole));
    // Exposed fascias and separate rails at both edges of the well.
    const rim = [
      [a, b],
      [c, b],
      [c, d],
      [a, d],
    ];
    edges(rim, (f, i) => {
      f.ledge(0, f.width, z - 0.364, z - 0.008, -0.076, 0, ivory);
      f.ledge(0, f.width, z - 0.041, z + 0.007, -0.094, 0.007, warm);
      if (i === 1 || i === 3 || (hole === reading && i === 0)) {
        const l = f.at(hole === reading && i === 1 ? 1.928 : 0, 0, -0.067),
          r = f.at(f.width, 0, -0.067);
        balcony([l.x, l.y], [r.x, r.y], z);
      }
    });
  }
  for (const ring of surfaces) {
    lid(ring, z, roofDeck ? felt : floorMat);
    lid(ring, z - 0.349, foot ? metal : lining, true);
  }
  edges(outline, (f) => {
    const w = f.width;
    f.panel(0, w, z - 0.349, z, 0, edge);
    if (foot) f.ledge(0, w, z - 0.329, z - 0.071, -0.042, 0.082, coated);
    if (roofDeck) return;
    f.ledge(0, w, z - 0.31, z - 0.061, -0.062, 0.018, metal);
    f.ledge(0, w, z + 0.029, z + 0.083, -0.107, -0.043, anodized);
    f.ledge(0, w, z + 0.903, z + 0.962, -0.124, -0.045, metal);
  });
}

export function readingStair(z, h) {
  const [x, l, r, b] = stair;
  // Parallel flights with a clear landing on each floor.
  const run = (b - l) / 26,
    rise = (h - z) / 26;
  const top = (i) => z + i * rise,
    pos = (i) => l + i * run;
  for (let i = 0; i < 26; i++) {
    const a = pos(i),
      end = pos(i + 1),
      k = top(i + 1);
    B(x + 0.031, a, k - 0.109, r - 0.031, end, k, ivory);
    B(x + 0.057, a - 0.02, k - 0.023, r - 0.057, a + 0.051, k + 0.009, warm);
    B(x + 0.066, a + 0.061, k - 0.113, r - 0.066, a + 0.094, k - 0.089, new M(0xffdfb2, 1.319));
  }
  for (const a of [x + 0.127, r - 0.127]) {
    const p = (i, d) => v(a, pos(i), top(i) + d);
    section(p(0, -0.042), p(26, -0.042), 0.103, 0.283, ivory);
    section(p(0, 1.077), p(26, 1.077), 0.064, 0.062, warm);
    for (let i = 0; i <= 52; i++) {
      const radius = i % 8 === 0 ? 0.022 : 0.011;
      const k = i / 2;
      B(a - radius, pos(k) - radius, top(k) - 0.071, a + radius, pos(k) + radius, top(k) + 1.067, anodized);
    }
  }
}

export function readingSteps(z, h) {
  const [a, b, c, d] = reading;
  const rise = (h - z) / 24,
    dx = (c - a) / 24;
  for (let j = 0; j < 24; j++) {
    const x = a + dx * j,
      k = z + rise * (j + 1);
    B(x, b, z, x + dx, b + 1.851, k, warm);
    B(x - 0.023, b + 0.046, k - 0.023, x + 0.039, b + 1.813, k + 0.006, edge);
    if (j % 6) continue;
    B(x, b + 1.827, z, x + 6 * dx, d, k - rise + 0.119, ivory);
    if (j > 0) B(x - dx * 2, b + 1.829, k - rise - 0.053, x + 0.046, d, k - rise + 0.032, warm);
    const y = b + 0.937;
    B(x - 0.024, y - 0.024, k - 0.121, x + 0.024, y + 0.024, k + 0.986, black);
    section(v(x, y, k + 0.955), v(x + 6 * dx, y, k + 0.955 + 6 * rise), 0.043, 0.052, black, v(0, 1, 0));
    for (let i = 0; i < 3; i++) {
      const u = b + 2.018 + 1.392 * i;
      B(x + 0.486, u, k - rise + 0.114, x + 0.972, u + 1.131, k - rise + 0.51, metal);
      B(x + 0.431, u - 0.014, k - rise + 0.492, x + 1.003, u + 1.149, k - rise + 0.564, warm);
    }
  }
  B(c - 0.143, b + 1.841, h - 1.031, c + 0.006, d, h + 0.023, warm);
  B(c - 0.517, b + 1.841, h - 0.076, c + 0.006, d, h + 0.023, warm);
  B(c - 0.021, b + 0.916, h - 0.097, c + 0.021, b + 0.958, h + 1.168, black);
  balcony([a, d], [c, d], h);
}
