// #164 165.1 s shows a hard, worn apron in front of the service lane.
// At 228 s the red posts and central Huron plaza are also clean paving.
// The sheltered joints behind the shops, their weeds and the contents of
// the existing street planters are inferred, using the actual edge heights.
import { M, group } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { rod } from '../core/geometry.js';
import { Random, triangle, fleck } from '../streets/paving.js';

const green = [0x496431, 0x5e7c3b, 0x6f7d38, 0x6d8d47, 0x47592f, 0x687438];
const pale = [0x849954, 0x92a84b, 0x9d9852, 0x8ba052, 0x778246];
const ochre = [0x947646, 0xae8844, 0x917149, 0x876747, 0x6f5234];
const pebble = [0x888075, 0x9d9286, 0x534c47, 0x5e5952, 0x746960];
const bark = [0x694a35, 0x413428, 0x895939, 0x66452e, 0x7c6040];
const sediment = new M(0x453c33),
  rib = new M(0x6b6a37, -0.692);
const amber = new M(0xc28926),
  pollen = new M(0xe6bf44);
const direction = (a) => new V(Math.cos(a), Math.sin(a), 0);

// Forked leaves with a real crease down the centre and rolled tips.
// The broad leaves lie flat at the base, while the younger shoots rise.
function broadleaf(rand, p, scale, wild) {
  const phase = rand.range(0, 6.28);
  const n = wild ? 8 : 13;
  for (let i = 0; i < n; i++) {
    const a = phase + i * 2.39 + rand.range(-0.29, 0.29),
      f = i / (n - 1);
    const u = direction(a),
      v = Z.cross(u);
    const len = scale * (1 - 0.51 * f) * rand.range(0.074, 0.144),
      rise = scale * (0.1 + f) * rand.range(0.049, 0.123);
    const w = scale * rand.range(0.014, 0.031) * (1 - 0.38 * f);
    const mid = p.add(u.scale(0.477 * len)).add(Z.scale(rise * 0.783 + w * 0.32));
    const tip = p
      .add(u.scale(len))
      .add(v.scale(rand.range(-w, w)))
      .add(Z.scale(rise));
    const left = mid.sub(v.scale(w)).sub(Z.scale(0.47 * w));
    const right = mid.add(v.scale(w * 0.769)).sub(Z.scale(0.328 * w));
    const tint = new M(rand.pick(green), -0.76);
    const vein = new M(rand.pick(pale), -0.76);
    triangle(p, left, mid, tint);
    triangle(p, mid, right, vein);
    triangle(mid, left, tip, vein);
    triangle(mid, tip, right, tint);
  }
}

function flowering(rand, p, scale) {
  const drift = direction(rand.range(0, 6.28)).scale(0.017 * scale);
  const head = p.add(drift).add(Z.scale(0.123 * scale));
  rod(p, head, 0.0018 * scale, rib, 4, 0.0011 * scale);
  const mid = head.add(Z.scale(0.0062 * scale));
  for (let j = 0; j < 11; j++) {
    const u = direction(j * 2.4);
    const b = head.add(u.scale(0.0177 * scale)).add(Z.scale(rand.range(0.002, 0.01) * scale));
    const side = Z.cross(u).scale(0.005 * scale);
    triangle(mid, b.sub(side), b.add(side), j % 3 === 1 ? amber : pollen);
  }
}

function tuft(rand, p, scale) {
  const n = rand.range(6, 14);
  const phase = rand.range(0, 6.28);
  for (let i = 0; i < n; i++) {
    const u = direction(phase + i * 2.39);
    const v = Z.cross(u);
    const w = v.scale(scale * rand.range(0.0025, 0.006));
    const h = scale * rand.range(0.036, 0.135);
    const root = p.add(u.scale(scale * rand.range(0.005, 0.017))).sub(Z.scale(0.0032));
    const tip = p.add(u.scale(scale * rand.range(0.022, 0.096))).add(Z.scale(h));
    const bend = root.add(tip.sub(root).scale(0.474)).add(Z.scale(0.17 * h));
    const cold = new M(rand.pick(green), -0.692);
    const tint = new M(rand.pick(i % 9 === 0 ? ochre : pale), -0.692);
    triangle(root.sub(w), bend, tip, cold);
    triangle(bend, root.add(w), tip, tint);
    triangle(root.add(w), bend, root.sub(w), cold);
  }
}

