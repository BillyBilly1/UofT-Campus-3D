// The two narrow glazed halls frame the larger, higher brick auditorium.
// The sloping returns follow the south elevation seen in winter footage.
import {
  B,
  V,
  M,
  group,
  line,
  quad,
  ivory,
  lead,
  silver,
  concrete,
  emitter,
  border,
  glass,
} from './sussex-detail.js';
import {
  bright,
  salmon,
  russet,
  dark,
  aluminum,
  pine,
  clerestory,
  ceiling,
  skyGlass,
  entry,
  curtain,
  foyer,
  table,
  seat,
  overhead,
  mech,
  cobalt,
} from './sussex-innis-detail.js';

const pewter = new M(0x646e73, 0.327),
  roofSheet = new M(0xafb5b3, 0.386);

function skyRoof(a, b, y, d, z, h) {
  const m = (a + b) / 2;
  const points = [new V(a, y, z), new V(m, y, h), new V(b, y, z)];
  for (const side of [0, 1]) {
    const u = points[side],
      v = points[side + 1];
    quad(u, v, new V(v.x, d, v.z), new V(u.x, d, u.z), clerestory);
  }
  quad(points[0], points[2], points[1], points[1], skyGlass);
  const count = Math.ceil((d - y) / 1.337);
  for (let j = 0; j <= count; j++) {
    const v = y + (j * (d - y)) / count;
    for (const x of [a, b]) {
      line(x, v, z, m, v, h, j === 0 ? 0.081 : 0.047, aluminum, 5);
      if (j % 2 === 0) {
        line(x, v, z - 0.146, m, v, h - 0.174, 0.069, lead, 5);
        line(x, v, z - 0.177, m, v, z - 0.177, 0.069, lead, 5);
        line(x + (m - x) * 0.527, v, z - 0.171, x + (m - x) * 0.527, v, z + (h - z) * 0.527 - 0.172, 0.03, lead, 5);
      }
      line(x, v, z - 0.324, x, v, z - 0.023, 0.045, pewter, 5);
      if (j < count) {
        const k = v + (d - y) / count;
        line(x, v, z - 0.306, x, k, z - 0.051, 0.029, lead, 4);
      }
    }
  }
  for (const x of [a, m, b]) {
    const t = x === m ? h : z;
    line(x, y, t, x, d, t, 0.064, aluminum, 6);
    if (x !== m) line(x, y, t - 0.317, x, d, t - 0.317, 0.062, lead, 6);
  }
}

function glazedHall(a, b, y, east) {
  const m = (a + b) / 2,
    z = 7.535,
    h = 8.687;
  const w = east ? 2.16 : 2.347;
  const frame = east ? aluminum : ivory;
  curtain(a, b, y, 2.454, z, 4, frame, skyGlass, [4.739, 6.841]);
  entry(m, y + 0.069, 0.178, 2.465, w, frame, 0.361);
  curtain(a, m - w * 0.5, y + 0.068, 0.179, 2.465, 1, frame, skyGlass, [0.867]);
  curtain(m + w * 0.5, b, y + 0.068, 0.179, 2.465, 1, frame, skyGlass, [0.867]);
  B(a - 0.01, y - 0.084, 2.481, b + 0.018, y + 0.159, 2.569, lead);
  const sw = east ? 0.577 : 0.768;
  quad(new V(a, y - sw, 2.432), new V(b, y - sw, 2.432), new V(b, y, 2.631), new V(a, y, 2.631), glass);
  for (let j = 0; j < 5; j++) {
    const x = a + ((b - a) * j) / 4;
    line(x, y - sw, 2.432, x, y, 2.631, 0.024, aluminum, 5);
  }
  B(a, y - sw - 0.059, 2.389, b, y - sw + 0.029, 2.478, pewter);
  B(a, y, 0.047, b, 424.754, 0.182, concrete);
  B(a, y + 3.936, 3.551, b, y + 5.477, 3.879, ceiling);
  B(a, y + 3.876, 3.533, b, y + 4.035, 4.275, ivory);
  curtain(a, b, y + 3.924, 4.269, 4.923, 4, aluminum, glass);
  B(a, y + 6.321, 0.19, b, y + 7.897, 0.237, lead);
  // Secondary door and internal beams remain visible through the outer
  // glazing. The white truss, brick face and floor continue to the link.
  curtain(a, b, y + 7.138, 0.198, 3.282, 4, aluminum, glass, [2.311]);
  B(a, 423.779, 0.183, b, 424.739, 7.748, ceiling);
  for (let j = 0; j < 5; j++) {
    const v = y + 2.12 + j * 4.574;
    overhead(m, v, 6.94, 1.553, j % 2 === 0);
    if (j % 2) emitter(new V(m, v, 5.848), 4.965, 4.166, 0xffdeab);
    if (j === 0) continue;
    table(m + 0.473, v + 0.21, 0.184, 1.409);
    seat(m + 0.28, v + 0.973, 0.184, 1);
    seat(m + 0.71, v - 0.656, 0.184, -1);
    B(a + 0.087, v - 0.759, 0.181, a + 0.632, v + 1.724, 0.668, pine);
    B(a + 0.098, v - 0.773, 0.667, a + 0.641, v + 1.756, 0.728, cobalt);
  }
  skyRoof(a, b, y, 424.701, z, h);
}

