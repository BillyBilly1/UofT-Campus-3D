import {landing,highSoffit} from './magic-landing.js';
import {heyWindow} from './hey-noodles.js';
import { portalStart } from '../../../simulation/chinatown/thresholds.js';
import {
  B,
  front,
  tile,
  white,
  iron,
  black,
  face,
  rod,
  silver,
  steel,
  pole,
  red,
  quad,
  xf,
  cream,
} from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { M, block, scene } from '../../../engine/geometry/context.js';
import { glazing } from './interiors.js';
import { run, Flight, cheeks, meter, wallOutlet, rubble, riser as _riser } from './shopfit.js';
import { Z, X } from '../../../simulation/chinatown/coordinates.js';
import { roundSigns, strawEave, lantern, mealBoard, antiques, teaJars, teaWindow } from './east-shops.js';

// Dimensions in metres. The north-side ground floors are independent of the
// party walls and upper storeys. d is positive going back into the shop.
export class Bay {
  constructor(left = 0, right = 0, wall = 0, kind = '') {
    this.left = left;
    this.right = right;
    this.wall = wall;
    this.kind = kind;
  }
  panel(l, r, d, inValue, z, top, finish) {
    if (inValue < d) {
      throw new Error('reversed shop return at ' + String(l));
    }
    if (r > l && top > z) {
      B(l, this.wall + d, z, r, this.wall + inValue, top, duplicate(finish));
    }
  }
  label(l, r, d, z, top, key, gloss = 0) {
    front((l + r) * 0.5, this.wall + d, z, r - l, top - z, tile(key, 0, white, gloss));
  }
  lamp(x, y, z) {
    this.panel(x - 0.113, x + 0.113, y, y + 0.13, z, z + 0.055, new M(iron, 0.32));
    this.panel(x - 0.083, x + 0.083, y + 0.018, y + 0.116, z - 0.005, z, new M(0xffefd8, 2.7));
    if (z + 0.055 < 3.167) {
      this.panel(x - 0.095, x + 0.095, y + 0.038, y + 0.095, z + 0.055, 3.192, new M(0x232122, 0.27));
      for (let q of [x - 0.119, x + 0.098]) {
        this.panel(q, q + 0.019, y + 0.032, y + 0.108, z + 0.018, z + 0.094, new M(iron));
      }
    }
  }
  glassBay(l, r, sill, count, frame, plinth, d = 0) {
    if (r - l < 0.14) {
      return;
    }
    this.panel(l, r, d, 2.26, 0, sill, duplicate(plinth));
    let cap = new M(frame, 0.28);
    this.panel(l, r, d - 0.032, d + 0.092, sill - 0.06, sill + 0.023, duplicate(cap));
    this.panel(l, r, d - 0.045, d + 0.038, sill - 0.054, sill - 0.047, new M(0x6d6867, 0.46));
    this.panel(l, r, d - 0.02, d + 0.033, sill + 0.016, sill + 0.029, new M(0x494342, 0.38));
    this.panel(l, r, d - 0.009, d + 0.084, 0.139, 0.192, new M(0x524d48, 0.28));
    for (let j = 0; j < count; j++) {
      let x = l + ((r - l) * j) / count,
        dx = (r - l) / count;
      front(x + dx * 0.5, this.wall + d + 0.064, sill + 0.022, dx - 0.041, 3.127 - sill, glazing());
      this.panel(x, x + 0.043, d, d + 0.135, sill, 3.21, duplicate(cap));
      this.panel(x + 0.042, x + 0.055, d + 0.043, d + 0.072, sill, 3.21, new M(black));
      this.panel(x - 0.002, x + 0.008, d - 0.003, d + 0.014, sill + 0.018, 3.141, new M(0x565354, 0.31));
      this.panel(x + 0.042, x + dx - 0.032, d + 0.052, d + 0.069, sill + 0.02, sill + 0.037, new M(black));
      for (let a of [x + 0.133, x + dx - 0.133]) {
        this.panel(a, a + 0.029, d - 0.033, d - 0.031, sill - 0.029, sill - 0.023, new M(0x201f20));
      }
    }
    this.panel(r - 0.042, r, d, d + 0.14, sill, 3.19, duplicate(cap));
    this.panel(l, r, d, d + 0.13, 3.14, 3.22, new M(frame));
  }
  portal(l, r, steps, setback, frame, riser, rails = false) {
    let w = r - l;
    let start = portalStart(setback, steps);
    let flight = new Flight(this.kind, l, r, this.wall + start, steps);
    let back = steps ? start + run * steps : setback * 0.37;
    let level = flight.level();
    for (let i = 0; i < steps; i++) {
      flight.tread(i, duplicate(riser));
    }
    // Permit the flight and landing up to the physical door.
    block(l, this.wall + setback + 0.024, r, this.wall + 2.28);
    this.panel(l, r, Math.min(back, 0), setback + 0.1, 0, steps ? 0.132 : level, duplicate(riser));
    this.panel(l, r, back, 2.26, 0, level, duplicate(riser));
    if (this.kind === 'brothers') {
      this.panel(l + 0.163, r - 0.163, back - 0.24, setback - 0.053, level + 0.001, level + 0.012, new M(0x64222b));
      this.panel(l + 0.163, r - 0.163, back - 0.251, back - 0.239, level, level + 0.013, new M(0x421d21));
    }
    if (this.kind === 'stone' || this.kind === 'spice') {
      let n = this.kind === 'stone' ? 4 : 7;
      for (let j = 0; j < n; j++) {
        let x = l + (j * w) / n;
        this.panel(
          x + 0.001,
          x + w / n - 0.001,
          back,
          setback,
          level,
          level + 0.006,
          new M(this.kind === 'spice' ? 0xe5e3df : 0x929190),
        );
      }
    }
    if (rails && steps) {
      let steelRail = new M(this.kind === 'spice' ? 0x403b3d : 0x949594, 0.48);
      flight.railing(l + 0.059, duplicate(steelRail), this.kind === 'spice');
      if (!(this.kind === 'stone') && !(this.kind === 'spice')) {
        flight.railing(r - 0.059, duplicate(steelRail), false);
      }
    }
    this.panel(l, r, -0.03, 2.26, 3.135, 3.22, frame == black ? new M(0x302e30) : new M(0xded9cf));
    let centre = (l + r) * 0.5,
      top = Math.min(3.04, level + 2.24);
    let width = Math.min(w - 0.114, 1.76);
    let pair = width > 1.32;
    for (let q of [l, r - 0.061]) {
      this.panel(q, q + 0.061, -0.017, setback + 0.18, 0.15, 3.21, new M(frame));
      this.panel(q - 0.001, q + 0.062, -0.021, -0.016, 0.152, 0.202, new M(0x46413d));
    }
    if (this.kind === 'gold') {
      let width = (w - 0.118) * 0.5;
      front(centre + 0.5 * width, this.wall + setback + 0.024, level + 0.058, width, 3.08 - level, glazing());
      front(centre - 0.5 * width, this.wall + setback + 0.024, top + 0.036, width, 3.091 - top, glazing());
      let corner = new V(l + 0.088, this.wall + setback + 0.022, level);
      let span = new V(0.077, width - 0.048, 0);
      face(corner.clone(), span.clone(), Z.scale(top - level), glazing());
      for (let z of [0.036, top - level - 0.019]) {
        rod(corner.add(Z.scale(z)), corner.add(span).add(Z.scale(z)), 0.023, new M(frame), 6);
      }
      rod(corner.add(span), corner.add(span).add(Z.scale(top - level)), 0.022, new M(frame), 6);
      let pull = corner.add(span.scale(0.87)).add(X.scale(0.061));
      rod(pull.add(Z.scale(0.74)), pull.add(Z.scale(1.183)), 0.014, new M(silver), 8);
      for (let z of [0.74, 1.183]) {
        rod(pull.add(Z.scale(z)), pull.add(Z.scale(z)).sub(X.scale(0.064)), 0.013, new M(silver), 8);
      }
      this.panel(l + 0.052, centre, -0.021, setback + 0.021, level + 0.001, level + 0.009, new M(0x242327));
    } else {
      front(centre, this.wall + setback + 0.024, level + 0.058, w - 0.118, 3.08 - level, glazing());
    }
    for (let x of [centre - width * 0.5, centre, centre + width * 0.5]) {
      if (!pair && x == centre) {
        continue;
      }
      this.panel(x - 0.029, x + 0.029, setback - 0.043, setback + 0.06, level, top, new M(frame));
      for (let h of [x - 0.036, x + 0.029]) {
        this.panel(h, h + 0.007, setback + 0.015, setback + 0.041, level, top, new M(black));
      }
      if (pair && x == centre) {
        this.panel(x - 0.003, x + 0.003, setback - 0.044, setback - 0.042, level, top, new M(black));
      }
    }
    for (let z of [level + 0.008, top, 3.072]) {
      this.panel(l, r, setback - 0.052, setback + 0.07, z, z + 0.056, new M(frame));
    }
    this.panel(l, r, setback - 0.091, setback - 0.039, level, level + 0.019, new M(steel, 0.32));
    this.panel(l, r, setback - 0.093, setback - 0.078, level + 0.017, level + 0.021, new M(0x969696, 0.46));
    let leaves = pair ? 2 : 1;
    for (let j = this.kind === 'gold' ? 1 : 0; j < leaves; j++) {
      let a = centre - width * 0.5 + (j * width) / leaves,
        b = a + width / leaves;
      let x = j ? a + 0.108 : b - 0.108,
        y = this.wall + setback - 0.103;
      let latch = new M(this.kind === 'bank' ? 0xb9bab8 : 0x8c8c89, 0.51);
      let pull = this.kind === 'bank' ? 0.427 : this.kind === 'tea' ? 0.57 : 0.48;
      rod(new V(x, y, level + 0.74), new V(x, y, level + 0.74 + pull), 0.016, duplicate(latch), 10);
      for (let z of [level + 0.74, level + 0.74 + pull]) {
        rod(new V(x, y, z), new V(x, y + 0.127, z), 0.016, duplicate(latch), 10);
        rod(new V(x, y + 0.115, z), new V(x, y + 0.13, z), 0.03, duplicate(latch), 12);
      }
      let hinge = j ? b : a;
      for (let z of [level + 0.211, level + 1.01, top - 0.318]) {
        pole(hinge, this.wall + setback - 0.051, z, z + 0.095, 0.012, new M(0x6b6968, 0.38), 8);
      }
      this.panel(
        a + 0.035,
        b - 0.035,
        setback - 0.036,
        setback + 0.028,
        level + 0.051,
        level + (this.kind === 'bank' ? 0.126 : 0.184),
        new M(frame, 0.32),
      );
      this.panel(a + 0.038, b - 0.036, setback - 0.037, setback - 0.035, level + 0.069, level + 0.076, new M(0x52504f));
      if (this.kind === 'bank') {
        let bx = (a + b) * 0.5;
        rod(
          new V(bx, this.wall + setback + 0.027, level + 1.366),
          new V(bx, this.wall + setback + 0.02, level + 1.366),
          0.096,
          new M(0xe6b642),
          18,
        );
        this.panel(bx - 0.092, bx + 0.092, setback + 0.018, setback + 0.021, level + 1.34, level + 1.372, new M(iron));
        for (let j = 0; j < 5; j++) {
          this.panel(
            bx - 0.068 + 0.03 * j,
            bx - 0.05 + 0.03 * j,
            setback + 0.016,
            setback + 0.019,
            level + 1.349,
            level + 1.366,
            new M(0xf6ce46),
          );
        }
      }
    }
    this.lamp(centre, 0.23, 3.128);
  }
  fascia(key, z, top, edge, d = -0.31, inset = 0.12) {
    this.panel(this.left + 0.054, this.right - 0.054, d, 0.025, z, top, new M(edge));
    this.label(this.left + inset, this.right - inset, d - 0.006, z + 0.046, top - 0.045, key);
    for (let h of [z, top - 0.034]) {
      this.panel(this.left + 0.04, this.right - 0.04, d - 0.014, 0.044, h, h + 0.032, new M(edge, 0.26));
    }
  }
}

