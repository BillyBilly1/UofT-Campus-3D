// Hoskin in bloom. Two fork patterns on opposite sides of the walk. The
// twig positions and the gaps in the crown are shared by the two LODs.
import { M, v, Z, rod, Dice, tau } from './stone.js';
import { scene } from '../../../../engine/geometry/context.js';
import { blendColour } from '../../../../modeling/cast/campus/portrait.js';
import { tri, polar } from '../botany.js';

const bark = new M(0x51473f, -0.75);
const twig = new M(0x493632, -0.75);
const blush = [
  0xbc6883, 0xe3a6bb, 0xc97098, 0xf2d5de, 0xe8c4d8, 0xa65677, 0xca90a0, 0xae5975, 0xd386af, 0xad7297, 0xb9788f,
].map((c) => new M(c, -0.76));
const leaf = [0x58612e, 0x753e32, 0x7e8145].map((c) => new M(c, -0.76));

// Curled, joined petals with a dark calyx at the base. A shallow cup and
// a shared normal along each petal edge avoid the gaps and sharp points
// of separate triangular fans. Use the existing two-sided foliage path.
function petalCup(p, e, t, back, span, m, dye, variation, fine) {
  const n = 2 * m;
  const flower = Array.from({ length: n }, (_, j) => {
    const theta = (j * tau) / n + variation.sample(-0.078, 0.078);
    const ray = e.scale(Math.cos(theta)).add(t.scale(Math.sin(theta)));
    const crest = (j & 1) === 0;
    const r = span * (crest ? variation.sample(0.912, 1.064) : variation.sample(0.673, 0.806));
    const h = r * (crest ? variation.sample(0.221, 0.513) : variation.sample(0.165, 0.287));
    return {
      p: p.add(ray.scale(r)).add(back.scale(h)),
      n: back.sub(ray.scale(crest ? 0.398 : 0.166)).unit(),
      c: blendColour(dye.col, crest ? 0xffedea : 0xc26e88, variation.sample(0.114, 0.359)),
    };
  });
  const core = blendColour(dye.col, 0x9a3153, variation.sample(0.331, 0.616));
  const add = (q, u, w) => scene.v.put(q.p, q.n, u, w, q.c, 0, dye.g, scene.joint);
  if (!fine) {
    for (let j = 2; j < n - 2; j += 2) {
      add(flower[0], 0, 0);
      add(flower[j], 1, 0);
      add(flower[j + 2], 1, 1);
    }
    return;
  }
  for (let j = 0; j < n; j++) {
    scene.v.put(p, back, 0.5, 0.5, core, 0, dye.g, scene.joint);
    for (const k of [j, (j + 1) % n])
      add(flower[k], (Math.cos((k * tau) / n) + 1) * 0.5, (Math.sin((k * tau) / n) + 1) * 0.5);
  }
}

function spray(p, angle, r, seed, fine) {
  const d = new Dice(seed);
  // A separate stream for edge curl keeps the same calyces on the two LODs.
  const shape = new Dice(seed * 113 + 657);
  for (let i = 0; i < 5; i++) {
    const a = angle + i * 2.4;
    const u = polar(a),
      t = Z.cross(u);
    const center = p.add(u.scale(r * d.sample(0.195, 0.867))).add(Z.scale(r * d.sample(-0.649, 0.667)));
    const radius = r * d.sample(0.279, 0.456);
    const col = d.pick(blush);
    const tilt = d.sample(-0.946, 0.941);
    const e = u.scale((i % 3 === 0 ? -1 : 1) * Math.sqrt(1 - tilt * tilt)).add(Z.scale(tilt));
    const back = e.cross(t);
    petalCup(center, e, t, back, radius, i === 2 || i === 4 ? 4 : 5, col, shape, fine);
    if (!fine) continue;
    const axis = center.sub(p).unit();
    const fibre = t.scale(0.0035);
    tri(p.sub(fibre), p.add(fibre), center, twig);
    if (i === 1 || i === 3) {
      const length = shape.sample(0.063, 0.114);
      const v0 = p.add(center.sub(p).scale(0.326));
      const tip = v0.add(axis.scale(length)).add(Z.scale(shape.sample(-0.044, 0.037)));
      const rib = v0.add(tip.sub(v0).scale(0.494)).add(Z.scale(0.011));
      for (const s of [-1, 1]) {
        const edge = rib.add(t.scale(s * length * 0.217)).sub(Z.scale(0.008));
        const tint = shape.pick(leaf);
        tri(v0, edge, rib, tint);
        tri(rib, edge, tip, tint);
      }
    }
  }
}

