// Fleck Atrium. On the 2024 overhead the strip of glazing narrows between
// two folded zinc roofs. The interior photo shows a pale gallery with
// timber fins, a flight of stairs, white tables and navy seats. Only the
// positions observable through the skylight are reconstructed here.
import { M, v, quad, B, rod, edges, glazing, lamp, shade, zinc } from './cast.js';
import { emitter } from '../design.js';

const silver = new M(0xc4c5c7, 0.484);
const fold = new M(0x9ea3a9, 0.461);
const frame = new M(0x676c72, 0.467);
const glass = new M(0xa5bcc3, -6);
const white = new M(0xddd8cf, 1.129);
const ash = new M(0xbe905d, 0.0218);
const dark = new M(0x474750, 0.415);
const brass = new M(0xd79c4e, 0.453);
const seats = new M(0x24395a, 0.183);
const floor = new M(0xc5b69f, 0.0224);
const stone = new M(0xc6b69e, 0.0214);
const light = new M(0xffd88f, 1.537);
const [X, Y, R, T] = [490.176, 355.359, 507.103, 377.426];
const H = 14.351;
export const fleckPlan = [
  [X, Y],
  [R, Y],
  [R, T],
  [X, T],
];
const mix = (a, b, t) => a.add(b.sub(a).scale(t));

// Pan joints stay parallel across the middle slope. They taper on the
// two triangular hips. An independent inner lining closes the underside.
function sheet(a, b, c, panels) {
  const dz = v(0, 0, 0.113);
  quad(a, b, c, c, silver);
  quad(c.sub(dz), b.sub(dz), a.sub(dz), a.sub(dz), white);
  for (let i = 1; i < panels; i++) {
    const t = i / panels;
    rod(mix(a, b, t), mix(a, c, t), 0.026, fold, 4);
  }
  rod(b, c, 0.057, frame, 6);
}
function skylight(a, b, c, d, rows) {
  const row = (t, u) => mix(mix(a, d, t), mix(b, c, t), u);
  // Tapered mullions of equal pane count meet the narrow cross-beam.
  // Keep the facets planar by splitting the two ruled surfaces into bays.
  const n = 4;
  for (let j = 0; j < rows; j++) {
    const l = j / rows,
      r = (j + 1) / rows;
    for (let i = 0; i < n; i++) {
      const p = row(l, i / n),
        q = row(l, (i + 1) / n),
        s = row(r, i / n),
        t = row(r, (i + 1) / n);
      quad(p, q, t, s, glass);
      rod(p, s, 0.032, silver, 5);
      rod(p, q, 0.038, fold, 5);
    }
  }
  rod(b, c, 0.074, white, 7);
  rod(a, d, 0.074, white, 7);
  rod(c, d, 0.068, frame, 7);
  // The white tie changes side at midspan and stands over the panes.
  const lift = v(0, 0, 0.181);
  const l = a.add(lift),
    r = c.add(lift);
  rod(l, r, 0.086, white, 7);
  for (let i = 0; i < 6; i++) {
    const p = mix(l, r, i / 6);
    rod(p, row(i / 6, i / 6), 0.024, frame, 4);
  }
}

function atriumCover() {
  const sw = v(X, Y, H),
    nw = v(X, T, H),
    ne = v(R, T, H),
    se = v(R, Y, H);
  const a = v(495.998, Y, H),
    b = v(501.163, Y, H),
    c = v(501.177, T, H),
    d = v(496.009, T, H);
  const l = v(497.594, 363.942, 18.613),
    r = v(499.703, 363.942, 18.613);
  sheet(l, nw, sw, 31);
  sheet(l, sw, a, 12);
  sheet(l, d, nw, 12);
  sheet(r, se, ne, 31);
  sheet(r, b, se, 12);
  sheet(r, ne, c, 12);
  for (const [u, p, q] of [
    [l, sw, nw],
    [r, se, ne],
    [l, a, d],
    [r, b, c],
  ]) {
    rod(u, p, 0.076, fold, 6);
    rod(u, q, 0.076, fold, 6);
  }
  skylight(a, b, r, l, 7);
  skylight(l, r, c, d, 11);
  const apex = v(498.648, 363.942, 19.113);
  for (const u of [a, c]) rod(u, apex, 0.063, white, 7);
  for (const u of [l, r]) rod(u, apex, 0.084, white, 6);
  // Edge beam with bolted cap, flashing and substructure.
  edges(fleckPlan, (f, i) => {
    const w = f.width;
    f.ledge(0, w, 13.814, 14.348, -0.118, 0.126, frame);
    f.ledge(0, w, 14.291, 14.397, -0.147, 0.174, silver);
    const n = Math.round(w / 1.337);
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) * w) / n;
      f.ledge(x - 0.018, x + 0.018, 14.287, 14.419, -0.182, 0.204, fold);
      for (const s of [-1, 1]) rod(f.at(x, 13.628, 0.043), f.at(x + s * 0.632, 14.211, 0.043), 0.038, white, 5);
    }
    f.ledge(0, w, 13.571, 13.714, 0.007, 0.136, white);
    const u = f.at(0.487, 13.854, 0.446),
      t = (i === 0 || i === 3 ? l : r).sub(v(0, 0, 0.264));
    rod(u, t, 0.103, silver, 8);
    for (let k = 1; k < 12; k++) {
      const q = mix(u, t, (k - 0.5) / 12);
      rod(q, mix(f.at(0, H), i === 0 || i === 3 ? l : r, k / 12), 0.036, zinc, 5);
    }
  });
}

