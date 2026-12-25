import { label } from './letters.js';
import { scene, M } from '../../../engine/geometry/context.js';
import { V, duplicate, clamp } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { face, quad, PI, rod, silver, iron, ring, steel } from '../core/geometry.js';

export class Panel {
  constructor(center, across, vertical) {
    this.o = center.clone();
    this.u = across.unit();
    this.t = vertical.unit();
    this.n = this.u.cross(this.t.clone()).unit();
    this.w = across.len();
    this.h = vertical.len();
    {
    }
  }
  pt(a, b, d = 0) {
    return this.o
      .add(this.u.scale((a - 0.5) * this.w))
      .add(this.t.scale((b - 0.5) * this.h))
      .add(this.n.scale(d));
  }
  print(s, x, y, dx, dy, m, at = 0.009, thick = 0.004, turn = 0) {
    if (!s.length) {
      return;
    }
    let r = this.u.scale(Math.cos(turn)).add(this.t.scale(Math.sin(turn))),
      up = this.t.scale(Math.cos(turn)).sub(this.u.scale(Math.sin(turn))),
      p = this.pt(x, y, at);
    if (turn == 0 && this.t.z == 1) {
      label(s, p.clone(), this.u.clone(), this.w * dx, this.h * dy, thick, m);
      return;
    }
    let first = scene.v.length;
    label(s, new V(), X.clone(), this.w * dx, this.h * dy, thick, m);
    let rotate = (a) => {
      return r.scale(a.x).add(up.scale(a.z)).sub(this.n.scale(a.y));
    };
    for (let j = first; j < scene.v.length; ++j) {
      let a = scene.v[j];
      a.p = p.add(rotate(a.p.clone()));
      a.n = rotate(a.n.clone()).unit();
    }
  }
  slab(x, y, dx, dy, m, depth = 0.004, at = 0.001) {
    let p = this.pt(x - 0.5 * dx, y - 0.5 * dy, at),
      a = this.u.scale(dx * this.w),
      b = this.t.scale(dy * this.h),
      c = this.n.scale(depth);
    face(p.add(c), a.clone(), b.clone(), m);
    face(p.clone(), a.clone(), c.clone(), m);
    face(p.add(a), b.clone(), c.clone(), m);
    face(p.add(b), c.clone(), a.clone(), m);
    face(p.clone(), c.clone(), b.clone(), m);
  }
  disc(x, y, dx, dy, m, at = 0.009, steps = 16) {
    let p = this.pt(x, y, at);
    let point = (f) => {
      return p.add(this.u.scale(Math.cos(f) * this.w * dx * 0.5)).add(this.t.scale(Math.sin(f) * this.h * dy * 0.5));
    };
    for (let j = 0; j < steps; j++) {
      quad(p.clone(), point((j * 2 * PI) / steps), point(((j + 1) * 2 * PI) / steps), p.clone(), m);
    }
  }
  line(a, b, x, y, r, m, d = 0.012) {
    rod(this.pt(a, b, d), this.pt(x, y, d), r, m, 5);
  }
  dish(x, y, dx, dy, k) {
    this.disc(x, y, dx, dy, new M(0xe8dbba), 0.008);
    this.disc(x, y, dx * 0.89, dy * 0.89, new M(k % 2 ? 0x6f2b1c : 0xa5431b), 0.009);
    for (let j = 0; j < 7; j++) {
      let a = j * 2.4 + k,
        b = 0.127 * Math.sqrt(j);
      this.disc(
        x + dx * b * Math.cos(a),
        y + dy * b * Math.sin(a),
        dx * (0.216 - 0.009 * j),
        dy * 0.186,
        new M([0xe8b351, 0x73903a, 0xde8b4a, 0x96352a, 0x80933b][(k + j) % 5]),
        0.01 + 0.0004 * j,
        6,
      );
    }
  }
}

export const paper = 0xe9dec3;

export const plum = 0x85212d;

export const tea = 0x215952;

