// The rebuilt west hall has four paired upper bays under the dormers and
// a long roof lantern. The Senate chair stands on the lawn below the
// masonry and dark glazing of the low entrance in the south-west court.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, pole, rod } from '../../core/geometry.js';
import { emitter } from '../design.js';
import { bay, panel, cornice, trim, cut, stone, shadow, lead, iron, warm, shaft, sides } from './stone.js';
const v = (x, y, z) => new V(x, y, z);
const silver = new M(0x9da6a3, 0.471),
  zinc = new M(0x62706e, 0.442),
  shell = new M(0x968677, 0.0216);
const roofGlass = new M(0xb3ccce, -7),
  screen = new M(0xc2d9cf, -6);
export function westHall(a, b, y, h) {
  panel(a, b, y, -0.117, 3.348, stone);
  for (let i = 0; i < 4; i++) {
    const x = -38.74 + 6.37 * i;
    const l = i ? x - 3.185 : a,
      r = i === 3 ? b : x + 3.185;
    bay(l, r, y, 3.348, 8.842, 3.331, 3.894, 8.28, false, stone, 2);
    bay(l, r, y, 8.842, 15.287, 3.358, 9.741, 14.767, true, stone, 2);
    for (let j = -2; j <= 2; j++) {
      const t = x + j * 0.656;
      B(t - 0.287, y - 0.048, 8.725, t + 0.296, y + 0.05, 9.438, trim);
      B(t - 0.213, y - 0.067, 8.828, t + 0.217, y - 0.031, 9.351, j === 0 ? cut : shadow);
    }
    for (const s of sides) {
      const side = x + s * 1.584;
      bay(s < 0 ? l : x, s < 0 ? x : r, y, 15.287, 20.532, 1.953, 15.97, 19.67, false, stone);
      B(side - 0.922, y - 0.139, 19.786, side + 0.936, y + 0.064, 19.996, trim);
    }
    shaft(x, y - 0.19, 15.946, 19.758, 0.184, true);
    for (const d of [-0.201, 0, 0.201]) pole(x + d, y - 0.236, 16.14, 19.593, 0.059, cut, 5);
  }
  panel(a, b, y, 20.532, h, stone);
  for (const z of [8.521, 15.44, 20.481, h - 0.056]) cornice(a, b, y, z, z > 15 ? 0.422 : 0.256);
  // Continuous rectangular roof light, divided across both slopes.
  const l = -43.16,
    r = -18.365,
    mid = 35.499,
    z = 29.318,
    top = 31.241;
  B(l - 0.16, mid - 4.34, 27.793, r + 0.16, mid + 4.34, z + 0.143, lead);
  B(l + 0.078, mid - 4.194, z, r - 0.08, mid + 4.194, z + 0.32, zinc);
  for (const sign of sides) {
    const point = (x, t) => v(x, mid + sign * t * 4.28, top - t * (top - z - 0.184));
    const pane = roofGlass;
    for (let k = 0; k < 24; k++) {
      const a = l + ((r - l) * k) / 24,
        b = l + ((r - l) * (k + 1)) / 24;
      const q = [point(a, 1), point(b, 1), point(b, 0), point(a, 0)];
      quad(...(sign > 0 ? q.reverse() : q), pane);
      rod(point(a, 1), point(a, 0), 0.076, silver, 5);
    }
    for (let j = 0; j < 4; j++) rod(point(l, j / 3), point(r, j / 3), 0.061, silver, 6);
    for (const x of [l, r]) rod(point(x, 1), point(x, 0), 0.098, lead, 6);
  }
  // Polished narrow strip along the ridge and the leaded end cheeks.
  B(l - 0.23, mid - 0.144, top - 0.12, r + 0.226, mid + 0.144, top + 0.125, silver);
  for (const t of sides) {
    const x = t < 0 ? l : r;
    const a = v(x, mid - 4.253, z + 0.116),
      b = v(x, mid + 4.253, z + 0.116),
      c = v(x, mid, top);
    quad(t < 0 ? b : a, t < 0 ? a : b, c, c, lead);
  }
  forecourt();
}
function forecourt() {
  const l = -42.324,
    r = -22.12,
    y = 12.531;
  // Low hall. A real depth behind the green clerestory and exposed
  // piers in the open passage to the right of the retaining wall.
  B(l, y, 0.068, r, 22.308, 1.447, shell);
  B(l - 0.075, y - 0.077, 1.372, r + 0.061, 22.261, 1.568, trim);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 15; j++) {
      const x = l + ((r - l) * j) / 15;
      B(
        x + 0.01,
        y - 0.089,
        0.152 + i * 0.294,
        x + (r - l) / 15 - 0.012,
        y + 0.036,
        0.43 + i * 0.294,
        (i + j) % 3 ? trim : cut,
      );
    }
  panel(l, r, 16.495, 1.485, 3.237, iron);
  panel(l, r, 13.015, 1.58, 2.676, new M(0xb5cfc0, 0.163));
  panel(l, r, y + 0.153, 1.553, 3.068, screen);
  for (let i = 0; i <= 9; i++) {
    const x = l + ((r - l) * i) / 9;
    B(x - 0.051, y - 0.063, 1.455, x + 0.05, y + 0.217, 3.11, zinc);
    B(x - 0.058, y + 0.195, 1.622, x + 0.074, 16.518, 1.716, zinc);
  }
  for (const x of [l, r]) {
    B(x - 0.066, y + 0.064, 1.533, x + 0.071, 22.23, 3.188, lead);
  }
  B(-43.426, y - 0.824, 3.041, -16.8, 22.321, 3.334, lead);
  B(-43.373, y - 0.739, 3.327, -16.848, 22.291, 3.397, shell);
  for (let i = 0; i < 26; i++) {
    const x = -43.472 + i * 1.031;
    B(x, y - 0.83, 3.387, x + 0.047, 22.244, 3.438, zinc);
  }
  B(-43.423, y - 0.972, 2.942, -16.742, y - 0.811, 3.372, iron);
  for (const x of [-21.787, -17.2]) {
    for (const q of [12.843, 17.144, 21.54]) {
      pole(x, q, 0.142, 3.091, 0.145, silver, 9);
      pole(x, q, 0.147, 0.49, 0.201, lead, 9);
    }
  }
  B(-21.599, 20.267, 0.166, -16.91, 22.265, 2.979, iron);
  panel(-21.426, -17.089, 20.196, 0.219, 2.835, screen);
  for (const x of [-21.38, -20.227, -19.174, -18.122, -17.105]) {
    B(x - 0.069, 20.091, 0.167, x + 0.069, 20.311, 2.863, silver);
  }
  B(-20.384, 20.108, 2.402, -17.99, 20.23, 2.471, iron);
  B(-19.591, 19.84, 2.791, -18.88, 20.029, 2.879, warm);
  emitter(v(-19.272, 19.368, 2.81), 3.291, 85, 0xffe0ae);
}
