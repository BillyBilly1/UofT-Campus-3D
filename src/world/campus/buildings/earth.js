import { receivingDeck } from '../streets/junctions.js';
import { Wall, Dice, rosette, slabs, place } from './design.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { soffit, stand } from './college.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { rod, steel, quad, box, tile, B, pole, black, iron2, red, cream, white, face, PI } from '../core/geometry.js';
import { V, clamp } from '../../../engine/geometry/math.js';
import { receiving as _receiving } from './heritage-willcocks.js';
import { axis as _axis } from '../../../simulation/campus/plan.js';
import { receivingFloor } from '../../../simulation/campus/stair-height.js';
import { glazing, upperPane } from './interiors.js';
import { granite } from './residence.js';
import { clubTurned } from './faculty.js';

export const violet = 0x997576;

export const sienna = 0xa45845;

export const travertine = 0xcfbda3;

export const alum = 0xa3a098;

export const dock = new Wall(-16.48, -1);

export const labs = new Wall(-15.581, -1);

export function blockwork(f, l, r, z, top, color, w, height, running = true, base = 0) {
  let rng = new Dice((l * 691 + z * 31) >>> 0);
  let n = Math.max(1, Math.trunc(Math.round((top - z) / height)));
  let dz = (top - z) / n;
  w = (r - l) / Math.max(1, Math.trunc(Math.round((r - l) / w)));
  f.part(l, r, base + 0.018, base + 0.275, z, top, new M(blendColour(color, 0x473a31, 0.36)));
  for (let i = 0; i < n; i++) {
    let b = z + i * dz;
    for (let x = l - (i & 1 && running ? w * 0.5 : 0); x < r - 0.01; x += w) {
      let a = Math.max(l, x) + 0.0046,
        c = Math.min(r, x + w) - 0.0046;
      if (c <= a) {
        continue;
      }
      f.part(
        a,
        c,
        base + rng.sample(-0.0017, 0.003),
        base + 0.025,
        b + 0.0045,
        b + dz - 0.0045,
        new M(rng.tint(color, 0.065), 0.039),
      );
    }
  }
}

export function treatment(f, a, b, z, top, upper, rng, d = 0) {
  f.glass(a, b, d + 0.17, z, top, 1, upper ? 0.048 : 0.061, upper ? 0x625754 : alum, upper);
  f.part(a - 0.022, b + 0.022, d - 0.061, d + 0.224, z - 0.058, z + 0.013, new M(0x847675, 0.368));
  f.part(a - 0.006, b + 0.006, d - 0.028, d + 0.174, top, top + 0.078, new M(0x918885, 0.201));
  f.part(a + 0.013, b - 0.013, d + 0.113, d + 0.17, z + 0.09, z + 0.122, new M(0xa4a19a, 0.32));
  let shadeTop = upper ? top - 0.27 : top;
  if (upper) {
    f.part(a, b, d + 0.12, d + 0.231, shadeTop, shadeTop + 0.065, new M(0x706355, 0.417));
    if (rng.sample() > 0.17) {
      let pull = (top - z) * (rng.sample() > 0.72 ? rng.sample(0.09, 0.93) : rng.sample(0.02, 0.26));
      let hue = rng.pick([0xafa99c, 0x968c7e, 0x928777]);
      f.panel(a + 0.024, b - 0.023, d + 0.32, top - pull, top, new M(hue));
      f.part(a + 0.018, b - 0.018, d + 0.281, d + 0.321, top - pull - 0.042, top - pull, new M(0xb6ab91, 0.21));
    }
  } else {
    let c = rng.pick([0x365654, 0x47635d, 0x3b5c55, 0x53746b]);
    let h = z + rng.sample(0.021, 0.228);
    f.panel(a + 0.044, b - 0.044, d + 0.311, h, top, new M(c));
    for (let t = h; t < top; t += 0.057) {
      f.panel(a + 0.043, b - 0.043, d + 0.307, t, t + 0.006, new M(blendColour(c, 0x273238, 0.44)));
    }
    f.part(a, b, d + 0.294, d + 0.32, h, h + 0.029, new M(0xb6b3a9));
  }
  f.part(a, b, d + 3.51, d + 3.67, z - 0.309, top + 0.231, new M(rng.pick([0x353536, 0x393f43, 0x4e4843, 0x2e363b])));
  for (let x of [a, b]) {
    f.part(x - 0.024, x + 0.024, d + 0.25, d + 3.621, z - 0.213, top + 0.111, new M(0x686360));
  }
  if (upper && rng.sample() < 0.22) {
    soffit(f.p((a + b) * 0.5, d + 1.76, top - 0.115), 1.26, 0.115, 0xffe5ba, 1.731);
  }
}