export function stand(a, across, vertical, key) {
  let p = new Panel(a.add(across.add(vertical).scale(0.5)), across.clone(), vertical.clone());
  let clinic = key === 'matClinic',
    salon = key === 'barber',
    chalk = key === 'matChalk',
    spicy = key === 'matSpicy',
    massage = key === 'massage';
  let bg = spicy ? 0x982618 : chalk ? 0x2b292c : key === 'matCoupons' ? 0x932338 : clinic ? 0xe5d5b4 : 0xe3dcd0;
  p.slab(0.5, 0.5, 1, 1, new M(bg), 0.01, -0.01);
  for (let x of [0.045, 0.955]) {
    for (let y of [0.034, 0.966]) {
      rod(p.pt(x, y), p.pt(x, y, 0.01), 0.006, new M(silver, 0.62), 7);
    }
    p.slab(x, 0.5, 0.009, 0.872, new M(chalk ? 0xb99b72 : 0x654336), 0.002);
  }
  for (let y of [0.049, 0.951]) {
    p.slab(0.5, y, 0.886, 0.005, new M(chalk ? paper : 0x774538), 0.002);
  }
  if (chalk) {
    p.print('东北烤串', 0.5, 0.846, 0.732, 0.092, new M(paper));
    p.slab(0.5, 0.738, 0.71, 0.004, new M(paper));
    p.print('BBQ', 0.5, 0.662, 0.388, 0.079, new M(paper));
    p.print('SPECIAL', 0.5, 0.239, 0.66, 0.061, new M(0xe8c286));
    for (let x of [0.28, 0.47, 0.66]) {
      p.line(x - 0.08, 0.374, x + 0.08, 0.561, 0.004, new M(paper));
      for (let j = 0; j < 4; j++) {
        p.disc(x + j * 0.029 - 0.014, 0.452 + j * 0.036, 0.068, 0.026, new M(0xd1b596));
      }
    }
  } else {
    if (salon || clinic || massage) {
      p.slab(0.5, 0.834, 0.871, 0.196, new M(salon ? 0x24314b : plum));
      p.print(clinic ? '南美參茸藥行' : salon ? '浪 髮廊' : 'MASSAGE', 0.5, 0.839, 0.798, 0.078, new M(paper));
      p.print(clinic ? 'Herbs' : salon ? 'Annie HAIR' : 'RMT', 0.5, 0.65, 0.731, 0.063, new M(0x49322d));
      p.print(clinic ? 'ACUPUNCTURE' : salon ? 'ONLY CUT' : 'ACUPUNCTURE', 0.5, 0.31, 0.794, 0.051, new M(0x463129));
      p.slab(0.5, 0.164, 0.862, 0.141, new M(clinic ? 0x353c55 : salon ? 0x173854 : 0x752828));
      p.print(clinic ? 'MASSAGE' : salon ? '15 UP' : 'MASSAGE', 0.5, 0.165, 0.659, 0.072, new M(paper));
      if (salon) {
        for (let s of [1, -1]) {
          p.line(0.5 + s * 0.119, 0.545, 0.5 - s * 0.167, 0.389, 0.003, new M(iron));
          ring(p.pt(0.5 + s * 0.164, 0.558, 0.009), p.u.clone(), p.t.clone(), 0.021, 0.003, new M(iron), 11);
        }
      } else {
        for (let i = 0; i < 5; i++) {
          p.line(0.235 + i * 0.13, 0.405, 0.277 + i * 0.13, 0.53, 0.004, new M(tea));
          p.disc(0.225 + i * 0.13, 0.522, 0.083, 0.038, new M(tea));
        }
      }
    } else {
      let pot = key === 'matPot',
        coupon = key === 'matCoupons';
      p.slab(0.5, 0.856, 0.865, 0.146, new M(spicy ? 0xe1ac39 : coupon ? 0x5c1424 : plum));
      p.print(
        pot ? '福顺小馆' : spicy ? 'MALATANG' : coupon ? '悦来' : 'MENU',
        0.5,
        0.859,
        0.736,
        0.083,
        new M(spicy ? 0x673024 : paper),
      );
      p.print(
        pot ? 'STONE POT' : spicy ? '新品推荐' : coupon ? 'BUFFET' : 'SPECIAL',
        0.5,
        0.707,
        0.66,
        0.052,
        new M(spicy || coupon ? paper : plum),
      );
      for (let j = 0; j < 3; j++) {
        let left = Math.trunc(j % 2 == 0) == Math.trunc(pot);
        let y = 0.57 - 0.149 * j,
          x = left ? 0.3 : 0.695;
        p.dish(x, y, 0.341, 0.131, j + Math.trunc(pot));
        for (let k = 0; k < 3; k++) {
          p.slab(
            1 - x,
            y + 0.026 - k * 0.024,
            0.291 - k * 0.047,
            k ? 0.006 : 0.014,
            new M(k ? 0xb0845c : spicy || coupon ? 0xe9c684 : plum),
            0.001,
          );
        }
      }
      p.slab(0.5, 0.127, 0.869, 0.104, new M(spicy || coupon ? 0x147285 : plum));
      p.print(pot ? 'MENU' : coupon ? 'DINE IN' : 'COMBO', 0.5, 0.126, 0.59, 0.055, new M(paper));
    }
  }
}

