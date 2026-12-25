import { tile, rod, B, pole, quad, PI } from '../core/geometry.js';
import { Dice, label, place, Wall, slabs, hedge } from './design.js';
import { M, group } from '../../../engine/geometry/context.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { glazing, upperPane, shopPane } from './interiors.js';
import { Front } from './context-skin.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { cycle, parking } from '../../../simulation/campus/context-traffic.js';
import { campusLawn } from '../landscape/turf.js';
import { axis } from '../../../simulation/campus/plan.js';

export const labsBronze = 0x3d3f3d;

export const handrail = 0x363635;

export const story = 3.614;

export const labsPlinth = 0.685;

export const doorY = 144.505;

export function labsConcrete() {
  return tile('grit', 2.2, 0xafa79c);
}

export function labsBrick() {
  return tile('wine', 3.1, 0x9c8981);
}

export function fenestration(w, base, height, range, key) {
  let W = w.width;
  let rng = new Dice(((Math.imul(key, 56731) >>> 0) + 0x839ee1) >>> 0);
  let aluminum = new M(0x625f5a, 0.316),
    frame = new M(0x383939, 0.297),
    cement = labsConcrete();
  if (W < 1.75 || base > height - 1.16) {
    return;
  }
  let service = w.o.x > 440 && w.o.y > 141 && w.o.y < 149 && Math.abs(w.n.y) > 0.9;
  let deep = range < 76;
  w.ledge(0, W, height - 0.221, height + 0.17, -0.021, 0.279, duplicate(cement));
  w.ledge(0, W, height + 0.158, height + 0.235, -0.354, 0.31, new M(0x736d68, 0.237));
  if (base < 0.05) {
    w.ledge(0, W, 0.081, labsPlinth, 0.004, 0.164, duplicate(cement));
  }
  if (service) {
    return;
  }
  let count = Math.max(1, Math.trunc(Math.round(W / 6.171)));
  let step = W / count;
  for (let j = 0; j < 6; j++) {
    let bottom = j * story + labsPlinth,
      top = bottom + story;
    let z = bottom + 0.552,
      h = top - 1.172;
    if (z < base + 0.047 || top > height + 0.237) {
      continue;
    }
    if (!j && w.o.x > 440.01 && w.n.x > 0.83) {
      w.panel(0, W, labsPlinth, top, 0.024, new M(0x534c44, 0.177));
      for (let i = 0; i < 4; i++) {
        let x = i * W * 0.25;
        w.panel(x + 0.033, x + W * 0.25 - 0.037, labsPlinth + 0.067, top - 0.211, 0.055, glazing(upperPane));
        w.ledge(x, x + 0.079, labsPlinth, top, 0.018, 0.142, duplicate(frame));
      }
      continue;
    }
    w.ledge(0.013, W - 0.013, h + 0.118, top + 0.29, 0.012, 0.176, labsBrick());
    w.ledge(0, W, z - 0.229, z - 0.071, 0.004, 0.262, duplicate(cement));
    w.ledge(0, W, h + 0.064, h + 0.166, 0.007, 0.22, new M(0x999188, 0.166));
    for (let i = 0; i < count; i++) {
      let x = i * step;
      let l = x + 0.254,
        r = x + step - 0.254;
      if (i == 0) {
        w.ledge(0.006, l - 0.065, bottom + 0.018, top + 0.017, 0.008, 0.197, duplicate(cement));
      }
      w.ledge(
        r + 0.058,
        x + step + (i + 1 == count ? -0.006 : 0.194),
        bottom + 0.018,
        top + 0.017,
        0.004,
        i % 3 ? 0.181 : 0.228,
        duplicate(cement),
      );
      let n = Math.max(1, Math.trunc(Math.round((r - l) / 1.361)));
      let span = (r - l) / n;
      w.panel(l - 0.072, r + 0.072, z - 0.072, h + 0.078, 0.023, duplicate(frame));
      let transom = h - rng.sample(0.397, 0.435);
      for (let k = 0; k < n; k++) {
        let a = l + k * span,
          b = a + span - 0.053;
        let warm = rng.sample() < 0.163;
        let room = warm ? new M(0xcaad79, -1.342) : new M(0x262b31, 0.139);
        if (deep) {
          w.panel(a, b, z, h, 0.042, duplicate(room));
          if (rng.sample() < 0.73) {
            let curtain = rng.pick([0x88817b, 0xb3aba2, 0x80817c, 0x948a7e, 0x686565]);
            let blind = h - rng.sample(0.134, 1.753);
            w.panel(a, b, blind, h, 0.058, new M(curtain));
            w.panel(a, b, blind, blind + 0.047, 0.063, new M(0x63574c));
          }
          w.panel(a, b, z, h, 0.087, glazing(upperPane));
        } else {
          w.panel(
            a,
            b,
            z,
            h,
            0.068,
            warm ? duplicate(room) : new M(rng.pick([0x364752, 0x465159, 0x424c54, 0x596063]), 0.317),
          );
        }
        if (k) {
          w.panel(a - 0.06, a, z, h, 0.109, duplicate(aluminum));
        }
      }
      w.panel(l - 0.063, r + 0.045, transom - 0.041, transom + 0.039, 0.123, duplicate(frame));
      if (deep) {
        for (let x of [l - 0.046, r + 0.039]) {
          w.ledge(x - 0.041, x + 0.041, z - 0.062, h + 0.066, 0.014, 0.132, duplicate(aluminum));
        }
      }
    }
  }
  if (height > 23.012) {
    let low = 6 * story + labsPlinth + 0.323;
    if (low < base || low + 0.49 >= height) {
      return;
    }
    w.panel(0.186, W - 0.186, low, height - 0.361, 0.061, new M(0x292c30));
    for (let z = low + 0.042; z < height - 0.38; z += 0.153) {
      w.panel(0.193, W - 0.193, z, z + 0.061, 0.106, new M(0x75746e, 0.224));
    }
  }
}

