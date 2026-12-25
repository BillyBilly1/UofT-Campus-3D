// Lot 138556 behind the independent bleachers. The long span and the lower
// western apron are visible in the U of T aerial, October 2025.
import {
  B,
  M,
  Y,
  Z,
  v,
  face,
  quad,
  tri,
  mix,
  rod,
  group,
  panel,
  charcoal,
  zinc,
  ash,
  lamp,
  cream,
  slate,
  row,
  lip,
  inscription,
  curtain,
  pavement,
  span,
  emitter,
  oak,
} from './detail.js';

const clinker = new M(0x874739, 0.0215),
  coping = new M(0xb29880, 0.0212);
function longSide(length, west) {
  const count = west ? 16 : 14,
    step = length / count;
  for (let j = 0; j < count; j++) {
    const a = j * step,
      b = a + step;
    const gate = west ? j === 1 || j === count - 2 || j === 7 : j === 2 || j === 11;
    if (gate) {
      panel(a, a + 0.61, 0, -0.13, 4.21, clinker);
      panel(b - 0.61, b, 0, -0.13, 4.21, clinker);
      curtain(a + 0.61, b - 0.61, 0.08, 0.044, 3.32, 2, 1, [0, 1], 2.62);
      B(a, 0, 3.3, b, 0.34, 4.21, clinker);
      B(a, -0.77, 3.18, b, 0.6, 3.31, charcoal);
      B(a + 0.42, -0.52, 3.13, b - 0.42, -0.44, 3.19, lamp);
    } else {
      panel(a, b, 0, -0.13, 0.7, ash);
      panel(a, b, 0, 0.7, 4.21, clinker);
      if (j % 3 === 1) {
        panel(a + 0.88, b - 0.88, -0.027, 2.13, 3.34, charcoal);
        for (let k = 0; k < 12; k++) B(a + 0.88, -0.102, 2.13 + k * 0.1, b - 0.88, 0.02, 2.17 + k * 0.1, zinc);
      }
    }
    row(a, b, 0, 4.21, 7.94, 1, step - 1.48, 5.08, 7.17, clinker, coping, false, 5);
    B(a - 0.215, -0.194, 0.17, a + 0.214, 0.137, 8.11, clinker);
    B(a - 0.29, -0.26, 7.65, a + 0.29, 0.16, 7.93, coping);
    if (j % 3 === 0) rod(v(a + 0.36, -0.238, 0.18), v(a + 0.36, -0.238, 7.94), 0.078, zinc, 7);
  }
  lip(0, length, 0, 7.98, 0.25, coping);
}
export function varsityArena() {
  group('Varsity Arena · 校队冰球馆 / long span roof and brick piers');
  span([710.55, 535.73], [710.49, 446.8], (l) => longSide(l, true));
  span([755.43, 456.45], [755.49, 536.08], (l) => longSide(l, false));
  const edge = [
    [710.49, 446.8],
    [713.57, 445.79],
    [734.05, 445.81],
    [736.91, 446.77],
    [739.71, 447.84],
    [739.71, 456.46],
    [755.43, 456.45],
    [755.49, 536.08],
    [754.7, 536.08],
    [754.65, 542.07],
    [733.83, 541.9],
    [712, 541.46],
    [712, 535.74],
    [710.55, 535.73],
  ];
  edge.forEach((a, i) => {
    if (i === 6 || i === 13) return;
    span(a, edge[i + 1], (l) => {
      if (i === 1) {
        for (const x of [0, l - 5]) row(x, x + 5, 0, -0.09, 7.94, 2, 1.38, 1.22, 4.54, clinker, coping, false, 2);
        curtain(5, l - 5, 0.02, 0.051, 4.1, 5, 1, [1, 2, 3]);
        panel(5, l - 5, 0, 4.1, 7.94, clinker);
        B(4.6, -1.37, 3.46, l - 4.6, 0.19, 3.79, charcoal);
        B(4.7, -1.16, 3.408, l - 4.7, -1.042, 3.46, lamp);
        for (const x of [5.17, l - 5.17]) {
          rod(v(x, -1.17, 3.74), v(x, 0, 4.49), 0.044, zinc, 7);
          emitter(v(x, -0.79, 3.22), 5, 7, 0xffdcac, 2);
        }
        for (const x of [0.34, 4.9, l - 4.9, l - 0.34]) {
          B(x - 0.204, -0.22, 0.19, x + 0.204, 0.22, 7.93, clinker);
          B(x - 0.243, -0.26, 0.13, x + 0.243, 0.24, 0.77, coping);
          B(x - 0.243, -0.26, 7.47, x + 0.243, 0.24, 7.77, coping);
        }
        lip(0, l, 0, 6.41, 0.154, coping);
        B(6.52, 2.81, 0.17, l - 6.52, 3.32, 1.13, oak);
        B(6.44, 2.7, 1.13, l - 6.44, 3.44, 1.25, coping);
        B(7.37, 3.49, 1.42, l - 7.37, 3.59, 2.83, charcoal);
        inscription('VARSITY BLUES', 7.77, 3.46, 1.98, l - 15.54, 0.37, cream);
        inscription('VARSITY ARENA', 5.39, -0.08, 4.59, l - 10.78, 0.81, cream);
        pavement(2, -3.42, l - 2, 0.18);
        pavement(l / 2 - 2.29, -19.14, l / 2 + 2.29, -3.42);
      } else if (l > 9) row(0, l, 0, -0.11, 7.94, 4, 2.08, 4.39, 6.91, clinker, coping, false, 3);
      else panel(0, l, 0, -0.11, 7.94, clinker);
      lip(0, l, 0, 7.98, 0.19, coping);
    });
  });
  // Low northern and southern service roofs meet the gabled truss hall.
  B(711.92, 535.59, 7.91, 754.73, 541.96, 8.13, slate);
  B(710.44, 446.68, 7.91, 739.72, 456.69, 8.15, slate);
  B(713.53, 445.76, 7.91, 734.14, 446.69, 8.15, slate);
  for (const y of [456.46, 535.92]) {
    const mid = v(733, y, 14.67);
    const west = v(710.5, y, 7.86),
      east = v(755.5, y, 7.86);
    if (y < 500) tri(west, east, mid, clinker);
    else tri(east, west, mid, clinker);
    for (let j = -5; j <= 5; j++) {
      const x = 733 + j * 2.84;
      B(x - 0.92, y - 0.04, 8.29, x + 0.92, y + 0.04, 13.15 - Math.abs(j) * 0.74, charcoal);
      for (let k = 8.31; k < 13.1 - Math.abs(j) * 0.74; k += 0.24)
        B(x - 0.93, y - 0.12, k, x + 0.93, y + 0.12, k + 0.052, zinc);
    }
  }
  for (const [x, u, h, t] of [
    [710.16, 733, 7.95, 14.67],
    [733, 755.85, 14.67, 7.95],
  ]) {
    const a = v(x, 456.2, h),
      b = v(u, 456.2, t),
      d = Y.scale(80.02);
    face(a, b.sub(a), d, new M(x === 733 ? 0x7c8080 : 0x929394, 0.33));
    for (let j = 0; j <= 86; j++) {
      const p = a.add(d.scale(j / 86));
      rod(p, p.add(b.sub(a)), j % 5 === 0 ? 0.049 : 0.024, slate, 4);
    }
    for (let k = 1; k < 5; k++) {
      const p = mix(a, b, k / 5);
      rod(p, p.add(d), 0.023, zinc, 4);
    }
    quad(b, a, a.sub(Z.scale(0.16)), b.sub(Z.scale(0.16)), slate);
    quad(a.add(d), b.add(d), b.add(d).sub(Z.scale(0.16)), a.add(d).sub(Z.scale(0.16)), slate);
  }
  B(732.73, 456.19, 14.57, 733.27, 536.24, 14.73, zinc);
}
