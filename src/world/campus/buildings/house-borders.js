import { housesRadial, leafTri, Hydrangea, Hosta, Striped, housesPlace } from '../landscape/house-flora.js';
import { PI, quad } from '../core/geometry.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { M, scene, group } from '../../../engine/geometry/context.js';
import { duplicate, clamp } from '../../../engine/geometry/math.js';
import { housesTone, Random } from './house-joinery.js';
import { mixTone, PlotGarden } from '../landscape/house-gardens.js';
import { lots } from './house-lots.js';

// Angular spalls and splintered mulch stay just proud of the soil, with the
// broken edge extending below it. Randomness is local to each garden.
export function fragment(p, r, tint, size, flat) {
  let a = housesRadial(r.sample(-PI, PI)).scale(size);
  let b = Z.cross(a).scale(flat ? r.sample(0.123, 0.422) : r.sample(0.522, 0.941));
  let delta = size * (flat ? 0.102 : 0.492);
  let top = p.add(Z.scale(delta)).add(a.scale(0.143)),
    p0 = p.sub(a).sub(Z.scale(delta * 0.52)),
    p1 = p.add(b).sub(Z.scale(delta * 0.49)),
    p2 = p.add(a).sub(Z.scale(delta * 0.83)),
    p3 = p.sub(b).sub(Z.scale(delta * 0.4));
  let mulch = new M(tint, flat ? -0.693 : -0.694);
  quad(p0.clone(), p1.clone(), top.clone(), top.clone(), duplicate(mulch));
  quad(p1.clone(), p2.clone(), top.clone(), top.clone(), duplicate(mulch));
  quad(p2.clone(), p3.clone(), top.clone(), top.clone(), duplicate(mulch));
  quad(p3.clone(), p0.clone(), top.clone(), top.clone(), duplicate(mulch));
}

export function weeds(p, r, stems, size) {
  let base = p.sub(Z.scale(0.013));
  let a = r.sample(0.12, 5.91);
  let tint = housesTone(r.index(2) ? 0x6f762e : 0x5c7138, r.sample(0.86, 1.16));
  for (let j = 0; j < stems; j++) {
    let out = housesRadial(a + 2.4 * j);
    let apex = base.add(Z.scale(size * r.sample(0.46, 1.24))).add(out.scale(size * r.sample(0.23, 0.874)));
    let wing = Z.cross(out).scale(r.sample(0.003, 0.009));
    leafTri(base.sub(wing), base.add(wing), apex.clone(), -1, 0, 1, 0, 0, 1, tint, -0.692);
  }
}

export function fieldstone(w, a, b, d, z, top, radius, color) {
  let bevel = Math.min(0.041, (b - a) * 0.258);
  let outline = [
    w.at(a, d - radius + bevel, z),
    w.at(a + bevel, d - radius, z),
    w.at(b - bevel, d - radius, z),
    w.at(b, d - radius + bevel, z),
    w.at(b, d + radius - bevel, z),
    w.at(b - bevel, d + radius, z),
    w.at(a + bevel, d + radius, z),
    w.at(a, d + radius - bevel, z),
  ];
  let centre = w.at((a + b) * 0.5, d, z);
  let crown = centre.add(Z.scale(top - z));
  for (let j = 0; j < 8; j++) {
    let p = outline[j].clone(),
      q = outline[(j + 1) % 8].clone();
    let r = crown.add(q.sub(centre).scale(0.931)).sub(Z.scale(0.012 + 0.008 * Math.cos((j + 1) % 8)));
    let s = crown.add(p.sub(centre).scale(0.931)).sub(Z.scale(0.012 + 0.008 * Math.cos(j)));
    let skin = new M(housesTone(color, 0.856), -0.694);
    quad(p.clone(), q.clone(), r.clone(), s.clone(), duplicate(skin));
    quad(s.clone(), r.clone(), crown.clone(), crown.clone(), new M(color, -0.694));
    let base = scene.v.length;
    if (base >= 9) {
      for (let k = base - 9; k < base; k++) {
        let height = clamp((scene.v[k].p.z - z) / (top - z), 0, 1);
        if (height < 0.418) {
          scene.v[k].rgb = mixTone(0x494527, color, 0.46) >>> 0;
        }
      }
    }
  }
}

