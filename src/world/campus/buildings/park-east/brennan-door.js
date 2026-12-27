// The 1939 dry garden plan and the present glass doors have the same axis.
// Both the visual treads and grade solver read this measured-wall transform.
import { M, B, v, segment, shift, rod, tri, quad, letters, metal, pair, mix, emitter } from './common.js';
import { stone, row, arch, dressed, coping, copper, frame } from './brennan-stone.js';
import { landing } from '../victoria/landings.js';
import { vicLandings } from '../../../../simulation/campus/park-steps.js';
import { block } from '../../../../engine/geometry/context.js';

const gold = new M(0xcdac68, 0.375),
  blue = new M(0x244572, 0.26),
  ivory = new M(0xe0dfce, 0.24),
  iron = new M(0x34383a, 0.4);
function crest(f, m) {
  f.ledge(m - 0.754, m + 0.754, 5.206, 6.775, -0.046, 0.086, coping);
  f.ledge(m - 0.699, m + 0.699, 5.254, 6.729, 0.067, 0.104, dressed);
  const at = (i, r, d) => f.at(m + Math.cos((i * Math.PI) / 20) * r, 6.031 + Math.sin((i * Math.PI) / 20) * r, d);
  for (let i = 0; i < 40; i++) {
    tri(f.at(m, 6.031, 0.133), at(i + 1, 0.526, 0.133), at(i, 0.526, 0.133), blue);
    for (const r of [0.401, 0.513])
      quad(at(i, r, 0.146), at(i + 1, r, 0.146), at(i + 1, r + 0.023, 0.146), at(i, r + 0.023, 0.146), gold);
    const a = (i * 2 * Math.PI) / 40 + 0.05;
    const p = f.at(m + 0.469 * Math.cos(a), 6.031 + 0.469 * Math.sin(a), 0.149);
    if (i % 5 !== 0) rod(mix(p, at(i, 0.413, 0.149), 0.386), mix(p, at(i + 1, 0.533, 0.149), 0.454), 0.011, ivory, 4);
  }
  // Enamel shield, pale quarters, gilt wing feathers, cross and open book.
  for (const s of pair) {
    const pt = (x, z, d = 0.165) => f.at(m + s * x, z, d);
    const edge = [pt(0, 5.681), pt(0.19, 5.79), pt(0.265, 5.925), pt(0.265, 6.249), pt(0, 6.249)];
    for (let i = 0; i < 4; i++) {
      const a = edge[i],
        b = edge[i + 1],
        c = pt(0.008, 5.995);
      if (s === 1) tri(b, a, c, ivory);
      else tri(a, b, c, ivory);
      rod(a, b, 0.019, gold, 5);
    }
    for (let i = 0; i < 4; i++) rod(pt(0.046, 6.485), pt(0.141 + i * 0.068, 6.601 + i * 0.035), 0.023, gold, 5, 0.012);
    rod(pt(0.011, 6.143, 0.183), pt(0.216, 6.174, 0.183), 0.035, gold, 5);
    rod(pt(0.034, 6.036, 0.183), pt(0.226, 6.067, 0.183), 0.038, blue, 5);
  }
  f.ledge(m - 0.021, m + 0.021, 5.728, 6.271, 0.167, 0.19, blue);
  f.ledge(m - 0.229, m + 0.229, 5.888, 5.956, 0.171, 0.201, blue);
  letters(f, 'BRENNAN HALL', m, 5.316, 1.266, 0.126, 0.117, metal);
}

