import { Random, housesTone, voussoirs, entry, sash, Finish, housesWall, turned, coating } from './house-joinery.js';
import { M, group } from '../../../engine/geometry/context.js';
import { quad, PI, face, tile, rod } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { brickwork } from './house-masonry.js';
import { plinth, downspout } from './house-facades.js';
import { railing, fret, Porch, makePorch } from './house-porches.js';
import { bracket, roofSlope, vergeBoard, Plot, StCroix, crossGable, chimney } from './house-roofs.js';

// Each course of the round-ended cedar shingles overlaps the one below.
export function scallops(w, length, z, h, tint, seed) {
  let r = new Random(seed >>> 0);
  let rows = Math.max(1, Math.trunc(Math.ceil((h - z) / 0.119)));
  let step = (h - z) / rows;
  for (let j = 0; j < rows; j++) {
    let n = Math.max(1, Math.trunc(Math.round(length / 0.145)));
    let width = length / n,
      bottom = z + step * j;
    for (let i = 0; i < n + (j & 1); i++) {
      let x = width * (i + 0.5 - 0.5 * (j & 1)),
        l = Math.max(0, x - width * 0.5),
        t = Math.min(length, x + width * 0.5);
      let wood = new M(housesTone(tint, r.sample(0.806, 1.13)), 0.099);
      let d = r.sample(0.029, 0.042);
      let point = (u) => {
        let f = ((u - x) * 2) / width;
        return w.at(u, d, bottom - 0.05 * Math.sqrt(Math.max(0, 1 - f * f)));
      };
      let a = point(l);
      for (let k = 1; k <= 4; k++) {
        let b = point(l + (t - l) * k * 0.25);
        quad(
          a.clone(),
          b.clone(),
          w.at(l + (t - l) * k * 0.25, 0.008, bottom + step),
          w.at(l + (t - l) * (k - 1) * 0.25, 0.008, bottom + step),
          duplicate(wood),
        );
        quad(
          a.sub(w.out.scale(0.021)),
          b.sub(w.out.scale(0.021)),
          b.clone(),
          a.clone(),
          new M(housesTone(wood.col | 0, 0.72)),
        );
        a = b;
      }
    }
  }
}

export function stoneArch(w, c, radius, floor, spring, rise, top, depth, brick) {
  let left = c - radius,
    right = c + radius;
  let crown = w.at(c, 0, spring + rise);
  let point = (t) => {
    return w.at(c - radius * Math.cos(PI * t), 0, spring + rise * Math.sin(PI * t));
  };
  for (let j = 0; j < 20; j++) {
    let u = point(j / 20),
      v = point((j + 1) / 20);
    quad(u.clone(), v.clone(), v.add(Z.scale(top - v.z)), u.add(Z.scale(top - u.z)), duplicate(brick));
    quad(u.clone(), v.clone(), v.sub(w.out.scale(depth)), u.sub(w.out.scale(depth)), new M(0x927b64));
  }
  voussoirs(w, c, spring, radius, rise, 0.167, 0xb89f84, 19);
  for (let x of [left, right]) {
    let base = w.at(x, 0, floor);
    face(base.clone(), w.out.scale(-depth), Z.scale(spring - floor), duplicate(brick));
    let signedWidth = x == left ? -0.163 : 0.163;
    for (let z = floor; z < spring - 0.006; z += 0.231) {
      w.slab(
        Math.min(x, x + signedWidth),
        Math.max(x, x + signedWidth),
        -0.126,
        0.045,
        z,
        Math.min(z + 0.224, spring),
        new M(0x99806a),
      );
    }
    w.slab(x - 0.161, x + 0.161, -0.046, 0.111, spring - 0.1, spring + 0.014, new M(0xc7ab87));
  }
  w.slab(left - 0.193, right + 0.193, -0.221, 0.129, crown.z + 0.129, top, new M(0xc5b093));
  w.slab(left - 0.221, right + 0.221, -0.083, 0.157, top - 0.068, top + 0.02, new M(0x9c8d78));
}

