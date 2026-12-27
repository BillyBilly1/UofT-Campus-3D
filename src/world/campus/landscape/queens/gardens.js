import { Tree } from '../grove.js';
import { prototype, sedge, polar, tri } from '../../buildings/botany.js';
import { M, B, v, Z, quad, Dice, tau, rod, block, soil } from './grounds.js';
import { fountain } from './plan.js';

// Beds read from the 2024 roof survey and May 17 #165 (1278–1314 s).
// The hard rectangular cuts alternate around the breaks in the axial walk.
export const parterres = [
  [-202.1, -188.21],
  [-227.52, -211.58],
  [-254.24, -239.11],
  [-277.03, -261.78],
];
export function bedAxis(y) {
  return 940.17 - (y + 180) * 0.012;
}
export function beds() {
  for (const side of [-1, 1])
    for (const [a, b] of parterres) {
      const x = bedAxis((a + b) / 2);
      B(x + side * 2.884, a, 0.066, x + side * 9.68, b, 0.143, soil);
      const parts = [
        [5.9, a + 0.38, b - 0.38, 1.47],
        [8.42, a + 0.24, a + 2.28, 1.81],
        [8.42, b - 2.54, b - 0.22, 1.81],
      ];
      for (const [d, y, u, width] of parts) {
        const p = x + side * d;
        B(p - width * 0.436, y, 0.142, p + width * 0.436, u, 0.883, new M(0x394c22, 0.0217));
        block(p - width * 0.431, y, p + width * 0.431, u);
      }
    }
}
function bloom(fine, index) {
  const d = new Dice(1332 + 17 * index);
  const petals = [0xb5322d, 0xf4bd32, 0xe7dabe, 0xe58321, 0xb45a92, 0xedbb29];
  const m = new M(petals[index]);
  for (let j = 0; j < 6; j++) {
    const p = polar(j * 2.4).scale(d.sample(0.08, 0.311));
    const h = d.sample(0.228, 0.479),
      c = p.add(Z.scale(h)).add(polar(j).scale(0.05));
    const green = new M(d.pick([0x506836, 0x657e37, 0x51702f]));
    if (fine) rod(p, c, 0.006, green, 3, 0.004);
    for (let k = 0; k < (fine ? 6 : 3); k++) {
      const t = polar(k * 2.4 + j),
        s = Z.cross(t).scale(0.041),
        b = p.add(t.scale(0.103)).add(Z.scale(h * 0.393)),
        q = b.add(t.scale(0.081)).add(Z.scale(h * 0.347));
      quad(p, b.sub(s), q, b.add(s), green);
      if (fine) quad(p, b.add(s), q, b.sub(s), green);
    }
    if (fine) {
      const flower = index === 5;
      for (let k = 0; k < 6; k++) {
        const t = polar((tau * k) / 6 + j),
          a = Z.cross(t).scale(0.025),
          b = c.add(t.scale(0.042)).add(Z.scale(flower ? 0.016 : 0.039)),
          e = b.add(t.scale(flower ? 0.051 : 0.007)).add(Z.scale(flower ? -0.019 : 0.041));
        quad(c, b.sub(a), e, b.add(a), m);
        quad(c, b.add(a), e, b.sub(a), m);
      }
    } else {
      for (let a of [0, 1.57]) {
        const u = polar(a).scale(0.064);
        tri(c.add(u), c.add(Z.scale(0.083)), c.sub(u), m);
        tri(c.sub(u), c.add(Z.scale(0.083)), c.add(u), m);
      }
    }
  }
}
function yew(fine, index) {
  const d = new Dice(20291 + index);
  const m = [0x324820, 0x526528, 0x3e5224, 0x647737, 0x50662e];
  for (let i = 0; i < (fine ? 97 : 23); i++) {
    const t = i * 2.39996,
      u = polar(t),
      w = Z.cross(u),
      p = u.scale(0.421 + d.sample(-0.084, 0.075)).add(Z.scale(d.sample(0.11, 0.932)));
    const q = i % 4 ? p : v(d.sample(-0.37, 0.37), d.sample(-0.38, 0.38), 0.962);
    const b = q.add(u.scale(fine ? 0.161 : 0.215)).add(Z.scale(0.123)),
      s = w.scale(fine ? 0.146 : 0.27);
    const mat = new M(d.pick(m));
    quad(q.sub(s), q.sub(Z.scale(0.174)), q.add(s), b, mat);
    quad(q.add(s), q.sub(Z.scale(0.174)), q.sub(s), b, mat);
  }
}
export function parkFlowers(g) {
  const d = new Dice(201548);
  const flowers = Array.from({ length: 6 }, (_, i) => prototype(g, (fine) => bloom(fine, i)));
  const shrubs = Array.from({ length: 3 }, (_, i) => prototype(g, (fine) => yew(fine, i)));
  const add = (model, x, y, z, w, h, r = 17) =>
    g.placements.push(new Tree(model, v(x, y, z), d.sample(0, tau), w, h, r));
  for (const s of [-1, 1]) {
    for (const [a, b] of parterres) {
      const x = bedAxis((a + b) / 2);
      for (let j = a + 0.37; j < b; j += 0.586) {
        for (const k of [-0.46, 0.46]) add(d.pick(shrubs), x + s * (5.9 + k), j, 0.121, 0.932, d.sample(1.019, 1.183));
        const cap = j < a + 2.34 || j > b - 2.35;
        if (cap)
          for (let i = 0; i < 4; i++)
            add(d.pick(shrubs), x + s * (6.85 + i * 0.74), j, 0.121, 0.967, d.sample(0.946, 1.118));
        const kind = d.pick([0, 1, 2, 3, 4]);
        for (let k of cap ? [4.17] : [4.17, 7.34, 8.07, 8.8, 9.53]) {
          add(
            flowers[k === 4.17 ? kind : d.pick([0, 0, 1, 2, 4])],
            x + s * k + d.sample(-0.14, 0.14),
            j + d.sample(-0.24, 0.21),
            0.135,
            1.14,
            d.sample(0.77, 1.28),
            14,
          );
        }
      }
    }
    for (let i = 0; i < 81; i++) {
      const a = (s < 0 ? 0 : Math.PI) + d.sample(0.327, 2.771),
        r = d.sample(6.54, 8.5);
      add(
        flowers[d.pick([5, 5, 5, 1, 3])],
        fountain[0] + r * Math.cos(a),
        fountain[1] + r * Math.sin(a),
        0.39,
        1.32,
        d.sample(0.72, 1.29),
      );
    }
  }
  // Wide perennial drifts in front of the clipped hedges as seen on
  // the Assembly's south walk. The yellow and pink heads clear the leaves.
  for (const s of [-1, 1])
    for (const [a, b] of parterres) {
      for (let i = 0; i < 24; i++) {
        const t = a + 0.317 + ((b - a - 0.6) * i) / 23,
          x = bedAxis(t);
        const k = (Math.floor((t + 286) / 3.89) + (s > 0 ? 2 : 0)) % 4;
        for (const r of [3.18, 3.774, 4.599]) {
          const j = d.pick(
            [
              [1, 1, 3],
              [4, 4, 2],
              [5, 5, 1],
              [3, 4, 2],
            ][k],
          );
          add(
            flowers[j],
            x + s * r + d.sample(-0.135, 0.15),
            t + d.sample(-0.17, 0.18),
            0.151,
            1.237,
            d.sample(1.23, 1.788),
            20,
          );
        }
      }
    }
  for (const s of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const x = 939.53 + s * (2.66 + i * 4.57);
      add(flowers[d.pick([0, 1, 2, 4])], x, -157.05, 1.181, 1.24, 1.226);
    }
  // Shade-tolerant underplanting beyond the oval's gravel shoulder.
  for (const [x, y] of [
    [914, 119],
    [900.91, 145.3],
    [912.3, 160.31],
    [921.6, 174.6],
    [959.3, 107.44],
    [967.91, 121.5],
    [969.33, 149.2],
    [968.91, 166.33],
    [918.1, 203.92],
    [887.6, 222.44],
    [952.8, 202.4],
  ]) {
    for (let j = 0; j < 12; j++) {
      const angle = j * 2.411,
        r = Math.sqrt(j) * 0.672;
      add(
        d.pick(shrubs),
        x + Math.cos(angle) * r,
        y + Math.sin(angle) * r * 0.614,
        0.09,
        d.sample(0.63, 1.327),
        d.sample(0.31, 1.02),
      );
    }
  }
  for (const [x, y] of [
    [855.02, -75.2],
    [856.23, -85.21],
  ]) {
    for (let j = 0; j < 36; j++) {
      const a = (tau * j) / 36,
        r = 2.88 + d.sample(-0.41, 0.53);
      add(flowers[d.pick([0, 2, 4])], x + r * Math.cos(a) * 0.73, y + r * Math.sin(a), 0.24, 1.17, 1.06);
    }
  }
}
