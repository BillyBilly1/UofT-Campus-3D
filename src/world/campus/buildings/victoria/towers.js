// Three different profiles on one building. The principal tower is
// square with gablets on all four faces. The court tower is octagonal.
// The north drum is lower, with a dark slate rather than a tile roof.
import {
  v,
  X,
  Y,
  Z,
  B,
  quad,
  tri,
  rod,
  pole,
  ring,
  pair,
  span,
  panel,
  belt,
  row,
  stone,
  frieze,
  gable,
  arc,
  archHead,
  rock,
  red,
  buff,
  edge,
  tile,
  shadow,
  lead,
  ink,
  patina,
  slate,
  relief,
  M,
} from './stone.js';

import { eastStairs } from './portal.js';
const tau = 2 * Math.PI;

export function pinnacle(x, y, z, h, r, course = true) {
  const collar = h - z;
  // Drums share the same axis. Narrow lip courses cast separate shadows
  // under the arris of the projecting sandstone bands.
  rod(v(x, y, z - 0.533), v(x, y, z), 0.223 * r, red, 10, r);
  pole(x, y, z, h, r, buff, 12);
  if (course) {
    const count = Math.round(collar / 0.362);
    for (let i = 1; i < count; i++) {
      const base = z + (i * collar) / count;
      pole(x, y, base, base + 0.025, r * 1.009, red, 12);
    }
  }
  for (const k of [0, 0.258, 0.627, 0.85, 0.973]) {
    const a = z + k * collar;
    pole(x, y, a - 0.027, a + 0.12, r * 1.089, red, 12);
    pole(x, y, a + 0.115, a + 0.169, r * 1.133, edge, 12);
  }
  rod(v(x, y, h), v(x, y, h + r * 2.784), r * 1.159, red, 12, 0.117 * r);
  pole(x, y, h + 2.661 * r, h + 3.231 * r, r * 0.187, edge, 7);
  pole(x, y, h + 3.059 * r, h + 3.194 * r, r * 0.239, red, 7);
}

// Hipped tile spires. Each edge points to a real corner. The rolled
// seam ribs follow the taper and stop below a copper weathering cap.
function spire(x, y, z, h, r, n, phase, slateRoof = false) {
  const p = (i, d, Z) => v(x + d * Math.cos(phase + (tau * i) / n), y + d * Math.sin(phase + (tau * i) / n), Z);
  const top = v(x, y, h),
    mat = slateRoof ? slate : tile;
  for (let i = 0; i < n; i++) {
    const a = p(i, r, z),
      b = p(i + 1, r, z);
    const rows = Math.ceil((h - z) / 0.273);
    const colours = (
      slateRoof ? [0x565451, 0x544f4c, 0x615e58] : [0x993f2d, 0xa64730, 0xaa4e32, 0x99432d, 0xac5538]
    ).map((c) => new M(c, 0.245));
    // Slightly overhanging horizontal tile courses, pitched independently
    // of the standing seams. Each course narrows toward the copper cap.
    for (let j = 0; j < rows; j++) {
      const t = j / rows,
        q = (j + 1) / rows;
      const axis = v(x, y, z);
      const foot = (u) => u.add(top.sub(u).scale(t));
      const a1 = foot(a),
        b1 = foot(b);
      const lip = (u) =>
        foot(u).add(
          u
            .sub(axis)
            .unit()
            .scale(0.024 * (1 - t)),
        );
      const edgeA = lip(a),
        edgeB = lip(b);
      quad(a1, b1, edgeB, edgeA, lead);
      if (j === rows - 1) tri(edgeA, edgeB, top, mat);
      else
        quad(
          edgeA,
          edgeB,
          b.add(top.sub(b).scale(q)),
          a.add(top.sub(a).scale(q)),
          colours[(j * 17 + i + Math.floor(j / 4)) % colours.length],
        );
    }
    quad(a, a.sub(Z.scale(0.28)), b.sub(Z.scale(0.28)), b, lead);
    rod(a, top, 0.082, slateRoof ? lead : edge, 6, 0.026);
    if (!slateRoof) {
      const count = Math.round(a.sub(b).len() / 0.393);
      for (let k = 1; k < count; k++) {
        const p = a.add(b.sub(a).scale(k / count)),
          q = p.add(top.sub(p).scale(0.874));
        rod(p, q, 0.031, new M(0xc76243, 0.271), 4, 0.009);
      }
    }
  }
  const cap = r * (slateRoof ? 0.052 : 0.084);
  rod(top.sub(Z.scale((h - z) * (slateRoof ? 0.049 : 0.078))), top, cap, patina, 10, 0.093);
  pole(x, y, h - 0.047, h + 0.62, 0.058, patina, 6);
  for (const k of [0.025, 0.252]) pole(x, y, h + k, h + k + 0.131, 0.172, patina, 8);
  if (n === 4) {
    for (const u of [X, Y]) ring(top.add(Z.scale(0.395)), u, Z, 0.16, 0.042, patina, 8);
  }
}