export function oleary(p, f, w, t, z, floor) {
  let c = t.centre,
    a = p.a(),
    b = p.b(),
    mid = (a + b) * 0.5;
  let pl = t.level,
    depth = 0.89,
    cap = floor - 0.089;
  let radius = 0.736;
  brickwork(w, 0, c - radius, z, floor, duplicate(f.brick));
  brickwork(w, c + radius, a, z, floor, duplicate(f.brick));
  stoneArch(w, c, radius, pl, 2.695, 0.714, cap, depth, duplicate(f.brick));
  w.slab(c - radius, c + radius, -depth - 0.135, 0.027, pl - 0.143, pl, tile('sidewalk', 2.1, 0xd4c2aa));
  let recess = w.move(0, -depth);
  brickwork(recess, c - radius, c - 0.507, pl, floor, duplicate(f.brick));
  brickwork(recess, c + 0.507, c + radius, pl, floor, duplicate(f.brick));
  recess.flat(c - 0.507, c + 0.507, 0, pl + 2.577, floor, duplicate(f.brick));
  entry(recess, f, c, pl, p.no, pl + 2.577, true);
  w.flat(0, a, 0, cap, floor, duplicate(f.brick));
  sash(w, f, 0, a, floor, p.plate, c, 1.146, floor + 0.617, p.plate - 1.002, 0.551, 74, true);
  w.flat(b, p.width(), 0, z, p.plate, duplicate(f.brick));
  let cheek = 0.596,
    front = p.bayOut;
  let pts = [w.at(a, 0, 0), w.at(a + cheek, front, 0), w.at(b - cheek, front, 0), w.at(b, 0, 0)];
  let stained = new Finish(new M(0x684336), 0x593e30, 0xc3a37e, 0x4c3025);
  for (let j = 0; j < 3; j++) {
    let dir = pts[j + 1].sub(pts[j].clone());
    let wall = new housesWall(pts[j].clone(), dir.unit());
    let width = dir.len();
    plinth(wall, 0, width, z, j == 1, 67 + j);
    sash(
      wall,
      stained,
      0,
      width,
      z,
      floor,
      width * 0.5,
      width * (j == 1 ? 0.736 : 0.624),
      1.337,
      2.851,
      j == 1 ? 0.481 : 0.337,
      76 + j,
      true,
      0.479,
    );
    scallops(wall, width, z + 0.069, 1.216, 0x955d43, 213 + j);
    scallops(wall, width, 3.527, floor - 0.12, 0x83513a, 315 + j);
    wall.slab(0, width, -0.074, 0.083, 1.202, 1.284, new M(f.trim));
    wall.slab(0, width, -0.048, 0.086, floor - 0.126, floor + 0.02, new M(f.trim));
  }
  for (let x of [a - 0.043, b + 0.028]) {
    w.slab(x - 0.135, x + 0.135, -0.06, 0.168, z, floor - 0.06, duplicate(f.brick));
    for (let h of [z + 0.077, 2.669, floor - 0.218]) {
      w.slab(x - 0.158, x + 0.158, 0.011, 0.207, h, h + 0.108, new M(0xb6a086));
      w.slab(x - 0.19, x + 0.19, 0.164, 0.247, h + 0.083, h + 0.148, new M(0xcebc9f));
    }
  }
  w.slab(a - 0.031, b + 0.031, -0.034, front + 0.105, floor - 0.112, floor + 0.082, new M(0x65483b));
  w.slab(a - 0.062, b + 0.062, front + 0.071, front + 0.169, floor - 0.043, floor + 0.051, new M(0xc1aa8d));
  for (let j = 0; j < 2; j++) {
    let u = j ? mid : a,
      v = j ? b : mid;
    sash(w, f, u, v, floor, p.plate, (u + v) * 0.5, 0.921, floor + 0.304, p.plate - 1.013, 0.477, p.no + j + 3);
  }
  let h = floor + 0.082,
    l = a + 0.103,
    r = b - 0.103,
    d = front + 0.011;
  railing(w, l, r, d, h, f.trim, f.sash, true);
  for (let x of [l, r]) {
    let side = new housesWall(w.at(x, 0, 0), w.out.clone());
    railing(side, 0.063, d, 0, h, f.trim, f.sash, true);
    turned(w, x, d, h, p.plate - 0.201 - h, 0.09, f.trim, true);
    turned(w, x, 0.136, h, p.plate - 0.201 - h, 0.086, f.trim, true);
  }
  fret(w, l, r, d, p.plate - 0.251, f);
  w.slab(l - 0.094, r + 0.094, d - 0.118, d + 0.077, p.plate - 0.274, p.plate - 0.171, new M(f.trim));
}

