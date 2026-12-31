import { Dice, Wall, place, slabs } from './design.js';
import { M, block, group } from '../../../engine/geometry/context.js';
import { tile, rod, ring, PI, B } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { glazing as _glazing, upperPane } from './interiors.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { sidneyZinc } from './sidney.js';
import { soffit } from './college.js';
import { smithPlant } from './quad/west/college-roofs.js';

// Five floors of glazing above the St George passage. The dark transoms
// stand proud of the gasket. Thin fins run through the horizontal bands.
export function sidneyRibbon(f, left, right, bays, street) {
  let rng = new Dice(((left + 4031) * 15428) >>> 0);
  let cap = new M(0x9b9b99, 0.485),
    bar = new M(0x363134, 0.307),
    edge = new M(0x4a4445, 0.37);
  let step = (right - left) / bays;
  f.part(left, right, -0.184, 0.471, 4.038, 4.862, tile('bed', 2.86, 0xafa097));
  f.part(left, right, -0.157, 0.137, 4.856, 4.935, duplicate(cap));
  f.part(left, right, -0.211, 1.644, 24.316, 24.481, new M(0xc4bbae, 0.286));
  for (let i = 0; i < bays; i++) {
    let x = left + i * step,
      a = x + (!street && i > 0 ? 0.189 : 0.01),
      b = x + step - (!street && i + 1 < bays ? 0.19 : 0.01);
    if (!street && i > 0) {
      f.col(x, -0.973, f.y < 100 ? 4.018 : -0.003, 24.874, 0.416, 1.451, tile('grit', 2.955, 0xada195), 6);
      f.part(x - 0.223, x + 0.223, -0.989, 0.564, 24.834, 24.932, new M(0xbbb3a8));
    }
    let m = street ? 4 : 3;
    for (let j = 0; j < 5; j++) {
      let z = 4.904 + j * 3.885;
      // Continuous floor and ceiling return to a recessed core. The former
      // full-depth block sat immediately against every office pane.
      f.part(a,b,.015,1.95,z+.554,z+.757,new M(0x82766b));
      f.part(a,b,.019,1.95,z+3.064,z+3.154,new M(0xc7bbab));
      f.part(a,a+.125,.017,1.945,z+.751,z+3.074,new M(0xa29a8c));
      f.part(b-.126,b,.017,1.945,z+.751,z+3.074,new M(0x908778));
      f.part(a, b, -0.163, 0.008, z, z + 0.766, duplicate(bar));
      if (street || i > 14) {
        for (let k = 0; k < 12; k++) {
          f.panel(a, b, -0.165, z + 0.036 + k * 0.061, z + 0.041 + k * 0.061, new M(0x575355));
        }
      }
      f.part(a, b, -0.204, 0.022, z + 0.729, z + 0.795, duplicate(cap));
      f.part(a, b, -0.209, 0.466, z + 3.018, z + 3.875, tile('grit', 2.654, rng.tint(0xa3948c, 0.109)));
      f.part(a, b, -0.235, 0.198, z + 2.989, z + 3.046, duplicate(cap));
      f.part(a, b, -0.223, 0.043, z + 3.871, z + 3.899, duplicate(cap));
      for (let k = 0; k < m; k++) {
        let l = a + ((b - a) * k) / m,
          r = a + ((b - a) * (k + 1)) / m;
        f.panel(l + 0.017, r - 0.017, -0.159, z + 0.774, z + 3.017, _glazing(upperPane));
        f.part(l - 0.021, l + 0.022, -0.218, -0.087, z + 0.033, z + 3.022, duplicate(cap));
        if ((k + (street ? 0 : i % 2)) % 2 == 0) {
          f.part(l - 0.057, l + 0.057, -0.317, -0.173, z - (j == 0 ? 0.542 : 0), z + 3.922, duplicate(edge));
        }
        f.panel(
          l,
          r,
          1.718,
          z + 0.775,
          z + 3.021,
          new M(rng.pick([0x333536, 0x3f4445, 0x495052, 0x4f504f, 0x323232])),
        );
        if (k === 1) {
          f.part(l+.069,r-.071,.629,1.31,z+1.03,z+1.113,new M(0xa17950));
          for(const d of [l+.124,r-.186]) f.part(d,d+.051,.686,1.28,z+.753,z+1.031,duplicate(bar));
          f.part(l+.246,l+.661,.982,1.042,z+1.117,z+1.511,duplicate(edge));
          f.part(l+.271,l+.634,.972,.987,z+1.159,z+1.482,new M(0x687b81,.308));
        }
        let blind = rng.sample(-1.16, 1.284);
        if (blind > 0.05) {
          f.panel(l + 0.024, r - 0.024, -0.074, z + 3.007 - blind, z + 3.01, new M(rng.tint(0x908b7e, 0.173)));
          f.part(l + 0.023, r - 0.023, -0.083, -0.061, z + 2.986 - blind, z + 3.01 - blind, new M(0x76716b, 0.43));
        }
      }
      f.part(b - 0.026, b + 0.028, -0.218, -0.081, z + 0.018, z + 3.017, duplicate(cap));
    }
  }
  f.part(right - 0.078, right + 0.053, -0.306, 0.094, 4.381, 24.434, duplicate(bar));
}