// Spent leaves collect against raised rims and parking stops. All points
// are actual curled mesh geometry; no transparency or camera-facing cards.
function leaf(rand, p, size) {
  const u = direction(rand.range(0, 6.28)).scale(size);
  const v = Z.cross(u);
  const skin = new M(rand.pick(ochre));
  const mid = p.add(Z.scale(0.117 * size)),
    a = p.sub(u.scale(0.48)),
    b = p.add(u.scale(0.64)).add(Z.scale(0.29 * size));
  for (const s of [-1, 1]) {
    const w = mid.add(v.scale(s * 0.28)).sub(Z.scale(0.083 * size));
    const q = w.add(u.scale(0.384)).add(Z.scale(rand.range(0.028, 0.132) * size));
    if (s === 1) {
      triangle(a, mid, w, skin);
      triangle(mid, q, w, skin);
      triangle(mid, b, q, skin);
    } else {
      triangle(a, w, mid, skin);
      triangle(mid, w, q, skin);
      triangle(mid, q, b, skin);
    }
  }
  const stem = a.sub(u.scale(0.33)).add(Z.scale(0.069 * size));
  triangle(stem, a.sub(v.scale(0.018)), a.add(v.scale(0.018)), sediment);
}

function planters() {
  group('Huron / layered planter soil, seedlings and rosettes');
  for (const x of [145.053, 161.447])
    for (const y of [25.06, 31.81, 44.448, 57.55, 69.187]) {
      const rand = new Random(Math.floor(20731 * x + 5107 * y));
      const surface = new V(x, x>160 && y===44.448 ? 46.264 : y, 0.68),
        phase = rand.range(0, 6.28);
      for (let i = 0; i < 139; i++) {
        const p = surface.add(new V(rand.range(-0.371, 0.371), rand.range(-0.391, 0.391), 0));
        fleck(
          rand,
          p,
          rand.range(0.012, 0.043),
          rand.range(0.003, 0.013),
          new M(rand.pick(bark)),
          5,
          rand.range(0.23, 0.68),
        );
      }
      for (let k = 0; k < 9; k++) {
        const p = surface.add(direction(phase + 2.4 * k).scale(rand.range(0.196, 0.346)));
        if (k % 3 === 1) tuft(rand, p, rand.range(0.661, 1.23));
        else broadleaf(rand, p, rand.range(0.719, 1.14), false);
        if (rand.range() < 0.279) flowering(rand, p, rand.range(0.871, 1.188));
      }
      for (let k = 0; k < 13; k++) {
        const p = surface.add(new V(rand.range(-0.347, 0.347), rand.range(-0.357, 0.357), 0.004));
        leaf(rand, p, rand.range(0.05, 0.112));
      }
    }
}

function cluster(rand, p, axis, span, scale, bloom = false) {
  const normal = Z.cross(axis);
  const sample = (depth) => p.add(axis.scale(rand.range(-span, span))).add(normal.scale(rand.range(-depth, depth)));
  const count = Math.ceil(6 * scale);
  for (let j = 0; j < count; j++) {
    const root = sample(0.011);
    fleck(rand, root, 0.025 * scale, 0.005, sediment, 5, 1.27);
    if (j === 0 && bloom) {
      broadleaf(rand, root, 0.921 * scale, true);
      flowering(rand, root, 1.239 * scale);
    } else if (j % 4 === 2) broadleaf(rand, root, 0.721 * scale, true);
    else tuft(rand, root, rand.range(0.35, 1.1) * scale);
  }
  for (let j = 0; j < 8; j++)
    fleck(rand, sample(0.036), rand.range(0.003, 0.011), rand.range(0.002, 0.008), new M(rand.pick(pebble)), 5);
  if (rand.range() > 0.29) leaf(rand, sample(0.042).add(Z.scale(0.003)), rand.range(0.049, 0.084));
}

