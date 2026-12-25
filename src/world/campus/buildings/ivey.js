import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { Dice, place, Wall, label } from './design.js';
import { box, rod, tile, cream, red, B, quad as _quad, PI, steel } from '../core/geometry.js';
import { M, block, group, scene } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { soffit } from './college.js';
import { oval } from '../core/shapes.js';
import { axis } from '../../../simulation/campus/plan.js';
import { library as _library } from './heritage-willcocks.js';

// Willcocks courtyard. In winter clip 13 the white canopies are clearly
// separated by sky and the library windows reveal a stair below the sill.
export const whitecoat = 0xd0c9c1;

// Willcocks courtyard. In winter clip 13 the white canopies are clearly
// separated by sky and the library windows reveal a stair below the sill.
export const iveySill = 0xc1b8ac;

// Willcocks courtyard. In winter clip 13 the white canopies are clearly
// separated by sky and the library windows reveal a stair below the sill.
export const brown = 0x67433b;

// Willcocks courtyard. In winter clip 13 the white canopies are clearly
// separated by sky and the library windows reveal a stair below the sill.
export const iveyCedar = 0x804e2c;

export function iveyBench(center, length, width, cross = false) {
  let u = (cross ? Y : X).clone();
  let side = Z.cross(u);
  let n = Math.trunc(Math.round((cross ? length : width) / 0.088));
  let w = (cross ? length : width) / n,
    span = cross ? width : length;
  let rng = new Dice((center.x * 1729) >>> 0);
  for (let k = 0; k < n; ++k) {
    let a = center.add(side.scale(w * (k - n * 0.5) + 0.0025));
    let b = a.add(side.scale(w - 0.006));
    let c = rng.pick([0x764e32, 0x64402e, 0x6a4b36, 0x6d4c39, 0x644637, 0x734f38, 0x634331]);
    box(a.sub(u.scale(span * 0.5)).add(Z.scale(0.331)), b.add(u.scale(span * 0.5)).add(Z.scale(0.441)), new M(c));
    for (let j of [-1, 1]) {
      let p = a
        .add(b)
        .scale(0.5)
        .add(u.scale(j * (span * 0.5 - 0.176)))
        .add(Z.scale(0.441));
      rod(p.clone(), p.add(Z.scale(0.0023)), 0.0047, new M(0x898079, 0.47), 5);
    }
  }
  box(
    center.sub(u.scale(span * 0.45)).sub(side.scale(w * n * 0.316)),
    center
      .add(u.scale(span * 0.45))
      .add(side.scale(w * n * 0.316))
      .add(Z.scale(0.329)),
    tile('grit', 2.777, 0xafa497),
  );
  box(
    center
      .sub(u.scale(span * 0.47))
      .sub(side.scale(w * n * 0.353))
      .add(Z.scale(0.305)),
    center
      .add(u.scale(span * 0.47))
      .add(side.scale(w * n * 0.353))
      .add(Z.scale(0.33)),
    new M(0x413733, 0.21),
  );
  block(center.x - length * 0.494, center.y - width * 0.494, center.x + length * 0.494, center.y + width * 0.494);
}

export function timber(f, x, z, w, d, count) {
  let rng = new Dice(((x + 40) * 507) >>> 0);
  for (let j = 0; j < count; j++) {
    let left = x + w * (j - count * 0.5) + 0.008,
      right = left + w - 0.014;
    let leaf = j % 2;
    let slit = leaf ? left + 0.151 : right - 0.243;
    f.part(left, right, d - 0.025, d + 0.051, z, z + 0.227, new M(iveyCedar));
    f.part(left, right, d - 0.025, d + 0.051, z + 1.84, z + 2.431, new M(iveyCedar));
    f.part(left, slit, d - 0.025, d + 0.051, z + 0.226, z + 1.84, new M(iveyCedar));
    f.part(slit + 0.091, right, d - 0.025, d + 0.051, z + 0.226, z + 1.84, new M(iveyCedar));
    f.glass(slit, slit + 0.091, d + 0.008, z + 0.215, z + 1.85, 1, 0.012, 0x3d3432);
    for (let k = 0; k < 109; k++) {
      let pos = rng.sample(left + 0.004, right - 0.004);
      if (pos > slit - 0.01 && pos < slit + 0.098) {
        continue;
      }
      let b = rng.sample(0, 2.11);
      f.panel(
        pos,
        pos + rng.sample(0.0018, 0.009),
        d - 0.027,
        z + b,
        z + Math.min(2.405, b + rng.sample(0.158, 0.773)),
        new M(rng.tint(iveyCedar, 0.146)),
      );
    }
    let handle = leaf ? left + 0.064 : right - 0.064;
    for (let h of [0.949, 1.461]) {
      f.line(handle, d - 0.026, z + h, handle, d - 0.13, z + h, 0.016, new M(0x756853, 0.67));
    }
    f.line(handle, d - 0.126, z + 0.901, handle, d - 0.126, z + 1.524, 0.017, new M(0xb08c5d, 0.58));
    f.part(left, right, d - 0.039, d + 0.044, z, z + 0.04, new M(0x8e8782, 0.481));
    f.part(right - 0.004, right + 0.009, d - 0.031, d + 0.026, z, z + 2.446, new M(0x382b24));
  }
}

