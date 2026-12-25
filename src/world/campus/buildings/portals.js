import { M } from '../../../engine/geometry/context.js';
import { B, face, pole, rod } from '../core/geometry.js';
import { duplicate, V, copySign } from '../../../engine/geometry/math.js';
import { X, Z, Y as _Y } from '../../../simulation/campus/coordinates.js';
import { glazing, shopPane, upperPane } from './interiors.js';
import { chrome, southStone, rail, southPale, brass } from './landmarks.js';
import { label } from './design.js';

// Local +Y goes into the building. The facade cutter reserves the full bay.
// A single sheet of glass separates a lit interior from the street.
export function foyer(r, floor, top, depth) {
  let clay = new M(0x94694b, 0.0218),
    light = new M(0xffe7bd, 1.59);
  B(-r, depth, floor, r, depth + 0.12, top, new M(0x877967, -1.42));
  B(-r, -0.1, floor - 0.165, r, depth, floor, new M(0x8e8981, 0.33));
  B(-r, 0, top - 0.081, r, depth, top, new M(0xbfb8a7, -1.42));
  for (let s of [-1, 1]) {
    B(r * s - 0.108, -0.04, floor, r * s + 0.108, depth, top, new M(0x716658));
    B(r * 0.64 * s - 0.171, depth * 0.52, floor, r * 0.64 * s + 0.171, depth * 0.52 + 0.389, top, new M(0xafa698));
  }
  for (let i = -r + 0.58; i < r - 0.5; i += 1.242) {
    B(i - 0.43, depth - 0.146, floor + 0.06, i + 0.43, depth - 0.01, top - 0.591, duplicate(clay));
    B(i - 0.403, depth - 0.164, floor + 1.06, i + 0.403, depth - 0.14, top - 0.756, new M(0x414140));
    for (let y of [depth * 0.34, depth * 0.75]) {
      B(i - 0.362, y, top - 0.124, i + 0.361, y + 0.163, top - 0.071, duplicate(light));
    }
  }
  B(-r * 0.31, depth * 0.585, floor, r * 0.31, depth * 0.761, floor + 0.87, duplicate(clay));
  B(-r * 0.32, depth * 0.574, floor + 0.87, r * 0.32, depth * 0.78, floor + 0.942, new M(0xc4b89e));
  for (let s of [-1, 1]) {
    B(
      s * 0.771 - 0.187,
      depth * 0.67,
      floor + 0.943,
      s * 0.771 + 0.187,
      depth * 0.67 + 0.067,
      floor + 1.264,
      new M(0x262830),
    );
  }
}

export function curtain(x, w, y, floor, head, frame, door, left) {
  let mid = Math.min(head - 0.21, floor + 2.281);
  face(new V(x, y, floor), X.scale(w), Z.scale(head - floor), glazing(shopPane));
  for (let t of [floor, mid, head - 0.076]) {
    B(x, y - 0.061, t, x + w, y + 0.071, t + 0.076, duplicate(frame));
  }
  for (let a of [x, x + w - 0.046]) {
    B(a, y - 0.056, floor, a + 0.046, y + 0.072, head, duplicate(frame));
  }
  if (door) {
    B(x, y - 0.063, floor + 0.07, x + w, y - 0.01, floor + 0.227, duplicate(chrome));
    B(x, y - 0.068, floor + 0.843, x + w, y - 0.02, floor + 0.909, duplicate(frame));
    let a = x + (left ? w - 0.137 : 0.137);
    pole(a, y - 0.17, floor + 0.776, floor + 1.466, 0.019, duplicate(chrome));
    for (let t of [0.808, 1.424]) {
      rod(new V(a, y - 0.17, floor + t), new V(a, y + 0.096, floor + t), 0.018, duplicate(chrome));
    }
  }
}

export function southStair(r, y, count, rise, step, m) {
  for (let k = 0; k < count; k++) {
    let a = y + k * step,
      b = 0.209 + rise * k;
    B(-r, a, 0.041, r, 0.149, b, m);
    B(-r, a - 0.011, b - 0.032, r, a + 0.044, b + 0.002, new M(0x827e72));
    for (let t of [0.067, 0.092]) {
      B(-r, a + t, b, r, a + t + 0.011, b + 0.002, new M(0x625e58));
    }
  }
}

