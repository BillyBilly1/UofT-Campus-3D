import { Dice } from '../buildings/design.js';
import { PI, quad } from '../core/geometry.js';
import { polar, chips, tri, sedge } from '../buildings/botany.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { V } from '../../../engine/geometry/math.js';
import { M } from '../../../engine/geometry/context.js';

export function rootGround(k, fine) {
  let d = new Dice((845120 + (Math.imul(50312, k >>> 0) >>> 0)) >>> 0);
  let n = fine ? 43 : 11;
  let phase = 2.4 * k;
  let rim = (j, band) => {
    let a = (j % n) * ((2 * PI) / n);
    let scallop = Math.cos(3 * a + phase) * 0.096 + Math.sin(5 * a - phase) * 0.084;
    let buttress = 0.5 + 0.5 * Math.sin(7 * a + phase);
    let streak = Math.sin(4 * a + phase) * Math.cos(3 * a + phase);
    let rough = 0.029 * Math.sin(16 * a - phase) + 0.034 * Math.cos(9 * a + 1.97 * phase);
    let border = (0.504 + 0.032 * k) * (1 + scallop + rough + 0.193 * streak);
    let r = 0,
      z = 0.062;
    if (band == 1) {
      r = border * 0.589;
      z = 0.029 + 0.018 * buttress + 0.006 * streak;
    }
    if (band == 2) {
      r = border * 0.938;
      z = 0.011 + 0.008 * buttress + 0.004 * streak;
    }
    if (band == 3) {
      r = border * (1.256 + rough);
      z = 0.0041 + 0.003 * streak - 0.0012 * buttress;
    }
    if (band == 4) {
      r = border * 1.445;
      z = -0.014;
    }
    return polar(a).scale(r).add(Z.scale(z));
  };
  let chip = (a, b, c, scale) => {
    let u = d.sample(0.07, 0.89),
      v = d.sample(0.025, 0.97 - u);
    let at = a.add(b.sub(a).scale(u)).add(c.sub(a).scale(v));
    chips(at.add(Z.scale(0.0008)), d, scale);
  };
  for (let j = 0; j < n; j++) {
    let dry = k == 2 ? 0x624a35 : k == 1 ? 0x584532 : 0x514333;
    let grass = k == 1 ? 0x48502e : 0x445331;
    let brown = blendColour(dry, grass, 0.138 + 0.12 * Math.sin(j * 2.71));
    let mid = new V(0, 0, 0.057),
      first = rim(j, 1),
      second = rim(j + 1, 1);
    tri(mid.clone(), first.clone(), second.clone(), new M(d.tint(0x473529, 0.106), 0.0217));
    for (let t = 1; t <= 3; t++) {
      if (!fine && t == 2) {
        continue;
      }
      let a = rim(j, t),
        b = rim(j + 1, t);
      let e = rim(j, !fine && t == 1 ? 3 : t + 1),
        c = rim(j + 1, !fine && t == 1 ? 3 : t + 1);
      let fade = t == 1 ? 0.086 : t == 2 ? 0.46 : 0.873;
      let color = blendColour(brown, grass, fade);
      quad(a.clone(), e.clone(), c.clone(), b.clone(), new M(d.tint(color, 0.075), 0.0217));
      if (!fine || t == 3) {
        continue;
      }
      chip(a.clone(), e.clone(), c.clone(), t == 1 ? 0.843 : 0.687);
      chip(c.clone(), b.clone(), a.clone(), 0.647);
      if (t == 2 && d.sample() < 0.63) {
        let p = a
          .add(e)
          .add(c)
          .scale(1 / 3);
        let u = polar(d.sample(0, 2 * PI)),
          w = Z.cross(u);
        let dye = d.pick([0x705633, 0x91724a, 0x725237, 0x877146, 0x615238]);
        let tip = p.add(u.scale(d.sample(0.029, 0.058))).add(Z.scale(d.sample(0.003, 0.012)));
        tri(p.clone(), tip.clone(), tip.add(w.scale(0.013)), new M(dye));
        tri(p.clone(), p.sub(u.scale(0.008)), tip.clone(), new M(0x51432d));
      }
    }
    if (!fine) {
      continue;
    }
    for (let i = 0; i < (k == 2 ? 1 : 2); i++) {
      let at = rim(j, 3);
      let p = at
        .add(
          rim(j + 1, 3)
            .sub(at)
            .scale(d.sample(0.18, 0.834)),
        )
        .add(polar((j * 2 * PI) / n).scale(d.sample(-0.046, 0.115)));
      p.z = d.sample(-0.002, 0.002);
      let height = d.sample(0.037, 0.114);
      sedge(p.clone(), d, height * 0.718, height, 6, true, true);
    }
    if (j % 11 == k) {
      let at = rim(j, 3).sub(Z.scale(0.003));
      for (let i = 0; i < 9; i++) {
        let dir = polar(i * 2.399 + phase),
          w = Z.cross(dir).scale(0.008);
        let end = at.add(dir.scale(d.sample(0.041, 0.074))).add(Z.scale(d.sample(0.013, 0.032)));
        let mid = at.add(end).scale(0.5).add(Z.scale(0.008));
        quad(at.clone(), mid.sub(w), end.clone(), mid.add(w), new M(d.tint(0x526430, 0.134), -0.76));
      }
    }
  }
}