function southFace() {
  // Deep recesses behind the three ground-level piers. The side passage
  // remains clear up to the glazed doors at both ends of the auditorium.
  const xs = [411.897, 416.631, 421.339, 426.114];
  for (let i = 0; i < 4; i++) {
    const x = xs[i];
    B(x - 0.248, 399.464, 0.023, x + 0.244, 401.117, 3.577, salmon);
    B(x - 0.257, 399.441, 0.101, x + 0.258, 401.105, 0.289, russet);
    if (i < 3) {
      const end = xs[i + 1],
        mid = (x + end) * 0.5;
      B(x + 0.244, 399.509, 3.364, end - 0.239, 401.237, 3.51, ceiling);
      B(x + 0.209, 399.417, 3.467, end - 0.19, 399.558, 3.692, bright);
      B(x + 0.274, 399.884, 0.178, end - 0.273, 400.701, 0.227, lead);
      curtain(
        x + 0.203,
        end - 0.191,
        401.106,
        0.211,
        3.415,
        3,
        dark,
        new M(i === 1 ? 0x76828b : 0x75838e, -6),
        [0.712, 2.384],
        0.066,
      );
      overhead(mid, 400.336, 3.282, 1.197);
    }
  }
  foyer(411.776, 426.278, 401.14, 405.563, 0.182, 3.331, 9);
  for (let i = 0; i < 4; i++) {
    const x = 413.991 + 3.12 * i;
    table(x, 403.714, 0.18, 1.924, i === 2 ? ivory : pine);
    seat(x - 0.442, 404.416, 0.18, 1);
    seat(x + 0.481, 404.416, 0.18, 1);
    B(x - 0.647, 402.878, 0.179, x + 0.627, 403.217, 0.632, cobalt);
    B(x - 0.632, 402.863, 0.614, x + 0.628, 402.947, 0.918, cobalt);
  }
  B(411.649, 399.459, 3.485, 426.361, 399.887, 7.513, salmon);
  B(411.649, 399.468, 7.512, 422.139, 399.887, 10.718, salmon);
  B(411.638, 399.409, 7.514, 426.267, 399.525, 7.597, aluminum);
  // Sloping east cheek from the full-height auditorium over the lower
  // atrium return. West roof steps directly down to the glazed entrance.
  const x = 422.139,
    b = 426.35,
    y = 399.481,
    d = 424.641;
  const p = new V(x, y, 10.726),
    q = new V(b, y, 7.525);
  quad(p, new V(x, y, 7.514), q, q, salmon);
  quad(p, q, new V(b, d, 7.526), new V(x, d, 10.728), roofSheet);
  line(x, y - 0.016, 10.753, b, y - 0.016, 7.543, 0.057, aluminum, 5);
  for (let i = 0; i < 19; i++) {
    const v = y + 1.03 + i * 1.293;
    line(x, v, 10.756, b, v, 7.552, 0.019, pewter, 4);
  }
  B(411.648, 399.523, 0.077, 411.815, 424.743, 10.681, russet);
  B(426.217, 399.533, 0.091, 426.356, 424.742, 7.525, russet);
  B(411.658, 424.623, 0.024, 426.349, 424.743, 7.533, russet);
  B(411.648, 424.612, 7.524, 422.153, 424.742, 10.682, russet);
  B(411.598, 399.406, 10.651, 422.222, 424.819, 10.788, roofSheet);
  B(411.674, 399.842, 10.769, 422.04, 424.461, 10.831, pewter);
  for (let i = 0; i < 10; i++) B(411.972 + i * 1.056, 399.92, 10.829, 412.009 + i * 1.056, 424.441, 10.892, lead);
  mech(414.313, 417.811, 417.915, 422.164, 10.847, 11.713);
}

export function sussexInnisHall() {
  group('Innis Town Hall / two glass atria and Sussex entrance colonnade');
  glazedHall(405.729, 411.645, 399.362, false);
  glazedHall(426.363, 430.902, 399.632, true);
  southFace();
  // Short concrete thresholds run back to the existing public walk.
  B(405.714, 394.178, 0.086, 411.989, 399.475, 0.181, concrete);
  B(411.984, 396.322, 0.084, 426.33, 401.29, 0.182, concrete);
  B(426.331, 394.143, 0.081, 430.993, 399.732, 0.18, concrete);
  for (const x of [406.664, 407.816, 409.324, 410.549, 427.173, 428.438, 429.654])
    B(x, 394.189, 0.178, x + 0.015, 399.438, 0.186, silver);
  border(412.435, 394.253, 12.814, 1.814, 501, 1.406);
}
