import { souvenir, packet as _packet, banner } from './china-gifts.js';
import { Panel } from './china-signs.js';
import { Z, X, Y } from '../../../simulation/chinatown/coordinates.js';
import { Variation, faded } from './shopfit.js';
import { M, scene, block, group } from '../../../engine/geometry/context.js';
import { patchMesh, oval } from '../core/shapes.js';
import {
  quad,
  face as _face,
  ring,
  rod,
  box,
  iron,
  black,
  steel,
  B,
  pole,
  tile,
  cream,
  PI,
  silver,
} from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';

export function print(p, dx, dz, left, top, w, h, gloss = 0.24) {
  souvenir(new Panel(p.add(dx.add(dz).scale(0.5)), dx.clone(), dz.clone()), Math.trunc(left + top + w + h));
}

// Vacuum-formed packet with a shallow, reflective face. The ink on
// the card follows the fold at the top and a small bow towards the eye.
// Leave the metal hanging peg clear of the blister.
export function bag(p, u, w, h, col, row, seed) {
  let out = u.cross(Z);
  let r = new Variation(seed * 0.0111 + 2.5846);
  let depth = r.sample(0.004, 0.014),
    lean = r.sample(-0.0065, 0.0065);
  let film = new M(0xe5d8c5, 0.54);
  let point = (s, t) => {
    let fold = Math.abs(s - 0.5) * 2;
    let z = (t - 0.5) * h;
    let b = Math.min(1, Math.min(6 * t, (1 - t) * 4));
    let d = depth * (1 - fold * fold * fold) * b + (0.00058 + 0.00036 * Math.cos(18 * s + 5 * t + seed)) * b;
    return p
      .add(u.scale(w * s))
      .add(Z.scale(0.5 * h + z + s * lean))
      .add(out.scale(d + 0.0007));
  };
  patchMesh(4, 4, new M(seed % 3 == 0 ? 0xdcc4a0 : 0xbbb2a0, 0.37), point);
  _packet(
    new Panel(
      p
        .add(u.scale(0.5 * w))
        .add(Z.scale(0.5 * h))
        .add(out.scale(depth + 0.0025)),
      u.scale(w),
      Z.scale(h),
    ),
    seed,
  );
  let a = point(0.018, 0.964),
    b = point(0.987, 0.964);
  quad(
    a.clone(),
    b.clone(),
    b.add(Z.scale(0.003)).add(out.scale(0.002)),
    a.add(Z.scale(0.004)).add(out.scale(0.001)),
    duplicate(film),
  );
  let pin = point(0.5, 0.904);
  _face(
    pin.sub(out.scale(0.0001)).sub(u.scale(0.01)).sub(Z.scale(0.002)),
    u.scale(0.019),
    Z.scale(0.0045),
    new M(0x49382d, 0.1),
  );
  for (let x of [0.011, 0.986]) {
    let one = point(x, 0.005),
      two = point(x, 0.5),
      three = point(x, 0.96);
    quad(
      one.clone(),
      two.clone(),
      two.add(out.scale(0.001)).add(u.scale(0.001)),
      one.add(u.scale(0.001)),
      duplicate(film),
    );
    quad(
      two.clone(),
      three.clone(),
      three.add(u.scale(0.001)),
      two.add(out.scale(0.001)).add(u.scale(0.001)),
      duplicate(film),
    );
  }
  if (seed % 6 == 0) {
    let a = point(0.491, 0.653).add(out.scale(0.0053));
    ring(a.clone(), u.clone(), Z.clone(), 0.013, 0.00189, new M(0xe6c7a1, 0.69), 11);
    rod(a.sub(Z.scale(0.012)), a.sub(Z.scale(0.024)), 0.0024, new M(0xbcac91, 0.57), 5);
    let q = a.sub(Z.scale(0.041));
    rod(q.sub(out.scale(0.004)), q.add(out.scale(0.002)), 0.018, new M(0xdbc59f, 0.53), 10);
    rod(q.add(out.scale(0.001)), q.add(out.scale(0.003)), 0.013, new M(0x912538, 0.38), 10);
    ring(q.add(out.scale(0.003)), u.clone(), Z.clone(), 0.01, 0.0015, new M(0xd9b489, 0.52), 8);
  }
}

