import { V, duplicate } from '../../../engine/geometry/math.js';
import { M, block, group, scene } from '../../../engine/geometry/context.js';
import { Dice, place, slabs } from './design.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { rod, box, quad, face, B, PI, pole } from '../core/geometry.js';
import { npcEnabled } from '../../../simulation/config.js';
import { riderAt } from '../../../simulation/campus/riders.js';
import { easeBand } from '../../../simulation/campus/scene.js';
import { oval } from '../core/shapes.js';
import { pictureWall, brickPath, northWalk, line, walkwayHalf, sett } from '../streets/walkway.js';
import { campusLawn } from '../landscape/turf.js';
import { bikeRing } from '../streets/equipment.js';
import { postLamp } from '../streets/lights.js';
import { lawnLight, fieldHydrant, emergency } from '../streets/callbox.js';

export function parkBench(y, x = 548.689) {
  let c = new V(x, y, 0.144);
  let metal = new M(0x999792, 0.423),
    old = new M(0x85766b, 0.191);
  let r = new Dice((91387 * y) >>> 0);
  for (let v of [-0.751, 0.751]) {
    let p = c.add(Y.scale(v));
    rod(p.sub(X.scale(0.104)).add(Z.scale(0.035)), p.sub(X.scale(0.026)).add(Z.scale(0.37)), 0.031, metal, 8);
    rod(p.add(X.scale(0.108)).add(Z.scale(0.039)), p.sub(X.scale(0.026)).add(Z.scale(0.37)), 0.031, metal, 8);
    rod(p.sub(X.scale(0.218)).add(Z.scale(0.381)), p.add(X.scale(0.17)).add(Z.scale(0.381)), 0.032, metal, 8);
    rod(p.add(X.scale(0.117)).add(Z.scale(0.331)), p.add(X.scale(0.278)).add(Z.scale(0.822)), 0.028, metal, 8);
    rod(p.sub(X.scale(0.216)).add(Z.scale(0.404)), p.sub(X.scale(0.216)).add(Z.scale(0.579)), 0.018, metal, 8);
    rod(p.sub(X.scale(0.221)).add(Z.scale(0.589)), p.add(X.scale(0.193)).add(Z.scale(0.589)), 0.023, metal, 8);
    box(p.sub(new V(0.196, 0.064, 0)), p.add(new V(0.183, 0.064, 0.04)), new M(0x65635d));
  }
  for (let k = 0; k < 5; k++) {
    let x = -0.222 + 0.083 * k;
    box(c.add(new V(x, -0.919, 0.398)), c.add(new V(x + 0.075, 0.919, 0.452)), new M(r.tint(0x8c7d75, 0.122), 0.171));
  }
  for (let k = 0; k < 4; k++) {
    let a = c.add(new V(0.148 + 0.024 * k, -0.931, 0.512 + k * 0.083)),
      b = a.add(Y.scale(1.862));
    let v = new V(0.021, 0, 0.077);
    let stain = new M(r.tint(0x83756c, 0.164), 0.176);
    quad(a.clone(), b.clone(), b.add(v), a.add(v), duplicate(stain));
    face(a.add(v), X.scale(0.046), Y.scale(1.862), duplicate(old));
    quad(
      a.add(X.scale(0.046)),
      b.add(X.scale(0.046)),
      b.add(v).add(X.scale(0.046)),
      a.add(v).add(X.scale(0.046)),
      duplicate(stain),
    );
    for (let y of [0.18, 1.682]) {
      let p = a.add(Y.scale(y)).add(v.scale(0.5));
      rod(p.sub(X.scale(0.008)), p.add(X.scale(0.028)), 0.01, metal, 6);
    }
  }
  block(x - 0.217, y - 0.964, x + 0.267, y + 0.964);
}

