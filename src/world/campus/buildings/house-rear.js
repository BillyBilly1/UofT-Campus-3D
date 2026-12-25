// The surveyed houses are narrower behind the principal roof. Alley-side
// openings use the actual secondary footprint, never the whole lot width.
// Private doors stay closed. Variations in sash and fit-out are inferred.
import { M } from '../../../engine/geometry/context.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { face, rod } from '../core/geometry.js';
import { emitter } from './design.js';
import { housesWall } from './house-joinery.js';
import { glazing, shopPane, upperPane } from './interiors.js';

const zinc = new M(0x7f7c73, 0.39),
  brass = new M(0xa08456, 0.46),
  rubber = new M(0x383531, 0.155);
const wood = new M(0x8e6646, 0.0218),
  stone = new M(0xa79984, 0.0212);
const paper = new M(0xd4d1c7, 0.094),
  flame = new M(0xffdfb2, 1.437);
const cloth = [0xb19c82, 0x92938a, 0xc9b89c, 0xa39386];
const books = [0x6a4435, 0x875047, 0x35506b, 0xb0804c, 0x54645d, 0xafa484];

function room(w, l, r, z, h, seed, depth) {
  const light = seed % 11 === 3;
  const dark = new M([0x4b4138, 0x66564b, 0x45413c, 0x645244, 0x595452][seed % 5], 0.12);
  w.flat(l, r, -depth, z, h, dark);
  const span = w.u.scale(r - l),
    rise = Z.scale(h - z),
    forward = w.out.scale(depth);
  for (const x of [l, r]) face(w.at(x, -depth, z), forward, rise, stone);
  face(w.at(l, -depth, z), forward, span, wood);
  face(w.at(l, -depth, h), span, forward, paper);
  if (light) {
    w.slab(l + 0.111, r - 0.105, -depth + 0.063, -depth + 0.19, h - 0.173, h - 0.124, rubber);
    w.slab(l + 0.131, r - 0.127, -depth + 0.076, -depth + 0.173, h - 0.186, h - 0.162, flame);
  }
  if (seed % 3 === 1) {
    const t = h - (h - z) * (0.183 + (seed % 8) * 0.078);
    w.flat(l, r, -0.296, t, h, new M(cloth[seed % 4]));
    w.slab(l, r, -0.304, -0.277, t, t + 0.025, zinc);
    for (let v = t + 0.061; v < h - 0.039; v += 0.095) w.flat(l, r, -0.291, v, v + 0.014, new M(0x888376, 0.128));
  } else if (seed % 3 === 0) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const p = l + (r - l) * (s > 0 ? 0.807 : 0) + 0.031 * i;
        w.flat(p, p + 0.034, -0.266 - (i % 2) * 0.016, z + 0.047, h - 0.028, new M(cloth[(seed + (i % 2)) % 4]));
      }
    }
  }
  w.slab(l + 0.021, r - 0.019, -depth + 0.071, -depth * 0.48, z + 0.122, z + 0.178, wood);
  const c = (l + r) * 0.5;
  if (seed % 4 === 2) {
    w.slab(c - 0.197, c + 0.198, -depth + 0.175, -depth * 0.522, z + 0.181, z + 0.277, paper);
    w.slab(c - 0.214, c + 0.192, -depth + 0.163, -depth * 0.504, z + 0.263, z + 0.297, new M(books[seed % 6]));
  } else {
    for (let i = 0; i < 4; i++) {
      const v = seed % 2 === 1 ? c + 0.053 : c - 0.257;
      const x = v + 0.054 * i;
      w.slab(
        x,
        x + 0.049,
        -depth + 0.119,
        -depth * 0.566,
        z + 0.178,
        z + 0.358 + ((seed + 3 * i) % 5) * 0.027,
        new M(books[(seed + i) % 6]),
      );
      w.flat(x + 0.006, x + 0.042, -depth * 0.556, z + 0.257, z + 0.272, paper);
    }
  }
}

