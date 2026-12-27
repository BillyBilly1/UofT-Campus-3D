import { primrose } from './west/club.js';
import { Wall, Dice, slabs, hedge } from './design.js';
import { patchMesh } from '../core/shapes.js';
import { nearest, V } from '../../../engine/geometry/math.js';
import { PI, B, tile, rod, pole, quad } from '../core/geometry.js';
import { Z, X } from '../../../simulation/campus/coordinates.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { evergreen, mapleFlag, hall, portico as _portico } from './heritage-willcocks.js';
import { stair } from './residence.js';

export const sand = 0xbcb1a1;

export const cut = 0xaa9e90;

export const painted = 0xe1ddd1;

export const clubTrim = 0x292427;

export const cy = -17.18;

export const mid = 209.453;

export const clubFront = new Wall(cy, -1);

export function clubTurned(x, y, z, size, m, profile, edges = 20) {
  patchMesh(
    edges,
    profile.length - 1,
    m,
    (t, k) => {
      let [h, r] = profile[nearest(k * (profile.length - 1))];
      return new V(x + size * r * Math.cos(t * PI * 2), y + size * r * Math.sin(t * PI * 2), z + size * h);
    },
    true,
  );
}

export function urn(x, y, origin) {
  let rng = new Dice((x * 5133) >>> 0);
  let height = origin;
  for (let j = 0; j < 9; j++) {
    let w = j == 8 || j == 0 ? 0.347 : 0.299;
    B(x - w, y - w, height, x + w, y + w, height + 0.107, tile('buff', 1.23, rng.tint(0xb3a69b, 0.194)));
    height += 0.107;
  }
  B(x - 0.373, y - 0.373, height, x + 0.373, y + 0.373, height + 0.121, tile('grit', 1.9, 0xcec5b7));
  height += 0.121;
  clubTurned(
    x,
    y,
    height,
    1,
    tile('grit', 1.94, 0xcbbdac),
    [
      [0, 0.196],
      [0.061, 0.179],
      [0.076, 0.177],
      [0.11, 0.12],
      [0.146, 0.119],
      [0.171, 0.165],
      [0.234, 0.231],
      [0.356, 0.3],
      [0.487, 0.355],
      [0.573, 0.364],
      [0.592, 0.376],
      [0.692, 0.376],
      [0.703, 0.389],
      [0.72, 0.39],
      [0.739, 0.362],
      [0.739, 0.308],
      [0.51, 0.295],
    ],
    28,
  );
  for (let j = 0; j < 22; j++) {
    let a = (j * 2 * PI) / 22;
    let w = new V(Math.cos(a), Math.sin(a), 0),
      d = w.cross(Z);
    let p = new V(x, y, height + 0.596).add(w.scale(0.381));
    let at = (t, h) => {
      return p.add(d.scale(t)).add(Z.scale(h));
    };
    for (let q of [
      [-0.051, 0.031, -0.02, 0.031],
      [-0.02, 0.031, -0.02, 0.074],
      [-0.02, 0.074, 0.028, 0.074],
      [0.028, 0.074, 0.028, 0.014],
      [0.028, 0.014, 0.056, 0.014],
    ]) {
      rod(at(q[0], q[1]), at(q[2], q[3]), 0.01, new M(cut), 4);
    }
  }
  pole(x, y, height + 0.584, height + 0.706, 0.31, new M(0x423229), 18);
  evergreen(new V(x, y, height + 0.686), rng);
  for (let i = 0; i < 13; i++) {
    let a = i * 2.395;
    let base = new V(x, y, height + 0.689).add(new V(Math.cos(a), Math.sin(a), 0).scale(rng.sample(0.049, 0.21)));
    let tip = base.add(new V(0.096 * Math.cos(a), 0.096 * Math.sin(a), rng.sample(0.113, 0.321)));
    rod(base.clone(), tip.clone(), 0.0032, new M(0x7b8034, -0.78), 4);
    for (let j = 0; j < 5; j++) {
      let q = new V(Math.cos(j * PI * 0.4 + a), Math.sin(j * PI * 0.4 + a), 0);
      let end = tip.add(q.scale(rng.sample(0.017, 0.031))).add(Z.scale(rng.sample(0.005, 0.024)));
      quad(
        tip.clone(),
        end.add(q.cross(Z).scale(0.013)),
        end.add(q.scale(0.013)),
        end.sub(q.cross(Z).scale(0.013)),
        new M(rng.pick([0xe2b892, 0xdca34d, 0xc66e33])),
      );
    }
  }
  block(x - 0.356, y - 0.356, x + 0.356, y + 0.356);
}