export function collegeEntry(width) {
  let frame = new M(0x403a35, 0.27),
    limestone = new M(0xbdb4a1, 0.0216),
    brick = new M(0xb39a71, 0.0215);
  foyer(width, 0.833, 4.431, 3.815);
  for (let i = -2; i < 2; i++) {
    curtain(i * 1.02, 1.02, -0.195, 0.833, 4.436, duplicate(frame), true, i % 2 == 0);
  }
  for (let j = 0; j < 3; j++) {
    let base = j == 0 ? 0 : 5.343 + (j - 1) * 5.497,
      head = j == 0 ? 5.343 : base + 5.497;
    let a = base + (j ? 0.736 : 0.991),
      b = head - (j ? 1.032 : 0.966);
    let wall = duplicate(j ? brick : limestone);
    let wings = width > 6 ? 2 : 1;
    if (j) {
      B(-width, -0.221, base, width, 1.34, a, duplicate(wall));
      B(-width, 1.21, a, width, 1.381, b, new M(j == 1 ? 0x7a7263 : 0x575249, -1.42));
    }
    B(-width, -0.232, b, width, 1.47, head, duplicate(wall));
    for (let i = -wings; i <= wings; i++) {
      let step = (width - 2.19) / wings;
      let x = i == 0 ? 0 : copySign(2.19 + (Math.abs(i) - 0.5) * step, i);
      let r = i ? step * 0.338 : 1.862;
      let t = i ? step * 0.5 : 2.191;
      if (i == 0 && !j) {
        continue;
      }
      if (!j) {
        B(x - t, -0.311, 0.021, x + t, 0.689, a, duplicate(limestone));
      }
      for (let s of [-1, 1]) {
        B(x + r * s, -0.227, a, x + t * s, 1.267, b, duplicate(wall));
        B(x + r * s - 0.082, -0.357, a, x + r * s + 0.082, 0.255, b, duplicate(limestone));
      }
      face(new V(x - r, 0.069, a), X.scale(2 * r), Z.scale(b - a), glazing(j ? upperPane : shopPane));
      for (let k = 0; k <= 4; k++) {
        let p = x - r + r * k * 0.5;
        B(p - 0.034, -0.017, a, p + 0.034, 0.135, b, duplicate(frame));
      }
      for (let t of [0, 0.23, 0.715, 0.979]) {
        B(x - r, -0.035, a + (b - a) * t, x + r, 0.104, a + (b - a) * t + 0.067, duplicate(frame));
      }
      B(x - r - 0.173, -0.474, a - 0.163, x + r + 0.173, 0.284, a, duplicate(limestone));
      B(x - r - 0.196, -0.396, b, x + r + 0.196, 0.062, b + 0.223, duplicate(southPale));
      B(x - 0.142, -0.468, b - 0.064, x + 0.142, -0.319, b + 0.364, duplicate(limestone));
      if (j && (i + j) % 2) {
        B(x - r, 0.361, b - 0.52 - 0.34 * Math.cos(33 * i), x + r, 0.427, b, new M(0xaea48e));
      }
    }
    B(-width, -0.416, head - 0.195, width, 0.064, head - 0.04, duplicate(southPale));
  }
  for (let s of [-1, 1]) {
    for (let i = 0; i < 2; i++) {
      let x = s * (2.161 + 0.356 * i);
      B(x - 0.165, -0.812, 0.714, x + 0.165, 0.404, 15.716, duplicate(southPale));
      for (let z of [0.733, 4.934, 5.298, 15.233, 15.554]) {
        B(x - 0.219, -0.942, z, x + 0.219, -0.346, z + 0.227, duplicate(southStone));
      }
      for (let z = 5.7; z < 15.2; z += 0.68) {
        B(x - 0.166, -0.822, z, x + 0.166, -0.806, z + 0.017, new M(0x998977));
      }
    }
    rail(new V(s * 2.36, -4.572, 0.192), new V(s * 2.36, -2.514, 0.834), _Y.clone());
    for (let z of [1.55, 1.91, 2.277]) {
      B(s * 2.15 - 0.16, -0.866, z, s * 2.15 + 0.16, -0.81, z + 0.036, duplicate(brass));
    }
  }
  B(-width, -0.44, 16.231, width, 0.709, 16.579, duplicate(limestone));
  B(-width, -0.578, 16.529, width, 0.709, 16.663, duplicate(frame));
  B(-3.012, -1.1, 4.397, 3.012, -0.169, 5.322, duplicate(southStone));
  B(-3.184, -1.275, 5.196, 3.184, -0.334, 5.433, duplicate(southPale));
  label('KOFFLER STUDENT SERVICES CENTRE', new V(0, -1.117, 4.816), X.clone(), 5.422, 0.185, 0.025, new M(0x363635));
  southStair(3.05, -4.522, 5, 0.156, 0.388, duplicate(limestone));
}
