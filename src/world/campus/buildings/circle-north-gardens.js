// #171, 773–857 s. The pale spring flowers follow the curved verge
// rather than the front wall. The low burgundy and gold bushes frame
// the stone stair. ERA image 2 also shows yellow planting along the bank.
import { M, block, scene } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, face, rod, pole } from '../core/geometry.js';
import { Tree } from '../landscape/grove.js';
import { Dice, place } from './design.js';
import { prototype, polar, hosta, sedge, softscapeBloom, tri } from './botany.js';
import { senateGrade } from '../../../simulation/campus/circle-north.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';

const pi = Math.PI;
function planting(i, fine) {
  const d = new Dice(1718073 + i);
  const size = d.sample(0.815, 1.119);
  if (i % 3 === 0 || i >= 4) hosta(new V(), d, size, fine, i % 4);
  for (let j = 0; j < (fine ? 4 : 2); j++) {
    const p = polar(i + 2.39996 * j).scale(d.sample(0.023, 0.189));
    sedge(p, d, 0.178, d.sample(0.2, 0.351), fine ? 15 : 6, fine);
  }
  if (i % 3 !== 1 || i > 3) {
    const yellow = i > 3;
    for (let j = 0; j < (fine ? 6 : 4); j++) {
      const root = polar(i + j * 2.397).scale(d.sample(0.079, 0.224));
      softscapeBloom(root, d, d.sample(0.674, 1.184), fine, yellow ? 0xf0b537 : 0xe1d7b6);
      // Broader yellow daylilies stay visible across Tower Road.
      if (yellow) {
        const head = root.add(polar(2.21 * j).scale(0.097)).add(Z.scale(d.sample(0.314, 0.522)));
        rod(root, head, 0.004, new M(0x425a27, -0.69), 4);
        for (let k = 0; k < 6; k++) {
          const u = polar((k * pi) / 3 + i),
            w = Z.cross(u).scale(0.018);
          const mid = head.add(u.scale(0.042)).add(Z.scale(0.037));
          quad(
            head,
            mid.sub(w),
            head.add(u.scale(0.071)).add(Z.scale(0.034)),
            mid.add(w),
            new M(d.tint(0xedb32e, 0.109), 0.17),
          );
        }
      }
    }
  }
}

// Low shrubs built around a visible forked branch structure. Hold the
// outer silhouette when moving between the two campus foliage levels.
function bush(i, fine) {
  const bark = new M(0x45332b, 0.202),
    d = new Dice(77180612 + i);
  const colors = [0x6b2137, 0x9c8b28, 0x395522];
  const leaf = (p, theta, s, ink) => {
    const dir = polar(theta).scale(s),
      across = Z.cross(dir).scale(0.392);
    const tip = p.add(dir).add(Z.scale(d.sample(-0.51, 0.25) * s));
    const mid = tip
      .add(p)
      .scale(0.5)
      .add(Z.scale(0.126 * s));
    quad(p, mid.sub(across), tip, mid.add(across), new M(ink, -0.76));
  };
  const phase = d.sample(0, 2 * pi);
  for (let j = 0; j < 19; j++) {
    const angle = j * 2.39996 + phase,
      direction = polar(angle);
    const p = new V(0, 0, 0.013);
    const mid = direction.scale(d.sample(0.047, 0.179)).add(Z.scale(d.sample(0.23, 0.429)));
    const centre = direction
      .scale(Math.sqrt(j / 19) * 0.835)
      .add(Z.scale(1.354 - (0.743 * j) / 19 + d.sample(-0.159, 0.247)));
    rod(p, mid, 0.025, bark, 5, 0.018);
    rod(mid, centre, 0.019, bark, 4, 0.009);
    const cluster = new Dice(84192 + i * 577 + j * 33);
    for (let k = 0; k < (fine ? 82 : 18); k++) {
      const a = k * 2.39996 + j,
        r = 0.341 * Math.sqrt(cluster.sample());
      const z = cluster.sample(-0.303, 0.319) * Math.sqrt(Math.max(0, 1 - (r * r) / 0.127));
      const q = centre.add(polar(a).scale(r)).add(Z.scale(z));
      const shade = cluster.tint(colors[i], 0.196);
      leaf(q, a, cluster.sample(0.079, 0.151) * (fine ? 1 : 2.07), shade);
      if (fine && k % 4 === 0) leaf(q, a + 1.464, 0.115, cluster.tint(shade, 0.128));
    }
    if (fine)
      for (let k = 0; k < 4; k++) {
        const u = polar(angle + k * 1.77).scale(0.244);
        rod(centre, centre.add(u).add(Z.scale(0.124)), 0.008, bark, 4, 0.003);
      }
  }
}