export function chinatownHinges(x, y, w, h) {
  for (let s of [-1, 1]) {
    let p = new V(x, y + w * 0.513 * s, h + 0.18);
    rod(p.sub(Y.scale(0.025)), p.add(Y.scale(0.025)), 0.028, new M(0x55504a, 0.48), 10);
    rod(p.add(Y.scale(s * 0.025)), p.add(Y.scale(s * 0.032)), 0.015, new M(0xa8a49b, 0.54), 6);
    let toe = new V(x, y + s * w * 0.489, 0.391);
    for (let q of [-1, 1]) {
      let a = toe.add(X.scale(0.196 * q)).add(Z.scale(0.023));
      quad(a.clone(), toe.clone(), toe.add(Z.scale(0.016)), a.add(Z.scale(0.016)), new M(0x685f53));
      rod(a.sub(Y.scale(0.016)), a.add(Y.scale(0.016)), 0.007, new M(0x9b968f, 0.5), 6);
    }
    rod(toe.sub(Y.scale(0.013)), toe.add(Y.scale(0.013)), 0.009, new M(steel), 7);
    for (let i = 0; i < 12; i++) {
      let f = (i + 0.5) / 12 - 0.5;
      let c = toe.add(X.scale(f * 0.352)).add(Z.scale(0.141 * f * f + 0.035));
      ring(c.clone(), X.clone(), (i % 2 ? Y : Z).scale(0.66), 0.0145, 0.0026, new M(0x716858, 0.4), 7);
    }
  }
}

// Set each letter on its own tangent. The legs of the bowl and the suspended
// noodles are raised separately from the enamel disk.
export function roundel(mid, s) {
  let p = new Panel(mid.clone(), Y.scale(0.807 * s), Z.scale(0.807));
  rod(mid.sub(p.n.scale(0.009)), mid.clone(), 0.405, new M(0xe3a21a, 0.27), 48);
  ring(mid.add(p.n.scale(0.002)), p.u.clone(), Z.clone(), 0.406, 0.008, new M(0x524634, 0.42), 32);
  let ink = 0x251921;
  for (let i = 0; i < 3; i++) {
    let turn = 0.294 * (1 - i);
    p.print(1, 0.5 + (i - 1) * 0.193, 0.793 - 0.036 * Math.abs(i - 1), 0.152, 0.181, new M(ink), 0.007, 0.008, turn);
  }
  for (let i = 0; i < 7; i++) {
    let turn = 0.351 * (i - 3);
    p.print(
      1,
      0.5 + 0.374 * Math.sin(turn),
      0.493 - 0.374 * Math.cos(turn),
      0.099,
      0.112,
      new M(ink),
      0.007,
      0.008,
      turn,
    );
  }
  p.disc(0.5, 0.404, 0.348, 0.196, new M(0x921a19));
  p.slab(0.5, 0.315, 0.143, 0.027, new M(0x911c18), 0.009);
  p.disc(0.5, 0.469, 0.373, 0.083, new M(0xd6481c), 0.012);
  p.disc(0.5, 0.47, 0.334, 0.055, new M(0xf2bb39), 0.013);
  for (let k = 0; k < 3; k++) {
    for (let j = 0; j < 6; j++) {
      let a = (i) => {
        return p.pt(0.456 + 0.026 * k + 0.009 * Math.sin(i * 1.82), 0.47 + 0.024 * i, 0.014);
      };
      rod(a(j), a(j + 1), 0.0037, new M(0x8c2017), 6);
    }
  }
  for (let f of [0.589, 0.613]) {
    p.line(0.454, f, 0.75, f + 0.053, 0.005, new M(0x841b15), 0.014);
  }
}

