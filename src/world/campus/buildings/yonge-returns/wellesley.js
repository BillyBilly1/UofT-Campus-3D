// Wellesley west of the station. Street plaza, the feather canopy and
// gathering circle. Art direction after Kenneth Lavallee's installation.
// The folded profiles below are original approximations. See the audit.
import {
  M,
  v,
  B,
  rod,
  place,
  group,
  quad,
  tri,
  plate,
  span,
  slate,
  zinc,
  ash,
  lead,
  stone,
  chalk,
  iron,
  oak,
  cream,
  concrete,
  brass,
  red,
} from '../axis-north/fabric.js';
import { birdBases, seating, walks, shadePosts } from './garden.js';
const aqua = new M(0x398d90, 0.44),
  turquoise = new M(0x5cb2ae, 0.44),
  lawn = new M(0x788955, 0.023),
  green = new M(0x596938, 0.023),
  yellow = new M(0xe0ae3c, 0.23);
const pt = (x, y, z, r, t) => v(x + r * Math.cos(t), y + r * Math.sin(t), z);
function disk(x, y, z, r, m) {
  for (let i = 0; i < 28; i++)
    tri(v(x, y, z), pt(x, y, z, r, (i * Math.PI) / 14), pt(x, y, z, r, ((i + 1) * Math.PI) / 14), m);
}
function silhouette(x, y, t, size) {
  const dir = v(Math.cos(t), Math.sin(t));
  place(v(x, y, 0.21), dir, () => {
    B(-0.92, -0.53, 0, 0.93, 0.54, 0.51, ash);
    B(-0.82, -0.46, 0.5, 0.83, 0.47, 0.72, concrete);
    for (const i of [-1, 1]) {
      const k = i * 0.17;
      rod(v(k, k, 0.72), v(0.05, k, 1.22 * size + 0.18), 0.044, iron, 5);
      rod(v(0.05, k, 1.22 * size + 0.18), v(0.22, k, 1.71 * size), 0.043, lead, 5);
    }
    const p = (u, t, h) => v(size * u, size * t, size * h);
    // Fold the plates into closed sections. In particular the breast, crown
    // and underside of each wing must also read from the opposite path.
    const loft = (sections, material, sides = 6) => {
      const rings = sections.map(([a, b, z, d, h]) =>
        Array.from({ length: sides }, (_, i) => {
          const t = (2 * Math.PI * i) / sides;
          return p(a, b + d * Math.cos(t), z + h * Math.sin(t));
        }),
      );
      for (let j = 1; j < rings.length; j++) {
        const l = rings[j - 1],
          r = rings[j];
        for (let i = 0; i < sides; i++) {
          const k = (i + 1) % sides;
          quad(l[i], l[k], r[k], r[i], Array.isArray(material) ? material[i] : material);
        }
      }
      const a = rings[0],
        b = rings.at(-1);
      for (let i = 2; i < sides; i++) {
        tri(a[0], a[i], a[i - 1], zinc);
        tri(b[0], b[i - 1], b[i], chalk);
      }
    };
    loft(
      [
        [-1.22, 0, 2.14, 0.058, 0.052],
        [-0.52, 0, 1.992, 0.27, 0.228],
        [0.09, 0, 1.931, 0.35, 0.376],
        [0.44, 0, 1.968, 0.258, 0.276],
        [0.59, 0, 2.105, 0.14, 0.13],
      ],
      [zinc, chalk, chalk, zinc, slate, zinc],
    );
    for (const s of [-1, 1]) {
      loft(
        [
          [-1.41, 0.44 * s, 2.29, 0.032, 0.02],
          [-0.84, 0.37 * s, 2.19, 0.225, 0.186],
          [-0.18, 0.25 * s, 2.052, 0.179, 0.238],
          [0.28, 0.176 * s, 2.068, 0.105, 0.116],
        ],
        [zinc, chalk, slate, zinc, slate, slate],
      );
      for (let i = 0; i < 4; i++)
        rod(
          p(-1.29 + 0.09 * i, s * (0.43 - 0.069 * i), 2.216 - 0.034 * i),
          p(-0.42, s * (0.48 - 0.022 * i), 2.06 - 0.038 * i),
          0.023 * size,
          slate,
          4,
        );
    }
    const neck = [
      [0.45, 2],
      [0.53, 2.23],
      [0.37, 2.54],
      [0.34, 2.73],
      [0.49, 2.966],
      [0.57, 3.003],
    ];
    for (let j = 1; j < neck.length; j++) {
      const [l, u] = neck[j - 1],
        [r, h] = neck[j];
      rod(p(l, 0, u), p(r, 0, h), size * (0.144 - j * 0.012), chalk, 7);
    }
    loft(
      [
        [0.384, 0, 3.01, 0.072, 0.08],
        [0.56, 0, 3.038, 0.131, 0.128],
        [0.723, 0, 3.015, 0.083, 0.073],
      ],
      chalk,
    );
    loft(
      [
        [0.421, 0, 3.082, 0.055, 0.027],
        [0.568, 0, 3.132, 0.106, 0.066],
        [0.704, 0, 3.074, 0.067, 0.029],
      ],
      red,
    );
    loft(
      [
        [0.66, 0, 3.012, 0.077, 0.056],
        [1.179, 0, 2.945, 0.008, 0.011],
      ],
      iron,
      4,
    );
    for (const s of [-1, 1])
      rod(p(0.604, 0.094 * s, 3.034), p(0.604, 0.138 * s, 3.034), 0.026 * size, iron, 7);
  });
}
function canopy(x, y, k) {
  place(v(x, y, 0.19), v(0.838, -0.546), () => {
    const h = 3.86 + 0.19 * k;
    rod(v(0, 0, 0), v(0.12, 0, h), 0.115, slate, 9, 0.093);
    for (const j of [-1, 1]) {
      rod(v(0.11, 0, h - 1.62), v(0.576, j * 1.44, h + 0.277), 0.083, zinc, 7, 0.061);
      for (let i = -5; i < 6; i++) {
        const u = i * 0.49,
          e = 0.88 + 1.52 * Math.sqrt(1 - (i / 6) ** 2);
        const p = (a, t) => v(a, j * t, h + 0.18 * t + 0.054 * a * a);
        const q = [p(u - 0.224, 0.03), p(u + 0.216, 0.03), p(u + 1.16, e), p(u + 0.77, e)];
        if (j < 0) q.reverse();
        const r = q.map((a) => a.add(v(0, 0, -0.046)));
        quad(...q, chalk);
        quad(r[3], r[2], r[1], r[0], cream);
        for (let n = 0; n < 4; n++) {
          const f = (n + 1) % 4;
          quad(q[n], r[n], r[f], q[f], chalk);
        }
        rod(p(u, 0.01), p(u + 0.96, e), 0.046, zinc, 6);
      }
    }
    rod(v(-2.9, 0, h + 0.413), v(0, 0, h), 0.082, slate, 7);
    rod(v(0, 0, h), v(2.88, 0, h + 0.413), 0.082, slate, 7);
  });
}
export function park() {
  group('莉莲麦格雷戈公园 · Dr. Lillian McGregor Park and gathering circle');
  const outline = [
    [1424.7, -7],
    [1460, -4.7],
    [1462.4, -39.4],
    [1456, -56],
    [1447, -84],
    // The west edge of the landscaped island follows the outside of the
    // drive to T139453. Stop at the curved kerb to leave the asphalt open.
    [1433.6, -90],
    [1433.6, -48],
    [1432.99, -45.58],
    [1430.83, -41.43],
    [1427.4, -38.35],
    [1424.21, -37.02],
    [1420.93, -36.42],
    [1421.04, -31.84],
  ];
  plate(outline, 0.222, lawn);
  plate(
    [
      [1410, -4.6],
      [1462, -1.6],
      [1461, -10],
      [1445, -23],
      [1425, -14],
      [1410, -12],
    ],
    0.228,
    stone,
  );
  for (const [index, points] of walks.entries()) {
    const w = index === 0 ? 1.89 : index === 1 ? 1.76 : 1.24,
      z = 0.234 + 0.002 * index;
    for (let i = 1; i < points.length; i++) {
      span(points[i - 1], points[i], (l) => {
        B(0, -w, z - 0.03, l, w, z, index === 1 ? linen : concrete);
        for (const s of [-1, 1]) B(0, w * s - 0.067, z, l, w * s + 0.067, z + 0.021, chalk);
        for (let j = 1.54; j < l; j += 1.54) B(j, -w, z, j + 0.022, w, z + 0.009, ash);
      });
      disk(...points[i], z + 0.001, w, concrete);
    }
  }
  const x = 1445.8,
    y = -36.5;
  disk(x, y, 0.257, 8.44, stone);
  disk(x, y, 0.265, 6.33, slate);
  for (let i = 0; i < 80; i++) {
    const t = (i * Math.PI) / 40,
      u = t + Math.PI / 40;
    const ring = (a, b, m) =>
      quad(pt(x, y, 0.279, a, t), pt(x, y, 0.279, b, t), pt(x, y, 0.279, b, u), pt(x, y, 0.279, a, u), m);
    ring(0.73, 4.46, [red, iron, chalk, yellow][Math.floor(i / 20)]);
    ring(4.62, 5.24, cream);
    ring(5.49, 5.9, i % 2 ? stone : chalk);
  }
  disk(x, y, 0.281, 0.64, brass);
  birdBases.forEach(([a, b, t], i) => silhouette(a, b, t, [1.12, 1.43, 0.91, 1.34][i]));
  shadePosts.forEach(([a, b], i) => canopy(a, b, i));
  for (const [a, b] of seating) {
    for (const s of [-1, 1])
      B(a + s * 0.77 - 0.05, b - 0.25, 0.2, a + s * 0.77 + 0.05, b + 0.25, 0.668, iron);
    for (let j = -2; j <= 2; j++)
      B(a - 0.98, b + 0.116 * j - 0.051, 0.657, a + 0.98, b + 0.116 * j + 0.051, 0.724, oak);
    for (let j = 0; j < 3; j++)
      B(a - 0.98, b + 0.254, 0.817 + j * 0.112, a + 0.98, b + 0.316, 0.91 + j * 0.112, oak);
    for (const s of [-1, 1])
      B(a + s * 0.76 - 0.02, b + 0.316, 0.604, a + s * 0.76 + 0.02, b + 0.361, 1.117, iron);
  }
  for (let i = 0; i < 36; i++) {
    const t = i / 35,
      a = 1430.5 + 26.91 * t,
      b = -18.6 - 3.9 * t - 11.6 * t ** 4,
      h = 0.57 + 0.245 * Math.cos(i * 0.44);
    if (
      Math.hypot(a - x, b - y) < 9.35 ||
      [...seating, ...shadePosts].some(([u, w]) => Math.hypot(a - u, b - w) < 1.44)
    )
      continue;
    B(a - 0.35, b - 0.36, 0.184, a + 0.35, b + 0.36, 0.455, green);
    for (let j = -1; j <= 1; j++)
      rod(
        v(a + j * 0.17, b, 0.387),
        v(a + j * 0.17 + 0.048, b + 0.04, 0.66 + h),
        0.024,
        i % 3 ? aqua : turquoise,
        5,
      );
  }
}
const linen = new M(0xbaafa1, 0.0214);

export function previewSelection() {
  park();
}