export function margins(grove) {
  const d = new Dice(17000816);
  const beds = Array.from({ length: 8 }, (_, i) => prototype(grove, (fine) => planting(i, fine)));
  const bushes = Array.from({ length: 3 }, (_, i) => prototype(grove, (fine) => bush(i, fine)));
  function tuft(x, y, z, scale, gold = false) {
    const i = (gold ? 4 : 0) + (d.next() % 4);
    grove.placements.push(
      new Tree(beds[i], new V(x, y, z - 0.009), d.sample(0, 2 * pi), scale, scale * d.sample(0.848, 1.233), 17),
    );
  }
  const edge = (x) => -9.207 - 0.00538 * (x - 642) ** 2;
  for (const [left, right] of [
    [605.32, 636.374],
    [646.971, 669.448],
  ]) {
    for (let x = left; x < right; x += d.sample(0.259, 0.49)) {
      const y = edge(x);
      tuft(x, y + d.sample(0.517, 0.927), 0.097, d.sample(0.745, 1.073));
      if (d.sample() < 0.83) tuft(x, y + d.sample(1.033, 1.68), 0.096, d.sample(0.899, 1.252));
    }
  }
  for (const [x, y, m, k] of [
    [635.33, -0.591, 1, 1.179],
    [647.71, -2.915, 0, 1.546],
    [616.274, 1.633, 0, 0.988],
    [598.714, -0.633, 1, 1.085],
    [610.728, -0.287, 2, 0.886],
    [675.851, -0.248, 1, 0.774],
    [569.393, 3.963, 2, 0.875],
    [572.427, -8.889, 2, 0.611],
    [588.543, 40.11, 2, 1.18],
    [590.302, 42.311, 2, 0.657],
    [588.877, 31.365, 2, 0.71],
    [581.672, 17.674, 2, 0.726],
    [585.941, 17.413, 2, 0.953],
    [583.136, 17.631, 2, 0.883],
    [578.926, 17.108, 2, 0.544],
  ]) {
    grove.placements.push(new Tree(bushes[m], new V(x, y, 0.082), d.sample(0, 2 * pi), k, k, 28));
    const r = 0.109 * k;
    block(x - r, y - r, x + r, y + r);
  }
  for (const [left, right, y] of [
    [597.151, 608.671, -0.491],
    [610.272, 630.83, 3.657],
    [652.62, 669.483, 2.282],
    [676.419, 685.317, 0.04],
  ]) {
    for (let x = left; x < right; x += d.sample(0.461, 0.898))
      tuft(x, y + d.sample(-0.364, 0.307), 0.096, d.sample(0.863, 1.307));
  }
  for (let i = 0; i < 84; i++) {
    const t = pi * (0.894 + (1.106 * i) / 84);
    const radius = d.sample(9.41, 10.06);
    const x = 578.58 + radius * Math.cos(t),
      y = -1.488 + radius * Math.sin(t);
    if (
      (x > 583.324 && x < 584.661 && y < -8.888) ||
      (x > 584.351 && y < -6.32) ||
      (x > 568.1 && x < 570 && y < -0.5 && y > -3.5)
    )
      continue;
    tuft(x, y, 0.097, d.sample(0.683, 1.159));
  }
  for (let x = 587.022; x < 592.19; x += d.sample(0.225, 0.471))
    tuft(x, d.sample(-2.145, -1.666), 0.096, d.sample(0.813, 1.171));
  for (const [start, end] of [
    [36.829, 48.406],
    [25.016, 32.583],
  ]) {
    for (let y = start; y < end; y += d.sample(0.148, 0.316)) {
      const x = d.sample(588.341, 591.26);
      if (y < 32.6 && (x > 589.29 || y < 29.51)) continue;
      if (y > 36.8 && y < 37.1 + Math.max(0, 589.518 - x) * 0.686) continue;
      tuft(x, y, 0.111, d.sample(1.122, 1.602), d.sample() < 0.49);
    }
  }
  for (const [a, b] of [
    [29.48, 45.927],
    [53.026, 76.443],
  ]) {
    for (let y = a; y < b; y += d.sample(0.192, 0.359)) {
      const x = (y < 48 ? 685.607 - (y - 20) * 0.016 : 683.415 - (y - 53) * 0.018) + d.sample(-0.326, 0.322);
      const z = senateGrade(x, y);
      if (z !== null) tuft(x, y, z, d.sample(1.061, 1.37), true);
    }
  }
}

