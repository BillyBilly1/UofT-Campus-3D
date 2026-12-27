// St Joseph's College School, 74 Wellesley W. West court and the
// spacing of railings follow 25 at 737–797 s. TCDSB's front view
// places the lettering immediately over four glazed doors, not at roof.
import { B, M, v, rod, pole, segment, reveal, letters, light, ash, pale, metal, lamp } from './common.js';
import { block } from '../../../../engine/geometry/context.js';
import { landing } from '../victoria/landings.js';
import { southParked } from '../assets.js';
const brick = new M(0x8d5a47, 0.0215),
  masonry = new M(0x986c57, 0.0215),
  stone = new M(0xb7aa94, 0.0214),
  deep = new M(0x282b2d, 0.328),
  header = new M(0x655d56, 0.298),
  frame = new M(0xd3d1c4, 0.362),
  pane = new M(0x4c5759, -6),
  tarmac = new M(0x706f71, 0.0213),
  joint = new M(0x67615a, 0.0214);
function strip(f, a, b, z, h, n, tall = false) {
  reveal(f, a, b, z, h, {
    frame,
    divisions: n,
    plane: -0.241,
    depth: 3.139,
    glass: pane,
    sill: false,
    transom: tall ? 0.631 : 0,
  });
  for (let i = 0; i <= n; i++) {
    const u = a + (i * (b - a)) / n;
    f.ledge(u - 0.04, u + 0.039, z, h, -0.314, -0.149, frame);
  }
  f.ledge(a - 0.027, b + 0.031, z - 0.071, z + 0.022, -0.245, 0.062, stone);
  if (tall) f.ledge(a, b, h - 0.683, h - 0.631, -0.362, -0.133, frame);
}
function entry(f, x, w) {
  const top = landing('school');
  const a = x - w / 2,
    b = x + w / 2,
    l = x - 2.629,
    r = x + 2.629;
  f.ledge(a, b, -0.072, top, -1.065, 0.087, stone);
  for (const [u, v] of [
    [a, l],
    [r, b],
  ]) {
    f.ledge(u, v, top, 3.853, -0.837, -0.128, pale);
    f.ledge(u, v, top, 3.842, -0.201, 0.051, stone);
    f.ledge(u + 0.301, v - 0.331, 1.396, 2.722, -0.031, 0.082, header);
    for (let i = 0; i < 9; i++) f.panel(u + 0.385, v - 0.436, 2.097 + i * 0.057, 2.106 + i * 0.057, 0.09, stone);
  }
  reveal(f, l, r, top, 3.764, {
    frame,
    plane: -0.731,
    depth: 3.183,
    divisions: 4,
    glass: pane,
    sill: false,
    blind: false,
    tint: 0x312f2e,
  });
  for (let i = 0; i <= 4; i++) {
    const u = l + (i * (r - l)) / 4;
    f.ledge(u - 0.081, u + 0.083, top, 3.786, -0.779, -0.611, frame);
    if (i === 4) break;
    const q = u + (r - l) / 4;
    f.ledge(u, q, top, top + 0.341, -0.801, -0.568, frame);
    f.ledge(u, q, 1.432, 1.536, -0.779, -0.552, frame);
    const h = i % 2 ? u + 0.141 : q - 0.143;
    rod(f.at(h, 1.339, -0.498), f.at(h, 1.804, -0.498), 0.018, metal, 6);
  }
  f.ledge(a - 0.176, b + 0.192, 3.733, 4.507, -0.84, 0.489, stone);
  f.ledge(a - 0.166, b + 0.187, 4.507, 4.582, -0.183, 0.554, joint);
  f.ledge(a, b, 3.681, 3.761, -0.842, 0.458, pale);
  letters(f, 'ST JOSEPHS COLLEGE SCHOOL', x, 3.953, 6.927, 0.266, 0.501, pale);
  letters(f, '74', b - 0.361, 3.171, 0.371, 0.207, 0.076, deep);
  for (const u of [x - 2.06, x, x + 2.06]) {
    const p = f.at(u, 0, 0.314);
    pole(p.x, p.y, 3.665, 3.684, 0.094, lamp, 7);
  }
  // Top two risers lead to a generous landing. The three-step flight
  // below has its own handrails and a wider pavement against the fence.
  for (const s of [-1, 1]) {
    const u = x + s * 2.215;
    for (const [d, z, t, p] of [
      [0.171, top, 1.153, top - 0.286],
      [2.692, top - 0.286, 4.052, 0.192],
    ]) {
      rod(f.at(u, z, d), f.at(u, z + 0.926, d), 0.022, metal, 6);
      rod(f.at(u, p, t), f.at(u, p + 0.927, t), 0.022, metal, 6);
      rod(f.at(u, z + 0.918, d), f.at(u, p + 0.92, t), 0.027, metal, 6);
    }
  }
}
function elevation(f, z, h) {
  const w = f.width,
    n = 6,
    e = w / n;
  for (let i = 0; i < n; i++) {
    const x = i * e,
      l = x + 0.157,
      r = x + e - 0.162;
    if (i === 1) entry(f, x + e / 2, e - 0.322);
    else {
      f.panel(l, r, z, 1.007, 0, stone);
      strip(f, l, r, 1.004, 3.137, 5, true);
      f.panel(l, r, 3.131, 4.58, 0, stone);
      f.ledge(l, r, 3.722, 3.908, -0.114, 0.373, ash);
    }
    for (let j = 0; j < 2; j++) {
      const low = 4.578 + j * 3.719,
        top = low + 3.72;
      if (i === 4 && j === 0) f.panel(l, r, low, top, 0, brick);
      else {
        f.panel(l, r, low, low + 2.181, 0, brick);
        strip(f, l, r, low + 2.177, top - 0.447, 6);
        f.panel(l, r, top - 0.453, top, 0, stone);
      }
      f.ledge(l, r, top - 0.3, top - 0.043, -0.282, 0.298, stone);
    }
    if (i === 3 || i === 4) {
      strip(f, l, r, 12.014, 13.032, 6);
      f.panel(l, r, 13.023, h, 0, brick);
    } else f.panel(l, r, 12.008, h, 0, brick);
  }
  for (let i = 0; i <= n; i++) {
    const x = e * i;
    f.ledge(x - 0.175, x + 0.176, z, 12.023, -0.256, 0.371, stone);
    f.ledge(x - 0.139, x + 0.142, 12.02, h, -0.148, 0.056, masonry);
    f.ledge(x - 0.129, x + 0.122, 4.638, 7.981, 0.352, 0.409, ash);
  }
  f.ledge(-0.137, w + 0.149, h - 0.179, h + 0.092, -0.276, 0.169, ash);
}
function end(f, z, h, n) {
  const w = f.width,
    e = w / n;
  for (let i = 0; i < n; i++) {
    const a = i * e + 0.196,
      b = (i + 1) * e - 0.197;
    f.panel(a, b, z, 0.851, 0, stone);
    strip(f, a, b, 0.851, 3.077, 4, true);
    f.panel(a, b, 3.074, 4.06, 0, stone);
    let lo = 4.049;
    for (let j = 0; j < 3; j++) {
      const t = 4.049 + j * 3.546;
      f.panel(a, b, lo, t + 0.96, 0, masonry);
      strip(f, a, b, t + 0.958, t + 2.863, 4, true);
      lo = t + 2.857;
      f.ledge(a, b, t + 2.847, t + 3.136, -0.147, 0.158, ash);
    }
    f.panel(a, b, lo, h, 0, masonry);
    f.ledge(i * e - 0.217, i * e + 0.218, z, h, -0.211, 0.189, stone);
  }
  f.ledge(w - 0.212, w + 0.183, z, h, -0.147, 0.161, stone);
  f.ledge(-0.132, w + 0.123, h - 0.067, h + 0.112, -0.241, 0.149, ash);
}
function rail(a, b, y, high = 1.781) {
  const n = Math.ceil((b - a) / 2.662);
  for (let i = 0; i <= n; i++) {
    const l = a + (i * (b - a)) / n;
    B(l - 0.034, y - 0.036, 0.048, l + 0.036, y + 0.034, high + 0.13, deep);
    if (i === n) break;
    const r = l + (b - a) / n;
    for (const z of [0.257, 0.353, high - 0.083]) B(l, y - 0.022, z, r, y + 0.023, z + 0.037, iron);
    const bars = Math.ceil((r - l) / 0.197);
    for (let k = 1; k < bars; k++) {
      const t = l + (k * (r - l)) / bars;
      B(t - 0.013, y - 0.012, 0.268, t + 0.015, y + 0.013, high + 0.079, deep);
    }
  }
}
const iron = new M(0x313031, 0.376);
function sign(f, y, txt) {
  const blue = new M(y > 8 ? 0x2f6597 : 0x2685a8, 0.257);
  f.ledge(1.671, 8.533, y, y + 1.734, -0.215, 0.314, blue);
  letters(f, txt, 5.292, y + 0.704, 5.253, 0.396, 0.337, pale);
  f.panel(2.098, 7.323, y + 0.381, y + 0.428, 0.331, frame);
}
export function school(f, z, h, pts, id) {
  const w = f.width;
  if (id === 139171) {
    f.panel(0, w, z, h, 0, masonry);
    if (w > 21) {
      for (const [a, n] of [
        [3.721, 3],
        [31.183, 2],
      ])
        for (let i = 0; i < n; i++) {
          const l = a + 2.362 * i;
          f.ledge(l, l + 1.153, z + 1.342, z + 3.147, -0.054, 0.129, joint);
          for (let k = 0; k < 8; k++)
            f.ledge(l, l + 1.161, z + 1.351 + k * 0.231, z + 1.456 + k * 0.231, 0.111, 0.241, zinc);
        }
    }
    f.ledge(0, w, h - 0.099, h + 0.084, -0.192, 0.103, zinc);
  } else if (f.n.y < -0.918) elevation(f, z, h);
  else {
    end(f, z, h, Math.round(w / 8.436));
    if (f.n.x < -0.92) {
      sign(f, 4.319, 'HEALTH AND WELLNESS');
      sign(f, 7.973, 'MATHEMATICS');
      letters(f, '74', 0.364, 3.061, 0.412, 0.19, 0.248, deep);
    }
  }
}
const zinc = new M(0x737976, 0.381);
export function schoolGround() {
  // Approach gate, western parking court, wire fence and display wall.
  for (const [a, b, x, y] of [
    [1175.23, 1187.541, 16.159, 73.09],
    [1239.865, 1249.387, 16.094, 73.098],
    [1175.372, 1249.86, 68.887, 79.768],
  ])
    B(a, x, 0.072, b, y, 0.181, tarmac);
  B(1224.193, 16.156, 0.067, 1229.783, 23.853, 0.194, ash);
  for (const y of [16.393, 17.783, 19.317]) B(1224.147, y, 0.171, 1229.788, y + 0.018, 0.204, joint);
  for (const x of [1224.492, 1229.258]) {
    pole(x, 20.514, 0.114, 0.924, 0.311, iron, 8);
    pole(x, 20.514, 0.815, 0.941, 0.385, metal, 8);
    objects.push(new ObjectValue(6, x, 20.514, 0.919, 0, 0.377, 0.844));
  }
  for (const [a, b] of [
    [1176.568, 1182.212],
    [1187.716, 1224.445],
    [1229.668, 1244.174],
    [1246.023, 1249.763],
  ])
    rail(a, b, 16.587);
  rail(1187.914, 1218.018, 22.329, 1.213);
  for (const x of [1182.245, 1186.821]) {
    pole(x, 17.182, 0.087, 1.128, 0.094, paint, 7);
    block(x - 0.117, 17.075, x + 0.116, 17.282);
  }
  // Red, white and black project panels on the eastern fence, as
  // observed at 785 s. No real students' artwork or names are copied.
  const red = new M(0xba3c39, 0.217);
  for (let i = 0; i < 10; i++) {
    const x = 1230.382 + 1.281 * i;
    B(x, 16.512, 0.702, x + 1.221, 16.571, 1.758, i % 4 === 1 ? red : pale);
    for (let j = 0; j < 3; j++) {
      const c = i % 4 === 1 ? pale : (i + j) % 2 ? deep : red;
      const a = x + 0.083 + j * 0.356;
      const p = v(a, 16.507, 0.866 + ((i + j) % 3) * 0.173),
        q = v(a + 0.262, 16.507, 1.618 - ((i + j) % 3) * 0.123);
      rod(p, q, 0.046, c, 5);
      if (i % 2) rod(q, p.add(v(0.189, 0, -0.065)), 0.038, c, 5);
    }
  }
  B(1210.223, 17.694, 0.087, 1210.343, 17.816, 2.742, iron);
  B(1209.204, 17.646, 1.679, 1211.333, 17.852, 2.806, deep);
  const panel = segment([1211.28, 17.631], [1209.24, 17.631]);
  letters(panel, 'ST JOSEPHS', 1.024, 2.539, 1.871, 0.152, 0.018, pale);
  for (const t of [1.985, 2.079]) panel.panel(0.246, 1.789, t, t + 0.043, 0.012, red);
  for (const [x, y, col, q] of [
    [1184.168, 21.681, 0xb2362a, 0],
    [1184.228, 31.127, 0x313338, 0],
    [1184.117, 41.986, 0xbfc6c7, 0],
    [1184.209, 49.555, 0x363633, 0],
    [1202.281, 73.496, 0x536674, 1.57],
    [1208.576, 73.479, 0xcecec8, 1.57],
  ]) {
    southParked(v(x, y, 0.182), q, col);
    block(x - (q ? 1.02 : 2.173), y - (q ? 2.188 : 1.03), x + (q ? 1.02 : 2.173), y + (q ? 2.188 : 1.03));
  }
  // Rooflight arrays and the copper-edged mechanical extension.
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) {
      const x = 1230.54 + i * 3.096,
        y = 25.422 + j * 3.167;
      B(x, y, 15.919, x + 0.954, y + 2.261, 16.283, light);
      B(x + 0.113, y + 0.133, 16.278, x + 0.841, y + 2.148, 16.311, zinc);
    }
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) {
      const x = 1208.898 + i * 7.153,
        y = 37.933 + j * 6.213;
      B(x, y, 15.932, x + 1.156, y + 4.758, 16.663, light);
    }
  B(1202.93, 53.048, 22.163, 1212.894, 64.973, 23.201, ash);
  for (const x of [1194.328, 1197.245, 1223.599, 1226.77, 1229.883]) {
    B(x, 58.846, 22.182, x + 0.787, 61.11, 22.55, light);
    B(x + 0.092, 58.981, 22.543, x + 0.669, 60.989, 22.628, zinc);
  }
}
const paint = new M(0xdeb435, 0.236);
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