function lanes() {
  group('Dundas / growth in the joints of service strips and loading courts');
  const rand = new Random(871412);
  // East–west seams, 108 mm wide. Leave the large roller-door mouths free.
  for (const [y, row] of [
    [48.578, [64.841, 65.31, 68.914, 81.061, 94.538, 108.144, 122.291, 132.691, 139.34]],
    [53.006, [64.87, 67.741, 69.114, 76.883, 136.567, 139.846]],
  ]) {
    for (const x of row)
      cluster(rand, new V(x, y, 0.023), X, rand.range(0.061, 0.259), rand.range(0.738, 1.031), rand.range() > 0.676);
  }
  // Just to the public side of the dividing strip by the narrow lane.
  for (const [x, ys] of [
    [57.587, [9.841, 18.271, 22.911, 30.218, 32.772, 36.712]],
    [63.837, [14.757, 18.432, 24.517, 30.021, 34.52, 44.771]],
  ]) {
    for (const y of ys)
      cluster(rand, new V(x, y, y > 28 ? 0.022 : 0.158), Y, rand.range(0.03, 0.26), rand.range(0.489, 0.889), y > 22);
  }
  // Back of the car stops. Keep the centre of the aisle and painted dividers bare.
  for (let k = 0; k < 17; k++) {
    const x = 80.711 + k * 2.747;
    const y = k % 3 === 1 ? 71.51 : 59.387;
    if (rand.range() < 0.683)
      cluster(rand, new V(x + rand.range(0.847, 1.867), y, 0.019), X, 0.193, rand.range(0.572, 0.889));
    for (let i = 0; i < 3; i++)
      leaf(rand, new V(x + rand.range(0.38, 2.287), y + rand.range(0.024, 0.212), 0.021), rand.range(0.047, 0.127));
  }
  // South loading apron, shelter beside two shallow service bays.
  for (const x of [76.687, 79.38, 85.109, 87.966]) {
    cluster(rand, new V(x, -31.389, 0.157), X, 0.116, 0.661, x === 79.38);
  }
  for (const x of [55.936, 70.451, 76.953, 93.876, 102.53, 116.252]) {
    cluster(rand, new V(x, -50.704, 0.019), X, 0.176, 0.62, x === 93.876);
  }
}

function curbGaps() {
  group('Spadina / kerb expansion gaps, windblown litter and fine grit');
  const rand = new Random(96133);
  for (const x of [-21, 11.8]) {
    const side = x < 0 ? -1 : 1;
    // Pavement strips stop 13 mm from the upstand. Roots sit in that
    // gap on the concrete sub-base, below the pedestrian contact plane.
    for (const y of [
      -72.513, -59.713, -54.99, -37.304, -28.114, -23.903, 11.674, 17.029, 29.634, 40.522, 51.328, 65.147,
    ]) {
      const slip = new V(x + 0.214 * side, y, 0.132);
      for (let j = 0; j < 4; j++) {
        const root = slip.add(Y.scale(rand.range(-0.121, 0.153)));
        tuft(rand, root, rand.range(0.39, 0.719));
      }
      for (let i = 0; i < 4; i++) {
        const ledge = new V(x + 0.347 * side, y + rand.range(-0.354, 0.35), 0.153);
        if (i === 0 && rand.range() > 0.29) leaf(rand, ledge, rand.range(0.048, 0.102));
        else fleck(rand, ledge, rand.range(0.003, 0.016), rand.range(0.002, 0.007), new M(rand.pick(pebble)), 5, 0.53);
      }
    }
  }
}

export function laneGrowth() {
  planters();
  lanes();
  curbGaps();
}