export function blossom(seed, fine) {
  const d = new Dice(seed);
  const fringe = new Dice(seed + 174);
  const lateral = new Dice(seed + 9283);
  const lean = seed === 8121 ? -1 : 1;
  const trunk = [
    v(0, 0, -0.055),
    v(-0.023 * lean, -0.066, 0.714),
    v(0.084 * lean, -0.073, 1.297),
    v(0.193 * lean, 0.052, 1.794),
    v(0.109 * lean, 0.178, 2.306),
  ];
  for (let j = 1; j < trunk.length; j++)
    rod(trunk[j - 1], trunk[j], 0.169 - 0.022 * j, bark, fine ? 9 : 6, 0.147 - 0.022 * j);
  if (fine) {
    // Rounded, uneven root flare. The heel of each root disappears
    // below the steeper side of the bank, even when the tree is rotated.
    const cut = new Dice(seed + 3006);
    const lobe = Array.from({ length: 7 }, (_, i) => [
      (tau * i) / 7 + cut.sample(-0.169, 0.167),
      cut.sample(0.178, 0.37),
    ]);
    const heel = (a, t) => {
      let r = 0.132 + 0.017 * (1 - t);
      for (const [b, w] of lobe) {
        const c = Math.max(0, Math.cos(a - b));
        r += w * (1 - t) ** 3.2 * c ** 41;
      }
      return polar(a)
        .scale(r)
        .add(v(-0.018 * lean * t, -0.035 * t, 0.48 * t - 0.111));
    };
    for (let i = 0; i < 42; i++) {
      const a = (tau * i) / 42,
        b = (tau * (i + 1)) / 42;
      for (let k = 0; k < 6; k++) {
        const t = k / 6,
          u = (k + 1) / 6;
        const m = k < 2 ? twig : bark;
        tri(heel(a, t), heel(b, t), heel(b, u), m);
        tri(heel(a, t), heel(b, u), heel(a, u), m);
      }
    }
  }
  // Furrows, lichens, and the occasional sawn stub on the older trunk.
  // Only draw the raised strips at walking distance.
  if (fine) {
    const ridges = new Dice(seed * 5687);
    const barkColours = [0x403b35, 0x6c6458, 0x554e4a, 0x695d4f].map((c) => new M(c, -0.75));
    for (let j = 1; j < trunk.length; j++) {
      const low = trunk[j - 1],
        high = trunk[j],
        axis = high.sub(low);
      for (let i = 0; i < 21; i++) {
        const a = (tau * i) / 21;
        const at = (t, b) => low.add(axis.scale(t)).add(polar(b).scale(0.167 - 0.022 * (j + t)));
        const t = ridges.sample(0, 0.85);
        rod(
          at(t, a),
          at(t + ridges.sample(0.047, 0.248), a + ridges.sample(-0.091, 0.089)),
          ridges.sample(0.004, 0.012),
          ridges.pick(barkColours),
          4,
          0.003,
        );
      }
    }
    for (let j = 0; j < 3; j++) {
      const a = 1.21 + j * 2.41;
      const p = trunk[2].add(Z.scale(j * 0.167));
      const q = p.add(polar(a).scale(0.164)).add(Z.scale(0.133 + j * 0.022));
      rod(p, q, 0.069, bark, 8, 0.044);
      rod(q, q.add(polar(a).scale(0.008)), 0.038, barkColours[1], 7);
    }
  }
  for (let i = 0; i < 10; i++) {
    const a = i * 2.4 + d.sample(-0.29, 0.29);
    const dir = polar(a);
    const origin = trunk[i === 0 ? 2 : i < 7 ? 3 : 4];
    const reach = d.sample(1.91, 2.893) * (i < 7 ? 1 : 0.765);
    const up = d.sample(0.661, 1.105) + i * 0.042;
    const mid = origin.add(dir.scale(reach * 0.342)).add(Z.scale(up * 0.65));
    const fork = mid
      .add(polar(a + d.sample(-0.731, 0.633)).scale(reach * 0.425))
      .add(Z.scale(up * d.sample(0.082, 0.433)));
    const joint = origin
      .add(mid.sub(origin).scale(0.309))
      .add(Z.cross(dir).scale(d.sample(-0.125, 0.121)))
      .add(Z.scale(d.sample(-0.147, 0.123)));
    rod(origin, joint, 0.061, bark, 7, 0.048);
    rod(joint, mid, 0.05, bark, 6, 0.039);
    const elbow = mid
      .add(fork.sub(mid).scale(0.38))
      .add(Z.cross(dir).scale(d.sample(-0.157, 0.191)))
      .add(Z.scale(d.sample(-0.12, 0.108)));
    rod(mid, elbow, 0.041, bark, 5, 0.027);
    rod(elbow, fork, 0.029, bark, 5, 0.02);
    for (let j = -2; j <= 2; j++) {
      const root = Math.abs(j) === 2 ? mid : j === 1 ? elbow : fork;
      const theta = a + j * 0.69;
      // Two long terminal branches on the older tree bend under the
      // weight of the blossom. The shorter side shoots still reach up.
      const reach = d.sample(0.38, 1.12);
      const droop = seed === 8121 && i === 9 ? (j === 0 ? 0.623 : Math.abs(j) === 1 ? 0.166 : 0) : 0;
      const q = root.add(polar(theta).scale(reach)).add(Z.scale(d.sample(-0.116, 0.641) - droop));
      rod(root, q, 0.019, twig, 4, 0.008);
      // A second short flowering stem hangs in the gap between forks.
      // It shares the older wood, leaving the main trunk visible.
      if (j !== 0 || i % 2 === 1) {
        const k = mid.add(elbow.sub(mid).scale(lateral.sample(0.074, 0.982)));
        const a = theta + lateral.sample(-0.901, 0.953);
        const end = k.add(polar(a).scale(lateral.sample(0.46, 0.96))).add(Z.scale(lateral.sample(-0.357, 0.351)));
        const bend = k.add(end.sub(k).scale(0.477)).add(Z.scale(0.191));
        rod(k, bend, 0.012, twig, 4, 0.008);
        rod(bend, end, 0.009, twig, 3, 0.003);
        for (let m = 0; m < 7; m++) {
          const p = bend.add(end.sub(bend).scale(0.182 * m - 0.074));
          spray(p, a, lateral.sample(0.137, 0.197), lateral.next(), fine);
        }
      }
      // Pendant spurs on older lateral wood soften the lower edge of
      // the canopy. Their own stream preserves the forks in both LODs.
      if (j !== 0) {
        const tip = q
          .add(polar(theta + fringe.sample(-0.74, 0.76)).scale(fringe.sample(0.126, 0.421)))
          .add(Z.scale(fringe.sample(-0.515, -0.101)));
        const knee = q.add(tip.sub(q).scale(0.543)).add(Z.scale(0.117));
        rod(q, knee, 0.012, twig, 4, 0.008);
        rod(knee, tip, 0.009, twig, 3, 0.004);
        for (let m = 0; m < 5; m++) {
          const c = knee.add(tip.sub(knee).scale(m * 0.313 - 0.264));
          spray(c, theta, fringe.sample(0.134, 0.209), fringe.next(), fine);
        }
      }
      for (let k = 0; k < 6; k++) {
        const b = theta + (k % 2 ? 1 : -1) * d.sample(0.141, 1.41);
        const start = root.add(q.sub(root).scale(0.21 + 0.15 * k));
        const end = start
          .add(polar(b).scale(d.sample(0.178, 0.443)))
          .add(Z.scale(d.sample(0.087, 0.496) - droop * 0.19));
        rod(start, end, 0.009, twig, 3, 0.003);
        for (let n = 0; n < 3; n++) {
          const c = start.add(end.sub(start).scale(0.434 + 0.281 * n));
          spray(c, b, d.sample(0.127, 0.183), d.next(), fine);
        }
      }
    }
  }
}