export function thirty() {
  group('30 Willcocks / timber vestibule and concrete return');
  place(new V(231.812, 11.988, 0), Y.clone(), () => {
    let f = new Wall(0, 1);
    f.part(0, 6.284, -0.026, 2.291, 2.718, 3.819, tile('grit', 2.146, 0xd5c9bf));
    f.part(0, 6.281, 0.591, 2.15, 0.149, 0.223, new M(0xb2aaa0));
    f.part(0, 6.281, -0.072, 2.15, 5.733, 6.311, tile('grit', 2.413, 0xb9b2a8));
    f.glass(0.008, 6.277, 0.136, 3.818, 5.727, 5, 0.055, 0x332e2a);
    f.glass(0, 0.625, 0.564, 0.218, 2.717, 1, 0.057, 0x342d2a);
    timber(f, 1.565, 0.215, 0.922, 0.568, 2);
    f.glass(2.507, 5.728, 0.568, 0.221, 2.718, 4, 0.047, 0x3c352f);
    f.text('30', 2.891, 0.539, 2.348, 0.392, 0.239, 0.006, new M(cream));
    f.part(5.728, 6.271, 0.116, 1.923, 0.133, 3.263, tile('grit', 1.84, 0x968d87));
    for (let d of [1.239, 1.862]) {
      soffit(f.p(3.502, d, 2.653), 0.512, 0.493, 0xffe0b4, 2.38);
      soffit(f.p(2.881, d, 5.674), 1.337, 0.293, 0xffd798, 2.67);
    }
    f.part(0.044, 5.728, 2.251, 2.313, 0.23, 2.718, new M(0x996a4a));
    f.part(3.262, 5.428, 0.687, 0.719, 0.384, 1.013, new M(0x948e87));
    for (let j = 0; j < 6; j++) {
      f.part(j * 1.047, j * 1.047 + 0.012, -0.032, 0.196, 2.717, 3.819, new M(0x918984));
    }
  });
  let f = new Wall(11.977, 1);
  f.part(230, 231.845, 0, 0.227, 2.719, 3.822, tile('grit', 1.818, 0xd4c7b7));
  f.glass(230.04, 231.363, 0.04, 0.222, 2.719, 1, 0.062, 0x292826);
  f.glass(230.04, 231.79, 0.016, 3.821, 5.745, 1, 0.063, 0x302c2a);
  f.part(230, 231.85, 0.008, 0.452, 5.737, 6.305, tile('grit', 1.93, 0xc1b7ac));
  f.part(230.05, 233.85, -0.366, 6.627, 0.121, 0.221, tile('bed', 3.24, 0xb8b0a6));
  f.part(230.02, 232.378, -0.277, 6.417, 2.718, 2.835, tile('grit', 1.81, 0xa79486));
  f.part(231.869, 232.168, 5.837, 6.237, 0.189, 3.486, new M(0x938f85));
  f.part(231.91, 232.15, 5.791, 5.84, 1.314, 1.733, new M(0xdfddd0));
  f.text('NO', 232.038, 5.787, 1.622, 0.101, 0.064, 0.01, new M(red));
  f.text('SMOKING', 232.038, 5.787, 1.515, 0.212, 0.036, 0.006, new M(red));
  f.part(231.863, 232.263, 0.121, 5.914, 2.703, 2.773, new M(0xa49b95));
  oval(new V(231.885, 13.74, 2.631), new V(0.152, 0.152, 0.123), new M(0xffda96, 2.683), 10, 5, 0.57);
  block(230.047, 11.729, 231.89, 18.28);
  block(259.713, 17.394, 261.412, 17.993);
  block(260.808, 17.693, 261.462, 20.654);
}