export function cart(q, c) {
  for (let s of [-1, 1]) {
    let hub = q
      .add(X.scale(s * 0.273))
      .add(Y.scale(0.231))
      .add(Z.scale(0.121));
    rod(hub.sub(X.scale(0.024)), hub.add(X.scale(0.026)), 0.119, new M(0x242325), 12);
    rod(hub.sub(X.scale(0.028)), hub.add(X.scale(0.029)), 0.041, new M(steel, 0.31), 8);
  }
  for (let i = 0; i < 4; i++) {
    let d = new V(i == 1 ? 1 : i == 3 ? -1 : 0, i == 0 ? 1 : i == 2 ? -1 : 0, 0),
      u = d.cross(Z);
    let low = q.add(d.scale(0.228)).add(Z.scale(0.081)),
      high = q.add(d.scale(0.309)).add(Z.scale(0.938));
    quad(
      low.sub(u.scale(0.228)),
      low.add(u.scale(0.228)),
      high.add(u.scale(0.309)),
      high.sub(u.scale(0.309)),
      new M(c),
    );
  }
  box(q.add(new V(-0.332, -0.328, 0.918)), q.add(new V(0.332, 0.328, 0.968)), new M(blendColour(c, 0x100f14, 0.31)));
  box(q.add(new V(-0.318, -0.318, 0.967)), q.add(new V(0.318, 0.318, 1.016)), new M(c));
  box(q.add(new V(-0.134, -0.345, 0.938)), q.add(new V(0.134, -0.327, 0.955)), new M(0x1f2323));
  box(q.add(new V(-0.116, 0.291, 0.58)), q.add(new V(0.116, 0.304, 0.69)), new M(0xbdb8aa));
  rod(q.add(new V(-0.314, 0.33, 0.94)), q.add(new V(0.314, 0.33, 0.94)), 0.029, new M(c));
}

export function earthReceiving() {
  group('33 Willcocks / receiving, threshold and clearance bar');
  let f = dock;
  _receiving(f);
  receivingDeck(
    new V(224, -10.322, 0.144),
    new V(235.3, -10.322, 0.144),
    new V(235.3, _axis(235.3) - 9.62, 0.138),
    new V(224, _axis(224) - 9.62, 0.138),
    tile('road', 3.18, 0xd3c6b9),
  );
  for (let x of [224, 235.3]) {
    let s = x < 230 ? -1 : 1;
    B(x, -16.46, 0.119, x + 0.175 * s, -9.164, 0.264, tile('curb', 1.71, 0x8f8886));
    B(x + 0.16 * s, -16.55, 0.135, x + 1.23 * s, -10.661, 0.124, tile('bed', 1.241, 0x5c5143));
  }
  for (let x of [225.051, 234.936]) {
    f.part(x - 0.908, x + 0.956, 0.032, 14.332, 0.126, 3.776, tile('wine', 2.3, 0xb49381));
    pole(x + (x < 230 ? 1.085 : -1.031), -16.69, 0.144, 1.183, 0.095, new M(0xf0b727, 0.145), 12);
  }
  f.part(224, 235.8, 0.012, 17.23, 3.781, 4.298, tile('grit', 3.42, 0x908881));
  f.part(225.91, 234.021, -0.039, 0.513, 3.738, 3.914, new M(0xcac4b7, 0.276));
  f.part(223.205, 224.14, 0.131, 15.612, 0.133, 15.775, tile('wine', 2.671, 0xc7bbb6));
  f.part(223.204, 247.33, 0.169, 3.252, 16.26, 17.49, tile('wine', 2.762, 0xdeb8aa));
  f.part(223.204, 247.33, 3.321, 17.011, 4.08, 17.483, tile('wine', 3.21, 0xe4c6b7));
  f.part(223.204, 247.33, -0.12, 16.993, 17.491, 17.73, new M(0x866b5d));
  f.part(236, 247.317, 0.231, 6.218, 0.098, 4.37, new M(0x947171));
  blockwork(f, 223.204, 225.995, 0.138, 3.92, violet, 1.15, 0.391, false);
  blockwork(f, 233.98, 247.324, 0.139, 3.92, violet, 1.207, 0.391, false);
  blockwork(f, 223.205, 247.33, 3.92, 4.711, violet, 1.212, 0.391, false);
  f.part(235.256, 236.538, 0.132, 14.229, 0.14, 4.081, tile('wine', 2.96, 0xceac99));
  for (let x of [226.23, 229.9, 233.58]) {
    for (let depth of [4.68, 9.9]) {
      f.col(x, depth, 0.131, 3.81, 0.413, 0.43, new M(0xafa18d), 4);
      soffit(f.p(x, depth - 1.64, 3.683), 1.116, 0.235, 0xffe7c0, 2.62);
    }
  }
  f.part(225.81, 235, 15.1, 15.421, 0.11, 3.81, new M(0x765744));
  for (let i = 0; i < 25; i++) {
    f.part(227.4, 233.73, 14.944, 15.123, 0.169 + i * 0.124, 0.283 + i * 0.124, new M(0x67615b, 0.316));
  }
  f.part(228.38, 231.55, -0.462, -0.416, 3.842, 4.13, new M(0xfbd56b));
  f.text('CLEARANCE  3.4m OR 11ft', 229.965, -0.471, 3.982, 3.037, 0.168, 0.011, new M(black));
  for (let x of [228.48, 231.46]) {
    f.line(x, -0.003, 3.95, x, -0.435, 3.952, 0.018, new M(iron2), 7);
    f.line(x, -0.003, 4.27, x, -0.435, 3.96, 0.015, new M(iron2), 6);
  }
  for (let k = 0; k < 5; k++) {
    cart(
      new V(226.478, -17.935 - 0.733 * k, receivingFloor(-17.935 - 0.733 * k) + 0.002),
      k == 0 ? 0x26625b : 0x164081,
    );
  }
  for (let k = 0; k < 3; k++) {
    cart(new V(233.463, -18.68 - 0.736 * k, receivingFloor(-18.68 - 0.736 * k) + 0.002), 0x1f364c);
  }
  f.part(225.077, 225.57, -0.029, 0.021, 1.541, 2.19, new M(0xcdcec5));
  f.text('PRIVATE', 225.311, -0.037, 2.044, 0.337, 0.083, 0.005, new M(black));
  f.text('NO DUMPING', 225.311, -0.038, 1.861, 0.423, 0.063, 0.004, new M(red));
  f.line(235.713, -2.025, 0.177, 235.713, -2.025, 1.272, 0.015, new M(0x373a3c));
  f.part(235.472, 235.955, -2.061, -2.028, 0.806, 1.263, new M(0xded9cf));
  f.text('798', 235.71, -2.07, 1.13, 0.248, 0.133, 0.004, new M(iron2));
  f.text('WILLCOCKS', 235.71, -2.07, 0.978, 0.395, 0.064, 0.004, new M(black));
  block(223.2, -31.4, 226.047, -16.411);
  block(233.926, -31, 247.34, -16.42);
}