export function bank(p) {
  p.print('RBC', 0.5, 0.156, 0.81, 0.179, new M(0xf6f0e1), 0.008, 0.009);
  let gold = new M(0xe9a836, 0.25);
  let stroke = (run, scale = 1) => {
    let last = run[0];
    for (let f of run) {
      if (!(f === last)) {
        p.line(last[0], last[1], f[0], f[1], p.w * 0.015 * scale, duplicate(gold), 0.01);
      }
      last = f;
    }
  };
  ring(p.pt(0.691, 0.499, 0.01), p.u.clone(), p.t.clone(), 0.189 * p.w, 0.012 * p.w, duplicate(gold), 20);
  ring(p.pt(0.691, 0.499, 0.01), p.u.scale(0.41), p.t.clone(), 0.189 * p.w, 0.009 * p.w, duplicate(gold), 16);
  for (let z of [0.448, 0.516, 0.582]) {
    p.line(0.54, z, 0.837, z, 0.009 * p.w, duplicate(gold));
  }
  stroke([
    [0.227, 0.889],
    [0.526, 0.889],
    [0.515, 0.806],
    [0.401, 0.785],
    [0.4, 0.726],
    [0.55, 0.707],
    [0.649, 0.634],
    [0.614, 0.57],
    [0.556, 0.65],
    [0.364, 0.679],
    [0.268, 0.766],
    [0.183, 0.795],
    [0.231, 0.846],
    [0.341, 0.826],
  ]);
  stroke(
    [
      [0.115, 0.804],
      [0.178, 0.696],
      [0.469, 0.569],
      [0.553, 0.47],
      [0.553, 0.406],
    ],
    1.55,
  );
  stroke(
    [
      [0.114, 0.672],
      [0.189, 0.582],
      [0.384, 0.486],
      [0.455, 0.393],
      [0.458, 0.346],
    ],
    1.49,
  );
  stroke(
    [
      [0.14, 0.546],
      [0.253, 0.461],
      [0.298, 0.385],
    ],
    1.41,
  );
  stroke(
    [
      [0.493, 0.321],
      [0.527, 0.358],
      [0.809, 0.356],
    ],
    1.24,
  );
}

