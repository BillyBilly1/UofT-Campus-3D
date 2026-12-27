// North of Emmanuel. The Birge-Carnegie entrance is on Charles Street.
// Follow classfind BC20 for the tracery and door, TOBuilt for the high
// reading-room lights, and the city survey for the footprint and heights.
import { v, B, pole, rod, pair, M, ink, frame, panel } from './stone.js';
import { field, mid, buff, light, casement, lancet, pointed, rubble } from './burwash-stone.js';
import { place } from '../design.js';
import { hip } from '../park-east/heritage.js';
import { quarryBand } from '../trail-stone.js';
import { letters, segment } from '../park-east/common.js';

function basement(x, w) {
  const a = x - w * 0.5,
    b = x + w * 0.5;
  casement(x, w, 0.262, 1.111, 2, false);
  B(a - 0.178, -0.147, 0.218, a - 0.042, 0.043, 1.127, mid);
  B(b + 0.043, -0.147, 0.218, b + 0.175, 0.045, 1.129, mid);
}
function hall(w, h, count) {
  const pitch = w / count;
  const r = Math.min(pitch * 0.288, 1.712);
  for (let i = 0; i < count; i++) {
    const x = pitch * (i + 0.5),
      a = x - r,
      b = x + r;
    rubble(i * pitch, a, -0.052, h);
    rubble(b, (i + 1) * pitch, -0.052, h);
    const d = r * 0.724;
    rubble(a, x - d, -0.061, 1.251);
    rubble(x + d, b, -0.061, 1.251);
    basement(x, d * 2);
    rubble(x - d, x + d, -0.033, 0.262);
    rubble(x - d, x + d, 1.111, 1.251);
    rubble(a, b, 1.251, 2.567);
    lancet(x, r * 2, 2.567, 8.611, 1.949, h, 3);
    for (let k = -1; k < 2; k++) {
      const c = x + (k * 2 * r) / 3;
      quarryBand(c, -0.061, 8.252, r / 3 - 0.077, 0.415, 0.061, 0.163, light, true, 10);
    }
  }
  for (let i = 0; i <= count; i++) {
    const x = pitch * i;
    B(x - 0.291, -0.661, 0.094, x + 0.276, 0.063, h - 0.395, field);
    for (const y of [0.239, 5.651, h - 0.52]) B(x - 0.37, -0.721, y, x + 0.363, 0.097, y + 0.196, mid);
    B(x - 0.253, -0.582, h - 0.301, x + 0.272, 0.037, h + 0.053, buff);
  }
  B(0, -0.131, h - 0.301, w, 0.077, h + 0.036, mid);
}
function stackWindow(w, h) {
  const x = w * 0.5,
    r = Math.min(w * 0.295, 1.831),
    a = x - r,
    b = x + r;
  rubble(0, a, -0.132, h);
  rubble(b, w, -0.132, h);
  rubble(a, b, -0.111, 1.184);
  casement(x, 2 * r, 1.184, 3.979, 4);
  rubble(a, b, 3.979, 5.818);
  casement(x, 2 * r, 5.818, 8.651, 4);
  rubble(a, b, 8.651, h);
  B(-0.062, -0.139, h - 0.168, w + 0.064, 0.061, h + 0.028, light);
}
function entry(w, h) {
  const x = w * 0.5,
    r = 1.592;
  for (const s of pair) {
    const a = s < 0 ? 0 : x + r,
      b = s < 0 ? x - r : w;
    rubble(a, b, -0.097, h);
    const u = x + s * (x - 0.674);
    B(u - 0.41, -0.416, 0.072, u + 0.411, 0.189, h + 1.928, mid);
    B(u - 0.296, -0.562, 4.567, u + 0.296, 0.087, h + 1.981, buff);
    B(u - 0.452, -0.638, 4.301, u + 0.458, 0.054, 4.639, buff);
    for (const t of [4.407, 4.827, 9.647, h + 0.889, h + 1.891]) {
      B(u - 0.352, -0.588, t, u + 0.364, -0.331, t + 0.168, light);
      B(u - 0.227, -0.604, t + 0.273, u + 0.231, -0.601, t + 0.637, buff);
    }
  }
  const a = x - r,
    b = x + r;
  pointed(x, r, 2.493, 1.536, 5.129, 1.312);
  for (let j = 0; j < 3; j++) {
    const d = r + j * 0.145;
    quarryBand(x, -0.103 - j * 0.072, 2.493, d, 1.536 + j * 0.152, 0.142, 0.461, j === 1 ? light : buff, true, 22, mid);
    for (const s of pair) B(x + s * d - 0.074, -0.107 - j * 0.072, 0.119, x + s * d + 0.075, 1.319, 2.524, buff);
  }
  const oak = new M(0x45302a, 0.024);
  panel(a, b, 1.327, 0.213, 4.451, ink);
  B(a, -0.317, 0.073, b, 1.335, 0.271, mid);
  B(a, -0.719, 0.082, b, -0.277, 0.199, buff);
  for (const s of pair) {
    const y = x + s * 0.596;
    B(y - 0.579, 1.168, 0.271, y + 0.583, 1.296, 2.953, oak);
    for (const t of [-0.291, 0.291])
      for (const low of [0.539, 1.891]) {
        const u = y + t;
        B(u - 0.223, 1.147, low, u + 0.222, 1.185, low + 0.824, frame);
        B(u - 0.163, 1.136, low + 0.057, u + 0.162, 1.149, low + 0.765, oak);
      }
    rod(v(x + s * 0.133, 1.096, 1.227), v(x + s * 0.133, 1.096, 1.536), 0.029, buff, 5);
  }
  quarryBand(x, 1.055, 2.519, 1.161, 0.493, 0.111, 0.241, frame, true, 14);
  B(a - 0.311, -0.133, 4.988, b + 0.312, 0.137, 5.21, buff);
  lancet(x, r * 2, 5.129, 8.919, 1.856, h, 3);
  for (let j = -1; j <= 1; j++) quarryBand(x + j * 1.05, -0.161, 8.894, 0.444, 1.227, 0.087, 0.332, buff, true, 12);
  B(-0.155, -0.263, h - 0.082, w + 0.141, 0.364, h + 0.861, field);
  for (let i = 0; i < 5; i++)
    B((i * (w - 0.962)) / 4, -0.291, h + 0.794, (i * (w - 0.962)) / 4 + 0.969, 0.246, h + 1.47, field);
  B(-0.043, -0.327, h + 0.786, w + 0.053, 0.271, h + 0.937, mid);
}
export function birgeFront(f, z, h) {
  const w = f.width,
    a = f.at(w, 0);
  place(a, f.u.scale(-1), () => {
    const north = f.n.y > 0.945;
    if (north && a.y > 443 && w > 7) return entry(w, h);
    if ((w > 13.9 && a.x < 982.17) || (f.n.x < -0.95 && a.x < 963)) return hall(w, h, w > 13 ? 4 : 1);
    if (w > 4.91) return stackWindow(w, h);
    rubble(0, w, z, h);
    B(-0.064, -0.183, h - 0.169, w + 0.043, 0.038, h + 0.067, mid);
  });
}

