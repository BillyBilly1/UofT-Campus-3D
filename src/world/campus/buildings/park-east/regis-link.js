// The modern Regis entrance is on Wellesley Street, not under the
// carriage arch. The TST photo shows the upper glazing set well back.
import { B, M, v, segment, place, quad, rod, letters, reveal, light, ash, bronze, metal } from './common.js';
import { objects } from '../../../../simulation/campus/trail-grade.js';
import { vicLandings, regisRamp } from '../../../../simulation/campus/park-steps.js';
import { landing } from '../victoria/landings.js';
const porcelain = new M(0xd9d6cc, 0.385),
  frame = new M(0xc6c7bf, 0.366),
  sand = new M(0xc7bba3, 0.0216),
  fascia = new M(0x60636a, 0.356),
  joints = new M(0x333337, 0.322),
  pane = new M(0x414e51, -6);
function cladding(f, a, b, z, h, m, n, d) {
  f.ledge(a, b, z, h, d - 0.093, d, joints);
  const nx = (b - a) / n,
    ny = (h - z) / m;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const y = z + j * ny;
      f.ledge(a + i * nx + 0.007, a + (i + 1) * nx - 0.007, y + 0.009, y + ny - 0.009, d - 0.032, d + 0.019, fascia);
    }
}
function upper(f, h) {
  const w = f.width;
  reveal(f, 0, w, 4.662, h - 1.721, {
    frame,
    divisions: 6,
    transom: 0.581,
    depth: 3.607,
    plane: -0.102,
    glass: pane,
    blind: false,
    tint: 0x413d36,
  });
  for (let i = 0; i <= 6; i++) {
    const x = (i * w) / 6;
    f.ledge(x - 0.051, x + 0.054, 4.625, h - 1.635, -0.189, 0.043, frame);
    if (i !== 6 && i !== 1 && i !== 4) {
      const u = x + w / 18;
      f.ledge(u - 0.029, u + 0.033, 4.728, h - 1.68, -0.144, 0.012, frame);
    }
  }
  f.ledge(0, w, 6.619, 6.702, -0.109, 0.026, frame);
  cladding(f, 0, w, h - 1.719, h, 3, 4, 0.081);
}
function lobby(f, z, h) {
  const w = f.width,
    a = 6.501,
    b = 8.804;
  for (const [l, r, n] of [
    [0, a, 3],
    [b, w, 2],
  ]) {
    f.ledge(l, r, z, 1.202, -0.244, 0.014, ash);
    f.ledge(l, r, 1.171, 1.319, -0.154, 0.113, frame);
    reveal(f, l, r, 1.31, 3.536, {
      plane: -0.133,
      depth: 4.575,
      frame,
      divisions: n,
      sill: false,
      glass: pane,
      blind: false,
      tint: 0x373835,
    });
    for (let j = 0; j <= n; j++) {
      const u = l + ((r - l) * j) / n;
      f.ledge(u - 0.054, u + 0.054, 1.193, 3.545, -0.171, 0.074, porcelain);
    }
  }
  reveal(f, a, b, 0.763, 3.462, {
    glass: pane,
    frame: porcelain,
    plane: -0.079,
    depth: 4.35,
    divisions: 2,
    sill: false,
    blind: false,
    tint: 0x343635,
  });
  for (const u of [0, 1, 2]) {
    const x = a + ((b - a) * u) / 2;
    f.ledge(x - 0.069, x + 0.071, 0.747, 3.524, -0.222, 0.021, porcelain);
    if (u === 2) break;
    const r = x + (b - a) / 2;
    for (const [q, t] of [
      [0.756, 1.039],
      [1.548, 1.821],
      [3.139, 3.437],
    ])
      f.ledge(x + 0.043, r - 0.041, q, t, -0.148, 0.035, porcelain);
    const p = x + (u === 0 ? 0.241 : 0.863);
    rod(f.at(p, 1.682, 0.12), f.at(p, 2.088, 0.12), 0.018, metal, 7);
  }
  f.ledge(a, b, 3.422, 3.582, -0.171, 0.033, frame);
  f.ledge(a, b, 0.074, 0.786, -0.162, 0.061, sand);
  // The horizontal and vertical name bands are applied to the glass.
  letters(f, 'REGIS', 5.33, 1.641, 1.498, 0.321, 0.077, new M(0xf5f1dd, 0.091));
  for (const [i, c] of [...'COLLEGE'].entries()) letters(f, c, 4.513, 1.506 + i * 0.254, 0.228, 0.209, 0.048, frame);
  f.ledge(0.095, 2.127, 2.137, 3.512, -0.381, -0.195, new M(0x968d7e, 0.217));
  f.ledge(2.21, 4.242, 2.186, 3.51, -0.376, -0.197, new M(0x978e80, 0.219));
  cladding(f, -0.196, w + 0.367, 3.51, 4.703, 2, 7, 0.398);
  f.ledge(-0.173, w + 0.311, 4.608, 4.758, -4.277, 0.395, fascia);
  for (const u of [0, w]) f.ledge(u - 0.086, u + 0.085, 3.411, 4.745, -4.342, 0.316, fascia);
  const u = f.at(w - 0.816, 0, -3.292),
    t = f.at(0.068, 0, -3.295);
  upper(segment([t.x, t.y], [u.x, u.y]), h);
  f.ledge(-0.086, 0.017, 4.581, h, -3.349, 0.017, fascia);
  f.ledge(0, 0.118, 4.68, h, -3.32, -3.108, fascia);
  const ret = segment([u.x, u.y], [1108.698, 26.753]);
  ret.ledge(0, ret.width, 4.688, h, -0.061, 0.015, frame);
}
function rail(x, y, z, x1, y1, z1, n, join = false) {
  const a = v(x, y, z),
    b = v(x1, y1, z1);
  for (let i = join ? 1 : 0; i <= n; i++) {
    const p = a.add(b.sub(a).scale(i / n));
    rod(p, p.add(v(0, 0, 1.064)), 0.024, frame, 6);
  }
  for (const t of [0.887, 1.041]) rod(a.add(v(0, 0, t)), b.add(v(0, 0, t)), 0.023, porcelain, 6);
}
function ramp() {
  const [a, b, y, t, z, h] = regisRamp;
  const p = (x, y, z) => v(x, y, z);
  const q = p(a, y, z),
    r = p(b, y, z),
    s = p(a, t, h),
    u = p(b, t, h);
  quad(q, r, u, s, sand);
  quad(q, s, p(a, t, 0.062), p(a, y, 0.062), ash);
  quad(r, p(b, y, 0.062), p(b, t, 0.062), u, ash);
  B(a, t - 0.033, 0.062, b + 0.184, 24.112, h, sand);
  rail(a + 0.051, y, z, a + 0.051, t, h, 5);
  rail(b - 0.059, y, z, b - 0.059, t, h, 5);
  rail(a + 0.051, t, h, a + 0.051, 24.091, h, 2, true);
  for (const x of [a, b]) {
    const w = x === a ? 0.113 : -0.114;
    quad(p(x, y, z + 0.167), p(x + w, y, z + 0.167), p(x + w, t, h + 0.167), p(x, t, h + 0.167), light);
    for (const [u, j] of [
      [x, 0],
      [x + w, 1],
    ]) {
      const pts = [p(u, y, z), p(u, t, h), p(u, t, h + 0.167), p(u, y, z + 0.167)];
      quad(...((x === a && j === 0) || (x === b && j === 1) ? pts.slice().reverse() : pts), ash);
    }
  }
  for (let i = 1; i <= 7; i++) {
    const l = q.add(s.sub(q).scale(i / 8)),
      r = u.sub(s);
    quad(l, l.add(r), l.add(r).add(v(0, 0.019, 0.004)), l.add(v(0, 0.019, 0.004)), ash);
  }
}
function terrace() {
  const [x, y, dx, dy, w, d, n, t, h, z] = vicLandings.regis;
  const top = landing('regis');
  place(v(x, y), v(-dy, dx), () => {
    for (let i = 0; i < n; i++) {
      const a = d + (i + 1) * t,
        level = top - i * h;
      B(-w, -a - 0.012, level - 0.127, w, -a + 0.139, level + 0.003, sand);
      for (let j = 1; j < 13; j++) {
        const u = -w + (2 * w * j) / 13;
        B(u - 0.006, -a + 0.137, level - 0.018, u + 0.006, -a + t - 0.008, level + 0.004, ash);
      }
    }
    // West landing and the return of the opposite cheek.
    B(w - 0.117, -d - n * t, 0.041, w + 0.219, -0.062, top + 0.157, light);
    rail(w + 0.084, -d - n * t, z, w + 0.084, -d, top, 4);
    rail(w + 0.084, -d, top, w + 0.084, -0.128, top, 1, true);
    // Bent metal bicycle racks on the side of the lower two treads.
    for (let j = 0; j < 4; j++) {
      const p = w - 0.314 - j * 0.173;
      const at = (i) =>
        v(p, -d - t * 2.327 + 0.32 * Math.cos((i * Math.PI) / 8), top - 2 * h + 0.389 * Math.sin((i * Math.PI) / 8));
      for (let i = 0; i < 8; i++) rod(at(i), at(i + 1), 0.017, frame, 5);
    }
    // Unoccupied bench. No figure model is included.
    for (const [l, r] of [
      [1.368, 3.857],
      [-5.892, -5.002],
    ]) {
      const shift = l < 0 ? 0.929 : 0;
      for (const a of [l + 0.302, r - 0.302]) {
        B(a - 0.064, shift - 0.882, top, a + 0.069, shift - 0.47, top + 0.444, lead);
        B(a - 0.071, shift - 0.558, top + 0.381, a + 0.073, shift - 0.468, top + 0.861, lead);
      }
      for (let i = 0; i < 4; i++)
        B(l, shift - 0.964 + i * 0.121, top + 0.435, r, shift - 0.863 + i * 0.121, top + 0.482, bronze);
      for (let i = 0; i < 3; i++)
        B(l, shift - 0.564, top + 0.567 + i * 0.112, r, shift - 0.477, top + 0.642 + i * 0.112, bronze);
    }
  });
  B(1109.713, 15.163, 0.108, 1119.396, 18.744, 0.177, sand);
  ramp();
  for (const o of objects) {
    if (o.tag === 1 && Math.hypot(o.x - 1111.497, o.y - 20.453) < 0.17) {
      o.x = 1106.484;
      o.y = 18.913;
    }
    if (o.tag === 1 && Math.hypot(o.x - 1118.129, o.y - 17.828) < 0.17) {
      o.x = 1120.831;
      o.y = 18.654;
    }
  }
}
const lead = new M(0x37322f, 0.35);
export function regisLink(f, z, h) {
  const w = f.width,
    { x, y } = f.o;
  if (f.n.y < -0.96 && x > 1120 && x < 1122 && y < 24) {
    lobby(f, z, h);
    terrace();
    return true;
  }
  if (f.n.x < -0.95 && x > 1109 && x < 1110 && y < 24) {
    f.ledge(0, w, z, 1.255, -0.189, 0.073, ash);
    reveal(f, 0, w, 1.255, 3.512, {
      frame,
      divisions: 2,
      depth: 1.549,
      plane: -0.166,
      glass: pane,
      sill: false,
      blind: false,
    });
    cladding(f, 0, w, 3.512, 4.733, 2, 2, 0.367);
    return true;
  }
  return false;
}