export function officePorch(p, f) {
  let side = new housesWall(p.facing().at(p.width(), 0, 0), X.scale(-1));
  let t = new Porch(p);
  t.centre = p.front - 118.75;
  t.half = 0.722;
  t.deck = 1.839;
  t.start = t.centre - 1.056;
  t.end = t.centre + 1.056;
  t.steps = 4;
  t.level = 0.803;
  t.toe = t.deck + 3 * t.tread;
  t.ceiling = 3.455;
  makePorch(p, side, t, f);
  for (let x of [t.start + 0.077, t.end - 0.077]) {
    bracket(side, x, 0.015, t.ceiling - 0.018, 1.107, f.trim, true);
    let returnWall = new housesWall(side.at(x, 0, 0), side.out.clone());
    fret(returnWall, 0.105, t.deck - 0.116, 0, t.ceiling - 0.039, f);
  }
}

// Tall former mercantile windows at Spadina and Willcocks. The transom
// muntins and the coloured glass remain separate from the display lights.
export function shopWindow(w, a, b, f, count, deep) {
  let colors = [0x775445, 0xb79a51, 0x64817d, 0x738d8a, 0xb2934c, 0x874a41];
  let length = b - a,
    base = 0.614,
    head = 2.764,
    top = 3.326;
  w.slab(a, b, -0.542, 0.038, 0.105, 0.272, tile('grit', 1.5, 0xaa9a81));
  w.slab(a, b, -0.303, 0.047, 0.269, base, new M(f.trim));
  w.slab(a - 0.011, b + 0.011, -0.094, 0.114, base - 0.056, base + 0.044, new M(f.sash));
  w.slab(a, b, -0.384, 0.056, head - 0.057, head + 0.065, new M(f.trim));
  w.slab(a, b, 0.003, 0.089, head - 0.028, head + 0.031, new M(f.sash));
  w.slab(a, b, -0.193, 0.081, top - 0.01, top + 0.152, new M(f.trim));
  w.slab(a - 0.032, b + 0.032, -0.055, 0.132, top + 0.139, top + 0.232, new M(f.sash));
  w.slab(a, b, -0.294, 0.061, top + 0.229, 3.888, new M(f.trim));
  w.slab(a, b, -0.056, 0.139, 3.827, 3.938, new M(f.sash));
  w.slab(a - 0.043, b + 0.043, 0.026, 0.246, 3.91, 3.989, new M(f.trim));
  for (let i = 0; i < count; i++) {
    let l = a + (i * length) / count,
      r = l + length / count;
    w.slab(l + 0.115, r - 0.115, 0.041, 0.084, 0.313, 0.515, new M(0x3e493f));
    w.slab(l + 0.154, r - 0.154, 0.081, 0.091, 0.339, 0.48, new M(f.trim));
    w.flat(l + 0.011, r - 0.011, -0.095, base + 0.019, head, new M(0xd9e3dd, -6));
    let border = (r - l) / 6;
    for (let j = 0; j < 6; j++) {
      let x = l + j * border;
      w.slab(x + 0.003, x + border - 0.003, -0.124, -0.106, head + 0.047, top, new M(colors[j], 0.356));
      w.slab(x - 0.008, x + 0.007, -0.153, -0.062, head + 0.034, top, new M(0x4c4f44));
      let origin = w.at(x, -0.066, head + 0.193);
      rod(origin.clone(), origin.add(w.u.scale(border)).add(Z.scale(0.164)), 0.006, new M(0x403e37), 4);
      rod(origin.add(Z.scale(0.164)), origin.add(w.u.scale(border)), 0.006, new M(0x403e37), 4);
    }
    w.flat(l, r, -0.048, head + 0.046, top - 0.01, new M(0xd8cea2, -6));
  }
  for (let i = 0; i <= count; i++) {
    let x = a + (length * i) / count;
    w.slab(x - 0.051, x + 0.051, -0.141, 0.047, base, top + 0.067, new M(f.trim));
    w.slab(x - 0.024, x + 0.024, 0.037, 0.066, base, head - 0.017, new M(f.sash));
    if (i == 0 || i == count) {
      turned(w, x, 0.109, base + 0.014, top - base - 0.019, 0.059, f.trim, true);
    }
  }
  if (deep) {
    w.slab(a, b, -0.324, -0.068, base - 0.085, base + 0.008, new M(0x685c4f));
    for (let j = 0; j < count; j++) {
      let x = a + (j * length) / count,
        z = head - 0.461 - (j % 3) * 0.17;
      w.flat(x + 0.035, x + length / count - 0.035, -0.289, z, head, new M(0xa69277));
      w.slab(x + 0.032, x + length / count - 0.032, -0.319, -0.26, z - 0.026, z + 0.026, new M(f.sash));
    }
  }
}

