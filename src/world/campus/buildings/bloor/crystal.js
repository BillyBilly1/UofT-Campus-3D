// Lee-Chin Crystal. Five intersecting, closed polyhedra with separate
// glazing and reveal planes. All coordinates refer to the city's street
// grid. The out-of-plumb folds are estimates from oblique views, not a scan.
import { M, v, Z, rod, quad, tri, mix, glazing, upperPane, charcoal, zinc, lamp } from './detail.js';
const cladding = [0xb8bfc5, 0xc6c9cb, 0xa7b1bc, 0xc9ced0, 0xb0b6ba, 0xb6bfc9].map((c) => new M(c, 0.48));
const soffit = new M(0x45494e, 0.43),
  gasket = new M(0x283440, 0.42);
const dot = (p, q) => p.x * q.x + p.y * q.y + p.z * q.z;
const sheet = (poly, m, shift = v(0, 0)) => {
  for (let i = 2; i < poly.length; i++) tri(poly[0].add(shift), poly[i - 1].add(shift), poly[i].add(shift), m);
};
function clip(points, value) {
  const out = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[i],
      b = points[(i + 1) % points.length],
      u = value(a),
      w = value(b);
    if (u >= 0) out.push(a);
    if (u * w < 0) out.push(mix(a, b, u / (u - w)));
  }
  return out;
}
// Intersect the panel plane with parallel station planes. This also works
// on the upside-down soffits and avoids painting lines onto the metal.
function bars(poly, dir, step, depth, width, m) {
  const s = poly.map((p) => dot(p, dir)),
    start = Math.min(...s),
    end = Math.max(...s);
  for (let d = Math.ceil(start / step) * step; d < end; d += step) {
    const nodes = [];
    for (let i = 0; i < s.length; i++) {
      const j = (i + 1) % s.length;
      if (s[i] < d !== s[j] < d) nodes.push(mix(poly[i], poly[j], (d - s[i]) / (s[j] - s[i])).add(depth));
    }
    if (nodes.length === 2 && nodes[0].sub(nodes[1]).len() > 0.08) rod(nodes[0], nodes[1], width, m, 4);
  }
}
function facet(a, b, c, centre, k, style) {
  let normal = b.sub(a).cross(c.sub(a)).unit();
  if (dot(a.sub(centre), normal) < 0) {
    [b, c] = [c, b];
    normal = normal.scale(-1);
  }
  const poly = [a, b, c];
  const tangent = b.sub(a).unit(),
    cross = normal.cross(tangent);
  const along = tangent.add(cross.scale(style % 2 ? 0.25 : -0.68)).unit();
  const paint = normal.z < -0.55 ? soffit : cladding[k % cladding.length];
  if (!style) {
    sheet(poly, paint);
    if (normal.z > 0.26) bars(poly, along, 0.83, normal.scale(0.008), 0.018, zinc);
    return;
  }
  const dir = tangent.add(cross.scale(style === 1 ? -0.39 : style === 2 ? 0.62 : 1.61)).unit();
  const stations = poly.map((p) => dot(p, dir)),
    d = Math.min(...stations),
    w = Math.max(...stations) - d;
  const cuts =
    style === 1
      ? [
          [0.15, 0.193],
          [0.285, 0.32],
          [0.51, 0.679],
        ]
      : style === 2
        ? [
            [0.22, 0.46],
            [0.725, 0.756],
          ]
        : [
            [0.18, 0.24],
            [0.46, 0.514],
            [0.73, 0.887],
          ];
  const band = (l, r) =>
    clip(
      clip(poly, (p) => dot(p, dir) - d - w * l),
      (p) => d + w * r - dot(p, dir),
    );
  const rib = normal.cross(dir).unit();
  function ribbon(glass, broad = false) {
    if (glass.length < 3) return;
    sheet(glass, glazing(upperPane), normal.scale(-0.147));
    sheet(glass, new M(k % 2 ? 0x253c48 : 0x273539, 0.3791 + k * 0.00001), normal.scale(-1.99));
    bars(glass, rib, 1.72, normal.scale(-0.105), 0.073, gasket);
    bars(glass, dir, 1.43, normal.scale(-0.112), 0.052, charcoal);
    bars(glass, dir.add(rib).unit(), 3.9, normal.scale(-0.97), 0.11, zinc);
    if (broad) bars(glass, dir, 5.61, normal.scale(-1.29), 0.054, lamp);
    for (let i = 0; i < glass.length; i++) {
      const p = glass[i],
        q = glass[(i + 1) % glass.length],
        o = normal.scale(-2);
      quad(p, q, q.add(o), p.add(o), gasket);
      if (p.sub(q).len() > 0.01) rod(p, q, 0.119, gasket, 5);
    }
  }
  // On the street-facing folds a second, narrow diagonal window cuts
  // across the metal courses. Subdivide only solid panels at crossings.
  const diagonal = rib.add(dir.scale(k % 2 ? 0.53 : -0.61)).unit();
  const line = dot(mix(a, mix(b, c, 0.5), 0.63), diagonal);
  function clad(piece) {
    if (piece.length < 3) return;
    sheet(piece, paint);
    bars(piece, along, 0.476, normal.scale(0.006), 0.016, zinc);
  }
  function between(l, r) {
    const metal = band(l, r);
    if (k > 1 || normal.y < 0.27 || w < 18 || style === 1) return clad(metal);
    const offset = (p) => dot(p, diagonal) - line;
    clad(clip(metal, (p) => offset(p) - 0.36));
    clad(clip(metal, (p) => -0.36 - offset(p)));
    ribbon(
      clip(
        clip(metal, (p) => offset(p) + 0.36),
        (p) => 0.36 - offset(p),
      ),
    );
  }
  let last = -0.01;
  for (const [l, r] of cuts) {
    between(last, l);
    ribbon(band(l, r), r - l > 0.13);
    last = r;
  }
  between(last, 1.01);
}
// The first four points describe the base, the second four describe its
// independent high corners. The front seam runs from the low west corner
// to the high east one, or vice versa according to the actual fold.
function shard(base, top, styles, flip = false) {
  const p = [...base, ...top].map((q) => v(...q));
  const ctr = p.reduce((a, b) => a.add(b)).scale(1 / 8);
  const planes = [
    [0, 1, 5, 4],
    [1, 2, 6, 5],
    [2, 3, 7, 6],
    [3, 0, 4, 7],
    [4, 5, 6, 7],
    [3, 2, 1, 0],
  ];
  for (let i = 0; i < planes.length; i++) {
    const corners = planes[i].map((j) => p[j]);
    if (flip && (i === 0 || i === 4)) corners.push(corners.shift());
    const [a, b, c, d] = corners;
    facet(a, b, c, ctr, 2 * i, styles[2 * i]);
    facet(a, c, d, ctr, 2 * i + 1, styles[2 * i + 1]);
    if (i < 5) {
      rod(a, c, 0.072, zinc, 5);
      rod(a, b, 0.09, zinc, 5);
      rod(b, c, 0.09, zinc, 5);
    }
  }
}
export function crystal() {
  // Eastern prow, the high transverse gallery, the projecting entrance
  // fold, the western theatre and the sloping return to the south.
  shard(
    [
      [864.9, 604.6, 0.19],
      [897.45, 610.71, 0.19],
      [889, 558, 0.19],
      [866, 561, 0.19],
    ],
    [
      [863.7, 603, 19.1],
      [879.9, 618.18, 25.8],
      [874, 569.3, 35.5],
      [860.2, 564.8, 24.7],
    ],
    [2, 3, 1, 1, 0, 0, 2, 0, 0, 1],
  );
  shard(
    [
      [843, 585, 0.18],
      [865.3, 590, 0.18],
      [888.7, 542, 0.18],
      [846, 541, 0.18],
    ],
    [
      [836.7, 589.2, 25.3],
      [868.8, 596.4, 30.8],
      [886.7, 541.5, 32.1],
      [854.9, 552.7, 30.2],
    ],
    [1, 0, 3, 0, 0, 0, 0, 0, 0, 0],
    true,
  );
  shard(
    [
      [846.78, 598.78, 4.81],
      [862.66, 599.1, 5.1],
      [872, 579, 4.86],
      [843, 578, 4.8],
    ],
    [
      [832.26, 599, 19.8],
      [862.65, 610.16, 24.7],
      [861.16, 584.1, 25.02],
      [836.68, 577, 19.3],
    ],
    [2, 3, 0, 2, 0, 0, 0, 1, 1, 0],
    true,
  );
  shard(
    [
      [814.68, 600.67, 0.19],
      [846.78, 598.78, 0.19],
      [854, 552, 0.19],
      [824.44, 579.91, 0.19],
    ],
    [
      [811.1, 598.2, 15.4],
      [828.94, 604.8, 32.5],
      [855.45, 551.24, 25.3],
      [829.41, 564.7, 20.2],
    ],
    [3, 2, 1, 0, 0, 0, 1, 3, 0, 1],
  );
  shard(
    [
      [822, 575, 0.21],
      [843.8, 570, 0.21],
      [852.9, 541.6, 0.18],
      [819.8, 522.3, 0.18],
    ],
    [
      [835.3, 578.6, 20.4],
      [841.9, 572, 29.3],
      [851.4, 531.1, 33.7],
      [816.9, 520, 29.3],
    ],
    [0, 1, 0, 0, 0, 0, 2, 0, 0, 0],
  );
}
