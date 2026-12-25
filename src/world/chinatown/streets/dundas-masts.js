import { fade, triangle, WornSlab } from './paving.js';
import { quad, PI, rod, box, tile, pole as _pole, iron, B } from '../core/geometry.js';
import { M, scene, block, group } from '../../../engine/geometry/context.js';
import { lerp, V, duplicate } from '../../../engine/geometry/math.js';
import { faded, Variation } from '../buildings/shopfit.js';
import { Z, X, Y } from '../../../simulation/chinatown/coordinates.js';
import { Pipe } from './gift-mast.js';
import { patchMesh } from '../core/shapes.js';
import { rolled } from '../core/craft.js';

// Wrap a notice around the cylinder. The print follows the curled corner
// and shares the small folds of the paper, including the torn lower edge.
export function bills(shaft, r, s, z, w, h, paper, style) {
  let rot = r.sample(-0.088, 0.088),
    curl = r.sample(0.001, 0.008);
  let at = (u, v, extra = 0) => {
    let q = s + w * (u - 0.5),
      a = z + h * v;
    let turn = curl * Math.pow(u, 6) * (1 - 0.8 * v);
    let torn = style == 2 || style == 0 ? 0 : 0.019 * fade(0.37, 0.013, v) * fade(0.37, 0.06, u);
    return shaft.at(
      q + rot * (a - z),
      a - rot * (q - s) + torn,
      (style == 2 ? 0.00738 : style ? 0.00579 : 0.00348) + turn + extra,
    );
  };
  for (let i = 0; i < 12; i++) {
    for (let j = 0; j < 5; j++) {
      let a = i / 12,
        b = (i + 1) / 12,
        c = j / 5,
        d = (j + 1) / 5;
      quad(at(a, c), at(b, c), at(b, d), at(a, d), new M(paper));
    }
  }
  let ink = (x, y, width, height, col) => {
    let n = Math.max(1, Math.trunc(Math.ceil(width * 13)));
    for (let i = 0; i < n; i++) {
      let a = x + (width * i) / n,
        b = x + (width * (i + 1)) / n;
      quad(at(a, y, 0.00066), at(b, y, 0.00066), at(b, y + height, 0.00066), at(a, y + height, 0.00066), new M(col));
    }
  };
  if (style == 2) {
    ink(0.026, 0.032, 0.015, 0.933, 0xf4d5a0);
    ink(0.959, 0.032, 0.015, 0.933, 0xe6b17a);
    ink(0.026, 0.032, 0.947, 0.011, 0xe6b17a);
    ink(0.026, 0.952, 0.947, 0.013, 0xf4d5a0);
    for (let i = 0; i < 9; i++) {
      let x = 0.092 + 0.093 * i;
      ink(x, 0.811, 0.019, 0.098, 0xffc639);
      if (i != 2) {
        ink(x, 0.897, 0.076, 0.018, 0xe4b52d);
      }
      if (i != 7) {
        ink(x, 0.811, 0.075, 0.021, 0xfbc537);
      }
      if (i % 3) {
        ink(x + 0.058, 0.818, 0.019, 0.091, 0xeabc35);
      }
      if (i == 1 || i == 3 || i == 6) {
        ink(x + 0.012, 0.858, 0.055, 0.014, 0xd99e21);
      }
    }
    for (let i = 0; i < 4; i++) {
      let x = 0.147 + (i % 2) * 0.377,
        y = 0.208 + Math.trunc(i / 2) * 0.274;
      ink(x, y, 0.31, 0.227, i == 2 ? 0xe7ba89 : 0x672424);
      ink(x + 0.082, y + 0.021, 0.17, 0.129, i == 2 ? 0x9b3549 : 0x321720);
      ink(x + 0.105, y + 0.115, 0.099, 0.083, 0xeab084);
      ink(x + 0.106, y + 0.171, 0.109, 0.045, 0x411d1b);
      ink(x + 0.016, y + 0.006, 0.23, 0.021, 0xf0c5a8);
    }
    ink(0.261, 0.698, 0.46, 0.03, 0xe9a364);
    ink(0.131, 0.125, 0.711, 0.016, 0xffcc8b);
    ink(0.24, 0.081, 0.54, 0.011, 0xe6b17a);
  } else {
    let col = style == 1 ? 0x23362d : 0x353132;
    for (let i = 0; i < 6; i++) {
      let x = 0.091 + i * 0.136;
      ink(x, 0.756, 0.021, 0.11, col);
      ink(x, 0.83, 0.103, 0.024, col);
      if (i % 3) {
        ink(x + 0.067, 0.76, 0.023, 0.12, col);
      }
      if (i == 0 || i == 2) {
        ink(x + 0.021, 0.816, 0.044, 0.013, col);
      }
      if (i % 2) {
        ink(x + 0.025, 0.763, 0.083, 0.011, col);
      }
    }
    for (let i = 0; i < (style == 1 ? 4 : 7); i++) {
      let y = 0.651 - i * (style == 1 ? 0.108 : 0.076);
      ink(0.11, y, r.sample(0.37, 0.66), style == 1 ? 0.044 : 0.019, col);
      if (i % 2) {
        ink(0.782, y, 0.115, 0.017, col);
      }
    }
    ink(0.342, 0.083, 0.51, 0.012, col);
    ink(0.079, 0.693, 0.829, 0.005, col);
  }
}

