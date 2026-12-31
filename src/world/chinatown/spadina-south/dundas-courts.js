// 549–563 and the three Vanauley turns continue west behind the surface
// lot. The straight court wall is to the north, the surveyed projecting
// bays are on the garden side. Compare Alexandra Park plan, pp. 7 & 10.
import { B, panel, pole, rod, v, letters, roofPanel, cast, slate, tin, cream, iron, glass, daylight } from './kit.js';
import { mould, paint, surround, chamber, scupper, utility, black, redOak } from './joinery.js';
import { band, recessed } from './atkinson.js';

const brick = paint(0x754338, 0.0215),
  tan = paint(0x8f5742, 0.0215),
  slateBrick = paint(0x6b473f, 0.0215),
  mortar = paint(0xb1a595, 0.0214),
  blue = paint(0x244662),
  amber = paint(0xbd842f),
  spruce = paint(0x33534c),
  cap = paint(0x695852, 0.331);
const dundas = [
  [549, 0, 6.289, 1.259, blue, 'kitchen', 'drape', brick],
  [551, 6.289, 11.121, 10.197, amber, 'shade', 'records', slateBrick],
  [553, 11.121, 16.197, 12.022, iron, 'records', 'drape', tan],
  [555, 16.197, 21.321, 20.392, spruce, 'drape', 'blind', brick],
  [557, 21.321, 26.441, 22.26, blue, 'library', 'shade', brick],
  [559, 26.441, 31.374, 30.427, iron, 'shade', 'kitchen', slateBrick],
  [561, 31.374, 36.507, 32.376, amber, 'kitchen', 'blind', tan],
  [563, 36.507, 43.296, 41.904, spruce, 'blind', 'drape', brick],
];
function dwelling(no, l, r, x, colour, fit, fit2, skin, h) {
  const a = x - 0.856,
    d = x + 0.856,
    u = x < (l + r) * 0.5 ? d : l,
    vv = x < (l + r) * 0.5 ? r : a;
  if (u !== l && a > l) panel(l, a, 0, 0, h, skin);
  else if (d < r && u === l) panel(d, r, 0, 0, h, skin);
  recessed(a, d, h, no, skin, colour);
  band(u, vv, 0, 3.257, 1.166, 1.897, skin, 3, fit);
  band(u, vv, 3.257, h, h - 1.806, h - 0.978, skin, 3, fit2);
  mould(u, vv, -0.186, 0.038, h - 0.914, h - 0.064, no === 559 || no === 551 ? mortar : cap);
  mould(u, vv, -0.213, 0.057, h - 0.121, h + 0.033, iron);
  const p = vv - u;
  if (no === 553 || no === 557 || no === 563) {
    B(u + 0.327, -0.499, 0.138, vv - 0.331, -0.112, 0.579, tan);
    mould(u + 0.282, vv - 0.281, -0.521, 0.009, 0.554, 0.648, cast);
    roofPanel(u + 0.372, vv - 0.367, -0.437, -0.088, 0.657, slate);
    for (let q = u + 0.481; q < vv - 0.451; q += 0.243)
      rod(v(q, -0.251, 0.651), v(q + 0.087, -0.304, 0.961), 0.069, spruce, 5, 0.113);
  } else if (no === 549 || no === 561) {
    const y = u + p * 0.68;
    utility(y, -0.113, 0.473, 0.712);
  }
  mould(x - 0.027, x + 0.029, -0.13, -0.061, h - 0.016, h + 0.113, tin);
  B(x - 0.787, -1.958, 0.086, x + 0.792, 0.073, 0.151, cast);
  roofPanel(x - 0.77, x + 0.771, -1.174, -1.156, 0.155, slate);
}
function northRow(k, w, h) {
  if (k === 43) {
    for (const [n, l, r, x, c, fit, upper, skin] of dundas)
      dwelling(n, l, n === 563 ? w : r, x, c, fit, upper, skin, h);
    B(0.003, -2.745, 0.071, w - 0.001, 0.052, 0.143, mortar);
    for (let x = 1.476; x < w; x += 1.634) roofPanel(x, x + 0.014, -2.691, -0.081, 0.148, slate);
    for (const x of [0.157, 11.06, 21.303, 31.37, w - 0.142]) scupper(x, -0.122, h, tin);
  } else if (k === 48) dwelling(175, 0, w, 1.457, amber, 'shade', 'drape', brick, h);
  else if (k === 0) dwelling(173, 0, w, w - 1.016, spruce, 'library', 'shade', slateBrick, h);
  else if (k === 7) dwelling(171, 0, w, 6.972, blue, 'blind', 'drape', brick, h);
  else if (k >= 15 && k <= 41) {
    if (w < 1.74) {
      panel(0, w, 0, 0, h, brick);
      return;
    }
    const first = [15, 19, 23, 27, 31, 35, 39].indexOf(k);
    if (first >= 0) {
      band(
        0,
        w,
        0,
        3.238,
        0.943,
        2.246,
        brick,
        2,
        ['kitchen', 'records', 'shade', 'drape', 'kitchen', 'blind', 'library'][first],
      );
      band(0, w, 3.238, h, h - 2.007, h - 0.946, brick, 2, first < 3 ? 'drape' : 'shade');
      mould(0, w, -0.127, 0.061, h - 0.874, h + 0.034, cap);
    } else {
      recessed(0, w, h, '', slateBrick, iron);
    }
  } else if ([42, 13, 11, 8, 45].includes(k)) {
    const bays = Math.max(1, Math.floor(w / 3.21));
    for (let j = 0; j < bays; j++) {
      const l = (j * w) / bays,
        r = ((j + 1) * w) / bays;
      band(l, r, 0, 3.01, 1.121, 1.811, brick, 3, j ? 'records' : 'blind');
      band(l, r, 3.01, h, h - 1.957, h - 1.017, brick, 3, j ? 'drape' : 'shade');
    }
    mould(0, w, -0.111, 0.076, h - 0.814, h + 0.024, cap);
  } else {
    panel(0, w, 0, 0, h, brick);
    mould(0, w, -0.074, 0.014, h - 0.103, h + 0.025, tin);
  }
}
// Concrete stair core, offset horizontal galleries and recessed ground
// floor supported on posts as seen from Vanauley Walk at 170.
function end170(k, w, h) {
  if (k === 16 || k === 10 || k === 3) {
    const n = k === 16 ? 12 : k === 3 ? 3 : 8,
      pitch = w / n;
    for (let j = 0; j < n; j++) {
      const l = j * pitch,
        r = l + pitch;
      if (k === 16 && j === 10) {
        const x = l + pitch * 0.68;
        panel(l, x - 0.681, 0, 0, 2.421, mortar);
        panel(x + 0.681, r, 0, 0, 2.421, mortar);
        chamber(x - 0.681, x + 0.681, 0.142, 2.421, 0, 2.847, slate, brick, cream);
        panel(x - 0.681, x + 0.681, 0.139, 0.145, 2.42, glass);
        surround(x - 0.637, x + 0.638, 0.195, 2.38, 0.047, 0.219, blue);
        mould(x + 0.27, x + 0.322, 0.016, 0.183, 0.166, 2.398, blue);
        mould(x - 0.673, x + 0.674, -0.077, 0.18, 2.401, 2.752, slate);
        letters('170', x, -0.098, 2.578, 0.402, 0.189, cream, 0);
        panel(l, r, 0, 2.41, 2.862, brick);
      } else {
        chamber(l, r, 0.123, 2.796, 0, 1.333, concrete, brick, mortar);
        B(l, -0.218, 0.146, l + 0.398, 0.502, 2.821, concrete);
        panel(l, r, 0, 2.786, 2.856, concrete);
        pole(l + pitch * 0.63, 0.556, 2.677, 2.789, 0.106, daylight, 6);
      }
      for (let z = 0; z < 5; z++) {
        const b = 2.81 + z * 2.478,
          t = b + 2.478;
        const dark = (k === 16 && [0, 3, 6, 9, 11].includes(j)) || (k === 10 && [1, 4, 7].includes(j));
        if (dark) {
          const x = l + 1.878;
          panel(l, x, 0, b, b + 0.861, brick);
          chamber(l, x, b + 0.861, t, 0, 1.431, mortar, slate, cream);
          B(l, -0.072, b, l + 0.291, 0.342, t, concrete);
          pole(x - 0.051, -0.018, b + 0.806, t, 0.043, cream, 5);
          band(x, r, b, t, b + 0.766, t - 0.193, brick, 3, z === 1 ? 'blind' : 'shade');
        } else
          band(
            l,
            r,
            b,
            t,
            b + 0.849,
            t - 0.187,
            brick,
            4,
            ['drape', 'blind', 'shade', 'library', 'records'][(z + j) % 5],
          );
        mould(l, r, -0.037, 0.053, t - 0.122, t + 0.012, mortar);
      }
    }
    mould(0, w, -0.162, 0.076, h - 0.201, h + 0.043, concrete);
  } else if (k === 0 || k === 1 || k === 2 || k === 12 || k === 13 || k === 14 || k === 17) {
    panel(0, w, 0, 0, h, concrete);
    for (let z = 2.781; z < h; z += 2.478) panel(0, w, -0.016, z, z + 0.029, slate);
    if (k === 13) {
      letters('170', w * 0.57, -0.053, 1.984, 0.716, 0.291, iron, 0);
      B(0.41, -0.241, 2.688, 0.829, -0.006, 2.993, black);
      B(0.473, -0.26, 2.713, 0.768, -0.246, 2.922, daylight);
    }
  } else {
    panel(0, w, 0, 0, h, brick);
    for (let z = 2.789; z < h; z += 2.478) mould(0, w, -0.036, 0.074, z - 0.099, z + 0.017, mortar);
  }
}
const concrete = paint(0xb6aea2, 0.0214);
export function westCourts(id, k, w, h) {
  if (id === 140379) northRow(k, w, h);
  else if (id === 140670) end170(k, w, h);
  else if (id === 140149) oldWest(k, w, h);
  else if (id === 140107) oldRow(k, w, h);
  else if (id === 140668) liftCore(k, w, h);
  else return false;
  return true;
}

