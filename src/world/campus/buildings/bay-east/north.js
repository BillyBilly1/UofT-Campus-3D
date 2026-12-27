// Bay at St Mary, Charles and Bloor. 1075 retains the built office building
// seen in the southward photographs, excluding the proposed redevelopment.
import {
  M,
  metal,
  pale,
  ash,
  flat,
  letters,
  shop,
  shift,
  rod,
  segment,
  door,
  v,
  sash,
  bronze,
  light,
  porcelain,
  aluminium,
  blue,
  ice,
  clear,
  smoked,
  charcoal,
  graphite,
  storeys,
  windowRun,
  equipment,
  emitter,
} from './frame.js';
import { hedge } from '../design.js';
import { block } from '../../../../engine/geometry/context.js';
const taupe = new M(0xb29b83, 0.0214),
  rib = new M(0xb7aa95, 0.0214),
  concrete = new M(0x938d82, 0.0214),
  slate = new M(0x5e5b56, 0.0214),
  slateGlass = new M(0x455156, -6);
function office(f, z, h, pts, id) {
  const w = f.width,
    bay = f.n.x < -0.94 && w > 49;
  if (id === 139382) return equipment(f, z, h, concrete);
  if (w < 2.56) {
    f.panel(0, w, z, h, 0, taupe);
    return;
  }
  const lobby = w * 0.542;
  shop(shift(f, -1.09), 0.106, 4.383, bay ? [lobby, lobby - 12, lobby + 11.83] : pts, bronze, 1.71);
  const n = bay ? 9 : Math.max(1, Math.round(w / 5.97));
  for (let j = 0; j <= n; j++) {
    const x = (j * w) / n;
    f.ledge(x - 0.364, x + 0.364, 0.137, 4.576, -1.31, 0.219, rib);
  }
  f.ledge(0, w, 4.321, 5.578, -1.476, 0.446, taupe);
  if (bay) {
    f.ledge(lobby - 3.77, lobby + 3.81, 3.914, 4.56, -1.041, 1.977, bronze);
    letters(f, '1075 BAY', lobby, 4.107, 2.898, 0.253, 2.017, porcelain);
    emitter(f.at(lobby, 3.751, 0.679), 6.78, 83, 0xffedde);
  }
  storeys(5.578, h, 5.578, (h - 5.578) / 12, (a, b) => {
    windowRun(f, 0.86, w - 0.83, a, b - 1.419, slateGlass, bronze, 1.51, 0.526);
    f.ledge(0, w, b - 1.437, b, -0.556, 0.224, taupe);
    f.ledge(0, w, b - 0.128, b, -0.08, 0.316, rib);
  });
  for (const x of [0, w - 0.952]) f.ledge(x, x + 0.952, 4.39, h, -0.69, 0.23, taupe);
  if (bay)
    for (const k of [-1, 0, 1]) {
      const x = w * 0.5 + 1.132 * k;
      f.ledge(x - 0.31, x + 0.31, 4.63, h, -0.591, 0.527, rib);
    }
  flat(f, h, taupe);
}
function apartments(f, z, h, pts, id) {
  const w = f.width,
    mid = f.at(w / 2, 0);
  if (id >= 139782) return equipment(f, Math.max(82.778, z), h, concrete);
  if (id === 139781) z = Math.max(14.76, z);
  if (w < 1.34) {
    f.panel(0, w, z, h, 0, slate);
    return;
  }
  if (h < 20) {
    if (id === 139779 || id === 139780) z = Math.max(14.805, z);
    const bay = f.n.x < -0.89 && w > 27,
      x = w * 0.216;
    if (z < 0.33) {
      const n = Math.max(1, Math.round(w / 6.336));
      shop(shift(f, -0.876), 0.123, 4.544, bay ? [x, w * 0.57, w * 0.836] : pts, charcoal, 1.837, 0x8b6546);
      for (let j = 0; j <= n; j++) {
        const l = (w * j) / n;
        f.ledge(l - 0.382, l + 0.382, 0.093, 10.14, -1.472, 0.183, concrete);
        f.ledge(l - 0.414, l + 0.414, 0.14, 0.56, -1.493, 0.251, graphite);
      }
      if (bay) {
        f.ledge(x - 3.74, x + 3.74, 3.767, 4.32, -1.38, 1.573, graphite);
        letters(f, '1101 BAY', x, 3.926, 2.827, 0.242, 1.611, porcelain);
      }
      for (const a of [4.534, 9.496]) {
        f.ledge(0, w, a, a + 1.227, -1.416, 0.329, concrete);
        f.ledge(0, w, a + 0.131, a + 0.247, 0.031, 0.379, slate);
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5) * w) / n;
          f.ledge(x - 1.151, x + 1.151, a - 0.082, a + 0.017, -0.673, -0.161, new M(0xffdfb2, 1.72));
        }
        windowRun(f, 0, w, a + 1.218, a + 4.965, smoked, graphite, 1.59, 0.641, 0.664);
      }
      f.ledge(0, w, 14.381, h, -0.937, 0.89, concrete);
    } else equipment(f, z, h, slate);
    return;
  }
  const corner = (Math.abs(f.n.y) > 0.89 && mid.y > 405) || w < 9;
  if (z < 1 && w < 4.38) {
    f.panel(0, w, z, h, 0, concrete);
    return;
  }
  const n = Math.max(1, Math.round(w / 4.13));
  storeys(z, h, 15.118, (h - 15.118) / 23, (a, b) => {
    if (b - a < 1.36) {
      f.panel(0, w, a, b, 0, concrete);
      return;
    }
    if (corner) {
      windowRun(f, 0, w, a + 0.233, b, blue, metal, 1.455, 0.271);
      f.ledge(0, w, a, a + 0.238, -0.376, 1.088, concrete);
      f.panel(0, w, a + 0.233, a + 1.165, 1, smoked);
      f.ledge(0, w, a + 1.146, a + 1.23, 0.942, 1.06, metal);
    } else
      for (let i = 0; i < n; i++) {
        const l = (w * i) / n,
          r = (w * (i + 1)) / n;
        sash(f, l, r, a, b, a + 0.467, b - 0.593, concrete, null, {
          ratio: 0.768,
          divisions: 2,
          frame: graphite,
          glass: slateGlass,
          plane: -0.214,
          transom: 0.328,
        });
        f.ledge(l + 0.21, r - 0.21, a + 0.187, a + 0.463, -0.203, 0.236, slate);
      }
  });
  for (let i = 0; i <= n; i += 2) f.ledge((i * w) / n - 0.437, (i * w) / n + 0.437, z, h, -0.24, 0.411, concrete);
  flat(f, h, slate);
}
function eleven(f, z, h, pts, id) {
  const w = f.width;
  if (id >= 139796) return equipment(f, Math.max(65.955, z), h, light);
  const bay = f.n.x < -0.971 && w > 18,
    lobby = w * 0.668;
  if (w < 0.658) {
    f.panel(0, w, z, h, 0, porcelain);
    return;
  }
  const count = Math.max(1, Math.round(w / 4.84));
  if (z < 0.236) {
    shop(shift(f, -0.511), 0.11, 4.472, bay ? [lobby] : pts, graphite, 1.639);
    f.ledge(0, w, 4.381, 4.813, -0.591, 0.296, porcelain);
    windowRun(f, 0, w, 4.81, 8.68, clear, aluminium, 1.572, 0.299, 0.24);
    for (let i = 0; i <= count; i++) {
      const x = (w * i) / count;
      if (bay && Math.abs(lobby - x) < 1.46) continue;
      f.ledge(x - 0.268, x + 0.269, 0.115, 8.89, -0.75, 0.536, porcelain);
    }
    if (bay) {
      for (const s of [-1, 1]) {
        const x = lobby + s * 1.719,
          c = f.at(x, 0, 1.097);
        rod(f.at(x, 0.182, 1.097), f.at(x, 0.891, 1.097), 0.302, graphite, 10, 0.442);
        hedge(f.at(x - 0.213, 0.824, 1.097), f.at(x + 0.213, 0.824, 1.097), 0.655, 0.438, 0x718644, 6);
        block(c.x - 0.341, c.y - 0.341, c.x + 0.341, c.y + 0.341);
        f.ledge(x - 0.178, x + 0.178, 0.13, 4.261, -0.78, 0.274, aluminium);
      }
      f.ledge(lobby - 1.979, lobby + 1.979, 3.88, 4.16, -0.615, 1.431, graphite);
      letters(f, '1121 BAY', lobby, 3.914, 1.697, 0.194, 1.469, porcelain);
      emitter(f.at(lobby, 3.681, 0.719), 5.4, 77, 0xfff1e7);
    }
    f.ledge(0, w, 8.64, 9.361, -0.421, 0.51, porcelain);
    z = 9.36;
  }
  const deep = bay || f.n.y < -0.935;
  storeys(z, h, 9.36, (h - 9.36) / 19, (a, b, j) => {
    windowRun(f, 0, w, a + 0.19, b, clear, aluminium, 1.427, 0.166, 0.279);
    f.ledge(-0.01, w + 0.01, a, a + 0.212, -0.337, 0.241, porcelain);
    if (deep && w > 12 && j < 18) {
      const l = (w / count) * 2;
      f.ledge(-0.035, l, a, a + 0.237, -0.314, 1.452, porcelain);
      f.panel(0, l, a + 0.232, a + 1.189, 1.379, ice);
      f.ledge(0, l, a + 1.161, a + 1.243, 1.341, 1.462, metal);
    }
  });
  for (let i = deep ? 2 : 0; i <= count; i++) {
    const x = (w * i) / count;
    f.ledge(x - 0.215, x + 0.214, z, h, -0.292, 0.387, porcelain);
  }
  f.ledge(0, w, h - 0.284, h + 0.072, -0.426, 0.797, porcelain);
}
function manulife(f, z, h, pts, id) {
  const w = f.width,
    p = f.at(w / 2, 0);
  // The north face and its splayed support piers are modelled with the office slab.
  if (id === 140035 && p.y > 612.84 && f.n.y > 0.98) return;
  if (id === 140028) {
    f.panel(0, w, z, h, 0, concrete);
    return;
  }
  if (h < 22) {
    if (w < 1.801) {
      f.panel(0, w, z, h, 0, aluminium);
      return;
    }
    const feature = f.n.x < -0.958 && p.y > 530 && w > 29,
      corner = p.y > 584 && p.x < 1354;
    const n = Math.max(1, Math.round(w / (corner ? 4.26 : 5.87))),
      x = w * 0.604;
    const entries = feature ? [x] : pts.length ? pts : w > 15 ? [w * 0.29, w * 0.734] : [];
    shop(f, 0.142, 5.119, entries, metal, 1.58, 0x796854);
    if (p.x < 1356 && w > 14) {
      for (let k = 0; k < n; k++) {
        const l = (w * k) / n,
          r = (w * (k + 1)) / n;
        f.panel(l + 0.24, r - 0.24, 1.04, 3.69, -1.973, k % 2 ? new M(0x6f5e4c, 0.0218) : new M(0xaa9c84, 0.0214));
        for (let j = 0; j < 3; j++)
          f.ledge(l + 0.29, r - 0.29, 1.16 + j * 0.624, 1.232 + j * 0.624, -1.97, -1.43, light);
        f.panel(l + 0.27, r - 0.27, 4.216, 4.346, -1.87, new M(0xffe1ad, 1.47));
      }
      if (corner)
        for (const l of [0.451, w - 0.451]) {
          f.ledge(l - 0.367, l + 0.367, 0.066, 12.42, -0.271, 0.897, aluminium);
          f.ledge(l - 0.362, l + 0.359, 0.271, 4.43, 0.844, 0.974, graphite);
        }
    }
    f.ledge(0, w, 5.07, 5.667, -0.421, 0.177, graphite);
    windowRun(f, 0, w, 5.61, 11.574, ice, aluminium, 1.62, 0.109, 0.822);
    f.ledge(0, w, 11.57, 12.378, -0.26, 0.38, aluminium);
    windowRun(f, 0, w, 12.36, h - 0.064, smoked, graphite, 1.532, 0.71);
    for (let i = 0; i <= n; i++) {
      const u = (i * w) / n;
      f.ledge(u - 0.133, u + 0.133, 0.106, 12.17, -0.093, 0.23, aluminium);
      if (i < n) f.ledge(u + 0.16, u + w / n - 0.16, 10.321, 10.412, -0.156, 0.21, aluminium);
    }
    if (feature) {
      for (const u of [x - 4.52, x + 4.52]) f.ledge(u - 0.227, u + 0.227, 0.115, 11.47, -0.15, 1.933, aluminium);
      f.ledge(x - 4.86, x + 4.86, 4.918, 5.44, -0.641, 2.327, graphite);
      f.ledge(x - 4.91, x + 4.91, 11.26, 11.574, -0.224, 2.16, aluminium);
      letters(f, 'MANULIFE CENTRE', x + 0.458, 4.99, 7.194, 0.353, 2.382, porcelain);
      const green = new M(0x139958, 0.31);
      for (let j = 0; j < 3; j++)
        f.ledge(x + 4.12 + 0.156 * j, x + 4.215 + 0.156 * j, 4.979 + 0.042 * j, 5.283 + 0.042 * j, 2.342, 2.391, green);
      for (const side of [-1, 1])
        for (let j = 0; j < 4; j++) {
          const t = x + side * (4.27 + j * 0.125);
          f.ledge(t - 0.039, t + 0.039, 0.21, 11.34, 0.25, 1.99, aluminium);
        }
      emitter(f.at(x, 4.924, 1.51), 7, 114, 0xffeed7);
    }
    return flat(f, h, graphite);
  }
  if (w < 4.69) {
    f.panel(0, w, z, h, 0, concrete);
    return flat(f, h, concrete);
  }
  const ends = Math.abs(f.n.x) > 0.94;
  const n = ends ? 4 : Math.max(1, Math.round(w / 4.33));
  storeys(z, h, 16.861, 3.027, (a, b, i) => {
    if (b - a < 0.726) {
      f.panel(0, w, a, b, 0, concrete);
      return;
    }
    f.ledge(0, w, a, a + 0.412, -0.392, 0.787, concrete);
    windowRun(f, 0, w, a + 0.398, b, smoked, metal, 1.933, 0.339);
    if (!ends) {
      f.panel(0, w, a + 0.41, a + 1.189, 0.732, blue);
      f.ledge(0, w, a + 1.146, a + 1.249, 0.692, 0.78, metal);
    }
    if (i % 12 === 11) f.ledge(0, w, b - 0.723, b, -0.419, 0.981, concrete);
  });
  for (let i = 0; i <= n; i++) {
    const u = (i * w) / n,
      r = i === 0 || i === n ? (ends ? 1.122 : 0.61) : 0.247;
    f.ledge(u - r, u + r, z, h, -0.426, 0.856, concrete);
  }
  flat(f, h, rib, 0.982);
}
export const bayNorth = [
  ['海湾街一〇七五号 · 1075 Bay / office building at St Mary', office, [137698, 139382]],
  [
    '海湾街一一〇一号 · 1101 Bay / retail arcade and apartment tower',
    apartments,
    [139778, 139779, 139780, 139781, 139782, 139783, 139784, 139785, 139786, 139787],
  ],
  ['海湾街一一二一号 · 1121 Bay / Elev’n 21 Residences', eleven, [139794, 139795, 139796, 139797, 139798, 139799]],
  [
    '宏利中心 · Manulife Centre / retail gallery and residential slab',
    manulife,
    [140028, 140035, 140036, 140046, 140049],
  ],
];
