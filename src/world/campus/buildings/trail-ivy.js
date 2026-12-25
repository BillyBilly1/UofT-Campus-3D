import { V, duplicate } from '../../../engine/geometry/math.js';
import { Dice, place, label } from './design.js';
import { Z, Y as _Y, X } from '../../../simulation/campus/coordinates.js';
import { M, group } from '../../../engine/geometry/context.js';
import { quad, rod, B, ring, face, pole, PI } from '../core/geometry.js';
import { treesAlongWalks, gatePassage, frontCampus } from './extended-views.js';
import { prototype } from './botany.js';
import { Tree } from '../landscape/grove.js';
import {
  blocks,
  quarryWindow,
  quarryBand,
  mullion,
  quarryTrim,
  quarryHip,
  quarryGable,
  finial,
  quarryField,
  bone,
  soft,
  quarryFrame,
  quarryChimney,
  quarryLead,
  deep,
} from './trail-stone.js';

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

  let rock = new M(0x685647, 0.0216),
    sand = new M(0xa79982, 0.0216),
    limestone = new M(0xb5a78f, 0.0216),
    dark = new M(0x34312d, 0.264),
    slateRoof = new M(0x595a58, 0.147);
  place(new V(1058.426, 428.433, 0), X.clone(), () => {
    B(-0.079, -0.21, 0.026, 57.69, 5.417, 13.182, duplicate(rock));
    blocks(0, 57.634, -0.226, 0.274, 13.104, 0x706458, 6007, 0.318);
    for (let i = 0; i < 12; i++) {
      let x = i * 4.8 + 2.394;
      quarryWindow(x, -0.283, 5.477, 9.046, 1.636, 2.129, 0.224, true);
      for (let s of [-1, 1]) {
        quarryBand(x + s * 0.764, -0.649, 9.181, 0.731, 1.119, 0.086, 0.248, duplicate(sand), true);
        mullion(x + s * 0.764, -0.693, 5.471, 9.637, 0.051, duplicate(quarryTrim));
      }
      mullion(x, -0.639, 5.232, 10.713, 0.089);
      quarryBand(x, -0.729, 9.046, 1.88, 2.339, 0.123, 0.299, duplicate(sand), true);
      ring(new V(x, -0.669, 10.569), X.clone(), Z.clone(), 0.335, 0.047, duplicate(limestone), 15);
      B(x - 2.502, -0.852, 0.117, x - 2.081, 0.006, 13.917, duplicate(sand));
      for (let z of [0.538, 4.749, 11.332, 13.603]) {
        B(x - 2.581, -0.931, z, x - 1.99, 0.051, z + 0.147, duplicate(limestone));
      }
      if (i > 0 && i < 11) {
        quarryWindow(x, -0.308, 1.031, 3.326, 0.788, 0.771, 0.139, true);
        if (i % 3) {
          for (let s of [-1, 1]) {
            quarryWindow(x + s * 1.411, -0.314, 1.203, 3.287, 0.392, 0.571, 0.119, true);
          }
        }
      }
    }
    for (let z of [4.862, 11.639, 12.964]) {
      B(-0.138, -0.595, z, 57.599, 0.134, z + 0.218, duplicate(limestone));
    }
    quarryHip(28.977, 8.322, 58.782, 17.128, 13.237, 17.144, 5.132, duplicate(slateRoof));
    for (let x of [0.329, 55.93]) {
      B(x - 1.949, -1.447, 0.176, x + 2.074, 0.09, 15.769, duplicate(rock));
      quarryGable(x, -1.561, 4.433, 8.369, 15.61, 18.038, duplicate(sand));
      quarryWindow(x, -1.458, 0.248, 3.136, 1.277, 1.55, 0.223, true, 2);
      for (let z of [6.381, 11.077]) {
        quarryWindow(x, -1.527, z, z + 2.017, 0.725, 1.442, 0.219, true);
      }
      finial(x, -1.56, 18.027, 0.864);
    }
    label('Burwash Hall', new V(0.492, -1.603, 5.286), X.clone(), 3.098, 0.216, 0.02, new M(0xeee9da, 0.287));
  });
  place(new V(1094.36, 426.711, 0), X.clone(), () => {
    B(-3.184, -0.263, 0.166, 3.221, 2.644, 13.47, duplicate(quarryField));
    blocks(-3.18, 3.22, -0.281, 0.331, 13.337, 0x79695a, 116);
    for (let j of [-1, 1]) {
      let x = j * 2.961;
      B(x - 0.189, -0.471, 0.245, x + 0.213, 0.16, 13.553, duplicate(quarryTrim));
      finial(x, -0.331, 13.436, 0.837);
    }
    quarryWindow(0, -0.329, 5.471, 9.317, 1.99, 2.375, 0.251, true);
    for (let j of [-1, 1]) {
      quarryBand(j * 0.945, -0.729, 9.19, 0.841, 1.331, 0.129, 0.357, duplicate(quarryTrim), true);
    }
    mullion(0, -0.722, 5.246, 11.143, 0.115);
    B(-3.274, -0.521, 12.942, 3.293, 0.079, 13.424, duplicate(quarryTrim));
    B(-3.34, -0.579, 4.767, 3.37, 0.081, 5.032, duplicate(bone));
  });
  trainIvy(new V(1060.781, 427.31, 0), new V(1112.141, 427.23, 0), 1.184, 5.89, 21);
  trainIvy(new V(1099.731, 427.318, 0), new V(1103.24, 427.398, 0), 1.031, 13.914, 79);
  trainIvy(new V(1102.133, 427.718, 0), new V(1111.756, 427.738, 0), 1.11, 2.481, 30, 11.052);
  for (let i of [2, 3, 4, 6, 8, 11]) {
    let p = new V(1058.65 + 4.8 * i, 427.411, 0);
    trainIvy(p.sub(X.scale(0.409)), p.add(X.scale(0.431)), 0.796, 9.144, i + 648);
  }
  let hall = (a, b, count, x, first = 0, roof = true) => {
    place(new V(x, b, 0), _Y.scale(-1), () => {
      let len = b - a;
      B(0, -0.112, 0.105, len, 1.313, 13.418, duplicate(rock));
      blocks(0.026, len, -0.136, 0.517, 13.141, 0x746054, count * 21, 0.354);
      B(0, -0.282, 0.096, len, 0.136, 0.525, duplicate(soft));
      B(0, -0.326, 0.502, len, 0.108, 0.624, duplicate(limestone));
      B(0, -0.243, 4.653, len, 0.127, 4.768, duplicate(sand));
      for (let j = 0; j < count; j++) {
        let t = ((j + 0.5) * len) / count;
        let bay = first + j;
        for (let k = 0; k < 3; k++) {
          let z = 1.607 + 3.923 * k;
          if (k == 0 && bay % 5 == 3) {
            quarryWindow(t, -0.219, 0.21, 2.897, 1.107, 0.936, 0.186, true, 2);
            quarryBand(t, -0.569, 2.907, 1.411, 1.256, 0.121, 0.436, duplicate(quarryTrim), true);
          } else {
            B(t - 1.271, -0.251, z, t + 1.27, -0.142, z + 2.39, duplicate(dark));
            for (let l = -1; l <= 1; l++) {
              let cx = t + 0.836 * l;
              let pane = new M(
                (l + k + bay) % 3 ? 0x404340 : 0x3d4043,
                0.3791 + 0.00001 * ((bay * 37 + k * 13 + l * 11 + 12) % 64),
              );
              face(new V(cx - 0.369, -0.263, z + 0.032), X.scale(0.733), Z.scale(2.235), duplicate(pane));
              face(new V(cx - 0.372, -0.282, z + 0.928), X.scale(0.738), Z.scale(0.047), duplicate(quarryFrame));
            }
            for (let i = 0; i < 4; i++) {
              B(t - 1.276 + i * 0.836, -0.418, z, t - 1.184 + i * 0.836, -0.107, z + 2.349, duplicate(limestone));
            }
            for (let h of [z - 0.148, z + 1.765, z + 2.274]) {
              B(t - 1.414, -0.421, h, t + 1.441, -0.174, h + 0.171, duplicate(sand));
            }
          }
        }
        if (bay % 4 == 1) {
          B(t - 1.839, -0.437, 12.713, t + 1.753, 3.366, 14.364, duplicate(rock));
          quarryGable(t, -0.601, 3.816, 5.817, 14.292, 16.463, duplicate(rock));
          quarryWindow(t, -0.602, 13.171, 14.607, 0.547, 0.473, 0.124, true);
        }
        if (bay % 6 == 0) {
          quarryChimney(t, 2.649, 12.718, 18.962, 3);
        }
        if (bay % 3 == 1) {
          let pipe = t - (0.485 * len) / count;
          pole(pipe, -0.399, 0.235, 13.224, 0.061, duplicate(quarryLead), 7);
          for (let h of [0.653, 3.792, 7.662, 11.572]) {
            B(pipe - 0.09, -0.475, h, pipe + 0.09, -0.08, h + 0.062, duplicate(quarryLead));
          }
        }
      }
      B(-0.071, -0.561, 12.434, len + 0.126, 0.135, 12.717, duplicate(sand));
      if (roof) {
        quarryHip(len * 0.5, 6.374, len + 1.741, 13.45, 13.392, 17.248, 4.177, duplicate(slateRoof));
      }
    });
  };
  hall(372.26, 428.142, 13, 1120.81);
  hall(344.38, 364.12, 4, 1121.24, 0, false);
  hall(335.28, 344.38, 2, 1118.94, 4, false);
  hall(283.98, 335.28, 12, 1121.69, 6, false);
  place(new V(1127.28, 324.05, 0), _Y.scale(-1), () => {
    quarryHip(0, 0, 81.7, 14.24, 13.392, 17.248, 4.177, duplicate(slateRoof));
  });
  place(new V(1118.94, 344.38, 0), _Y.scale(-1), () => {
    B(0.013, 0.544, 0.091, 9.084, 3.694, 13.486, duplicate(rock));
    quarryHip(4.55, 3.119, 9.692, 7.296, 13.454, 16.492, 3.061, duplicate(slateRoof));
  });
  B(1115.372, 364.293, 4.755, 1120.123, 371.972, 17.711, duplicate(quarryField));
  place(new V(1115.343, 368.071, 0), _Y.scale(-1), () => {
    quarryBand(0, -0.437, 3.276, 2.078, 1.509, 0.381, 0.851, duplicate(quarryTrim), true);
    quarryBand(0, -0.534, 3.276, 2.433, 1.879, 0.111, 0.54, duplicate(bone), true);
    for (let s of [-1, 1]) {
      B(s * 2.071, -0.19, 0.064, s * 3.911, 1.137, 8.013, duplicate(soft));
    }
    for (let s of [-1, 1]) {
      B(s * 2.071, -0.427, 0.137, s * 2.459, 0.387, 3.279, duplicate(quarryTrim));
      for (let z of [0.328, 0.643, 3.087]) {
        B(s * 2.057, -0.497, z, s * 2.58, 0.273, z + 0.164, duplicate(bone));
      }
    }
    B(-3.568, -0.202, 5.014, 3.568, 0.147, 17.739, duplicate(quarryField));
    blocks(-3.644, 3.644, -0.211, 5.107, 17.424, 0x766357, 7112, 0.348);
    for (let h of [5.532, 10.837, 16.693, 17.562]) {
      B(-3.736, -0.511, h, 3.736, 0.258, h + 0.202, duplicate(bone));
    }
    for (let z of [6.361, 11.461]) {
      quarryWindow(0, -0.251, z, z + 2.849, 1.15, 1.644, 0.264, true);
    }
    quarryGable(0, -0.476, 8.068, 11.79, 17.709, 21.324, duplicate(rock));
    rod(new V(0, -0.509, 18.936), new V(0, -0.578, 18.936), 0.622, duplicate(deep), 24);
    ring(new V(0, -0.603, 18.936), X.clone(), Z.clone(), 0.623, 0.097, duplicate(limestone), 24);
    for (let j = 0; j < 4; j++) {
      let u = X.scale(Math.cos(j * PI * 0.25)).add(Z.scale(Math.sin(j * PI * 0.25))),
        p = new V(0, -0.609, 18.936);
      rod(p.sub(u.scale(0.61)), p.add(u.scale(0.61)), 0.041, duplicate(quarryTrim), 5);
    }
    for (let s of [-1, 1]) {
      let x = s * 3.947;
      pole(x, -0.071, 0.142, 18.711, 0.638, duplicate(soft), 8);
      for (let z of [0.621, 5.042, 10.019, 16.621, 18.17]) {
        pole(x, -0.089, z, z + 0.227, 0.743, duplicate(bone), 8);
      }
      rod(new V(x, -0.069, 18.682), new V(x, -0.069, 22.023), 0.814, duplicate(slateRoof), 8, 0.051);
    }
  });
  gatePassage();
  frontCampus();
  for (let y of [306.626, 341.884, 397.612, 413.441]) {
    let x = y < 320 ? 1121.12 : y < 360 ? 1118.392 : 1120.252;
    trainIvy(new V(x, y + 2.155, 0), new V(x, y - 2.13, 0), 0.823, 10.114, Math.trunc(y));
  }
  for (let x of [336.31, 342.76, 357.813, 372.74, 387.861]) {
    trainIvy(new V(x, -44.652, 0), new V(x + 1.934, -44.649, 0), 0.899, 7.18, Math.trunc(41 * x), 2.163);
  }
}