function gallery(f) {
  const w = f.width;
  f.ledge(0, w, 8.714, 11.701, -0.066, 0.039, stone);
  f.ledge(0, w, 11.68, 14.15, -0.077, 0.031, ash);
  f.ledge(0, w, 11.284, 11.411, 0, 1.498, white);
  f.ledge(0, w, 11.019, 11.291, 1.446, 1.531, white);
  f.ledge(0, w, 11.403, 11.846, 1.447, 1.527, stone);
  f.panel(0, w, 11.86, 12.543, 1.487, glass);
  f.ledge(0, w, 12.501, 12.567, 1.423, 1.545, ash);
  const n = Math.round(w / 1.362);
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    f.ledge(a, a + 0.041, 11.258, 12.551, 1.459, 1.55, dark);
    f.ledge(a + 0.083, b - 0.143, 11.493, 13.633, 0.053, 0.133, i % 5 ? white : ash);
    f.panel(a + 0.012, b - 0.013, 11.523, 13.582, 0.223, glazing());
    f.ledge(a - 0.049, a + 0.039, 11.411, 13.607, -0.032, 0.281, zinc);
    f.ledge(a + 0.113, b - 0.168, 13.452, 13.553, 0.138, 0.234, light);
    if (i % 3 !== 0) continue;
    const c = a + 0.503;
    f.ledge(c - 0.146, c + 0.146, 8.648, 13.933, 0.641, 0.958, white);
    f.ledge(c - 0.473, c + 0.473, 8.742, 10.259, 0.268, 1.396, dark);
    for (let k = 0; k < 14; k++) {
      const h = 8.943 + k * 0.093;
      f.ledge(c - 0.499, c + 0.499, h, h + 0.072, 0.183, 1.429, ash);
    }
    for (const s of [-1, 1]) rod(f.at(c, 12.824, 0.747), f.at(c + 1.17 * s, 13.796, 0.747), 0.078, white, 7);
  }
}
function hall() {
  const z = 8.963;
  B(X - 0.172, Y - 0.173, 8.754, R + 0.171, T + 0.172, z, floor);
  edges(fleckPlan, gallery);
  B(493.916, 373.079, z, 503.406, 375.837, 9.228, ash);
  B(495.274, 374.66, 9.221, 501.954, 375.031, 11.817, dark);
  B(495.512, 374.581, 9.457, 501.709, 374.723, 11.594, white);
  for (let j = 0; j < 4; j++) {
    const y = 360.23 + j * 3.351;
    for (const x of [496.143, 500.823]) {
      B(x - 1.892, y - 0.371, z + 0.709, x + 1.892, y + 0.373, z + 0.76, white);
      for (const s of [-1, 1]) {
        const t = x + s * 1.527;
        B(t - 0.042, y - 0.302, z, t + 0.043, y + 0.296, z + 0.724, zinc);
        for (let k = 0; k < 4; k++) {
          const a = x - 1.338 + k * 0.897,
            b = y + s * 0.706;
          B(a - 0.203, b - 0.216, z + 0.406, a + 0.204, b + 0.213, z + 0.473, seats);
          B(a - 0.179, b + s * 0.172, z + 0.451, a + 0.176, b + s * 0.212, z + 0.824, seats);
          for (const r of [-1, 1])
            B(a + r * 0.146 - 0.021, b - 0.149, z, a + r * 0.146 + 0.022, b + 0.141, z + 0.416, dark);
        }
      }
    }
  }
  for (let i = 0; i < 14; i++) {
    const t = 361.784 + i * 0.326,
      h = z + ((11.39 - z) * (i + 1)) / 14;
    B(491.518, t, h - 0.187, 493.647, t + 0.328, h, white);
    B(491.515, t - 0.021, h - 0.039, 493.648, t + 0.043, h + 0.012, ash);
    B(493.613, t, h - 0.038, 493.655, t + 0.037, h + 0.933, dark);
  }
  rod(v(493.63, 361.784, z + 1.077), v(493.63, 366.331, 12.456), 0.049, brass, 6);
  for (const y of [358.371, 371.864]) {
    for (const x of [493.218, 504.128]) {
      B(x - 0.128, y - 0.127, z, x + 0.127, y + 0.127, 13.981, dark);
      B(x - 0.339, y - 0.341, z, x + 0.336, y + 0.334, 10.461, ash);
      for (let i = 0; i < 10; i++)
        B(x - 0.343, y - 0.347, z + 0.173 + i * 0.124, x + 0.341, y + 0.342, z + 0.188 + i * 0.124, shade);
    }
    rod(v(493.106, y, 13.711), v(504.316, y, 13.711), 0.072, silver, 6);
    B(494.216, y - 0.067, 13.609, 503.146, y + 0.055, 13.671, lamp);
    emitter(v(498.632, y, 13.447), 6.641, 56, 0xffdcad);
  }
}

export function fleck() {
  hall();
  atriumCover();
}