function flag(f, m) {
  const origin = f.at(m, 6.83, 0.154),
    end = f.at(m, 8.164, 3.436);
  rod(origin, end, 0.036, frame, 8);
  rod(end, end.add(v(0, 0, 0.056)), 0.071, gold, 8);
  const red = new M(0xac2831, 0.18),
    white = new M(0xeee3ce, 0.17);
  // The folded cloth hangs from the sloping staff, as in the student entrance photos.
  const point = (u, t) =>
    mix(origin, end, 0.695 + u * 0.293)
      .add(f.u.scale(t * (0.225 + 0.077 * Math.sin(9 * u))))
      .add(v(0, 0, -t * (1.66 + 0.072 * Math.sin(7 * u))));
  for (let j = 0; j < 12; j++) {
    const u = j / 12,
      w = (j + 1) / 12;
    for (let k = 0; k < 4; k++) {
      const p = [point(u, k / 4), point(w, k / 4), point(w, (k + 1) / 4), point(u, (k + 1) / 4)];
      const paint = k === 0 || k === 3 ? red : white;
      quad(...p, paint);
      quad(...p.reverse(), paint);
    }
  }
  const leaf = [
    [0, 0.32],
    [0.082, 0.397],
    [0.151, 0.37],
    [0.13, 0.472],
    [0.27, 0.425],
    [0.247, 0.496],
    [0.344, 0.507],
    [0.137, 0.59],
    [0.169, 0.63],
    [0.021, 0.612],
    [0.012, 0.689],
    [0, 0.689],
  ];
  for (const side of pair)
    for (const s of pair)
      for (let i = 0; i < leaf.length - 1; i++) {
        const p = ([x, y]) => point(0.5 + s * x, y).add(f.u.scale(side * 0.018));
        const q = [p([0, 0.539]), p(leaf[i]), p(leaf[i + 1])];
        tri(...q, red);
        tri(...q.reverse(), red);
      }
}

function steps(f, m) {
  const [, , , , w, depth, n, tread, rise, base] = vicLandings.brennan;
  const top = landing('brennan'),
    length = depth + n * tread;
  B(1188.28, 250.78, 0.045, 1191.7, 251.77, base, dressed);
  function obstacle(a, b, d, e) {
    const p = f.at(a, 0, d),
      q = f.at(b, 0, e);
    block(p.x, p.y, q.x, q.y);
  }
  for (const s of pair) {
    const x = m + s * (w + 0.145);
    obstacle(x - 0.141, x + 0.141, 0.041, length + 0.036);
    f.ledge(x - 0.148, x + 0.148, 0.063, top + 0.47, 0.048, depth, coping);
    f.ledge(x - 0.172, x + 0.172, top + 0.469, top + 0.583, 0.046, depth + 0.01, dressed);
    for (let i = 0; i < n; i++) {
      const d = depth + i * tread,
        h = top + 0.47 - i * rise;
      f.ledge(x - 0.148, x + 0.148, 0.084, h - rise, d, d + tread, coping);
      const corner = (j, t, k) => f.at(x + 0.168 * j, h + (k ? 0.113 - t * rise : -rise), d + t * tread);
      quad(corner(1, 0, 1), corner(1, 1, 1), corner(-1, 1, 1), corner(-1, 0, 1), dressed);
      for (const j of pair) {
        const slab = [corner(j, 0, 0), corner(j, 1, 0), corner(j, 1, 1), corner(j, 0, 1)];
        quad(...(j > 0 ? slab : slab.reverse()), dressed);
      }
    }
    f.ledge(x - 0.199, x + 0.199, 0.111, base + 0.811, length - 0.31, length + 0.061, dressed);
    f.ledge(x - 0.214, x + 0.214, base + 0.788, base + 0.844, length - 0.366, length + 0.072, coping);
  }
  for (const k of [0, 0.114]) {
    const a = f.at(m, top + 0.965 - k, depth - 0.16),
      b = f.at(m, base + 1.065 - k, length - 0.12);
    rod(a, b, 0.032, iron, 8);
    rod(a, f.at(m, top + 0.965 - k, depth - 0.43), 0.032, iron, 8);
    if (k) continue;
    for (let i = 0; i < 6; i++) {
      const p = mix(a, b, i / 5);
      rod(p, p.sub(v(0, 0, 1.016)), 0.027, iron, 7);
      if (i < 5) rod(p.sub(v(0, 0, 0.984)), mix(a, b, (i + 1) / 5).sub(v(0, 0, 0.12)), 0.015, iron, 5);
    }
    rod(f.at(m, top + 0.965, depth - 0.43), f.at(m, top, depth - 0.43), 0.031, iron, 7);
  }
  obstacle(m - 0.053, m + 0.053, depth - 0.44, length - 0.081);
  obstacle(m - 1.745, m + 1.745, 0.05, 0.748);
  return top;
}