export function stairwell(w) {
  let W = w.width;
  let frame = new M(0x515452, 0.313),
    slab = labsConcrete();
  w.panel(0, W, -0.09, 23.7, -3.145, duplicate(slab));
  w.panel(0, W, 21.565, 23.7, 0.007, labsBrick());
  w.ledge(-0.061, W + 0.067, 23.477, 23.736, -0.294, 0.226, duplicate(slab));
  w.ledge(0.008, W - 0.008, 21.509, 21.753, -0.199, 0.246, duplicate(slab));
  for (let j = 1; j < 6; j++) {
    let z = labsPlinth + story * j;
    let next = j == 5 ? 21.573 : z + story;
    w.ledge(0, W, z - 0.183, z, -3.147, -2.172, new M(0x918e83));
    w.ledge(0, W, z - 0.161, z + 0.043, -0.102, 0.102, duplicate(frame));
    let p = w.at(0.988, z + 0.43, -2.845),
      q = w.at(3.04, z + 0.43, -2.845);
    rod(p.clone(), q.clone(), 0.073, new M(0xe3d3ba, 1.913), 5);
    for (let k = 0; k < 2; k++) {
      let d = k ? -1.687 : -0.603,
        offset = z + k * story * 0.5;
      let dz = (story * 0.5) / 11,
        run = (W - 1.194) / 11;
      let pos = (n) => {
        return k ? 0.597 + (11 - n) * run : 0.597 + n * run;
      };
      for (let t = 0; t < 11; t++) {
        let x = pos(t),
          y = pos(t + 1);
        let h = offset + (t + 1) * dz;
        w.ledge(Math.min(x, y), Math.max(x, y), h - 0.176, h, d - 0.488, d + 0.488, duplicate(slab));
        if (t % 3 == 0) {
          rod(w.at(x, h, d + 0.412), w.at(x, h + 0.844, d + 0.412), 0.016, new M(labsBronze), 4);
        }
      }
      rod(
        w.at(pos(0), offset + 1.01, d + 0.412),
        w.at(pos(11), offset + 1.01 + story * 0.5, d + 0.412),
        0.027,
        new M(labsBronze),
        6,
      );
      let y = k ? 0.041 : W - 0.647,
        top = offset + 0.5 * story;
      w.ledge(y, y + 0.608, top - 0.146, top, -2.21, -0.077, duplicate(slab));
    }
    for (let k = 0; k < 3; k++) {
      w.panel((W * k) / 3, (W * (k + 1)) / 3, z + 0.019, next - 0.047, 0.036, glazing(shopPane));
    }
    w.ledge(0.026, W - 0.026, z + 1.756, z + 1.837, -0.061, 0.114, duplicate(frame));
  }
  for (let k = 0; k <= 3; k++) {
    let x = (k * W) / 3;
    w.ledge(x - 0.048, x + 0.048, 4.078, 21.578, -0.086, 0.119, duplicate(frame));
  }
}