export function mapleSeat(y) {
  let c = new V(449.33, y, 0.145);
  let steel = new M(0x353434, 0.291),
    edge = new M(0x545252, 0.386);
  rod(c.clone(), c.add(Z.scale(0.014)), 0.824, new M(0x4c453e), 32);
  for (let r of [0.313, 0.53, 0.79]) {
    ring(c.add(Z.scale(0.02)), X.clone(), Y.clone(), r, 0.014, duplicate(edge), 36);
  }
  for (let r of [0.802, 1.164]) {
    ring(c.add(Z.scale(0.392)), X.clone(), Y.clone(), r, 0.024, duplicate(steel), 36);
  }
  for (let z of [0.467, 0.913]) {
    ring(c.add(Z.scale(z)), X.clone(), Y.clone(), z > 0.5 ? 0.636 : 0.808, 0.021, duplicate(steel), 36);
  }
  for (let i = 0; i < 72; i++) {
    let t = (2 * PI * i) / 72;
    let u = new V(Math.cos(t), Math.sin(t), 0),
      v = Z.cross(u);
    let b = c.add(u.scale(0.809)).add(Z.scale(0.425));
    rod(
      c.add(u.scale(0.324)).add(Z.scale(0.013)),
      c.add(u.scale(0.785)).add(Z.scale(0.013)),
      0.01,
      duplicate(steel),
      5,
    );
    rod(b.clone(), b.add(u.scale(0.394)), 0.024, duplicate(steel), 7);
    if (i % 2 == 0) {
      rod(b.clone(), c.add(u.scale(0.636)).add(Z.scale(0.92)), 0.021, duplicate(steel), 7);
    }
    if (i % 9 == 0) {
      rod(c.add(u.scale(0.923)), b.add(u.scale(0.112)), 0.042, duplicate(steel), 7);
      rod(
        c.add(u.scale(0.923)).sub(v.scale(0.062)),
        c.add(u.scale(0.923)).add(v.scale(0.062)),
        0.036,
        duplicate(steel),
        6,
      );
    }
  }
  block(c.x - 1.158, c.y - 1.158, c.x + 1.158, c.y + 1.158);
}