// Ten Ren's alternating cards at the base of the window. Cups are tapered
// relief with rolled rims, straw and pearls on the opaque cards.
export function teaCard(x, y, z, w, i, j) {
  let p = new Panel(new V(x + w * 0.5, y - 0.03, z + 0.119), X.scale(w - 0.007), Z.scale(0.231));
  if (!i) {
    p.slab(0.5, 0.5, 1, 1, new M(0x214535));
    if (j) {
      p.print('TOP', 0.5, 0.547, 0.648, 0.346, new M(paper));
    } else {
      p.print('10', 0.5, 0.695, 0.516, 0.445, new M(paper));
      p.print('PICKS', 0.5, 0.204, 0.813, 0.201, new M(paper));
    }
    return;
  }
  let photo = (i + j) % 2;
  if (photo) {
    p.slab(0.5, 0.5, 1, 1, new M(0x548548));
    let a = p.pt(0.402, 0.183, 0.008),
      b = p.pt(0.604, 0.183, 0.008),
      c = p.pt(0.651, 0.792, 0.008),
      d = p.pt(0.356, 0.792, 0.008);
    quad(a.clone(), b.clone(), c.clone(), d.clone(), new M([0xb94a1b, 0x9d672d, 0xc6a679, 0x996245, 0x687a45][i % 5]));
    p.line(0.461, 0.535, 0.549, 0.91, 0.002, new M(0xe1c98e));
    p.slab(0.5, 0.785, 0.331, 0.049, new M(paper), 0.002, 0.01);
    for (let t = 0; t < 3; t++) {
      p.disc(0.44 + t * 0.054, 0.253 + 0.053 * (t % 2), 0.043, 0.046, new M(0x372523), 0.011, 7);
    }
  } else {
    p.slab(0.5, 0.5, 1, 1, new M(0xe6e1cc));
    p.print('TEA', 0.5, 0.644, 0.568, 0.174, new M(0x354b34));
    for (let k = 0; k < 3; k++) {
      p.slab(0.5, 0.405 - k * 0.066, 0.585 - 0.097 * k, 0.019, new M(0x65765b), 0.002, 0.007);
    }
  }
}

