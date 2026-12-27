// 906 Yonge. Surviving carved fascia, not the tenant in the old POI record.
import {
  B,
  M,
  v,
  rod,
  panel,
  glazing,
  label as fallbackRun,
  emitter,
  place,
  X,
  cream,
  brass,
  bronze,
  iron,
  ink,
  lamp,
  stone,
} from '../axis-north/fabric.js';
import { lettering } from '../yonge-letters.js';
const label = lettering(fallbackRun, false),
  gold = new M(0xf1bd60, 0.49),
  oak = new M(0x332522, 0.021),
  leaf = new M(0x89845a, 0.023),
  blue = new M(0x1b5685, 0.029),
  petal = new M(0xbc7544, 0.025);
function sconce(x) {
  B(x - 0.09, -0.468, 3.416, x + 0.09, -0.293, 4.187, iron);
  const at = (y, z) => v(x, y, z);
  rod(at(-0.34, 4.04), at(-1.125, 4.04), 0.036, iron, 6);
  for (let i = 0; i < 15; i++) {
    const arc = (t) =>
      at(-0.768 + (0.31 - t * 0.013) * Math.cos(t * 0.355), 3.767 + (0.285 - t * 0.011) * Math.sin(t * 0.355));
    rod(arc(i), arc(i + 1), 0.019, iron, 4);
  }
  const p = (z) => at(-1.043, z);
  rod(p(4.118), p(3.85), 0.032, brass, 6);
  rod(p(3.901), p(3.738), 0.054, iron, 6, 0.242);
  rod(p(3.736), p(3.248), 0.196, lamp, 6, 0.122);
  for (let i = 0; i < 6; i++) {
    const edge = (z, r) => v(x + r * Math.cos((i * Math.PI) / 3), -1.043 + r * Math.sin((i * Math.PI) / 3), z);
    rod(edge(3.756, 0.205), edge(3.217, 0.133), 0.019, iron, 5);
  }
  rod(p(3.267), p(3.148), 0.163, iron, 6, 0.038);
  emitter(p(3.379), 2.8, 17, 0xffdc89, 1);
}
export function arcade(w, h) {
  const c = w / 2;
  B(0, 3.639, 0.18, w, 3.876, 3.944, ink);
  B(0, 0.028, 3.036, w, 3.746, 3.165, oak);
  for (const s of [-1, 1]) {
    const x = c + s * (c - 0.409);
    B(x - 0.407, -0.257, 0.127, x + 0.407, 0.623, h, iron);
    const colors = [0x686860, 0x525654, 0x7b766e, 0x474a44, 0x575855].map((q) => new M(q, 0.021));
    for (let i = 0; i < 42; i++) {
      const a = 0.144 + i * 0.281,
        joint = x + 0.192 * Math.sin(i * 7.93);
      B(x - 0.406, -0.374 + 0.024 * Math.sin(i), a, joint - 0.008, 0.06, a + 0.267, colors[i % 5]);
      B(joint + 0.011, -0.369 + 0.031 * Math.cos(i), a, x + 0.405, 0.08, a + 0.267, colors[(i * 3 + 1) % 5]);
    }
    sconce(x);
    B(x - 0.109, 0.392, 0.186, x + 0.122, 3.783, 3.392, ink);
    B(c + s * 2.379 - 0.053, -0.086, 0.176, c + s * 2.379 + 0.054, 1.452, 3.091, oak);
    B(c + s * 2.357 - 0.026, 0.021, 0.331, c + s * 2.357 + 0.017, 1.373, 2.821, bronze);
    B(c + s * 2.611 - 0.123, -0.464, 2.921, c + s * 2.611 + 0.124, -0.331, 3.498, iron);
    for (let q of [-0.071, 0.071])
      B(c + s * 2.611 + q - 0.017, -0.478, 2.977, c + s * 2.611 + q + 0.018, -0.443, 3.465, lamp);

    const u = c + 4.815 * s;
    B(u - 1.93, -0.144, 0.154, u + 1.93, 2.766, 0.547, oak);
    B(u - 1.969, -0.232, 0.505, u + 1.969, 0.126, 0.598, bronze);
    panel(u - 1.92, u + 1.92, 0.032, 0.573, 3.101, glazing(-7));
    for (let i of [-1, 0, 1]) B(u + i * 1.926 - 0.044, -0.108, 0.495, u + i * 1.926 + 0.044, 0.143, 3.146, oak);
    const t = c + s * 2.628;
    B(t - 0.275, -0.269, 0.151, t + 0.275, 1.651, 3.132, oak);
    for (let z of [0.227, 0.349, 2.821, 2.962]) B(t - 0.32, -0.331, z, t + 0.32, 0.184, z + 0.096, bronze);
    for (let i = 0; i < 3; i++) B(t - 0.174 + i * 0.146, -0.316, 0.398, t - 0.124 + i * 0.146, -0.208, 2.837, bronze);
  }
  B(c - 2.32, -0.171, 0.161, c + 2.32, 1.682, 0.246, stone);
  place(v(0, 1.196, 0), X, () => {
    for (const q of [-0.742, -0.353, 0.353, 0.742]) B(c + q - 0.023, 0.023, 0.554, c + q + 0.024, 0.227, 2.61, bronze);
    for (let z = 0.839; z < 2.565; z += 0.341) B(c - 1.156, 0.017, z, c + 1.156, 0.261, z + 0.044, bronze);
    panel(c - 2.38, c + 2.38, 0.168, 0.236, 3.047, glazing(-8));
    for (const q of [-2.3, -1.148, 0, 1.148, 2.3]) {
      const x = c + q;
      B(x - 0.069, -0.029, 0.24, x + 0.069, 0.246, 3.122, oak);
    }
    for (const z of [0.263, 0.495, 2.577, 2.963]) B(c - 2.36, -0.023, z, c + 2.36, 0.254, z + 0.102, oak);
    for (const s of [-1, 1]) {
      const x = c + s * 0.147;
      rod(v(x, -0.074, 1.04), v(x, -0.074, 1.446), 0.027, brass, 7);
      for (const z of [1.042, 1.439]) rod(v(x, -0.075, z), v(x, 0.096, z), 0.021, brass, 6);
    }
  });
  B(0.75, -0.311, 3.051, w - 0.75, 0.18, 3.972, oak);
  for (const z of [3.059, 3.803, 3.919]) B(0.71, -0.434, z, w - 0.71, 0.162, z + 0.08, bronze);
  B(c - 2.322, -0.536, 3.138, c + 2.322, -0.274, 3.842, ink);
  label("RIDPATH'S", c, -0.552, 3.264, 3.967, 0.437, gold);
  for (const s of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const x = c + s * (2.629 + i * 0.532),
        z = 3.472 + 0.054 * Math.cos(i * Math.PI);
      if (i % 3 === 1) {
        const red = new M(0x92392b, 0.29);
        for (let j = 0; j < 2; j++) {
          const y = -0.439 - j * 0.04;
          rod(v(x, y + 0.059, z), v(x, y, z), 0.231 - j * 0.04, j ? (i === 4 ? red : blue) : gold, 7);
        }
        rod(v(x - 0.126, -0.499, z + 0.084), v(x + 0.117, -0.499, z + 0.084), 0.027, gold, 5);
        rod(v(x, -0.505, z + 0.121), v(x, -0.505, z - 0.127), 0.024, gold, 5);
        continue;
      }
      for (let j = 0; j < 6; j++) {
        const a = (j * Math.PI) / 3;
        rod(
          v(x, -0.424, z),
          v(x + 0.201 * Math.cos(a), -0.399, z + 0.204 * Math.sin(a)),
          0.034,
          j % 3 === 0 ? leaf : petal,
          5,
          0.072,
        );
      }
      rod(v(x, -0.325, z), v(x, -0.489, z), 0.092, brass, 7, 0.065);
    }
  const l = c + 3.124;
  B(l, -0.163, 0.698, l + 1.946, -0.109, 2.165, cream);
  B(l + 0.016, -0.174, 1.791, l + 1.929, -0.152, 2.154, blue);
  label('NOTICE', l + 0.478, -0.186, 1.873, 0.788, 0.173, cream);
  for (let j = 0; j < 13; j++)
    B(l + 0.073, -0.179, 1.667 - j * 0.066, l + 0.852 + 0.11 * Math.sin(j), -0.153, 1.682 - j * 0.066, ink);
  for (let j = 0; j < 6; j++)
    B(l + 1.095 + j * 0.111, -0.176, 0.879, l + 1.183 + j * 0.111, -0.144, 1.234 + 0.354 * Math.sin(0.65 * j), stone);
}