export function earthServices() {
  let f = dock;
  for (let x of [245.643, 246.424]) {
    f.part(x - 0.246, x + 0.246, -0.083, 0.021, 0.872, 1.153, new M(0x453930, 0.28));
    for (let s of [-1, 1]) {
      let q = x + 0.127 * s;
      f.line(q, -0.082, 1.012, q, -0.232, 0.991, 0.065, new M(0x625143, 0.44));
      f.line(q, -0.172, 1.003, q, -0.202, 0.996, 0.079, new M(0xb39574, 0.62), 12);
      f.line(q, -0.213, 0.995, q, -0.236, 0.991, 0.072, new M(0x493729, 0.466), 8);
    }
  }
  f.part(245.66, 246.412, -0.032, 0.017, 1.74, 2.07, new M(0xe9e0cd));
  f.part(245.676, 246.396, -0.041, -0.03, 1.756, 2.054, new M(0xa01f23));
  f.text('FIRE DEPARTMENT', 246.036, -0.044, 1.978, 0.612, 0.061, 0.004, new M(0xeeeece));
  f.text('CONNECTION', 246.036, -0.044, 1.838, 0.499, 0.059, 0.004, new M(0xf0efdb));
  for (let x of [244.597, 245.05]) {
    f.part(x - 0.111, x + 0.111, -0.168, 0.011, 1.262, 1.776, new M(0x888d8c, 0.259));
    for (let d of [0.008, 0.087]) {
      f.line(x + d, -0.079, 0.161, x + d, -0.079, 1.303, 0.018, new M(steel), 7);
    }
  }
  for (let x of [243.294, 244.655]) {
    f.part(x - 0.051, x + 0.051, -1.151, -1.065, 0.134, 1.824, new M(0x272932, 0.28));
  }
  f.part(243.317, 244.642, -1.211, -1.092, 0.407, 1.879, new M(0x151f33));
  f.text('33', 244.413, -1.22, 1.638, 0.191, 0.137, 0.004, new M(0xe3dfdc));
  f.text('WILLCOCKS', 244.396, -1.22, 1.488, 0.287, 0.043, 0.004, new M(cream));
  f.text('STREET', 244.432, -1.22, 1.409, 0.208, 0.045, 0.004, new M(cream));
  f.text('U', 244.005, -1.22, 1.642, 0.068, 0.126, 0.005, new M(cream));
  f.text('University of', 243.726, -1.22, 1.685, 0.372, 0.044, 0.004, new M(cream));
  f.text('TORONTO', 243.73, -1.22, 1.605, 0.396, 0.056, 0.004, new M(cream));
  f.text('Earth Sciences Centre', 243.995, -1.22, 1.038, 1.162, 0.096, 0.005, new M(white));
  f.part(244.34, 244.49, -1.226, -1.211, 0.544, 0.695, new M(0xf8f7f0));
  let rng = new Dice(411777);
  for (let i = 0; i < 8; i++) {
    rosette(new V(rng.sample(243.1, 244.97), rng.sample(-15.295, -14.719), 0.125), rng.sample(0.532, 1.01), 15, rng);
  }
  for (let x of [223.741, 241.07]) {
    f.line(x, -0.053, 0.254, x, -0.053, 4.338, 0.012, new M(steel, 0.21), 6);
    for (let i = 1; i <= 5; i++) {
      f.part(x - 0.018, x + 0.018, -0.07, 0.012, i * 0.757, i * 0.757 + 0.036, new M(0x625451));
    }
  }
}