export function canopy(x, y, top, first) {
  iveyBench(new V(x, y, 0.147), 1.974, 3.102, true);
  let mat = new M(0xdcd7d1, -0.694);
  B(x - 0.156, y - 1.105, 0.392, x + 0.156, y + 1.105, top - 0.03, mat);
  B(x - 0.157, y - 1.11, top - 0.067, x + 0.157, y + 1.11, top - 0.011, new M(0x777272));
  B(x - 1.776, y - 1.731, top - 0.012, x + 1.776, y + 2.051, top + 0.111, new M(0xe0d9d1));
  B(x - 1.812, y - 1.778, top + 0.111, x + 1.81, y + 2.088, top + 0.177, new M(0x827c77, 0.359));
  B(x - 1.812, y - 1.778, top + 0.177, x + 1.81, y + 2.088, top + 0.206, new M(0xbdb8b5, 0.294));
  for (let h of [0.667, 1.833, 2.858]) {
    for (let t of [-0.706, 0.815]) {
      rod(new V(x + 0.154, y + t, h), new V(x + 0.158, y + t, h), 0.012, new M(0x999490), 7);
    }
  }
  let firstVertex = scene.v.length;
  label('NEW COLLEGE', new V(0, 0, 0), X.clone(), 1.986, 0.171, 0.008, new M(0x847c78));
  for (let j = firstVertex; j < scene.v.length; j++) {
    let remap = (a) => {
      return new V(-a.y, -a.z, a.x);
    };
    scene.v[j].p = new V(x + 0.158, y - 0.863, 1.942).add(remap(scene.v[j].p.clone()));
    scene.v[j].n = remap(scene.v[j].n.clone());
  }
  if (first) {
    for (let s of [-1, 1]) {
      let p = new V(x + 1.431, y + s * 0.981, 0.147);
      box(p.sub(new V(0.077, 0.324, 0)), p.add(new V(0.077, 0.324, 0.004)), new M(0x636362));
      for (let i = 0; i < 18; i++) {
        box(
          p.add(new V(-0.038, -0.299 + 0.033 * i, 0.004)),
          p.add(new V(0.038, -0.274 + 0.033 * i, 0.008)),
          new M(i % 2 ? 0xf5ccb0 : 0x969fb4, 1.692),
        );
      }
    }
  }
}