// The quiet bench on the west verge faces the field. Its visitor uses
// a fixed seated pose. Bind all vertices to the site, never to the tram.
export function fieldBench() {
  group('Back Campus / lawn bench');
  let x = 545.106,
    y = 127.207;
  place(new V(x, y, 0), X.scale(-1), () => {
    parkBench(0, 0);
    for (let y of [-0.751, 0.751]) {
      B(-0.21, y - 0.085, 0.103, 0.191, y + 0.085, 0.146, new M(0x80796f));
    }
    scene.obstacles.pop();
    if (!npcEnabled) {
      return;
    }
    let first = scene.v.length;
    riderAt(new V(-0.021, 0.193, 0.706), 7);
    let sole = 10;
    for (let j = first; j < scene.v.length; j++) {
      sole = Math.min(sole, scene.v[j].p.z);
    }
    for (let j = first; j < scene.v.length; j++) {
      let pt = scene.v[j];
      pt.joint = 0;
      pt.p.z += (0.14 - sole) * (1 - easeBand(pt.p.z, 0.256, 0.553));
    }
    let fold = new V(-0.403, 0.192, 0.926);
    let longEdge = new V(-0.065, 0, 0.155);
    for (let e of [-1, 1]) {
      let side = new V(0.029, 0.141 * e, 0.017);
      face(fold.sub(longEdge.scale(0.5)), longEdge.clone(), side.clone(), new M(0x294438));
      let edge = fold.sub(longEdge.scale(0.5)).add(X.scale(0.008));
      face(edge.clone(), longEdge.clone(), side.scale(0.962), new M(0xbfb6a2));
      face(edge.clone(), side.scale(0.962), X.scale(-0.008), new M(0xaaa592));
      face(edge.add(side.scale(0.962)), longEdge.clone(), X.scale(-0.008), new M(0xcdc4ac));
    }
    rod(fold.sub(longEdge.scale(0.5)), fold.add(longEdge.scale(0.5)), 0.009, new M(0x27372e), 8);
    let canvas = new M(0x716552, 0.094),
      edge = new M(0x4d4332, 0.146);
    oval(new V(-0.016, -0.363, 0.747), new V(0.137, 0.197, 0.155), duplicate(canvas), 16, 12, 0.48);
    oval(new V(-0.118, -0.363, 0.713), new V(0.05, 0.151, 0.099), duplicate(edge), 12, 7, 0.62);
    for (let u of [-0.073, 0.056]) {
      let previous = new V(u, -0.454, 0.83);
      for (let i = 0; i < 14; i++) {
        let a = ((i + 1) * PI) / 14;
        let q = new V(u + 0.018 * Math.sin(a), -0.363 - 0.092 * Math.cos(a), 0.863 + 0.134 * Math.sin(a));
        rod(previous.clone(), q.clone(), 0.011, duplicate(edge), 5);
        previous = q;
      }
    }
    pole(-0.045, -0.639, 0.596, 0.802, 0.039, new M(0x5e6872, 0.535), 16);
    pole(-0.045, -0.639, 0.8, 0.834, 0.036, new M(0xc5c1b2, 0.637), 16);
    pole(-0.045, -0.639, 0.831, 0.864, 0.029, new M(0x303033), 16);
  });
  block(x - 0.267, y - 0.964, x + 0.221, y + 0.964);
  if (npcEnabled) {
    block(x + 0.215, y - 0.488, x + 0.651, y + 0.057);
  }
}

