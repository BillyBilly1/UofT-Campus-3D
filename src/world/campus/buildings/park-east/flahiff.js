// 95 St Joseph. Heritage Planning, backgroundfile-198955, plates 36–53.
// Separate the cantilevered street storey, chapel court and service lane.
import {
  M,
  rod,
  tri,
  quad,
  sash,
  shift,
  letters,
  flat,
  lamp,
  ash,
  light,
  pale,
  metal,
  slate,
  bronze,
  reveal,
} from './common.js';
import { flahiffCourt } from './flahiff-courts.js';
import { archBand } from './heritage.js';
import { landing } from '../victoria/landings.js';
import { trainIvy } from '../trail-ivy.js';
import { block } from '../../../../engine/geometry/context.js';
const brick = new M(0xc8ae83, 0.0215),
  cast = new M(0xb3b2b0, 0.0214),
  oak = new M(0x9d5426, 0.0218),
  honey = new M(0xad682e, 0.0218),
  pane = new M(0x34413f, -6),
  shadow = new M(0x272b29, 0.323),
  cill = new M(0x82786a, 0.0216);
const glass = {
  frame: shadow,
  transom: 0.664,
  divisions: 1,
  sill: false,
  plane: -0.158,
  depth: 1.761,
  glass: pane,
  tint: 0x302c29,
};
// A pair of steel sashes per room, short at basement and top levels.
function slots(f, a, b, z, top, n, levels, paired = true) {
  const step = (b - a) / n;
  for (let i = 0; i < n; i++) {
    for (const s of paired ? [-1, 1] : [0]) {
      const x = a + step * (i + 0.5 + s * 0.174),
        r = step * (paired ? 0.163 : 0.485),
        u = x - r,
        v = x + r;
      if (paired && s < 0) f.panel(a + i * step, u, z, top, 0, brick);
      if (paired && s > 0) f.panel(v, a + (i + 1) * step, z, top, 0, brick);
      if (!paired || s > 0) f.panel(a + step * (i + (paired ? 0.5 : 0)), u, z, top, 0, brick);
      if (!paired || s < 0) f.panel(v, a + step * (i + (paired ? 0.5 : 1)), z, top, 0, brick);
      let base = z;
      for (const [floor, lo, hi, width] of levels) {
        const sep = Math.min(width, r * 1.37);
        sash(f, u, v, base, floor ?? top, lo, hi, brick, null, { ...glass, ratio: sep / (2 * r) });
        f.ledge(x - sep / 2 - 0.037, x + sep / 2 + 0.037, lo - 0.071, lo, -0.171, 0.056, cill);
        base = floor;
      }
    }
  }
}
function frontDoor(f, x) {
  const z = landing('flahiffLeft', true);
  landing('flahiffRight', true);
  f.ledge(x - 2.788, x + 2.788, 0.065, z, -0.125, 1.804, cast);
  f.ledge(x - 2.786, x + 2.786, 0.113, z + 0.377, 1.762, 2.023, ash);
  for (const s of [-1, 1]) {
    const u = x + s * 2.774;
    f.ledge(u - 0.079, u + 0.079, 0.139, z + 0.528, 1.779, 2.123, cast);
    const k = x + s * 4.619;
    for (let i = 0; i < 7; i++) {
      f.ledge(k - 0.137, k + 0.138, 0.119, z + 0.474 - i * 0.338, 1.791 + i * 0.608, 2.396 + i * 0.608, cast);
    }
    const a = x + s * 3.698;
    f.ledge(a - 0.956, a + 0.964, 0.063, 0.183, 5.898, 8.946, ash);
  }
  block(1249.732, 140.598, 1254.862, 140.843);
  archBand(f, x, 1.015, 0.837, 0.207, 0.113, light, 2.087);
  for (let i = 0; i < 12; i++) {
    const u = (j) => f.at(x + 0.57 * Math.cos((j * Math.PI) / 12), 1.022 + 0.572 * Math.sin((j * Math.PI) / 12), 2.041);
    tri(f.at(x, 1.017, 2.041), u(i + 1), u(i), shadow);
  }
  for (let i = 0; i < 4; i++)
    f.ledge(x - 0.53 + i * 0.058, x + 0.53 - i * 0.058, 1.034 + i * 0.118, 1.071 + i * 0.118, 2.048, 2.067, metal);
  // Stone arched head survives under the newer slab.
  f.ledge(x - 1.749, x + 1.749, z, 9.477, -0.241, 0.069, cast);
  archBand(f, x, 5.646, 1.384, 0.346, 0.194, light, 0.17);
  for (const s of [-1, 1]) {
    const u = x + s * 0.856,
      k = x + s * 1.41;
    f.ledge(k - 0.282, k + 0.28, z, 5.661, 0.051, 0.202, light);
    f.ledge(u - 0.851, u + 0.852, z, 5.158, 0.057, 0.083, oak);
    for (const h of [2.987, 3.859, 4.638]) {
      f.ledge(u - 0.561, u + 0.561, h - 0.101, h + 0.495, 0.078, 0.105, honey);
      if (h < 4.352) {
        f.ledge(u - 0.285, u + 0.285, h - 0.043, h + 0.432, 0.105, 0.127, shadow);
        f.panel(u - 0.222, u + 0.223, h + 0.028, h + 0.391, 0.132, pane);
      }
    }
    f.ledge(k - 0.089, k + 0.088, 4.291, 4.689, 0.187, 0.365, metal);
    f.ledge(k - 0.047, k + 0.052, 4.331, 4.642, 0.34, 0.381, lamp);
    rod(f.at(x + s * 0.118, 3.418, 0.161), f.at(x + s * 0.118, 3.813, 0.161), 0.026, bronze, 7);
  }
  letters(f, '95', x - 1.391, 3.956, 0.241, 0.119, 0.211, metal);
  f.ledge(x - 0.591, x + 1.273, 0.639, 1.636, 3.493, 3.669, shadow);
  for (const u of [x - 0.591, x + 1.233]) f.ledge(u, u + 0.067, 0.086, 1.637, 3.489, 3.655, metal);
  letters(f, 'CARDINAL FLAHIFF', x + 0.332, 1.312, 1.391, 0.127, 3.691, pale);
  letters(f, 'BUILDING', x + 0.327, 1.072, 0.872, 0.135, 3.692, pale);
}
function north(f, z, h) {
  const x = 27.954,
    w = f.width,
    r = 1.776;
  const tiers = [
    [2.649, 0.772, 1.987, 0.899],
    [6.332, 3.247, 5.61, 1.034],
    [null, 7.174, 8.512, 0.937],
  ];
  for (const [a, b] of [
    [0, x - r],
    [x + r, w],
  ]) {
    slots(f, a, b, z, 9.412, 4, tiers);
    f.ledge(a, b, 2.42, 2.565, -0.088, 0.058, cill);
    f.ledge(a, b, 6.802, 6.884, -0.036, 0.038, ash);
  }
  f.panel(x - r, x + r, z, 9.412, 0, brick);
  frontDoor(f, x);
  // The precast top is almost two metres forward. Blank alternate
  // panels are deliberate. The central wider leaded pane is white.
  f.ledge(0, w, 9.408, 9.881, -0.121, 1.747, cast);
  const g = shift(f, 1.61),
    pitch = w / 9;
  for (let i = 0; i < 9; i++) {
    const a = i * pitch;
    for (let k = 0; k < 2; k++) {
      const t = a + (pitch * k) / 2;
      if ((i === 4 && k === 1) || (i !== 4 && (i + k) % 4 === 2)) {
        f.ledge(t, t + pitch / 2, 9.843, h, 0.019, 1.752, cast);
      } else
        sash(g, t, t + pitch / 2, 9.876, h, 10.366, 12.447, cast, null, {
          ...glass,
          ratio: i === 4 ? 0.84 : 0.396,
          divisions: i === 4 ? 5 : 1,
          frame: i === 4 ? pale : shadow,
        });
      f.ledge(t - 0.079, t + 0.079, 9.523, h, -0.114, 1.884, cast);
    }
  }
  for (let i = 0; i <= 9; i++) {
    const a = i * pitch;
    f.ledge(a - 0.139, a + 0.139, z, 9.489, -0.108, 0.572, light);
    f.ledge(a - 0.143, a + 0.143, 8.742, 9.478, 0.563, 1.627, light);
    for (const t of [-0.071, 0.071]) rod(f.at(a + t, 8.457, 0.469), f.at(a + t, 9.377, 1.53), 0.114, light, 6);
    f.ledge(a - 0.104, a + 0.104, 9.434, h, -0.054, 1.863, light);
  }
  for (let i = 0; i < 18; i++) {
    const a = (i * pitch) / 2,
      b = ((i + 1) * pitch) / 2;
    f.ledge(a + 0.115, b - 0.121, 9.845, 10.259, 1.563, 1.751, cast);
    f.ledge(a + 0.114, b - 0.118, 12.537, h, 1.565, 1.744, cast);
  }
  flat(g, h, ash, 0.325);
  flahiffCourt();
}
function chapel(f, z, h) {
  const w = f.width;
  for (let i = 0; i < 5; i++) {
    const a = (w * i) / 5,
      b = (w * (i + 1)) / 5,
      x = (a + b) / 2;
    sash(f, a, b, z, 4.145, 0.242, 3.328, brick, null, { ...glass, ratio: 0.372, transom: 0.761 });
    const l = x - 0.684,
      r = x + 0.684;
    f.panel(a, l, 4.145, h, 0, brick);
    f.panel(r, b, 4.145, h, 0, brick);
    f.panel(l, r, 4.145, 6.219, 0, brick);
    reveal(f, l, r, 6.219, 10.914, glass);
    for (const t of [7.767, 9.356]) f.ledge(l, r, t, t + 0.041, -0.174, -0.061, bronze);
    f.panel(l, r, 10.914, h, 0, brick);
    tri(f.at(l, 10.899, 0.013), f.at(x, 11.438, 0.013), f.at(r, 10.899, 0.013), pane);
    for (const t of [l, r]) rod(f.at(t, 10.891, 0.021), f.at(x, 11.46, 0.021), 0.067, shadow, 5);
    if (i) f.ledge(a - 0.088, a + 0.091, z, h, -0.051, 0.142, brick);
  }
}
function newman(f, z, h) {
  const w = f.width,
    x = w / 2;
  if (Math.abs(f.n.y) < 0.9) {
    if (f.n.x < 0) {
      for (let k = 0; k < 5; k++)
        sash(f, (k * w) / 5, ((k + 1) * w) / 5, z, h, 4.713, 6.414, brick, ash, {
          ...glass,
          ratio: 0.334,
          plane: -0.287,
        });
      for (const u of [0.321, 9.347, w - 0.288]) rod(f.at(u, 0.311, 0.089), f.at(u, h, 0.089), 0.052, oak, 7);
    } else {
      f.panel(0, w, z, h, 0, brick);
      f.ledge(w - 2.291, w - 1.231, 4.931, 6.262, -0.021, 0.047, metal);
    }
    f.ledge(-0.056, w + 0.06, h - 0.29, h, -0.065, 0.151, oak);
    return;
  }
  f.panel(0, w, z, h, 0, brick);
  const top = h + 4.71;
  f.wedge(0, w, h, top, 0, brick);
  if (f.n.y < 0) {
    for (const u of [0, w]) {
      const q = [f.at(u, h, 0.143), f.at(x, top, 0.143), f.at(x, top, -23.52), f.at(u, h, -23.52)];
      quad(...(u === 0 ? q.reverse() : q), slate);
      rod(f.at(u, h, 0.138), f.at(x, top, 0.138), 0.094, oak, 6);
    }
  } else {
    f.ledge(x - 0.959, x + 0.959, 0.114, 3.342, -0.046, 0.113, bronze);
    archBand(f, x, 3.303, 1.036, 0.239, 0.151, brick, 0.121);
    for (const [a, b, t] of [
      [0, 1.83, 8.211],
      [1.73, 3.858, 9.328],
      [6.01, 8.07, 9.64],
      [7.79, w, 8.233],
    ]) {
      trainIvy(f.at(b, 0, 0.037), f.at(a, 0, 0.037), 0.805, t, Math.round(a * 11));
    }
    trainIvy(f.at(6.313, 0, 0.051), f.at(3.498, 0, 0.051), 0.681, 6.883, 1731, 4.179);
  }
  for (let i = -1; i <= 1; i++) {
    const u = x + i * 0.856;
    f.ledge(u - 0.153, u + 0.153, h - 0.266, h + (i === 0 ? 1.398 : 0.681), -0.033, 0.059, shadow);
    f.ledge(u - 0.199, u + 0.195, h - 0.332, h - 0.253, -0.053, 0.119, ash);
  }
}
// Green spandrels mark the 1959 addition. The taller section
// towards St Joseph retains the older library's deep glazed volume.
function eastGarden(f, z, h) {
  const w = f.width,
    y = w - 10.084;
  const k = y / 6;
  for (let i = 0; i < 6; i++) {
    const x = (i + 0.5) * k,
      a = x - k * 0.365,
      b = x + k * 0.365;
    f.panel(i * k, a, z, h, 0, brick);
    f.panel(b, (i + 1) * k, z, h, 0, brick);
    f.panel(a, b, z, 0.748, 0, brick);
    f.panel(a, b, h - 1.411, h, 0, brick);
    reveal(f, a, b, 0.744, 4.446, { ...glass, divisions: 3, transom: 0.238, frame: ash });
    reveal(f, a, b, 7.164, h - 1.4, { ...glass, divisions: 3, transom: 0.339, frame: ash });
    f.ledge(a, b, 4.438, 7.189, -0.196, -0.074, new M(0x579284, 0.326));
    for (let j = 0; j <= 3; j++) {
      const u = a + (j * (b - a)) / 3;
      f.ledge(u - 0.044, u + 0.043, 0.723, h - 1.331, -0.191, 0.013, ash);
    }
    for (const t of [4.44, 7.19, h - 1.436]) f.ledge(a, b, t - 0.038, t + 0.031, -0.158, 0.051, ash);
  }
  const n = (w - y) / 3;
  for (let j = 0; j < 3; j++) {
    const l = y + j * n,
      r = l + n;
    sash(f, l, r, z, 3.556, 0.418, 2.829, brick, ash, { ...glass, ratio: 0.374 });
    sash(f, l, r, 3.556, 9.331, 3.967, 9.063, brick, ash, { ...glass, ratio: 0.773, divisions: j === 0 ? 1 : 3 });
    sash(f, l, r, 9.331, h, 9.628, h - 0.231, brick, null, { ...glass, ratio: 0.711, divisions: 2 });
  }
}
function corner(f, z, h, east) {
  const w = f.width,
    a = east ? w - 3.122 : 2.237,
    b = a + 2.962;
  f.panel(0, w, z, h, 0, brick);
  if (!east) f.ledge(0, a - 0.017, z, h + 0.571, -0.076, 0.464, brick);
  for (const u of [a + 0.731, b - 0.741]) {
    f.ledge(u - 0.735, u + 0.735, 0.146, 2.977, -0.007, 0.059, east ? oak : metal);
    f.ledge(u - 0.484, u + 0.485, east ? 1.518 : 0.489, 2.417, 0.041, 0.103, pane);
    rod(f.at(u - 0.356, 1.134, 0.13), f.at(u - 0.356, 1.806, 0.13), 0.026, light, 6);
  }
  f.ledge(a - 0.421, b + 0.424, 2.935, 3.259, -0.074, 1.819, metal);
  for (const u of [a + 0.598, b - 0.602]) {
    for (const t of [4.49, 8.374]) f.ledge(u - 0.399, u + 0.397, t, t + 2.148, -0.031, 0.059, pane);
  }
  f.ledge(a - 0.699, b + 0.715, 0.087, 0.184, -0.144, 6.187, ash);
}
export function flahiff(f, z, h, p, id) {
  const w = f.width;
  if (id === 137731) return newman(f, z, h);
  if (id === 139187) {
    if ((Math.abs(f.o.x - 1248.1) < 0.14 && w > 18) || (Math.abs(f.o.x - 1258.2) < 0.17 && w > 15)) return;
    if (f.n.x > 0.96 && w > 38) f = shift(f, 0, 16.912, w);
    if (f.n.x < -0.96 && w > 35) {
      eastGarden(f, z, h);
      flat(f, h, metal, 0.091);
      return;
    }
    if (f.n.y < -0.96 && w > 13) {
      const x = w * 0.576;
      f.panel(0, x - 1.084, z, h, 0, brick);
      f.panel(x + 1.084, w, z, h, 0, brick);
      f.ledge(x - 1.084, x + 1.084, z, 2.453, -0.191, -0.128, metal);
      for (const u of [x - 1.084, x + 1.084]) f.ledge(u - 0.047, u + 0.049, z, 2.493, -0.196, 0.071, metal);
      f.ledge(x - 1.123, x + 1.134, 2.426, 2.563, -0.201, 0.082, shadow);
      sash(f, x - 1.084, x + 1.084, 2.535, h, 7.587, 10.182, brick, ash, { ...glass, ratio: 0.377 });
      flat(f, h, metal, 0.097);
      return;
    }
  }
  const width = f.width;
  if (z > 7 || width < 2 || id === 139184 || id === 139186) f.panel(0, width, z, h, 0, brick);
  else if (id === 139185 && f.n.y > 0.97 && width > 49) return north(f, z, h);
  else if (id === 139185 && f.n.y > 0.97 && width > 6.71) corner(f, z, h, f.o.x > 1270);
  else if (id === 139185 && f.n.x < -0.96 && Math.abs(width - 23.1) < 0.42) chapel(f, z, h);
  else {
    const west = f.n.x < -0.96 && width > 40,
      dorm = west || (width > 28 && f.o.x < 1230),
      outer = f.o.x > 1288 && width > 15,
      east = id === 139187 && f.o.x > 1272;
    const tiers = east
      ? [
          [5.761, 1.568, 4.483, 1.127],
          [null, 7.831, 10.686, 1.034],
        ]
      : [
          [3.356, 1.093, 2.784, 0.891],
          [6.614, 4.262, 5.856, 0.931],
          [9.813, 7.498, 9.127, 0.931],
          [null, 10.732, 12.198, 0.871],
        ];
    const a = west ? 3.304 : 0,
      b = west ? width - 4.677 : width;
    if (west) {
      f.panel(0, a, z, h, 0, brick);
      f.panel(b, width, z, h, 0, brick);
    }
    if (id === 139185 && f.n.y < -0.94 && width > 16.11)
      slots(
        f,
        a,
        b,
        z,
        h,
        6,
        [
          [3.617, 0.334, 2.721, 1.141],
          [7.381, 4.592, 6.746, 1.139],
          [null, 8.37, 10.716, 1.213],
        ],
        true,
      );
    else if (id === 139187 && !east && width < 6) f.panel(a, b, z, h, 0, brick);
    else slots(f, a, b, z, h, Math.max(1, Math.round((b - a) / (dorm ? 5.663 : outer ? 1.973 : 3.224))), tiers, dorm);
    if (f.n.x < -0.9 || f.n.x > 0.9)
      for (const t of east ? [5.442] : [3.252, 6.417, 9.637]) f.ledge(0, width, t, t + 0.089, -0.056, 0.042, cill);
  }
  flat(f, h, metal, 0.097);
}