export function courtyard() {
  group('New College / stone setts, canopy benches and tree');
  let rng = new Dice(19231);
  B(226, 9.274, 0.068, 261, 26.652, 0.13, new M(0x696460));
  for (let i = 0; i < 167; i++) {
    let w = 35 / 167,
      x = 226 + i * w;
    if (x < 230.44) {
      continue;
    }
    let limit = x < 232 ? 11.983 : x < 246.977 ? 18.18 : 23.81;
    for (let t = i % 2 ? -0.225 : 0; t + 0.019 < limit - 9.62; t += 0.45) {
      let a = x + 0.003,
        b = x + w - 0.003;
      let at = (u) => {
        return axis(u) + 9.62;
      };
      let ya = at(a) + Math.max(t, 0) + 0.0026,
        yb = at(b) + Math.max(t, 0) + 0.0026;
      let ha = Math.min(at(a) + t + 0.447, limit),
        hb = Math.min(at(b) + t + 0.447, limit);
      if (ya > ha - 0.006 || yb > hb - 0.006) {
        continue;
      }
      let z = 0.145 + rng.sample(-0.0014, 0.0013);
      let l = new V(a, ya, z),
        r = new V(b, yb, z),
        c = new V(b, hb, z),
        d = new V(a, ha, z);
      let m = new M(rng.tint(0x9d9a98, 0.079), 0.0214);
      _quad(l.clone(), r.clone(), c.clone(), d.clone(), m);
      for (let [q, p] of [
        [l, r],
        [r, c],
        [c, d],
        [d, l],
      ]) {
        _quad(q.clone(), p.clone(), p.sub(Z.scale(0.016)), q.sub(Z.scale(0.016)), new M(0x8a8682));
      }
    }
  }
  canopy(236.981, 12.952, 3.576, false);
  canopy(247.563, 13.29, 3.614, false);
  canopy(253.47, 13.273, 3.67, true);
  iveyBench(new V(239.07, 17.511, 0.147), 4.337, 0.522);
  iveyBench(new V(250.23, 20.759, 0.149), 4.63, 0.463);
  iveyBench(new V(259.552, 21.135, 0.146), 1.462, 0.471);
  let center = new V(241.6, 12.317, 0.145);
  let at = (i, s, z) => {
    let a = (i * 2 * PI) / 54;
    return center.add(new V(Math.cos(a) * 2.621, Math.sin(a) * 1.871, 0).scale(s)).add(Z.scale(z));
  };
  for (let i = 0; i < 54; i++) {
    let m = tile('grit', 1.129, rng.tint(0xc7c0ba, 0.061));
    _quad(at(i, 1, -0.032), at(i + 1, 1, -0.032), at(i + 1, 1, 0.132), at(i, 1, 0.132), m);
    _quad(at(i, 1, 0.132), at(i + 1, 1, 0.132), at(i + 1, 0.928, 0.132), at(i, 0.928, 0.132), m);
    _quad(at(i, 0.928, 0.132), at(i + 1, 0.928, 0.132), at(i + 1, 0.928, 0.051), at(i, 0.928, 0.051), m);
    _quad(
      at(i, 0.928, 0.051),
      at(i + 1, 0.928, 0.051),
      center.add(Z.scale(0.051)),
      center.add(Z.scale(0.051)),
      new M(0x594335, -0.693),
    );
    for (let j = 0; j < 17; j++) {
      let p = at(i, Math.sqrt(rng.sample(0.05, 0.84)), 0.052);
      let a = rng.sample(0, 6.28);
      let d = new V(Math.cos(a), Math.sin(a), 0).scale(rng.sample(0.013, 0.062));
      let w = d.cross(Z).scale(0.39);
      _quad(
        p.sub(w),
        p.add(d),
        p.add(w).add(Z.scale(0.011)),
        p.sub(d),
        new M(rng.pick([0x523b24, 0x6e4e31, 0x836349, 0x6b482f, 0x63513a]), -0.714),
      );
    }
  }
}