export function magnets(base, u, width, cols, bottom, rows) {
  let out = u.cross(Z);
  let vary = new Variation(base.x + width);
  let nickel = new M(0xa8a19a, 0.48),
    vinyl = new M(0xb6b3ac, 0.54),
    wire = new M(0x302935, 0.3);
  for (let i = 0; i <= cols; i += 2) {
    let p = base
      .add(u.scale((width * i) / cols))
      .add(Z.scale(0.146 * bottom))
      .sub(out.scale(0.007));
    rod(p.sub(Z.scale(0.019)), p.add(Z.scale(0.146 * rows)), 0.005, duplicate(wire), 6);
  }
  for (let j = 0; j < rows; j++) {
    let step = width / cols;
    let start = base.add(Z.scale(0.146 * (j + bottom)));
    box(start.sub(Z.scale(0.013)), start.add(u.scale(width)).add(out.scale(0.044)), new M(0x4b3631, 0.16));
    for (let z of [0.019, 0.111]) {
      let p = start.add(Z.scale(z));
      rod(p.clone(), p.add(u.scale(width)), 0.0037, duplicate(wire), 6);
    }
    for (let i = 0; i < cols; i++) {
      let chance = vary.sample(0, 1);
      let h = vary.sample(0.091, 0.138),
        w = step * vary.sample(0.64, 0.956);
      let depth = 0.026 + 0.014 * Math.trunc(vary.sample(0, 5));
      let a = start
        .add(u.scale(i * step + (step - w) * vary.sample(0.19, 0.85)))
        .add(Z.scale(0.133 - h + vary.sample(-0.003, 0.008)));
      if (chance < 0.134) {
        let peg = a.add(u.scale(w * 0.5)).add(Z.scale(h - 0.01));
        rod(peg.clone(), peg.add(out.scale(0.075)), 0.0028, duplicate(nickel), 6);
        rod(peg.add(out.scale(0.075)), peg.add(out.scale(0.078)).add(Z.scale(0.013)), 0.0027, duplicate(nickel), 6);
        continue;
      }
      if (chance < 0.248) {
        let pin = a.add(u.scale(w * 0.5)).add(Z.scale(h - 0.013));
        rod(pin.clone(), pin.add(out.scale(0.073)), 0.0026, duplicate(nickel), 6);
        let c = pin.add(out.scale(0.067)).sub(Z.scale(0.017));
        ring(c.clone(), u.clone(), Z.clone(), 0.018, 0.0025, duplicate(nickel), 14);
        rod(c.sub(Z.scale(0.021)), c.sub(Z.scale(0.041)), 0.0028, duplicate(vinyl), 7);
        rod(
          c.sub(Z.scale(0.061)).sub(out.scale(0.005)),
          c.sub(Z.scale(0.061)).add(out.scale(0.005)),
          0.024,
          new M((i + j) % 2 ? 0x324d63 : 0xbc4731, 0.46),
          9,
        );
        rod(
          c.sub(Z.scale(0.061)).add(out.scale(0.005)),
          c.sub(Z.scale(0.061)).add(out.scale(0.007)),
          0.014,
          new M(0xddd4ae, 0.55),
          10,
        );
        continue;
      }
      let q = a.add(out.scale(depth));
      box(a.clone(), q.add(u.scale(w)).add(Z.scale(h)), new M((i + j) % 3 ? 0x9b8873 : 0x594e46, 0.17));
      let col = (i + Math.trunc(base.x) * 3 + j) % 13,
        row = (j + Math.trunc(base.x)) % 7;
      bag(q.clone(), u.clone(), w, h, col, row, Math.trunc(base.x) * 401 + cols + 23 * j + i);
      let pin = a.add(u.scale(w * 0.5)).add(Z.scale(h - 0.012));
      box(
        pin.sub(Z.scale(0.002)).sub(u.scale(0.002)),
        pin
          .add(out.scale(depth + 0.006))
          .add(u.scale(0.002))
          .add(Z.scale(0.002)),
        new M(0xbaa697, 0.47),
      );
      let tip = pin.add(out.scale(depth + 0.006));
      rod(tip.sub(Z.scale(0.001)), tip.add(Z.scale(0.009)).add(out.scale(0.002)), 0.0021, duplicate(nickel), 5);
      for (let d = depth - 0.003; d > 0.012; d -= 0.0127) {
        let e = a.add(out.scale(d)).sub(u.scale(0.001));
        box(
          e.add(Z.scale(h - 0.012)),
          e
            .add(u.scale(w + 0.002))
            .add(Z.scale(h + 0.002))
            .add(out.scale(0.002)),
          duplicate(vinyl),
        );
        for (let s of [0, w + 0.001]) {
          let t = e.add(u.scale(s));
          _face(t.clone(), out.scale(0.0037), Z.scale(h), (i + j) % 3 ? new M(0x483737, 0.31) : duplicate(vinyl));
        }
      }
      let c = q.add(out.scale(0.0012));
      quad(
        c.clone(),
        c.add(u.scale(w)),
        c.add(u.scale(w)).add(Z.scale(0.002)),
        c.add(Z.scale(0.005)),
        duplicate(vinyl),
      );
      let price = c
        .add(u.scale(0.61 * w))
        .add(Z.scale(h - 0.017))
        .add(out.scale(0.005));
      if ((i + 3 * j) % 6) {
        _face(price.clone(), u.scale(0.017), Z.scale(0.009), (i + j) % 5 ? new M(0x77a76b) : new M(0xdf8940));
        _face(
          price.add(out.scale(0.0005)).add(u.scale(0.003)).add(Z.scale(0.003)),
          u.scale(0.011),
          Z.scale(0.002),
          new M(iron),
        );
      }
    }
  }
}

