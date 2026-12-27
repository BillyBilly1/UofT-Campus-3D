import {
  B,
  X,
  Y,
  Z,
  v,
  place,
  group,
  quad,
  tri,
  face,
  rod,
  panel,
  glazing,
  cream,
  zinc,
  ash,
  lead,
  brass,
  charcoal,
  oak,
  curtain,
  pair,
  door,
  emitter,
  opening,
  arch,
} from '../bloor/detail.js';
import { mat, title, ink, white, lit, roundel, wine } from './counter.js';
import { masonry, windowBay, arch as courses, shaft } from '../circle-north-stone.js';
import { boxGarden } from '../bloor-central/fittings.js';
import { plate } from '../charles/parts.js';
const block = mat(0x54504d, 0.0216),
  dry = mat(0x696360, 0.0216),
  granite = mat(0x9c8b79, 0.0212),
  clay = mat(0x8d493e, 0.0215),
  felt = mat(0x4a494e, 0.29),
  glass = mat(0xcad3d0, -7),
  salt = mat(0xb8ada2, 0.0212),
  brownstone = mat(0x754b41, 0.0212),
  darkOak = mat(0x553128, 0.0218),
  mortar = 0x383536;
function field(w, h, holes, seed = 427) {
  masonry(0, w, -0.004, 0.137, h, holes, seed, 0x555352, 0.294, mortar);
}
function lamp(x, y, z) {
  B(x - 0.112, y, z - 0.159, x + 0.113, y + 0.137, z + 0.16, brass);
  rod(v(x, y, z), v(x, y - 0.303, z), 0.026, lead, 6);
  rod(v(x, y - 0.31, z - 0.161), v(x, y - 0.31, z + 0.163), 0.137, lit, 10);
  for (const t of pair) {
    rod(v(x, y - 0.31, z + t * 0.151), v(x, y - 0.31, z + t * 0.181), 0.156, lead, 8);
    B(x + t * 0.132 - 0.011, y - 0.35, z - 0.161, x + t * 0.132 + 0.011, y - 0.301, z + 0.161, lead);
  }
  rod(v(x, y - 0.31, z + 0.181), v(x, y - 0.31, z + 0.269), 0.181, lead, 8, 0.026);
}
function entry(x, r, threshold, run) {
  const head = threshold + 2.345;
  for (let k = 0; k < 3; k++) {
    const s = r + 0.153 * k;
    courses(
      x,
      -0.155 - 0.115 * k,
      head,
      s,
      s * 0.846,
      0.154,
      0.402,
      k === 2 ? granite : brownstone,
      k === 2 ? 23 : 19,
    );
    for (const t of pair) {
      const u = x + t * (s + 0.081);
      shaft(u, -0.111 * k, threshold + 0.177, head, 0.084, k === 2 ? granite : brownstone);
      B(u - 0.102, -0.263 - 0.096 * k, threshold, u + 0.111, 0.217, threshold + 0.324, dry);
      for (let i = 0; i < 3; i++)
        B(
          u - 0.109,
          -0.243 - 0.099 * k,
          head - 0.129 + i * 0.057,
          u + 0.112,
          0.164,
          head - 0.083 + i * 0.057,
          salt,
        );
    }
  }
  panel(x - r, x + r, 0.664, threshold, head, glass);
  for (const t of pair) {
    const u = x + t * r;
    quad(v(u, -0.035, threshold), v(u, 0.883, threshold), v(u, 0.883, head), v(u, -0.035, head), dry);
    const m = x + t * r * 0.5;
    B(m - 0.493 * r, 0.411, threshold, m + 0.493 * r, 0.626, head, darkOak);
    for (let j = 0; j < 8; j++) {
      const p = m - r * 0.477 + j * r * 0.121;
      B(p, 0.371, threshold + 0.062, p + 0.112 * r, 0.422, head - 0.064, oak);
    }
    for (const z of [0.323, 1.04, 1.968]) {
      B(m - r * 0.479, 0.317, threshold + z, m + r * 0.491, 0.378, threshold + z + 0.062, ink);
      for (let j = 0; j < 6; j++) {
        const l = m - r * 0.393 + j * r * 0.154;
        rod(v(l, 0.283, threshold + z + 0.031), v(l, 0.32, threshold + z + 0.031), 0.023, brass, 5);
      }
    }
    const p = x + t * 0.173;
    B(p - 0.083, 0.303, threshold + 0.872, p + 0.082, 0.381, threshold + 1.331, brass);
    rod(v(p, 0.217, threshold + 0.916), v(p, 0.217, threshold + 1.29), 0.027, brass, 7);
    for (const d of [0.916, 1.29]) rod(v(p, 0.216, threshold + d), v(p, 0.318, threshold + d), 0.023, brass, 7);
  }
  const radial = (i, y) =>
    v(x + r * Math.cos((i * Math.PI) / 18), y, head + r * 0.846 * Math.sin((i * Math.PI) / 18));
  for (let i = 0; i < 18; i++) {
    const p = radial(i, 0.144),
      q = radial(i + 1, 0.144);
    quad(p, v(p.x, 0.144, head + r * 0.854 + 0.018), v(q.x, 0.144, head + r * 0.854 + 0.018), q, dry);
    tri(v(x, 0.479, head), radial(i, 0.479), radial(i + 1, 0.479), i % 2 ? wine : lead);
    quad(radial(i, 0), radial(i + 1, 0), radial(i + 1, 0.49), radial(i, 0.49), brownstone);
    if (!(i % 2)) rod(v(x, 0.371, head), radial(i, 0.371), 0.027, brass, 5);
  }
  B(x - r, 0.302, head - 0.048, x + r, 0.492, head + 0.107, darkOak);
  lamp(x, -0.393, head + r * 0.846 + 0.704);
  B(x - r - 0.311, -0.693, 0.117, x + r + 0.311, 0.679, threshold, granite);
  const count = Math.ceil((threshold - 0.18) / 0.159);
  for (let i = 0; i < count; i++) {
    const y = -0.689 - run * (1 - i / count),
      z = 0.18 + ((threshold - 0.18) * (i + 1)) / count;
    B(x - r - 0.168, y, 0.102, x + r + 0.168, y + run / count + 0.013, z, dry);
    B(x - r - 0.184, y - 0.029, z - 0.063, x + r + 0.184, y + run / count + 0.01, z + 0.008, salt);
  }
  for (const t of pair) {
    const p = x + t * (r + 0.094);
    for (const z of [0.361, 0.943]) rod(v(p, -0.69 - run, 0.321 + z), v(p, -0.674, threshold + z), 0.034, ink, 7);
    for (let j = 0; j <= count; j++) {
      const d = -0.687 - run * (1 - j / count),
        z = 0.314 + ((threshold - 0.314) * j) / count;
      rod(v(p, d, z - 0.141), v(p, d, z + 0.947), j % 3 ? 0.014 : 0.027, ink, 6);
    }
  }
  emitter(v(x, -0.621, head + 0.55), 4.35, 22, 0xffdda8, 2);
}
function directory(x, y) {
  // Glass-mounted directory photographed on Bloor, separate from the door.
  for (const t of pair) B(x + t * 1.08 - 0.044, y, 0.14, x + t * 1.08 + 0.044, y + 0.079, 1.997, lead);
  for (const z of [0.582, 1.889]) B(x - 1.126, y - 0.012, z, x + 1.126, y + 0.133, z + 0.143, lead);
  title('TRINITY-ST PAULS CENTRE', x, y - 0.038, 1.957, 1.937, 0.105, brass);
  panel(x - 1.036, x + 1.036, y + 0.084, 0.724, 1.896, glass);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 6; i++) {
      const a = x - 0.937 + j * 0.997;
      panel(a, a + 0.41 + 0.137 * ((i + j) % 4), y + 0.037, 0.837 + 0.154 * i, 0.866 + 0.154 * i, white);
    }
}
function ring(x, z, r, t, y, m, n = 36) {
  const p = (i, s, d) => v(x + s * Math.cos((i * Math.PI * 2) / n), d, z + s * Math.sin((i * Math.PI * 2) / n));
  for (let i = 0; i < n; i++) {
    const a = i + 0.014,
      b = i + 0.987;
    quad(p(a, r, y), p(a, r + t, y), p(b, r + t, y), p(b, r, y), m);
    quad(p(a, r, y), p(b, r, y), p(b, r, 0.24), p(a, r, 0.24), dry);
    quad(p(a, r + t, y), p(a, r + t, 0), p(b, r + t, 0), p(b, r + t, y), block);
  }
}
function tracery(x, z, r, sills) {
  const cols = [0x806947, 0x708283, 0xbbb497, 0x864133, 0x544736, 0x527580].map((k, j) =>
    mat(k, 0.37911 + j * 0.00008),
  );
  for (let i = 0; i < 32; i++) {
    const p = (n, d, y) =>
      v(x + r * d * Math.cos((n * Math.PI) / 16), y, z + r * d * Math.sin((n * Math.PI) / 16));
    tri(v(x, 0.46, z), p(i, 1, 0.46), p(i + 1, 1, 0.46), cols[(i * 7) % 6]);
    tri(v(x, 0.213, z), p(i, 1, 0.213), p(i + 1, 1, 0.213), glass);
    if (i % 2 === 0) rod(p(i, 0.151, 0.054), p(i, 1, 0.054), 0.032 * r, granite, 5);
    if (i % 4 === 0) ring(p(i, 0.683, 0).x, p(i, 0.683, 0).z, 0.192 * r, 0.035 * r, 0.023, salt, 10);
  }
  ring(x, z, r, 0.113 * r, -0.109, granite);
  ring(x, z, r * 1.094, 0.069 * r, -0.172, salt);
  ring(x, z, 0.362 * r, 0.045 * r, 0.048, salt, 20);
  ring(x, z, 0.1 * r, 0.045 * r, 0.024, granite, 14);
  if (sills) B(x - r - 0.24, -0.14, z - r - 0.394, x + r + 0.24, 0.02, z - r - 0.211, granite);
}
function gable(width, height, peak, d, m, large) {
  // Round window pierced through the gable, including circular soffit.
  const x = width / 2,
    z = height * 0.754,
    r = large ? 2.84 : 2.14;
  const lo = z - r,
    hi = z + r;
  const windows = [[x, lo, z, r, r]];
  for (const s of pair) windows.push([x + s * (r + 1.253), z - 1.697, z - 0.874, 0.818, 0.821]);
  for (let i = 0; i < (large ? 9 : 7); i++)
    windows.push([(width * (i + 0.5)) / (large ? 9 : 7), lo - 1.61, lo - 0.77, 0.37, 0.37]);
  const bays = large ? 6 : 5;
  for (let i = 0; i < bays; i++)
    windows.push([(width * (i + 0.5)) / bays, 1.47, Math.min(4.48, lo - 2.23) - 0.62, 0.62, 0.62]);
  field(width, height, windows, large ? 1081 : 351);
  const rim = (i, s) => v(x + s * Math.cos((i * Math.PI) / 24), 0, z + s * Math.sin((i * Math.PI) / 24));
  for (let i = 0; i < 48; i++) {
    const point = (j) =>
      rim(j, r / Math.max(Math.abs(Math.cos((j * Math.PI) / 24)), Math.abs(Math.sin((j * Math.PI) / 24))));
    quad(rim(i, r), point(i), point(i + 1), rim(i + 1, r), m);
  }
  panel(0, x - r, 0, lo, hi, m);
  panel(x + r, width, 0, lo, hi, m);
  panel(0, width, 0, hi, height, m);
  tracery(x, z, r, false);
  for (const u of [x - r - 1.253, x + r + 1.253]) {
    roundel(u, -0.012, z - 0.874, 0.782, ink);
    roundel(u, -0.023, z - 0.874, 0.697, mat(0x756658, 0.37913));
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4;
      rod(
        v(u, -0.057, z - 0.874),
        v(u + 0.704 * Math.cos(a), -0.057, z - 0.874 + 0.704 * Math.sin(a)),
        0.033,
        granite,
        5,
      );
    }
    ring(u, z - 0.874, 0.771, 0.118, -0.14, salt, 22);
  }
  const count = large ? 9 : 7;
  for (let j = 0; j < count; j++) {
    const w = width / count,
      l = j * w,
      c = l + w * 0.5;
    panel(l, c - 0.37, 0, lo - 1.94, lo, m);
    panel(c + 0.37, l + w, 0, lo - 1.94, lo, m);
    panel(c - 0.37, c + 0.37, 0, lo - 1.94, lo - 1.61, m);
    opening(c, 0, lo - 1.61, lo - 0.405, 0.74, lo, m, granite, true, 1, j + 38);
  }
  const n = large ? 6 : 5;
  for (let i = 0; i < n; i++) {
    const c = (width * (i + 0.5)) / n,
      dx = width / (2 * n),
      top = lo - 1.94;
    panel(c - dx, c - 0.62, 0, 0.112, top, m);
    panel(c + 0.62, c + dx, 0, 0.112, top, m);
    panel(c - 0.62, c + 0.62, 0, 0.112, 1.47, m);
    opening(c, 0, 1.47, Math.min(4.48, top - 0.29), 1.24, top, m, granite, true, 2, i + 89);
    if (i === n - 1 || !i) B(c - dx, -0.212, 0.11, c - dx + 0.332, 0.02, height, m);
  }
  for (const a of [0.497, lo - 1.928, lo - 0.184]) B(-0.03, -0.236, a, width + 0.03, 0.15, a + 0.194, granite);
  tri(v(0, 0, height), v(width, 0, height), v(x, 0, peak), m);
  for (let j = 0; j < 18; j++) {
    const rise = (peak - height) / 18;
    masonry(
      ((j + 1) * x) / 18 - 0.085,
      width - ((j + 1) * x) / 18 + 0.085,
      -0.005,
      height + j * rise,
      height + (j + 1) * rise,
      [],
      427 + j,
      0x504d4a,
      rise + 0.01,
      mortar,
    );
  }
  tri(v(width, d, height), v(0, d, height), v(x, d, peak), m);
  for (const u of [0, width]) {
    quad(v(u, -0.161, height), v(x, -0.161, peak), v(x, d, peak), v(u, d, height), felt);
    rod(v(u, -0.262, height), v(x, -0.262, peak), 0.145, granite, 5);
    for (let j = 0; j < 13; j++) {
      const t = j / 13,
        a = u + (x - u) * t;
      rod(v(a, -0.175, height + t * (peak - height)), v(a, d, height + t * (peak - height)), 0.032, lead, 4);
    }
    B(u - 0.214, -0.19, height - 0.711, u + 0.224, 0.212, height + 0.712, block);
    rod(v(u, 0, height + 0.719), v(u, 0, height + 2.026), 0.48, lead, 4, 0.026);
  }
  place(v(width, d), X.scale(-1), () => {
    const holes = Array.from({ length: 4 }, (_, j) => [(width * (j + 0.5)) / 4, 2.06, 4.439, 0.773, 0.712]);
    field(width, height, holes, 887);
    holes.forEach((h, j) => windowBay(h, 42 + j));
  });
  for (const u of [0, width]) B(u - 0.091, 0.073, 0.117, u + 0.091, d, height, m);
  for (const t of pair) {
    const u = x + t * (x - 0.472);
    rod(v(u, -0.263, 0.504), v(u, -0.263, height + 0.158), 0.062, lead, 6);
    for (let z = 0.92; z < height; z += 1.53) B(u - 0.084, -0.342, z, u + 0.084, 0.032, z + 0.093, granite);
  }
  for (let j = 0; j < 5; j++)
    B(
      x - 0.37 + j * 0.161,
      -0.064,
      height + 0.421,
      x - 0.278 + j * 0.161,
      0.038,
      height + 1.822 - Math.abs(j - 2) * 0.24,
      ink,
    );
  rod(v(x, 0, peak), v(x, 0, peak + 1.531), 0.053, lead, 6);
  rod(v(x - 0.38, 0, peak + 1.049), v(x + 0.38, 0, peak + 1.049), 0.058, lead, 5);
}
function steeple(x, y, w, h, roof, large) {
  const r = w / 2;
  group('Bloor Annex / Trinity St Paul’s · ' + (large ? 'east belfry' : 'west stair tower'));
  for (const [a, b, t] of [
    [-r, -r, X],
    [r, -r, Y],
    [r, r, X.scale(-1)],
    [-r, r, Y.scale(-1)],
  ])
    place(v(x + a, y + b), t, () => {
      const portal = large ? (a === r && b === -r) || (a === r && b === r) : a === r && b === r;
      const rr = large ? 1.611 : 1.18;
      const sill = large ? 1.491 : 0.873;
      const holes = portal ? [[r, sill, sill + 2.345, rr, rr * 0.854]] : [];
      if (large) holes.push([r, h - 5.67, h - 3.452, r * 0.468, r * 0.468]);
      field(w, h, holes, Math.round(341 + h * 17 + a));
      if (portal) entry(r, rr, sill, large ? 2.91 : 1.373);
      else {
        B(r - 1.185, -0.113, 3.819, r + 1.188, 0.141, 5.453, dry);
        for (let k = 0; k < 7; k++)
          B(r - 0.995, -0.151, 3.967 + k * 0.197, r + 0.916, -0.124, 4.013 + k * 0.197, granite);
      }
      const e = r * 0.468;
      if (large) {
        const spring = h - 3.452;
        panel(r - e, r + e, 0.032, spring - 2.144, spring, ink);
        for (let j = 0; j < 20; j++) {
          const pt = (k) =>
            v(r + e * Math.cos((k * Math.PI) / 20), 0.031, spring + e * Math.sin((k * Math.PI) / 20));
          tri(v(r, 0.031, spring), pt(j), pt(j + 1), ink);
        }
        arch(r, 0.041, spring, e, 0.287, 0.265, granite, 22);
        arch(r, 0.03, spring, e - 0.149, 0.122, 0.142, dry, 21);
        for (let j = 0; j < 11; j++)
          B(r - e, -0.014, spring - 2.15 + j * 0.176, r + e, 0.055, spring - 2.07 + j * 0.176, lead);
        for (const s of pair)
          B(r + s * e - 0.101, -0.145, spring - 2.237, r + s * e + 0.101, 0.053, spring, granite);
      }
      for (const s of pair) {
        const c = r + s * 0.82,
          t = h - (large ? 10.53 : 5.59);
        B(c - 0.188, -0.008, t, c + 0.188, 0.057, t + 2.331, ink);
        for (const dx of pair)
          B(c + dx * 0.214 - 0.057, -0.124, t - 0.085, c + dx * 0.214 + 0.057, 0.045, t + 2.331, granite);
        arch(c, 0.02, t + 2.331, 0.204, 0.09, 0.12, granite, 9);
      }
      for (let j = 0; j < 6; j++)
        B(
          0.231 + (j * (w - 0.711)) / 5,
          -0.206,
          h - 1.117,
          0.457 + (j * (w - 0.711)) / 5,
          0.116,
          h - 0.577,
          granite,
        );
      for (const z of [5.116, h - 6.08, h - 0.431, h - 0.119])
        B(-0.042, -0.184, z, w + 0.04, 0.13, z + 0.137, granite);
    });
  for (const s of pair)
    for (const t of pair) {
      const a = x + s * (r - 0.13),
        b = y + t * (r - 0.13);
      B(a - 0.324, b - 0.324, 0.131, a + 0.324, b + 0.324, h + 0.831, block);
      for (let j = 0; j < 9; j++)
        B(a - 0.343, b - 0.343, h - j * 0.661, a + 0.343, b + 0.343, h - j * 0.661 + 0.116, dry);
      rod(v(a, b, h + 0.83), v(a, b, h + 2.06), 0.472, lead, 5, 0.018);
    }
  const p = [
    [-r, -r],
    [r, -r],
    [r, r],
    [-r, r],
  ];
  for (let i = 0; i < 4; i++) {
    const u = p[i],
      t = p[(i + 1) % 4],
      a = v(x + u[0], y + u[1], h),
      b = v(x + t[0], y + t[1], h),
      c = v(x, y, h + roof);
    tri(a, b, c, clay);
    rod(a, c, 0.084, lead, 5);
    for (let j = 1; j < 20; j++) rod(a.add(c.sub(a).scale(j / 20)), b.add(c.sub(b).scale(j / 20)), 0.019, lead, 4);
  }
}
export function trinity() {
  group('Bloor Annex / 427 Trinity St Paul’s United Church');
  place(v(-25.48, 616.11), X.scale(-1), () => gable(14.62, 12.93, 19.28, 29.03, block, true));
  place(v(-49.52, 616.14), X.scale(-1), () => gable(13.52, 11.68, 17.02, 30.81, dry, false));
  place(v(-13.56, 588.41), Y, () => gable(18.12, 12.93, 19.26, 12.23, block, true));
  // The shallow recess is the circulation wing between the two gables.
  // Put the glazing in separate openings and set the door back from the steps.
  B(-49.46, 586.91, 0.129, -40.12, 611.291, 11.77, block);
  place(v(-40.13, 614.32), X.scale(-1), () => {
    const holes = [[4.699, 0.818, 3.163, 1.253, 1.104]];
    for (const x of [1.524, 4.699, 7.874]) holes.push([x, 6.249, 8.819, 0.711, 0.742, 'grid']);
    for (const x of [1.524, 7.874]) holes.push([x, 1.388, 3.055, 0.622, 0.595, 'grid']);
    field(9.41, 11.779, holes, 908);
    holes.slice(1).forEach((h, j) => windowBay(h, j * 679, 1.274));
    entry(4.699, 1.253, 0.818, 1.61);
    B(0, -0.126, 5.682, 9.41, 0.171, 5.851, granite);
    B(-0.071, -0.211, 11.424, 9.478, 3.641, 11.763, granite);
    for (let j = 0; j < 19; j++) B(j * 0.496, -0.167, 11.096, j * 0.496 + 0.203, 0.137, 11.419, dry);
    for (const t of pair) {
      const x = 4.699 + t * 2.117;
      B(x - 0.391, -0.133, 1.199, x + 0.399, 0.061, 2.351, brass);
      panel(x - 0.321, x + 0.324, -0.143, 1.311, 2.221, ink);
      for (let j = 0; j < 6; j++) panel(x - 0.241, x + 0.226, -0.154, 1.451 + 0.115 * j, 1.489 + 0.115 * j, cream);
    }
  });
  place(v(-20.097, 615.43), X.scale(-1), () => {
    const holes = [
      [2.663, 1.64, 3.616, 1.068, 0.981, 'grid'],
      [1.531, 7.033, 9.258, 0.478, 0.479],
      [3.735, 7.033, 9.258, 0.478, 0.479],
    ];
    field(5.328, 12.885, holes);
    holes.forEach((h, j) => windowBay(h, j + 180, 1.423));
    directory(2.742, -1.722);
    boxGarden(0.079, 5.182, -1.014, granite);
  });
  B(-25.426, 606.64, 0.129, -20.092, 613.32, 12.926, block);
  B(-25.473, 606.59, 12.81, -19.822, 615.492, 13.205, felt);
  B(-20.101, 612.112, 0.129, -19.322, 615.465, 13.127, dry);
  // The entrance buttresses stop short of both gables. Continue the
  // coursing and the string course down the three visible returns.
  for (const [x, y, w, t] of [
    [-19.321, 612.125, 3.342, 1],
    [-40.198, 616.12, 1.831, -1],
    [-49.424, 614.26, 1.878, 1],
  ]) {
    place(v(x, y), Y.scale(t), () => {
      field(w, 11.766, [], Math.floor(y * 19));
      B(0.013, -0.11, 5.68, w, 0.107, 5.853, granite);
      B(0.011, -0.099, 11.42, w, 0.113, 11.754, granite);
    });
  }
  B(-24.93, 586.69, 0.159, -13.72, 588.42, 10.54, dry);
  const west = [
    [-63.116, 585.586],
    [-63.156, 609.321],
    [-68.353, 609.801],
    [-70.68, 608.117],
    [-70.328, 593.271],
  ];
  for (let i = 2; i < 5; i++) {
    const a = west[i],
      b = west[(i + 1) % west.length],
      t = v(...b).sub(v(...a));
    place(v(...a), t.unit(), () => {
      const w = t.len(),
        n = Math.max(1, Math.round(w / 3.181));
      const holes = Array.from({ length: n }, (_, j) => [((j + 0.5) * w) / n, 1.325, 3.84, 0.714, 0.712, 'grid']);
      field(w, 6.87, holes, i + 86);
      holes.forEach((h, j) => windowBay(h, j + 92));
      B(0, -0.136, 5.652, w, 0.215, 5.811, granite);
      B(0, -0.236, 6.671, w, 0.216, 6.863, felt);
    });
  }
  plate(west, 6.889, felt);
  steeple(-16.83, 609.49, 6.61, 22.24, 7.53, true);
  steeple(-66.76, 612.75, 6.11, 13.46, 5.23, false);
}

// Reproduce the parent transform before selecting a nested group.
export { trinity as previewGroup };