// Sloping identification stone facing the paved turn, and the slender
// parking sign visible to the left of the main steps. Exact text inferred.
export function markers() {
  const stone = new M(0x716d67, 0.0212),
    letters = new M(0xded9c7, 0.235);
  place(new V(583.863, -9.569, 0.083), new V(0.851, 0.526).unit(), () => {
    const a = new V(-0.783, -0.266, 0.022),
      b = new V(0.783, -0.266, 0.022);
    const slope = new V(0, 0.411, 0.381);
    quad(a, b, b.add(slope), a.add(slope), stone);
    for (const v of [a, b]) tri(v, v.add(slope), v.add(Y.scale(0.411)), stone);
    face(a.add(slope), X.scale(1.565), Z.scale(-0.376), stone);
    const count = scene.v.length;
    inscription('CROFT CHAPTER HOUSE', -0.571, -0.01, 0.301, 1.142, 0.084, letters);
    inscription('UNIVERSITY COLLEGE', -0.497, -0.01, 0.151, 0.994, 0.066, letters);
    const along = slope.unit(),
      n = X.cross(along);
    const rotate = (p) => X.scale(p.x).add(along.scale(p.z)).sub(n.scale(p.y));
    for (let i = count; i < scene.v.length; i++) {
      const v = scene.v[i];
      v.p = new V(0, -0.266, 0.022).add(rotate(v.p.clone()));
      v.n = rotate(v.n.clone());
    }
  });
  const x = 627.68,
    y = -8.991;
  pole(x, y, 0.065, 2.848, 0.043, new M(0x98805a, 0.161), 7);
  place(new V(x, y), X, () => {
    B(-0.144, -0.063, 2.297, 0.145, -0.037, 2.796, letters);
    inscription('P', -0.054, -0.075, 2.546, 0.109, 0.152, new M(0x222120, 0.193));
    const ink = new M(0xa12622, 0.213);
    const p = (t) => new V(0.105 * Math.cos(t), -0.086, 2.624 + 0.106 * Math.sin(t));
    for (let i = 0; i < 16; i++) rod(p((2 * pi * i) / 16), p((2 * pi * (i + 1)) / 16), 0.012, ink, 4);
    rod(p(pi * 0.75), p(pi * 1.75), 0.013, ink, 5);
    for (const z of [2.38, 2.428]) B(-0.108, -0.073, z, 0.103, -0.057, z + 0.013, ink);
  });
  block(x - 0.034, y - 0.038, x + 0.034, y + 0.038);
}
