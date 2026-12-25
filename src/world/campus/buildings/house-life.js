import { M, group } from '../../../engine/geometry/context.js';
import { housesTone, paintedWood, Random, housesWall } from './house-joinery.js';
import { Z, X } from '../../../simulation/campus/coordinates.js';
import { face, rod, PI } from '../core/geometry.js';
import { housesRadial, housesPlace, Lily, Violet, leafTri, folded } from '../landscape/house-flora.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { Porch } from './house-porches.js';
import { palette } from './house-facades.js';
import { OLeary } from './house-roofs.js';
import { pot as _pot } from '../landscape/house-gardens.js';
import { lots } from './house-lots.js';

export function letterbox(w, x, level, shade) {
  let z = level + 1.145;
  w.slab(x - 0.123, x + 0.123, -0.027, 0.119, z - 0.162, z + 0.127, new M(shade, 0.214));
  w.slab(x - 0.121, x + 0.121, 0.118, 0.131, z - 0.153, z + 0.073, new M(housesTone(shade, 1.077), 0.247));
  let p = w.at(x - 0.139, 0.14, z + 0.108),
    edge = w.u.scale(0.278);
  let travel = w.out.scale(-0.168).add(Z.scale(0.058));
  face(p.clone(), edge.clone(), travel.clone(), new M(housesTone(shade, 1.16), 0.288));
  face(p.sub(Z.scale(0.023)), edge.clone(), Z.scale(0.023), new M(shade, 0.23));
  w.slab(x - 0.083, x + 0.083, 0.129, 0.137, z - 0.014, z + 0.029, new M(0xafa181));
  w.slab(x - 0.076, x + 0.076, 0.134, 0.139, z - 0.009, z + 0.023, new M(0x63594c));
  w.slab(x - 0.035, x + 0.035, 0.129, 0.154, z - 0.109, z - 0.086, new M(0xbfa976, 0.366));
}

export function lantern(w, x, h, shade, glass, lit) {
  let dark = housesTone(shade, 0.777);
  let metal = new M(dark, 0.197);
  w.slab(x - 0.057, x + 0.057, -0.029, 0.027, h - 0.105, h + 0.128, metal);
  rod(w.at(x, 0.019, h + 0.056), w.at(x, 0.207, h + 0.132), 0.014, metal, 6);
  let centre = w.at(x, 0.205, h - 0.056);
  rod(
    centre.sub(Z.scale(0.124)),
    centre.add(Z.scale(0.113)),
    0.071,
    new M(lit ? 0xe9c886 : 0xc9c1a5, lit ? 1.237 : 0.179),
    6,
    0.094,
  );
  rod(centre.sub(Z.scale(0.151)), centre.sub(Z.scale(0.113)), 0.045, metal, 6, 0.085);
  rod(centre.add(Z.scale(0.108)), centre.add(Z.scale(0.177)), 0.117, metal, 6, 0.033);
  rod(centre.add(Z.scale(0.161)), centre.add(Z.scale(0.215)), 0.012, new M(0xa38d5b, 0.311), 6);
  if (glass) {
    for (let k = 0; k < 6; k++) {
      let n = housesRadial((k * PI) / 3);
      rod(
        centre.add(n.scale(0.071)).sub(Z.scale(0.126)),
        centre.add(n.scale(0.095)).add(Z.scale(0.122)),
        0.006,
        metal,
        4,
      );
    }
  } else {
    w.wallEdge(x, 0.205, h - 0.139, h - 0.116, 0.083, metal, 6);
  }
}

export function threshold(w, x, z, d, seed) {
  if (d < 0.462) {
    return;
  }
  let tint = seed % 3 ? 0x614835 : 0x373634;
  let width = seed % 5 ? 0.71 : 0.827,
    depth = Math.min(d - 0.11, 0.491);
  w.slab(x - width * 0.5, x + width * 0.5, 0.087, 0.087 + depth, z, z + 0.016, new M(0x373431));
  w.slab(
    x - width * 0.5 + 0.037,
    x + width * 0.5 - 0.037,
    0.123,
    0.062 + depth,
    z + 0.012,
    z + 0.021,
    new M(tint, -0.694),
  );
  if (seed % 4) {
    for (let j = 0; j < 9; j++) {
      let a = x - 0.396 * width + 0.1 * width * j;
      w.slab(a, a + 0.015, 0.142, depth + 0.038, z + 0.018, z + 0.023, new M(housesTone(tint, 1.106)));
    }
  }
}