function towerFace(w, offset = 0) {
  const x = w * 0.5;
  if (offset) row(w, offset, 11.687, [[x, 4.72, 7.55, 10.945, 3, 0, true]]);
  belt(w, 11.557);
  if (offset)
    row(w, 11.687, 19.523, [
      [x - 2.184, 1.026, 12.851, 16.359, 1, 0.558, false, 0.18],
      [x, 3.14, 12.851, 16.338, 2, 1.511],
      [x + 2.184, 1.026, 12.851, 16.359, 1, 0.558, false, 0.18],
    ]);
  for (const s of pair) {
    const u = x + 1.613 * s;
    rod(v(u, -0.292, 11.69), v(u, -0.292, 12.621), 0.079, red, 9, 0.269);
    pole(u, -0.292, 12.623, 16.236, 0.229, edge, 10);
    for (const h of [12.63, 15.712, 16.133]) {
      B(u - 0.292, -0.566, h, u + 0.292, 0.063, h + 0.211, red);
      for (const j of [-1, 0, 1]) pole(u + j * 0.162, -0.562, h - 0.121, h + 0.063, 0.036, edge, 6);
    }
  }
  arc(x, -0.241, 16.338, 1.893, 1.849, 0.132, 0.119, edge);
  B(x - 1.811, -0.331, 12.54, x + 1.811, 0.069, 12.741, red);
  for (let i = -4; i <= 4; i++) B(x + i * 0.28 - 0.056, -0.307, 12.278, x + i * 0.28 + 0.067, -0.016, 12.56, edge);
  belt(w, 19.196, 0.403);
  row(w, 19.523, 22.732, [
    [x - 1.093, 0.823, 19.613, 21.736, 1, 0.412, false, 0.198],
    [x, 0.823, 19.613, 21.736, 1, 0.412, false, 0.198],
    [x + 1.093, 0.823, 19.613, 21.736, 1, 0.412, false, 0.198],
  ]);
  for (const k of [-1.625, -0.557, 0.557, 1.625]) {
    const u = x + k;
    pole(u, -0.218, 19.582, 21.741, 0.115, red, 8);
    for (const j of [19.623, 21.562]) pole(u, -0.217, j, j + 0.157, 0.171, edge, 8);
  }
  for (let j = 0; j < 13; j++) B(x - 1.92 + 0.305 * j, -0.289, 18.802, x - 1.772 + 0.305 * j, 0.035, 19.14, red);
  B(-0.053, -0.146, 22.593, w + 0.062, 0.071, 22.747, lead);
  gable(x, 4.114, 22.731, 25.823, 3.057, 0, false);
  rod(v(x, 0.032, 23.658), v(x, -0.128, 23.658), 0.441, ink, 18);
  ring(v(x, -0.158, 23.658), X, Z, 0.472, 0.116, red, 20);
}
export function southTower() {
  const a = 1055.51,
    b = 1063.582,
    front = 371.94,
    rear = 380.86;
  span([a, front], [b, front], (w) => towerFace(w, 7.15));
  span([b, front], [b, rear], (w) => {
    stone(0, w, -0.089, 7.15, rock);
    towerFace(w, 7.15);
  });
  for (const [p, q] of [
    [
      [a, rear],
      [a, front],
    ],
    [
      [b, rear],
      [a, rear],
    ],
  ]) {
    span(p, q, (w) => {
      stone(0, w, 7.122, 19.526, buff, false);
      towerFace(w);
    });
  }
  for (const x of [a + 0.075, b - 0.075])
    for (const y of [front - 0.146, rear - 0.241]) pinnacle(x, y, y < 375 ? 7.101 : 17.346, 23.581, 0.813);
  spire((a + b) / 2, (front + rear) / 2, 22.716, 35.716, 6.239, 4, Math.PI / 4);
}