// Along the west edge of the court the brick facades run north,
// the projections on the 2025 aerial face the fenced garden at the back.
// Address intervals follow One Address. Door offsets are estimates.
export const walkWest = [
  [172, 0, 4.79, 1.336, slateBrick, blue, 'drape', 'shade'],
  [174, 4.79, 9.274, 8.257, brick, spruce, 'kitchen', 'fold'],
  [176, 9.274, 13.998, 10.419, brick, iron, 'lamp', 'drape'],
  [178, 13.998, 19.026, 17.829, tan, slate, 'records', 'blind'],
  [180, 19.026, 23.954, 20.128, tan, blue, 'shade', 'library'],
  [182, 23.954, 28.749, 27.616, slateBrick, iron, 'kitchen', 'shade'],
  [184, 28.749, 33.616, 29.774, brick, amber, 'fern', 'drape'],
  [186, 33.616, 38.724, 37.637, brick, iron, 'fold', 'kitchen'],
  [188, 38.724, 43.86, 39.812, slateBrick, spruce, 'library', 'blind'],
];
function oldWest(k, w, h) {
  if (k === 2) {
    for (const [no, l, vv, x, m, trim, main, second] of walkWest) {
      const r = no === 188 ? w : vv,
        a = x - 0.876,
        b = x + 0.876,
        left = x < (l + r) / 2,
        u = left ? b : l,
        e = left ? r : a;
      if (left) panel(l, a, 0, 0, 3.027, m);
      else panel(b, r, 0, 0, 3.027, m);
      recessed(a, b, 3.027, no, m, trim);
      band(u, e, 0, 3.027, 1.13, 2.044, m, 3, main);
      band(l, r, 3.027, 5.706, 3.871, 4.816, m, 4, second);
      band(l, r, 5.706, h, 6.613, 7.565, m, 4, [172, 178, 184].includes(no) ? 'fold' : 'drape');
      mould(a - 0.033, b + 0.041, -0.651, 0.089, 2.693, 2.796, mortar);
      mould(a - 0.035, b + 0.045, -0.669, 0.086, 2.789, 2.843, cap);
      B(x - 0.748, -3.142, 0.082, x + 0.748, 0.035, 0.154, cast);
      for (const y of [-2.486, -1.324]) roofPanel(x - 0.733, x + 0.747, y, y + 0.014, 0.157, iron);
      if (no === 172 || no === 178 || no === 184) {
        const v = (u + e) * 0.5;
        mould(v - 0.83, v + 0.83, -0.441, 0.124, 0.751, 0.919, redOak);
        roofPanel(v - 0.719, v + 0.723, -0.399, -0.034, 0.924, slate);
        for (const d of [-0.525, -0.073, 0.431]) pole(v + d, -0.216, 0.923, 1.178, 0.131, spruce, 6);
      }
      if ([174, 178, 182, 186].includes(no)) scupper(r - 0.031, -0.138, h, cap);
    }
    mould(0, w, -0.14, 0.03, h - 0.572, h - 0.03, cap);
    mould(0, w, -0.186, 0.075, h - 0.091, h + 0.027, mortar);
  } else if (k === 0) {
    const span = w / 9;
    for (let i = 0; i < 9; i++) {
      const l = i * span,
        r = l + span;
      band(l, r, 0, 2.97, 0.761, 2.263, brick, 3, i < 5 ? 'shade' : 'drape');
      band(l, r, 2.97, 5.71, 3.483, 4.832, brick, 3, i % 2 ? 'drape' : 'blind');
      band(l, r, 5.71, h, 6.425, 7.646, brick, 3, 'shade');
      B(l, -2.969, 0.129, l + 0.057, 0.008, 1.766, redOak);
      B(l, -2.969, 0.129, r, -2.912, 1.635, redOak);
      mould(l + 0.201, r - 0.228, -0.811, 0.04, 2.535, 2.667, cap);
    }
    mould(0, w, -0.152, 0.09, h - 0.356, h + 0.036, cap);
  } else {
    panel(0, w, 0, 0, h, brick);
    for (const b of [0.33, 2.871, 5.563, h - 0.153]) mould(0, w, -0.06, 0.091, b, b + 0.137, mortar);
    if (w > 7) {
      scupper(0.418, -0.159, h, cap);
      utility(w - 0.638, -0.116, 1.306, 0.764);
    }
  }
}
function liftCore(k, w, h) {
  panel(0, w, 0, 0, h, concrete);
  if (k === 2 || k === 3) {
    for (let i = 0; i < 5; i++) {
      const b = 3.519 + i * 2.473;
      mould(0.11, w - 0.11, -0.111, 0.066, b - 0.071, b + 0.787, cast);
      panel(0.18, w - 0.18, -0.118, b, b + 0.689, slate);
    }
  }
  mould(0, w, -0.177, 0.136, h - 0.226, h + 0.02, cap);
}

