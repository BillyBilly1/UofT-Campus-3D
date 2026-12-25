import parcel0 from '../buildings/parcels/yue-48.js';
import parcel1 from '../buildings/parcels/town-52.js';
import parcel2 from '../buildings/parcels/bbq-64.js';
import parcel3 from '../buildings/parcels/stone-71.js';
import parcel4 from '../buildings/parcels/spice-76.js';
import parcel5 from '../buildings/parcels/eyes-81.js';
import parcel6 from '../buildings/parcels/trade-85.js';
import parcel7 from '../buildings/parcels/hey-89.js';
import parcel8 from '../buildings/parcels/hair-91.js';
import parcel9 from '../buildings/parcels/magic-94.js';
import parcel10 from '../buildings/parcels/brothers-97.js';
import parcel11 from '../buildings/parcels/bank-103.js';
import parcel12 from '../buildings/parcels/gifts-116.js';
import parcel13 from '../buildings/parcels/hot-122.js';
import parcel14 from '../buildings/parcels/gold-127.js';
import parcel15 from '../buildings/parcels/tea-133.js';
import parcel16 from '../buildings/parcels/cibc-49.js';
import parcel17 from '../buildings/parcels/ankang-62.js';
import parcel18 from '../buildings/parcels/tim-68.js';
import parcel19 from '../buildings/parcels/seoul-89.js';
import parcel20 from '../buildings/parcels/sacred-96.js';
import parcel21 from '../buildings/parcels/spa-103.js';
import parcel22 from '../buildings/parcels/books-116.js';
import parcel23 from '../buildings/parcels/matNB-122.js';
import parcel24 from '../buildings/parcels/laon-127.js';
import parcel25 from '../buildings/parcels/ups-134.js';
import parcel26 from '../buildings/parcels/noodle-139.js';
import { V } from '../../../engine/geometry/math.js';
import { rexall } from '../buildings/rexall.js';
import {
  Shop,
  red,
  cream,
  black,
  yellow,
  iron,
  steel,
  rod,
  B,
  silver,
  pole,
  quad,
  xf,
  PI,
  front,
  tile,
  face,
} from './geometry.js';
import { shop } from '../buildings/shop.js';
import { group, M, block, choose, rnd } from '../../../engine/geometry/context.js';
import { blade } from '../buildings/blade.js';
import { roundel } from '../buildings/china-signs.js';
import { bankPier, giftArm, mapleLeaf } from '../buildings/shopfit.js';
import { boards } from './craft.js';
import { board } from '../buildings/board.js';
import { giftShop } from '../buildings/gifts.js';
import { Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { oval, patchMesh } from './shapes.js';
import { spadinaSouth } from '../streets/spadina.js';
import { Room, glazing } from '../buildings/interiors.js';

export class Controls {
  constructor(
    poleStart = 0,
    poleEnd = 0,
    seed = 517,
    bevel = 0.008,
    nearN = 44,
    midN = 14,
    farN = 4,
    nearLimit = 8.7,
    midLimit = 24,
    scale = 2.1,
  ) {
    this.poleStart = poleStart;
    this.poleEnd = poleEnd;
    this.seed = seed;
    this.bevel = bevel;
    this.nearN = nearN;
    this.midN = midN;
    this.farN = farN;
    this.nearLimit = nearLimit;
    this.midLimit = midLimit;
    this.scale = scale;
  }
  lod(a, eye) {
    let r = a
      .add(new V(0.812, 0.828, 0))
      .sub(eye)
      .len();
    return r < this.nearLimit ? 0 : r < this.midLimit ? 1 : 2;
  }
}

export class Placement {
  constructor(origin = new V(), tint = 0) {
    this.origin = origin;
    this.tint = tint;
  }
}

export class Emitter {
  constructor(bulb = new V(), radius = 0, power = 0, color = 0, kind = 0) {
    this.bulb = bulb;
    this.radius = radius;
    this.power = power;
    this.color = color;
    this.kind = kind;
  }
}

export function city() {
  rexall();
  for (let p of [
    parcel0(),
    parcel1(),
    parcel2(),
    parcel3(),
    parcel4(),
    parcel5(),
    parcel6(),
    parcel7(),
    parcel8(),
    parcel9(),
    parcel10(),
    parcel11(),
    parcel12(),
    parcel13(),
    parcel14(),
    parcel15(),
  ]) {
    shop(p);
  }
  group('N / projecting lightboxes');
  blade(48.53, 4.65, 3.31, 1.13, 0.84, 'ayce', red);
  blade(48.53, 4.65, 4.65, 0.79, 2.36, 'yueTall', red);
  blade(53.22, 4.65, 4.39, 0.91, 3.87, 'tc', red);
  blade(56.78, 4.65, 3.28, 0.99, 0.563, 'gogo', iron, 1, 0.72);
  blade(64.59, 4.91, 4.61, 0.89, 2.52, 'fv', red);
  blade(71.435, 4.91, 3.514, 1.42, 0.735, 'stone', iron);
  blade(81.98, 4.91, 3.67, 1.22, 0.641, 'bright', steel);
  blade(85.79, 4.5, 2.531, 1.487, 0.82, 'nam', 0x6e372c);
  {
    let x = 89.44,
      y = 3.55,
      z = 2.719;
    rod(new V(x - 0.081, y, z), new V(x + 0.081, y, z), 0.426, new M(black), 36);
    for (let s of [-1, 1]) {
      let mid = new V(x + 0.084 * s, y, z);
      roundel(mid.clone(), s);
      B(x - 0.03, y + 0.36, z + 0.126 * s, x + 0.03, 4.55, z + 0.126 * s + 0.035, new M(iron));
    }
  }
  blade(94.23, 4.85, 4.81, 0.76, 2.23, 'westTall');
  blade(94.23, 4.85, 2.735, 1.51, 0.908, 'west');
  blade(97.67, 4.51, 4.983, 1.01, 3.07, 'northTall', silver, 1, 0.835);
  blade(97.67, 4.51, 3.34, 1.09, 0.76, 'taitai', iron);
  blade(102.84, 4.51, 2.514, 1.53, 0.751, 'cafe', cream, 1, 0.55);
  blade(103.62, 3.52, 4.036, 0.596, 0.792, 'branch', silver, 1, 0.621);
  blade(115.42, 3.52, 3.693, 0.521, 0.692, 'branch', silver, 1, 0.229);
  bankPier(109.13, 110.396, true);
  bankPier(112.28, 113.59, false);
  for (let x = 103.59; x < 116; x += 1.25) {
    pole(x, 3.17, 3.18, 3.196, 0.068, new M(iron));
    pole(x, 3.17, 3.175, 3.181, 0.046, new M(0xffdfa5, 4));
  }
  for (let x of [91.47, 94.004]) {
    for (let i = 0; i < 16; i++) {
      let z = 0.28 + i * 0.166;
      quad(
        new V(x, 4.631, z + 0.139),
        new V(x + 0.137, 4.631, z),
        new V(x + 0.137, 4.631, z + 0.087),
        new V(x, 4.631, z + 0.226),
        new M(cream),
      );
    }
  }
  blade(117.4, 4.59, 3.164, 1.525, 0.761, 'gifts', cream, 1, giftArm);
  blade(141.78, 4.34, 3.754, 0.8, 2.91, 'tv', 0x094431);
  group('N / menus and awnings');
  for (let { x: x, y: y, label: k } of boards) {
    board(x, y, k);
  }
  // The painted wall and menu on x64 are in streets/furnishings/lane.js.
  for (let a of [65.38, 81.29]) {
    let y = 4.62;
    pole(a, y, 0.144, 0.92, 0.043, new M(steel));
    rod(new V(a, y, 0.64), new V(a + 0.38, y, 0.64), 0.044, new M(steel));
    rod(new V(a + 0.38, y, 0.64), new V(a + 0.38, y + 0.42, 0.64), 0.044, new M(steel));
    pole(a, y, 0.83, 0.87, 0.093, new M(iron));
  }
  giftShop();
  {
    let foot = new V(94.696, 4.39, 0.48),
      hub = new V(95.16, 3.702, 2.634);
    let axis = hub.sub(foot).unit(),
      u = Y.cross(axis).unit(),
      w = axis.cross(u);
    rod(foot.clone(), hub.add(axis.scale(0.024)), 0.014, new M(0x282324, 0.19), 10);
    rod(foot.sub(axis.scale(0.025)), foot.add(axis.scale(0.131)), 0.029, new M(iron), 10);
    rod(foot.add(axis.scale(0.061)), foot.add(axis.scale(0.084)), 0.034, new M(steel, 0.4), 10);
    rod(hub.sub(axis.scale(0.49)), hub.sub(axis.scale(0.395)), 0.026, new M(black), 10);
    oval(hub.add(axis.scale(0.028)), new V(0.033, 0.033, 0.029), new M(black), 10, 6);
    let spoke = (i) => {
      let angle = i * PI * 0.25;
      return u.scale(Math.cos(angle)).add(w.scale(Math.sin(angle)));
    };
    for (let i = 0; i < 8; i++) {
      let a = spoke(i),
        b = spoke(i + 1);
      let skin = (f, t) => {
        let sag = 0.064 * Math.sin(PI * f);
        return hub
          .add(
            a
              .scale(1 - f)
              .add(b.scale(f))
              .scale((0.955 - sag) * t),
          )
          .sub(axis.scale(0.282 * t * t + 0.025 + t * 0.031 * Math.sin(PI * f)));
      };
      patchMesh(6, 5, new M(i % 2 ? 0xc71924 : 0xcd1525), (f, t) => {
        return skin(f, 0.025 + 0.975 * t);
      });
      let rib = hub.sub(axis.scale(0.036));
      for (let k = 1; k <= 5; k++) {
        let next = skin(0, k * 0.2).sub(axis.scale(0.008));
        rod(rib.clone(), next.clone(), 0.009, new M(iron), 6);
        rib = next;
      }
      for (let k = 0; k < 6; k++) {
        rod(skin(k / 6, 1), skin((k + 1) / 6, 1), 0.005, new M(0x8b1020), 5);
      }
      rod(hub.sub(axis.scale(0.436)), skin(0, 0.578).sub(axis.scale(0.008)), 0.007, new M(iron), 6);
    }
    rod(hub.sub(axis.scale(0.039)), hub.clone(), 0.031, new M(red), 10);
  }
  mapleLeaf();
  spadinaSouth();
  for (let p of [
    parcel16(),
    parcel17(),
    parcel18(),
    parcel19(),
    parcel20(),
    parcel21(),
    parcel22(),
    parcel23(),
    parcel24(),
    parcel25(),
    parcel26(),
  ]) {
    shop(p, -1);
  }
  group('S / upper signs and continuous banking fascia');
  let fascia = (l, r, y, z, h, key, trim) => {
    B(l, y - 0.14, z, r, y, z + h, new M(trim));
    front((l + r) * 0.5, y + 0.007, z + 0.021, r - l - 0.063, h - 0.042, tile(key), -1);
  };
  fascia(49.08, 75.92, -17.092, 3.421, 1.28, 'matCibc', 0x971532);
  fascia(96.31, 102.92, -15.288, 6.846, 0.805, 'matHair', black);
  fascia(96.34, 97.423, -15.17, 5.07, 0.704, 'matIdol', black);
  fascia(122.77, 126.52, -14.97, 5.196, 0.65, 'matMassage', cream);
  for (let j = 0; j < 3; j++) {
    let x = 119.54 + 0.79 * j;
    for (let u of [x + 0.052, x + 0.706]) {
      for (let y of [-15.137, -14.744]) {
        B(u - 0.027, y - 0.024, 0.146, u + 0.027, y + 0.024, 0.679, new M(0x422f26));
      }
    }
    block(x, -15.25, x + 0.76, -14.68);
    B(x, -15.25, 0.674, x + 0.76, -14.68, 0.94, new M(0x624534));
    for (let i = 0; i < 4; i++) {
      let xx = x + 0.12 + 0.164 * i;
      let color = choose([0x403735, 0x9e2128, 0xd08c92, 0x9b835a, 0x272330]);
      pole(xx, -14.925, 0.934, 0.957, 0.114, new M(color), 12);
      pole(xx, -14.925, 0.958, 1.058, 0.078, new M(color), 12);
    }
  }
  group('S / garage and glazed facade');
  B(109, -34, 0, 116.5, -24.92, 10.21, new M(0x332523));
  new Room(109, 116.5, -18.76, -1, 1.57).furnish('seoul');
  B(109, -19, 6.13, 116.5, -15.34, 10.21, new M(0x253642));
  for (let i = 0; i < 8; i++) {
    for (let j = Math.min(i, 7 - i, 2); j < 8; j++) {
      let x = 109 + i * 0.9375,
        z = 2.57 + 0.953 * j;
      B(x, -19, z, x + 0.936, -15.302, z + 0.952, new M(0x999895));
      front(x + 0.469, -15.29, z + 0.021, 0.903, 0.912, new M(0x355971, 0.91), -1);
    }
  }
  for (let x of [109, 115.65]) {
    B(x, -19, 0.12, x + 0.849, -15.27, 2.571, new M(iron));
    front(x + 0.427, -15.239, 0.59, 0.484, 1.93, tile('matDimSum'), -1);
  }
  for (let i = 0; i < 15; i++) {
    B(113.76 + 0.12 * i, -18.96, 0.132, 113.844 + 0.12 * i, -15.69, 3.509, new M(0x764732));
  }
  for (let i = 0; i < 9; i++) {
    B(110, -18.937, 0.13, 112.31, -15.35 - i * 0.33, 0.308 + i * 0.164, tile('grit', 1.2));
  }
  for (let x of [110.085, 112.25]) {
    for (let j = 0; j <= 4; j++) {
      pole(x, -15.43 - j * 0.66, 0.318 + j * 0.328, 1.2 + j * 0.328, 0.024, new M(steel));
    }
    rod(new V(x, -15.43, 1.2), new V(x, -18.07, 2.512), 0.032, new M(black));
  }
  B(112.36, -18, 0.15, 113.93, -15.722, 0.761, new M(0x383b3d));
  front(113.14, -15.71, 0.782, 1.538, 0.795, new M(0x355160, 0.74), -1);
  front(111.393, -18.952, 1.629, 2.15, 2.029, glazing(), -1);
  block(109, -34, 109.849, -15.27);
  block(109.849, -34, 112.36, -18.952);
  block(112.36, -34, 115.65, -15.722);
  block(115.65, -34, 116.5, -15.27);
  blade(116.34, -15.24, 2.711, 1.061, 0.82, 'rosewood', silver, -1);
  blade(116.34, -15.24, 4.058, 0.587, 1.995, 'bookTall', silver, -1);
  for (let x of [76.63, 88.1]) {
    B(x, -31, 0, x + 0.18, -15.27, 2.04, new M(0x342d2e));
    for (let i = 0; i < 6; i++) {
      B(x - 0.01, -16.9 - i * 2.26, 0.482, x + 0.2, -15.51 - i * 2.26, 0.629, new M(0x956423));
    }
  }
  xf(88.988, -24.2, 3.1, 14.64, 6.45, 'seoulSide', -1);
  for (let yy of [-20.1, -24.5, -28.8]) {
    B(88.8, yy - 0.51, 4.2, 89, yy + 0.51, 6.29, new M(black));
    face(new V(88.78, yy + 0.465, 4.31), Y.scale(-0.93), Z.scale(1.88), new M(0x304153, 0.91));
    B(88.68, yy - 0.6, 4.1, 89, yy + 0.6, 4.24, new M(0xb47967));
  }
  B(76.82, -30.98, 0.04, 88.795, -30.74, 2.49, new M(0x17171a));
  for (let i = 0; i < 10; i++) {
    let y = -16.18 - i * 1.49;
    B(76.83, y - 1.51, 0.145, 88.79, y, 0.149, new M(0x484748 - i * 0x060606));
    for (let x of [77.19, 82.44, 87.87]) {
      B(x, y - 1.35, 0.151, x + 0.081, y, 0.157, new M(0xab955b));
    }
  }
  for (let x of [77.33, 82.44, 87.68]) {
    block(x - 0.051,-24.66,x + 0.051,-16.61);
    for (let i = 0; i < 4; i++) {
      pole(x, -16.66 - i * 2.65, 0.14, 0.992, 0.051, new M(0xe3a743));
    }
    rod(new V(x, -16.66, 0.912), new V(x, -24.61, 0.912), 0.042, new M(0xf6ae2e));
  }
  B(76.7, -28.69, 2.46, 88.36, -18.52, 2.838, new M(0x433631));
  B(76.7, -30.87, 2.291, 88.36, -28.68, 2.56, new M(iron));
  B(76.65, -15.52, 2.27, 88.18, -15.33, 3.21, new M(iron));
  front(85.81, -15.31, 2.42, 3.24, 0.57, tile('matNoEntry'), -1);
  front(79.64, -15.31, 2.36, 3.94, 0.72, tile('matEntry'), -1);
  for (let x of [79.52, 85.33]) {
    B(x - 2.543, -15.451, 2.024, x + 2.543, -15.314, 2.159, new M(0xf3b041));
    for (let q of [x - 2.12, x + 2.12]) {
      pole(q, -15.38, 2.15, 2.29, 0.025, new M(steel));
    }
    for (let i = 0; i < 7; i++) {
      B(x - 2.47 + i * 0.735, -15.309, 2.025, x - 2.14 + i * 0.735, -15.296, 2.159, new M(black));
    }
  }
  for (let x of [76.71, 82.44, 88.117]) {
    B(x, -15.54, 0.045, x + 0.156, -15.31, 2.29, new M(iron));
  }
  B(89, -17.46, 6.881, 96, -16.51, 9.57, new M(0x483731));
  for (let i = 0; i < 3; i++) {
    front(90.17 + 2.324 * i, -16.499, 6.929, 2.321, 2.54, tile('matMansard'), -1);
  }
  B(88.906, -17.5, 6.782, 96.063, -16.46, 6.934, new M(0x3a2e2e));
  B(88.925, -17.48, 9.49, 96.047, -16.46, 9.613, new M(iron));
  xf(88.975, -19.42, 2.534, 4.891, 1.07, 'matDinner', -1);
  blade(122.46, -15.22, 2.51, 0.918, 0.64, 'nbBlade', black, -1);
  blade(74.97, -17.54, 3.53, 1.04, 3.78, 'cv', red, -1, 0.575);
  blade(94.72, -16.84, 3.81, 0.876, 3.54, 'kv', red, -1);
  blade(127.31, -15.24, 4.23, 0.71, 2.925, 'pv', yellow, -1);
  for (let s of [1, -1]) {
    for (let j = 0; j < 12; j++) {
      let a = j < 6 ? 164 + j * 8.25 : -25 - (j - 5) * 8.5;
      if (j < 6 && ((s > 0 && j < 2) || (s < 0 && j < 3))) {
        continue;
      }
      shop(
        new Shop(
          a,
          a + (j < 6 ? 8.25 : 8.5),
          s > 0 ? 5 : -16.6,
          rnd(7.3, 12),
          s > 0 && j == 6 ? 'scotia' : 'context',
          j % 2 ? 'wine' : 'buff',
          j % 2 ? red : iron,
        ),
        s,
      );
    }
  }
}