export function labsWing() {
  B(374.471, 138.37, 22.26, 428.913, 151.817, 25.637, labsBrick());
  B(374.293, 138.109, 25.608, 429.118, 152.086, 25.923, new M(0x7f7f7a, 0.218));
  let steel = new M(0x83817b, 0.31);
  let south = new Front(new V(428.92, 138.37, 0), new V(374.461, 138.37, 0));
  for (let j = 0; j < 8; j++) {
    let u = j * 6.654 + 0.771;
    south.panel(u, u + 5.783, 23.27, 25.086, 0.031, new M(0x373738));
    for (let i = 0; i < 10; i++) {
      south.panel(u, u + 5.783, 23.337 + i * 0.173, 23.398 + i * 0.173, 0.076, duplicate(steel));
    }
  }
  for (let i = 0; i < 4; i++) {
    let x = 421.52 - 11.652 * i;
    for (let y of [142.46, 143.64]) {
      pole(x, y, 25.519, 27.589, 0.373, duplicate(steel), 9);
      pole(x, y, 27.46, 27.697, 0.454, duplicate(steel), 9);
    }
  }
}

export function labsEntrance() {
  let left = 441.496,
    front = 445.312,
    porch = 0.936;
  let stone = labsConcrete();
  B(left, 140.347, porch - 0.017, 444.796, 148.665, 3.295, new M(0x343333));
  B(left, 140.246, 3.278, 445.892, 148.753, 3.487, new M(0x9d988d, 0.226));
  B(445.887, 140.251, 3.261, 445.933, 148.749, 3.912, new M(0x2b2f33, 0.274));
  B(441.51, 140.245, 3.272, 445.898, 140.283, 3.895, new M(0x2f3336, 0.274));
  B(441.51, 148.723, 3.272, 445.898, 148.754, 3.895, new M(0x2f3336, 0.274));
  B(441.51, 140.245, 3.862, 445.95, 148.755, 3.942, new M(0x8c8883, 0.279));
  label(
    'Ramsay Wright Zoological Laboratories',
    new V(445.947, doorY, 3.576),
    Y.clone(),
    6.887,
    0.248,
    0.018,
    new M(0xeee9e0),
  );
  place(new V(front, 0, 0), Y.clone(), () => {
    let f = new Wall(0, 1);
    f.doors(doorY, 0.44, porch, 0.98, 2.161, 0xb2b0aa);
    f.glass(doorY - 3.994, doorY - 1.054, 0.429, porch, 3.189, 3, 0.082, 0x888882);
    f.glass(doorY + 1.054, doorY + 3.994, 0.429, porch, 3.189, 3, 0.082, 0x888882);
    for (let y of [140.475, 148.535]) {
      f.part(y - 0.087, y + 0.087, -0.13, 3.702, porch, 3.285, tile('grit', 2.2, 0x9b9488));
      f.part(y - 0.133, y + 0.133, -0.169, 0.077, porch, 3.285, new M(0x837b71, 0.254));
    }
    for (let y of [142.51, 144.53, 146.55]) {
      f.part(y - 0.281, y + 0.281, -0.251, 0.19, 3.235, 3.278, new M(0xffdfa3, 1.812));
    }
  });
  B(left, 139.93, 0.017, 446.624, 148.942, porch, stone);
  for (let i = 0; i < 5; i++) {
    let x = 446.604 + i * 0.356,
      z = porch - 0.1578 * i;
    B(x, 142.229, 0.108, x + 0.368, 146.778, z, stone);
    B(x + 0.31, 142.244, z - 0.018, x + 0.37, 146.757, z + 0.003, new M(0xd2c4ac, 0.251));
  }
  for (let side of [-1, 1]) {
    let y = doorY + side * 2.183;
    for (let step of [0, 2, 4]) {
      let x = 446.872 + step * 0.356,
        z = porch - 0.1578 * step;
      pole(x, y, z - 0.012, z + 0.92, 0.032, new M(handrail, 0.325), 6);
    }
    rod(new V(446.872, y, porch + 0.92), new V(448.296, y, porch + 0.2888), 0.032, new M(handrail), 7);
    rod(new V(446.104, y, porch + 0.92), new V(446.872, y, porch + 0.92), 0.032, new M(handrail), 7);
    rod(new V(448.296, y, porch + 0.2888), new V(448.677, y, porch + 0.2888), 0.032, new M(handrail), 7);
    let a = doorY + side * 2.323,
      b = a + side * 0.286;
    B(446.442, Math.min(a, b), 0.078, 448.419, Math.max(a, b), 1.039, stone);
    B(448.362, Math.min(a, b), 0.126, 451.817, Math.max(a, b), 0.591, stone);
    B(448.36, Math.min(a, b) - 0.021, 0.578, 451.864, Math.max(a, b) + 0.021, 0.654, new M(0xa1998f, 0.21));
    if (side > 0) {
      B(446.598, 147.087, 0.104, 448.437, 148.916, porch, stone);
    }
  }
  let low = 130.377,
    high = 139.946;
  quad(
    new V(444.743, low, 0.147),
    new V(446.608, low, 0.147),
    new V(446.608, high, porch),
    new V(444.743, high, porch),
    tile('sidewalk', 2.1, 0xbfb2ac),
  );
  for (let x of [444.755, 446.597]) {
    quad(new V(x, low, 0.147), new V(x, high, porch), new V(x, high, 0.059), new V(x, low, 0.059), stone);
    for (let i = 0; i < 9; i++) {
      let t = i / 8;
      let z = 0.147 + (porch - 0.147) * t;
      pole(x, low + (high - low) * t, z - 0.02, z + 0.982, 0.027, new M(handrail, 0.286), 6);
    }
    for (let z of [0.349, 0.979]) {
      rod(new V(x, low, 0.147 + z), new V(x, high, porch + z), 0.028, new M(handrail, 0.31), 7);
    }
  }
  B(444.742, 129.164, 0.084, 446.626, 130.394, 0.145, stone);
  slabs(448.396, 452.521, 142.192, 146.807, 0.147, 1.345, 1.508, 0xb9aea8);
  slabs(436.264, 452.519, 127.032, 129.243, 0.145, 1.546, 1.193, 0xb6aca5);
  B(450.21, 139.071, 0.107, 450.33, 139.233, 1.817, new M(0x534d49));
  B(450.295, 138.598, 1.081, 450.464, 139.724, 1.883, new M(0x1a3656));
  label('110', new V(450.47, 139.154, 1.611), Y.clone(), 0.463, 0.252, 0.023, new M(0xebe5cd));
  label('University of Toronto', new V(450.47, 139.154, 1.312), Y.clone(), 0.989, 0.099, 0.017, new M(0xe7dfcd));
}

