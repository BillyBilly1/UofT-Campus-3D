// OID 141300, 75 Huron. Surveyed edge and film 164 at 224, 231 and 238 seconds.
// Local +X runs south along the window wall. Positive Y is inside the shop.
import { V, RandomStream } from '../../../engine/geometry/math.js';
import { M } from '../../../engine/geometry/context.js';
import { quad, rod } from '../core/geometry.js';
import { label } from './letters.js';
export const huron = {
  outline: [
    [164.14, 29.54],
    [176.68, 29.67],
    [176.79, 5.58],
    [164.23, 5.51],
  ],
  grade: 0.144,
  height: 11.904,
  paint: 3.04,
  ribs: 8.25,
  width: 6.6,
  windows: [-19.2, -11.2, -3.65],
  sign: [2.39, -3.13, 3.53],
  seed: 164231,
};
export function huronCorner(spec = huron, separateFront = false) {
  const {
    outline,
    grade,
    height: h,
    paint,
    ribs,
    width,
    windows,
    sign: [px, py, z],
  } = spec;
  const o = new V(...outline[3], grade),
    axis = o.sub(new V(...outline[0], grade)),
    u = axis.unit(),
    v = new V(-u.y, u.x);
  const pt = (x, y, z) =>
    o
      .add(u.scale(x))
      .add(v.scale(y))
      .add(new V(0, 0, z));
  const mat = (c) => (c instanceof M ? c : new M(c));
  function face(points, c) {
    const a = points.map((p) => pt(...p));
    for (let j = 2; j < a.length; j++) quad(a[0], a[j - 1], a[j], a[j], mat(c));
  }
  function sweep(a, b, c, caps = true) {
    if (caps) {
      face([...a].reverse(), c);
      face(b, c);
    }
    for (let i = 0; i < a.length; i++) face([a.at(i - 1), a[i], b[i], b.at(i - 1)], c);
  }
  function box(x, y, z, r, t, h, c) {
    const ring = (k) => [
      [x, y, k],
      [r, y, k],
      [r, t, k],
      [x, t, k],
    ];
    sweep(ring(z), ring(h), c);
  }
  const pipe = (a, b, r, c, n = 10, end = -1) => rod(pt(...a), pt(...b), r, mat(c), n, end);
  const { sin, cos, PI } = Math,
    tau = 2 * PI;
  const rng = new RandomStream(spec.seed),
    random = (a = 0, b = 1) => a + (b - a) * rng.fraction(),
    pick = (a) => a[rng.sample() % a.length];
  const tone = (c, s) => [0, 8, 16].reduce((a, i) => a | (Math.min(255, Math.round(((c >> i) & 255) * s)) << i), 0);
  const corners = outline
    .map(([x, y]) => [(x - o.x) * u.x + (y - o.y) * u.y, (x - o.x) * v.x + (y - o.y) * v.y])
    .reverse();
  face(
    corners.map((p) => [...p, h]),
    0x494946,
  );
  for (let j = 0; j < 3; j++)
    for (let [a, b, c] of [
      [-0.16, paint, 0x85353d],
      [paint, ribs, 0x865244],
      [ribs, h, 0x706c64],
    ]) {
      if (j === 0 && separateFront) continue;
      const p = corners[j],
        q = corners[j + 1];
      face(
        [
          [...p, a],
          [...q, a],
          [...q, b],
          [...p, b],
        ],
        c,
      );
    }
  let left = -axis.len();
  for (let x of [...windows, 0.59]) {
    const l = x - 0.59;
    for (const [a, b, c] of [
      [-0.16, paint, 0x863340],
      [paint, ribs, 0x855046],
      [ribs, h, 0x736d63],
    ])
      box(left, 0, a, l, 0.23, b, c);
    if (l >= 0) break;
    box(l, 0, -0.16, x + 0.59, 0.18, 0.24, 0x612c33);
    box(l, 0, h - 0.59, x + 0.59, 0.18, h, 0x766d65);
    box(l, 0.12, 0.24, x + 0.59, 0.19, h - 0.59, 0x2c2424);
    for (let k of [l, x + 0.538]) box(k, -0.012, 0.22, k + 0.052, 0.129, h - 0.56, new M(0x302927, 0.3));
    const glazing = [
      [0.24, 2.47, 0xb48656],
      [2.54, 3.16, 0x2c4242],
      [3.2, 3.84, 0x425557],
      [3.91, 5.65, 0x4a3637],
      [5.71, 6.4, 0x697379],
      [6.46, 7.17, 0x7a8284],
      [7.22, 9.2, 0x413635],
      [9.25, 10.12, 0x41515a],
      [10.17, h - 0.64, 0x485966],
    ];
    glazing.forEach(([a, b, c], i) => {
      box(l + 0.05, 0.057, a, x + 0.54, 0.125, b, new M(c, i % 3 ? 0.71 : 0.06));
      box(l, -0.044, a - 0.045, x + 0.59, 0.111, a, new M(0x372d31, 0.37));
      box(l + 0.045, 0.025, b - 0.018, x + 0.545, 0.053, b, 0x221f21);
    });
    if (x > -width) {
      box(x - 0.44, -0.074, 5.14, x - 0.21, 0.071, 5.48, 0x64605c);
      for (let j = 0; j < 7; j++) box(x - 0.43, -0.091, 5.17 + j * 0.03, x - 0.22, -0.072, 5.184 + j * 0.03, 0x363639);
    }
    left = x + 0.59;
  }
  box(-axis.len(), -0.055, h, -0.001, 0.25, h + 0.095, 0x3d3a36);
  box(-axis.len(), -0.074, ribs - 0.09, 0, 0.1, ribs + 0.03, 0x493e36);
  for (let x = 0; x > -width + 0.096; x -= 0.096)
    if (!windows.some((c) => Math.abs(x - c) < 0.64)) box(x - 0.026, -0.046, ribs + 0.03, x, 0, h, 0x726f65);
  for (let j = 0; j < 12; j++) {
    let x = -1.74 + j * 0.017;
    box(x, -0.055, 5.03, x + 0.01, -0.005, 5.25, 0x34292a);
  }
  box(-2.83, -0.17, 0.03, -1.56, 0.1, 2.53, 0x332c2f);
  box(-2.76, -0.183, 0.08, -1.63, -0.16, 2.46, 0x77767a);
  box(-2.87, -0.29, 0, -1.53, -0.03, 0.106, 0x989088);
  pipe([-1.76, -0.222, 0.96], [-1.76, -0.222, 1.21], 0.019, 0xccc6b5, 8);
  for (let k of [0.96, 1.21]) pipe([-1.76, -0.222, k], [-1.76, -0.16, k], 0.017, 0x958a81, 8);
  for (let j = 0; j < Math.floor((ribs - 0.1) / 0.076); j++) {
    let base = 0.076 * j,
      tint = random(0.96, 1.03),
      top = base + 0.068;
    for (let x = -0.11 * (j % 2); x > -width; x -= 0.214) {
      let l = Math.max(-width, x - 0.21),
        r = x - 0.004;
      for (let c of windows)
        if (l < c + 0.59 && r > c - 0.59) {
          if (l < c - 0.59) r = c - 0.59;
          else if (r > c + 0.59) l = c + 0.59;
          else r = l;
        }
      if (r - l < 0.014) continue;
      let painted = base < paint || (base < paint + 0.65 && !(x > -2.9 && x < -0.26)),
        c = tone(
          painted ? 0x8e3542 : pick([0x804939, 0x703c32, 0x734232, 0x81473a]),
          random(painted ? 0.94 : 0.85, 1.07) * tint,
        ),
        y = -random(0.006, 0.014);
      face(
        [
          [l, y, base],
          [r, y, base],
          [r, y, top],
          [l, y, top],
        ],
        c,
      );
      face(
        [
          [r, y, base],
          [r, 0, base],
          [r, 0, top],
          [r, y, top],
        ],
        tone(c, 0.93),
      );
      face(
        [
          [l, y, top],
          [r, y, top],
          [r, 0, top],
          [l, 0, top],
        ],
        c,
      );
    }
  }
  const steel = new M(0x97928b, 0.44),
    white = new M(0xe2e0d4, 0.19),
    navy = new M(0x152a49, 0.21);
  pipe([px, py, 0], [px, py, 8.9], 0.142, new M(0x827e76, 0.22), 24, 0.09);
  pipe([px, py, 0.002], [px, py, 0.1], 0.167, 0x524f48, 24);
  for (let t of [0.33, 1.23, 2.42, z - 0.14, z + 0.166, z + 0.48, z + 0.97, 5.51, 6.63]) {
    let rad = 0.15 - t * 0.0056;
    pipe([px, py, t], [px, py, t + 0.038], rad, steel, 24);
    box(px - 0.061, py - rad - 0.022, t - 0.008, px + 0.061, py - rad + 0.003, t + 0.046, 0x575455);
    pipe([px, py - rad - 0.035, t + 0.018], [px, py - rad - 0.02, t + 0.018], 0.016, steel, 6);
  }
  for (let t of [z - 0.14, z + 0.166]) box(px + 0.086, py - 0.08, t, px + 1.17, py - 0.015, t + 0.035, steel);
  pipe([px - 0.107, py - 0.112, 0.03], [px - 0.08, py - 0.08, 5.82], 0.014, 0x534f4e, 8);
  const x = px + 0.77,
    y = py - 0.099,
    xx = px - 0.416;
  const panel = (points, y, d, c) =>
    sweep(
      points.map(([a, b]) => [a, y + d, b]),
      points.map(([a, b]) => [a, y, b]),
      c,
    );
  const round = (x, z, w, h, r) =>
    [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ].flatMap(([a, b], i) =>
      [0, 1, 2, 3].map((j) => [
        x + a * (w / 2 - r) + r * cos(((i + j / 3) * PI) / 2),
        z + b * (h / 2 - r) + r * sin(((i + j / 3) * PI) / 2),
      ]),
    );
  panel(
    [
      [x - 0.621, z - 0.312],
      [x + 0.621, z - 0.312],
      ...Array.from({ length: 17 }, (_, i) => [x + 0.621 * cos((i * PI) / 16), z + 0.211 + 0.137 * sin((i * PI) / 16)]),
    ],
    y,
    0.019,
    white,
  );
  panel(round(x, z, 1.236, 0.289, 0.018), y - 0.004, 0.004, navy);
  for (let a of [-0.575, 0.575])
    for (let b of [-0.22, 0.176]) pipe([x + a, y - 0.01, z + b], [x + a, y + 0.016, z + b], 0.012, steel, 6);
  label('Huron St', pt(x, y - 0.006, z), u, 0.734, 0.178, 0.003, white);
  label('75', pt(x, y - 0.001, z - 0.226), u, 0.141, 0.094, 0.002, navy);
  box(px - 0.43, py - 0.069, z - 0.135, px - 0.065, py - 0.04, z + 0.125, steel);
  panel(round(xx, z - 0.06, 0.389, 0.48, 0.032), y, 0.03, white);
  for (let [t, h, w, word] of [
    [z + 0.062, 0.087, 0.12, 'NO'],
    [z - 0.038, 0.073, 0.333, 'STOPPING'],
  ])
    label(word, pt(xx, y - 0.001, t), u, w, h, 0.002, new M(0x8e2330));
  for (let d of [-1, 1]) {
    let a = xx + d * 0.16;
    panel(
      [
        [a, z - 0.194],
        [a - d * 0.055, z - 0.194 + d * 0.041],
        [a - d * 0.055, z - 0.194 - d * 0.041],
      ],
      y - 0.002,
      0.002,
      0x8e2330,
    );
  }
  box(xx - 0.11, y - 0.002, z - 0.204, xx + 0.11, y, z - 0.184, 0x8e2330);
  for (let j = 0; j < 27; j++) {
    let t = random(0.34, 2.1),
      a = random(-2.7, -0.16),
      h = random(0.023, 0.204),
      c = pick([0xaaa195, 0xc3c0b5, 0x574f45, 0xd0cbc0, 0x697584]);
    const at = (i, k) => {
      let r = 0.144 - (t + k) * 0.0056 + 0.00016 * j;
      return [px + cos(a + 0.12 * i) * r, py + sin(a + 0.12 * i) * r, t + k];
    };
    for (let k = 0; k < 4; k++) face([at(k, 0), at(k + 1, 0), at(k + 1, h * random(0.89, 1)), at(k, h)], c);
  }
  box(px + 0.04, py - 0.17, z + 0.45, px + 0.27, py + 0.17, z + 1.16, 0x393636);
  for (let t of [z + 0.645, z + 0.976]) {
    pipe([px + 0.27, py, t], [px + 0.53, py, t], 0.146, 0xc78b3b, 16, 0.136);
    pipe([px + 0.27, py, t], [px + 0.31, py, t], 0.137, 0x29282b, 14);
  }
  const chip = (x, y, r, c, t) => {
    let ring = [0, 1, 2].map((k) => [x + r * cos(t + (k * tau) / 3), y + r * 0.8 * sin(t + (k * tau) / 3), -0.00015]);
    for (let i = 0; i < 3; i++) face([ring.at(i - 1), ring[i], [x, y, r * 0.24]], c);
  };
  // The district street supplies the accessible Huron return beyond this joint.
  const pavementEnd = separateFront ? 0.876 : 4.5;
  box(-5.4, -3.72, -0.17, pavementEnd, 0, -0.011, 0x4d4945);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 6; i++) {
      let a = -5.397 + 1.65 * i,
        b = -3.717 + 1.86 * j,
        c = tone(0xb8afa3, random(0.89, 1.04));
      if (a >= pavementEnd) continue;
      const edge = Math.min(a + 1.644, pavementEnd);
      let loop = (k, t) => [
        [a + k, b + k, t],
        [edge - k, b + k, t],
        [edge - k, b + 1.854 - k, t],
        [a + k, b + 1.854 - k, t],
      ];
      sweep(loop(0, -0.047), loop(0, -0.004), tone(c, 0.85), false);
      sweep(loop(0, -0.004), loop(0.006, 0), c, false);
      face(loop(0.006, 0), c);
    }
  for (let i = 0; i < 460; i++) {
    let a = random(-5.4, 4.5),
      b = random(-3.72, 0);
    if (Math.abs(a - px) < 1.55 && Math.abs(b - py) < 1.32)
      if (a < pavementEnd) chip(a, b, random(0.001, 0.006), pick([0x76685b, 0x8a8278, 0xd5cabc]), random() * tau);
  }
  for (let [cx, cy, r, n] of [
    [2.02, -3.29, 0.18, 13],
    [-0.18, -0.16, 0.13, 8],
    [3.97, -2.36, 0.24, 5],
  ])
    for (let i = 0; i < n; i++) {
      let a = random() * tau,
        d = r * Math.sqrt(random()),
        ax = cx + d * cos(a),
        ay = cy + d * sin(a),
        t = random() * tau;
      if (ax > pavementEnd || ay > -0.08 || ay < -3.64 || Math.hypot(ax - px, ay - py) < 0.221) continue;
      const p = (x, y, z) => [ax + x * cos(t) - y * sin(t), ay + x * sin(t) + y * cos(t), z];
      if (i === 0) {
        let coords = [
            [-0.064, 0.019],
            [-0.045, 0],
            [-0.014, 0.008],
            [0.021, 0.002],
            [0.058, 0.027],
          ],
          c = pick([0xe0d1bc, 0xb8915d, 0xc3bbb0]);
        for (let k = 0; k < 4; k++) {
          let [x, z] = coords[k],
            [u, h] = coords[k + 1],
            rim = (d) => [
              p(x, -0.031, z + d),
              p(u, -0.031, h + d),
              p(u, 0.031, h + 0.003 + d),
              p(x, 0.031, z + 0.003 + d),
            ];
          sweep(rim(0), rim(0.0006), c);
        }
      } else if (i % 7 === 1)
        for (let [l, h, c] of [
          [-0.014, 0.002, 0xb47a3e],
          [0.002, 0.011, 0xc5bba8],
          [0.011, 0.014, 0x3b3533],
        ])
          pipe(p(l, 0, 0.0038), p(h, 0, 0.0038), 0.004, c, 7);
      else if (i % 4 === 2) {
        let c = pick([0x79642f, 0x9a5b26, 0x615929, 0xa78446]),
          mid = p(0.004, 0, 0.009),
          root = p(-0.03, 0, 0.003);
        for (let s of [-1, 1]) {
          let q = p(-0.006, s * 0.017, 0),
            e = p(0.015, s * 0.013, 0.0031);
          face([root, mid, q], c);
          face([q, mid, e], tone(c, 0.91));
          face([mid, p(0.039, 0, 0.012), e], tone(c, 1.12));
        }
        pipe(p(-0.051, 0, 0), root, 0.0008, 0x493528, 4);
      } else {
        let rad = random(0.0018, 0.012),
          rim = (k) =>
            Array.from({ length: 6 }, (_, i) =>
              p(
                cos((i * tau) / 6) * rad * (k ? 0.64 : 1),
                sin((i * tau) / 6) * rad * (k ? 0.45 : 0.72),
                k ? rad * random(0.36, 0.91) : -0.0005,
              ),
            );
        sweep(rim(0), rim(1), pick([0x79736c, 0x67625a, 0x494644, 0xa28d76]));
      }
    }
  const fence = new M(0x42463d, 0.35);
  for (let x of [-5.13, -3.27, -1.41, 0.45]) {
    box(x - 0.022, -1.304, 0, x + 0.022, -1.26, 2.03, fence);
    box(x - 0.115, -1.388, 0.001, x + 0.115, -1.19, 0.045, 0x494644);
  }
  for (let z of [0.055, 1.015, 1.982]) {
    box(-5.13, -1.31, z, 0.46, -1.291, z + 0.029, fence);
    box(0.42, -1.29, z, 0.455, -0.01, z + 0.029, fence);
  }
  for (let i = 0; i < 96; i++) {
    let x = 0.446 - i * 0.058;
    box(x, -1.305, 0.064, x + 0.0036, -1.301, 2.01, fence);
  }
  for (let i = 0; i < 22; i++) {
    let y = -1.284 + i * 0.058;
    box(0.444, y, 0.064, 0.448, y + 0.0036, 2.01, fence);
  }
  for (let i = 0; i < 19; i++) {
    let z = 0.12 + i * 0.101;
    box(-5.12, -1.31, z, 0.45, -1.305, z + 0.004, fence);
    box(0.449, -1.285, z, 0.453, -0.007, z + 0.004, fence);
  }
  for (let i = 0; i < 3; i++) {
    let x = -5.31 + 1.04 * i;
    box(x, -1.14, 0, x + 1, -0.73, 0.236, tone(0x97938a, random(0.88, 1.06)));
  }
  for (let i = 0; i < 4; i++) {
    let a = PI / 4 + (i * PI) / 2,
      x = px + 0.169 * cos(a),
      y = py + 0.169 * sin(a);
    box(x - 0.042, y - 0.036, 0, x + 0.042, y + 0.036, 0.018, 0x584d40);
    pipe([x, y, 0], [x, y, 0.027], 0.024, 0x604d3d, 6);
    pipe([x, y, 0.027], [x, y, 0.038], 0.013, 0x796957, 10);
  }
  for (let i = 0; i < 310; i++) {
    let a = random() * tau,
      t = 0.17 + random() ** 2 * 0.115;
    chip(
      px + t * cos(a),
      py + t * sin(a),
      random(0.001, 0.008),
      pick([0x65503a, 0x594a38, 0x72614e, 0x837568, 0x5c5652]),
      a,
    );
  }
  for (let i = 0; i < 5; i++) {
    let a = (tau * i) / 5,
      x = px + 0.174 * cos(a),
      y = py + 0.174 * sin(a),
      count = random(8, 22);
    for (let j = 0; j < count; j++) {
      a += random(-0.48, 0.48);
      let dx = random(0.009, 0.033) * cos(a),
        dy = random(0.009, 0.033) * sin(a),
        w = random(0.0004, 0.0028);
      face(
        [
          [x, y, 0.00032],
          [x + dx, y + dy, 0.00032],
          [x + dx - sin(a) * w, y + dy + cos(a) * w, 0.00032],
          [x - sin(a) * w, y + cos(a) * w, 0.00032],
        ],
        0x65594a,
      );
      x += dx;
      y += dy;
    }
  }
  for (let i = 0; i < 78; i++) {
    let a = random(2.56, 3.89),
      x = px + 0.175 * cos(a),
      y = py + 0.175 * sin(a),
      l = random(0.02, 0.161),
      w = random(0.001, 0.008),
      c = pick([0x66713b, 0x56602a, 0x83783a, 0x37431f, 0x847f45]);
    a += random(-1.2, 1.2);
    const p = (t, k, h) => [x + cos(a) * t * l - sin(a) * w * k, y + sin(a) * t * l + cos(a) * w * k, h * l],
      mid = p(0.33, 0, 0.79),
      tip = p(random(0.4, 0.9), 0, random(0.38, 1.26));
    for (let s of [-1, 1]) {
      let e = p(0.32, s, 0.74);
      face([p(0, 0, 0), mid, e], c);
      face([e, mid, tip], tone(c, 1.21));
    }
  }
  for (let i = 0; i < 1040; i++) {
    let a = px + random(-0.88, 0.56),
      b = py + random(-0.58, 0.81);
    if (Math.hypot(a - px, b - py) > 0.179)
      chip(
        a,
        b,
        random(0.0004, 0.0026) * 1.44,
        pick([0x89827c, 0x988c7c, 0x9c948d, 0x726c62, 0xc3bcb0, 0xd6cfc5]),
        random() * tau,
      );
  }
  pipe([-width, -0.079, 0], [-width, -0.079, 8.31], 0.066, 0x4f4540, 12);
  for (let z of [0.4, 2.12, 5.56, 8.04]) pipe([-width, -0.079, z], [-width, -0.079, z + 0.055], 0.079, 0x4f4946, 12);
  for (let z of [0.48, 2.33, 3.1, 5.41]) {
    box(-0.571, -0.067, z, -0.18, -0.022, z + 0.206, 0x422d26);
    for (let j = 0; j < 5; j++) box(-0.58, -0.105, z + j * 0.043, -0.171, -0.039, z + j * 0.043 + 0.015, 0x846d5b);
  }
}