// The Augusta row has three different thicknesses and two service
// notches. The house numbers are City points, 24–44 in south–north order.
// Pairs share a canopy across a masonry fin, not a single glass door.
export const oldAugusta = [
  [5, 24, 0, 5.31, 3.311, blue, tan, 'library', 'fold'],
  [9, 26, 0, 3.825, 2.779, iron, brick, 'drape', 'shade'],
  [9, 28, 3.825, 8.792, 4.851, spruce, brick, 'kitchen', 'records'],
  [9, 30, 8.792, 13.157, 12.084, slate, tan, 'fold', 'blind'],
  [9, 32, 13.157, 16.92, 14.223, blue, tan, 'records', 'drape'],
  [11, 34, 0, 3.92, 2.757, spruce, slateBrick, 'shade', 'fold'],
  [15, 36, 0, 5.345, 4.331, slate, slateBrick, 'lamp', 'blind'],
  [15, 38, 5.345, 10.465, 6.323, amber, slateBrick, 'records', 'kitchen'],
  [15, 40, 10.465, 15.61, 14.525, blue, brick, 'drape', 'library'],
  [15, 42, 15.61, 20.684, 16.663, iron, brick, 'kitchen', 'shade'],
  [15, 44, 20.684, 25.33, 24.107, spruce, tan, 'fern', 'drape'],
];
function oldRow(k, w, h) {
  const entries = oldAugusta.filter((d) => d[0] === k);
  if (!entries.length) {
    if ([4, 16, 21].includes(k)) {
      const end = w * 0.792;
      panel(0, w, 0, 0, h, slateBrick);
      for (let x = 1.995; x < end; x += 3.14) {
        mould(x - 0.674, x + 0.673, -0.137, 0.042, 1.402, 1.899, mortar);
        for (let b = 1.446; b < 1.872; b += 0.066) panel(x - 0.634, x + 0.633, -0.141, b, b + 0.032, iron);
      }
      scupper(w - 0.218, -0.134, h, tin);
    } else if (k > 17 && w > 3.27) {
      band(0, w, 0, 3.01, 1.011, 2.102, brick, 3, 'shade');
      band(0, w, 3.01, h, 4.037, 5.169, brick, 3, 'drape');
    } else panel(0, w, 0, 0, h, brick);
    mould(0, w, -0.104, 0.131, h - 0.203, h + 0.024, cap);
    return;
  }
  for (const [, n, l, next, x, trim, m, fit, upper] of entries) {
    const r = n === entries.at(-1)[1] ? w : next;
    const a = x - 0.872,
      b = x + 0.872,
      left = x < (l + r) * 0.5,
      u = left ? b : l,
      e = left ? r : a;
    if (left) panel(l, a, 0, 0, h, m);
    else panel(b, r, 0, 0, h, m);
    recessed(a, b, h, n, m, trim);
    band(u, e, 0, 3.102, 0.88, 2.017, m, 3, fit);
    band(u, e, 3.102, h, 4.011, 5.127, m, 3, upper);
    const cornice = [24, 34, 44].includes(n) ? mortar : cap;
    mould(l, r, -0.142, 0.069, 5.606, h - 0.068, cornice);
    for (let x = l + 0.18; x < r - 0.104; x += 0.413) panel(x, x + 0.011, -0.148, 5.642, h - 0.106, iron);
    mould(l, r, -0.154, 0.047, h - 0.078, h + 0.017, slate);
    B(a - 0.098, -0.962, 2.547, b + 0.097, 0.079, 2.689, cornice);
    mould(a - 0.109, b + 0.103, -0.977, -0.926, 2.681, 2.773, tin);
    const post = left ? a + 0.079 : b - 0.081;
    B(post - 0.041, -0.826, 0.131, post + 0.043, -0.752, 2.561, trim);
    const depth = n === 34 ? 4.19 : 2.911;
    B(a + 0.137, -depth, 0.134, b - 0.131, 0.118, 0.173, cast);
    if (n === 24 || n === 28 || n === 32 || n === 40) {
      const left = u + 0.31,
        right = e - 0.302;
      B(left, -1.032, 0.139, right, -0.102, 0.374, brick);
      B(left + 0.026, -0.983, 0.371, right - 0.037, -0.126, 0.392, slate);
      for (let x = left + 0.17; x < right - 0.129; x += 0.264)
        rod(v(x, -0.627, 0.385), v(x + 0.061, -0.721, 0.769), 0.088, spruce, 5, 0.152);
      mould(left - 0.038, right + 0.038, -1.062, -0.941, 0.361, 0.427, cast);
    } else {
      utility(u + 0.296, -0.109, 0.274, 0.559);
    }
    if (n === 26 || n === 30 || n === 36 || n === 42) scupper(r - 0.018, -0.129, h, cap);
  }
}