export function iveyLibrary() {
  group('20 Willcocks / D.G. Ivey Library');
  let front = new Wall(21.091, 1);
  let rng = new Dice(301783);
  B(231.413, 18.144, 0.142, 247.014, 20.378, 3.278, new M(0x6e493e));
  let run = new Wall(18.126, 1);
  run.bond(231.854, 247.044, 0.146, 3.07, -0.016, 0x663e35, 0.241, 0.076);
  run.part(231.823, 247.112, -0.167, 4.461, 3.068, 3.644, tile('grit', 2.36, 0xbeb0a5));
  for (let j = 0; j < 37; j++) {
    let x = 231.944 + j * 0.408;
    run.part(x, x + 0.126, -0.136, 1.642, 3.636, 5.557, tile('grit', 2.191, rng.tint(0xc2b3a3, 0.085)));
  }
  run.glass(231.921, 247.025, 1.237, 3.58, 5.668, 14, 0.068, 0x4d4542, true);
  run.part(231.756, 247.12, -0.206, 3.184, 5.551, 6.162, tile('grit', 2.24, 0xbdb3a6));
  front.part(247.026, 254.986, -0.721, 6.436, 3.051, 3.69, tile('grit', 1.985, 0xbbb4a9));
  front.part(247.018, 254.987, -0.698, 6.152, 5.553, 6.452, tile('grit', 2.454, 0xbcb5b0));
  front.part(247.019, 247.531, -0.407, 4.301, 0.149, 3.121, tile('grit', 2.176, 0xaaa293));
  front.part(254.312, 256.363, -0.663, 4.311, 0.129, 6.181, tile('grit', 2.601, 0xb9ad9e));
  front.part(246.943, 247.13, -2.911, 0.17, 0.138, 3.161, new M(0x754935));
  place(new V(247.115, 18.149, 0), Y.clone(), () => {
    new Wall(0, 1).bond(0, 2.731, 0.146, 3.1, -0.019, 0x844f42, 0.218, 0.079);
  });
  front.glass(247.515, 254.324, 0, 0.146, 3.067, 7, 0.056, 0x352f2d);
  front.glass(247.019, 254.392, 0.576, 3.681, 5.545, 7, 0.063, 0x413d3b);
  for (let j = 0; j < 15; j++) {
    let x = 247.022 + j * 0.483;
    front.part(x, x + 0.103, -0.361, 0.483, 3.688, 5.577, tile('grit', 1.84, 0xcabcb0));
  }
  front.text('20', 249.933, -0.072, 1.991, 0.416, 0.197, 0.006, new M(0xded7c8));
  front.text('WILLCOCKS', 249.933, -0.076, 1.719, 1.524, 0.167, 0.006, new M(0xe3ded7));
  front.text('STREET', 249.933, -0.074, 1.445, 1.014, 0.172, 0.006, new M(0xe5e2dc));
  front.text('D. G. IVEY', 251.984, -0.077, 1.874, 1.385, 0.201, 0.008, new M(0xe3ded4));
  front.text('LIBRARY', 251.984, -0.074, 1.576, 1.28, 0.211, 0.007, new M(cream));
  for (let j = 0; j < 2; j++) {
    let h = 0.15 + j * 3.456;
    front.part(247.112, 256.04, -0.027, 5.39, h - 0.025, h + 0.031, new M(0x6c6254));
    front.part(247.211, 255.78, 5.103, 5.361, h, h + 3.17, new M(0x9a8a75));
    for (let i = 0; i < 2; i++) {
      soffit(front.p(249 + i * 3.244, 1.831, h + (j ? 1.865 : 2.821)), 1.071, 0.316, 0xffe6b6, 2.826);
    }
    for (let i = 0; i < 6; i++) {
      let x = 248.361 + i * 0.86;
      front.part(x, x + 0.711, 1.691, 2.274, h + 0.709, h + 0.753, new M(0xab7950));
      for (let u of [x + 0.039, x + 0.627]) {
        front.part(u, u + 0.032, 1.709, 2.09, h, h + 0.723, new M(0x44352b));
      }
      front.part(x + 0.086, x + 0.581, 2.273, 2.616, h + 0.413, h + 0.485, new M(0x514138));
      front.part(x + 0.086, x + 0.581, 2.531, 2.616, h + 0.411, h + 0.938, new M(0x664637));
    }
  }
  for (let k = 0; k < 5; k++) {
    let z = 0.384 + k * 0.427;
    front.part(247.916, 252.63, 4.15, 4.999, z, z + 0.033, new M(0x735236));
    for (let x = 247.967; x < 252.6; x += 0.069) {
      front.part(
        x,
        x + rng.sample(0.031, 0.067),
        rng.sample(4.161, 4.216),
        4.521,
        z + 0.028,
        z + rng.sample(0.229, 0.426),
        new M(rng.pick([0x725142, 0x313f53, 0x5e332c, 0xb39c70, 0x8d6941, 0x395053])),
      );
    }
  }
  timber(front, 253.408, 0.18, 1.09, 4.741, 2);
  front.line(248.132, 0.552, 0.268, 250.538, 0.552, 1.448, 0.031, new M(0xaa987a, 0.46));
  front.line(250.537, 0.553, 1.448, 252.533, 0.553, 1.448, 0.033, new M(0xaa987a, 0.46));
  for (let x of [249.512, 250.551, 251.614, 252.483]) {
    front.line(x, 0.557, 0.169, x, 0.557, Math.min(1.448, 0.268 + (x - 248.132) * 0.49), 0.019, new M(steel));
  }
  front.part(256.261, 261.412, 0.893, 5.523, 0.136, 6.526, new M(0x806b5f));
  front.part(256.347, 260.536, -0.66, 3.158, 2.87, 3.845, tile('grit', 2.831, 0xc9c0b6));
  front.part(260.419, 261.58, -0.39, 2.91, 0.135, 6.01, tile('grit', 2.356, 0xb4aaa4));
  front.glass(256.423, 260.379, -0.049, 3.839, 5.719, 3, 0.052, 0x36312e);
  front.part(256.387, 261.543, -0.674, 2.576, 5.711, 6.512, tile('grit', 2.819, 0xaaa398));
  timber(front, 257.615, 0.181, 1.106, 0.621, 2);
  _library(front);
  front.text('20', 257.396, -0.681, 3.361, 1.261, 0.491, 0.034, new M(0x292527));
  front.part(258.822, 260.391, 0.364, 0.994, 0.124, 2.954, tile('grit', 1.97, 0xb9b0a2));
  oval(front.p(257.503, 0.013, 2.716), new V(0.17, 0.17, 0.121), new M(0xffdc9a, 2.74), 10, 5, 0.636);
  front.part(259.21, 259.683, 0.323, 0.41, 1.491, 2.11, new M(0xd9d9d3));
  front.text('NO', 259.439, 0.318, 1.943, 0.218, 0.101, 0.008, new M(0x2d3542));
  front.text('SMOKING', 259.439, 0.316, 1.779, 0.388, 0.066, 0.008, new M(0x2d3542));
  front.part(260.88, 261.368, -0.181, 0.808, 0.154, 2.898, tile('grit', 2.174, 0xada594));
  block(231.728, 18.04, 247.027, 27.3);
  block(247, 20.654, 256.43, 27.621);
  block(258.78, 20.654, 261.462, 27.621);
  block(256.43, 21.193, 258.78, 27.621);
}

