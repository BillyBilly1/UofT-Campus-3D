import { gardenBeds } from './victoria/court.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Dice } from './design.js';
import { Z, Y as _Y } from '../../../simulation/campus/coordinates.js';
import { M, group } from '../../../engine/geometry/context.js';
import { quad, rod } from '../core/geometry.js';
import { treesAlongWalks, gatePassage, frontCampus } from './extended-views.js';
import { prototype } from './botany.js';
import { Tree } from '../landscape/grove.js';
import { gateHouse } from './victoria/gate.js';
import { diningHall } from './victoria/dining.js';
import { upperHouses } from './victoria/houses.js';

// One climbing unit lives on a negative-Y wall. Nearby leaves are folded
// and individually shaded. The distant representation keeps the lobed rim.
export class Climber {
  constructor(root = new V(), angle = 0, w = 0, h = 0, specimen = 0) {
    this.root = root;
    this.angle = angle;
    this.w = w;
    this.h = h;
    this.specimen = specimen;
  }
}

export const vines = [];

export function trainIvy(a, b, w, h, seed, base = 0.197) {
  let d = new Dice((41939 + (seed >>> 0)) >>> 0);
  let u = b.sub(a).unit();
  let n = Math.max(1, Math.trunc(Math.round(b.sub(a).len() / w)));
  for (let i = 0; i < n; i++) {
    let p = a.add(b.sub(a).scale((i + 0.5) / n)).add(Z.scale(base + d.sample(-0.077, 0.082)));
    vines.push(
      new Climber(
        p.clone(),
        Math.atan2(u.y, u.x),
        d.sample(0.941, 1.113) * w,
        h * d.sample(0.831, 1.081),
        d.next() % 5 | 0,
      ),
    );
  }
}

export function growingWall(id, near) {
  let d = new Dice((631227 + (Math.imul(813, id >>> 0) >>> 0)) >>> 0);
  let vine = new M(0x645031, 0.0218);
  let base = d.pick([0x374927, 0x374323, 0x47612d, 0x364722, 0x304427]);
  let skin = (i, j) => {
    let x = i * 0.125 - 0.5,
      t = j * 0.1;
    let top = 0.97 - 0.164 * x * x + 0.057 * Math.sin(i * 1.916 + id * 4.113);
    return new V(
      x * (1.147 + 0.106 * Math.sin(j * 0.543)) + 0.057 * Math.cos(j * 2.32 + id),
      -0.053 - 0.034 * Math.sin(2 * j + i + id) - 0.024 * Math.cos(3.412 * i - id),
      top * t,
    );
  };
  for (let j = 0; j < 10; j++) {
    for (let i = 0; i < 8; i++) {
      if (j >= 8 && (i == 0 || i == 7) && d.sample() < 0.61) {
        continue;
      }
      if (j < 1 && (i == 1 || i == 7) && d.sample() < 0.57) {
        continue;
      }
      quad(skin(i, j), skin(i + 1, j), skin(i + 1, j + 1), skin(i, j + 1), new M(d.tint(base, 0.214), 0.0217));
    }
  }
  if (!near) {
    return;
  }
  for (let i = 1; i < 8; i += 3) {
    for (let j = 0; j < 9; j++) {
      let a = skin(i, j),
        b = skin(i, j + 1);
      a.y = b.y = -0.018;
      rod(a.clone(), b.clone(), 0.009, duplicate(vine), 4, 0.008);
    }
  }
  for (let j = 0; j < 28; j++) {
    for (let i = 0; i < 14; i++) {
      let a = (i + d.sample()) / 14,
        b = (j + d.sample()) / 28;
      let x = (a - 0.5) * 1.143,
        z = b * (0.969 - 0.141 * x * x + 0.061 * Math.sin(a * 13.23 + id));
      let p = new V(x, d.sample(-0.108, -0.064), z);
      let u = new V(d.sample(0.022, 0.056), d.sample(-0.021, 0.021), d.sample(-0.009, 0.009));
      let t = new V(d.sample(-0.041, 0.035), d.sample(-0.061, -0.016), d.sample(-0.033, -0.014));
      let left = p.sub(u).add(t.scale(0.268)),
        right = p.add(u).add(t.scale(0.359)),
        end = p.add(t),
        ridge = p.add(t.scale(0.37)).sub(_Y.scale(0.023));
      let hue = d.tint(d.sample() < 0.19 ? 0x57692d : base, 0.246);
      quad(p.clone(), left.clone(), end.clone(), ridge.clone(), new M(hue, 0.177));
      quad(ridge.clone(), end.clone(), right.clone(), p.clone(), new M(d.tint(hue, 0.114), 0.186));
    }
  }
}

export function claddingVines(g) {
  treesAlongWalks(g);
  gardenBeds(g);
  let ids = Object.create(null);
  for (let b of vines) {
    if (!Object.hasOwn(ids, b.specimen)) {
      ids[b.specimen] = prototype(g, (fine) => {
        growingWall(b.specimen, fine);
      });
    }
    g.placements.push(new Tree(ids[b.specimen], b.root.clone(), b.angle, b.w, b.h, 19));
  }
  vines.length = 0;
}

export function burwash() {
  group('Burwash / stone mullions, climbing ivy and turrets');

  gateHouse();
  upperHouses();
  diningHall(trainIvy);
  gatePassage();
  frontCampus();
  for (let x of [336.31, 342.76, 357.813, 372.74, 387.861]) {
    trainIvy(new V(x, -44.652, 0), new V(x + 1.934, -44.649, 0), 0.899, 7.18, Math.trunc(41 * x), 2.163);
  }
}