export function bespoke(a, b, c, d, m) {
  let k = scene.tiles[Math.trunc(m.tex)];
  if (k === 'matNotice' || k === 'potOpen') {
    let card = new Panel(a.add(b).add(c).add(d).scale(0.25), b.sub(a), d.sub(a));
    let bright = k === 'matNotice';
    Object.assign(m, new M(bright ? 0xd7c7a2 : 0x2a2424, 0.17));
    let ink = bright ? 0x87222d : 0xefb871;
    for (let h of [0.04, 0.96]) {
      card.slab(0.5, h, 0.919, 0.017, new M(ink));
    }
    if (bright) {
      card.print('OPEN', 0.5, 0.804, 0.866, 0.073, new M(ink));
      for (let j = 0; j < 6; j++) {
        let t = 0.647 - j * 0.087;
        card.slab(0.278, t, 0.334 - 0.04 * (j % 3), 0.019, new M(0x56443c));
        card.slab(0.746, t, 0.293, 0.017, new M(0x635b54));
      }
      card.disc(0.5, 0.131, 0.203, 0.057, new M(ink));
    } else {
      card.print('OPEN', 0.5, 0.481, 0.901, 0.129, new M(0xfe6047, -1.415));
      for (let y of [0.77, 0.273]) {
        card.slab(0.5, y, 0.538, 0.03, new M(ink));
        card.disc(0.157, y, 0.086, 0.034, new M(ink));
        card.disc(0.843, y, 0.086, 0.034, new M(ink));
      }
    }
    return true;
  }
  if (k === 'seoulSide') {
    Object.assign(m, new M(0x65403c, 0.0215));
    return true;
  }
  if (k === 'fushun') {
    let sign = new Panel(a.add(b).add(c).add(d).scale(0.25), b.sub(a), d.sub(a));
    Object.assign(m, new M(0xe5dbcf, 0.16));
    let ink = new M(0x342326, 0.21);
    sign.print('福顺小馆', 0.499, 0.398, 0.918, 0.532, ink, 0.006, 0.014);
    sign.print('FU SHUN STONE POT', 0.319, 0.829, 0.507, 0.101, ink, 0.006, 0.009);
    sign.disc(0.772, 0.824, 0.18, 0.073, ink, 0.008, 20);
    sign.disc(0.77, 0.857, 0.143, 0.111, ink, 0.011, 16);
    sign.disc(0.756, 0.931, 0.033, 0.039, ink, 0.015, 11);
    for (let j = 0; j < 26; j++) {
      let x = 0.597 + ((j * 0.193) % 0.352),
        y = 0.699 + ((j * 0.047) % 0.25);
      if (Math.abs(x - 0.774) > 0.1) {
        sign.disc(x, y, 0.009 + 0.004 * (j % 3), 0.018 + 0.005 * (j % 2), ink, 0.007, 6);
      }
    }
    return true;
  }
  let menu =
    k === 'matBuffet' ||
    k === 'matNoodle' ||
    k === 'matCombo' ||
    k === 'matDinner' ||
    k === 'matHot' ||
    k === 'matSpecial' ||
    k === 'matDimSum';
  let national = k === 'national' || k === 'nbFlag' || k === 'nbDoor';
  if (
    !menu &&
    !national &&
    !(k === 'kiosk') &&
    !(k === 'matTtc') &&
    !(k === 'branch') &&
    !(k === 'matShelter') &&
    !(k === 'royal') &&
    !(k === 'matCibc') &&
    !(k === 'west') &&
    !(k === 'lion')
  ) {
    return false;
  }
  let p = new Panel(a.add(b).add(c).add(d).scale(0.25), b.sub(a), d.sub(a));
  if (d.sub(a).z <= 0 || p.h > 3) {
    return false;
  }
  if (k === 'kiosk') {
    Object.assign(m, new M(0x183a2d, 0.24));
    p.print('Nature', 0.5, 0.881, 0.829, 0.106, new M(0xf3e9ce), 0.003, 0.005);
    p.print('makes every bite possible', 0.5, 0.757, 0.783, 0.036, new M(0xdfdbb8), 0.003, 0.005);
    p.disc(0.5, 0.418, 0.761, 0.478, new M(0xcdd7bf), 0.006, 36);
    p.disc(0.5, 0.418, 0.721, 0.454, new M(0xeff0d9), 0.008, 36);
    p.disc(0.5, 0.418, 0.619, 0.391, new M(0x60522a), 0.011, 28);
    for (let j = 0; j < 76; j++) {
      let a = 2.399 * j,
        r = 0.032 * Math.sqrt(j);
      p.disc(
        0.5 + r * Math.cos(a),
        0.418 + r * 0.637 * Math.sin(a),
        0.079 + 0.014 * (j % 3),
        0.034 + 0.012 * (j % 4),
        new M([0x72924f, 0x314526, 0xc04b29, 0xdba969, 0x842328, 0x567438, 0xe3d0a1][j % 7]),
        0.023 - 0.00013 * j,
        7,
      );
    }
    for (let i = 0; i < 3; i++) {
      p.slab(0.21, 0.132 - i * 0.026, 0.281 - 0.041 * i, 0.01, new M(0xc6cfac));
    }
  } else {
    if (k === 'matTtc') {
      Object.assign(m, new M(0xdddcd0, 0.14));
      p.slab(0.5, 0.936, 1, 0.128, new M(0x991728));
      p.print('TTC', 0.5, 0.93, 0.741, 0.049, new M(paper), 0.007, 0.003);
      p.slab(0.5, 0.787, 0.929, 0.089, new M(0x962334));
      p.print('505', 0.5, 0.786, 0.763, 0.049, new M(0xe8dfc2), 0.006, 0.003);
      p.print('305', 0.5, 0.689, 0.737, 0.048, new M(0x1b2f40), 0.006, 0.003);
      p.slab(0.5, 0.174, 0.864, 0.051, new M(0x2e3f51));
      p.print('SPADINA', 0.5, 0.174, 0.783, 0.018, new M(paper), 0.006, 0.003);
      p.slab(0.5, 0.064, 1, 0.116, new M(0x991828));
    } else {
      if (national) {
        Object.assign(m, new M(0x213448, 0.22));
        let tall = k === 'nbFlag',
          door = k === 'nbDoor';
        let x = tall ? 0.273 : 0.091,
          y = tall ? 0.85 : door ? 0.62 : 0.5;
        let w = tall ? 0.452 : door ? 0.211 : 0.188,
          h = tall ? 0.158 : door ? 0.409 : 0.606;
        for (let j = 0; j < 2; j++) {
          let l = x + j * w * 0.5,
            r = l + w * 0.506,
            t = y + (j ? -0.052 : 0.052);
          let a = p.pt(l, t - h * 0.49, 0.031),
            b = p.pt(r, t - h * 0.392, 0.031);
          let q = p.t.scale(h * p.h);
          quad(a.clone(), b.clone(), b.add(q), a.add(q), new M(0xb71234));
          let back = p.n.scale(-0.03);
          face(a.clone(), back.clone(), q.clone(), new M(0x6e1829));
          face(b.clone(), q.clone(), back.clone(), new M(0x6e1829));
          face(a.clone(), b.sub(a), back.clone(), new M(0x8b1931));
          face(a.add(q), back.clone(), b.sub(a), new M(0x8b1931));
        }
        p.print(
          'NATIONAL',
          tall ? 0.5 : 0.628,
          tall ? 0.592 : door ? 0.708 : 0.675,
          tall ? 0.81 : 0.571,
          tall ? 0.087 : door ? 0.132 : 0.249,
          new M(0xf1e5d4),
          0.006,
          0.019,
        );
        p.print(
          'BANK',
          tall ? 0.353 : 0.519,
          tall ? 0.469 : door ? 0.483 : 0.317,
          tall ? 0.488 : 0.341,
          tall ? 0.084 : door ? 0.151 : 0.249,
          new M(0xf1e5d4),
          0.006,
          0.019,
        );
        if (tall || door) {
          p.print(
            '加拿大國家銀行',
            0.5,
            tall ? 0.256 : 0.206,
            0.854,
            tall ? 0.081 : 0.169,
            new M(0xe9ddc9),
            0.005,
            0.013,
          );
        }
      } else {
        if (k === 'matCibc') {
          Object.assign(m, new M(0x941329, 0.13));
          p.print('CIBC', 0.097, 0.495, 0.101, 0.551, new M(paper), 0.004, 0.038);
          p.print('Banking Centre', 0.762, 0.5, 0.174, 0.342, new M(paper), 0.004, 0.029);
          p.print('銀行中心', 0.915, 0.505, 0.082, 0.392, new M(paper), 0.004, 0.029);
          for (let x of [0.168, 0.18]) {
            p.line(x, 0.819, x - 0.009, 0.501, 0.047, new M(paper), 0.023);
            p.line(x, 0.819, x + 0.009, 0.501, 0.047, new M(paper), 0.023);
            p.line(x, 0.183, x - 0.009, 0.501, 0.047, new M(paper), 0.023);
            p.line(x, 0.183, x + 0.009, 0.501, 0.047, new M(paper), 0.023);
          }
        } else {
          if (k === 'royal') {
            Object.assign(m, new M(0xdedacf, 0.198));
            p.print('royaltea', 0.421, 0.514, 0.543, 0.679, new M(0x211d23), 0.003, 0.019);
            p.print('皇茶', 0.839, 0.528, 0.17, 0.519, new M(0x211d23), 0.003, 0.019);
            p.slab(0.085, 0.407, 0.087, 0.246, new M(0x262128), 0.019, 0.002);
            for (let j = 0; j < 3; j++) {
              let x = 0.056 + j * 0.029;
              quad(
                p.pt(x - 0.014, 0.526, 0.022),
                p.pt(x + 0.014, 0.526, 0.022),
                p.pt(x, 0.741, 0.022),
                p.pt(x, 0.741, 0.022),
                new M(0x262128),
              );
            }
          } else {
            if (k === 'west') {
              Object.assign(m, new M(0x1c1921, 0.24));
              p.print('西域食府', 0.488, 0.784, 0.864, 0.282, new M(0xd8ad6b), 0.003, 0.016);
              p.print('Magical Taste of China', 0.5, 0.463, 0.897, 0.121, new M(0xdac8a3), 0.003, 0.011);
              p.print('476 DUNDAS ST.', 0.342, 0.163, 0.582, 0.103, new M(0xe0dcd1), 0.003, 0.009);
              p.slab(0.738, 0.169, 0.072, 0.204, new M(0x286140), 0.011);
              p.disc(0.739, 0.167, 0.047, 0.105, new M(0xe5c589), 0.014);
              p.slab(0.885, 0.222, 0.129, 0.019, new M(0xc3bba4));
              p.slab(0.885, 0.145, 0.097, 0.017, new M(0xc3bba4));
            } else {
              if (k === 'branch' || k === 'lion') {
                Object.assign(m, new M(0x142b66, 0.19));
                bank(p);
              } else {
                if (k === 'matShelter') {
                  Object.assign(m, new M(0x2d3e49));
                  p.slab(0.5, 0.724, 0.826, 0.43, new M(0xbac1b5));
                  p.print('505', 0.5, 0.739, 0.684, 0.267, new M(0x942233));
                  p.print('Dundas St W', 0.5, 0.392, 0.861, 0.067, new M(paper));
                  p.print('TTC', 0.5, 0.178, 0.404, 0.089, new M(paper));
                } else {
                  let bright = k === 'matSpecial' || k === 'matNoodle';
                  Object.assign(m, new M(bright ? 0xe1ddd1 : 0x792029, 0.11));
                  let ink = bright ? 0x8c2832 : paper;
                  let ht = Math.min(0.136, (0.23 * p.w) / p.h),
                    wt = Math.min(0.814, (p.h * ht * 5) / p.w);
                  if (p.h > 0.43 || !(k === 'matHot')) {
                    p.print(
                      k === 'matHot'
                        ? 'SPECIAL'
                        : k === 'matBuffet'
                          ? 'BUFFET'
                          : k === 'matCombo'
                            ? 'COMBO'
                            : k === 'matDimSum'
                              ? 'DIM SUM'
                              : 'MENU',
                      0.5,
                      0.855,
                      wt,
                      ht,
                      new M(ink),
                    );
                  } else {
                    p.print('BBQ', 0.5, 0.855, wt * 0.563, ht, new M(ink));
                  }
                  p.slab(0.5, 0.735, 0.892, 0.013, new M(ink));
                  if (p.h > 0.913 && p.w > 0.551) {
                    let cols = p.w > 0.91 ? 2 : 1;
                    for (let j = 0; j < 3; j++) {
                      for (let i = 0; i < cols; i++) {
                        let x = (i + 0.5) / cols,
                          y = 0.608 - 0.206 * j;
                        let size = Math.min(0.339 / cols, (0.154 * p.h) / p.w);
                        let side = (i + j) % 2 ? -1 : 1;
                        p.dish(x + (side * 0.176) / cols, y, size, (size * p.w) / p.h, j * cols + i);
                        for (let k = 0; k < 4; k++) {
                          let w = (0.336 - 0.032 * ((i + j + k) % 4)) / cols;
                          p.slab(
                            x - (side * 0.166) / cols,
                            y + 0.046 - 0.028 * k,
                            w,
                            k ? 0.009 : 0.019,
                            new M(k ? 0x896457 : ink),
                            0.002,
                            0.002,
                          );
                        }
                      }
                    }
                    p.slab(0.5, 0.056, 0.927, 0.077, new M(ink), 0.004, 0.001);
                    p.print('TAKE OUT', 0.51, 0.056, 0.49, 0.044, new M(bright ? paper : plum), 0.008, 0.003);
                    for (let x of [0.034, 0.961]) {
                      for (let y of [0.115, 0.933]) {
                        rod(p.pt(x, y, 0), p.pt(x, y, 0.008), 0.008, new M(0x817c76, 0.48), 7);
                      }
                    }
                    return true;
                  }
                  let nx = clamp(Math.trunc(p.w / 0.54), 1, 7),
                    ny = clamp(Math.trunc(p.h / 0.548), 1, 4);
                  for (let j = 0; j < ny; j++) {
                    for (let i = 0; i < nx; i++) {
                      let x = (i + 0.5) / nx,
                        y = ((j + 0.5) * 0.604) / ny + 0.078;
                      let w = Math.min(0.726 / nx, (0.647 * p.h) / (ny * p.w));
                      p.dish(x, y, w, Math.min(0.481 / ny, (0.67 * w * p.w) / p.h), j * nx + i);
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  return true;
}
