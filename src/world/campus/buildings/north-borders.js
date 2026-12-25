import { normal, gardensChip } from '../landscape/north-gardens.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { rod, quad, PI, B } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { rosette, Dice } from './design.js';
import { ornamental as _ornamental } from './north-patio.js';

// The well railings are set back from the west cross-walk. Keep their
// bases and the five treads in view between the shrubs. Use a compact
// folded leaf for the close clusters rather than a copied hedge mesh.
export function gardensShrub(p, d, radius, bloom) {
  let mainHue = bloom ? 0x63753c : d.pick([0x4b652d, 0x485f37, 0x5a7445, 0x456239]);
  for (let i = 0; i < 7; i++) {
    let u = normal(i * 2.39996 + d.sample(-0.17, 0.17)),
      n = Z.cross(u);
    let t = i / 7;
    let a = p.add(u.scale(radius * d.sample(0.06, 0.21)));
    let stem = a.add(u.scale(radius * t * 0.43)).add(Z.scale(radius * d.sample(0.313, 0.484)));
    let tip = stem.add(u.scale(radius * t * 0.478)).add(Z.scale(radius * d.sample(0.443, 0.847)));
    let woody = new M(0x746243, 0.0218);
    rod(a.clone(), stem.clone(), 0.011, duplicate(woody), 4, 0.007);
    rod(stem.clone(), tip.clone(), 0.007, duplicate(woody), 4, 0.003);
    let l = stem.sub(u.scale(0.121 * radius)),
      b = l.add(n.scale(0.419 * radius));
    let g = tip.sub(Z.scale(0.121 * radius)),
      r = g.add(n.scale(0.206 * radius));
    quad(b.clone(), l.sub(b.sub(l)), g.sub(r.sub(g)), r.clone(), new M(d.tint(mainHue, 0.129), -0.692));
    for (let j = 0; j < 7; j++) {
      let unit = normal(2.4 * j + i),
        width = Z.cross(unit).scale(0.118 * radius);
      let k = stem.add(tip.sub(stem).scale(d.sample(0.15, 1.04)));
      let e = k.add(unit.scale(radius * d.sample(0.213, 0.571))).add(Z.scale(radius * d.sample(-0.118, 0.346)));
      let m = k.add(e.sub(k).scale(0.46)).add(Z.scale(radius * 0.086));
      quad(k.clone(), m.sub(width), e.clone(), m.add(width), new M(d.tint(mainHue, 0.229), -0.76));
    }
    if (bloom) {
      let high = tip.add(Z.scale(radius * d.sample(0.136, 0.446)));
      rod(tip.clone(), high.clone(), 0.004, duplicate(woody), 4, 0.002);
      let hue = d.pick([0xad7473, 0xbe9681, 0xa37976, 0x9a675f]);
      for (let j = 0; j < 9; j++) {
        let leaf = normal(j * 2.4 + i),
          w = Z.cross(leaf).scale(0.014);
        let q = tip.add(high.sub(tip).scale(0.46 + j * 0.064)),
          b = q.add(leaf.scale(0.081 - j * 0.005)).add(Z.scale(0.025));
        quad(q.sub(w), q.add(w), b.add(w), b.sub(w), new M(d.tint(hue, 0.121), -0.76));
      }
    }
  }
}

export function gardensClump(p, w, length, d, count, blossoms) {
  let m = p.add(Z.scale(0.008));
  let foot = (a, s) => {
    return m.add(new V(Math.cos(a) * w, Math.sin(a) * length, -0.004).scale(s));
  };
  let last = foot(0, 1);
  for (let i = 1; i <= 11; ++i) {
    let next = foot((i * 2 * PI) / 11, i == 11 ? 1 : d.sample(0.791, 1.053));
    quad(m.clone(), last.clone(), next.clone(), next.clone(), new M(d.tint(0x665039, 0.087), 0.0216));
    last = next;
  }
  for (let i = 0; i < count; ++i) {
    let q = p.add(new V(d.sample(-0.7, 0.7) * w, d.sample(-0.6, 0.6) * length));
    if (!i) {
      gardensShrub(q.clone(), d, d.sample(0.341, 0.52), blossoms);
    } else {
      rosette(q.clone(), d.sample(0.532, 0.913), 6, d);
    }
    if (i % 2 == 0) {
      gardensChip(foot(d.sample(0, 6.28), d.sample(0.718, 1.111)).add(Z.scale(0.002)), d);
    }
  }
}

export function borders() {
  group('Campus walks / ornamental borders and timber mulch');
  let d = new Dice(411291);
  for (let y of [12.869, 16.415, 23.784, 33.987, 40.921, 46.728, 51.281, 55.462, 62.663, 70.087, 74.273]) {
    gardensClump(new V(493.791, y, 0.615), 0.728, d.sample(0.814, 1.315), d, 6, y > 49 && y < 70);
  }
  for (let y of [40.65, 46.896]) {
    gardensClump(new V(494.851, y, 0.615), 0.74, 0.864, d, 6, false);
    gardensShrub(new V(494.37, y, 0.618), d, 0.77, false);
  }
  for (let x of [497.77, 500.541, 504.83, 518.13, 527.74, 535.83]) {
    gardensClump(new V(x, 76.736, 0.616), 1.093, 0.673, d, 5, x < 505);
  }
  for (let x of [498.14, 504.31, 507.936, 511.572, 519.19, 525.61, 533.26]) {
    gardensClump(new V(x, 11.5, 0.615), 0.981, 0.71, d, 5, x > 506 && x < 513);
  }
  for (let i = 0; i < 7; ++i) {
    let x = 269.732 + i * 0.773;
    B(x + 0.006, 22.284, 0.141, x + 0.766, 22.398, 0.246, new M(d.tint(0xb6a495, 0.048), 0.0214));
    let y = 17.309 + i * 0.723;
    B(269.735, y + 0.005, 0.128, 269.857, y + 0.718, 0.248, new M(d.tint(0xc3b5a0, 0.035), 0.0214));
  }
  B(275.041, 22.29, 0.138, 294.381, 22.392, 0.246, new M(0xbaab97, 0.0214));
  for (let i = 0; i < 92; ++i) {
    let q = new V(d.sample(270.18, 293.98), d.sample(17.666, 21.998), 0.192);
    if (i < 21) {
      gardensShrub(q.clone(), d, d.sample(0.329, 0.721), i < 6);
    } else {
      rosette(q.clone(), d.sample(0.618, 1.216), 7, d, d.sample() < 0.08);
    }
    for (let j = 0; j < 4; ++j) {
      gardensChip(q.add(new V(d.sample(-0.461, 0.486), d.sample(-0.417, 0.466), 0.003)), d);
    }
  }
  for (let x = 270.14; x < 275.32; x += 0.614) {
    _ornamental(new V(x, 21.778, 0.198), d, d.sample(0.678, 0.94), d.sample() < 0.467);
  }
  block(269.832, 17.347, 294.481, 22.333);
}
