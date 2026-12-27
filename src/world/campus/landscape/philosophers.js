import { group, M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { groundAt } from '../../../simulation/campus/corridor.js';
import { B, rod, quad, pole, ring } from '../core/geometry.js';
import { Dice, emitter, place, label } from '../buildings/design.js';
import { emergencyPost } from '../streets/callbox.js';
import { waste } from '../streets/equipment.js';
import { ravineLantern } from './garden-gates.js';
import { chips, polar, sedge, tri } from '../buildings/botany.js';
import { theatre } from './philosophers-theatre.js';

// Survey centre lines (34106015, 281324107 and 27765877). Use the actual
// change in width at the lawn fork. Positive offsets point to the west.
const main = [
  [793.81, 258.45],
  [792.51, 264.08],
  [791.62, 267.19],
  [784.37, 275.75],
  [772.22, 319.06],
  [772.78, 327.42],
  [783.37, 371.01],
  [784.19, 395.43],
  [783.36, 402.08],
  [785.83, 436.46],
  [784.43, 447.81],
  [783.19, 458.38],
  [781.24, 464.42],
  [780.64, 471.89],
  [781, 482.83],
  [781.75, 496],
  [785.31, 515.69],
  [790.34, 534.31],
  [798.72, 561.04],
  [799.81, 563.19],
  [802.01, 572.54],
  [802.32, 573.84],
  [803, 586.46],
  [803.14, 588.13],
  [801.66, 595.68],
  [798.44, 604.75],
  [797.08, 607.28],
  [797.07, 611.85],
].map(([x, y]) => new V(x, y, 0));
const law = [
  [785.34, 278.8],
  [792.94, 302.74],
  [796.96, 323.53],
  [799.01, 347.04],
  [797.28, 364.38],
  [794.55, 379.15],
  [786.47, 391.84],
].map(([x, y]) => new V(x, y, 0));
const dark = new M(0x1f2123, 0.295);
const iron = new M(0x373739, 0.36);
const granite = new M(0x9d968e, 0.0214);

function vergeAt(line, y, offset) {
  const j = line.findIndex((p) => p.y >= y);
  const a = line[j - 1],
    b = line[j],
    u = b.sub(a).unit();
  const p = a.add(u.scale((y - a.y) / u.y)).add(Z.cross(u).scale(offset));
  return { p, u: offset > 0 ? u : u.scale(-1) };
}

function paving(line, width, start, stop, seed) {
  const d = new Dice(seed);
  const normal = line.map((p, i) => {
    const u = line[i + 1] ? line[i + 1].sub(p).unit() : p.sub(line[i - 1]).unit();
    const w = i ? p.sub(line[i - 1]).unit() : u;
    const n = Z.cross(u.add(w).unit());
    return n.scale(1 / (n.x * -u.y + n.y * u.x));
  });
  const band = 0.19;
  for (let j = start; j < stop; j++) {
    const a = line[j],
      b = line[j + 1],
      span = b.sub(a),
      length = span.len();
    const point = (s, t, z) =>
      a
        .add(span.scale(t))
        .add(normal[j].scale((1 - t) * s))
        .add(normal[j + 1].scale(t * s))
        .add(Z.scale(z));
    const flag = (s, t, l, r, h, paint) => quad(point(l, s, h), point(l, t, h), point(r, t, h), point(r, s, h), paint);
    const edge = width / 2;
    const rows = Math.round(length / (j >= 24 ? 0.49 : 0.245));
    const joints = Math.round(length / 0.38);
    for (let k = 0; k < joints; k++)
      for (const side of [-1, 1]) {
        const x = side * (edge - band / 2);
        flag(
          (k + 0.009) / joints,
          (k + 0.991) / joints,
          x - band / 2,
          x + band / 2,
          0.18,
          new M(d.tint(0xaaa69f, 0.047), 0.0214),
        );
      }
    for (let k = 0; k < rows; k++) {
      let x = band - edge;
      while (x < edge - band - 0.01) {
        const end = edge - band;
        let r = x + (j >= 24 ? 0.64 : d.pick([0.249, 0.326, 0.397, 0.397, 0.473]));
        if (end - r < 0.145) r = end;
        const stone = d.pick([0x9f9c98, 0xaaa6a0, 0xb1ada5, 0xa8a49f, 0xb9b5ae, 0xa19e99]);
        flag(
          (k + 0.014) / rows,
          (k + 0.986) / rows,
          x + 0.003,
          r - 0.003,
          d.sample(0.176, 0.179),
          new M(d.tint(stone, 0.032), 0.0214),
        );
        x = r;
      }
    }
  }
}

function bench(line, y, offset) {
  const { p, u } = vergeAt(line, y, offset);
  place(p.add(Z.scale(0.166)), u, () => {
    const side = Math.abs(offset) - (line === main ? 1.55 : 1.08);
    B(-1.49, -side, -0.106, 1.49, 0.598, -0.005, granite);
    for (let i = 0; i < 9; i++)
      for (let j = 0; j < 4; j++) {
        const x = -1.485 + 0.33 * i,
          t = -side + (j * (side + 0.59)) / 4;
        B(
          x,
          t,
          -0.007,
          x + 0.324,
          t + (side + 0.59) / 4 - 0.006,
          0.008,
          new M((i + j) % 4 ? 0xaaa49a : 0x9c968a, 0.0214),
        );
      }
    // Bent vertical steel straps follow the seat, back and rolled nose.
    const contour = [
      [-0.294, 0.359],
      [-0.287, 0.424],
      [-0.241, 0.461],
      [-0.075, 0.442],
      [0.107, 0.421],
      [0.181, 0.46],
      [0.321, 0.832],
      [0.341, 0.87],
      [0.38, 0.88],
    ];
    const at = (x, i) => new V(x, ...contour[i]);
    for (let i = 0; i < 30; i++) {
      const a = (i - 15) * 0.069 + 0.009,
        b = a + 0.051;
      for (let j = 1; j < contour.length; j++) {
        quad(at(a, j - 1), at(b, j - 1), at(b, j), at(a, j), i % 7 ? dark : iron);
        const t = new V(0, 0.009, -0.01);
        quad(at(b, j - 1), at(b, j - 1).add(t), at(b, j).add(t), at(b, j), iron);
      }
    }
    for (const [t, z] of [
      [-0.241, 0.427],
      [0.11, 0.402],
      [0.359, 0.845],
    ])
      B(-1.037, t - 0.016, z - 0.016, 1.037, t + 0.016, z + 0.016, dark);
    for (const x of [-1.054, 1.054]) {
      for (let j = 1; j < contour.length; j++) rod(at(x, j - 1), at(x, j), 0.022, dark, 6);
      for (const t of [-0.201, 0.161]) {
        B(x - 0.025, t - 0.023, 0, x + 0.025, t + 0.023, 0.455, iron);
        B(x - 0.06, t - 0.054, 0.009, x + 0.06, t + 0.054, 0.029, dark);
      }
      rod(new V(x, -0.23, 0.45), new V(x, -0.23, 0.637), 0.019, iron);
      rod(new V(x, -0.23, 0.637), new V(x, 0.249, 0.637), 0.022, dark);
    }
    B(-0.157, 0.291, 0.803, 0.157, 0.323, 0.867, new M(0x98794d, 0.38));
  });
}

function lamp(line, y, offset) {
  const { p } = vergeAt(line, y, offset);
  const base = p.add(Z.scale(groundAt(p.x, p.y)));
  const at = (h) => base.add(Z.scale(h));
  pole(p.x, p.y, base.z - 0.054, base.z + 0.082, 0.258, granite, 12);
  rod(at(0.076), at(0.45), 0.149, dark, 10, 0.106);
  rod(at(0.45), at(0.68), 0.107, iron, 10, 0.074);
  rod(at(0.66), at(3.34), 0.072, dark, 10, 0.044);
  for (const [z, r] of [
    [0.094, 0.165],
    [0.163, 0.15],
    [0.417, 0.126],
    [0.644, 0.093],
    [0.708, 0.089],
    [3.17, 0.067],
    [3.27, 0.092],
  ])
    rod(at(z), at(z + 0.042), r, iron, 10);
  ravineLantern(at(3.31), 1.18);
  emitter(at(3.624), 12.6, 37, 0xffdaac, 4);
}

function amenities(line, benches, lights) {
  for (const [y, side] of benches) bench(line, y, side);
  for (const [y, side] of lights) lamp(line, y, side);
}

export function philosophers() {
  group("Philosopher's Walk / Bennett fork and law garden paving");
  paving(main, 3.09, 0, 7, 171041);
  paving(law, 2.14, 0, law.length - 1, 171036);
  amenities(
    main,
    [
      [270.5, 2.11],
      [299.8, 2.14],
      [308.3, 2.1],
      [355.6, 2.13],
      [365.8, -2.11],
      [386.8, -2.13],
    ],
    [
      [271.7, -1.99],
      [294.5, 1.94],
      [314.2, -1.94],
      [338.3, 1.94],
      [362.3, 1.93],
      [389.2, 1.94],
    ],
  );
  amenities(
    law,
    [
      [299.1, -1.66],
      [319.4, -1.67],
      [371.3, 1.64],
    ],
    [
      [285.4, -1.48],
      [303.6, -1.54],
      [329.4, -1.47],
      [367.8, -1.53],
    ],
  );
  waste(801.46, 342.98, 0.105, -Math.PI / 2);
  const d = new Dice(534171);
  for (const [x, y] of [
    [787.8, 278.2],
    [783.8, 287.2],
    [787.2, 295.2],
    [798.1, 300.5],
    [791, 311.6],
    [798.1, 314.3],
    [792.5, 323.8],
    [795.5, 332.4],
  ]) {
    const p = new V(x, y, groundAt(x, y) + 0.018);
    // New mulch at the May lawn trees, with a broken perimeter at the turf.
    if (p.z > 0.14) continue;
    let prev = p.add(X.scale(0.94));
    for (let j = 1; j <= 29; j++) {
      const a = (j * 2 * Math.PI) / 29;
      const next = p.add(polar(a).scale(j === 29 ? 0.94 : d.sample(0.82, 1)));
      tri(p, prev, next, new M(d.tint(0x865838, 0.072), 0.0217));
      for (let k = 0; k < 4; k++)
        chips(p.add(polar(d.sample(a - 0.21, a)).scale(d.sample(0.29, 0.93))).add(Z.scale(0.004)), d, 1.6);
      if (j % 3 === 1) sedge(next, d, 0.099, 0.119, 7, true);
      prev = next;
    }
  }
  group("Philosopher's Walk / tree walk to the museum");
  paving(main, 3.09, 7, main.length - 1, 53540);
  amenities(
    main,
    [
      [407.72, -2.08],
      [438.8, 2.12],
      [439, -2.12],
      [454.3, 2.17],
      [461.6, -2.17],
      [484.4, 2.08],
      [493.2, -2.06],
      [503.6, 2.1],
      [515.1, -2.13],
      [538.5, -2.09],
      [547.5, 2.13],
      [558.3, -2.08],
      [581, -2.12],
      [590.9, 2.1],
    ],
    [
      [408.01, 2.13],
      [428.4, -1.94],
      [453.5, -1.94],
      [469, 1.93],
      [491.1, -2.0],
      [512.3, 1.96],
      [532.7, -1.98],
      [554.6, -1.98],
      [574.4, 1.95],
      [594.4, -1.95],
    ],
  );
  waste(782.74, 433.63, 0.113, 1.5);
  waste(796.13, 545.09, 0.114, -1.88);
  emergencyPost(788.04, 508.82);
  // The small smoke-free notice sits off the axis of the northern landing.
  place(new V(795.91, 607.48, 0.181), X.scale(-1), () => {
    B(-0.166, -0.16, -0.092, 0.166, 0.16, 0.323, granite);
    B(-0.022, -0.023, 0.28, 0.022, 0.023, 2.04, iron);
    B(-0.246, -0.052, 1.329, 0.246, -0.024, 2.11, new M(0xe9e6db, 0.23));
    label('Welcome', new V(0, -0.053, 1.891), X, 0.336, 0.082, 0.002, dark);
    for (const s of [-1, 1]) {
      const p = new V(0.114 * s, -0.057, 1.529);
      ring(p, X, Z, 0.088, 0.009, new M(0xb22c28), 16);
      B(p.x - 0.055, -0.062, 1.509, p.x + 0.047, -0.052, 1.527, dark);
      const u = new V(0.061, 0, -0.061);
      rod(p.sub(u), p.add(u), 0.009, new M(0xb22c28), 6);
      for (let i = 0; i < (s > 0 ? 1 : 3); i++)
        rod(p.add(new V(0.042 - i * 0.017, 0, 0.003)), p.add(new V(0.033 - i * 0.017, 0, 0.034)), 0.004, iron, 4);
    }
  });
  theatre();
}