// A clipped yew. Foundation planting runs in short groups with gaps at
// entrances. A shaded inner crown keeps the hedge solid between sprigs.
export function yew(fine) {
  const d = new Dice(94135);
  const shades = [0x2b421d, 0x385522, 0x4c6d20, 0x62832b, 0x82a536, 0x9ab642].map((c) => new M(c, -0.76));
  const count = fine ? 18 : 13;
  const profile = [
    [0.298, 0.051],
    [0.466, 0.204],
    [0.473, 0.462],
    [0.458, 0.619],
    [0.381, 0.793],
    [0.216, 0.866],
  ];
  let previous;
  for (const [r, z] of profile) {
    const ring = Array.from({ length: count }, (_, j) =>
      polar((j * tau) / count)
        .scale(r * d.sample(0.94, 1.046))
        .add(Z.scale(z + d.sample(-0.024, 0.024))),
    );
    for (let j = 0; j < count; j++) {
      const k = (j + 1) % count;
      if (previous) {
        tri(previous[j], previous[k], ring[k], shades[z < 0.4 ? 0 : 1]);
        tri(previous[j], ring[k], ring[j], shades[z < 0.4 ? 0 : 2]);
      }
    }
    previous = ring;
  }
  for (let j = 0; j < count; j++) tri(previous[j], previous[(j + 1) % count], Z.scale(0.941), shades[3]);
  for (let i = 0, n = fine ? 529 : 226; i < n; i++) {
    const a = i * 2.4;
    const z = d.sample(0.106, 1.21);
    const r =
      (z < 0.845 ? 0.53 + Math.sin(z * 3.76) * 0.071 : 0.527 * Math.sqrt((1.215 - z) / 0.37)) *
      d.sample(0.927, 1.146);
    const u = polar(a),
      w = Z.cross(u);
    const p = u.scale(r).add(Z.scale(z > 0.845 ? 0.844 + (z - 0.845) * 0.266 : z));
    const radius = fine ? 0.062 : 0.084;
    for (let k = 0; k < (fine ? 3 : 2); k++) {
      const c = d.pick(z < 0.38 ? [0, 1, 2] : z > 0.837 ? [2, 3, 4, 5] : [1, 2, 3, 4]);
      const tip = p
        .add(u.scale(radius * d.sample(0.71, 1.73)))
        .add(w.scale((k - 1) * radius * 1.34))
        .add(Z.scale(radius * d.sample(0.32, 1.49)));
      const mid = w.scale(radius * 0.66);
      // Fold each spray outward. At the rounded top its face rotates
      // towards the sky. At the base the dark underside is exposed.
      const side = p.add(mid),
        bottom = p.sub(mid);
      const crest = p.add(u.scale(radius * 0.411)).add(Z.scale(radius * 0.238));
      if (z <= 0.845) {
        tri(bottom, side, tip, shades[c]);
        if (fine) tri(bottom, tip, crest, shades[Math.max(0, c - 1)]);
      } else {
        tri(side, bottom, tip, shades[c]);
        if (fine) tri(crest, tip, bottom, shades[Math.min(5, c + 1)]);
      }
    }
  }
}

