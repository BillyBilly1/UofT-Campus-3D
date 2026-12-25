import { tile, PI, quad, rod, B, pole, face } from '../core/geometry.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Dice, place, Wall, slabs } from './design.js';
import { Z, Y } from '../../../simulation/campus/coordinates.js';
import { veranda } from './playhouse-porch.js';
import { auditoriumBuild } from './playhouse-fans.js';

export const creamPaint = 0xdcd4c6;

export const claret = 0x723730;

export const playhouseMortar = 0x985547;

export const slate = 0x4c515c;

export function playhouseSash(f, x, z, h, w, d, r, arch = false) {
  let l = x - w * 0.5,
    b = x + w * 0.5;
  f.part(l - 0.128, b + 0.128, d - 0.187, d + 0.034, z - 0.139, z + 0.021, tile('grit', 2.43, 0xb7a994));
  f.part(l - 0.087, b + 0.087, d - 0.114, d + 0.066, z + h, z + h + 0.174, new M(creamPaint));
  f.panel(l, b, d + 0.007, z, z + h, new M(r.pick([0x392f31, 0x28282b, 0x494342, 0x55463f])));
  f.glass(l, b, d - 0.046, z, z + h, 1, 0.055, creamPaint, z > 6);
  f.part(l + 0.009, b - 0.009, d - 0.122, d - 0.028, z + h * 0.48, z + h * 0.48 + 0.066, new M(0xbbb2a7));
  f.part(x - 0.014, x + 0.014, d - 0.106, d - 0.028, z + 0.071, z + h - 0.061, new M(creamPaint));
  if (arch) {
    let radius = 0.496 * w;
    let hub = f.p(x, d - 0.113, z + h - 0.283);
    for (let i = 0; i < 21; i++) {
      let at = (angle, k) => {
        return hub.add(new V(Math.cos(angle) * k, 0, Math.sin(angle) * k));
      };
      let a = (PI * i) / 21,
        b = (PI * (i + 1)) / 21;
      quad(at(a, radius), at(a, radius + 0.143), at(b, radius + 0.143), at(b, radius), new M(creamPaint));
      quad(hub.clone(), at(a, radius), at(b, radius), hub.clone(), new M(0x2e2a29));
      if (i % 4 == 0) {
        rod(hub.clone(), at(a, radius), 0.013, new M(creamPaint), 5);
      }
    }
  }
}

export function playhouseTrim(f, l, r, top) {
  for (let [z, w, c] of [
    [0.11, 0.09, 0.13],
    [0.22, 0.14, 0.139],
    [0.308, 0.208, 0.084],
    [0.36, 0.312, 0.06],
    [0.41, 0.4, 0.08],
  ]) {
    f.part(l - 0.215, r + 0.215, -w, 0.176, top + z, top + z + c, new M(w < 0.12 ? 0x888278 : creamPaint, 0.121));
  }
  let n = Math.trunc(Math.round((r - l) / 0.39));
  for (let j = 0; j < n; j++) {
    let x = l + ((j + 0.5) * (r - l)) / n;
    f.part(x - 0.056, x + 0.056, -0.19, 0.014, top + 0.031, top + 0.298, new M(0xc6bdb0));
    f.part(x - 0.047, x + 0.047, -0.246, 0.013, top + 0.169, top + 0.276, new M(0xe5ded6));
  }
}

export function wing(f, l, r, top, bays, color, arch = false) {
  let d = new Dice((l * 745 + 1762) >>> 0);
  let step = (r - l) / bays;
  f.part(l, r, 0.032, 1.04, 0.096, top + 0.154, tile('wine', 3.174, color));
  f.part(l, r, -0.114, 0.22, 0.119, 0.867, tile('grit', 2.614, 0x958579));
  f.part(l, r, -0.149, 0.012, 0.837, 0.943, new M(0xac9883));
  let floor = (top - 0.88) * 0.5;
  for (let i = 0; i < bays; i++) {
    let a = l + i * step,
      x = a + step * 0.5;
    for (let j = 0; j < 2; j++) {
      let z = 0.943 + floor * j;
      if (!arch && j == 0) {
        f.bond(a, a + step, z, z + floor, -0.016, color, 0.213, 0.076);
      } else {
        f.panel(a, a + step, 0.017, z, z + floor, tile('wine', 2.79, color));
      }
      playhouseSash(f, x, z + 0.426, floor - 0.956, Math.min(step * 0.442, 1.284), -0.047, d, arch && j == 0);
      f.part(a - 0.013, a + step + 0.013, -0.087, 0.026, z + floor - 0.117, z + floor - 0.056, new M(0x8c5548));
    }
  }
  playhouseTrim(f, l, r, top - 0.102);
}