export function redWing() {
  earthReceiving();
  earthServices();
  group('Earth Sciences / punched windows and service wing');
  let f = dock;
  let rng = new Dice(432187);
  let step = 24.125 / 9;
  for (let floor = 0; floor < 3; floor++) {
    let b = 4.711 + floor * 4.241,
      low = b + 0.616,
      top = b + 3.352;
    for (let i = 0; i < 9; i++) {
      let l = 223.205 + i * step,
        x = l + step * 0.5;
      f.part(l, x - 0.947, 0, 0.272, b, b + 4.241, tile('wine', 3.76, 0xe6b8ae));
      f.part(x + 0.947, l + step, 0, 0.272, b, b + 4.241, tile('wine', 3.76, 0xe3bbb3));
      f.part(x - 0.947, x + 0.947, 0, 0.272, b, low, tile('wine', 3.037, 0xe0b5b0));
      f.part(x - 0.947, x + 0.947, 0, 0.272, top, b + 4.241, tile('wine', 3.037, 0xe0b5ac));
      if (!floor) {
        f.bond(x - 0.944, x + 0.944, b, low - 0.02, -0.016, sienna, 0.205, 0.074);
      }
      f.part(x - 0.973, x + 0.973, -0.033, 0.141, top, top + 0.127, new M(0xbb9d94));
      treatment(f, x - 0.946, x + 0.946, low, top, true, rng);
      f.part(l, l + step, 0.218, 4.51, b + 0.16, b + 0.418, new M(0x756a64));
      if (!floor) {
        blockwork(f, l + 0.014, l + 0.56, b - 0.811, b, violet, 0.591, 0.38, false, -0.026);
      }
    }
    f.part(223.187, 247.344, -0.023, 0.242, b + 3.969, b + 4.111, new M(0xb1948f));
  }
  for (let j = 0; j < 5; j++) {
    let h = 0.53 + 3.592 * j;
    B(223.16, -33.494, h, 223.223, -16.61, h + 0.116, new M(0xae9488));
    if (j > 0) {
      B(223.124, -22.49, h + 0.61, 223.221, -21.13, h + 2.52, new M(0x625855));
      face(new V(223.111, -21.234, h + 0.71), Y.scale(-1.148), Z.scale(1.669), glazing(upperPane));
    }
  }
  slabs(247.24, 252.23, -29.181, -9.135, 0.148, 0.293, 0.126, 0xaf8170, 0.0055, true);
  B(235.297, -16.458, 0.085, 247.318, -9.193, 0.124, new M(0x626737, -0.693));
  B(247.314, -22.06, 0.139, 252.222, -20.77, 3.662, tile('buff', 2.41, 0xd6c6b0));
  B(248.297, -20.76, 0.131, 251.513, -20.69, 2.83, new M(0x383434));
  let gate = new Wall(-20.615, -1);
  gate.doors(249.94, 0.007, 0.149, 1.21, 2.49, 0x514f49);
  gate.glass(248.238, 251.614, 0.007, 2.688, 3.282, 3, 0.048, 0x605d5a);
  granite(new V(246.286, -9.91, 0.132), new V(0.684, 0.421, 0.621), 0x876865, 8);
  granite(new V(251.783, -10.08, 0.132), new V(0.612, 0.432, 0.893), 0x856c68, 9);
  granite(new V(257.489, -5.181, 0.134), new V(0.453, 0.463, 0.839), 0x786e6a, 10);
  for (let x of [246.286, 251.783]) {
    block(x - 0.439, -10.468, x + 0.439, -9.645);
  }
  block(257.069, -5.576, 257.91, -4.815);
}