function window(w, x, z, height, width, seed, f, side) {
  const h = z + height,
    l = x - width * 0.5,
    r = x + width * 0.5;
  const trim = new M(f.trim, 0.0218),
    frame = new M(f.sash, 0.0218);
  const split = z + height * (seed % 4 === 1 ? 0.59 : 0.493);
  for (const a of [l, r]) {
    w.slab(a - 0.047, a + 0.047, -0.156, 0.051, z - 0.012, h + 0.046, trim);
    w.slab(a - 0.018, a + 0.018, -0.093, 0.072, z + 0.007, h - 0.019, frame);
  }
  w.slab(l - 0.099, r + 0.099, -0.156, 0.127, z - 0.092, z + 0.009, stone);
  w.slab(l - 0.089, r + 0.089, -0.089, 0.038, h, h + 0.097, trim);
  w.slab(l - 0.018, r + 0.018, -0.147, -0.024, h - 0.066, h, frame);
  w.slab(l - 0.028, r + 0.027, -0.156, -0.058, z, z + 0.059, frame);
  w.slab(l, r, -0.114, -0.031, split - 0.024, split + 0.034, frame);
  if (seed % 5 < 2) w.slab(x - 0.013, x + 0.013, -0.123, -0.055, z + 0.057, h - 0.054, frame);
  if (seed % 7 === 1) w.slab(l, r, -0.136, -0.039, h - 0.27, h - 0.245, frame);
  w.flat(l + 0.016, r - 0.016, -0.123, z + 0.036, h - 0.036, glazing(z < 3 ? shopPane : upperPane));
  room(w, l, r, z, h, seed, side ? 0.747 : 1.013);
}

function serviceDoor(w, x, f, seed) {
  const paint = new M(f.door, 0.0218),
    trim = new M(f.trim, 0.0218);
  const l = x - 0.446,
    r = x + 0.446;
  for (const t of [l - 0.084, r]) w.slab(t, t + 0.084, -0.107, 0.079, 0.161, 2.403, trim);
  w.slab(l - 0.129, r + 0.129, -0.094, 0.089, 2.356, 2.486, trim);
  w.slab(l - 0.103, r + 0.103, -0.134, 0.147, 0.073, 0.189, stone);
  w.slab(l, r, -0.129, -0.044, 0.171, 1.267, paint);
  for (const t of [l, r - 0.124]) w.slab(t, t + 0.124, -0.13, -0.044, 1.252, 2.367, paint);
  w.slab(l, r, -0.126, -0.048, 2.089, 2.361, paint);
  for (let i = 0; i < 2; i++) {
    const a = l + 0.127 + 0.339 * i;
    w.slab(a, a + 0.289, -0.073, -0.021, 0.32, 1.012, trim);
    w.slab(a + 0.018, a + 0.272, -0.048, -0.012, 0.339, 0.988, paint);
  }
  w.flat(l + 0.109, r - 0.111, -0.109, 1.191, 2.158, glazing(shopPane));
  room(w, l + 0.122, r - 0.122, 1.261, 2.095, seed, 1.139);
  for (let i = 0; i < 2; i++) {
    w.slab(l + 0.112, r - 0.112, -0.099, -0.038, 1.525 + 0.293 * i, 1.55 + 0.293 * i, paint);
    const a = x - 0.112 + i * 0.209;
    w.slab(a, a + 0.027, -0.107, -0.021, 1.246, 2.114, paint);
  }
  const h = x + (seed % 2 === 1 ? 0.32 : -0.32);
  rod(w.at(h, -0.063, 1.13), w.at(h, 0.075, 1.13), 0.036, brass, 7);
  w.slab(h - 0.03, h + 0.028, -0.052, 0.012, 1.013, 1.221, brass);
  w.slab(l - 0.161, r + 0.16, -0.047, 0.43, 2.449, 2.497, zinc);
  for (const t of [l, r]) rod(w.at(t, 0.014, 2.226), w.at(t, 0.354, 2.457), 0.016, zinc, 6);
  w.slab(x - 0.118, x + 0.119, 0.033, 0.209, 2.164, 2.337, rubber);
  w.slab(x - 0.091, x + 0.091, 0.043, 0.224, 2.142, 2.267, flame);
  if (seed % 4 === 2) emitter(w.at(x, 0.295, 2.103), 3.41, 2.373, 0xffdab2, 2);
}