export function portal(f) {
  const m = f.width / 2,
    low = steps(f, m),
    inner = 1.831,
    outer = 2.984,
    head = 12.812;
  const front = shift(f, 1.272, m - inner, m + inner),
    c = inner;
  for (const s of pair) {
    const u = m + s * outer,
      t = m + s * inner;
    const face = s < 0 ? segmentPoints(u, 0, t, 1.272) : segmentPoints(t, 1.272, u, 0);
    function segmentPoints(a, d, b, e) {
      const p = f.at(a, 0, d),
        q = f.at(b, 0, e);
      return segment([p.x, p.y], [q.x, q.y]);
    }
    row(face, 0, face.width, -0.14, 6.79, 2.03, 3.637, [[face.width / 2, 0.652, 1]]);
    row(face, 0, face.width, 6.79, head, 7.051, 11.649, [[face.width / 2, 1.382, 2]], true);
    for (let i = 0; i < 5; i++) {
      const p = face.at(((i + 0.5) * face.width) / 5, 0, 0.015);
      block(p.x - 0.148, p.y - 0.148, p.x + 0.148, p.y + 0.148);
    }
    for (const h of [6.806, 11.779, 12.685])
      face.ledge(-0.039, face.width + 0.039, h, h + 0.138, -0.096, 0.109, coping);
    stone(f, s < 0 ? 0 : u, s < 0 ? u : f.width, -0.14, head);
  }
  const r = 1.002;
  stone(front, 0, c - r, -0.14, 6.79);
  stone(front, c + r, front.width, -0.14, 6.79);
  stone(front, c - r, c + r, -0.14, low);
  arch(front, c, r, low, 3.492, 6.79, true);
  for (const s of pair) {
    const x = c + s * 0.148,
      pane = -0.285;
    for (const h of [2.48, 3.045]) front.ledge(x - 0.023, x + 0.023, h, h + 0.045, pane - 0.04, pane + 0.133, metal);
    rod(front.at(x, 2.466, pane + 0.128), front.at(x, 3.118, pane + 0.128), 0.022, metal, 7);
    const label = c + s * 0.536;
    front.ledge(label - 0.392, label + 0.392, 2.824, 3.025, pane - 0.05, pane, blue);
    letters(front, 'STUDENT SERVICES', label, 2.893, 0.691, 0.072, pane + 0.012, ivory);
  }
  row(front, 0, front.width, 6.79, head, 7.051, 11.649, [[c, 3.212, 4]], true);
  for (const h of [6.806, 11.779, 12.685])
    front.ledge(-0.057, front.width + 0.057, h, h + 0.138, -0.044, 0.109, coping);
  for (const u of [c - 0.671, c + 0.671]) front.ledge(u - 0.046, u + 0.046, 12.336, 12.842, 0, 0.167, metal);
  quad(
    f.at(m + outer, head),
    f.at(m + inner, head, 1.277),
    f.at(m - inner, head, 1.277),
    f.at(m - outer, head),
    copper,
  );
  const dx = (m * (14.93 - 13.08)) / (19.389 - 13.08);
  row(f, dx, f.width - dx, head, 14.93, 13.002, 14.55, [[m, 4.518, 5]]);
  for (const s of pair) {
    const a = s < 0 ? 0 : f.width,
      b = a - s * dx;
    stone(f, Math.min(a, b), Math.max(a, b), head, 13.08);
    const edges = [f.at(a, 13.08), f.at(b, 13.08), f.at(b, 14.93)];
    tri(...(s < 0 ? edges.reverse() : edges), dressed);
  }
  crest(front, c);
  flag(front, c);
  emitter(front.at(c, 4.136, -1.09), 5.73, 11, 0xffdda8);
}
