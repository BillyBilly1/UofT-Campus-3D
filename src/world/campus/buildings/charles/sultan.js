// 7 St Thomas. The 19th century houses turn onto St Thomas, below
// an independent six-level office floorplate with a fluted glass perimeter.
// See HPA north elevation / roof plan and survey 139336–139344.
import {
  B,
  M,
  X,
  Y,
  v,
  rod,
  span,
  place,
  perimeter,
  plate,
  crown,
  rect,
  hip,
  arch,
  lights,
  curtain,
  group,
  panel,
  quad,
  tri,
  row,
  door,
  glazing,
  inscription,
  ash,
  slate,
  zinc,
  brass,
  lead,
  charcoal,
  stone,
  bronze,
  terra,
  brown,
  pale,
  iron,
  cream,
} from './parts.js';
const zincRoof = new M(0x4a515c, 0.28),
  red = new M(0xad452e, 0.0215),
  darkRed = new M(0x733223, 0.0215);
function dormer(x, y, r, eave, peak, gable) {
  const p = (s, d, z) => v(x + s * r, y + d, z);
  if (gable) {
    tri(p(-1, 0, eave), p(1, 0, eave), p(0, 0, peak), darkRed);
    for (const s of [-1, 1]) {
      const a = p(s, -0.2, eave),
        b = p(0, -0.2, peak);
      quad(a, b, p(0, 3.4, peak), p(s, 3.4, eave), zincRoof);
      rod(a, b, 0.118, charcoal, 5);
      for (let k = 1; k < 5; k++) {
        const u = k / 5;
        rod(p(u * s, -0.047, eave), p(u * s, -0.047, peak - (peak - eave) * u), 0.065, bronze, 4);
      }
    }
  } else hip(x - r, y - 0.2, x + r, y + 3.6, eave, peak, r * 0.81, zincRoof);
  B(x - r, y, 7.06, x + r, y + 2.36, eave, red);
  // Projecting frame encloses a paired, leaded light above the two level bay.
  B(x - r - 0.11, y - 0.18, eave - 0.18, x + r + 0.11, y + 0.17, eave, bronze);
  place(v(x, y - 0.93), X, () =>
    row(-r, r, 0, 7.12, eave - 0.17, 1, r * 1.18, 7.63, eave - 0.46, red, bronze, false, 2),
  );
  for (const t of [-r, r]) B(x + t - 0.045, y - 0.94, 7.1, x + t + 0.045, y + 0.13, eave - 0.2, bronze);
}
function houses(w, features, entries, mat) {
  hip(-0.2, -0.23, w + 0.2, 11.8, 7.32, 11.43, Math.min(2.15, w * 0.23), zincRoof);
  B(0, -0.2, 7.03, w, 0.66, 7.33, bronze);
  B(0, 0.05, 0.07, w, 0.2, 0.63, stone);
  row(0, w, 0, 0.62, 3.86, Math.round(w / 3.29), 1.09, 1.21, 3.35, mat, darkRed, true, 2);
  row(0, w, 0, 3.86, 7.07, Math.round(w / 3.29), 0.99, 4.73, 6.52, mat, darkRed, false, 2);
  for (const [x, r, gable] of features) {
    dormer(x, 0.07, r, 9.94, gable ? 11.74 : 11.17, gable);
    // Brick piers run down from each dormer. Only the centres are glazed.
    const p = [
      [x - r, 0],
      [x - r * 0.81, -0.881],
      [x + r * 0.81, -0.881],
      [x + r, 0],
    ];
    for (let j = 0; j < 3; j++)
      span(p[j], p[j + 1], (w) => {
        if (j !== 1) {
          panel(0, w, 0, 0.19, 7.14, mat);
          return;
        }
        row(0, w, 0, 0.58, 3.91, 1, 1.24, 1.25, 3.51, mat, darkRed, true, 2);
        row(0, w, 0, 3.91, 7.14, 1, 1.19, 4.72, 6.53, mat, darkRed, false, 2);
        B(0, -0.04, 0.16, w, 0.12, 0.64, stone);
        for (const z of [3.68, 6.86]) B(0, -0.04, z, w, 0.12, z + 0.104, darkRed);
      });
    B(x - r, -0.92, 6.99, x + r, -0.77, 7.29, darkRed);
  }
  for (const x of entries) {
    B(x - 1.01, -0.42, 0.26, x + 1.01, 0.22, 3.61, darkRed);
    door(x, -0.48, 0.35, 1.58, 2.73, bronze);
    arch(x, -0.51, 2.71, 0.807, 0.164, 0.12, darkRed, 14);
    B(x - 0.812, -0.526, 2.59, x + 0.812, -0.514, 2.87, bronze);
    B(x - 1.13, -0.87, 0.13, x + 1.13, 0.09, 0.35, stone);
  }
  for (const x of [1.25, w - 1.14]) {
    B(x - 0.41, 5.1, 8.2, x + 0.41, 5.94, 12.32, mat);
    B(x - 0.52, 5, 12.32, x + 0.52, 6.05, 12.52, stone);
  }
}
function office() {
  // The north facade weaves in and out around the old roof ridges.
  const p = [
    [1217.1, 512.1],
    [1221, 512.1],
    [1222.3, 510.7],
    [1227, 510.7],
    [1228, 509.6],
    [1244, 509.6],
    [1245, 506.4],
    [1259.8, 506.4],
    [1261.54, 507.88],
    [1261.54, 530.1],
  ];
  for (let j = 0; j <= 40; j++) {
    const x = 1261.33 - j * 1.092;
    p.push([x, 531.44 + 1.18 * Math.tanh(2.2 * Math.cos(((x - 1222.3) * Math.PI) / 7.14))]);
  }
  p.push([1217.05, 529.58]);
  const silver = new M(0xb2c2c9, 0.41),
    blue = new M(0x728795, 0.34);
  plate(p, 12.68, iron, true);
  perimeter(p, (w, i) => {
    for (let f = 0; f < 6; f++) {
      const z = 12.68 + 3.62 * f;
      panel(0, w, 0, z, z + 0.61, silver);
      panel(0, w, 0.018, z + 0.61, z + 3.62, glazing(-7));
      panel(0, w, 0.84, z + 0.61, z + 3.62, new M(0x546473, 0.37913 + f * 0.00009));
      B(0, -0.046, z + 0.58, w, 0.97, z + 0.68, blue);
      panel(0, w, -0.02, z + 3.07, z + 3.14, blue);
    }
    const n = Math.ceil(w / 1.53);
    for (let k = 0; k < n; k++) B((w * k) / n - 0.028, -0.035, 12.66, (w * k) / n + 0.028, 0.096, 34.41, blue);
  });
  crown(p, 34.4, silver);
  B(1231, 514, 34.37, 1253, 525, 39.26, ash);
  B(1230.86, 513.8, 39.26, 1253.1, 525.2, 39.41, silver);
  for (let j = 0; j < 10; j++) B(1232, 513.92, 35 + 0.34 * j, 1243, 514.07, 35.16 + 0.34 * j, lead);
}
export function sultan() {
  group('圣托马斯街七号 · 7 St Thomas and the Sultan houses');
  place(v(1261.62, 531.32), X.scale(-1), () => {
    place(v(0, 0), X, () => houses(8.75, [[3.2, 1.44, true]], [6.95], terra));
    place(v(9.18, -1.02), X, () =>
      houses(
        12.53,
        [
          [1.97, 1.51, true],
          [10.08, 1.48, false],
        ],
        [5.08],
        red,
      ),
    );
    place(v(22.33, -0.78), X, () =>
      houses(
        12.36,
        [
          [2.28, 1.56, false],
          [9.87, 1.43, true],
        ],
        [7.01],
        red,
      ),
    );
    place(v(35.09, -0.64), X, () =>
      houses(
        10.09,
        [
          [2.04, 1.5, true],
          [7.97, 1.45, false],
        ],
        [4.79],
        brown,
      ),
    );
    for (const x of [8.7, 21.63, 34.67]) curtain(x, x + 0.89, 1.43, 0.17, 11.85, 1, 2, [], 1.6);
  });
  place(v(1214.35, 530.94), Y.scale(-1), () =>
    houses(
      15.72,
      [
        [2.61, 1.69, true],
        [12.25, 1.69, true],
      ],
      [6.01],
      terra,
    ),
  );
  place(v(1212.35, 515.19), Y.scale(-1), () => {
    curtain(0, 5.16, 0.03, 0.16, 12.71, 3, 2, [1]);
    B(-0.29, -1.1, 3.41, 5.32, 0.4, 3.66, bronze);
    inscription('7 ST THOMAS', 0.44, -1.118, 3.44, 3.67, 0.19, pale);
  });
  place(v(1212.35, 510.03), X, () => curtain(0, 31.5, 0, 0.17, 12.68, 16, 3, [1, 11]));
  place(v(1243.86, 506.18), X, () => curtain(0, 17.84, 0, 0.17, 12.68, 9, 3, [6]));
  B(1243.76, 506.18, -0.09, 1244, 510.2, 12.71, iron);
  place(v(1261.69, 506.18), Y, () => {
    row(0, 25.25, 0, 0.07, 6.81, 8, 1.64, 1, 3.48, brown, stone);
    B(0, 0, 6.78, 25.27, 0.16, 12.75, brown);
  });
  B(1261.7, 506.32, 0, 1266.02, 534.14, 5.02, stone);
  B(1261.69, 506.31, 5.02, 1266.04, 534.17, 5.14, zinc);
  office();
}