export function laboratory() {
  group('Earth Sciences / inset lab windows and grilles');
  let f = labs;
  let rng = new Dice(433441);
  let w = 39.2 / 8;
  B(252.11, -22.926, 0.102, 291.358, -17.187, 4.497, tile('buff', 3, 0xbfb092));
  for (let i = 0; i < 8; i++) {
    let a = 252.1 + i * w,
      b = a + w,
      u = a + 0.294,
      t = b - 0.294,
      mid = (a + b) * 0.5;
    blockwork(f, a, u, 0.152, 4.551, travertine, 0.295, 0.208, false);
    blockwork(f, t, b, 0.152, 4.551, travertine, 0.295, 0.208, false);
    for (let x of [a, b - 0.294]) {
      f.part(x, x + 0.294, 0.273, 2.236, 0.145, 4.574, new M(0xcbbb9f));
      let left = x == a;
      place(new V(left ? x + 0.294 : x, f.y - (left ? 1.692 : 0.241), 0), Y.scale(left ? 1 : -1), () => {
        new Wall(0, 1).bond(0, 1.451, 0.157, 4.024, -0.013, 0xc6b194, 0.249, 0.081);
      });
    }
    f.part(u, t, -0.061, 2.41, 4.026, 4.329, new M(0xb2afa8, 0.261));
    f.part(u, t, 0.019, 2.44, 4.329, 4.58, new M(0xc3af96));
    f.part(mid - 0.159, mid + 0.159, 1.106, 1.98, 0.231, 4.024, new M(0xc1b095));
    f.bond(mid - 0.161, mid + 0.161, 0.231, 4.024, 1.088, 0xc6b797, 0.283, 0.091);
    f.part(u, t, 1.146, 2.072, 0.152, 0.616, new M(0x9a978c));
    treatment(f, u, mid - 0.151, 0.594, 4.024, false, rng, 1.093);
    treatment(f, mid + 0.151, t, 0.594, 4.024, false, rng, 1.093);
    let near = f.p(u, 0.059, 0.184),
      deep = f.p(u, 1.18, 0.507);
    quad(near.clone(), deep.clone(), deep.add(X.scale(t - u)), near.add(X.scale(t - u)), new M(0x292b2a));
    for (let x = u + 0.015; x < t; x += 0.0371) {
      let n = near.add(X.scale(x - u)),
        d = deep.add(X.scale(x - u));
      quad(n.clone(), d.clone(), d.add(Z.scale(0.032)), n.add(Z.scale(0.032)), new M(0x44423f, 0.282));
      quad(
        n.add(Z.scale(0.032)),
        d.add(Z.scale(0.032)),
        d.add(Z.scale(0.032)).add(X.scale(0.006)),
        n.add(Z.scale(0.032)).add(X.scale(0.006)),
        new M(0x57534b, 0.374),
      );
    }
    for (let j = 0; j <= 13; j++) {
      let q = near.add(deep.sub(near).scale(j / 13)).add(Z.scale(0.031));
      face(q.clone(), X.scale(t - u), Y.scale(0.009), new M(0x605c57, 0.341));
    }
    f.part(u, t, -0.043, 0.118, 0.119, 0.203, tile('grit', 1.98, 0xb7ad9e));
  }
  B(252.1, -27.43, 4.51, 291.32, -20.13, 17.513, tile('buff', 3.178, 0xb9ac9c));
  for (let j = 0; j < 3; j++) {
    let z = 4.546 + 4.311 * j;
    blockwork(f, 252.102, 291.322, z, z + 0.883, travertine, 0.584, 0.285, true);
    blockwork(f, 252.102, 291.322, z + 3.417, z + 4.311, travertine, 0.584, 0.285, true);
    for (let i = 0; i < 16; i++) {
      let a = 252.1 + 0.5 * i * w,
        x = a + w * 0.25;
      blockwork(f, a, x - 0.684, z + 0.881, z + 3.417, travertine, 0.629, 0.297, true);
      blockwork(f, x + 0.684, a + w * 0.5, z + 0.881, z + 3.417, travertine, 0.629, 0.297, true);
      treatment(f, x - 0.684, x + 0.684, z + 0.881, z + 3.417, true, rng);
    }
    f.part(252.11, 291.322, 0.231, 6.47, z + 0.122, z + 0.368, new M(0x8e8376));
  }
  for (let x of [252.104, 291.086]) {
    f.part(x, x + 0.235, 0.219, 6.21, 0.134, 17.522, tile('buff', 3.126, 0xd5c4b2));
  }
  f.part(252.003, 291.41, -0.156, 16.37, 17.412, 17.689, new M(0x978778));
  f.part(252.041, 291.39, -0.08, 14.16, 17.687, 17.756, new M(0x65605c, 0.24));
  block(252.103, -21.54, 291.34, -15.551);
  block(291.24, -23.1, 291.467, -21.54);
}

