// The different wall offsets on either side of Dupont are from the municipal
// footprint. Threshold trim is interpreted. The original stair polygon and
// the space between each pair of railings remain fixed.
import { returnedSill } from '../spadina-north/paired-vestibules.js';
import {
  B,
  v,
  rod,
  quad,
  iron,
  oak,
  cream,
  sill,
  brass,
  lamp,
  stone,
  white,
  bronze,
  timber,
  glazing,
  panel,
  moss,
  lead,
  shingles,
} from '../spadina-north/parts.js';
const fronts = new Set([
  356330, 357072, 357109, 357194, 357603, 357611, 357644, 357700, 357727, 359817, 359820, 359821,
]);
function crosshead(a, b, z, d, m, posts, brace) {
  B(a, -d, z - 0.16, b, 0.109, z, m);
  B(a - 0.051, -d - 0.062, z - 0.013, b + 0.051, 0.123, z + 0.062, lead);
  const n = Math.max(2, Math.floor((b - a) / 0.269));
  for (let i = 0; i < n; i++) {
    const x = a + ((i + 0.5) * (b - a)) / n;
    B(x - 0.044, -d - 0.037, z - 0.223, x + 0.044, -d + 0.117, z - 0.111, m);
  }
  if (posts)
    for (const x of [a + 0.136, b - 0.136]) {
      B(x - 0.113, -d + 0.048, 0.137, x + 0.113, -d + 0.298, 1.362, stone);
      B(x - 0.132, -d + 0.026, 1.357, x + 0.132, -d + 0.314, 1.481, sill);
      rod(v(x, -d + 0.176, 1.472), v(x, -d + 0.176, z - 0.242), 0.082, m, 8, 0.061);
      B(x - 0.105, -d + 0.069, z - 0.252, x + 0.105, -d + 0.282, z - 0.131, m);
    }
  if (brace)
    for (const x of [a + 0.177, b - 0.177]) rod(v(x, 0.026, z - 0.688), v(x, -d + 0.093, z - 0.135), 0.058, m, 4);
}
function sashApron(a, b, z, m) {
  const s = (b - a) / 3;
  for (let j = 0; j < 3; j++) {
    const x = a + s * j + 0.039;
    B(x, -0.174, z - 0.342, x + s - 0.078, -0.001, z - 0.097, m);
    panel(x + 0.041, x + s - 0.119, -0.18, z - 0.302, z - 0.142, stone);
    panel(x + 0.062, x + s - 0.14, -0.191, z - 0.28, z - 0.163, m);
  }
}
function twoSides(a, b, z, t, m, width) {
  for (const u of [a - width * 0.51, b + width * 0.51]) {
    B(u - width * 0.5, -0.093, z, u + width * 0.5, -0.009, t, m);
    for (let h = z + 0.13; h < t; h += 0.153)
      B(u - width * 0.404, -0.128, h - 0.053, u + width * 0.404, -0.087, h + 0.03, m);
  }
}
export function dupontJoinery({ id, i }, code, w, z, step, trim) {
  if (!fronts.has(id)) return;
  const t = z + step,
    cell = w / code.length;
  // Double-front semis have a single spanning roof over their landing,
  // except where the paired doors sit on different survey facets.
  if (id === 357194 && i === 7) crosshead(0.085, w - 0.085, t - 0.058, 1.069, white, true, false);
  if (id === 357603 && i === 9) {
    B(0.021, -1.103, t - 0.142, w - 0.021, 0.051, t + 0.096, sill);
    for (const u of [0.095, w - 0.095]) B(u - 0.072, -1.147, t + 0.029, u + 0.072, -0.961, t + 0.923, cream);
    B(0.018, -1.152, t + 0.822, w - 0.018, -1.032, t + 0.911, cream);
    for (let x = 0.21; x < w - 0.104; x += 0.139) B(x, -1.113, t + 0.094, x + 0.047, -1.051, t + 0.824, cream);
  }
  if (id === 357611) {
    B(0.01, -0.127, t - 0.225, w - 0.01, 0.041, t - 0.055, lead);
    if (i === 4) {
      B(cell, -1.279, t - 0.125, cell * 3, 0.097, t + 0.017, lead);
      B(cell + 0.127, -1.315, t - 0.112, cell * 3 - 0.127, -1.263, t - 0.057, lamp);
    }
  }
  if (id === 357700 && i === 11) {
    const x = w * 0.5;
    B(cell - 0.089, -1.217, t - 0.097, cell * 3 + 0.089, 0.039, t + 0.055, moss);
    for (const s of [-1, 1]) {
      const u = x + s * (cell + 0.08);
      const a = v(x, -1.241, t + 0.65),
        b = v(u, -1.241, t + 0.024);
      rod(a, b, 0.076, moss, 4);
      quad(a, b, v(u, 0.05, t + 0.024), v(x, 0.05, t + 0.65), shingles);
      quad(
        v(x, -1.219, t + 0.65),
        v(u, -1.219, t + 0.024),
        v(x + s * 0.013, -1.219, t + 0.024),
        v(x + s * 0.013, -1.219, t + 0.631),
        timber,
      );
    }
    for (let j = 0; j < 4; j++)
      B(x - 0.224, -1.266, t + 0.169 + j * 0.067, x + 0.224, -1.204, t + 0.194 + j * 0.067, moss);
  }
  for (let j = 0; j < code.length; j++) {
    const a = cell * j,
      b = a + cell,
      x = a + cell * 0.5,
      c = code[j];
    if (c === 'd' || c === 'p') {
      const r = Math.min(cell * 0.372, 0.674),
        head = Math.min(z + 2.396, t - 0.114);
      if (id === 357072) {
        // Paired homes, separated wall planes. A deep timber reveal at
        // the north end and a shallower stone threshold to the south.
        if (c === 'p') {
          for (const q of [x - r - 0.157, x + r + 0.157]) {
            B(q - 0.105, -0.222, z, q + 0.105, 0.069, head + 0.096, stone);
            for (let n = 0; n < 7; n++)
              B(q - 0.118, -0.256, z + 0.024 + n * 0.332, q + 0.118, -0.181, z + 0.337 + n * 0.332, sill);
          }
          B(x - r - 0.289, -0.263, head + 0.051, x + r + 0.289, 0.077, head + 0.179, stone);
          B(x - r + 0.05, -0.023, z + 0.063, x + r - 0.052, 0.057, z + 1.042, oak);
          for (let k = 0; k < 4; k++)
            B(x - r + 0.106 + k * 0.269, -0.053, z + 0.154, x - r + 0.322 + k * 0.269, 0.002, z + 0.876, timber);
        } else {
          for (const u of [x - 0.31, x + 0.31])
            B(u - 0.037, 0.012, z + 1.058, u + 0.037, 0.123, head - 0.209, oak);
          B(x - r - 0.148, -0.316, head + 0.133, x + r + 0.148, 0.013, head + 0.261, sill);
        }
      }
      if (id === 357700) {
        // Timber infill below the paired pediment.
        B(x - r + 0.067, -0.068, z + 0.121, x + r - 0.067, 0.036, z + 0.954, timber);
        for (const u of [x - 0.264, x + 0.264]) {
          B(u - 0.242, -0.087, z + 0.182, u + 0.242, -0.052, z + 0.851, oak);
          panel(u - 0.204, u + 0.204, -0.09, z + 0.224, z + 0.805, timber);
        }
        B(x - 0.177, -0.121, z + 0.933, x + 0.177, -0.047, z + 1.011, brass);
        for (let j = 0; j < 3; j++)
          B(x - r + 0.036, 0.016, z + 1.26 + 0.271 * j, x + r - 0.031, 0.113, z + 1.289 + 0.271 * j, oak);
      }
      if (id === 357072 && c === 'd') crosshead(a + 0.042, b - 0.042, head + 0.188, 0.737, trim, false, true);
      if (id === 357109 && i === 1 && c === 'd')
        crosshead(a + 0.206, b - 0.173, head + 0.162, 0.553, lead, false, true);
      if (id === 357727 && c === 'd') crosshead(a + 0.009, b - 0.009, head + 0.13, 0.616, bronze, false, true);
      if (id === 359821 && c === 'd') crosshead(a + 0.041, b - 0.041, head + 0.215, 0.742, sill, true, false);
      if (id === 356330 && c === 'd') crosshead(a + 0.036, b - 0.036, head + 0.231, 0.414, timber, false, true);

      if (id === 359817) {
        for (const u of [x - 0.262, x + 0.262])
          B(u - 0.023, 0.014, z + 0.973, u + 0.023, 0.104, head - 0.164, cream);
        for (const s of [-1, 1]) {
          const u = x + s * (Math.min(cell * 0.454, 1.064) - 0.079);
          for (let j = 0; j < 4; j++) {
            const y = -0.91 - j * 0.263,
              h = z - 0.142 * j;
            B(u - 0.046, y - 0.212, h - 0.084, u + 0.046, y - 0.121, h + 0.718, trim);
            B(u - 0.065, y - 0.228, h + 0.576, u + 0.065, y - 0.111, h + 0.682, sill);
          }
        }
        // Painted spandrel just behind the verandah's open frame.
        for (let p = a + 0.136; p < b - 0.084; p += 0.141)
          B(p, -0.824, t - 0.464, p + 0.038, -0.771, t - 0.099, moss);
        B(a, -0.843, t - 0.473, b, -0.752, t - 0.417, moss);
      }
      if (id === 357611) {
        for (let k = 0; k < 3; k++)
          B(x - 0.451, 0.022, z + 0.164 + k * 0.192, x + 0.451, 0.118, z + 0.332 + k * 0.192, oak);
        B(x + r - 0.217, -0.072, z + 0.611, x + r - 0.177, 0.118, z + 1.431, lead);
      }
      if (id === 357194) {
        for (const s of [-1, 1]) {
          const p = x + s * r * 0.444;
          panel(p - 0.013, p + 0.013, 0.038, z + 1.056, head - 0.155, trim);
          B(p - 0.103, -0.042, z + 0.259, p + 0.103, 0.128, z + 0.68, trim);
          B(p - 0.068, -0.047, z + 0.303, p + 0.068, -0.044, z + 0.624, timber);
        }
        B(x - 0.149, -0.079, z + 0.796, x + 0.149, 0.118, z + 0.864, brass);
      }
      if (id === 357072 || id === 357700) continue;
      const q = x + r + 0.139;
      B(q - 0.089, -0.188, z + 1.476, q + 0.089, 0.035, z + 1.817, iron);
      B(q - 0.068, -0.242, z + 1.522, q + 0.068, -0.18, z + 1.735, lamp);
      B(q - 0.107, -0.269, z + 1.742, q + 0.107, -0.047, z + 1.807, iron);
      continue;
    }
    if (c === 'b' && cell > 2.112) continue;
    const rw = Math.min(cell * 0.425, (c === 't' ? 2.12 : c === 's' ? 1.131 : 1.413) / 2);
    const lo = z + 0.198 * step,
      hi = t - 0.203 * step;
    const l = x - rw,
      r = x + rw;
    if (c === 't') returnedSill(id, i, x, rw, lo, hi);
    if (id === 357194 || id === 357611 || id === 357603 || (id === 357109 && c === 't')) {
      sashApron(l, r, lo, trim);
      for (const u of [l - 0.028, r + 0.028])
        B(u - 0.056, -0.173, lo - 0.135, u + 0.056, 0.035, hi + 0.161, trim);
    }
    if ([356330, 357072, 357700, 357727, 359821].includes(id) && cell > 2 * rw + 0.594 && c !== 'a')
      twoSides(l - 0.115, r + 0.115, lo, hi, trim, Math.min(0.37, cell * 0.5 - rw - 0.134));
    if (id === 357644 || id === 359817 || id === 359820) {
      for (const u of [l + 0.052, r - 0.052]) {
        B(u - 0.064, -0.176, lo - 0.276, u + 0.064, 0.019, lo - 0.094, sill);
        rod(v(u, -0.034, lo - 0.388), v(u, -0.162, lo - 0.103), 0.055, sill, 4);
      }
      if (c !== 'a') {
        B(l - 0.17, -0.199, hi + 0.151, r + 0.17, 0.052, hi + 0.239, sill);
        B(x - 0.131, -0.222, hi + 0.053, x + 0.131, 0.056, hi + 0.31, cream);
      }
    }
  }
}