export function iveyBands(f, a, b, count, stories, base, total, near) {
  let step = (total - base) / (stories + 0.512);
  let last = base;
  let rng = new Dice((3146 + 191 * a + 148 * b) >>> 0);
  for (let i = 0; i <= stories; i++) {
    let z = base + i * step,
      m = z + step * (i == stories ? 0.516 : 0.604);
    f.part(a, b, 0.012, 0.434, z, m, tile('wine', 2.31, 0xb69a92));
    if (near) {
      f.bond(a, b, z, m, -0.015, 0x805249, 0.221, 0.077);
    }
    f.part(a - 0.022, b + 0.022, -0.064, 0.267, m - 0.031, m + 0.083, new M(0xb4a699));
    f.part(a, b, 0.139, 6.31, z - 0.091, z + 0.123, new M(0x9e9083));
    last = m + 0.086;
    if (i == stories) {
      break;
    }
    for (let k = 0; k < count; k++) {
      let w = (b - a) / count,
        l = a + k * w;
      f.glass(l, l + w, 0.216, m + 0.073, z + step - 0.041, 1, 0.041, 0x3b3837, true);
      if (rng.sample() > 0.23) {
        let drop = rng.sample(0.12, 0.968);
        f.panel(
          l + 0.023,
          l + w - 0.023,
          0.317,
          z + step - 0.065 - drop,
          z + step - 0.061,
          new M(rng.pick([0x74685f, 0x858487, 0xbcaba1, 0xcac0b6, 0x986d59])),
        );
      }
      f.panel(l, l + w, 3.884, m - 0.174, z + step, new M(rng.pick([0x483f36, 0x51493c, 0x594d41, 0x725a49])));
      if (k % 2 == 0) {
        f.part(l, l + 0.057, 0.328, 4.16, m - 0.316, z + step, new M(0x9f9583));
      }
    }
  }
  f.part(a - 0.04, b + 0.04, -0.057, 5.963, last - 0.095, last + 0.047, new M(0xa6a19c, 0.317));
}

export function wings() {
  group('New College / residential ribbons and quad');
  iveyBands(new Wall(17.691, 1), 230.041, 261.427, 19, 3, 6.123, 18.303, true);
  place(new V(230.035, 11.558, 0), Y.clone(), () => {
    iveyBands(new Wall(0, 1), 0, 6.155, 4, 3, 6.197, 18.286, true);
  });
  place(new V(261.445, 17.691, 0), Y.clone(), () => {
    iveyBands(new Wall(0, 1), 0, 17.65, 12, 3, 6.102, 18.346, true);
    let f = new Wall(0, 1);
    for (let i = 0; i < 5; i++) {
      let x = i * 3.53;
      f.col(x, 0.156, 0.149, 6.16, 0.594, 1.57, tile('grit', 1.827, 0xbdb09d), 4);
      f.glass(x + 0.297, x + 3.218, 0.637, 0.213, 2.967, 3, 0.053, 0x342c29);
      f.glass(x + 0.291, x + 3.229, 0.414, 3.742, 5.81, 3, 0.057, 0x423b36);
      f.part(x, x + 3.53, -0.102, 2.761, 2.963, 3.751, tile('grit', 2.53, 0xc6b9ad));
    }
  });
}

export function iveyBuild() {
  thirty();
  courtyard();
  iveyLibrary();
  wings();
}