// A bin or planter at eye level needs a true lip, soil and cast aggregate.
export function tub(p, r, square) {
  let rng = new Dice(((p.x - p.y) * 1113) >>> 0);
  if (!square) {
    clubTurned(
      p.x,
      p.y,
      p.z,
      r,
      tile('grit', 1.33, 0xa9a397),
      [
        [0, 0.482],
        [0.048, 0.484],
        [0.112, 0.517],
        [0.691, 1],
        [0.732, 1.004],
        [0.752, 0.933],
        [0.512, 0.742],
      ],
      18,
    );
    pole(p.x, p.y, p.z + 0.483 * r, p.z + 0.621 * r, 0.827 * r, new M(0x4e4637), 17);
    for (let i = 0; i < 8; i++) {
      rosette(
        p
          .add(Z.scale(0.603 * r))
          .add(new V(Math.cos(i * 2.399), Math.sin(i * 2.399), 0).scale(rng.sample(0.026, r * 0.63))),
        rng.sample(0.11, 0.32),
        7,
        rng,
      );
    }
  } else {
    box(
      p.sub(new V(r * 0.973, r * 0.973, 0.002)),
      p.add(new V(r * 0.973, r * 0.973, 0.472)),
      tile('grit', 0.742, 0x846c5f),
    );
    for (let i = 0; i < 4; ++i) {
      let axis = new V(Math.cos(PI * 0.5 * i), Math.sin(PI * 0.5 * i), 0);
      let u = axis.cross(Z);
      let foot = p.add(axis.scale(r));
      box(
        foot.sub(u.scale(r)).sub(axis.scale(0.073)).add(Z.scale(0.043)),
        foot.add(u.scale(r)).add(Z.scale(0.548)),
        tile('grit', 0.661, 0x9d8c7f),
      );
      for (let j = 0; j < 384; j++) {
        let center = foot.add(u.scale(rng.sample(-r + 0.01, r - 0.01))).add(Z.scale(rng.sample(0.051, 0.54)));
        let rr = rng.sample(0.0045, 0.0172);
        let c = rng.tint(0xa69a90, 0.446);
        let high = center.add(axis.scale(rng.sample(0.003, 0.012)));
        quad(center.sub(u.scale(rr)), center.sub(Z.scale(rr * 0.943)), center.add(u.scale(rr)), high.clone(), new M(c));
        quad(
          center.add(u.scale(rr)),
          center.add(Z.scale(rr)),
          center.sub(u.scale(rr)),
          high.clone(),
          new M(blendColour(c, 0x68635a, 0.13)),
        );
      }
    }
    box(p.add(new V(-r + 0.07, -r + 0.07, 0.47)), p.add(new V(r - 0.07, r - 0.07, 0.521)), new M(0x352b20));
    for (let i = 0; i < 12; i++) {
      let a = i * 2.4;
      let start = p.add(new V(rng.sample(-0.171, 0.171), rng.sample(-0.171, 0.171), 0.502));
      let apex = start
        .add(new V(Math.cos(a), Math.sin(a), 0).scale(rng.sample(0.079, 0.46)))
        .add(Z.scale(rng.sample(0.44, 1.04)));
      rod(start.clone(), apex.clone(), 0.015, new M(0x48311e), 5, 0.005);
      for (let j = 0; j < 26; j++) {
        let angle = a + j * 2.397;
        let u = new V(Math.cos(angle), Math.sin(angle), 0),
          w = u.cross(Z);
        let low = apex.add(start.sub(apex).scale(rng.sample(0, 0.59)));
        let end = low.add(u.scale(rng.sample(0.07, 0.343))).add(Z.scale(rng.sample(0.066, 0.26)));
        rod(low.clone(), end.clone(), 0.0034, new M(0x69542f, -0.78), 3, 0.0013);
        for (let k = 0; k < 8; k++) {
          let root = low.add(end.sub(low).scale(0.24 + 0.1 * k));
          let tip = root
            .add(u.scale(rng.sample(0.02, 0.079)))
            .add(w.scale(rng.sample(0.041, 0.117) * (k % 2 ? 1 : -1)))
            .add(Z.scale(rng.sample(-0.061, 0.047)));
          let dir = tip.sub(root).cross(Z).unit().scale(rng.sample(0.017, 0.038));
          let mid = root.add(tip).scale(0.5).add(Z.scale(0.014));
          let c = rng.pick([0x3c742a, 0x447733, 0x628832, 0x6c9336, 0x387339]);
          quad(root.clone(), mid.sub(dir), tip.clone(), mid.add(dir), new M(rng.tint(c, 0.136), -0.76));
        }
      }
    }
  }
  block(p.x - r * 0.792, p.y - r * 0.792, p.x + r * 0.792, p.y + r * 0.792);
}

