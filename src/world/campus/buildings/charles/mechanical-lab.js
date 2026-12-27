// Darling and Pearson's original laboratory. The 1909 elevation and the
// present ACO photo both show seven tall arched bays beside the entrance.
import {
  B,
  M,
  quad,
  tri,
  rod,
  sash,
  flat,
  reveal,
  letters,
  lamp,
  bronze,
  metal,
  pair,
  ash,
  plate,
  light,
  emitter,
} from '../park-east/common.js';
import { archBand } from '../park-east/heritage.js';
import { glazing } from '../interiors.js';
const brick = new M(0x7c6a54, 0.0215),
  dark = new M(0x5d4e3f, 0.0215),
  buff = new M(0xb8a58c, 0.0212),
  deep = new M(0x7c715d, 0.0212),
  copper = new M(0x50796e, 0.37),
  glass = glazing(-7),
  wood = new M(0x4a3527, 0.24);
function arch(f, m, r, spring, top, door = false) {
  const depth = door ? 0.582 : 0.324,
    d = -depth;
  const p = (u, z, t) => f.at(m + u, z, t);
  const k = door ? 0.389 : 1;
  const pt = (i, g, t, z) => {
    const a = (i * Math.PI) / 16;
    // The stone doorway springs at an angle and has horizontal shoulders.
    // Only the much larger iron windows have semicircular heads.
    if (door) {
      const u = i / 8 - 1;
      return p((r + g) * u, z ?? spring + r * k * (1 - u * u) + g * (1 - u * u * 0.56), t);
    }
    return p(-(r + g) * Math.cos(a), z ?? spring + (r * k + g) * Math.sin(a), t);
  };
  const trim = door ? buff : dark,
    colour = door ? wood : bronze;
  const base = door ? 0.17 : 0.502;
  for (let j = 0; j < 16; j++) {
    const b = j + 1;
    quad(pt(b, 0, 0), pt(j, 0, 0), pt(j, 0, 0, top), pt(b, 0, 0, top), brick);
    quad(pt(j, 0, 0), pt(b, 0, 0), pt(b, 0, d), pt(j, 0, d), trim);
    tri(p(0, spring, d), pt(j, 0, d), pt(b, 0, d), door ? wood : glass);
    quad(pt(j, 0, d + 0.038), pt(b, 0, d + 0.038), pt(b, -0.069, d + 0.038), pt(j, -0.069, d + 0.038), colour);
    if (door) {
      for (const [l, h, x, mat] of [
        [0, 0.203, 0.165, deep],
        [0.202, 0.526, 0.192, buff],
        [0.523, 0.605, 0.241, deep],
        [0.602, 0.721, 0.286, buff],
      ]) {
        quad(pt(b, l, x), pt(j, l, x), pt(j, h, x), pt(b, h, x), mat);
        quad(pt(j, l, x), pt(b, l, x), pt(b, l, 0), pt(j, l, 0), deep);
        quad(pt(b, h, x), pt(j, h, x), pt(j, h, 0), pt(b, h, 0), mat);
      }
    }
  }
  if (!door) {
    archBand(f, m, spring, r, 0.198, 0.111, dark);
    archBand(f, m, spring, r + 0.196, 0.067, 0.141, brick);
  } else {
    for (const t of [4.25, 8, 11.75]) {
      const front = t === 8 ? 0.307 : 0.268;
      quad(
        pt(t + 0.474, 0, front),
        pt(t - 0.474, 0, front),
        pt(t - 0.616, 0.514, front),
        pt(t + 0.616, 0.514, front),
        light,
      );
    }
  }
  for (const s of pair) {
    const x = s * r;
    const face = [p(x, base, 0), p(x, spring, 0), p(x, spring, -2.46), p(x, base, -2.46)];
    quad(...(s < 0 ? face : face.reverse()), deep);
    f.ledge(m + x - 0.05, m + x + 0.05, base, spring, d - 0.118, d + 0.064, colour);
  }
  quad(p(-r, base, -2.46), p(r, base, -2.46), p(r, base, 0), p(-r, base, 0), buff);
  quad(p(r, top, -2.46), p(-r, top, -2.46), p(-r, top, d), p(r, top, d), deep);
  f.panel(m - r, m + r, base, top, -2.46, new M(0x635647, 0.17));
  f.panel(m - r, m + r, base, spring, d, door ? glazing() : glass);
  if (door) {
    f.ledge(m - r, m + r, base, 0.899, d - 0.129, d + 0.104, wood);
    f.ledge(m - r, m + r, spring - 0.069, spring + 0.039, d - 0.103, d + 0.091, wood);
    for (let j = -2; j < 3; j++) {
      const x = m + (j * r) / 3,
        dw = j === 0 ? 0.042 : 0.018;
      f.ledge(x - dw, x + dw, 0.891, spring, d - 0.027, d + 0.078, wood);
    }
    for (let j = 0; j <= 4; j++) {
      const z = 0.921 + ((spring - 0.952) * j) / 4;
      f.ledge(m - r, m + r, z, z + 0.024, d - 0.051, d + 0.065, wood);
    }
    for (const s of pair) {
      const x = s * 0.091;
      rod(p(x, 1.172, d + 0.145), p(x, 1.63, d + 0.145), 0.023, buff, 7);
      for (const z of [1.191, 1.612]) rod(p(x, z, d + 0.144), p(s * 0.028, z, d + 0.041), 0.018, bronze, 6);
    }
    f.ledge(m - 0.071, m + 0.074, spring, spring + r * k, d, d + 0.094, wood);
    f.ledge(m - 0.096, m + 0.096, spring + 0.523, spring + 0.736, 0.247, 0.364, metal);
    f.ledge(m - 0.074, m + 0.074, spring + 0.553, spring + 0.681, 0.287, 0.384, lamp);
  } else {
    for (let j = -3; j <= 3; j++) {
      const x = (j * r) / 4,
        y = spring + Math.sqrt(r * r - x * x);
      const dw = j % 2 === 0 ? 0.035 : 0.015;
      f.ledge(m + x - dw, m + x + dw, base, y, d - 0.116, d + 0.096, bronze);
    }
    for (let j = 1; j <= 12; j++) {
      const z = base + (j * (spring - base)) / 12;
      f.ledge(m - r, m + r, z, z + (j % 4 === 0 ? 0.092 : 0.027), d - 0.041, d + 0.057, metal);
    }
    const u = r * Math.sqrt(0.75);
    f.ledge(m - u, m + u, spring + r * 0.5, spring + r * 0.5 + 0.061, d - 0.043, d + 0.076, bronze);
    f.ledge(m - r, m + r, 3.996, 4.211, -2.467, -0.774, deep);
    f.ledge(m - r, m + r, 4.251, 4.463, -2.467, -2.151, ash);
    f.ledge(m - r * 0.74, m + r * 0.74, 7.609, 7.681, -1.97, -1.683, lamp);
  }
}
function highWindow(f, a, b, h) {
  const m = (a + b) / 2,
    r = (b - a) * 0.358;
  f.panel(a, m - r, 0.053, 8.992, 0, brick);
  f.panel(m + r, b, 0.053, 8.992, 0, brick);
  f.panel(m - r, m + r, 0.043, 0.506, 0, brick);
  arch(f, m, r, 6.249, 8.992);
  sash(f, a, b, 8.992, h, 9.203, 10.676, brick, buff, {
    ratio: 0.709,
    divisions: 4,
    depth: 1.811,
    plane: -0.245,
    frame: bronze,
    blind: false,
    sill: false,
  });
  f.ledge(m - r - 0.168, m + r + 0.166, 0.398, 0.527, -0.454, 0.119, deep);
  for (const s of pair) {
    const x = m + s * (r + 0.105);
    f.ledge(x - 0.089, x + 0.089, 0.405, 6.247, -0.021, 0.117, dark);
    f.ledge(x - 0.111, x + 0.112, 6.176, 6.301, -0.011, 0.144, brick);
  }
  f.ledge(a, b, 8.761, 8.981, -0.048, 0.129, dark);
  f.ledge(a, b, 10.969, 11.218, -0.101, 0.156, brick);
  for (let i = 0; i < 10; i++) {
    const x = a + ((i + 0.5) * (b - a)) / 10;
    f.ledge(x - 0.114, x + 0.114, 10.932, 11.103, 0.013, 0.173, dark);
  }
}
function oldDoor(f, w, h) {
  const m = w / 2,
    r = 1.023;
  for (const [a, b, p] of [
    [0, m - r, m - 2.361],
    [m + r, w, m + 2.361],
  ]) {
    f.panel(a, p - 0.164, 0.039, 4.301, 0, brick);
    f.panel(p + 0.164, b, 0.039, 4.301, 0, brick);
    f.panel(p - 0.164, p + 0.164, 0.039, 1.096, 0, brick);
    f.panel(p - 0.164, p + 0.164, 2.487, 4.301, 0, brick);
  }
  f.ledge(m - r, m + r, 0.037, 0.173, -0.688, 0.266, buff);
  arch(f, m, r, 2.663, 4.311, true);
  for (const s of pair) {
    const x = m + s * (r + 0.234);
    f.ledge(x - 0.236, x + 0.236, 0.169, 2.855, -0.036, 0.161, buff);
    f.ledge(x - 0.258, x + 0.258, 0.166, 0.602, -0.091, 0.191, deep);
    f.ledge(x - 0.293, x + 0.291, 2.519, 2.745, -0.115, 0.224, buff);
    f.ledge(x - 0.316, x + 0.318, 2.693, 2.794, -0.114, 0.283, deep);
    f.ledge(x - 0.265, x + 0.261, 2.791, 2.923, -0.062, 0.174, buff);
    const shoulder = m + s * 1.68;
    f.ledge(shoulder - 0.194, shoulder + 0.194, 2.79, 2.953, -0.133, 0.221, deep);
    f.ledge(shoulder - 0.221, shoulder + 0.223, 2.938, 3.009, -0.105, 0.269, buff);
    f.ledge(x - 0.201, x + 0.199, 3.769, 4.131, -0.056, 0.204, deep);
    const p = m + s * 2.361;
    reveal(f, p - 0.164, p + 0.164, 1.096, 2.487, { frame: bronze, plane: -0.213, blind: false, depth: 1.637 });
    f.ledge(p - 0.201, p + 0.2, 0.916, 1.086, -0.073, 0.104, deep);
  }
  f.ledge(m - 1.426, m + 1.426, 3.802, 4.177, -0.074, 0.115, buff);
  f.ledge(m - 1.577, m + 1.579, 4.161, 4.301, -0.106, 0.271, copper);
  f.ledge(m - 0.631, m + 0.631, 3.808, 4.191, 0.109, 0.148, metal);
  letters(f, 'MECHANICAL', m, 4.021, 1.132, 0.111, 0.161, light);
  letters(f, 'ENGINEERING', m, 3.859, 1.124, 0.111, 0.161, light);
  f.panel(0, m - 1.479, 4.301, h, 0, brick);
  f.panel(m + 1.479, w, 4.301, h, 0, brick);
  reveal(f, m - 1.479, m + 1.479, 4.301, 10.305, {
    depth: 2.183,
    frame: bronze,
    divisions: 3,
    plane: -0.347,
    transom: 0.47,
    blind: false,
  });
  f.panel(m - 1.479, m + 1.479, 10.305, h, 0, brick);
  for (const s of pair) {
    const x = m + 1.692 * s;
    f.ledge(x - 0.197, x + 0.198, 4.153, 10.474, -0.349, 0.158, buff);
    f.ledge(x - 0.218, x + 0.213, 4.106, 4.394, -0.172, 0.199, deep);
    const edge = m + s * (m - 0.237);
    for (let j = 0; j < 24; j++) {
      const dx = j % 2 ? 0.302 : 0.209;
      f.ledge(edge - dx, edge + dx, 0.103 + j * 0.468, 0.562 + j * 0.468, -0.12, 0.151, j % 3 ? buff : deep);
    }
  }
  for (const z of [5.316, 6.138, 8.029, 8.844, 9.613])
    f.ledge(m - 1.477, m + 1.477, z, z + 0.051, -0.353, -0.161, bronze);
  f.ledge(m - 1.666, m + 1.666, 7.141, 7.552, -0.366, 0.057, deep);
  f.ledge(m - 2.045, m + 2.047, 10.301, 10.668, -0.384, 0.257, buff);
  f.ledge(-0.109, w + 0.115, h - 0.238, h + 0.061, -0.209, 0.184, buff);
  const peak = f.at(m, h + 2.419);
  tri(f.at(w, h), f.at(0, h), peak, brick);
  for (const x of [0, w]) {
    rod(f.at(x, h, 0.116), peak.add(f.n.scale(0.116)), 0.151, buff, 6);
    const a = f.at(x, h),
      b = f.at(x, h, -10.341);
    const roof = [a, b, peak.sub(f.n.scale(10.341)), peak];
    quad(...(x === 0 ? roof : roof.reverse()), metal);
  }
  const back = peak.sub(f.n.scale(10.341));
  tri(f.at(0, h, -10.341), f.at(w, h, -10.341), back, brick);
  rod(peak, back, 0.057, copper, 6);
  const centre = f.at(m, h + 0.921);
  rod(centre, centre.add(f.n.scale(0.159)), 0.507, buff, 18);
  rod(centre.add(f.n.scale(0.156)), centre.add(f.n.scale(0.179)), 0.372, dark, 18);
  emitter(f.at(m, 3.18, 0.439), 3.124, 7.3, 0xffdfa8);
}
export function thermo(f, z, h) {
  const w = f.width;
  if (f.n.y > 0.98 && w > 41) {
    const g = 8.424;
    oldDoor(f, g, h);
    // The lane has a paved apron right up to the laboratory wall.
    // Meet the existing path edge at y=-271.32 without covering the walk.
    const concrete = new M(0x928e84, 0.0214);
    B(691.395, -272.612, 0.041, 734.37, -271.23, 0.162, concrete);
    B(684.091, -275.823, 0.04, 691.42, -271.249, 0.161, concrete);
    B(694.145, -272.58, 0.094, 697.099, -271.046, 0.168, buff);
    for (let i = 0; i < 22; i++) {
      const x = 691.642 + i * 2.012;
      B(x, -272.61, 0.151, x + 0.019, -271.255, 0.164, deep);
    }
    for (const x of [0.154, g + 0.138, w - 0.21]) {
      const p = (z, t) => f.at(x, z, t);
      rod(p(0.36, 0.437), p(h - 0.365, 0.437), 0.061, copper, 8);
      rod(p(0.384, 0.437), p(0.211, 0.61), 0.067, copper, 8);
      rod(p(h - 0.365, 0.437), p(h - 0.109, 0.126), 0.067, copper, 8);
      for (const z of [0.924, 3.783, 6.862, 9.34]) {
        rod(p(z, 0.085), p(z, 0.441), 0.031, metal, 6);
        rod(p(z - 0.04, 0.437), p(z + 0.04, 0.437), 0.076, metal, 8);
      }
    }
    for (let i = 0; i < 7; i++) {
      const a = g + (i * (w - g)) / 7,
        b = g + ((i + 1) * (w - g)) / 7;
      highWindow(f, a, b, h);
      for (const x of i === 6 ? [a, b - 0.071] : [a]) {
        f.ledge(x - 0.241, x + 0.241, 0.094, h + 0.104, -0.311, 0.318, brick);
        f.ledge(x - 0.286, x + 0.288, h - 0.074, h + 0.186, -0.243, 0.371, buff);
        f.ledge(x - 0.231, x + 0.231, 0.114, 0.572, -0.123, 0.383, dark);
      }
      f.ledge(a, b, h - 0.094, h + 0.067, -0.223, 0.113, copper);
    }
    plate(
      [
        [691.412, -272.61],
        [735.397, -272.27],
        [734.74, -286.56],
        [692.11, -286.818],
      ],
      h + 0.033,
      deep,
    );
    return;
  }
  if (f.n.x > 0.96 && w > 8) {
    highWindow(f, 0, 5.013, h);
    f.ledge(5.013, w, 0.021, h, -0.142, 0.153, brick);
  } else {
    const n = Math.max(1, Math.round(f.width / 3.624));
    for (let j = 0; j < n; j++) {
      const a = (f.width * j) / n,
        b = a + f.width / n;
      for (let k = 0; k < 3; k++) {
        const l = z + ((h - z) * k) / 3,
          t = z + ((h - z) * (k + 1)) / 3;
        sash(f, a, b, l, t, l + 0.734, t - 0.562, brick, deep, {
          frame: bronze,
          divisions: 3,
          ratio: 0.544,
          transom: 0.673,
        });
      }
      f.ledge(a - 0.133, a + 0.13, 0.086, h - 0.16, -0.063, 0.218, dark);
    }
  }
  flat(f, h, copper);
}
