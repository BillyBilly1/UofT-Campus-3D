// Robarts 14th-floor roof. Six corners register the 2022, 2024 and 2025
// City ortho frames to the setbacks. On all three flights the sheet runs
// turn through 120 degrees. The pale heads have uninterrupted tops. Small
// penetrations, drain cages and service lines are on the recessed centre.
// The seam section, flashings and the use of the small outlets are inferred.
import { M, B, wall, v, zinc, bronze, black, quad, rod } from './cast.js';
import { pole } from '../../core/geometry.js';
import { flue } from '../flues.js';
import { tri } from '../botany.js';

const sheets = [0xb0aba6, 0xb3b1ab, 0xb8b7b5, 0xb9b7b5, 0xb4b3b1, 0xbbbab9, 0xb8b6b2, 0xb0aeae].map(
  (c) => new M(c, 0.0214),
);
const raised = new M(0xcac8c2, 0.414);
const side = new M(0x737572, 0.37);
const tar = new M(0x55514d, 0.0213);
const soft = new M(0x726b65, 0.0213);
const bright = new M(0xb8b4ac, 0.38);

// Slice in the local plane of the fall. The same cuts define sheet ends
// and rib lengths, including both short, oblique sides of each head.
function clip(loop, axis, x, direction) {
  const out = [];
  let p = loop.at(-1);
  for (const q of loop) {
    const a = (p[axis] - x) * direction,
      b = (q[axis] - x) * direction;
    if (a < 0 !== b < 0) {
      const t = a / (a - b);
      out.push(p.map((v, i) => v + t * (q[i] - v)));
    }
    if (b >= 0) out.push(q);
    p = q;
  }
  return out;
}

export function sheetHead(ring, top, k) {
  const [a, b] = k === 0 ? [1, 2] : k === 1 ? [0, 1] : [4, 0];
  const f = wall(ring[a], ring[b]);
  const points = ring.map(([x, y]) => {
    const u = x - f.o.x,
      w = y - f.o.y;
    return [f.u.x * u + f.u.y * w, f.n.x * u + f.n.y * w];
  });
  const lo = Math.min(...points.map((p) => p[1])),
    hi = Math.max(...points.map((p) => p[1]));
  const n = Math.max(1, Math.round((hi - lo) / 0.99));
  // A shallow centre crown drains each half outward to the coping.
  const z = (y) => top + 0.064 * (1 - Math.abs((2 * y - hi - lo) / (hi - lo)));
  for (let i = 0; i < n; i++) {
    const d = lo + ((hi - lo) * i) / n,
      e = lo + ((hi - lo) * (i + 1)) / n;
    const row = clip(clip(points, 1, d, 1), 1, e, -1);
    const left = Math.min(...row.map((p) => p[0])),
      right = Math.max(...row.map((p) => p[0]));
    const at = (x, y, h = 0) => f.at(x, z(d) + ((z(e) - z(d)) * (y - d)) / (e - d) + h, y);
    const section = (x, y) => clip(clip(row, 0, x, 1), 0, y, -1);
    function face(poly, mat, h) {
      const clean = poly.filter(([x, y], j) => {
        const q = poly[(j + 1) % poly.length];
        return Math.hypot(x - q[0], y - q[1]) > 0.00001;
      });
      const p = clean.reverse().map(([x, y]) => at(x, y, h));
      if (p.length === 4) quad(...p, mat);
      else for (let j = 2; j < p.length; j++) tri(p[0], p[j - 1], p[j], mat);
    }
    const pitch = 3.671,
      start = left - ((i * 1.417 + 0.241) % pitch);
    for (let x = start, j = 0; x < right; x += pitch, j++) {
      face(section(x, x + pitch), sheets[(j * 3 + i * 5 + k * 2 + j * i * 3) % sheets.length], 0);
      if (x > left) face(section(x - 0.009, x + 0.025), raised, 0.012);
    }
    if (i === 0) continue;
    const ends = row.filter((p) => Math.abs(p[1] - d) < 1e-6).map((p) => p[0]);
    const u = Math.min(...ends) + 0.211,
      w = Math.max(...ends) - 0.211;
    if (w <= u) continue;
    quad(at(u, d - 0.019), at(w, d - 0.019), at(w, d - 0.006, 0.033), at(u, d - 0.006, 0.033), side);
    quad(
      at(u, d - 0.006, 0.033),
      at(w, d - 0.006, 0.033),
      at(w, d + 0.012, 0.032),
      at(u, d + 0.012, 0.032),
      raised,
    );
    quad(at(u, d + 0.012, 0.032), at(w, d + 0.012, 0.032), at(w, d + 0.021), at(u, d + 0.021), zinc);
  }
}

function drain(x, y, z) {
  pole(x, y, z + 0.002, z + 0.018, 0.428, soft, 13);
  pole(x, y, z + 0.017, z + 0.035, 0.273, tar, 14);
  pole(x, y, z + 0.034, z + 0.059, 0.182, side, 14);
  pole(x, y, z + 0.058, z + 0.076, 0.144, black, 14);
  for (let j = 0; j < 10; j++) {
    const a = (j * Math.PI) / 5;
    rod(v(x + 0.157 * Math.cos(a), y + 0.157 * Math.sin(a), z + 0.056), v(x, y, z + 0.197), 0.017, bronze, 4);
  }
  pole(x, y, z + 0.162, z + 0.211, 0.082, zinc, 8);
}

export function middleRoof(h) {
  // Three pale service boxes form the small triangle between the heads.
  const nodes = [
    [385.07, 293.64],
    [388.93, 293.79],
    [391.71, 297.18],
  ];
  for (const [x, y] of nodes) {
    B(x - 0.315, y - 0.319, h, x + 0.315, y + 0.319, h + 0.034, tar);
    B(x - 0.275, y - 0.276, h + 0.033, x + 0.275, y + 0.276, h + 0.224, side);
    B(x - 0.291, y - 0.29, h + 0.216, x + 0.291, y + 0.29, h + 0.268, bright);
    B(x - 0.149, y - 0.055, h + 0.267, x + 0.149, y + 0.055, h + 0.312, side);
  }
  const run = (a, b) => {
    const f = wall(a, b);
    for (let x = 0.511; x < f.width; x += 1.514) f.ledge(x - 0.049, x + 0.049, h, h + 0.07, -0.113, 0.113, tar);
    rod(f.at(0, h + 0.09), f.at(f.width, h + 0.09), 0.025, side, 6);
  };
  for (const [a, b] of [
    [nodes[0], nodes[2]],
    [nodes[1], [384.61, 307.19]],
    [nodes[1], [400.948, 287.38]],
    [nodes[0], [378.81, 285.98]],
  ])
    run(a, b);
  for (const [x, y] of [
    [376.53, 295.37],
    [380.88, 288.88],
    [390.8, 305.85],
    [397.27, 297.47],
    [397.39, 292.21],
    [392.65, 286.46],
  ])
    drain(x, y, h);
  for (const [x, y] of [
    [392.68, 303.14],
    [386.47, 286.23],
    [372.98, 293.17],
  ]) {
    pole(x, y, h - 0.02, h + 0.025, 0.376, tar, 12);
    rod(v(x, y, h + 0.024), v(x, y, h + 0.179), 0.255, zinc, 12, 0.142);
    flue(x, y, h + 0.164, 0.357, 0.114, { metal: true, material: side });
  }
}