export function goal(x, y, s) {
  let at = (a, d, z) => {
    return new V(x + a, y + d * s, 0.149 + z);
  };
  let white = new M(0xd6d9ce, 0.256),
    mesh = new M(0x7e8f84, 0.18);
  for (let a of [-1.857, 1.857]) {
    rod(at(a, 0, 0.01), at(a, 0, 2.163), 0.041, duplicate(white), 7);
    rod(at(a, 0, 2.163), at(a, 1.16, 2.163), 0.029, duplicate(white), 7);
    rod(at(a, 1.16, 2.163), at(a, 1.332, 0.037), 0.026, duplicate(white), 7);
    box(at(a - 0.021, 0, 0.012), at(a + 0.024, 1.337, 0.47), new M(0x335747));
  }
  rod(at(-1.891, 0, 2.163), at(1.891, 0, 2.163), 0.044, duplicate(white), 7);
  rod(at(-1.856, 1.16, 2.163), at(1.856, 1.16, 2.163), 0.025, duplicate(mesh), 7);
  box(at(-1.84, 1.256, 0.011), at(1.84, 1.342, 0.472), new M(0x335849));
  for (let i = 0; i < 26; i++) {
    let a = -1.81 + 0.145 * i;
    face(at(a, 1.282, 0.453), X.scale(0.011), at(a, 1.159, 2.141).sub(at(a, 1.282, 0.453)), duplicate(mesh));
  }
  for (let i = 0; i < 13; i++) {
    face(at(-1.857, 1.282 - 0.009 * i, 0.479 + i * 0.13), X.scale(3.713), Z.scale(0.009), duplicate(mesh));
  }
}

export function walkwayPitch(x, y) {
  let hw = 27.5,
    hl = 45.7;
  let whiteMark = new M(0xe2e4d6, -0.696),
    turf = new M(0x609e83, -0.693);
  B(x - 31.31, y - 49.931, 0.093, x + 31.31, y + 49.931, 0.145, duplicate(turf));
  for (let k = 0; k < 13; k++) {
    let x0 = x - 29.9 + k * 4.6;
    face(new V(x0, y - 48, 0.146), X.scale(4.6), Y.scale(96), new M(k % 2 ? 0x5ca485 : 0x63ac8d, -0.693));
  }
  for (let s of [-1, 1]) {
    goal(x, y + s * hl, s);
    face(new V(x + s * hw - 0.038, y - hl, 0.152), X.scale(0.076), Y.scale(2 * hl), duplicate(whiteMark));
    for (let d of [hl, hl * 0.5]) {
      face(new V(x - hw, y + d * s - 0.038, 0.151), X.scale(2 * hw), Y.scale(0.076), duplicate(whiteMark));
    }
    for (let side of [1, -1]) {
      for (let k = 0; k < 40; k++) {
        let pt = (i, radius) => {
          let a = (PI * i) / 80;
          return new V(x + side * (1.83 + radius * Math.cos(a)), y + s * (hl - radius * Math.sin(a)), 0.154);
        };
        quad(pt(k, 14.59), pt(k + 1, 14.59), pt(k + 1, 14.665), pt(k, 14.665), duplicate(whiteMark));
        if (k % 2 == 0) {
          quad(pt(k, 19.59), pt(k + 1, 19.59), pt(k + 1, 19.665), pt(k, 19.665), duplicate(whiteMark));
        }
      }
    }
    face(new V(x - 1.83, y + s * (hl - 14.618), 0.155), X.scale(3.66), Y.scale(0.073), duplicate(whiteMark));
    pole(x, y + s * (hl - 6.4), 0.15, 0.154, 0.078, duplicate(whiteMark), 13);
  }
  face(new V(x - hw, y, 0.151), X.scale(55), Y.scale(0.076), duplicate(whiteMark));
}

export function walkwayFence(x, ya, yb, n) {
  let edge = new M(0x222b26, 0.286);
  for (let k = 0; k < n; k++) {
    let y = ya + ((yb - ya) * k) / n,
      d = (yb - ya) / n;
    B(x - 0.029, y - 0.028, 0.133, x + 0.031, y + 0.028, 1.266, duplicate(edge));
    for (let z of [0.236, 1.148, 1.207]) {
      B(x - 0.017, y, z, x + 0.017, y + d, z + 0.038, duplicate(edge));
    }
    for (let i = 1; i < 21; i++) {
      let t = y + (i * d) / 21;
      if (y > 81 && y < 171) {
        B(x - 0.007, t - 0.007, 0.244, x + 0.008, t + 0.008, 1.223, duplicate(edge));
      } else {
        face(new V(x, t, 0.248), Y.scale(0.019), Z.scale(0.976), duplicate(edge));
      }
    }
  }
}