export function forestry() {
  group('Forestry entrance / cylinder and north colonnade');
  place(new V(291.34, -28.831, 0), Y.clone(), () => {
    let f = new Wall(0, 1);
    blockwork(f, 0, 13.254, 4.069, 5.494, travertine, 0.601, 0.276, true, -0.077);
    f.part(0, 13.254, -0.016, 0.483, 5.493, 17.512, tile('grit', 2.413, 0xd3c4ad));
    for (let i = 0; i < 3; i++) {
      let a = 5.721 + i * 4.278;
      f.part(0, 13.254, -0.106, 0.217, a, a + 0.138, new M(0xdacbb5));
    }
    for (let i = 0; i < 3; i++) {
      let x = 4.892 + i * 3.304;
      blockwork(f, x - 1.732, x - 0.832, 0.141, 4.078, travertine, 0.494, 0.303, true, -0.075);
      blockwork(f, x + 0.832, x + 1.647, 0.141, 4.078, travertine, 0.421, 0.303, true, -0.075);
      f.part(x - 0.824, x + 0.824, -0.133, 0.601, 3.704, 4.117, new M(0xa6a5a1, 0.314));
      f.part(x - 1.479, x + 1.49, 0.343, 1.469, 0.185, 3.73, new M(0xa99884));
      f.part(x - 0.825, x + 0.825, 0.203, 0.63, 0.14, 0.311, new M(0x65594f));
      if (i != 1) {
        f.line(x, -0.055, 4.527, x, -0.489, 4.453, 0.032, new M(steel));
        f.part(x - 0.282, x + 0.282, -0.68, -0.211, 4.339, 4.526, new M(0x827669, 0.23));
        f.part(x - 0.205, x + 0.205, -0.672, -0.313, 4.284, 4.339, new M(0xffdea4, 3.625));
      }
    }
    f.part(4.61, 11.04, -0.132, -0.04, 5.32, 15.154, new M(0x1d3737));
    f.part(4.61, 11.04, -0.136, -0.132, 5.32, 6.547, new M(0x9b2135));
    f.text('forestry.utoronto.ca', 7.825, -0.14, 5.874, 5.335, 0.402, 0.008, new M(white));
    f.text('CONSERVATION', 7.825, -0.14, 7.267, 5.141, 0.586, 0.011, new M(cream));
    f.text('FOREST', 7.825, -0.14, 8.37, 3.652, 0.807, 0.011, new M(cream));
    f.part(4.641, 10.986, -0.143, -0.134, 9.188, 15.121, new M(0xb3c4ce));
    let rng = new Dice(84417);
    for (let i = 0; i < 29; i++) {
      let x = 4.903 + i * 0.202;
      let t = x + (7.83 - x) * rng.sample(0.08, 0.55) + rng.sample(-0.196, 0.196);
      let d = -0.156 - 0.0036 * i;
      let bark = rng.pick([0x1f2a26, 0x394749, 0x4a5350, 0x67797e]);
      f.line(x, d, rng.sample(9.2, 9.67), t, d, 15.09, rng.sample(0.014, 0.115), new M(bark), 4, 0.051);
      for (let j = 0; j < 7; j++) {
        let h = rng.sample(10.71, 14.41);
        let u = x + ((t - x) * (h - 9.42)) / 5.68;
        f.line(
          u,
          d,
          h,
          clamp(u + rng.sample(-0.741, 0.763), 4.706, 10.949),
          d,
          h + rng.sample(0.067, 0.624),
          0.021,
          new M(bark),
          3,
          0.005,
        );
      }
    }
  });
  for (let i = 0; i < 5; i++) {
    let z = 0.139 + i * 4.14;
    pole(290.772, -30.964, z, z + 4.093, 2.271, new M(0x803730), 32);
    pole(290.772, -30.964, z + 4.093, z + 4.14, 2.307, new M(0xb58678), 36);
    if (i) {
      for (let a of [0.007, 0.993, 1.98]) {
        let n = new V(Math.cos(a), Math.sin(a), 0);
        place(new V(290.772, -30.964, z).add(n.scale(2.273)), Z.cross(n), () => {
          let f = new Wall(0, 1);
          f.part(-0.548, 0.548, -0.044, 0.262, 0.902, 3.631, new M(0x323b43));
          f.glass(-0.527, 0.527, -0.094, 0.926, 3.58, 1, 0.047, 0xaaa9a7, true);
        });
      }
    }
  }
  B(292.696, -29.21, 0.131, 307.621, -29.112, 17.498, tile('grit', 2.51, 0xcfc1b1));
  let north = new Wall(-29.056, -1);
  blockwork(north, 293.77, 307.541, 0.142, 4.172, 0xb99f84, 0.599, 0.306, true);
  for (let i = 0; i < 4; i++) {
    north.part(294.014, 307.634, -0.091, 0.18, 4.151 + i * 4.087, 4.296 + i * 4.087, new M(0xd2c3ae));
  }
  for (let i = 0; i < 11; i++) {
    stand(296.27 + i * 1.064, -28.21, 0.14, 0.551);
  }
  block(291.294, -34.261, 307.899, -29.108);
}