export function birgeEast(f, z, h) {
  const w = f.width;
  place(f.at(w, 0), f.u.scale(-1), () => {
    const n = w > 7 ? 3 : 1;
    const p = w / n,
      r = 0.964;
    for (let i = 0; i < n; i++) {
      const c = (i + 0.5) * p;
      rubble(i * p, c - r, z, h);
      rubble(c + r, (i + 1) * p, z, h);
      rubble(c - r, c + r, z, 0.644);
      casement(c, 2 * r, 0.644, 4.332, 2);
      rubble(c - r, c + r, 4.332, h);
    }
    B(-0.104, -0.242, h - 0.209, w + 0.117, 0.069, h + 0.095, buff);
  });
}
export function birgeEastRoof() {
  // The east return is the flat service wing, with a short dogleg duct.
  const m = new M(0xb1b1ab, 0.521);
  B(996.715, 433.226, 5.286, 1004.732, 434.091, 6.069, m);
  B(1003.819, 431.311, 5.288, 1004.731, 433.862, 6.074, m);
  B(999.812, 430.923, 5.281, 1002.264, 432.384, 6.272, mid);
  for (const x of [1000.531, 1001.548]) pole(x, 431.711, 6.271, 6.356, 0.385, frame, 10);
}
export function birgeRoof() {
  hip(971.641, 433.413, 18.92, 9.687, 11.969, 15.067, 0.128);
  hip(984.949, 427.383, 16.489, 24.115, 11.96, 16.191, 1.592);
  hip(990.405, 436.49, 10.306, 10.972, 11.924, 14.273, 4.351);
  B(981.272, 437.711, 12.011, 988.923, 444.313, 12.153, mid);
  // A flush raised apron connects the arched threshold to the curb,
  // with darker, rough-faced edges visible from Charles Street.
  const stone = new M(0xa09c93, 0.0212);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const x = 983.334 + i * 1.186,
        y = 444.286 + j * 1.343;
      B(x + 0.008, y + 0.009, 0.082, x + 1.178, y + 1.337, 0.191, stone);
    }
  B(983.151, 444.319, 0.098, 983.322, 448.287, 0.202, mid);
  B(986.901, 444.334, 0.101, 987.064, 448.314, 0.205, mid);
  // Wayfinding on the west of the Charles entry.
  const f = segment([981.041, 445.931], [982.332, 445.955]);
  f.ledge(0, f.width, 0.601, 2.041, -0.072, 0.085, light);
  for (const x of [0.031, 1.258]) f.ledge(x - 0.038, x + 0.039, 0.078, 2.146, -0.078, 0.123, frame);
  letters(f, 'BIRGE', 0.646, 1.771, 0.838, 0.138, 0.122, bronzeText);
  letters(f, 'CARNEGIE', 0.646, 1.606, 1.074, 0.107, 0.122, bronzeText);
}
const bronzeText = new M(0x4f4e49, 0.376);