export function walkwayBuild() {
  pictureWall();
  brickPath();
  group('Back Campus / approach and shaded perimeter');
  northWalk();
  let seams = new Dice(51483);
  for (let i = 0; i < 31; i++) {
    let a = 530.073 + i * 0.1854,
      b = a + 0.178;
    let bottom = (x) => {
      return line(x) + walkwayHalf(x) + 0.003;
    };
    let y = (x, j) => {
      return bottom(x) + (126.86 - bottom(x)) * (j / 18);
    };
    for (let j = 0; j < 18; j++) {
      let c = [
        new V(a, y(a, j), 0.145),
        new V(b, y(b, j), 0.145),
        new V(b, y(b, j + 1) - 0.007, 0.145),
        new V(a, y(a, j + 1) - 0.007, 0.145),
      ];
      sett(c, seams);
    }
  }
  B(530.068, 121.916, 0.062, 535.819, 126.86, 0.128, new M(0x625851));
  slabs(540.871, 542.423, 117.392, 118.996, 0.146, 0.244, 0.171, 0xaea294);
  B(532.751, 122.861, -0.112, 545.808, 147.942, 0.121, new M(0x41502f, -0.693));
  B(544.069, 23.266, -0.042, 684.474, 226.061, 0.118, new M(0x324a24, -0.693));
  B(528.851, 142.561, 0.03, 545.817, 220.303, 0.131, new M(0x3e502a, -0.693));
  B(548.964, 23.027, 0.037, 557.17, 220.251, 0.13, new M(0x354b2f, -0.693));
  for (let y = 96; y < 206; y += 8) {
    campusLawn(548.968, 556.91, y, y + 8, 0.139);
  }
  campusLawn(542.43, 545.765, 117.375, 118.858, 0.139);
  campusLawn(538.074, 540.858, 117.401, 118.864, 0.139);
  campusLawn(535.849, 545.723, 122.38, 130.85, 0.139);
  for (let i = 0; i < 4; i++) {
    bikeRing(532.713 + i * 0.731, 124.077, 0.151, 1.57, false);
  }
  for (let x of [490.195, 502.613, 515.88, 530.872]) {
    postLamp(x, line(x) + 2.041);
  }
  for (let y of [96.081, 112.75]) {
    postLamp(549.152, y);
  }
  for (let y of [129.143, 146.45, 163.272, 181.137, 198.988]) {
    lawnLight(549.152, y);
  }
  lawnLight(550.252, 118.237);
  for (let y of [103.315, 120.494, 133.562, 152.091, 167.731, 193.632]) {
    parkBench(y);
  }
  fieldHydrant();
  emergency();
  fieldBench();
  group('Back Campus / two field hockey pitches');
  walkwayPitch(588.663, 150.871);
  walkwayPitch(651.694, 150.871);
  walkwayFence(557.069, 98.933, 209.671, 49);
  for (let y of [99.151, 206.342]) {
    place(new V(683.326, y, 0), Y.clone(), () => {
      walkwayFence(0, 0, 126.251, 58);
    });
  }
  B(556.99, 98.86, 0.096, 683.419, 209.723, 0.132, new M(0x386c4f, -0.693));
  for (let x of [557.388, 619.977, 682.839]) {
    for (let y of [98.621, 207.372]) {
      pole(x, y, 0.13, 15.914, 0.151, new M(0x737478, 0.286), 9);
      for (let j = 0; j < 6; j++) {
        let q = x - 1.174 + j * 0.428;
        B(q, y - 0.143, 15.426, q + 0.415, y + 0.161, 15.781, new M(0x3a3835));
        B(q + 0.016, y - 0.176, 15.437, q + 0.4, y + 0.174, 15.764, new M(0xbab8ac));
      }
    }
  }
}