export function balcony(x, half, z, depth) {
  let f = clubFront;
  f.part(x - half - 0.043, x + half + 0.043, -depth, 0.038, z - 0.081, z, tile('grit', 1.37, 0xc1b3a2));
  for (let dz of [0.092, 0.607, 0.718]) {
    f.part(x - half, x + half, -depth - 0.013, -depth + 0.019, z + dz, z + dz + 0.027, new M(clubTrim, 0.38));
  }
  let n = Math.trunc(half * 15);
  for (let i = 0; i <= n; i++) {
    let t = x - half + (2 * half * i) / n;
    let r = i && i < n ? 0.008 : 0.022;
    f.part(t - r, t + r, -depth - r, -depth + r, z, z + 0.752, new M(0x242426, 0.29));
    if (i % 3 == 0) {
      f.part(t - 0.02, t + 0.02, -depth - 0.021, -depth + 0.021, z + 0.551, z + 0.61, new M(clubTrim));
    }
  }
  for (let s of [-1, 1]) {
    f.part(x + s * half - 0.017, x + s * half + 0.017, -depth, 0.007, z + 0.71, z + 0.748, new M(clubTrim, 0.42));
    for (let t = 0.12; t < depth - 0.06; t += 0.133) {
      f.line(x + s * half, -t, z + 0.03, x + s * half, -t, z + 0.73, 0.009, new M(clubTrim), 5);
    }
  }
}

export function clubSash(x, z, top, width, upper, middle) {
  let f = clubFront;
  let a = x - width * 0.5,
    b = a + width;
  f.part(a - 0.046, a, 0.015, 0.281, z, top, tile('terracotta', 3.14, 0xc1a997));
  f.part(b, b + 0.046, 0.015, 0.281, z, top, tile('terracotta', 3.14, 0xc5aeac));
  f.part(a, b, -0.043, 0.256, top, top + 0.194, tile('terracotta', 2.2, 0xa89d95));
  f.part(a - 0.108, b + 0.108, -0.165, 0.31, z - 0.099, z + 0.012, tile('grit', 1.3, sand));
  f.part(a - 0.04, b + 0.04, -0.073, 0.27, z - 0.187, z - 0.098, new M(cut));
  f.part(x - 0.092, x + 0.092, -0.084, 0.011, top - 0.008, top + 0.287, tile('grit', 1.3, 0xcfc3b1));
  f.glass(a, b, 0.195, z, top, 1, 0.067, painted, upper);
  let h = top - z;
  let col = middle ? 6 : 4,
    rows = 6;
  for (let j = 1; j < rows; j++) {
    let y = z + (h * j) / rows;
    let weight = j == 3 ? 0.031 : 0.011;
    f.part(a + 0.046, b - 0.046, 0.116, 0.176, y - weight, y + weight, new M(painted));
  }
  for (let i = 1; i < col; i++) {
    let p = a + (width * i) / col;
    f.part(p - 0.011, p + 0.011, 0.124, 0.165, z + 0.032, top - 0.035, new M(painted));
  }
  f.part(a - 0.04, b + 0.04, 0.84, 4.546, z - 0.24, z - 0.194, new M(0x80674c));
  f.panel(a - 0.001, b + 0.001, 4.47, z - 0.224, top + 0.094, new M(upper ? 0x8b7357 : 0x674f37));
  if (!upper) {
    for (let side of [-1, 1]) {
      f.part(x + side * 0.41 - 0.028, x + side * 0.41 + 0.03, 1.3, 2.573, z + 0.051, z + 0.123, new M(0x83613e));
      f.part(x + side * 0.447 - 0.11, x + side * 0.447 + 0.11, 2.825, 3.092, z - 0.2, z + 0.57, new M(0x713525));
    }
  }
  if (upper && (middle || Math.abs(Math.abs(x - mid) - 5.556) < 0.062)) {
    let radius = width * 0.538;
    let q = (r, a, d) => {
      return f.p(x + r * Math.cos(a), d, top - 0.253 + r * 0.871 * Math.sin(a));
    };
    for (let i = 0; i < 25; i++) {
      let a = (i * PI) / 25,
        b = ((i + 0.962) * PI) / 25;
      quad(
        q(radius, a, 0.036),
        q(radius + 0.206, a, -0.059),
        q(radius + 0.206, b, -0.059),
        q(radius, b, 0.036),
        new M(i == 12 ? sand : i % 3 == 1 ? 0x765044 : 0x865549),
      );
      quad(
        q(radius + 0.206, a, -0.059),
        q(radius + 0.206, a, 0.113),
        q(radius + 0.206, b, 0.113),
        q(radius + 0.206, b, -0.059),
        new M(0x58392f),
      );
      quad(q(0.001, a, 0.129), q(radius, a, 0.122), q(radius, b, 0.122), q(0.001, b, 0.129), new M(cut));
    }
  }
}