export function caster(x, y) {
  let hub = new V(x, y, 0.205);
  rod(hub.sub(X.scale(0.022)), hub.add(X.scale(0.022)), 0.061, new M(black), 14);
  rod(hub.sub(X.scale(0.026)), hub.add(X.scale(0.026)), 0.038, new M(0x837e79, 0.32), 12);
  rod(hub.sub(X.scale(0.036)), hub.add(X.scale(0.036)), 0.013, new M(iron), 8);
  for (let s of [-1, 1]) {
    let a = hub.add(X.scale(0.027 * s));
    rod(a.clone(), a.add(Z.scale(0.071)).add(Y.scale(0.028)), 0.011, new M(steel), 6);
  }
  B(x - 0.041, y + 0.002, 0.267, x + 0.041, y + 0.053, 0.284, new M(steel, 0.34));
  pole(x, y + 0.03, 0.282, 0.308, 0.029, new M(iron), 8);
}

// Thin return boards divide the mostly sold-out bins in the reference.
// The little price slips are the remaining printed parts of matBaskets.
export function tray(l, y, r, back, z, row) {
  let vary = new Variation(l + z);
  let ply = new M(faded(0x916043, vary.sample(0.78, 1.08)), 0.12);
  B(l, y, z, r, back, z + 0.018, new M(0x684027));
  B(l, y - 0.007, z, r, y + 0.012, z + 0.099, duplicate(ply));
  B(l - 0.008, y - 0.006, z, l + 0.009, back, z + 0.096, duplicate(ply));
  B(r - 0.012, y, z, r + 0.004, back, z + 0.095, duplicate(ply));
  for (let a of [l - 0.0093, r - 0.007]) {
    B(a, y - 0.008, z + 0.002, a + 0.012, y + 0.023, z + 0.095, new M(0x443330, 0.28));
    B(a + 0.001, y + 0.009, z + 0.096, a + 0.011, back, z + 0.0974, new M(0xb78151));
  }
  for (let j = 0; j < 18; j++) {
    let a = vary.sample(l + 0.02, r - 0.083),
      h = vary.sample(0.008, 0.096);
    let o = new V(a, y - 0.0077, z + h);
    quad(
      o.clone(),
      o.add(X.scale(vary.sample(0.022, 0.081))),
      o.add(X.scale(0.035)).add(Z.scale(0.002)),
      o.add(Z.scale(0.0025)),
      new M(j % 4 ? 0x653e2b : 0xc78b51),
    );
  }
  for (let j = 0; j <= 4; j++) {
    let b = y + (back - y - 0.014) * j * 0.25;
    B(l + 0.009, b, z + 0.018, r - 0.011, b + 0.014, z + 0.081, new M(0x6e4431));
    if (j < 4 && (j + row) % 3 == 1) {
      let p = new V(r - 0.182, b + 0.025, z + 0.018);
      for (let k = 0; k < 3; k++) {
        box(
          p.clone(),
          p.add(X.scale(0.114)).add(Y.scale(0.121)).add(Z.scale(0.008)),
          new M(k == 1 ? 0x512f31 : 0xccc0aa, 0.24),
        );
        p = p.add(Z.scale(0.0084));
        print(p.clone(), X.scale(0.114), Y.scale(0.121), 41 + 37.7 * (row + j + k), 78 + k * 41, 34, 34, 0.34);
        p = p.add(X.scale(0.008)).add(Y.scale(0.005));
      }
    }
  }
  for (let a of [l + 0.028, r - 0.028]) {
    for (let h of [0.021, 0.076]) {
      rod(new V(a, y - 0.006, z + h), new V(a, y - 0.012, z + h), 0.004, new M(iron), 6);
    }
  }
  for (let j = 0; j < 36; j++) {
    let a = new V(l - 0.0088, vary.sample(y + 0.004, back - 0.099), z + vary.sample(0.006, 0.084));
    let q = a.add(Y.scale(vary.sample(0.019, 0.092)));
    quad(
      a.clone(),
      q.clone(),
      q.add(Z.scale(0.005)),
      a.add(Z.scale(vary.sample(0.002, 0.009))),
      new M(j % 3 ? 0x5f3f2e : 0xba8763),
    );
  }
  let tag = (p, dx, part) => {
    let uv = [
      [70, 246, 109, 36],
      [397, 253, 89, 35],
      [335, 464, 86, 31],
      [600, 701, 99, 36],
    ];
    let [x, z, w, h] = uv[part];
    let start = scene.v.length;
    _face(p.clone(), dx.clone(), Z.scale(0.057), tile('matBaskets'));
    for (let k = start; k < scene.v.length; k++) {
      scene.v[k].u = (x + scene.v[k].u * w) / 768;
      scene.v[k].v = 1 - (z + (1 - scene.v[k].v) * h) / 768;
    }
  };
  tag(new V(l + 0.052, y - 0.008, z + 0.017), X.scale(0.143), row % 4);
  for (let j = 0; j < 4; j++) {
    if ((j + row) % 3) {
      tag(new V(l - 0.0097, back - 0.038 - j * 0.329, z + 0.019), Y.scale(-0.143), (j + row) % 4);
    }
  }
}