function run(w, width, h, count, paint, f, seed, rear) {
  const centers = Array.from({ length: count }, (_, i) =>
    rear ? (i ? width - 1.097 : 1.097) : ((i + 0.5) * width) / count,
  );
  const one = rear ? 0.984 : 0.827;
  const first = rear ? 1.181 : 1.209;
  const second = h - 2.587;
  const mid = (first + 1.589 + second) * 0.5;
  // Cut into both storeys; narrow side windows stop short of the end room.
  for (let i = 0; i < count; i++) {
    const x = centers[i];
    for (let j = 0; j < 2; j++) {
      const l = i === 0 ? 0 : (centers[i - 1] + x) * 0.5;
      const r = i === count - 1 ? width : (x + centers[i + 1]) * 0.5;
      const z = j ? second : first;
      const lo = j ? mid : 0.044,
        hi = j ? h : mid;
      const left = x - 0.5 * one,
        right = x + 0.5 * one;
      const door = rear && !j;
      w.flat(door && i === 1 ? l + 0.446 : l, left, 0, lo, hi, paint);
      w.flat(right, door && i === 0 ? r - 0.446 : r, 0, lo, hi, paint);
      w.flat(left, right, 0, lo, z, paint);
      w.flat(left, right, 0, z + 1.573, hi, paint);
      window(w, x, z, 1.573, one, seed + i * 947 + j * 347, f, !rear);
    }
  }
  if (rear) {
    const c = width * 0.5;
    w.flat(c - 0.446, c + 0.446, 0, 2.352, mid, paint);
    serviceDoor(w, c, f, seed);
    const pipe = seed % 2 ? 0.223 : width - 0.223;
    w.wallEdge(pipe, 0.088, 0.218, h, 0.046, zinc, 7);
    for (let z = 0.543; z < h; z += 1.742) w.wallEdge(pipe, 0.088, z, z + 0.031, 0.062, rubber, 7);
    rod(w.at(pipe, 0.084, 0.287), w.at(pipe, 0.221, 0.15), 0.044, zinc, 7);
    w.slab(0.011, width - 0.011, 0.029, 0.079, h - 0.169, h - 0.092, zinc);
    if (seed % 3 !== 1) {
      const x = seed % 2 === 1 ? width - 0.211 : 0.211;
      w.slab(x - 0.104, x + 0.104, -0.029, 0.101, 0.768, 1.202, stone);
      rod(w.at(x, 0.106, 1.049), w.at(x, 0.158, 1.049), 0.081, zinc, 9);
      w.wallEdge(x, 0.067, 0.091, 0.791, 0.014, zinc, 6);
    }
    if (seed % 4 !== 1) {
      const x = width * (seed % 2 ? 0.287 : 0.711);
      w.slab(x - 0.139, x + 0.139, -1.51, -1.24, h + 0.039, h + 0.196, rubber);
      w.wallEdge(x, -1.376, h + 0.134, h + 0.661, 0.083, zinc, 8);
      w.wallEdge(x, -1.376, h + 0.652, h + 0.704, 0.139, zinc, 9);
    }
  }
}

export function rearElevation(p, w, f) {
  const a = 0.414,
    b = p.width() - 0.415,
    h = p.plate - 0.783;
  const d = p.depth(),
    length = p.length(),
    width = b - a;
  const paint = f.brick.size < 0 ? new M(f.brick.col, 0.0215) : f.brick;
  w.flat(0, p.width(), -d, 0.023, p.plate, paint);
  w.slab(a - 0.087, b + 0.087, -length - 0.158, -d - 0.028, h - 0.051, h + 0.109, new M(0x555454));
  w.slab(a, b, -length, -d, 0.025, 0.087, stone);
  run(new housesWall(w.at(b, -length, 0), w.u.scale(-1)), width, h, 2, paint, f, p.no * 389, true);
  for (let side = 0; side < 2; side++) {
    const wall = side
      ? new housesWall(w.at(b, -d, 0), w.out.scale(-1))
      : new housesWall(w.at(a, -length, 0), w.out.clone());
    const len = length - d;
    // No speculative openings onto a shared lot line.
    if (p.exposed & (1 << side))
      run(wall, len, h, Math.max(1, Math.floor(len / 2.986)), paint, f, p.no * 127 + side, false);
    else wall.flat(0, len, 0, 0.044, h, paint);
  }
  w.obstacle(0, p.width(), -d, 0);
  w.obstacle(a, b, -length, -d);
}
