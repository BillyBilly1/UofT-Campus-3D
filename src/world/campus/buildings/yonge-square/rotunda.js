// Dundas entry viewed through the revolving facade, including details seen
// from the concourse in clip 185. All glazing is separate from the structure.
import {
  B,
  M,
  v,
  rod,
  rodZ,
  quad,
  panel,
  span,
  tube,
  text,
  emitter,
  glazing,
  ice,
  zinc,
  iron,
  lamp,
  lead,
  white,
  coal,
  brass,
  ruby,
  oak,
  ivory,
  ash,
  stone,
  cream,
  slate,
} from './parts.js';
const aqua = new M(0xa6cbc6, 0.47),
  lightbox = new M(0xd3deeb, 1.405),
  silver = new M(0xafb9be, 0.53);
const strokes = {
  T: [
    [
      [0, 1],
      [0.84, 1],
    ],
    [
      [0.42, 1],
      [0.42, 0],
    ],
  ],
  E: [
    [
      [0.69, 1],
      [0.03, 1],
      [0.03, 0],
      [0.7, 0],
    ],
    [
      [0.03, 0.52],
      [0.61, 0.52],
    ],
  ],
  C: [
    [
      [0.77, 0.87],
      [0.64, 0.97],
      [0.42, 1],
      [0.2, 0.93],
      [0.06, 0.76],
      [0.02, 0.52],
      [0.06, 0.23],
      [0.19, 0.08],
      [0.41, 0],
      [0.64, 0.03],
      [0.77, 0.12],
    ],
  ],
  o: [
    [
      [0.61, 0.36],
      [0.57, 0.54],
      [0.47, 0.66],
      [0.31, 0.69],
      [0.13, 0.64],
      [0.04, 0.51],
      [0.02, 0.33],
      [0.06, 0.14],
      [0.2, 0.02],
      [0.38, 0.01],
      [0.53, 0.09],
      [0.61, 0.25],
      [0.61, 0.36],
    ],
  ],
  r: [
    [
      [0.04, 0.67],
      [0.04, 0.01],
    ],
    [
      [0.04, 0.42],
      [0.18, 0.61],
      [0.32, 0.68],
      [0.44, 0.67],
    ],
  ],
  n: [
    [
      [0.04, 0.67],
      [0.04, 0.01],
    ],
    [
      [0.04, 0.42],
      [0.16, 0.61],
      [0.33, 0.68],
      [0.48, 0.64],
      [0.57, 0.52],
      [0.57, 0.01],
    ],
  ],
  t: [
    [
      [0.14, 0.94],
      [0.14, 0.15],
      [0.19, 0.05],
      [0.27, 0.02],
      [0.41, 0.03],
    ],
    [
      [0.01, 0.66],
      [0.39, 0.66],
    ],
  ],
  a: [
    [
      [0.04, 0.58],
      [0.18, 0.67],
      [0.35, 0.68],
      [0.52, 0.6],
      [0.56, 0.44],
      [0.56, 0],
    ],
    [
      [0.55, 0.36],
      [0.41, 0.39],
      [0.15, 0.37],
      [0.03, 0.26],
      [0.04, 0.12],
      [0.15, 0.02],
      [0.32, 0.01],
      [0.46, 0.07],
      [0.55, 0.16],
    ],
  ],
  e: [
    [
      [0.06, 0.34],
      [0.58, 0.34],
      [0.55, 0.51],
      [0.46, 0.63],
      [0.33, 0.68],
      [0.17, 0.65],
      [0.06, 0.53],
      [0.02, 0.34],
      [0.08, 0.14],
      [0.22, 0.02],
      [0.4, 0.02],
      [0.56, 0.1],
    ],
  ],
};
export function cfLetters() {
  // Individual returns, raised faces and shadowed pins follow the curved fascia.
  const msg = 'Toronto Eaton Centre',
    adv = { T: 1, E: 0.91, C: 0.99, o: 0.79, r: 0.54, n: 0.78, t: 0.55, a: 0.74, e: 0.77, ' ': 0.47 };
  let run = -9.56;
  const pt = (x) => [
    1550.41 + 14.875 * Math.cos(0.785 + x / 14.875),
    -1021.98 + 14.875 * Math.sin(0.785 + x / 14.875),
  ];
  const k = 1.145;
  for (const [i, ch] of [...'CF'].entries()) {
    const at = run + i * 1.17;
    span(pt(at), pt(at + 1.15), (w) => {
      if (!i) {
        for (let j = 0; j < 32; j++) {
          const P = (t) => v(0.62 + 0.63 * Math.cos(t), 0, 12.31 + 0.64 * Math.sin(t));
          quad(
            v(0.62, 0, 12.31),
            P((j * Math.PI) / 16),
            P(((j + 1) * Math.PI) / 16),
            v(0.62, 0, 12.31),
            white,
          );
        }
        panel(0.65, 1.32, -0.013, 11.93, 12.69, coal);
      } else {
        B(0.02, -0.024, 11.67, 0.51, 0.048, 12.94, white);
        for (let [z, l] of [
          [12.82, 1.04],
          [12.28, 0.87],
        ])
          B(0.42, -0.024, z, l, 0.044, z + 0.12, white);
      }
    });
  }
  run += 2.81;
  for (const ch of msg) {
    const u = k * adv[ch];
    if (ch !== ' ')
      span(pt(run), pt(run + u), () => {
        for (const path of strokes[ch]) {
          const P = ([x, z], y) => v(x * k, y, 11.715 + z * k);
          for (let j = 1; j < path.length; j++) {
            tube(P(path[j - 1], 0.077), P(path[j], 0.077), 0.062, silver);
            tube(P(path[j - 1], 0), P(path[j], 0), 0.048, white);
          }
        }
      });
    run += u;
  }
}
export function cfWindow(w, j, hm) {
  B(0, -0.068, 4.47, w, 0.043, 5.32, aqua);
  for (let z of [4.44, 5.32, 10.36, 14.8]) B(0, -0.117, z, w, 0.128, z + 0.067, silver);
  for (let z of [3.63, 10.31]) B(0, -0.74, z, w, -0.65, z + 0.044, lamp);
  for (let x of [0.036, w - 0.036]) {
    for (let z of [1.14, 2.76, 4.19, 6.12, 10.11]) B(x - 0.051, -0.069, z, x + 0.045, 0.18, z + 0.104, lead);
    B(x - 0.048, -0.099, 0.21, x + 0.036, 0.29, 10.34, silver);
  }
  if (j % 3 === 1) {
    rodZ(w / 2, 1.85, 0.21, 10.37, 0.186, ice);
    for (const s of [-1, 1]) tube(v(w / 2, 1.85, 5.45), v(w * (0.5 + s * 1.29), 1.72, 10.25), 0.152, ice);
  }
  if (j === 1) hm(0.07, -0.11, 3.084, 0.83);
  if (j % 2) B(0.21, -0.57, 3.59, w - 0.24, -0.48, 3.66, lamp);
}
export function concourse(hm) {
  B(1543, -1029, 0.08, 1561, -1013.72, 0.214, ivory);
  B(1543, -1028, 10.19, 1560, -1014, 10.37, ice);
  for (let i = 0; i < 6; i++) {
    const x = 1544.23 + i * 2.79;
    B(x, -1026, 10.144, x + 0.12, -1014, 10.21, lamp);
  }
  // Backlit tiles, red H&M lettering, and angular bracing over the upper landing.
  span([1543.32, -1027.45], [1560.46, -1027.45], (w) => {
    for (let j = 0; j < 10; j++)
      for (let i = 0; i < 5; i++) {
        B(j * 1.7, 0.04, 4.31 + i * 1.14, j * 1.7 + 1.669, 0.24, 5.426 + i * 1.14, lightbox);
      }
    hm(6.92, -0.082, 5.49, 2.94);
    B(0, 0.12, 0.22, w, 0.31, 4.25, slate);
  });
  B(1543.11, -1029.31, 3.89, 1559.62, -1022.47, 4.27, ice);
  B(1543.11, -1022.53, 4.1, 1559.62, -1022.46, 4.22, lamp);
  for (let [a, b] of [
    [1543, 1550],
    [1553.1, 1559.6],
  ]) {
    B(a, -1022.5, 4.25, b, -1022.443, 5.26, glazing(-8));
    B(a, -1022.54, 5.26, b, -1022.41, 5.316, zinc);
  }
  for (let x of [1545.1, 1558.03]) {
    rodZ(x, -1016, 0.21, 10.34, 0.24, ice);
    tube(v(x, -1016, 6.16), v(x + 2.61, -1016, 10.26), 0.15, ice);
    tube(v(x, -1016, 6.16), v(x - 2.56, -1016, 10.26), 0.15, ice);
  }
  span([1559, -1020.8], [1559, -1013.7], (w) => {
    B(0, 0.08, 3.97, w, 1.3, 4.22, silver);
    B(0, 0.09, 4.22, w, 0.18, 5.28, glazing(-8));
    for (let j = 0; j <= 5; j++) B((j * w) / 5 - 0.031, 0.064, 4.2, (j * w) / 5 + 0.03, 0.16, 5.31, iron);
    B(0, 0.012, 5.26, w, 0.19, 5.33, ice);
    B(2.13, 1.27, 2.92, 5.65, 1.43, 3.49, coal);
    text('WINNERS', 3.89, 1.25, 3.18, 2.57, 0.25, white);
  });
  for (let x of [1550, 1551.55, 1553.1]) {
    const a = v(x, -1016.09, 0.26),
      b = v(x, -1023.6, 4.21),
      r = v(0, 0, 0.96);
    quad(a, b, b.add(r), a.add(r), glazing(-8));
    tube(a.add(r), b.add(r), 0.07, iron);
    tube(a, b, 0.094, silver);
    for (let t of [a, b]) rodZ(t.x, t.y, t.z, t.z + 0.96, 0.052, lead);
  }
  emitter(v(1554, -1022, 6.18), 8, 4.21, 0xffedd6);
}
// The H&M wall is behind a real window. Vary display islands, rails and
// folded garments instead of placing shelving through the entrance doors.
export function hmCases() {
  const fabrics = [new M(0x5b737e, 0.0213), ivory, ruby, new M(0xc19967, 0.0215), slate, cream, ash];
  for (let [x, n, lo] of [
    [11.3, 3, 0.34],
    [17.67, 2, 0.56],
    [27.28, 2, 0.32],
  ]) {
    B(x, 1.17, 0.22, x + n * 1.01, 2.28, lo, oak);
    B(x - 0.03, 1.13, lo, x + n * 1.01 + 0.03, 2.34, lo + 0.054, ivory);
    for (let j = 0; j < n; j++) {
      const a = x + 0.14 + 1.01 * j;
      for (let i = 0; i < 5 + j * 2; i++)
        B(
          a - (i % 2) * 0.023,
          1.31 + (i % 3) * 0.023,
          lo + 0.054 + i * 0.083,
          a + 0.67,
          2.12,
          lo + 0.136 + i * 0.083,
          fabrics[(i + 3 * j) % 7],
        );
    }
  }
  for (let x of [14.72, 20.21, 26.09]) {
    const w = x > 23 ? 3.61 : 1.99;
    for (let d of [0, w]) rodZ(x + d, 2.8, 0.21, 2.34, 0.038, zinc);
    tube(v(x, 2.8, 2.33), v(x + w, 2.8, 2.33), 0.036, zinc);
    for (let i = 0; i < 7; i++) {
      const t = x + (w * (i + 0.5)) / 7,
        m = fabrics[(i + Math.floor(x)) % 7];
      rodZ(t, 2.8, 2.12, 2.37, 0.018, brass, 5);
      for (let s of [-1, 1]) tube(v(t, 2.8, 2.16), v(t, s * 0.23 + 2.8, 2.04), 0.028, oak);
      B(t - 0.074, 2.57, 0.72 + (i % 3) * 0.13, t + 0.11, 3.04, 2.061, m);
      B(t - 0.078, 2.47, 1.42, t + 0.069, 2.64, 1.97, m);
    }
  }
  for (let q of [13, 17.21, 21.41, 27.17]) {
    rodZ(q, 1.33, 3.64, 4.09, 0.046, lead);
    rodZ(q, 1.33, 3.42, 3.68, 0.16, lamp, 8, 0.092);
  }
}