export function surplus() {
  let p = new V(121.282, 4.117, 0.145);
  rod(p.clone(), p.add(Z.scale(0.316)), 0.113, new M(0xe5dfdc, 0.21), 20, 0.136);
  rod(p.add(Z.scale(0.314)), p.add(Z.scale(0.319)), 0.13, new M(0x61574b), 20);
  for (let z of [0.261, 0.301, 0.324]) {
    ring(p.add(Z.scale(z)), X.clone(), Y.clone(), 0.136, 0.008, new M(cream), 20);
  }
  let handle = (a) => {
    return p
      .add(Z.scale(0.269))
      .sub(Y.scale(0.134 * Math.cos(a)))
      .sub(X.add(Z).scale(0.106 * Math.sin(a)));
  };
  for (let i = 0; i < 9; i++) {
    rod(handle((i * PI) / 9), handle(((i + 1) * PI) / 9), 0.003, new M(steel), 5);
  }
  B(121.004, 3.096, 0.144, 121.471, 3.746, 0.368, new M(0x834c58, 0.2));
  B(120.998, 3.088, 0.351, 121.478, 3.753, 0.383, new M(0x986572, 0.23));
  let vary = new Variation(p.y);
  let colors = [0x782426, 0x315274, 0x91505e, 0x986f3c, 0x4c3954, 0x638465];
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 7; j++) {
      let q = new V(
        121.049 + 0.091 * i + vary.sample(-0.012, 0.012),
        3.142 + 0.086 * j + vary.sample(-0.018, 0.018),
        vary.sample(0.367, 0.401),
      );
      oval(q.clone(), new V(0.043, 0.048, 0.05), new M(colors[Math.trunc(vary.sample(0, 6))], 0.33), 7, 4, 0.63);
      let a = q.sub(X.scale(0.034)).sub(Y.scale(0.021)).add(Z.scale(0.038));
      quad(
        a.clone(),
        a.add(X.scale(0.052)),
        a.add(X.scale(0.041)).add(Y.scale(0.038)).add(Z.scale(0.006)),
        a.add(Y.scale(0.027)).add(Z.scale(0.015)),
        new M(0xa9a399, 0.31),
      );
    }
  }
  B(120.99, 3.311, 0.222, 121.012, 3.531, 0.329, new M(0xcd652b));
  for (let j = 0; j < 3; j++) {
    let p = new V(120.985, 3.443 - j * 0.026, 0.261);
    ring(p.clone(), Y.clone(), Z.clone(), 0.011, 0.0027, new M(0x452622, 0.13), 8);
  }
  B(120.982, 3.461, 0.25, 120.999, 3.467, 0.274, new M(0x4d281e));
  for (let i = 0; i < 3; i++) {
    ring(new V(121.143, 4.16 - i * 0.031, 0.332), Y.clone(), Z.clone(), 0.0118, 0.0033, new M(0x6d5044), 8);
  }
  for (let u of [0.009, 0.025]) {
    B(120.988, 3.355, 0.233 + u, 120.992, 3.457, 0.238 + u, new M(0x672f1f));
  }
  block(120.99, 3.088, 121.478, 4.27);
}