export function poster(x, y) {
  let p = new V(x, y, 0.145);
  pole(x, y, 0.138, 0.294, 0.142, new M(0x908e8b, 0.27), 16);
  pole(x, y, 0.225, 2.225, 0.064, new M(0x9f9ea1, 0.416));
  let q = new V(0.188, 0.982, 0).unit();
  let rng = new Dice(32851);
  for (let side of [1, -1]) {
    place(p.clone(), q.scale(side), () => {
      let f = new Wall(0, 1);
      f.part(-0.343, 0.343, -0.124, 0, 0.403, 2.484, new M(0xb2b2b4, 0.506));
      f.part(-0.321, 0.321, -0.136, -0.124, 0.477, 2.213, new M(0x292b2f));
      f.part(-0.009, 0.009, -0.144, -0.136, 0.483, 2.211, new M(0xababa8));
      f.text('Willcocks Common', -0.016, -0.131, 2.322, 0.481, 0.05, 0.004, new M(0x232932));
      for (let k = 0; k < 89; ++k) {
        let xx = rng.sample(-0.303, 0.298),
          z = rng.sample(0.492, 2.168);
        let size = rng.sample(0.0021, 0.0241);
        f.panel(
          xx,
          xx + size,
          -0.147,
          z,
          z + size * rng.sample(0.3, 2),
          new M(rng.pick([0x686363, 0x80868a, 0x544b4a, 0xcac3b2])),
        );
      }
      for (let sign of [-1, 1]) {
        let u = sign * 0.157,
          z = rng.sample(0.828, 1.563);
        f.part(u - 0.117, u + 0.117, -0.162, -0.15, z, z + 0.341, new M(sign < 0 ? 0x24528c : 0xdadbca));
        let c = sign < 0 ? 0xddd6cd : 0x416d96;
        for (let k = 0; k < 7; k++) {
          f.panel(
            u - 0.102,
            u + rng.sample(-0.036, 0.102),
            -0.166,
            z + 0.044 + k * 0.009,
            z + 0.047 + k * 0.009,
            new M(c),
          );
        }
        for (let k = 0; k < 4; k++) {
          f.line(
            u - 0.087,
            -0.166,
            z + 0.164 + k * 0.032,
            u + 0.092,
            -0.166,
            z + rng.sample(0.176, 0.298),
            0.007,
            new M(c),
            4,
          );
        }
      }
    });
  }
  block(x - 0.171, y - 0.334, x + 0.171, y + 0.334);
}

export function earthCourt() {
  group('Huron Street / planters, notice board and exposed aggregate');
  slabs(291.411, 311.068, -32.59, -10.294, 0.144, 3.062, 3.641, 0xe1d7c9, 0.013);
  slabs(291.414, 298.02, -26.371, -17.54, 0.153, 1.096, 1.125, 0xb3b1a7, 0.007);
  // #166, 228 s. The pavement stops before the row of young trees.
  B(308.227,-91.427,0.091,311.108,-32.596,0.171,new M(0x577435,0.0217));
  B(311.079,-91.427,0.114,311.175,-32.596,0.177,new M(0x928274,0.0214));
  for (let k = 0; k < 8; k++) {
    let p = new V(294.078 + 1.82 * k, -13.044 - 1.279 * k, 0.144);
    tub(p.clone(), k % 2 ? 0.691 : 0.504, k % 2 == 0);
  }
  for (let t of [0, 1, 2]) {
    let p = new V(291.097, -10.398 - 2.419 * t, 0.136);
    rod(p.clone(), p.add(Z.scale(1.051)), 0.024, new M(0x3f3634, 0.161), 7);
    if (t < 2) {
      for (let h of [0.496, 1.044]) {
        rod(p.add(Z.scale(h)), p.add(Z.scale(h)).sub(Y.scale(2.42)), 0.027, new M(iron2), 8);
      }
    }
  }
  block(291.076, -15.33, 291.129, -10.355);
  let v0 = new V(291.73, -14.742, 0.145);
  clubTurned(
    v0.x,
    v0.y,
    v0.z,
    1,
    new M(0x221e20),
    [
      [0, 0.345],
      [0.091, 0.344],
      [0.142, 0.207],
      [0.926, 0.141],
      [0.943, 0.147],
      [0.974, 0.139],
      [0.988, 0.03],
    ],
    12,
  );
  for (let h of [0.158, 0.427, 0.701]) {
    clubTurned(
      v0.x,
      v0.y,
      v0.z,
      1,
      new M(0xf36727, 0.125),
      [
        [h, 0.213 - h * 0.078],
        [h + 0.132, 0.203 - h * 0.078],
      ],
      12,
    );
  }
  block(v0.x - 0.231, v0.y - 0.223, v0.x + 0.231, v0.y + 0.223);
  poster(302.14, _axis(302.14) - 6.867);
}

export function earthBuild() {
  redWing();
  laboratory();
  forestry();
  earthCourt();
}