export function ivy(x, z, h, rng) {
  let start = clubFront.p(x, -0.06, z);
  let n = Math.ceil(h / 0.18);
  for (let j = 0; j < n; j++) {
    let d = rng.sample(-0.107, 0.107);
    let q = start.add(new V(d, rng.sample(-0.016, 0.016), h / n));
    rod(start.clone(), q.clone(), 0.006, new M(0x4a392a, -0.78), 4, 0.004);
    for (let k = 0; k < 7; k++) {
      let stem = start
        .add(q.sub(start).scale(rng.sample()))
        .add(new V(rng.sample(-0.185, 0.175), rng.sample(0.009, 0.044), 0.039));
      let mid = stem.add(new V(rng.sample(-0.04, 0.04), 0.027, -0.031));
      let left = mid.sub(X.scale(0.028)),
        right = mid.add(X.scale(0.029));
      quad(
        stem.clone(),
        right.clone(),
        mid.sub(Z.scale(0.042)),
        left.clone(),
        new M(rng.pick([0x514929, 0x506334, 0x444528, 0x6c7436]), -0.76),
      );
    }
    start = q;
  }
}

export function clubFlag(x, y, z) {
  mapleFlag(x, y, z);
}

export function clubBuild() {
  group('Faculty Club / brick and stone');
  let f = clubFront;
  let rng = new Dice(39531);
  let a = 199.591,
    b = 219.32;
  f.part(a, b, 4.363, 4.458, 0.127, 8.759, tile('terracotta', 3.1, 0xa79b93));
  for (let x of [a, b - 0.142]) {
    f.part(x, x + 0.142, 0, 4.891, 0.134, 8.653, tile('terracotta', 3.1, 0xbcafa5));
  }
  f.part(a, b, -0.02, 4.37, 0.137, 1.033, tile('grit', 1.97, 0xa69787));
  f.part(a, b, 0, 4.37, 4.172, 4.859, tile('terracotta', 2.8, 0xa7877d));
  f.part(a, b, -0.001, 4.37, 7.695, 8.657, tile('terracotta', 2.8, 0xad8e86));
  for (let i = 0; i < 7; i++) {
    let x = mid + (i - 3) * 2.778,
      half = i == 3 ? 1.024 : 0.768;
    let door = i == 3 || i == 6;
    let left = i == 0 ? a : x - 1.4,
      right = i == 6 ? b : x + 1.392;
    f.bond(left, x - half, 1.03, 4.172, 0, 0x794939);
    f.bond(x + half, right, 1.03, 4.172, 0, 0x79544a);
    f.bond(left, x - half, 4.854, 7.695, 0, 0x775145);
    f.bond(x + half, right, 4.854, 7.695, 0, 0x73493f);
    f.bond(x - half, x + half, 3.738, 4.179, 0, 0x72483d);
    if (!door) {
      clubSash(x, 1.341, 3.734, half * 2, false, false);
      f.bond(x - half, x + half, 1.034, 1.34, 0, 0x6f443a);
    } else {
      hall(f, x, half, i == 3);
      for (let s of [-1, 1]) {
        f.part(
          x + s * (half + 0.091) - 0.126,
          x + s * (half + 0.091) + 0.126,
          -0.14,
          0.143,
          0.483,
          3.893,
          tile('grit', 1.472, sand),
        );
      }
      f.part(x - half - 0.236, x + half + 0.236, -0.196, 0.163, 3.879, 4.014, tile('grit', 1.94, sand));
      if (i == 6) {
        stair(new V(x, cy + 1.502, 0.145), 1.821, 1.55, 0.913, 6, 0xb4ac9d, false);
      }
    }
    let h = i == 3 ? 7.269 : 7.347;
    clubSash(x, 4.901, h, 2 * half, true, i == 3);
    if (i != 3) {
      f.bond(x - half, x + half, h + 0.197, 7.692, 0, 0x72443b);
    }
    if (i == 1 || i == 5) {
      balcony(x, half + 0.179, 4.851, 0.385);
    }
    if (i && i < 7) {
      for (let j = 0; j < 2; j++) {
        ivy(x - 1.3 + rng.sample(-0.19, 0.19), 0.91, rng.sample(1.562, 5.003), rng);
      }
    }
  }
  for (let h of [4.49, 8.04, 8.256, 8.337, 8.432]) {
    let off = h < 5 ? 0.084 : 0.246 + (h - 8.1) * 0.701;
    f.part(a - 0.068, b + 0.068, -off, 0.107, h, h + (h < 5 ? 0.212 : 0.081), tile('grit', 2.135, sand));
  }
  for (let i = 0; i < 52; i++) {
    let x = a + 0.193 + i * 0.379;
    f.part(x, x + 0.083, -0.338, -0.023, 8.124, 8.313, tile('grit', 0.91, 0xd4c6ac));
  }

  clubFlag(mid, cy - 0.373, 8.741);
  group('Faculty Club / portico, hedges and paired urns');
  for (let s of [-1, 1]) {
    let x = mid + s * 1.373;
    f.part(x - 0.29, x + 0.29, -1.348, -0.787, 0.582, 1.223, tile('grit', 1.09, sand));
    clubTurned(
      x,
      cy + 1.063,
      1.131,
      1,
      tile('grit', 1.724, 0xbcb5a7),
      [
        [0, 0.255],
        [0.098, 0.255],
        [0.12, 0.269],
        [0.146, 0.25],
        [0.185, 0.213],
        [0.293, 0.206],
        [1.471, 0.203],
        [2.746, 0.177],
        [2.794, 0.194],
        [2.846, 0.216],
        [2.873, 0.239],
        [2.94, 0.232],
        [2.963, 0.264],
      ],
      18,
    );
    f.part(x - 0.308, x + 0.308, -1.386, -0.754, 4.069, 4.197, tile('grit', 1.26, 0xbcae9f));
    let low = f.p(mid + 1.181 * s, -2.553, 0.895),
      high = f.p(mid + 1.181 * s, -1.026, 1.756);
    rod(low.clone(), high.clone(), 0.022, new M(clubTrim, 0.367), 7);
    rod(low.sub(Z.scale(0.644)), low.clone(), 0.017, new M(clubTrim, 0.321), 7);
    rod(high.sub(Z.scale(0.716)), high.clone(), 0.017, new M(clubTrim, 0.322), 7);
  }
  stair(new V(mid, cy + 2.65, 0.139), 2.46, 1.608, 0.909, 6, 0xb9b3a1, false);
  f.part(mid - 1.74, mid + 1.74, -1.346, 0.239, 0.145, 1.047, tile('grit', 1.53, sand));
  for (let j = 0; j < 4; j++) {
    let d = 1.57 + (j == 0 || j == 3 ? 0.123 : 0);
    f.part(mid - d, mid + d, -d, 0.045, 4.178 + j * 0.142, 4.318 + j * 0.142, tile('grit', 1.335, j == 1 ? cut : sand));
  }
  balcony(mid, 1.71, 4.812, 1.419);
  _portico(f, mid, cy);
  slabs(208.157, 210.843, -14.616, -8.892, 0.143, 1.335, 1.31, 0xe6d7c8);
  for (let x of [207.881, 211.035]) {
    urn(x, -9.769, 0.141);
  }
  hedge(new V(195.22, -9.897, 0.129), new V(207.72, -10.04, 0.129), 1.038, 0.962, 0x496929, 112);
  hedge(new V(211.31, -10.047, 0.131), new V(216.607, -10.12, 0.131), 1.098, 1.036, 0x4a662a, 112);
  hedge(new V(218.746, -10.11, 0.129), new V(222.615, -10.158, 0.129), 1.051, 0.954, 0x495e29, 96);
  block(195.18, -10.493, 207.68, -9.375);
  block(211.19, -10.603, 216.743, -9.442);
  block(218.63, -10.607, 222.691, -9.443);
  hedge(new V(200.26, -16.124, 0.134), new V(206.69, -16.193, 0.134), 1.15, 0.713, 0x497033, 78);
  hedge(new V(211.876, -16.185, 0.139), new V(216.514, -16.254, 0.139), 1.198, 0.614, 0x486832, 78);
  B(190.35, -43.339, 0.098, 195.43, -8.714, 0.142, tile('road', 4.42, 0xdecfbe));
  slabs(216.71, 218.735, -15.734, -8.959, 0.149, 1.015, 1.55, 0xbfbebc);
  B(195.36, -31, 0.102, 199.601, -11.241, 0.144, tile('grit', 1.94, 0xb9ab9d));
  block(a, -37.864, b, cy + 0.05);
  block(200.652,-49.271,b,-37.662);
  primrose();
}
