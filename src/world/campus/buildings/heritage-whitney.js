import { M } from '../../../engine/geometry/context.js';
import { duplicate } from '../../../engine/geometry/math.js';
import { rod, quad } from '../core/geometry.js';
import { Dice } from './design.js';
import { Z } from '../../../simulation/campus/coordinates.js';

// The east wings keep the survey orientation. Their basement lights sit
// entirely above the beds. Leave the sashes clear and collect gravel in a
// shallow masonry curb, below the existing sloped sill.
export function lightWell(w, c) {
  if (w.n.x < 0.991 || w.at(c, 0).x < 528) {
    return;
  }
  let casing = new M(0x857d72, 0.0216),
    coping = new M(0xb0a99d, 0.0216),
    strap = new M(0x4f4a43, 0.327),
    chalk = new M(0xccc4b5, 0.0216);
  let a = c - 0.717,
    b = c + 0.717;
  w.ledge(a, b, 0.102, 0.15, 0.013, 0.522, new M(0x52463a));
  w.ledge(a, b, 0.122, 0.231, 0.469, 0.559, duplicate(casing));
  w.panel(a, b, 0.143, 0.232, 0.468, new M(0x5f5349));
  for (let i = 0; i < 3; i++) {
    let u = a + i * 0.478;
    w.ledge(u + 0.003, u + 0.475, 0.228, 0.258, 0.456, 0.567, duplicate(coping));
    w.ledge(u + 0.005, u + 0.472, 0.245, 0.257, 0.565, 0.571, duplicate(chalk));
  }
  for (let x of [a + 0.045, b - 0.045]) {
    w.ledge(x - 0.045, x + 0.045, 0.122, 0.231, 0.023, 0.469, duplicate(casing));
    w.ledge(x - 0.051, x + 0.051, 0.228, 0.258, 0.028, 0.455, duplicate(coping));
    w.panel(x - 0.017, x + 0.017, 0.215, 0.256, 0.572, duplicate(strap));
    rod(w.at(x, 0.253, 0.384), w.at(x, 0.267, 0.384), 0.014, duplicate(strap), 6);
    let q = c + (x - c) * 0.72;
    rod(w.at(q, 0.29, 0.082), w.at(q, 0.274, 0.238), 0.009, duplicate(strap), 5);
    rod(w.at(q, 0.274, 0.238), w.at(q, 0.244, 0.46), 0.009, duplicate(strap), 5);
  }
  for (let h of [0.181, 0.25]) {
    w.ledge(c - 0.617, c + 0.617, h, h + 0.034, 0.026, 0.105, duplicate(strap));
    for (let i = 0; i < 9; i++) {
      let p = c - 0.616 + i * 0.139;
      w.ledge(p, p + 0.129, h + 0.032, h + 0.045, 0.031, 0.134, duplicate(coping));
    }
  }
  let d = new Dice((7133 * c + 3081 * w.o.y) >>> 0);
  for (let i = 0; i < 87; i++) {
    let x = d.sample(c - 0.59, c + 0.59),
      v = d.sample(0.115, 0.447),
      r = d.sample(0.013, 0.046);
    let center = w.at(x, 0.149, v),
      top = center.add(w.u.scale(d.sample(-0.007, 0.009))).add(Z.scale(d.sample(0.011, 0.041)));
    let last = center.add(w.u.scale(r));
    let color = new M(d.tint(d.pick([0x6d675d, 0x8c8477, 0xaaa192, 0x554e41, 0x9a8b7f]), 0.181), 0.109);
    for (let j = 1; j <= 5; j++) {
      let p = center.add(w.u.scale(r * Math.cos(j * 1.256637))).add(w.n.scale(r * 0.771 * Math.sin(j * 1.256637)));
      quad(last.clone(), p.clone(), top.clone(), top.clone(), duplicate(color));
      last = p;
    }
  }
}

export function splashBlock(w, x, copper) {
  let limestone = new M(0x998f82, 0.0216),
    side = new M(0x868073, 0.0216);
  let p = w.at(x, 0.274, 0.128),
    q = w.at(x, 0.245, 0.366),
    u = q.sub(p).unit();
  rod(p.clone(), q.clone(), 0.059, duplicate(copper), 9);
  rod(q.sub(u.scale(0.033)), q.add(u.scale(0.017)), 0.065, new M(0x655749, 0.353), 9, 0.073);
  rod(q.add(u.scale(0.016)), q.add(u.scale(0.019)), 0.053, new M(0x1b1816), 9);
  w.ledge(x - 0.166, x + 0.166, 0.092, 0.151, 0.156, 0.627, duplicate(side));
  for (let s of [-1, 1]) {
    let a = x + s * 0.147;
    w.ledge(a - 0.019, a + 0.019, 0.14, 0.179, 0.156, 0.628, duplicate(limestone));
  }
  w.ledge(x - 0.129, x + 0.129, 0.132, 0.17, 0.157, 0.203, duplicate(limestone));
  for (let k = 0; k < 5; k++) {
    let a = x - 0.126 + k * 0.052;
    let lift = 0.003 * Math.abs(k - 2);
    let p = w.at(a, 0.161 + lift, 0.19),
      q = w.at(a, 0.15 + lift, 0.621);
    quad(p.clone(), p.add(w.u.scale(0.051)), q.add(w.u.scale(0.051)), q.clone(), duplicate(k == 2 ? side : limestone));
  }
}