function eastArc(w) {
  const x = w * 0.5;
  const r = x - 0.173,
    z = 3.035;
  archHead(x, r, z, 1.454, 5.871, rock, 0.523, 22);
  for (let j = 0; j < 3; j++)
    arc(x, 0.507, z, r + j * 0.128, 1.454 + j * 0.128, 0.131, 0.518 + j * 0.067, j === 1 ? edge : red, 22);
  for (const j of [0, w]) B(j - 0.178, -0.012, 3.006, j + 0.178, 0.463, 5.89, rock);
  for (let i = 0; i < 3; i++) {
    const t = 4.962 + i * 0.316;
    panel(0.007, w - 0.007, -0.025, t, t + 0.019, shadow);
  }
}
export function eastTower() {
  const x = 1073.409,
    y = 387.38,
    r = 5.174,
    base = 5.871;
  const at = (i) => [x + r * Math.cos((i * Math.PI) / 4), y + 4.651 * Math.sin((i * Math.PI) / 4)];
  eastStairs();
  for (let i = -2; i < 2; i++) {
    const p = at(i),
      q = at(i + 1);
    span(p, q, (w) => {
      const c = w * 0.5;
      if (i === -1 || i === 0) eastArc(w);
      else stone(0, w, -0.077, base, rock);
      belt(w, base);
      panel(0, w, -0.083, base + 0.089, base + 0.805, shadow);
      // The low open parapet in front of the first-floor windows.
      const n = 9;
      for (let j = 0; j <= n; j++)
        B((j * w) / n - 0.051, -0.341, base + 0.076, (j * w) / n + 0.051, -0.186, base + 0.794, red);
      for (const h of [0.042, 0.361, 0.715]) B(-0.106, -0.364, base + h, w + 0.106, -0.172, base + h + 0.107, red);
      for (let j = 0; j < n; j++)
        for (const dh of [0.252, 0.591]) {
          const t = ((j + 0.5) * w) / n,
            s = base + dh,
            d = -0.313;
          quad(v(t - 0.103, d, s), v(t, d, s - 0.118), v(t + 0.103, d, s), v(t, d, s + 0.118), edge);
        }
      row(w, base, 11.635, [[c, w * 0.56, 6.61, 9.182, 1]], buff);
      frieze(c, w * 0.683, 9.891);
      row(w, 11.635, 17.59, [[c, w * 0.572, 11.806, 15.127, 1, 1.106]]);
      for (const k of [0, w]) B(k - 0.185, -0.138, base + 0.818, k + 0.191, 0.212, 16.304, red);
      for (const j of [11.283, 17.431]) belt(w, j);
      B(-0.17, -0.32, 17.634, w + 0.17, 0.15, 17.891, red);
      for (let j = 0; j < 7; j++) B((w * j) / 7, -0.21, 17.149, (w * j) / 7 + 0.169, 0.041, 17.604, red);
      stone(0, w, 17.872, 20.753, buff, false);
      for (let j = 0; j < 6; j++) {
        const u = ((j + 0.5) * w) / 6;
        B(u - 0.192, -0.156, 17.954, u + 0.192, 0.021, 20.212, shadow);
        B(u - 0.142, -0.172, 18.041, u + 0.142, -0.161, 20.226, relief);
        arc(u, -0.081, 20.203, 0.156, 0.214, 0.072, 0.116, red, 9);
      }
      B(-0.1, -0.306, 20.617, w + 0.106, 0.176, 21.049, lead);
    });
  }
  for (let i = -1; i <= 1; i++) {
    const [u, t] = at(i);
    pole(u, t, 1.003, 1.68, 0.406, red, 11);
    pole(u, t, 1.68, 2.864, 0.321, i === 0 ? relief : edge, 14);
    pole(u, t, 2.659, 2.756, 0.351, red, 12);
    pole(u, t, 2.756, 3.063, 0.439, red, 11);
  }
  for (let i = 0; i < 8; i++) {
    const [u, t] = at(i);
    if (i > 1 && i < 6) span(at(i), at(i + 1), (w) => stone(0, w, 16.694, 21.024, buff, false));
    pinnacle(u, t, 17.52, 21.738, 0.34, false);
  }
  // The east projection is a slightly flattened octagon. The original
  // hipped surface ends at its shoulders rather than covering the steps.
  spire(x, y, 21.047, 33.034, 5.213, 8, 0);
}

export function northDrum() {
  const x = 1051.18,
    y = 404.64,
    r = 5.716;
  const at = (i) => [x + r * Math.cos((i * Math.PI) / 7), y + r * Math.sin((i * Math.PI) / 7)];
  for (let i = 0; i < 7; i++)
    span(at(i), at(i + 1), (w) => {
      const m = w * 0.5;
      row(w, -0.13, 6.256, [[m, 1.156, 2.191, 5.046]], rock, false);
      row(w, 6.256, 11.512, [[m, 1.373, 7.091, 10.468, 1, 0, true]], buff, false);
      row(w, 11.512, 17.528, [[m, 1.223, 12.103, 15.229, 1, 0.656]], buff, false);
      for (const j of [1.494, 6.251, 11.456, 17.352]) belt(w, j, 0.185);
    });
  spire(x, y, 17.512, 22.261, 5.984, 14, 0, true);
}