export function sidneyNorth() {
  group('Sidney Smith / office windows');
  B(339.03, 87.75, 4.079, 442.7, 103.147, 24.21, tile('grit', 2.316, 0x948678));
  B(337.193, 85.917, 24.19, 444.537, 104.993, 24.376, new M(0x716b68,.0214));
  smithPlant();
  B(367.94, 34.626, 3.043, 413.301, 86.491, 14.449, tile('grit', 2.552, 0x958474));
  B(345.14, 85.902, 0.002, 436.326, 104.935, 4.108, tile('wine', 2.326, 0x704e43));
  sidneyRibbon(new Wall(85.899, 1), 337.181, 444.533, 20, false);
  place(new V(444.537, 0, 0), Y.clone(), () => {
    sidneyRibbon(new Wall(0, 1), 85.899, 104.995, 4, true);
  });
  sidneyRibbon(new Wall(105.005, -1), 337.19, 444.542, 20, false);
  place(new V(337.189, 0, 0), Y.clone(), () => {
    sidneyRibbon(new Wall(0, -1), 85.916, 104.995, 4, true);
  });
  group('Sidney Smith / covered passage');
  B(337.178, 85.92, 3.989, 444.537, 104.997, 4.086, tile('bed', 2.25, 0x8c8580));
  B(436.273, 73.442, -0.118, 445.938, 127.08, 0.122, new M(0x574f45));
  slabs(436.297, 445.927, 73.437, 127.032, 0.144, 1.604, 1.741, 0xbab1a6);
  for (let y of [87.388, 93.992, 103.841]) {
    B(436.26, y - 0.363, 3.599, 444.475, y + 0.366, 4.05, tile('bed', 1.994, 0xa3998f));
    B(442.55, y - 0.336, 0.12, 443.224, y + 0.336, 3.689, tile('grit', 2.533, 0xb4a898));
    B(442.53, y - 0.36, 0.127, 443.241, y + 0.362, 0.347, tile('grit', 2.611, 0x92877b));
    block(442.521, y - 0.36, 443.25, y + 0.36);
  }
  place(new V(436.354, 0, 0), Y.clone(), () => {
    let f = new Wall(0, 1);
    for (let i = 2; i < 6; i++) {
      let l = 73.56 + i * 5.223,
        r = l + 5.068;
      f.part(l, l + 0.279, -0.297, 0.068, 0.121, 4.166, tile('grit', 2.679, 0xac9e8c));
      if (i == 2) {
        f.doors((l + r) * 0.5, -0.167, 0.153, 1.065, 2.437, sidneyZinc, 4);
      } else {
        f.glass(l + 0.266, r, -0.149, 0.939, 3.434, 3, 0.057, 0x4c4340);
      }
      f.part(l + 0.203, r + 0.147, -0.241, -0.031, 3.338, 4.056, tile('bed', 2.747, 0x9d8c7c));
      if (i != 2) {
        f.part(l + 0.231, r + 0.094, -0.218, 0.078, 0.914, 0.984, new M(0xa5a09b));
      }
      soffit(f.p(l + 2.667, -4.261, 3.917), 1.167, 0.206);
    }
  });
  block(436.188, 85.912, 436.738, 104.961);
  block(438.955, 104.526, 439.383, 105.98);
  for (let i = 0; i < 19; i++) {
    let y = 75.121 + i * 1.492;
    if (y < 89) {
      continue;
    }
    let c = new V(439.064, y, 0.144);
    ring(c.add(Z.scale(0.59)), Y.clone(), Z.clone(), 0.234, 0.018, new M(0x959595, 0.506), 15);
    rod(c.clone(), c.add(Z.scale(0.932)), 0.027, new M(0x848584, 0.434), 7);
    block(c.x - 0.034, y - 0.235, c.x + 0.034, y + 0.235);
  }
  for (let y of [61.56, 71.74, 79.21]) {
    mapleSeat(y);
  }
  place(new V(449.064, 82.087, 0.146), new V(0.328067, 0.944654, 0), () => {
    let f = new Wall(0, 1);
    let paint = new M(0x121831, 0.248);
    f.part(-0.716, 0.716, -0.057, 0.075, 0.166, 1.724, paint);
    for (let x of [-0.602, 0.602]) {
      f.part(x - 0.04, x + 0.04, -0.029, 0.069, -0.01, 0.211, paint);
    }
    f.text('UofT', -0.366, -0.061, 1.541, 0.465, 0.144, 0.009, new M(0xe5ded1));
    f.text('Sidney Smith Hall', 0, -0.066, 1.034, 1.204, 0.122, 0.009, new M(0xe5ded1));
    f.text('100 St. George Street', 0, -0.067, 0.813, 1.054, 0.102, 0.008, new M(0xe5ded1));
    f.text('SS', -0.491, -0.064, 0.32, 0.207, 0.118, 0.008, new M(0xe5ded1));
    f.line(0.204, -0.072, 0.317, 0.586, -0.072, 0.317, 0.014, new M(0xe5ded1));
    for (let z of [0.251, 0.383]) {
      f.line(0.493, -0.072, z, 0.586, -0.072, 0.317, 0.012, new M(0xe5ded1));
    }
  });
  block(448.718, 81.352, 449.315, 82.803);
}