export function marker(p, outline, width, ink, lift = 0.0056) {
  let [u, v] = outline[0];
  for (let q of outline.slice(1)) {
    let [x, y] = q;
    let l = Math.hypot(x - u, y - v);
    let n = 1 + Math.trunc(l / 0.008);
    let du = (width * (v - y)) / l,
      dv = (width * (x - u)) / l;
    let at = (k, side) => {
      let t = k / n;
      return p.at(lerp(u, x, t) + side * du - (ink == 0x211e20 ? 0.008 : 0.019), lerp(v, y, t) + side * dv, lift);
    };
    for (let i = 0; i < n; i++) {
      quad(at(i, -1), at(i + 1, -1), at(i + 1, 1), at(i, 1), new M(ink));
    }
    u = x;
    v = y;
  }
}

// Wrinkled red bag resting against the west foot of the Huron pole.
// Uneven volume lobes, gathered loose folds and thin raised handles.
export function postsBag(o, ground, r) {
  let mast = o.clone();
  o.x -= 0.132;
  o.y += 0.157;
  let z = ground.height(o.clone());
  o.z = z;
  let n = 42;
  let previous = Array.from({ length: 42 }, () => new V()),
    row = Array.from({ length: 42 }, () => new V());
  for (let j = 0; j < 11; j++) {
    let t = j * 0.1;
    let bulge = 0.68 + 0.461 * Math.sin(t * PI) - 0.34 * t;
    for (let i = 0; i < n; i++) {
      let a = (2 * PI * i) / n;
      let pleat =
        0.127 * Math.sin(7 * a - 1.71 * t) + 0.079 * Math.sin(11 * a + 2.74 * t) + 0.038 * Math.cos(23 * a - 2 * t);
      let thickness = bulge * (1 + pleat + r.sample(-0.055, 0.061));
      row[i] = o.add(
        new V(
          0.062 * thickness * Math.cos(a) + 0.016 * t,
          0.079 * thickness * Math.sin(a) + 0.013 * t,
          0.112 * t * (1 + 0.125 * Math.sin(5 * a + 1.19 * t) + r.sample(-0.035, 0.036)),
        ),
      );
      let delta = row[i].sub(mast);
      delta.z = 0;
      if (delta.len() < 0.1395) {
        row[i] = row[i].add(delta.unit().scale(0.1395 - delta.len()));
      }
      if (!j) {
        row[i].z = ground.height(row[i].clone()) - 0.0014;
      }
    }
    for (let i = 0; i < n; i++) {
      let k = (i + 1) % n;
      let base = j >= 9 ? 0xc28f8a : (i == 23 || i == 20 || i == 22) && j < 6 ? 0xce7042 : 0xa9323e;
      if (i % 9 == 4 && j > 4) {
        base = 0xb86068;
      }
      if (i % 7 == 5 && j > 7) {
        base = 0xe4beb5;
      }
      let tone = new M(faded(base, r.sample(0.846, 1.16)), 0.41);
      if (j) {
        let a = previous[i].clone(),
          b = previous[k].clone(),
          c = row[k].clone(),
          d = row[i].clone();
        triangle(a.clone(), b.clone(), c.clone(), duplicate(tone));
        triangle(a.clone(), c.clone(), d.clone(), new M(faded(tone.col | 0, 0.957), 0.33));
        if (i % 3 == 0 && j > 2) {
          let f = a.add(b.sub(a).scale(0.214)),
            g = d.add(c.sub(d).scale(0.12));
          let edge = b.sub(a).cross(d.sub(a)).unit().scale(0.00069);
          quad(a.clone(), f.add(edge), g.add(edge), d.clone(), new M(faded(base, j > 7 ? 1.32 : 1.16), 0.57));
        }
      }
      if (j == 10) {
        triangle(row[i].clone(), row[k].clone(), o.add(new V(0.019, 0.014, 0.101)), new M(0x7f2622));
      }
    }
    previous = row.slice();
  }
  for (let k of [0, 1]) {
    let last = new V();
    for (let i = 0; i <= 14; i++) {
      let t = i / 14;
      let q = o.add(
        new V(0.023 + k * 0.006 - 0.035 * Math.sin(PI * t), -0.014 + 0.05 * t, 0.087 + 0.063 * Math.sin(PI * t)),
      );
      if (i) {
        rod(last.clone(), q.clone(), 0.003, new M(k ? 0xd09c99 : 0xc78881, 0.26), 4);
      }
      last = q;
    }
  }
}