export function housesSeat(w, x, d, z, width, paint) {
  let wood = paintedWood(paint),
    dark = paintedWood(housesTone(paint, 0.872));
  let l = x - width * 0.5,
    r = x + width * 0.5;
  for (let u of [l + 0.065, r - 0.065]) {
    for (let k of [d + 0.063, d + 0.407]) {
      w.slab(u - 0.029, u + 0.029, k - 0.029, k + 0.029, z, z + 0.658, duplicate(wood));
    }
    w.slab(u - 0.043, u + 0.043, d - 0.025, d + 0.497, z + 0.626, z + 0.673, duplicate(wood));
    w.slab(u - 0.034, u + 0.034, d, d + 0.473, z + 0.356, z + 0.427, duplicate(dark));
  }
  for (let t of [d + 0.052, d + 0.401]) {
    w.slab(l + 0.041, r - 0.041, t, t + 0.046, z + 0.337, z + 0.393, duplicate(dark));
  }
  for (let j = 0; j < 6; j++) {
    let t = d + j * 0.079;
    w.slab(l, r, t, t + 0.071, z + 0.402, z + 0.439, duplicate(wood));
  }
  let axis = Z.scale(0.459).sub(w.out.scale(0.138));
  let board = (a, b, start, height, mat) => {
    let p = w.at(a, d + 0.021, z + 0.432).add(axis.scale(start)),
      e = w.u.scale(b - a),
      t = axis.scale(height);
    face(p.clone(), e.clone(), t.clone(), mat);
    face(p.add(t), e.clone(), w.out.scale(-0.026), mat);
    face(p.clone(), w.out.scale(-0.026), t.clone(), mat);
    face(p.add(e), w.out.scale(-0.026), t.clone(), mat);
  };
  board(l, r, 0.909, 0.151, duplicate(wood));
  let n = Math.max(4, Math.trunc(width / 0.094));
  for (let j = 0; j < n; j++) {
    let a = l + (j * width) / n;
    board(a + 0.009, a + width / n - 0.008, 0, 0.945, duplicate(j % 3 ? wood : dark));
  }
}

export function flowerBasket(w, x, d, ceiling, seed) {
  let top = w.at(x, d, ceiling),
    pot = top.sub(Z.scale(0.714 + 0.037 * (seed % 4)));
  let tint = seed % 3 ? 0x785441 : 0x45463f;
  rod(top.sub(Z.scale(0.069)), top.add(Z.scale(0.013)), 0.012, new M(0x3b3a30), 5);
  for (let k = 0; k < 3; k++) {
    let dir = housesRadial((PI * k * 2) / 3);
    rod(top.sub(Z.scale(0.051)), pot.add(dir.scale(0.212)), 0.0047, new M(0x474335, 0.17), 4);
  }
  rod(pot.sub(Z.scale(0.172)), pot.clone(), 0.096, new M(tint), 11, 0.214);
  rod(pot.sub(Z.scale(0.022)), pot.add(Z.scale(0.012)), 0.223, new M(housesTone(tint, 1.146)), 11);
  rod(pot.add(Z.scale(0.012)), pot.add(Z.scale(0.016)), 0.195, new M(0x432d1c, -0.693), 10);
  housesPlace(seed % 2 ? Lily : Violet, pot.add(Z.scale(0.008)), seed * 0.45, 0.704, 0.562);
  let r = new Random((seed * 329) >>> 0);
  let leaf = seed % 3 == 0 ? 0x586b26 : 0x335529;
  for (let i = 0; i < 12; i++) {
    let dir = housesRadial(r.sample(-3.14, 3.14));
    let q = pot.add(dir.scale(0.081)).add(Z.scale(0.012));
    let reach = r.sample(0.227, 0.412);
    for (let j = 0; j < 6; j++) {
      let p = pot.add(dir.scale(0.192 + reach * 0.11 * (j + 1))).add(Z.scale(0.1 - 0.008 * j * j));
      leafTri(q.clone(), q.add(Z.cross(dir).scale(0.006)), p.clone(), 0, 0, 1, 0, 0, 1, 0x3b5423);
      let arm = housesRadial(i * 2.4 + j * 2.17);
      folded(
        p.clone(),
        p.add(arm.scale(0.058)).sub(Z.scale(0.033)),
        Z.cross(arm).scale(0.03),
        Z.scale(0.021),
        housesTone(leaf, r.sample(0.67, 1.267)),
        false,
      );
      q = p;
    }
  }
}