export function roof(l, r, b, t, z, h, inset) {
  let eave = [new V(l, b, z), new V(r, b, z), new V(r, t, z), new V(l, t, z)];
  let spine = [new V(l + inset, (b + t) * 0.5, h), new V(r - inset, (b + t) * 0.5, h)];
  for (let i = 0; i < 4; i++) {
    let a = eave[i].clone(),
      q = eave[(i + 1) % 4].clone(),
      u = spine[+(i == 1 || i == 2)].clone(),
      v = spine[+(i == 0 || i == 1)].clone();
    quad(a.clone(), q.clone(), v.clone(), u.clone(), new M(slate, 0.233));
    rod(a.clone(), u.clone(), 0.052, new M(0x5e6370), 6);
    rod(a.clone(), q.clone(), 0.071, new M(0x9a9388), 7);
  }
  rod(spine[0].clone(), spine[1].clone(), 0.115, new M(0x464d59), 7);
  for (let i = 1; i < 13; i++) {
    let k = i / 13;
    rod(
      eave[0].scale(1 - k).add(spine[0].scale(k)),
      eave[1].scale(1 - k).add(spine[1].scale(k)),
      0.009,
      new M(0x3d414a),
      4,
    );
  }
}

export function playhouseChimney(x, y, z, top) {
  B(x - 0.302, y - 0.387, z, x + 0.301, y + 0.388, top, tile('wine', 2.694, 0x934438));
  for (let i = 0; i < 4; i++) {
    let u = 0.316 + 0.021 * i,
      h = top - 0.244 + 0.113 * i;
    B(x - u, y - u - 0.074, h, x + u, y + u + 0.074, h + 0.078, new M(i == 3 ? 0xb0a192 : 0x803e34));
  }
  for (let i of [-1, 1]) {
    pole(x, y + i * 0.198, top + 0.148, top + 0.356, 0.132, new M(0x8e513d), 10);
  }
}

export function turret() {
  let middle = new V(483.659, 130.634, 0);
  let radius = 2.13;
  let r = new Dice(87155);
  for (let j = 0; j < 10; j++) {
    let a = PI * (0.514 + j * 0.106),
      b = a + PI * 0.106;
    let p = middle.add(new V(Math.cos(a), Math.sin(a), 0).scale(radius)),
      q = middle.add(new V(Math.cos(b), Math.sin(b), 0).scale(radius));
    let w = q.sub(p).len();
    place(p.clone(), q.sub(p).unit(), () => {
      let f = new Wall(0, 1);
      f.part(-0.008, w + 0.009, 0, 0.534, 0.087, 8.829, tile('wine', 2.615, 0x8f4f48));
      for (let z of [1.391, 5.485]) {
        if (j > 0 && j < 9 && j % 2 == 0) {
          playhouseSash(f, w * 0.5, z, 2.213, w - 0.115, -0.009, r);
        }
      }
      for (let z of [0.736, 0.946, 3.951, 4.291, 4.532, 8.232, 8.424, 8.507]) {
        f.part(-0.031, w + 0.032, -0.134, 0.15, z, z + 0.092, new M(creamPaint));
      }
      f.part(-0.064, w + 0.064, -0.264, 0.06, 8.608, 8.821, new M(0xc8bbac));
      f.part(-0.064, w + 0.064, -0.332, 0.06, 8.821, 8.926, new M(creamPaint));
    });
    quad(
      p.add(Z.scale(8.915)),
      q.add(Z.scale(8.915)),
      middle.add(Z.scale(10.113)),
      middle.add(Z.scale(10.113)),
      new M(0x5d676a, 0.321),
    );
  }
}