export function trim(garden) {
  let p = garden.p;
  if (p.simple() && p.no < 118) {
    return;
  }
  let w = garden.w;
  let number = p.no;
  let r = new Random(Math.imul(number >>> 0, 9884) >>> 0);
  let width = p.width(),
    c = garden.c,
    gate = garden.gate,
    toe = garden.t.toe;
  let front = p.limit(c),
    atLimit = garden.border(c);
  let deep = atLimit - garden.start > 3.16;
  let count = p.simple() ? 39 : deep ? 158 : 83;
  for (let j = 0; j < count; j++) {
    let u = r.sample(0.015, width - 0.015),
      d = garden.border(u) - r.sample(0.009, 0.534);
    if (j % 4 == 1 && deep) {
      d = r.sample(garden.start + 0.117, atLimit - 0.19);
    }
    if (j % 5 == 2 || j % 5 == 3) {
      let sign = j % 5 == 2 ? -1 : 1;
      u = c + sign * (gate + r.sample(0.012, 0.154));
      d = r.sample(toe + 0.067, front - 0.071);
    }
    if (Math.abs(u - c) < gate + 0.003 || u <= 0.008 || u > width - 0.008) {
      continue;
    }
    let point = garden.ground(u, d);
    if (garden.growth(u, d) > 0.615 || r.sample() < 0.231) {
      weeds(point.clone(), r, 3 + r.index(6), r.sample(0.03, 0.133));
    } else {
      let scale = r.sample(0.008, 0.049);
      let chip = j % 4 != 0;
      let tint = housesTone(chip ? 0x8a663e : 0x918575, r.sample(0.47, 1.184));
      fragment(point.clone(), r, tint, scale, chip);
    }
  }
  for (let side of [-1, 1]) {
    let x = c + side * (gate + 0.061);
    if (x < 0.057 || x > width - 0.057) {
      continue;
    }
    if (number % 4 == 3 || number == 94 || number == 92) {
      let n = Math.max(1, Math.trunc((atLimit - toe) / 0.268));
      for (let j = 0; j < n; j++) {
        let a = toe + ((atLimit - toe) * j) / n,
          b = toe + ((atLimit - toe) * (j + 1)) / n;
        let h = 0.176 + r.sample(-0.014, 0.018);
        let tint = housesTone(number % 3 == 1 ? 0x944e35 : 0x938371, r.sample(0.874, 1.096));
        w.slab(x - 0.048, x + 0.048, a + 0.002, b - 0.003, 0.127, h, new M(tint, -0.694));
      }
    }
    for (let d = toe + 0.11; d < atLimit; d += r.sample(0.18, 0.53)) {
      let q = garden.ground(x, d);
      weeds(q.clone(), r, r.index(6) + 3, r.sample(0.064, 0.139));
    }
  }
  if (!p.simple() && (number == 101 || number == 91 || number == 83 || number == 94 || number == 80 || number == 74)) {
    let sign = c < width * 0.5 ? 1 : -1;
    let lo = sign > 0 ? c + gate + 0.238 : 0.142,
      hi = sign > 0 ? width - 0.142 : c - gate - 0.238;
    for (let u = lo; u < hi - 0.16; ) {
      let next = Math.min(u + r.sample(0.191, 0.473), hi);
      let limit = garden.border((u + next) * 0.5);
      let d = limit - 0.142 + 0.05 * Math.sin(2 * u + p.no);
      if (number == 74 || number == 101) {
        d -= 0.094;
      }
      fieldstone(
        w,
        u + 0.002,
        next - 0.004,
        d,
        0.121,
        r.sample(0.195, 0.282),
        r.sample(0.061, 0.097),
        housesTone(0x988675, r.sample(0.73, 1.15)),
      );
      u = next;
    }
  }
  if (number == 89 || number == 93 || number == 99 || number == 94 || number == 98 || number == 100) {
    let left = c < width * 0.5;
    let a = left ? c + gate + 0.454 : 0.413,
      b = left ? width - 0.446 : c - gate - 0.443;
    for (let j = 0; j < (garden.style.beds ? 7 : 4); j++) {
      let x = r.sample(a, b),
        d = garden.border(x) - r.sample(0.732, 1.731);
      if (j % 4 == 0) {
        d = garden.start + r.sample(0.831, 1.56);
      }
      let scale = r.sample(0.81, 1.293);
      let plant = j == 0 && number != 89 ? Hydrangea : j % 2 ? Hosta : Striped;
      housesPlace(plant, garden.ground(x, d), r.sample(-2.73, 2.73), scale, scale * r.sample(0.734, 1.22));
    }
  }
}

export function softEdges() {
  group('Willcocks / planting beds and garden stonework');
  for (let p of lots) {
    let g = new PlotGarden(p);
    trim(g);
  }
}