// Closely-spaced zinc bands clamp a single conduit to the back.
export function strap(p, z, width, m, lean = 0) {
  let at = (k, t) => {
    let a = (k * 2 * PI) / 36;
    return p.at(a * p.radius, z + t * width + lean * Math.cos(a), 0.0064);
  };
  for (let k = 0; k < 36; k++) {
    quad(at(k, 0), at(k + 1, 0), at(k + 1, 1), at(k, 1), m);
  }
  let b = p.at(-0.039, z + lean + 0.5 * width, 0.007);
  box(b.sub(new V(0.008, 0.008, 0.009)), b.add(new V(0.002, 0.011, 0.009)), m);
}

// Mastic around a local slab repair. These cuts span slab boundaries,
// so sample the actual casts and joints along both flanks of the bead.
export function perimeter(x, ground) {
  let r = new Variation(x * 7.418);
  let a = x - (x == 44.6 ? 0.476 : 0.326),
    b = x + r.sample(0.306, 0.392);
  let lo = r.sample(1.293, 1.326),
    hi = r.sample(1.864, 1.924);
  let corners = [new V(a, lo, 0), new V(b, lo, 0), new V(b, hi, 0), new V(a, hi, 0), new V(a, lo, 0)];
  for (let k = 0; k < 4; k++) {
    let axis = corners[k + 1].sub(corners[k].clone()),
      n = Z.cross(axis).unit();
    let count = Math.trunc(axis.len() / 0.016);
    let old = Array.from({ length: 3 }, () => new V());
    for (let i = 0; i <= count; i++) {
      let p = corners[k].add(axis.scale(i / count));
      let width = r.sample(0.0034, 0.0056);
      let at = (offset, raise) => {
        let q = p.add(n.scale(offset));
        q.z = ground.height(q.clone()) + raise;
        return q;
      };
      let row = [
        at(-width, -0.00041),
        at(r.sample(-0.00041, 0.00041), r.sample(0.00067, 0.00125)),
        at(width, -0.00041),
      ];
      if (i) {
        for (let j = 0; j < 2; j++) {
          let mat = new M(faded(0x443b34, r.sample(0.79, 1.15)));
          triangle(old[j].clone(), row[j].clone(), row[j + 1].clone(), mat);
          triangle(old[j].clone(), row[j + 1].clone(), old[j + 1].clone(), mat);
        }
      }
      old = row.slice();
    }
  }
}

