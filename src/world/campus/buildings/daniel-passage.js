// #171, 976 s, looking west from the court. Dark paired side doors with
// glazed upper lights, fanlights, inset stone surrounds and vault ribs.
// The rear corridors and the detail beyond the fanned lights are inferred.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { quad, rod } from '../core/geometry.js';
import { Wall, place } from './design.js';
import { glazing, shopPane } from './interiors.js';

const clay = new M(0x9a8368, 0.0215),
  ash = new M(0xb7aa92, 0.0212);
const oak = new M(0x302729, 0.0218),
  bead = new M(0x4c3731, 0.0218);
const hardware = new M(0x8e774d, 0.498),
  dark = new M(0x282421, 0.239);
const plaster = new M(0xa79981, 0.0214);
const left = 9.397,
  right = 11.142;

function threshold(w) {
  const c = (left + right) * 0.5;
  // Blocking is unchanged at the two closed leaves. Cut the full depth of
  // the wall so the inner corridor can be seen from an oblique approach.
  w.part(left, right, -0.018, 4.24, 0.081, 0.663, ash);
  w.part(left, right, 0.004, 4.24, 3.794, 4.801, clay);
  w.part(left, right, 4.139, 4.24, 0.611, 3.824, clay);
  w.part(left, right, 0.347, 2.336, 0.661, 0.686, new M(0x756354, 0.0218));
  w.part(left, right, 2.319, 2.395, 0.663, 3.893, plaster);
  w.frame(c - 0.527, c + 0.527, 2.266, 2.329, 0.685, 2.854, 0.108, bead);
  w.panel(c - 0.48, c + 0.48, 2.255, 0.769, 2.789, new M(0x4b3831, 0.0218));
  w.part(c - 0.364, c + 0.364, 1.26, 1.476, 3.573, 3.805, dark);
  w.part(c - 0.336, c + 0.336, 1.273, 1.445, 3.547, 3.611, new M(0xffe4b2, 1.592));
  w.frame(left, right, -0.073, 0.217, 0.642, 3.148, 0.108, ash);
  w.frame(left + 0.082, right - 0.082, 0.066, 0.245, 0.694, 3.074, 0.071, dark);
  const panes = glazing(shopPane);
  for (const sign of [-1, 1]) {
    const u = c + sign * 0.355;
    const l = u - 0.343,
      r = u + 0.343;
    w.frame(l, r, 0.098, 0.284, 0.735, 2.998, 0.084, oak);
    w.part(l, r, 0.109, 0.247, 0.739, 1.753, oak);
    for (const off of [-0.123, 0.123]) {
      const a = u + off;
      w.frame(a - 0.11, a + 0.11, 0.083, 0.123, 0.832, 1.622, 0.021, bead);
      w.panel(a - 0.087, a + 0.087, 0.096, 0.867, 1.59, dark);
    }
    w.panel(l + 0.062, r - 0.062, 0.171, 1.738, 2.925, panes);
    w.part(u - 0.017, u + 0.017, 0.102, 0.197, 1.712, 2.973, oak);
    for (const z of [1.759, 2.117, 2.485]) w.part(l + 0.06, r - 0.06, 0.101, 0.186, z, z + 0.032, oak);
    const t = c + sign * 0.093;
    w.part(t - 0.048, t + 0.048, 0.072, 0.125, 1.434, 1.717, hardware);
    w.line(t, 0.029, 1.477, t, 0.029, 1.666, 0.016, hardware, 8);
    for (const z of [1.478, 1.667]) w.line(t, 0.029, z, t, 0.104, z, 0.016, hardware, 8);
    for (const z of [1.093, 2.495])
      w.part(u + sign * 0.324 - 0.014, u + sign * 0.324 + 0.014, 0.084, 0.158, z, z + 0.094, hardware);
  }
  // A shallow fan, hinged below a curved top rail. Surround points are
  // reused by both the fan and the spandrel to leave no daylight gaps.
  const origin = w.p(c, 0.146, 3.174);
  const point = (i, q, d) =>
    w.p(c + 0.88 * q * Math.cos((i * Math.PI) / 18), d, 3.157 + 0.514 * q * Math.sin((i * Math.PI) / 18));
  for (let i = 0; i < 18; i++) {
    const a = point(i, 1, 0.003),
      b = point(i + 1, 1, 0.003);
    quad(a, b, w.p(b.x, 0.003, 3.822), w.p(a.x, 0.003, 3.822), clay);
    quad(a, b, point(i + 1, 0.865, -0.026), point(i, 0.865, -0.026), ash);
    quad(point(i, 0.865, -0.026), point(i + 1, 0.865, -0.026), point(i + 1, 0.865, 0.179), point(i, 0.865, 0.179), oak);
    quad(origin, point(i, 0.865, 0.146), point(i + 1, 0.865, 0.146), origin, panes);
    if (i && i % 3 === 0) rod(w.p(c, 0.118, 3.163), point(i, 0.877, 0.118), 0.018, bead, 5);
  }
  w.part(left, right, -0.009, 0.357, 3.108, 3.175, ash);
  w.part(left, right, -0.12, 0.347, 0.632, 0.675, ash);
}

const ribs = [0.342, 3.412, 6.406, 9.185, 11.371];
export function passageWall(f, centre, side, l, h) {
  for (const [u, v] of [
    [-0.155, left],
    [right, 11.982],
  ]) {
    f.part(l, h, u, v, 0.08, 4.81, new M(0x79614d));
    f.part(l, h, u, v, 0.367, 0.921, new M(0x92816d));
    f.part(l, h, u, v, 0.933, 1.044, new M(0xb39d84));
  }
  const inner = new Wall(centre + 1.53 * side, side);
  place(new V(0, 0, 0), Y.scale(-1), () => {
    for (const [a, b] of [
      [-0.153, left],
      [right, 11.978],
    ]) {
      inner.bond(a, b, 0.76, 3.901, -0.018, 0x957a5f);
      inner.part(a, b, -0.041, 0.004, 0.628, 0.792, ash);
    }
    threshold(inner);
    for (const x of ribs) {
      inner.part(x - 0.146, x + 0.146, -0.096, 0.004, 0.721, 3.86, clay);
      inner.part(x - 0.174, x + 0.174, -0.113, 0.013, 0.634, 0.866, ash);
      inner.part(x - 0.166, x + 0.166, -0.124, 0.013, 3.585, 3.697, ash);
    }
  });
}

export function vault(f, centre) {
  for (const x of ribs) {
    const point = (k, d, r) => f.p(centre + r * Math.sin(k), x + d, 1.973 + r * Math.cos(k));
    for (let i = 0; i < 25; i++) {
      const a = 1.402 * (i / 25 - 0.5),
        b = 1.402 * ((i + 1) / 25 - 0.5);
      const paint = new M(i % 4 ? 0x997e63 : 0x89735c, 0.0212);
      quad(point(a, -0.141, 2.298), point(b, -0.141, 2.298), point(b, 0.141, 2.298), point(a, 0.141, 2.298), paint);
      for (const d of [-0.141, 0.141])
        quad(point(a, d, 2.298), point(b, d, 2.298), point(b, d, 2.378), point(a, d, 2.378), paint);
    }
  }
}