export function porchLife(p) {
  let w = p.facing();
  let t = new Porch(p);
  let f = palette(p);
  let c = t.centre,
    z = t.level;
  let left = c < p.a();
  let span = Math.min(0.847, (left ? p.a() : p.width() - p.b()) * 0.5 - 0.079);
  let side = left ? 1 : -1;
  if (p.kind == OLeary) {
    lantern(w, c + 0.742, z + 1.881, 0x524438, true, true);
    threshold(w.move(0, -0.863), c, z, 1.41, p.no);
    return;
  }
  if (!p.simple() || p.no % 4 == 0) {
    let light = c + side * span;
    let box = c - side * (span - 0.036);
    if (p.no % 3 != 1 || p.no == 94) {
      lantern(w, light, z + 1.912, p.no % 3 ? 0x433b31 : 0x524a3c, !p.simple(), p.no % 3 == 2);
    }
    if (p.no % 4 && span > 0.731) {
      letterbox(w, box, z, p.no % 3 ? 0x41443a : 0x696762);
    }
    if (p.no % 5 != 3) {
      threshold(w, c, z, t.deck, p.no);
    }
    if (!p.simple() && p.no % 3 == 0) {
      w.slab(c + 0.566, c + 0.606, 0.067, 0.088, z + 1.198, z + 1.323, new M(0x7e6945));
      rod(w.at(c + 0.587, 0.084, z + 1.257), w.at(c + 0.587, 0.098, z + 1.257), 0.014, new M(0xd3c6b6), 7);
    }
  }
  if (p.simple()) {
    return;
  }
  let mid = (p.a() + p.b()) * 0.5,
    d = p.bayOut + 0.269;
  if (t.full) {
    if (p.no == 93 || p.no == 100) {
      housesSeat(w, mid, d, z, 1.421, 0xd1c9b8);
    }
    if (p.no == 87 || p.no == 84 || p.no == 95) {
      housesSeat(w, mid - 0.198, d, z, 0.654, p.no == 87 ? 0x62422c : 0xafa088);
    }
    if (p.no == 82 || p.no == 91) {
      housesSeat(w, mid - 0.454, d, z, 0.641, 0x6c5241);
      housesSeat(w, mid + 0.406, d, z, 0.62, 0x6c5241);
    }
    if (p.no == 87 || p.no == 84 || p.no == 93 || p.no == 96 || p.no == 80) {
      flowerBasket(w, mid + 0.715, t.deck - 0.31, t.ceiling, p.no);
    }
    if (p.no == 87 || p.no == 100 || p.no == 89 || p.no == 91 || p.no == 78) {
      _pot(w, mid - 0.923, t.deck - 0.41, z, p.no, 0.804);
    }
    if (p.no == 84 || p.no == 82 || p.no == 87) {
      for (let x = 0.36; x < p.width() - 0.166; x += 0.557) {
        w.slab(x, x + 0.068, 0, t.deck - 0.268, t.ceiling - 0.049, t.ceiling + 0.021, new M(housesTone(f.sash, 0.812)));
      }
    }
  }
  if (p.no == 87) {
    let side = new housesWall(w.at(0, -4.72, 0), w.out.clone());
    for (let x of [0.139, 2.562, 4.558]) {
      for (let k of [-1, 1]) {
        if (x < 0.2 && k < 0) {
          continue;
        }
        rod(
          side.at(x, 1.012, t.ceiling - 0.628),
          side.at(x + 0.478 * k, 1.012, t.ceiling - 0.09),
          0.038,
          new M(f.trim),
          6,
        );
        rod(
          side.at(x, 1.012, t.ceiling - 0.454),
          side.at(x + 0.347 * k, 1.012, t.ceiling - 0.089),
          0.025,
          new M(f.sash),
          6,
        );
      }
    }
    flowerBasket(side, 1.363, 0.749, t.ceiling, 43);
    _pot(side, 0.477, 0.339, z, 51, 0.95);
  }
  if (p.no == 592) {
    let side = new housesWall(p.facing().at(p.width(), 0, 0), X.scale(-1));
    let anchor = p.front - 118.75;
    lantern(side, anchor - 0.733, 2.724, 0x4b4336, true, true);
    letterbox(side, anchor + 0.741, 0.803, 0x26362e);
    threshold(side, anchor, 0.803, 1.624, 592);
  }
}

export function details() {
  group('Willcocks / domestic joinery, porch lights and seating');
  for (let p of lots) {
    porchLife(p);
  }
}