export function cart(x, y, width, index) {
  let back = 4.44;
  let r = x + width;
  let vary = new Variation(x);
  let stained = new M(0x66412e, 0.09),
    edge = new M(0x38322e, 0.28);
  for (let a of [x + 0.053, r - 0.053]) {
    for (let b of [y + 0.071, back - 0.112]) {
      caster(a, b);
      pole(a, b, 0.287, 2.107, 0.017, duplicate(edge), 8);
    }
  }
  B(x, y, 0.293, r, back, 0.345, duplicate(stained));
  B(x - 0.008, y - 0.01, 0.322, r + 0.006, y + 0.011, 0.418, new M(0x76462c));
  for (let a of [x - 0.016, r - 0.023]) {
    B(a, y, 0.307, a + 0.034, back, 0.416, new M(0x79533c));
    for (let j = 0; j < 32; j++) {
      let p = new V(a - 0.001, vary.sample(y + 0.016, back - 0.079), vary.sample(0.314, 0.391));
      quad(
        p.clone(),
        p.add(Y.scale(vary.sample(0.016, 0.071))),
        p.add(Y.scale(0.015)).add(Z.scale(0.017)),
        p.add(Z.scale(0.011)),
        new M(vary.sample(0, 1) < 0.5 ? 0x513933 : 0x997660),
      );
    }
  }
  B(x - 0.093, y - 0.031, 2.089, r + 0.048, back, 2.173, new M(0x70432b));
  B(x - 0.108, y - 0.038, 2.16, r + 0.05, back, 2.181, new M(0x432f26));
  for (let j = 0; j < 104; j++) {
    let w = vary.sample(0.026, 0.176),
      h = vary.sample(0.001, 0.006);
    let p = new V(x - 0.0939, vary.sample(y - 0.021, back - w), vary.sample(2.091, 2.153));
    quad(
      p.clone(),
      p.add(Y.scale(0.67 * w)).add(Z.scale(h)),
      p.add(Y.scale(w)),
      p.add(Y.scale(0.32 * w)).sub(Z.scale(0.002)),
      new M(j % 5 ? 0x4f362e : 0xaf795b),
    );
  }
  for (let b of [y + 0.044, back - 0.076]) {
    B(x - 0.097, b - 0.024, 2.081, x - 0.092, b + 0.024, 2.166, duplicate(edge));
    for (let z of [2.103, 2.146]) {
      rod(new V(x - 0.097, b, z), new V(x - 0.101, b, z), 0.005, new M(steel), 7);
    }
  }
  for (let a of [x + 0.053, r - 0.053]) {
    for (let b of [y + 0.071, back - 0.112]) {
      for (let z of [0.35, 2.061]) {
        pole(a, b, z, z + 0.037, 0.026, duplicate(edge), 8);
        rod(new V(a, b, z + 0.016), new V(a - 0.033, b, z + 0.016), 0.0065, new M(silver), 6);
      }
    }
  }
  for (let b = y + 0.111; b < back - 0.046; b += 0.296) {
    pole(x - 0.016, b, 2.078, 2.091, 0.053, new M(iron), 12);
    pole(x - 0.016, b, 2.076, 2.08, 0.044, new M(0xffe6c5, 2.73), 12);
  }
  if (!index) {
    B(x + 0.078, y + 0.084, 0.344, r - 0.068, back - 0.077, 2.09, new M(0x48332a));
    for (let a of [x - 0.002, r - 0.044]) {
      for (let b of [y + 0.039, back - 0.068]) {
        B(a, b, 0.408, a + 0.043, b + 0.045, 2.09, duplicate(edge));
      }
    }
    magnets(new V(x + 0.077, back - 0.077, 0.842), Y.scale(-1), 1.41, 13, 0, 7);
    magnets(new V(x + 0.034, y + 0.083, 0.842), X.clone(), width - 0.068, 5, 0, 7);
    B(x + 0.039, y + 0.031, 1.853, r - 0.048, y + 0.073, 2.068, new M(0x55382d));
    for (let k = 0; k < 4; k++) {
      let p = new V(x + 0.073 + k * 0.118, y + 0.029, 1.872);
      let d = vary.sample(0.017, 0.032);
      box(p.clone(), p.add(X.scale(0.112)).add(Z.scale(0.147)).sub(Y.scale(d)), new M(0x896858, 0.19));
      bag(p.sub(Y.scale(d)), X.clone(), 0.112, 0.147, k + 2, 4, 594 + k);
      let o = p
        .add(X.scale(0.055))
        .add(Z.scale(0.133))
        .sub(Y.scale(d + 0.006));
      rod(o.clone(), o.add(Y.scale(d + 0.013)), 0.0021, new M(silver), 6);
      rod(o.clone(), o.add(Z.scale(0.012)), 0.002, new M(silver), 6);
    }
    for (let z of [0.819, 1.005, 1.306, 1.625, 1.857]) {
      let p = new V(x + 0.019, y + 0.039, z);
      box(
        p.sub(X.scale(0.019)).sub(Y.scale(0.006)),
        p.add(X.scale(0.039)).add(Y.scale(0.019)).add(Z.scale(0.022)),
        new M(0x765443, 0.27),
      );
      rod(p.clone(), p.sub(X.scale(0.024)), 0.006, new M(steel), 8);
    }
    let columns = [17, 72, 122, 171, 281, 399, 458];
    for (let i = 0; i < 7; i++) {
      if (i == 3) {
        continue;
      }
      let a = columns[i],
        dy = back - 0.078 - a * 0.00277;
      let p = new V(x - vary.sample(0.011, 0.033), dy, 0.481 + vary.sample(0.0, 0.014));
      box(p.clone(), p.add(Y.scale(-0.135)).add(Z.scale(0.278)).add(X.scale(0.097)), new M(0x544339));
      print(p.sub(X.scale(0.001)), Y.scale(-0.135), Z.scale(0.278), a, 386, 47, 93, 0.47);
      for (let e of [0.013, 0.122]) {
        let t = p.sub(Y.scale(e)).sub(X.scale(0.003));
        rod(t.add(Z.scale(0.009)), t.add(Z.scale(0.021)), 0.0038, new M(steel), 5);
      }
    }
    for (let i = 0; i < 7; ++i) {
      let o = new V(x + 0.075 + 0.077 * i, y + 0.087, 0.749);
      let d = vary.sample(0.085, 0.119);
      let pin = o.sub(Y.scale(d));
      rod(o.clone(), pin.clone(), 0.0038, new M(silver), 6);
      rod(pin.clone(), pin.add(Z.scale(0.014)), 0.0038, new M(steel), 6);
      for (let j = 0; j < 2 + (i % 2); j++) {
        let b = pin.add(Y.scale(0.014 * j + 0.008)).sub(Z.scale(0.018));
        ring(b.clone(), X.clone(), Z.clone(), 0.016, 0.0023, new M(silver, 0.58), 10);
        let c = b.sub(Z.scale(0.048 + 0.005 * ((i * 3 + j) % 5)));
        rod(b.sub(Z.scale(0.013)), c.clone(), 0.0028, new M(silver), 6);
        box(
          c.sub(X.scale(0.025)).sub(Z.scale(0.075)),
          c.add(X.scale(0.025)).add(Y.scale(0.009)),
          new M(0xb8a482, 0.31),
        );
        print(
          c.sub(X.scale(0.025)).sub(Z.scale(0.074)).sub(Y.scale(0.0008)),
          X.scale(0.05),
          Z.scale(0.071),
          41 + i * 37.7,
          81 + j * 41,
          34,
          33,
          0.33,
        );
      }
    }
    B(x - 0.039, y + 0.093, 0.432, x + 0.093, back - 0.077, 0.461, duplicate(stained));
    B(x - 0.04, y + 0.082, 0.446, x - 0.024, back - 0.077, 0.487, duplicate(edge));
    let placard = (b, z, w, h, l, t, dx, dy) => {
      let p = new V(x + 0.035, b, z);
      box(p.clone(), p.add(X.scale(0.063)).sub(Y.scale(w)).add(Z.scale(h)), new M(0x53433c));
      print(p.sub(X.scale(0.001)), Y.scale(-w), Z.scale(h), l, t, dx, dy, 0.17);
    };
    placard(back - 0.873, 1.885, 0.554, 0.198, 301, 2, 199, 69);
    placard(back - 0.251, 1.893, 0.418, 0.079, 66, 39, 151, 29);
    placard(back - 0.704, 0.618, 0.126, 0.158, 231, 376, 47, 70);
  } else {
    if (index == 1) {
      B(x + 0.066, y + 0.065, 1.014, x + 0.105, back - 0.071, 2.089, new M(0x2e2324));
      magnets(new V(x + 0.063, back - 0.074, 0.842), Y.scale(-1), back - y - 0.176, 11, 2, 6);
      for (let i = 0; i < 11; i++) {
        let p = new V(x + 0.047, back - 0.161 - i * 0.111, 1.208);
        let reach = vary.sample(0.097, 0.133);
        rod(p.clone(), p.sub(X.scale(reach)), 0.0032, new M(silver), 7);
        for (let j = 0; j < 3; ++j) {
          let f = p.sub(X.scale(reach - 0.013 - j * 0.023)).sub(Z.scale(0.018));
          ring(f.clone(), Y.clone(), Z.clone(), 0.0182, 0.0024, new M(0xb6afaa, 0.56), 10);
          rod(f.sub(Z.scale(0.015)), f.add(Y.scale(0.011)).sub(Z.scale(0.042)), 0.003, new M(steel), 5);
          let q = f.add(Y.scale(0.012)).sub(Z.scale(0.076));
          box(
            q.sub(X.scale(0.005)).sub(Y.scale(0.023)).sub(Z.scale(0.034)),
            q.add(X.scale(0.005)).add(Y.scale(0.023)).add(Z.scale(0.034)),
            new M(0xa29986, 0.46),
          );
          print(
            q.sub(X.scale(0.0054)).add(Y.scale(0.021)).sub(Z.scale(0.031)),
            Y.scale(-0.042),
            Z.scale(0.062),
            4 + i * 37.7,
            82 + (i % 5) * 41.3,
            32,
            27,
            0.49,
          );
        }
      }
      for (let i = 0; i < 2; i++) {
        tray(x - 0.052, y, r, back, 0.537 + 0.312 * i, i);
      }
    } else {
      B(r - 0.098, y + 0.046, 0.476, r - 0.054, back - 0.054, 2.1, new M(0x463130));
      banner(r, y, back);
      for (let b of [y + 0.052, back - 0.077]) {
        pole(r - 0.179, b, 0.34, 2.094, 0.012, duplicate(edge), 8);
      }
      for (let i = 0; i < 4; i++) {
        tray(x - 0.083, y, r - 0.15, back, 0.558 + 0.301 * i, i);
      }
      rod(new V(r - 0.124, y + 0.069, 1.98), new V(r - 0.124, back - 0.069, 1.98), 0.0098, new M(steel), 8);
      for (let k = 0; k < 5; k++) {
        let q = new V(r - 0.154, y + 0.146 + k * 0.278, 1.989);
        ring(q.clone(), X.clone(), Z.clone(), 0.032, 0.0042, new M(0x95887b, 0.39), 10);
      }
      for (let b of [3.235, 3.597, 3.94]) {
        let a = new V(r - 0.094, b, 1.835);
        rod(a.clone(), a.sub(X.scale(0.178)), 0.006, new M(silver), 6);
        rod(a.sub(X.scale(0.178)), a.sub(X.scale(0.178)).add(Z.scale(0.028)), 0.006, new M(silver), 6);
      }
      for (let i = 0; i < 6; i++) {
        let z = 0.412 + i * 0.139;
        B(r - 0.14, y + 0.071, z, r - 0.019, back - 0.061, z + 0.119, new M(0x88837a, 0.22));
      }
    }
  }
  block(x - (index == 2 ? 0.092 : 0.062), y - 0.027, r + 0.012, back);
}