export function northGround(p) {
  let { a: l, b: r, y: y, h: h, name: k, brick: brick, trim: trim, step: step, floors: floors } = p;
  let a = new Bay(l, r, y, k);
  let mid = (l + r) * 0.5;
  let part = (x, end, z, top, m, depth = 0.01) => {
    a.panel(x, end, depth, 2.265, z, top, m);
  };
  let sign = (x, to, z, top, name, depth = -0.051) => {
    a.panel(x - 0.019, to + 0.019, depth, Math.max(depth + 0.03, 0.085), z - 0.024, top + 0.024, new M(iron));
    a.label(x, to, depth - 0.004, z, top, name);
  };
  let concrete = tile('grit', 1.2, 0xd4c8bf),
    lightStone = tile('grit', 1.4, 0xfff8ef);
  let brickwork = tile(brick, 2.7);
  part(l, l + 0.139, 0, 3.22, duplicate(brickwork));
  part(r - 0.149, r, 0, 3.22, duplicate(brickwork));
  a.panel(l, r, -0.02, 0.32, 3.12, 3.27, new M(trim));
  if (k === 'yue') {
    a.fascia(k, 3.145, 4.11, red, -0.214);
    part(l + 0.13, l + 0.94, 0, 3.17, new M(red));
    sign(l + 0.18, l + 0.91, 1.02, 3.01, 'matRates');
    a.portal(l + 0.93, l + 2.98, 3, 0.84, silver, duplicate(lightStone), true);
    a.glassBay(l + 2.98, r - 0.14, 0.92, 1, iron, new M(red));
    sign(l + 3.04, r - 0.2, 1.02, 2.11, 'matBuffet');
  } else {
    if (k === 'town') {
      a.fascia(k, 3.38, 4.21, red);
      a.portal(l + 0.17, r - 0.17, 1, 1.86, black, new M(0x934d40));
      for (let x of [l + 0.184, r - 0.892]) {
        sign(x, x + 0.658, 0.23, 2.61, 'matTownL');
      }
      sign(l + 1.07, r - 0.98, 0.41, 2.27, 'matTown', 1.76);
      a.panel(l + 0.09, r - 0.09, -0.59, 0.03, 2.84, 3.1, new M(0x7e141e));
      quad(
        new V(l + 0.07, y - 0.64, 3.09),
        new V(r - 0.07, y - 0.64, 3.09),
        new V(r - 0.07, y, 3.405),
        new V(l + 0.07, y, 3.405),
        new M(0x1382af),
      );
    } else {
      if (k === 'bbq') {
        a.fascia(k, 3.51, 4.435, 0xb3aba2, -0.24);
        part(l + 0.13, l + 1.33, 0, 3.54, duplicate(brickwork));
        a.panel(l + 0.26, l + 1.09, -0.011, 0.011, 0.31, 2.75, new M(0x252931, 0.92));
        for (let z of [0.18, 0.31]) {
          a.panel(l + 0.2, l + 1.2, -0.18, 0.024, z, z + 0.127, duplicate(concrete));
        }
        part(l + 1.33, l + 1.94, 0, 3.51, duplicate(lightStone), -0.064);
        part(r - 0.32, r - 0.13, 0, 3.5, duplicate(lightStone));
        a.glassBay(l + 1.94, l + 3.53, 1.023, 1, iron, duplicate(concrete));
        a.portal(l + 3.53, l + 5.91, 3, 0.825, 0x2c292a, duplicate(concrete), true);
        a.glassBay(l + 5.91, r - 0.31, 1.023, 1, iron, duplicate(concrete));
        sign(l + 1.96, l + 3.512, 1.04, 2.155, 'menu');
        sign(l + 5.927, r - 0.338, 1.04, 2.07, 'matSpecial');
        a.panel(l + 5.823, l + 5.907, 0.014, 0.79, 0.157, 2.842, new M(0x717071));
        xf(l + 5.817, y + 0.369, 1.04, 0.684, 1.02, 'matNoodle', -1);
        xf(l + 5.817, y + 0.362, 2.09, 0.664, 0.667, 'matJade', -1);
        a.panel(l + 4.984, l + 5.825, 0.754, 0.83, 1.813, 2.354, new M(iron));
        a.label(l + 5.006, l + 5.811, 0.752, 1.84, 2.327, 'matCombo');
        sign(l + 1.32, l + 1.91, 1.43, 2.41, 'matNotice', -0.094);
        sign(l + 1.41, r - 0.175, 3.134, 3.458, 'teaSign', -0.151);
        for (let [p, q] of [
          [l + 1.33, l + 3.53],
          [l + 5.91, r - 0.132],
        ]) {
          cheeks(p, q, y - 0.093, 0.143, 1.004, 0.219, 0.77, 0x978e8b);
          a.panel(p, q, -0.094, -0.085, 0.141, 0.177, new M(0x716461));
        }
        cheeks(l + 1.33, l + 1.94, y - 0.084, 1.009, 3.12, 0.377, 0.79, 0xd8c6b9);
        cheeks(r - 0.32, r - 0.13, y - 0.044, 1.008, 3.12, 0.375, 0.72, 0xd8c6b9);
        meter(65.38, 4.62, 0.871, true);
        wallOutlet(66.179, y - 0.093, 0.417, true);
        a.panel(l + 1.96, l + 3.53, -0.113, -0.034, 2.158, 2.184, new M(steel, 0.44));
        a.panel(l + 5.91, r - 0.338, -0.113, -0.034, 2.078, 2.104, new M(steel, 0.44));
        for (let x = l + 1.67; x < r - 0.3; x += 0.801) {
          a.panel(x - 0.041, x + 0.041, -0.191, -0.118, 3.447, 3.518, new M(0x675e55, 0.22));
          rod(new V(x, y - 0.193, 3.477), new V(x, y - 0.201, 3.477), 0.011, new M(0x51423c, 0.34), 6);
        }
      } else {
        if (k === 'stone' || k === 'spice') {
          let pot = k === 'stone';
          a.fascia(k, pot ? 3.57 : 3.23, pot ? 4.44 : 4.34, black, -0.205);
          if (pot) {
            sign(l + 0.15, r - 0.18, 3.147, 3.471, 'stoneStrip', -0.139);
          } else {
            sign(l + 0.33, l + 0.952, 3.72, 4.247, 'spiceSeal', -0.236);
          }
          let left = l + (pot ? 0.44 : 0.28),
            right = r - (pot ? 0.21 : 0.84);
          part(l + 0.132, left, 0, 3.59, pot ? duplicate(lightStone) : new M(black), -0.069);
          part(right, r - 0.126, 0, 3.42, pot ? duplicate(lightStone) : tile('coal', 1.65), -0.047);
          a.portal(left, right, pot ? 3 : 4, pot ? 0.996 : 1.025, black, duplicate(lightStone), true);
          if (pot) {
            a.label(left + 0.184, left + 0.52, 1.018, 1.13, 2.4, 'matNotice');
            cheeks(l + 0.129, left, y - 0.083, 0.141, 1.51, 0.274, 0.4, 0x968d89);
            cheeks(l + 0.129, left, y - 0.083, 1.511, 3.15, 0.34, 0.4, 0xd6c6b9);
            cheeks(right, r - 0.125, y - 0.067, 0.141, 3.15, 0.086, 0.29, 0x242325);
            a.panel(left - 0.247, left - 0.043, -0.085, -0.082, 0.592, 1.221, new M(0x57504a));
            a.panel(left - 0.234, left - 0.059, -0.087, -0.084, 0.609, 1.202, new M(0xc3b3a2));
            sign(left + 0.74, left + 0.963, 1.052, 1.65, 'potOpen', 0.939);
          } else {
            cheeks(right, r - 0.128, y - 0.074, 0.141, 0.786, 0.296, 0.42, 0xc1bbb6);
            cheeks(right, r - 0.128, y - 0.074, 0.786, 3.142, 2.56, 0.886, 0x353436);
            meter(81.29, 4.62, 0.858, true);
            sign(l + 0.018, l + 0.257, 1.684, 1.823, 'mat482', -0.093);
            sign(left + 0.197, left + 1.512, 1.642, 2.271, 'matList', 0.93);
            for (let j = 0; j < 7; j++) {
              a.panel(
                right - 0.052 * j - 0.038,
                right - 0.052 * j,
                0.02,
                0.21,
                0.71,
                3.12,
                new M(j % 2 ? iron : black),
              );
            }
          }
          for (let x = left + 0.27; x < right; x += 0.89) {
            a.lamp(x, -0.19, 3.061);
          }
        } else {
          if (k === 'eyes' || k === 'trade') {
            let eye = k === 'eyes';
            part(l + 0.14, r - 0.14, 3.14, 4.16, tile('wine', 2.2), -0.05);
            a.portal(l + 0.18, r - 0.52, eye ? 2 : 3, 1.37, 0x643d36, new M(0x754638));
            part(r - 0.53, r - 0.123, 0, 3.25, tile('wine', 2.2), -0.06);
            if (eye) {
              sign(l + 0.24, r - 0.47, 2.495, 3.076, 'matOpto', -0.136);
              sign(l + 0.091, l + 0.522, 1.22, 2.412, 'matOptic', -0.101);
              for (let x of [l + 0.486, l + 2.828]) {
                a.panel(x - 0.018, x + 0.018, 0.169, 0.246, 0.276, 2.515, new M(0x68584c));
              }
              for (let z of [0.451, 2.226]) {
                a.panel(l + 0.478, l + 2.854, 0.189, 0.229, z, z + 0.036, new M(0x785e4e));
              }
              for (let j = 0; j < 6; j++) {
                for (let i = 0; i < 4; i++) {
                  let x = l + 0.49 + 0.39 * j,
                    z = 0.48 + 0.44 * i;
                  for (let q of [0, 1]) {
                    rod(
                      new V(x + 0.39 * q, y + 0.21, z),
                      new V(x + 0.39 * (1 - q), y + 0.21, z + 0.444),
                      0.009,
                      new M(0x9a8371, 0.43),
                    );
                  }
                }
              }
            } else {
              sign(r - 0.526, r - 0.22, 1.123, 2.39, 'matMedicine', -0.101);
              sign(l + 0.19, l + 0.81, 1.78, 2.53, 'clinic', -0.094);
            }
          } else {
            if (k === 'hey' || k === 'hair') {
              let hey = k === 'hey';
              a.portal(l + 0.159, r - 0.16, hey ? 0 : 1, hey ? 0.69 : 1.18, 0x532819, new M(0x734436));
              if (hey) {
                heyWindow(l,r,y);
                a.fascia('hey', 3.264, 3.91, 0xbd8429, -0.77);
                a.panel(l + 0.02, r - 0.02, -0.77, 0.05, 3.21, 3.267, new M(cream));
                for (let x = l + 0.11; x < r - 0.1; x += 0.095) {
                  a.panel(x, x + 0.084, -0.105, 0.015, 3.88, 4.52, new M(0x78553b));
                }
              } else {
                sign(l + 0.24, r - 0.175, 2.988, 3.47, 'annie', -0.128);
                part(r - 1.189, r - 0.11, 0.14, 3.06, tile('wine', 2.7), -0.034);
                sign(r - 1.111, r - 0.244, 0.78, 2.552, 'matSalon', -0.09);
                for (let x of [l + 0.035, r - 0.146]) {
                  B(x, y - 0.213, 0.28, x + 0.123, y - 0.032, 2.994, new M(red));
                }
              }
            } else {
              if (k === 'magic') {
                let a0 = l + 0.793,
                  b0 = r - 0.161,
                  start = y - 0.267;
                let stair = new Flight(k, a0, b0, start, 7);
                for (let i = 0; i < stair.count; i++) {
                  stair.tread(i, new M(0x774135));
                }
                part(b0, r, 0, 3.25, new M(0x813d33), -0.055);
                part(l, a0, 0, 3.2, new M(0x252124), 0.31);
                part(l, l + 0.138, 0, 3.14, tile('wine', 3.1), -0.119);
                B(a0, start - 0.005, 0, b0, start + 0.02, 0.151, new M(0x8a4f3f));
                B(a0, stair.end(), 0, b0, stair.end() + 0.72, stair.level(), new M(0x4e3229));
                landing(a0,b0,stair.end()+.59,stair.level());
                B(l,y+.302,3.188,a0,y+2.288,highSoffit,new M(0x252124));
                B(b0,y-.032,3.248,r,y+2.279,highSoffit,new M(0x813d33));
                B(l,y-.02,3.247,r,y+.322,highSoffit,new M(0x54332d));
                let outer = new V(b0 - 0.079, start + 0.06, 1.154),
                  inner = outer.add(new V(0, 1.86, 1.03));
                rod(outer.clone(), inner.clone(), 0.029, new M(iron));
                for (let f of [0.045, 0.446, 0.87]) {
                  let c = outer.add(inner.sub(outer).scale(f));
                  rod(c.clone(), c.add(X.scale(0.083)), 0.014, new M(iron));
                  rod(c.add(X.scale(0.071)), c.add(X.scale(0.086)), 0.031, new M(steel));
                }
                let toe = new V(a0, start, 0.146),
                  slope = new V(0, 1.99, 1.091);
                for (let t of [0, -0.082]) {
                  let p = toe.add(X.scale(t));
                  quad(
                    p.clone(),
                    p.add(slope),
                    p.add(slope).add(Z.scale(0.992)),
                    p.add(Z.scale(0.992)),
                    new M(0x282428, 0.27),
                  );
                }
                quad(
                  toe.add(Z.scale(0.992)),
                  toe.add(slope).add(Z.scale(0.992)),
                  toe.sub(X.scale(0.082)).add(slope).add(Z.scale(0.992)),
                  toe.sub(X.scale(0.082)).add(Z.scale(0.992)),
                  new M(iron),
                );
                B(l + 0.138, 4.292, 0.136, a0, start + 0.043, 0.485, new M(0x363337));
                B(l + 0.193, 4.285, 0.176, a0 - 0.035, 4.304, 0.408, new M(0x666665, 0.3));
                for (let x of [l + 0.357, l + 0.628]) {
                  rod(new V(x, 4.304, 0.297), new V(x, 4.216, 0.297), 0.069, new M(iron), 12);
                  rod(new V(x, 4.219, 0.297), new V(x, 4.21, 0.297), 0.047, new M(steel, 0.32), 10);
                }
                block(l + 0.13, 4.216, a0, start + 0.09);
                block(a0,stair.end()+.511,b0,y+2.83);
                block(b0-.23,stair.end()+.393,b0-.188,stair.end()+.555);
                B(b0 - 0.024, y - 0.038, 2.152, b0 + 0.006, y + 1.329, 2.95, new M(0x403931));
                let first = scene.v.length;
                xf(b0 - 0.025, y + 0.646, 2.167, 1.337, 0.768, 'herbal', -1);
                for (let i = first; i < scene.v.length; i++) {
                  scene.v[i].v = 0.537 + 0.463 * scene.v[i].v;
                }
                for (let h of [2.145, 2.936]) {
                  B(b0 - 0.032, y - 0.042, h, b0 + 0.004, y + 1.341, h + 0.021, new M(0x695c49, 0.3));
                }
                a.panel(l + 0.12, r - 0.11, -0.17, 0.022, 3.07, 3.36, new M(black));
              } else {
                if (k === 'brothers') {
                  a.portal(l + 0.33, r - 0.33, 1, 1.01, black, new M(0x783333));
                  for (let x of [l + 0.036, r - 0.454]) {
                    part(x, x + 0.421, 0, 3.22, new M(0x635957), -0.14);
                    rubble(x, x + 0.421, y - 0.141, 0.151, 2.801);
                  }
                  rubble(l + 0.045, r - 0.043, y - 0.143, 2.811, 3.197);
                  for (let h of [2.77, 3.194]) {
                    a.panel(l + 0.019, r - 0.019, -0.211, 0.012, h, h + 0.033, new M(0x483731, 0.34));
                  }
                  meter(l + 0.279, y - 0.269, 0.826, false);
                  _riser(l + 0.103, y - 0.241, 2.742, 0.021, 0x655c51);
                  _riser(l + 0.138, y - 0.224, 2.756, 0.012, 0x53443b);
                  a.fascia('brothers', 3.234, 4.368, 0x8e1927, -0.197);
                  for (let x = l + 1.03; x < r - 0.5; x += 1.32) {
                    a.lamp(x, 0.097, 2.762);
                  }
                  for (let x of [l + 0.515, r - 0.58]) {
                    a.panel(x, x + 0.062, 0.018, 0.44, 0.31, 2.84, new M(0x252123));
                  }
                  let gate = r - 1.328;
                  a.panel(gate - 0.048, r - 0.411, 0.711, 0.757, 0.317, 2.771, new M(0x3f3631));
                  rubble(gate - 0.023, r - 0.432, y + 0.708, 0.32, 2.752);
                  for (let j = 0; j < 6; j++) {
                    let x = gate + j * 0.168;
                    a.panel(x - 0.009, x + 0.009, 0.532, 0.569, 0.318, 2.738, new M(iron, 0.26));
                    for (let z of [0.443, 0.982, 1.54, 2.437]) {
                      rod(new V(x, y + 0.524, z), new V(x, y + 0.557, z), 0.018, new M(steel), 7);
                      if (j < 5) {
                        rod(
                          new V(x, y + 0.554, z),
                          new V(x + 0.168, y + 0.554, z + (j % 2 ? 0.169 : -0.169)),
                          0.008,
                          new M(iron),
                          6,
                        );
                      }
                    }
                  }
                  for (let z of [0.329, 1.177, 2.705]) {
                    a.panel(gate - 0.026, gate + 0.86, 0.523, 0.578, z, z + 0.037, new M(iron, 0.26));
                  }
                  a.panel(gate + 0.055, gate + 0.801, 0.502, 0.547, 1.75, 2.069, new M(0x36262d));
                  for (let j = 0; j < 4; j++) {
                    a.panel(
                      gate + 0.075 + j * 0.185,
                      gate + 0.23 + j * 0.185,
                      0.488,
                      0.56,
                      1.273,
                      1.724,
                      new M(0xc9bc99),
                    );
                  }
                  a.panel(gate + 0.036, gate + 0.439, 0.489, 0.536, 1.016, 1.15, new M(0xbfa43e));
                  a.panel(l + 0.595, l + 1.16, 0.645, 0.693, 1.927, 2.229, new M(0x211d21));
                  for (let x of [l + 0.647, l + 1.091]) {
                    rod(new V(x, y + 0.665, 2.214), new V(x, y + 0.665, 2.79), 0.006, new M(iron), 5);
                  }
                  a.label(l + 0.63, l + 1.108, 0.644, 1.95, 2.201, 'open', 0.59);
                } else {
                  if (k === 'bank') {
                    a.glassBay(l + 0.14, 109.13, 0.535, 3, iron, tile('coal', 1.6), 0.026);
                    a.portal(110.394, 112.28, 0, 0.63, silver, tile('grit', 2));
                    a.glassBay(113.59, r - 0.109, 0.55, 2, iron, tile('coal', 1.6), 0.05);
                    a.panel(l - 0.019, l + 0.18, -0.084, 0.921, 0.141, 3.192, new M(0x38343a));
                    a.panel(l - 0.021, l + 0.076, -0.087, 0.933, 0.137, 0.362, new M(0x3b3736, 0.23));
                    for (let j = 0; j < 10; j++) {
                      let z = 0.362 + j * 0.282;
                      a.panel(
                        l - 0.029,
                        l + 0.036,
                        -0.089,
                        0.944,
                        z,
                        z + 0.278,
                        new M(j % 2 ? 0x98999b : 0x9c9ea1, 0.17),
                      );
                    }
                    for (let z of [0.604, 1.449, 2.291, 3.062]) {
                      for (let d of [-0.033, 0.819]) {
                        rod(new V(l - 0.034, y + d, z), new V(l - 0.028, y + d, z), 0.005, new M(iron, 0.36), 6);
                      }
                    }
                    a.panel(111.29, 111.385, 0.534, 0.618, 0.978, 1.154, new M(0x8e908d, 0.36));
                    rod(new V(111.338, y + 0.523, 1.064), new V(111.338, y + 0.534, 1.064), 0.028, new M(iron), 14);
                    rod(
                      new V(111.338, y + 0.519, 1.064),
                      new V(111.338, y + 0.525, 1.064),
                      0.016,
                      new M(silver, 0.39),
                      10,
                    );
                    a.label(105.53, 106.23, 0.087, 1.016, 2.201, 'matBank', 0.28);
                    for (let [p, q] of [
                      [103.63, 109.132],
                      [113.59, 115.686],
                    ]) {
                      cheeks(p, q, y - 0.07, 0.138, 0.472, 0.164, 0.876, 0x353135);
                      a.panel(p, q, -0.082, 0.036, 0.471, 0.483, new M(0x62606a, 0.37));
                      a.panel(p, q, -0.061, 0.017, 0.483, 0.497, new M(0x282629, 0.33));
                      a.panel(p, q, -0.074, 0.007, 0.174, 0.181, new M(0x262428, 0.36));
                    }
                    wallOutlet(104.327, y - 0.071, 0.353, false);
                    for (let x of [103.18, 115.61]) {
                      for (let j = 0; j < 11; j++) {
                        a.panel(x, x + 0.443, -0.089, 0.18, 0.16 + 0.27 * j, 0.426 + 0.27 * j, new M(0x9c9da1, 0.29));
                      }
                    }
                    a.panel(l, r, -0.516, 0.11, 3.195, 3.47, new M(iron));
                    for (let x = l + 0.22; x < r - 0.05; x += 0.669) {
                      a.panel(x, x + 0.004, -0.511, 0.013, 3.192, 3.196, new M(0x211f22));
                    }
                    a.panel(l, r, -0.521, -0.504, 3.183, 3.199, new M(0x635d56, 0.39));
                    for (let z = 3.48; z < 4.43; z += 0.112) {
                      a.panel(l, r, -0.158, 0.033, z, z + 0.098, new M(0x303135));
                    }
                    sign(110.97, 111.574, 3.572, 4.356, 'branch', -0.216);
                  } else {
                    if (k === 'gifts') {
                      a.portal(l + 0.16, r - 0.16, 0, 1.62, iron, duplicate(concrete));
                      a.glassBay(l + 0.22, l + 1.68, 0.369, 2, iron, new M(0x53372d), 0.605);
                      a.glassBay(r - 1.68, r - 0.22, 0.382, 1, iron, new M(0x53372d), 0.715);
                      a.panel(l, r, -0.11, 0.05, 3.11, 3.85, new M(0x842020));
                    } else {
                      if (k === 'hot') {
                        let door = l + 0.573,
                          end = r - 1.707;
                        a.portal(door, end, 0, 0.191, black, duplicate(concrete));
                        part(l + 0.13, door, 0, 3.15, new M(0x272629));
                        part(end, r - 1.16, 0, 3.23, new M(0x39312c));
                        rubble(end + 0.017, r - 1.181, y - 0.061, 0.15, 0.878);
                        for (let x of [l + 0.131, door - 0.03, end, r - 1.169]) {
                          a.panel(x, x + 0.045, -0.093, 0.065, 0.147, 2.979, new M(0xae7743));
                        }
                        sign(l + 0.154, door - 0.054, 0.482, 2.035, 'matHot', -0.064);
                        a.panel(end + 0.056, r - 1.184, -0.051, 0.037, 0.9, 2.715, new M(0x4e4740));
                        for (let x = l + 0.039; x < r - 0.071; x += 0.144) {
                          a.panel(x, x + 0.139, -0.169, 0.048, 2.683, 4.302, new M(0xad784e));
                        }
                        roundSigns(l + 0.717, y - 0.175);
                        sign(r - 1.076, r - 0.131, 3.028, 3.95, 'trouble', -0.239);
                        a.panel(r - 1.15, r - 0.139, 0.012, 1.711, 0.012, 0.253, duplicate(concrete));
                        a.panel(r - 1.154, r - 0.134, 1.52, 1.577, 0.251, 3.14, new M(0x311d1e));
                        for (let j = 0; j < 10; j++) {
                          let q = r - 1.154 + j * 0.097;
                          a.panel(q, q + 0.094, 1.505, 1.519, 0.251, 3.144, new M(0x7b3229));
                        }
                        a.panel(l + 0.137, r - 0.161, -0.082, 0.033, 2.501, 2.698, new M(0x55361c));
                        a.panel(door, end, 0.134, 0.192, 0.172, 0.438, new M(0x38373b));
                        strawEave(l + 0.06, r - 0.115, y);
                        lantern(l + 0.392, y - 0.401);
                        mealBoard(l + 1.134, 3.841);
                      } else {
                        if (k === 'gold') {
                          let wl = l + 2.233,
                            wr = l + 3.867;
                          part(l + 0.131, l + 1.018, 0, 3.187, new M(iron));
                          a.panel(l + 0.174, l + 0.969, -0.031, 0.014, 0.186, 2.901, new M(0x929090, 0.21));
                          a.panel(l + 0.254, l + 0.279, -0.074, 0.016, 1.021, 1.222, new M(iron));
                          a.panel(l + 0.787, l + 1.069, -0.133, 0.045, 1.196, 1.496, new M(iron, 0.18));
                          a.portal(wl, wr, 1, 0.57, 0x756e67, new M(0x563f33));
                          a.glassBay(l + 1.04, wl, 0.719, 1, iron, new M(0x742e29));
                          a.glassBay(wr, r - 1.15, 0.719, 1, iron, new M(0x742e29));
                          for (let [p, q] of [
                            [l + 1.04, wl],
                            [wr, r - 1.15],
                          ]) {
                            cheeks(p, q, y - 0.011, 0.152, 0.656, 0.052, 0.121, 0xb75141);
                            antiques(p + 0.034, q - 0.039, y);
                          }
                          sign(wl - 0.063, wr + 0.063, 2.553, 3.12, 'gold', -0.087);
                          a.panel(l + 1.01, r - 1.111, -0.505, 0.019, 3.17, 3.292, new M(0x943d35));
                          for (let x = l + 1.194; x < r - 1.122; x += 0.535) {
                            a.lamp(x, -0.395, 3.078);
                          }
                          for (let x of [r - 1.159, r - 0.215]) {
                            part(x, x + 0.082, 0, 3.203, new M(0x214035), -0.069);
                          }
                          part(r - 1.078, r - 0.212, 0.131, 3.18, new M(0x363c37), 0.143);
                          a.panel(r - 1.026, r - 0.266, 0.123, 0.171, 0.184, 2.679, new M(0xccc9c4));
                          for (let z of [0.302, 1.19, 2.01]) {
                            for (let x of [r - 0.957, r - 0.64]) {
                              a.panel(x, x + 0.274, 0.111, 0.122, z, z + 0.541, new M(0xe7e4df));
                            }
                          }
                          for (let x of [r - 1.072, r - 0.284]) {
                            a.panel(x, x + 0.057, 0.055, 0.151, 0.171, 2.811, new M(0xb6b4b1));
                          }
                          a.panel(r - 1.061, r - 0.251, 0.067, 0.153, 2.671, 2.747, new M(0xcacac7));
                          a.panel(r - 0.71, r - 0.528, 0.088, 0.136, 2.394, 2.422, new M(0x403b34));
                          a.panel(r - 0.408, r - 0.366, 0.071, 0.124, 1.053, 1.232, new M(iron));
                          a.panel(r - 1.068, r - 0.221, -0.052, 0.192, 0.136, 0.171, new M(0x8c8a84, 0.28));
                          meter(r - 0.16, y - 0.159, 0.604, false);
                        } else {
                          if (k === 'tea') {
                            let wl = mid - 1.214,
                              wr = mid + 1.214;
                            a.portal(wl, wr, 0, 1.119, 0x252224, duplicate(concrete));
                            a.glassBay(l + 0.183, wl, 0.83, 1, iron, new M(0x104d37));
                            a.glassBay(wr, r - 0.161, 0.766, 1, iron, new M(0x104d37));
                            for (let [p, q] of [
                              [l + 0.183, wl],
                              [wr, r - 0.161],
                            ]) {
                              cheeks(p, q, y - 0.021, 0.151, 0.687, 0.281, 0.792, 0x176744);
                              a.panel(p, q, -0.042, 0.011, 0.154, 0.192, new M(0x1e4936));
                            }
                            a.fascia('tea', 2.999, 3.622, 0x16493b, -1.19);
                            a.panel(l, r, -1.19, 0.051, 2.955, 3.002, new M(0xe6e4dd));
                            for (let x = l + 0.093; x < r - 0.122; x += 0.843) {
                              a.panel(x, x + 0.009, -1.19, 0.007, 2.952, 2.964, new M(0x908d82));
                            }
                            for (let x of [wl + 0.331, wr - 0.331]) {
                              for (let d of [0.385, 0.835]) {
                                pole(x, y + d, 3.126, 3.138, 0.095, new M(iron), 12);
                                pole(x, y + d, 3.121, 3.129, 0.064, new M(0xffedce, 2.37), 12);
                              }
                            }
                            teaJars(l + 0.239, wl - 0.069, y);
                            teaWindow(wr + 0.033, r - 0.211, y);
                            for (let x of [wl + 0.073, wr - 0.073]) {
                              a.panel(x - 0.059, x + 0.059, 0.041, 1.029, 0.164, 0.564, new M(0x314035));
                              a.panel(x - 0.064, x + 0.063, 0.022, 0.058, 0.556, 2.938, new M(0x262529));
                            }
                            a.panel(wl + 0.249, wl + 0.709, 1.093, 1.126, 1.744, 1.969, new M(iron));
                            a.label(wl + 0.268, wl + 0.69, 1.089, 1.753, 1.959, 'open');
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
      }
    }
  }
  block(l, y + (k === 'magic' ? 2.81 : 2.27), r, y + 17);
}