export function fieldPost(x, ground) {
  let last = x == 140.5,
    menu = x == 86.4;
  if (!last) {
    perimeter(x, ground);
  }
  let r = new Variation(x * 1.64);
  let radius = last ? 0.139 : menu ? 0.112 : 0.115;
  let p = new Pipe(new V(x, 1.54, 0), radius);
  let start = scene.v.length;
  patchMesh(
    40,
    32,
    tile('grit', 1.22),
    (u, t) => {
      let a = u * 2 * PI;
      let rough = Math.sin(a * 9 + 1.65 * t) + 0.52 * Math.cos(a * 22 - 3 * t);
      return p.at(a * radius, 0.131 + 3.004 * t, 0.00079 * rough);
    },
    true,
  );
  for (let i = start; i < scene.v.length; i++) {
    let a = scene.v[i];
    let ox = fade(0.69, 0.144, a.p.z);
    let dust = WornSlab.variation(38 * a.u, 21 * a.v);
    a.rgb = faded(0xf9f5ee, (0.916 + 0.123 * dust) * (1 - 0.39 * ox)) >>> 0;
    a.v *= 4.1;
  }
  p.weather(r, last ? 487 : 193, false);
  let pipe = p.at(-radius * 1.81, 0.11, 0.016);
  _pole(pipe.x, pipe.y, 0.115, 4.55, 0.019, new M(0x514b46, 0.22), 9);
  for (let z of [0.481, 1.637, 2.171, 3.027, 4.412]) {
    let a = p.at(-radius * 1.81, z, -0.011),
      b = p.at(-radius * 1.81, z, 0.017);
    rod(a.clone(), b.clone(), 0.018, new M(iron), 7);
    _pole(pipe.x, pipe.y, z - 0.012, z + 0.012, 0.024, new M(0x8d8477), 10);
  }
  for (let c of [p, new Pipe(new V(pipe.x, pipe.y, 0), 0.019)]) {
    let point = (i, expansion, lift) => {
      let a = c.at((i * 2 * PI * c.radius) / 39, 0, expansion);
      a.z = ground.height(a.clone()) + lift;
      return a;
    };
    for (let i = 0; i < 39; i++) {
      let d = (j) => {
        return 0.008 + 0.004 * Math.sin((11 * 2 * PI * j) / 39);
      };
      quad(
        point(i, -0.004, 0.0014),
        point(i, d(i), -0.00057),
        point(i + 1, d(i + 1), -0.00057),
        point(i + 1, -0.004, 0.0014),
        new M(faded(0x54473f, r.sample(0.72, 1.19))),
      );
    }
  }
  for (let j = 0; j < (last ? 53 : 22); j++) {
    let s = r.sample(-0.206, 0.208),
      z = r.sample(0.815, 2.707);
    p.scrap(r, s, z, r.sample(0.012, 0.058), r.sample(0.028, 0.117), j % 3 ? 0xb1a79b : 0x877972, 0.00188);
  }
  if (last) {
    let zinc = new M(0x928e83, 0.39);
    for (let z of [1.239, 1.626, 1.825, 1.908, 1.961, 2.007, 2.762, 2.805]) {
      strap(p, z, 0.013, duplicate(zinc), r.sample(-0.012, 0.011));
    }
    strap(p, 0.386, 0.007, new M(0xb1a795), -0.013);
    bills(p, r, -0.129, 0.717, 0.096, 0.231, 0xd7d1bf, 0);
    bills(p, r, -0.058, 1.079, 0.187, 0.158, 0xc3c0b9, 0);
    bills(p, r, -0.116, 1.293, 0.115, 0.225, 0xaea99e, 0);
    bills(p, r, 0.027, 1.338, 0.096, 0.186, 0xdbd7cd, 0);
    bills(p, r, -0.096, 1.695, 0.111, 0.088, 0xd6d0c4, 0);
    p.scrap(r, -0.072, 1.522, 0.08, 0.027, 0x938787, 0.006);
    bills(p, r, -0.027, 0.86, 0.151, 0.207, 0xa41e2b, 2);
    bills(p, r, -0.138, 0.571, 0.102, 0.171, 0x8fb99b, 1);
    marker(
      p,
      [
        [0.018, 0.19],
        [0.072, 0.175],
        [0.081, 0.198],
        [0.066, 0.229],
        [0.021, 0.255],
        [0.016, 0.281],
        [0.04, 0.29],
        [0.085, 0.291],
      ],
      0.0058,
      0x851f29,
    );
    marker(
      p,
      [
        [0.078, 0.318],
        [0.039, 0.316],
        [0.004, 0.334],
        [0.007, 0.354],
        [0.038, 0.368],
        [0.091, 0.37],
      ],
      0.0057,
      0x791922,
    );
    marker(
      p,
      [
        [-0.016, 0.386],
        [0.016, 0.387],
        [0.056, 0.392],
        [0.09, 0.39],
      ],
      0.0042,
      0x892323,
      0.0084,
    );
    marker(
      p,
      [
        [0.045, 0.37],
        [0.044, 0.461],
        [0.031, 0.426],
        [-0.012, 0.392],
      ],
      0.0047,
      0x75121b,
    );
    marker(
      p,
      [
        [-0.079, 0.738],
        [-0.059, 0.763],
        [-0.019, 0.754],
        [-0.001, 0.721],
        [-0.021, 0.669],
        [-0.049, 0.652],
        [-0.053, 0.726],
        [-0.001, 0.723],
        [0.034, 0.68],
        [0.048, 0.614],
        [0.014, 0.576],
        [-0.053, 0.581],
        [-0.071, 0.535],
        [-0.111, 0.553],
        [-0.095, 0.578],
        [-0.06, 0.557],
        [-0.026, 0.514],
        [-0.056, 0.493],
        [-0.089, 0.501],
        [-0.108, 0.526],
      ],
      0.0071,
      0x211e20,
      0.0069,
    );
    for (let s of [-0.003, 0.044]) {
      rod(p.at(s - 0.013, 0.484, 0.004), p.at(s - 0.013, 0.484, 0.006), 0.009, new M(0x201b1b), 8);
    }
    B(x + 0.061, 1.156, 1.853, x + 0.077, 1.521, 2.328, new M(0x807f7c, 0.28));
    for (let z of [1.911, 2.278]) {
      rod(new V(x + 0.06, 1.367, z), new V(x + 0.063, 1.541, z), 0.011, duplicate(zinc), 8);
      rod(new V(x + 0.054, 1.32, z), new V(x + 0.078, 1.32, z), 0.009, new M(iron), 7);
    }
    postsBag(p.p.clone(), ground, r);
  } else {
    if (menu) {
      patchMesh(27, 9, tile('poleEast'), (u, t) => {
        return p.at(radius * ((u - 0.5) * 2.97 - 0.49), 0.435 + 1.36 * t, 0.0029);
      });
      marker(
        p,
        [
          [-0.166, 0.34],
          [-0.094, 0.395],
          [-0.063, 0.323],
          [-0.084, 0.255],
          [-0.112, 0.298],
          [-0.039, 0.433],
          [0.074, 0.359],
        ],
        0.0051,
        0xa29a91,
      );
    }
    for (let k = 0; k < 5; k++) {
      p.sticker(r, r.sample(-0.127, 0.146), 1.854 + 0.175 * k, 0.085, 0.091, k);
    }
    for (let z of [0.773, 1.786, 2.687]) {
      strap(p, z, 0.018, new M(0x7b766f, 0.36));
    }
    bills(p, r, -0.026, 1.381, 0.139, 0.196, 0xc6c1bc, 0);
    bills(p, r, -0.047, 1.145, 0.122, 0.185, 0x95b7a1, 1);
  }
}