export function canopy(l, r, y, z, spans, fabric) {
  let pitch = (r - l) / spans;
  let zinc = new M(0x99928a, 0.34);
  let along = (x, t) => {
    return new V(x, y + (4.645 - y) * t, z + ((fabric ? 3.078 : 2.779) - z) * t);
  };
  for (let j = 0; j < spans; j++) {
    let a = l + pitch * j;
    patchMesh(12, 7, fabric ? new M(0x9c1822, 0.05) : new M(0xc11a26, 0.23), (u, t) => {
      return along(a + pitch * u, t).sub(
        Z.scale((0.021 + 0.014 * Math.sin(t * PI)) * Math.sin(u * PI) + 0.006 * Math.sin(u * 31.42) * t * (1 - t)),
      );
    });
  }
  for (let i = 0; i <= spans; i++) {
    let x = l + pitch * i;
    rod(along(x, 0).sub(Z.scale(0.017)), along(x, 1).sub(Z.scale(0.017)), 0.019, duplicate(zinc), 10);
    if (fabric) {
      let a = along(x, 0.005).sub(Z.scale(0.022)),
        b = along(x, 0.535)
          .sub(Z.scale(0.132))
          .add(X.scale(i == spans ? -0.203 : 0.203)),
        c = along(x, 0.99).sub(Z.scale(0.22));
      rod(a.clone(), b.clone(), 0.023, duplicate(zinc));
      rod(b.clone(), c.clone(), 0.023, duplicate(zinc));
      rod(b.sub(Z.scale(0.024)), b.add(Z.scale(0.025)), 0.034, new M(iron), 9);
      B(x - 0.054, 4.591, c.z - 0.052, x + 0.054, 4.701, c.z + 0.338, new M(iron));
    }
  }
  rod(along(l, 0).sub(Z.scale(0.023)), along(r, 0).sub(Z.scale(0.023)), 0.026, duplicate(zinc), 10);
  if (fabric) {
    rod(along(l, 0), along(r, 0), 0.039, new M(0x7b1820), 12);
    let count = Math.trunc((r - l) / 0.19);
    patchMesh(count * 6, 3, new M(0x891923), (u, t) => {
      return new V(
        l + (r - l) * u,
        y - 0.015 - 0.023 * t,
        z - 0.102 * t - 0.045 * t * Math.abs(Math.sin(count * PI * u)),
      );
    });
    for (let x of [l, r]) {
      rod(new V(x, y, z - 0.066), new V(x, y, z + 0.064), 0.056, duplicate(zinc), 10);
    }
    let plate = along(r - 0.12, 0.013);
    rod(plate.clone(), plate.sub(Z.scale(0.078)), 0.033, new M(cream), 10);
    let pivot = plate.sub(Z.scale(0.075)),
      axis = new V(-0.68, 0.3, -0.52).unit();
    rod(pivot.sub(axis.scale(0.023)), pivot.add(axis.scale(0.142)), 0.057, new M(0xd1cbc1, 0.2), 16);
    rod(pivot.add(axis.scale(0.139)), pivot.add(axis.scale(0.15)), 0.049, new M(black), 16);
    rod(pivot.add(axis.scale(0.15)), pivot.add(axis.scale(0.155)), 0.028, new M(0x19222b, 0.77), 14);
    for (let j = 0; j < 10; j++) {
      let cord = (t) => {
        return pivot.add(X.scale(0.113 * t)).add(Z.scale(0.073 * t - 0.054 * Math.sin(PI * t)));
      };
      rod(cord(0.1 * j), cord(0.1 * (j + 1)), 0.005, new M(0x5b5047), 6);
    }
  } else {
    for (let t of [0.33, 0.67]) {
      rod(along(l, t).sub(Z.scale(0.036)), along(r, t).sub(Z.scale(0.036)), 0.014, new M(iron), 8);
    }
    for (let x of [l, r]) {
      rod(new V(x, 4.635, 3.687), along(x, 0.004), 0.008, new M(steel), 6);
      B(x - 0.032, 4.604, 2.728, x + 0.032, 4.714, 3.192, new M(0x544034, 0.25));
    }
  }
}

export function giftShop() {
  group('N / gift display rails and fascia');
  canopy(116.207, 117.792, 2.459, 2.472, 2, false);
  canopy(117.832, 122.448, 2.324, 2.451, 3, true);
  cart(117.037, 2.811, 0.621, 0);
  cart(117.972, 2.985, 0.575, 1);
  cart(121.641, 2.934, 0.698, 2);
  surplus();
}