export function mercantile() {
  group('Spadina / 594 corner mercantile and west wing');
  let x0 = 106.87,
    wing = 116.72,
    east = 126.36,
    y0 = 15.09,
    y1 = 19.924;
  let total = east - x0,
    length = east - wing,
    width = y1 - y0,
    back = wing - x0;
  let front = new housesWall(new V(east, y0, 0), Y.clone()),
    side = new housesWall(new V(x0, y0, 0), X.clone());
  let f = new Finish(coating(0xc8b99e), 0x2b403a, 0xc7b699, 0x513027, 0x414344);
  let rough = duplicate(f);
  rough.brick = tile('grit', 2.4, 0xf4e6d6);
  let e = 7.33,
    rise = 3.057;
  side.slab(0, back, -width, -1.574, 0.048, 6.876, duplicate(rough.brick));
  side.slab(0, 0.13, -1.591, 0, 0.096, 6.838, duplicate(rough.brick));
  side.slab(0, back, -width, 0.067, 6.801, 6.926, new M(f.trim));
  side.slab(-0.066, back + 0.04, -width - 0.059, 0.167, 6.915, 7.039, new M(0x6b675f));
  side.slab(0, back, -0.104, 0.044, 0.143, 0.496, tile('grit', 1.96, 0xb1a598));
  side.slab(0, back, -0.106, 0.071, 3.52, 3.657, new M(0xcab394));
  let split = [0, 3.267, 5.762, 7.123, back];
  for (let i = 0; i < 4; i++) {
    let a = split[i],
      b = split[i + 1],
      c = (a + b) * 0.5;
    let door = i == 1 || i == 3;
    if (door) {
      c = i == 1 ? 111.4 - x0 : 115.2 - x0;
      side.flat(a, c - 0.509, 0, 0.496, 3.53, duplicate(f.brick));
      side.flat(c + 0.509, b, 0, 0.496, 3.53, duplicate(f.brick));
      side.flat(c - 0.509, c + 0.509, 0, 3.021, 3.54, duplicate(f.brick));
      entry(side, f, c, 0.474, 0, 3.021, false);
      side.slab(c - 0.769, c + 0.769, -0.015, 0.589, 0.135, 0.474, tile('grit', 2, 0xddcfc1));
      side.slab(c - 0.769, c + 0.769, 0.581, 0.886, 0.125, 0.311, tile('sidewalk', 2, 0xd9ccc2));
      side.obstacle(c - 0.767, c + 0.767, 0, 0.882);
    } else {
      sash(side, f, a, b, 0.493, 3.53, c, i == 2 ? 0.764 : 1.13, 1.13, 3.037, 0, 53 + i);
    }
    sash(side, f, a, b, 3.63, 6.839, c, i == 2 ? 0.784 : 1.066, 4.135, 6.196, 0, 69 + i);
  }
  downspout(side, 0.287, 6.883, 0.148, f);
  shopWindow(front, 0.085, width - 1.19, f, 2, true);
  let door = front.move(0, -0.934);
  entry(door, f, width - 0.629, 0.238, 594, 3.086, false);
  door.flat(width - 1.243, width, 0, 3.061, 4.013, duplicate(rough.brick));
  front.slab(width - 1.261, width - 1.16, -0.956, 0.043, 0.113, 3.99, new M(f.trim));
  front.slab(width - 0.076, width, -0.997, 0.018, 0.113, 3.99, new M(f.trim));
  front.slab(width - 1.26, width, -1.165, 0.221, 0.108, 0.243, tile('grit', 2.4, 0xd8c7bc));
  front.slab(width - 1.26, width, -1.081, 0.043, 3.926, 4.017, new M(f.trim));
  for (let i = 0; i < 2; i++) {
    let a = i * width * 0.5,
      b = a + width * 0.5;
    sash(front, f, a, b, 3.967, e, (a + b) * 0.5, 1.261, 4.298, 6.57, 0.136, 84 + i);
  }
  let end = total - 3.526;
  shopWindow(side, end, total - 0.062, f, 2, false);
  side.slab(end - 0.024, end + 0.037, -2.032, 0.036, 0.097, 3.984, new M(f.trim));
  side.slab(end, total, -0.378, -0.031, 0.148, 0.631, new M(0x756452));
  side.slab(end, total, -2.051, -0.028, 3.886, 4.036, new M(0x534f43));
  side.slab(back + 0.021, end, -0.12, 0.063, 0.135, 0.657, tile('grit', 2.2, 0xc5b8a8));
  for (let i = 0; i < 2; i++) {
    let a = back + i * (end - back) * 0.5,
      b = a + (end - back) * 0.5;
    sash(side, f, a, b, 0.635, 3.979, (a + b) * 0.5, 1.095, 1.305, 3.287, 0.089, 62 + i);
  }
  for (let i = 0; i < 3; i++) {
    let a = back + (i * length) / 3,
      b = a + length / 3;
    sash(side, f, a, b, 3.976, e, (a + b) * 0.5, 1.193, 4.398, 6.602, 0.103, 76 + i);
  }
  side.slab(back, total, -0.059, 0.054, 3.861, 4.021, new M(0xc5ae90));
  side.slab(back, total, -width, -width + 0.12, 0.066, e, duplicate(rough.brick));
  side.slab(back, back + 0.11, -width, -0.064, 6.81, e, duplicate(rough.brick));
  let apex = back + length * 0.5,
    h = e + rise;
  for (let d of [0.03, -width]) {
    let p = side.at(back, d, e),
      q = side.at(total, d, e),
      r = side.at(apex, d, h);
    if (d < 0) {
      quad(p.clone(), q.clone(), r.clone(), r.clone(), duplicate(rough.brick));
      continue;
    }
    let half = 1.384,
      k = h - (rise * half) / (length * 0.5);
    let l = side.at(apex - half, d, k),
      m = side.at(apex + half, d, k);
    quad(p.clone(), side.at(apex - half, d, e), l.clone(), l.clone(), duplicate(rough.brick));
    quad(side.at(apex + half, d, e), q.clone(), m.clone(), m.clone(), duplicate(rough.brick));
    quad(l.clone(), m.clone(), r.clone(), r.clone(), duplicate(rough.brick));
    for (let i = 0; i < 2; i++) {
      let a = apex + (i - 1) * half,
        b = a + half;
      sash(side.move(0, d), f, a, b, e, k, (a + b) * 0.5, 0.787, e + 0.24, e + 1.725, 0.171, i + 44);
    }
  }
  for (let x of [back - 0.204, total + 0.197]) {
    let p = side.at(x, 0.223, e - 0.12),
      q = side.at(apex, 0.223, h);
    roofSlope(
      p.clone(),
      q.clone(),
      q.sub(side.out.scale(width + 0.421)),
      p.sub(side.out.scale(width + 0.421)),
      f.roof,
      25,
      Math.trunc(x * 91),
    );
    vergeBoard(side, x, e - 0.12, apex, h, 0.287, 0.17, f.trim);
    vergeBoard(side, x, e - 0.12, apex, h, 0.312, 0.056, f.sash);
  }
  side.slab(back - 0.102, total + 0.115, -0.05, 0.182, e - 0.133, e + 0.021, new M(f.sash));
  side.slab(back - 0.113, total + 0.118, 0.018, 0.196, e - 0.045, e + 0.023, new M(f.trim));
  let cross = new Plot(594, StCroix, y0, y1, east, wing, x0, e, rise * 0.903, y0 + 0.412, y1 - 0.412, 0.13, 0);
  crossGable(cross, rough, front);
  front.slab(0, width, -0.035, 0.208, e - 0.146, e + 0.042, new M(f.trim));
  downspout(side, back + 0.15, e - 0.086, 0.16, f);
  chimney(side, back + 2.109, -width + 0.756, 8.376, 10.248, duplicate(rough.brick));
  side.obstacle(0, total, -width, 0);
}
