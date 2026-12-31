// East return of the Dupont crossing. City of Toronto 3D Massing and
// Address Points joined on the measured footprint. See north10/refs17.json
// for the retail photograph, orthophoto, and per-property inferences.
import {
  B,
  v,
  Z,
  panel,
  plate,
  group,
  perimeter,
  span,
  rod,
  pipe,
  quad,
  iron,
  ink,
  cream,
  oak,
  zinc,
  brass,
  lead,
  ash,
  stone,
  lamp,
  chalk,
  glazing,
  line,
} from '../spadina-link/detail.js';
import { block } from '../../../engine/geometry/context.js';
import { connection } from '../spadina-north/walks.js';
import {
  archCourse,
  stoop,
  gable,
  entrance,
  concrete,
  timber,
  band,
  shingles,
  moss,
  russet,
} from '../spadina-north/parts.js';
import { species, border, shrub } from '../spadina-north/gardens-detail.js';
import { opening, works } from './brunswick-corner.js';
import {
  stack,
  sandBrick,
  plum,
  ochre,
  strawberry,
  roof,
  limestone,
  stucco,
  tar,
  turf,
  shale,
} from './details.js';
import { eastCourt } from './huron-rings.js';
import { florist, cornerShop, hopson, laundry } from './huron-shops.js';
function approach(r, id, i) {
  const o = v(...r[i]),
    u = v(...r[(i + 1) % r.length])
      .sub(o)
      .unit(),
    k = Z.cross(u);
  return (x, w, d) => {
    if (d > 0.04) {
      const a = o.add(u.scale(x - w * 0.473)).sub(k.scale(d)),
        b = o.add(u.scale(x + w * 0.473));
      block(a.x, a.y, b.x, b.y);
    }
    connection(id, o, k, x, w, d - 0.021, 0.18, concrete);
  };
}
function vent(x, y, z, w, m) {
  B(x, y, z - 0.011, x + w, y + 1.294, z + 0.188, m);
  B(x + 0.042, y + 0.054, z + 0.172, x + w - 0.068, y + 1.237, z + 0.486, zinc);
  for (const u of [0.172, 0.261, 0.35, 0.439])
    panel(x + 0.122, x + w - 0.127, y + 0.046, z + u, z + u + 0.029, ink);
  B(x + 0.161, y + 0.175, z + 0.479, x + w - 0.206, y + 1.106, z + 0.521, iron);
}
function side(w, h, m, centres, upper, trim = cream) {
  let l = 0;
  for (const [j, x] of centres.entries()) {
    const b = j === centres.length - 1 ? w : (x + centres[j + 1]) * 0.5;
    const r = Math.min(0.579, (x - l) * 0.809, (b - x) * 0.809);
    if (upper) panel(l, b, 0, 0.051, h * 0.51, m);
    else opening(l, b, 0.051, h * 0.51, x - r, x + r, 1.241, h * 0.51 - 0.419, m, trim, 1, stone, 1.338);
    opening(l, b, h * 0.51, h, x - r, x + r, h * 0.51 + 0.69, h - 0.664, m, trim, 1, band, 1.192);
    B(x - r, 0.049, h - 1.432, x + r, 0.124, h - 1.398, trim);
    if (j === 1) panel(x - r + 0.044, x + r - 0.046, 0.249, h - 1.62, h - 0.669, stucco);
    l = b;
  }
}
function stores() {
  for (const [id, name, m] of [
    [358901, '202–206 Dupont', stucco],
    [358900, '206 Dupont / Huron return', cream],
    [356956, '200 Dupont / Hopson Grace', shale],
    [357368, '196 Dupont / Coin Laundry', plum],
  ]) {
    const [h, r] = eastCourt[id];
    group('休伦街口 · ' + name);
    perimeter(r, (w, i) => {
      const link = approach(r, id, i);
      if (id === 358901) {
        if (i === 1) return cornerShop(w, h, link);
        if (i === 3) return florist(w, h, link);
        if (i === 0) {
          side(w, h, cream, [1.84, 5.381, 9.806], true, iron);
          B(0, -0.036, 0.107, w, 0.03, 3.904, ink);
          for (let q = 5.277; q < w - 0.29; q += 0.159) panel(q, q + 0.017, -0.043, 0.816, 3.651, iron);
          B(6.81, -0.118, 1.291, 10.276, -0.033, 2.243, brass);
          line('VALUE BUDS', 8.539, -0.139, 1.557, 3.05, 0.376, ink);
          B(0, -0.128, 3.839, w, 0.053, 4.011, iron);
          return;
        }
        if (i === 2) {
          panel(0, w, 0, 0.059, 3.889, ink);
          panel(0, w, 0, 3.889, h, cream);
          return;
        }
        if (i === 9) {
          opening(0, w, 0.056, 3.876, 0.745, w - 0.709, 0.178, 2.647, russet, cream, 2, stone, 1.663);
          opening(0, w, 3.876, h, 0.519, w - 0.494, 4.226, 6.64, russet, cream, 3, band, 1.544);
          B(0, -1.236, 3.637, w, 0.147, 3.863, concrete);
          for (let x = 0.095; x < w; x += 0.211) B(x - 0.016, -1.199, 3.841, x + 0.017, -1.16, 4.748, ash);
          B(0, -1.237, 4.694, w, -1.128, 4.777, stone);
          return;
        }
        if (i === 12) {
          side(w, h, russet, [2.122, 6.857], false);
          return;
        }
      } else if (id === 358900) {
        if (i === 0) {
          side(w, h, cream, [1.931, 4.666, 8.823, 11.684], false, iron);
          return;
        }
        if (i === 3) {
          side(w, h, limestone, [1.476, 5.33], false);
          return;
        }
      } else if (id === 356956) {
        if (i === 0) {
          hopson(w, h, link);
          return;
        }
        if (i === 2) {
          panel(0, w, 0, 0.062, h, shale);
          B(2.01, -0.084, 0.107, 5.486, 0.04, 3.217, iron);
          for (let z = 0.381; z < 3.21; z += 0.273) panel(2.05, 5.457, -0.094, z, z + 0.028, zinc);
          return;
        }
        if (i === 3)
          for (const x of [1.549, 8.214]) {
            B(x - 0.149, -0.043, 0.778, x + 0.148, 0.011, 1.217, chalk);
            line('204', x, -0.06, 0.926, 0.253, 0.081, ink);
          }
      } else if (id === 357368) {
        if (i === 3) {
          laundry(w, h, link);
          return;
        }
        if (i === 0 || i === 5 || i === 7) {
          side(w, h, m, [1.421, w - 1.68], true);
          return;
        }
      }
      panel(0, w, 0, 0.059, h, m);
      if (w > 0.45) B(0, -0.069, h - 0.104, w, 0.062, h + 0.044, lead);
    });
    plate(r, h, id === 358900 ? chalk : roof);
    if (id === 356956) {
      vent(351.11, 1604.125, h, 2.231, cream);
      vent(347.762, 1607.591, h, 1.447, lead);
      B(346.453, 1601.822, h, 358.349, 1602.292, h + 0.064, stone);
    } else if (id === 358901) {
      for (const y of [1591.53, 1594.47, 1602.847]) vent(342.624, y, h, 1.287, cream);
    } else if (id === 357368) {
      gableGlobal(r, 3, 2.904, h, 5.614, 1.397, 6.556, plum, russet, cream);
    }
  }
}
function gableGlobal(r, i, x, h, w, l, d, m, top, frame) {
  span(r[i], r[(i + 1) % r.length], () => gable(x, 0.037, h - 0.003, w, l, d, m, top, frame, l > 1.394));
}
function lounge(a, b, lo, t, z, h, m, trim, bars, blind, fixture) {
  const l = a + 0.414,
    r = b - 0.404,
    mid = (l + r) / 2;
  opening(a, b, lo, t, l, r, z, h, m, trim, bars, stone, 2.329, stucco);
  B(l, 0.054, h - 0.486, r, 0.131, h - 0.433, trim);
  if (blind > 0) panel(l + 0.052, r - 0.061, 0.249, h - blind, h - 0.048, cream);
  if (fixture === 1) {
    B(l + 0.088, 0.957, z, r - 0.102, 1.621, z + 0.33, timber);
    B(l + 0.063, 0.935, z + 0.325, r - 0.088, 1.637, z + 0.413, moss);
    B(l + 0.055, 1.541, z + 0.348, r - 0.096, 1.716, z + 0.732, moss);
    pipe(mid, 1.254, h - 0.513, h, 0.017, brass, 5);
    pipe(mid, 1.254, h - 0.643, h - 0.473, 0.161, lamp, 8);
  } else if (fixture === 2) {
    for (const u of [mid - 0.44, mid + 0.44]) B(u - 0.085, 0.904, z, u + 0.089, 1.41, z + 0.529, iron);
    B(l + 0.056, 0.782, z + 0.486, r - 0.047, 1.535, z + 0.566, oak);
    B(mid - 0.309, 1.227, z + 0.566, mid + 0.311, 1.331, z + 1.046, ink);
    panel(mid - 0.272, mid + 0.275, 1.214, z + 0.619, z + 1.002, lead);
    for (const u of [l + 0.247, r - 0.242]) {
      B(u - 0.113, 1.186, z + 0.563, u + 0.114, 1.399, z + 0.988, lead);
      pipe(u, 1.324, z + 0.967, z + 1.012, 0.106, ink, 7);
    }
  } else if (fixture === 3) {
    B(l + 0.11, 1.619, z, r - 0.128, 2.014, h - 0.187, timber);
    for (let y = z + 0.168; y < h - 0.43; y += 0.374) B(l + 0.091, 1.59, y, r - 0.099, 2.031, y + 0.043, oak);
    B(mid - 0.234, 0.746, z, mid + 0.413, 1.377, z + 0.572, band);
  } else if (fixture === 4) {
    for (const x of [l + 0.09, r - 0.399]) B(x, 0.29, z, x + 0.304, 0.377, h - 0.112, band);
  }
}
function porch(a, b, x, no, z, depth, m, frame, link, flights = 4) {
  const t = 3.668,
    u = x - 0.541,
    r = x + 0.541,
    head = z + 2.201;
  panel(a, u, 0, 0.098, t, m);
  panel(r, b, 0, 0.098, t, m);
  panel(u, r, 0, 0.094, z, band);
  panel(u, r, 0, head, t, m);
  entrance(x, 0, z, 1.082, 2.201, frame, '' + no);
  B(u - 0.091, -0.067, z - 0.048, r + 0.087, 0.084, z + 0.015, stone);
  const p = x + (x - a > b - x ? -0.737 : 0.737);
  B(p - 0.092, -0.108, 1.471, p + 0.103, 0.022, 1.786, iron);
  B(p - 0.067, -0.14, 1.69, p + 0.078, -0.055, 1.736, brass);
  B(p - 0.057, -0.169, 2.584, p + 0.067, -0.024, 2.867, lamp);
  B(p - 0.076, -0.186, 2.852, p + 0.087, -0.013, 2.904, ink);
  stoop(x, -depth, 1.452, depth, flights, z);
  link(x, 1.451, depth + 0.288 * flights);
}
function eastPair(id, w, h, m, link) {
  const corner = id === 357287;
  const crowded = id === 357273;
  const half = crowded ? 4.334 : corner ? 4.929 : 4.617;
  const deck = corner ? 1.249 : crowded ? 0.931 : 1.14;
  const c = corner ? 3.842 : crowded ? 3.31 : 1.003;
  const d = corner ? 5.996 : crowded ? 5.351 : w - 1.052;
  const trim = corner ? ink : crowded ? cream : moss;
  const split1 = c - 0.916,
    split2 = d + 0.944;
  if (id === 357279) {
    porch(0, 1.953, c, 669, 0.909, deck, m, trim, link);
    lounge(1.953, half, 0.054, 3.668, 1.069, 3.129, m, trim, 2, 0.408, 4);
    lounge(half, w - 2.085, 0.059, 3.668, 0.984, 3.109, m, timber, 2, 0.613, 1);
    porch(w - 2.085, w, d, 667, 0.854, deck, m, timber, link);
  } else {
    porch(split1, half, c, corner ? 677 : 673, corner ? 0.894 : 0.719, deck, m, trim, link, corner ? 4 : 3);
    porch(
      half,
      split2,
      d,
      corner ? 675 : 671,
      corner ? 0.891 : 0.728,
      deck,
      m,
      corner ? iron : trim,
      link,
      corner ? 4 : 3,
    );
    lounge(0, split1, 0.061, 3.668, 1.013, 3.222, m, trim, corner ? 3 : 2, 0.381, corner ? 2 : 1);
    lounge(split2, w, 0.063, 3.668, 1.041, 3.256, m, trim, 2, corner ? 0.646 : 1.02, 4);
  }
  // Horizontal cover, shaped brackets and the two flights beneath it.
  const a = corner ? 0.174 : crowded ? 2.232 : 0.119,
    b = corner ? w - 0.189 : crowded ? w - 0.781 : w - 0.17;
  for (const q of [a + 0.112, b - 0.123]) {
    B(q - 0.073, -deck - 0.087, 0.095, q + 0.075, -deck + 0.072, 3.512, trim);
    B(q - 0.132, -deck - 0.133, 0.132, q + 0.133, -deck + 0.12, 0.953, band);
    B(q - 0.133, -deck - 0.14, 3.132, q + 0.133, -deck + 0.151, 3.393, trim);
  }
  B(a, -deck - 0.239, 3.327, b, 0.054, 3.536, trim);
  B(a - 0.037, -deck - 0.269, 3.509, b + 0.044, 0.061, 3.603, lead);
  if (crowded)
    gable((a + b) * 0.5, -deck - 0.253, 3.602, b - a, 0.741, deck + 0.289, cream, shingles, trim, false);
  if (corner) {
    for (const [l, b] of [
      [0.162, 2.884],
      [6.909, w - 0.118],
    ]) {
      B(l, -1.26, 0.059, b, 0.017, 0.803, band);
      for (let x = l + 0.127; x < b; x += 0.137) B(x - 0.014, -1.241, 0.789, x + 0.014, -1.211, 1.63, ink);
      B(l, -1.268, 1.613, b, -1.193, 1.657, ink);
    }
  }
  const t = corner ? h : crowded ? 6.749 : 6.923;
  const boundaries = corner ? [0, 2.973, 6.428, w] : crowded ? [0, 2.368, 4.498, w] : [0, half, w];
  for (let j = 1; j < boundaries.length; j++) {
    const l = boundaries[j - 1],
      u = boundaries[j],
      x = (l + u) / 2;
    lounge(l, u, 3.668, t, 4.223, t - 0.686, m, trim, u - l > 3.51 ? 3 : 2, j === 2 ? 0.47 : 0.182, 4);
    if (crowded) archCourse(x, -0.029, t - 0.654, (u - l) / 2 - 0.389, 0.164, 0.103, limestone, 9);
  }
  if (crowded) {
    opening(0, w, t, h, 2.085, 5.148, 7.048, 8.119, m, trim, 3, stone, 1.111);
    B(0, -0.112, t, w, 0.034, t + 0.122, trim);
  } else if (!corner) {
    opening(0, half, t, h, 1.267, 3.412, 7.335, 8.812, m, cream, 2, band, 1.441);
    opening(half, w, t, h, 6.342, 7.822, 7.482, 8.868, m, timber, 2, stone, 1.491);
  }
  B(0, -0.241, h - 0.248, w, 0.044, h - 0.096, trim);
  B(0, -0.286, h - 0.113, w, 0.059, h + 0.034, lead);
}
function houses() {
  for (const [id, name, m] of [
    [357287, '675–677 Huron', plum],
    [357273, '671–673 Huron', strawberry],
    [357279, '667–669 Huron', sandBrick],
    [357150, '680–682 Huron', ochre],
    [357038, '676–678 Huron', russet],
    [357343, '674 Huron', stucco],
    [357335, '189 Dupont', strawberry],
  ]) {
    const [h, r] = eastCourt[id];
    group('休伦街 · ' + name);
    perimeter(r, (w, i) => {
      const link = approach(r, id, i);
      if (id === 357287 || id === 357273 || id === 357279) {
        if (i === (id === 357279 ? 13 : 0)) return eastPair(id, w, h, m, link);
        if (id === 357287 && i === 14) {
          side(w, h, m, [1.912, 5.621, 8.188, 12.947], false, ink);
          B(0, -0.079, 0.097, w, 0.029, 0.627, band);
          B(0, -0.133, h - 0.238, w, 0.025, h - 0.076, ink);
          for (const q of [3.776, 10.784]) pipe(q, -0.062, 0.163, h - 0.122, 0.047, zinc, 6);
          return;
        }
        if (id === 357279 && i === 1) {
          side(w, h, m, [1.528, 4.913, 11.443], false, cream);
          return;
        }
      } else if (id === 357150) {
        if (i === 10) {
          porch(0, 2.37, 1.215, 680, 0.927, 1.464, m, ink, link);
          porch(2.37, w, 3.333, 682, 0.891, 1.464, m, cream, link);
          B(0.027, -1.693, 3.297, w - 0.036, 0.048, 3.648, ink);
          B(0.077, -1.722, 3.32, w - 0.059, 0.073, 3.408, cream);
          opening(0, w, 3.668, h, 1.226, w - 1.141, 4.67, 6.937, m, cream, 3, band, 1.833);
          return;
        }
        if (i === 8 || i === 12) {
          const trim = i === 8 ? ink : cream;
          lounge(0, w, 0.089, 3.899, 1.136, 3.427, m, trim, 3, i === 8 ? 0.289 : 0.541, i === 8 ? 3 : 1);
          lounge(0, w, 3.899, h, 4.763, 6.971, m, trim, 2, i === 8 ? 0.935 : 0.441, 4);
          archCourse(w * 0.5, -0.05, 6.979, w * 0.5 - 0.388, 0.168, 0.146, m, 12);
          B(0, -0.153, h - 0.396, w, 0.06, h - 0.274, cream);
          B(0, -0.214, h - 0.28, w, 0.034, h - 0.095, ink);
          return;
        }
        if (i === 15) {
          side(w, h, m, [2.133, 5.388, 9.643], false, ink);
          return;
        }
        if (i === 6) {
          side(w, h, m, [2.242, 8.004], true, ink);
          return;
        }
      } else if (id === 357038 && (i === 4 || i === 6)) {
        const first = i === 4;
        const trim = first ? moss : cream;
        if (first) {
          lounge(0, 4.193, 0.094, 3.668, 1.237, 3.232, m, trim, 3, 0.546, 1);
          porch(4.193, w, 5.145, 676, 1.039, 1.321, m, trim, link, 5);
        } else {
          porch(0, 2.202, 1.058, 678, 0.997, 1.131, m, trim, link, 5);
          lounge(2.202, w, 0.063, 3.668, 1.216, 3.295, m, trim, 3, 0.313, 3);
        }
        B(0.231, -1.377, 3.416, w - 0.187, 0.061, 3.618, trim);
        for (const q of [0.423, w - 0.413]) B(q - 0.084, -1.251, 0.13, q + 0.081, -1.083, 3.512, trim);
        const sep = first ? 3.526 : 2.107;
        lounge(0, sep, 3.668, 6.741, 4.234, 6.231, m, trim, first ? 2 : 1, 0.317, 4);
        lounge(sep, w, 3.668, 6.741, 4.241, 6.233, m, trim, first ? 1 : 2, 0.571, 4);
        opening(
          0,
          w,
          6.741,
          h,
          first ? 1.323 : 2.318,
          first ? 3.525 : 4.531,
          7.342,
          9.193,
          m,
          trim,
          2,
          band,
          1.353,
        );
        B(0.034, -0.236, h - 0.367, w - 0.04, 0.043, h - 0.262, trim);
        B(0.01, -0.158, h - 0.155, w - 0.024, 0.04, h + 0.019, ink);
        return;
      } else if (id === 357343 && i === 7) {
        porch(0, 2.513, 1.546, 674, 0.665, 1.102, m, timber, link, 3);
        lounge(2.513, w, 0.081, 3.668, 0.821, 3.081, m, timber, 3, 0.442, 3);
        opening(0, w, 3.668, h, 1.583, 4.619, 3.951, 5.661, m, timber, 3, stone, 1.439);
        gable(1.412, -1.229, 3.103, 2.217, 0.434, 1.28, m, shingles, timber, false);
        for (const x of [0.392, 2.387]) B(x - 0.043, -1.231, 0.116, x + 0.046, -1.141, 3.175, timber);
        return;
      } else if (id === 357335) {
        if (i === 10) {
          porch(0, 2.66, 1.652, 189, 0.957, 1.119, m, cream, link, 5);
          lounge(2.66, w, 0.098, 3.668, 1.017, 3.221, m, cream, 4, 0.421, 1);
          sideUpper(w, h, m);
          B(0.331, -1.242, 3.28, 3.099, 0.057, 3.522, cream);
          gable(1.718, -1.272, 3.512, 2.81, 0.698, 1.308, m, shingles, cream, false);
          return;
        }
        if (i === 0) {
          side(w, h, m, [2.238, 6.903, 9.743], false, cream);
          return;
        }
      }
      if (w > 5.34) {
        side(w, h, m, [w * 0.296, w * 0.719], true, cream);
        return;
      }
      panel(0, w, 0, 0.054, h, m);
      if (w > 0.852) B(0, -0.095, h - 0.184, w, 0.059, h + 0.029, lead);
    });
    plate(r, h, id === 357343 ? stone : roof);
    if (id === 357287) {
      vent(340.973, 1561.89, h, 1.014, lead);
      for (const x of [337.612, 341.874])
        for (const y of [1557.517, 1562.122]) B(x, y, h, x + 0.729, y + 0.701, h + 0.104, stone);
      stack(344.539, 1563.758, h + 1.144, m);
    } else if (id === 357273) {
      vent(336.47, 1552.471, h, 1.063, lead);
      vent(339.521, 1547.654, h, 1.63, stone);
    } else if (id === 357279) {
      stack(346.786, 1541.961, h + 1.16, m);
      gableGlobal(r, 13, 2.51, h, 4.714, 1.373, 5.619, m, shingles, moss);
    } else if (id === 357150) {
      vent(301.043, 1556.168, h, 0.902, iron);
      stack(295.86, 1561.727, h + 1.268, m);
    } else if (id === 357038) {
      stack(295.63, 1546.37, h + 1.528, m);
      B(302.589, 1541.37, h, 304.816, 1542.971, h + 0.149, lead);
    } else if (id === 357343) gableGlobal(r, 7, 3.114, h, 6.119, 1.887, 11.531, m, shingles, timber);
    else if (id === 357335) gableGlobal(r, 10, 5.926, h, 4.884, 1.626, 5.479, m, shingles, cream);
  }
}
function sideUpper(w, h, m) {
  for (const [a, b] of [
    [0, 2.739],
    [2.739, 5.973],
    [5.973, w],
  ]) {
    opening(a, b, 3.668, h, a + 0.659, b - 0.658, 4.484, 6.819, m, cream, 2, stone, 1.499);
    archCourse((a + b) / 2, -0.055, 6.847, (b - a) / 2 - 0.602, 0.151, 0.112, limestone, 9);
  }
  B(0, -0.221, h - 0.261, w, 0.057, h - 0.106, cream);
}
function site() {
  group('休伦街 · Huron south verge');
  B(327.163, 1459.098, -0.012, 369.18, 1493.471, 0.128, turf);
  B(327.163, 1493.471, -0.012, 369.18, 1528.551, 0.128, turf);
  border([331.784, 1461.721], [332.691, 1526.834], species.Yew, 1.433, 2.021, 1.837, 0.131);
  B(332.862, 1461.118, 0.109, 332.974, 1526.332, 1.569, timber);
  B(332.836, 1461.117, 1.557, 333.005, 1526.356, 1.632, oak);
  for (let y = 1461.173; y < 1526.3; y += 1.676) B(332.783, y, 0.122, 333.021, y + 0.101, 1.693, iron);
  group('休伦街口 · Huron crossing');
  B(327.598, 1528.551, -0.016, 369.27, 1567.492, 0.135, turf);
  B(327.59, 1584.091, -0.013, 369.27, 1617.31, 0.14, tar);
  B(328.392, 1584.172, 0.096, 345.997, 1598.153, 0.153, concrete);
  B(346.048, 1584.183, 0.097, 367.852, 1589.257, 0.154, stone);
  B(328.552, 1597.435, 0.1, 333.014, 1612.716, 0.149, turf);
  B(329.04, 1611.38, 0.106, 346.56, 1617.31, 0.153, tar);
  for (const y of [1611.532, 1616.973]) B(340.019, y, 0.152, 346.469, y + 0.081, 0.167, brass);
  for (const x of [335.419, 339.431, 346.667, 353.882, 360.752])
    B(x, 1584.522, 0.139, x + 0.022, 1586.862, 0.159, band);
  B(353.102, 1528.114, 0.106, 356.766, 1567.208, 0.149, tar);
  B(309.851, 1536.398, 0.118, 314.625, 1537.753, 0.151, concrete);
  B(291.457, 1565.359, 0.12, 308.417, 1565.968, 0.15, concrete);
  group('休伦街北 · Huron railhead');
  // EOR 6363 terminates at an oblique edge behind the temporary
  // fence. Preserve the rail-side tree in the verge north of that edge.
  B(316.211,1617.31,-.004,328.002,1617.653,.147,stone);
  plate([[317.92,1617.653],[325.24,1617.653],[325.24,1620.98],[317.92,1619.76]],.147,tar);
  plate([[316.211,1617.653],[317.92,1617.653],[317.92,1619.76],[325.24,1620.98],
    [325.24,1617.653],[328.002,1617.653],[328.002,1624.401],[316.211,1624.401]],.147,turf);
  B(328.002, 1617.31, 0.098, 369.462, 1624.401, 0.151, turf);
  for (const [x, y, u, t] of [
    [309.106, 1538.034, 310.016, 1540.642],
    [309.158, 1547.159, 310.117, 1550.596],
    [309.007, 1552.541, 309.919, 1556.587],
    [309.017, 1561.139, 309.917, 1564.245],
    [332.009, 1562.397, 332.316, 1564.361],
    [331.852, 1555.784, 332.251, 1557.716],
    [332.154, 1538.424, 332.503, 1541.358],
  ]) {
    border([x, y], [u, t], species.Box, 0.727, 0.834, 0.802, 0.145);
  }
  for (const y of [1551.649, 1536.883]) {
    B(308.632, y, 0.11, 314.28, y + 0.085, 0.179, stone);
    B(308.632, y, 0.166, 314.28, y + 0.087, 0.912, timber);
    for (const z of [0.62, 0.988]) B(308.626, y - 0.043, z, 314.292, y + 0.125, z + 0.093, oak);
    block(308.632, y, 314.28, y + 0.088);
  }
  group('休伦街 · Huron signals');
  // Four ladder crossings visible in the 2025 aerial. Follow the
  // narrowing east carriageway and the northward bend of Huron.
  // The Dupont crown is .004, the Huron approaches are .002.
  // Use the same paint datum as the other Dupont crossings and stay
  // inside the gutter at the southeast corner.
  const stripe = (x, y, u, t) =>
    quad(v(x, y, .009), v(u, y, .009), v(u, t, .009), v(x, t, .009), chalk);
  for (const [x, first, count] of [[313.832, 1569.584, 14], [326.939, 1570.006, 13]]) {
    for (let n = 0; n < count; n++) {
      const y = first + n * 0.913;
      stripe(x, y, x + 2.367, y + 0.449);
    }
    for (const u of [x - 0.17, x + 2.445]) stripe(u, first - 0.19, u + 0.097, first + count * 0.913 - 0.273);
  }
  for (const [y, first] of [[1565.779, 317.14], [1583.361, 317.668]]) {
    for (let n = 0; n < 10; n++) {
      const x = first + n * 0.874;
      stripe(x, y, x + 0.431, y + 2.337);
    }
    for (const t of [y - 0.152, y + 2.429]) stripe(first - 0.084, t, first + 8.452, t + 0.092);
  }
  for (const x of [314.942, 328.763]) {
    const y = x < 320 ? 1566.173 : 1584.369;
    pipe(x, y, 0.124, 8.314, 0.103, zinc, 8);
    block(x - 0.105, y - 0.107, x + 0.104, y + 0.102);
    const dx = x < 320 ? 1 : -1;
    rod(v(x, y, 6.232), v(x + dx * 3.12, y, 6.333), 0.062, iron, 6);
    rod(v(x, y, 5.321), v(x + dx * 2.273, y, 6.291), 0.041, iron, 5);
    B(x + dx * 3.12 - 0.221, y - 0.159, 4.947, x + dx * 3.12 + 0.222, y + 0.163, 6.361, ink);
    for (const [j, m] of [
      [5.242, moss],
      [5.651, brass],
      [6.049, plum],
    ]) {
      const p = x + dx * 3.12;
      rod(v(p, y - 0.124, j), v(p, y - 0.21, j), 0.124, m, 10);
      B(p - 0.141, y - 0.305, j + 0.108, p + 0.143, y - 0.12, j + 0.143, ink);
    }
    B(x - 1.033, y - 0.233, 3.761, x + 1.073, y - 0.129, 4.111, lead);
    line('HURON ST', x, y - 0.247, 3.842, 1.773, 0.193, chalk);
  }
  // The playable limit lies past all doors. The street bed continues
  // behind the temporary barricade, between the two planted verges.
  works([369.041, 1585.227], [369.041, 1566.118]);
  works([327.607, 1527.968], [369.021, 1527.968]);
  for (const y of [1617.543]) {
    B(316.14, y, 0.142, 333.704, y + 0.11, 0.391, stone);
    B(316.14, y, 1.173, 333.704, y + 0.11, 1.256, zinc);
    for (let x = 316.36; x < 333.7; x += 0.253) B(x, y, 0.212, x + 0.034, y + 0.052, 1.231, iron);
    block(316.14, y, 333.704, y + 0.11);
  }
  border([318.614, 1622.24], [369.414, 1621.084], species.Yew, 1.82, 2.388, 1.762, 0.143);
  group('杜邦街东 · Dupont east verge');
  for (const x of [369.217, 392.648]) {
    B(x, 1535.512, -0.012, x + 23.439, 1567.088, 0.141, turf);
    B(x, 1584.423, -0.012, x + 23.439, 1624.396, 0.136, turf);
  }
  for (const y of [1564.367, 1587.124])
    border([369.621, y], [414.801, y], species.Yew, 1.891, 2.173, 1.73, 0.147);
}
export function huronCourt() {
  stores();
  houses();
  site();
}