export function playhouseHall() {
  group('79 St George / Helen Gardiner Phelan Playhouse');
  B(484.28, 127.85, 0.087, 497.121, 141.989, 8.393, tile('wine', 2.736, 0x824035));
  B(497.044, 133.082, 0.084, 532.737, 144.234, 13.593, tile('wine', 3.431, 0xa37163));
  place(new V(483.189, 0, 0), Y.clone(), () => {
    wing(new Wall(0, -1), 126.812, 142.139, 8.278, 5, claret);
  });
  roof(482.835, 497.646, 126.424, 142.405, 8.64, 12.041, 4.61);
  turret();
  veranda();
  for (let x of [485.029, 489.113, 493.897]) {
    let f = new Wall(127.938, 1);
    let r = new Dice(1937302);
    f.part(x - 1.029, x + 1.031, -0.033, 3.686, 8.956, 10.931, new M(0xa89686));
    playhouseSash(f, x, 9.193, 1.446, 1.077, -0.168, r);
    for (let sign of [-1, 1]) {
      let a = f.p(x + sign * 1.126, -0.381, 10.894),
        b = f.p(x, -0.381, 11.774);
      quad(a.clone(), b.clone(), f.p(x, -0.381, 10.894), f.p(x, -0.381, 10.894), new M(creamPaint));
      face(a.clone(), b.sub(a), Y.scale(4.74), new M(slate, 0.237));
      face(a.clone(), b.sub(a), Z.scale(0.119), new M(creamPaint));
    }
  }
  playhouseChimney(483.806, 129.278, 8.26, 13.511);
  playhouseChimney(493.347, 129.117, 8.21, 13.164);
  playhouseChimney(489.219, 139.132, 8.314, 12.972);
  auditoriumBuild();
  place(new V(532.794, 0, 0), Y.clone(), () => {
    let east = new Wall(0, 1);
    wing(east, 126.027, 144.391, 13.108, 5, 0x654336, true);
    east.part(128.714, 132.46, -0.787, -0.079, 0.046, 6.091, new M(0xe0d3bf));
    east.glass(128.743, 132.402, -0.814, 1.417, 5.937, 4, 0.076, 0xd6c8b6, true);
    east.part(128.487, 132.63, -0.986, 0.27, 5.98, 6.151, new M(0xa3a19b));
    east.bond(132.583, 143.628, 0.954, 1.381, -0.079, 0x724232, 0.244, 0.083);
    for (let x of [126.427, 133.561, 143.862]) {
      east.line(x, -0.29, 0.146, x, -0.29, 13.524, 0.079, new M(0x7d7166), 7);
    }
  });
  roof(504.814, 533.112, 125.583, 145.127, 13.582, 17.271, 5.157);
  playhouseChimney(528.156, 130.543, 14.438, 17.869);
  playhouseChimney(507.216, 137.698, 14.247, 17.917);
  B(505.414, 126.721, 0.141, 532.743, 134.316, 12.663, tile('wine', 3.216, 0x985349));
  B(472.179, 126.645, -0.081, 531.564, 151, 0.139, new M(0x54713d, -0.693));
  slabs(472.177, 482.695, 135.218, 136.989, 0.148, 1.722, 1.81, 0xb8ab98);
  block(482.691, 124.328, 497.129, 142.127);
}

export function sgs() {
  group('65 St George / School of Graduate Studies');
  B(483.491, -25.122, 0.152, 501.891, -10.94, 7.399, tile('wine', 2.845, 0x91584b));
  B(501.097, -26.515, 0.151, 509.646, -12.863, 8.067, tile('wine', 2.648, 0x986852));
  place(new V(482.588, 0, 0), Y.clone(), () => {
    wing(new Wall(0, -1), -25.121, -10.897, 7.016, 5, 0x854b40);
  });
  wing(new Wall(-10.831, -1), 482.621, 494.113, 7.031, 4, 0x894c41);
  roof(482.257, 501.866, -25.399, -10.516, 7.4, 11.579, 5.417);
  playhouseChimney(483.286, -14.031, 6.745, 11.029);
  playhouseChimney(495.647, -24.17, 6.795, 11.059);
  let f = new Wall(0, -1);
  place(new V(480.312, 0, 0), Y.clone(), () => {
    wing(f, -25.169, -17.041, 7.397, 3, 0x77403c);
    f.part(-25.141, -17.051, 0.886, 2.763, 0.142, 7.664, tile('wine', 3.231, 0x743832));
    f.part(-19.084, -17.112, -0.311, 0.091, 0.914, 3.944, new M(0x5f4037));
    f.panel(-18.876, -17.345, -0.335, 1.073, 3.671, new M(0x30272a));
    f.text('65', -18.105, -0.362, 3.051, 0.289, 0.193, 0.015, new M(0xc9aa79));
    for (let j = 0; j < 6; j++) {
      f.part(-19.422, -16.892, -2.304 + j * 0.315, 0.158, 0.195, 0.335 + j * 0.142, new M(0x9b8b7b));
    }
    let peak = f.p(-21.149, -0.156, 9.539);
    for (let side of [-1, 1]) {
      let a = f.p(-21.149 + 4.196 * side, -0.156, 7.685);
      quad(
        a.clone(),
        peak.clone(),
        f.p(-21.149, -0.156, 7.685),
        f.p(-21.149, -0.156, 7.685),
        tile('wine', 2.613, 0x873f3b),
      );
      face(a.clone(), peak.sub(a), Y.scale(-4.652), new M(0x524d52, 0.24));
      face(a.clone(), peak.sub(a), Z.scale(0.143), new M(creamPaint));
    }
  });
  B(479.698, -36.211, 0.057, 512.094, -10.809, 0.201, new M(0x516b3e, -0.693));
  block(479.986, -25.274, 509.515, -10.779);
}

export function playhouseBuild() {
  playhouseHall();
  sgs();
}