export function lighting(x, y) {
  let base = new M(0x353434, 0.238);
  pole(x, y, 0.103, 0.782, 0.11, duplicate(base), 8);
  pole(x, y, 0.731, 4.429, 0.062, duplicate(base), 8);
  pole(x, y, 4.338, 4.46, 0.18, duplicate(base), 9);
  pole(x, y, 4.471, 4.943, 0.181, new M(0xf6ddb1, 1.45), 10);
  pole(x, y, 4.94, 5.047, 0.259, duplicate(base), 10);
  rod(new V(x, y, 5.041), new V(x, y, 5.196), 0.268, duplicate(base), 10, 0.046);
}

export function labsForecourt() {
  let edge = 452.515;
  B(406.14, 129.243, -0.068, edge, 192.126, 0.117, new M(0x4c622e, -0.693));
  B(406.14, 192.126, -0.068, edge, 198.751, 0.114, new M(0x4b5d2a, -0.693));
  B(382.572, 105.008, -0.158, 405.052, 133.421, 0.088, new M(0x506730, -0.693));
  B(405.052, 105.008, -0.159, 436.264, 129.496, 0.109, tile('road', 5.7, 0xb9b8b2));
  B(404.852, 105.019, 0.073, 405.191, 127.563, 0.18, tile('curb', 2.35, 0xa1998c));
  B(407.017, 113.499, 0.081, 413.258, 121.735, 0.193, labsConcrete());
  B(407.681, 113.542, 2.785, 413.201, 121.659, 2.968, new M(0x5d5b59, 0.253));
  B(412.873, 117.212, 0.192, 413.009, 119.659, 2.398, new M(0x4e5151, 0.25));
  for (let i = 0; i < 12; i++) {
    B(412.995, 117.326, 0.326 + i * 0.159, 413.035, 119.544, 0.391 + i * 0.159, new M(0x606159));
  }
  for (let y of [113.581, 114.73, 120.205, 121.712]) {
    pole(413.518, y, 0.09, 0.99, 0.071, new M(0xb18b35), 7);
  }
  for (let y of [106.317, 120.777]) {
    for (let i = y > 120 ? 3 : 0; i <= 9; i++) {
      let x = 407.039 + 2.884 * i;
      B(x - 0.046, y, 0.098, x + 0.046, y + 5.072, 0.119, new M(0xb4ad9d));
      if (i < 9) {
        B(x + 0.462, y + 4.752, 0.091, x + 2.423, y + 4.907, 0.237, new M(0x928c83));
      }
    }
  }
  slabs(405.192, 436.264, 127.032, 129.243, 0.145, 1.587, 1.213, 0xb1ada0);
  slabs(447.221, 452.519, 150.689, 153.659, 0.146, 1.377, 1.486, 0xbdb7b1);
  for (let i = 0; i < 8; i++) {
    let x = 447.569 + i * 0.627;
    let tube = new M(0x6a7171, 0.331);
    for (let y of [151.524, 152.736]) {
      pole(x, y, 0.14, 0.964, 0.038, duplicate(tube), 6);
    }
    rod(new V(x, 151.524, 0.961), new V(x, 152.736, 0.961), 0.038, duplicate(tube), 6);
  }
  for (let y of [130.331, 141.345, 147.777, 168.138, 182.471]) {
    lighting(451.515, y);
  }
  let r = new Dice(533174);
  cycle(447.706, 152.107, PI * 0.48, 0x506161);
  cycle(450.804, 152.101, -PI * 0.504, 0x89362d);
  cycle(451.085, 152.121, PI * 0.492, 0x635551);
  for (let y of [134.716, 150.774]) {
    let x = 442.394;
    hedge(new V(x, y, 0.12), new V(x, y + 3.427, 0.12), 0.748, 0.831, r.pick([0x364725, 0x45592b]), 18);
  }
  campusLawn(446.984, edge, 129.355 - axis(446.984), 141.847 - axis(edge), 0.13);
  campusLawn(436.638, 444.282, 129.355 - axis(436.638), 133.389 - axis(444.282), 0.13);
}

export function labsBuild() {
  group('110 St George / Ramsay Wright Laboratories');
  labsWing();
  labsForecourt();
  labsEntrance();
  parking();
}