export function cabinet() {
  let r = new Variation(91.7);
  let x = 44.186,
    y = 1.305,
    w = 0.387,
    d = 0.211;
  let metal = new M(0x686663, 0.169),
    cap = new M(0x827d77, 0.19);
  B(x + 0.018, y + 0.02, 0.119, x + d - 0.018, y + w - 0.02, 0.188, new M(iron));
  rolled(new V(x, y, 0.172), new V(x + d, y + w, 1.487), 0.012, metal, 2);
  rolled(new V(x - 0.006, y - 0.003, 1.48), new V(x + d + 0.006, y + w + 0.003, 1.5), 0.007, duplicate(cap), 2);
  block(x - 0.008, y - 0.006, x + d + 0.006, y + w + 0.008);
  for (let k = 0; k < 6; k++) {
    let b = y + 0.013 + 0.061 * k;
    B(x - 0.006, b, 0.182, x + 0.002, b + 0.055, 0.561, new M(faded(0x918883, r.sample(0.87, 1.14)), 0.22));
  }
  for (let k = 0; k < 4; k++) {
    let a = x + 0.009 + 0.049 * k;
    B(a, y + w - 0.002, 0.182, a + 0.043, y + w + 0.006, 0.561, new M(faded(0x837f7b, r.sample(0.91, 1.08)), 0.22));
  }
  for (let z of [0.608, 0.882, 1.194, 1.391]) {
    _pole(x - 0.004, y + 0.019, z, z + 0.083, 0.009, new M(0x332e2d), 8);
  }
  for (let front of [true, false]) {
    let point = (u, v, h) => {
      return front ? new V(x - h, y + w - u, v) : new V(x + d - u, y + w + h, v);
    };
    let patch = (a, b, c, e, h, col) => {
      quad(point(a, b, h), point(c, b, h), point(c, e, h), point(a, e, h), new M(col));
    };
    let paper = [0x5c5051, 0x635650, 0x847b73, 0xacaba1, 0xb4aa96, 0x403938, 0x262525, 0x535957];
    for (let j = 0; j < 96; j++) {
      let a = r.sample(0.01, (front ? w : d) - 0.06),
        b = r.sample(0.597, 1.43),
        h = r.sample(0.007, 0.055);
      let width = r.sample(0.009, 0.053),
        depth = 0.00058 + j * 0.000022;
      let low = point(a, b, depth),
        hi = point(a + width, b + h, depth);
      let right = point(a + width, b + 0.12 * h, depth + 0.00031);
      let chip = point(a + width * 0.58, b + h * 0.94, depth + 0.00072);
      quad(low.clone(), right.clone(), hi.clone(), chip.clone(), new M(paper[j % 8]));
      triangle(
        low.clone(),
        chip.clone(),
        point(a + 0.12 * width, b + 0.71 * h, depth),
        new M(faded(paper[j % 8], 0.94)),
      );
    }
    let a = front ? 0.201 : 0.072,
      b = front ? 0.83 : 1.052,
      k = front ? 0.123 : 0.104;
    patch(a, b, a + k, b + 0.196, 0.0031, front ? 0xc5beb4 : 0xe04688);
    for (let j = 0; j < 10; j++) {
      patch(a + 0.011, b + 0.025 + j * 0.015, a + r.sample(0.068, k - 0.011), b + 0.029 + j * 0.015, 0.0034, 0x43222e);
    }
    for (let j = 0; j < 7; j++) {
      let u = r.sample(0.036, (front ? w : d) - 0.042),
        v = r.sample(0.711, 1.451);
      let h = r.sample(0.026, 0.061);
      patch(u - 0.029, v - h, u + 0.029, v, 0.00335, j % 2 ? 0xb9aea1 : 0x302d2d);
      for (let k = 1; k <= 3; k++) {
        patch(
          u - 0.024,
          v - (k * h) / 4,
          u + r.sample(0.008, 0.026),
          v - (k * h) / 4 + 0.003,
          0.00377,
          j % 2 ? 0x332e2a : 0xc7beb7,
        );
      }
    }
    let old = new V();
    for (let j = 0; j < 95; j++) {
      let t = j * 0.201;
      let p = point(
        (front ? w : d) * (0.48 + 0.411 * Math.cos(t)),
        0.245 + t * 0.059 + 0.078 * Math.sin(t * 4),
        0.0081,
      );
      if (j) {
        let off = (front ? X : Y).cross(p.sub(old)).unit().scale(0.0044);
        quad(old.sub(off), p.sub(off), p.add(off), old.add(off), new M(front ? 0x96504d : 0x312e2e));
      }
      old = p;
    }
  }
}

export function curbPosts(ground) {
  group('Street / concrete poles and Huron flyers');
  for (let x of [26.7, 44.6, 86.4, 140.5]) {
    fieldPost(x, ground);
  }
  group('Street / service cabinet');
  cabinet();
}