// The border below the retaining wall is planted in separated clumps.
// White-edged strap leaves arch out of a much darker green heart.
export function border(fine, seed) {
  const d = new Dice(seed);
  const green = [0x45682b, 0x718835, 0x97a749, 0x668631, 0xa3ac50].map((c) => new M(c, -0.76));
  const cream = new M(0xd8d694, -0.76);
  const stripe = seed % 3 === 1;
  for (let j = 0; j < (fine ? 77 : 31); j++) {
    const u = polar(j * 2.4),
      w = Z.cross(u);
    const r = d.sample(0.06, 0.299);
    const a = u.scale(r * 0.186).add(Z.scale(-0.047)),
      h = 0.309 - r * 0.579 + d.sample(0, 0.059);
    const tip = u.scale(r).add(Z.scale(h * 0.67));
    const width = d.sample(0.008, 0.018) * (fine ? 1 : 1.76),
      m = d.pick(green);
    let l = a.sub(w.scale(width)),
      k = a.add(w.scale(width));
    for (let i = 1, n = fine ? 4 : 2; i <= n; i++) {
      const t = i / n;
      const p = a.add(tip.sub(a).scale(t * t)).add(Z.scale(4 * t * (1 - t) * h * 0.814));
      const b = p.sub(w.scale(width * (1 - 0.81 * t * t))),
        c = p.add(w.scale(width * (1 - 0.81 * t * t)));
      const edge = stripe && j % 3 === 1 ? cream : m;
      tri(l, k, c, m);
      tri(l, c, b, edge);
      if (i > n / 2 || !fine) {
        tri(l, c, k, m);
        tri(l, b, c, edge);
      }
      l = b;
      k = c;
    }
  }
}
// The grass follows two different grades at the stone wall. Bundle
// blades and the few flower heads into three small reusable instances.
export function springGrass(kind, fine) {
  const d = new Dice(19771 + kind * 603);
  const green = [0x59792a, 0x819a37, 0x8daa3c, 0x6c8830, 0x96a14d].map((c) => new M(c, -0.76));
  for (let j = 0; j < (fine ? 24 : 6); j++) {
    const a = j * 2.4;
    const dir = polar(a),
      w = Z.cross(dir).scale(fine ? 0.008 : 0.013);
    const foot = dir.scale(d.sample(0.03, 0.143));
    const h = d.sample(0.059, 0.117);
    const tip = foot.add(dir.scale(d.sample(0.024, 0.093))).add(Z.scale(h));
    tri(foot.sub(w), foot.add(w), tip, d.pick(green));
  }
  if (!kind) return;
  const bloom = (kind === 1 ? [0xe8b823, 0xfde043, 0xf5cb18] : [0xfffae9, 0xfff2d8, 0xe9efed]).map(
    (c) => new M(c, 0.152),
  );
  for (let j = 0; j < (kind === 1 ? 4 : 3); j++) {
    const p = polar(j * 2.4).scale(0.099);
    const top = p
      .add(polar(j * 2.4 + 1.486).scale(0.069))
      .add(Z.scale(d.sample(0.114, 0.159) * (kind === 1 ? 1 : 1.41)));
    if (fine) rod(p, top, 0.0032, green[0], 3, 0.002);
    const n = fine ? 11 : 5;
    for (let k = 0; k < n; k++) {
      const axis = polar((tau * k) / n);
      const q = top.add(axis.scale(fine ? 0.037 : 0.046)).add(Z.scale(0.023 + (k % 2) * 0.009));
      const half = Z.cross(axis).scale(fine ? 0.013 : 0.027);
      tri(top, q.sub(half), q.add(half), bloom[k % 3]);
      if (fine) tri(top, q.add(half), top.add(Z.scale(0.019)), bloom[(k + 1) % 3]);
    }
  }
}
