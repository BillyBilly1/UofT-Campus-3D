import { M, scene, group } from '../../../engine/geometry/context.js';
import { rod, PI, quad, steel, box, cream } from '../../../world/chinatown/core/geometry.js';
import { mopedsRadius, axle, part, position, bind } from '../../../simulation/chinatown/moped-motion.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/chinatown/coordinates.js';
import { patchMesh, oval, loft, Slice, sqsign } from '../../../world/chinatown/core/shapes.js';
import { emit } from '../../cast/chinatown/portrait.js';

export const blackRubber = new M(0x19191e, 0.067);

export const moulding = new M(0x26242b, 0.223);

export const satin = new M(0x77777f, 0.426);

export const machined = new M(0xb7b9ba, 0.698);

export const blackPaint = new M(0x24252b, 0.438);

export function cable(a, b, c, r, m, count = 7) {
  let last = a.clone();
  for (let j = 1; j <= count; j++) {
    let s = j / count;
    let p = a
      .scale((1 - s) * (1 - s))
      .add(b.scale(2 * s * (1 - s)))
      .add(c.scale(s * s));
    rod(last.clone(), p.clone(), r, m, 6);
    last = p;
  }
}

export function mopedsWheel(i, k, paint) {
  let r = mopedsRadius[i],
    x = k ? -axle[i] : axle[i];
  let o = new V(x, 0, r);
  scene.joint = (part(i) + 1 + k) >>> 0;
  let radial = (t) => {
    return X.scale(Math.cos(t)).add(Z.scale(Math.sin(t)));
  };
  let lathe = (radius, depth, width, mat, n) => {
    patchMesh(
      40,
      n,
      mat,
      (f, g) => {
        return o
          .add(radial(2 * PI * f).scale(radius + depth * Math.cos(g * 2 * PI)))
          .sub(Y.scale(width * Math.sin(g * 2 * PI)));
      },
      true,
    );
  };
  lathe(r - 0.047, 0.047, 0.057, duplicate(blackRubber), 14);
  lathe(0.153, 0.012, 0.049, duplicate(satin), 8);
  lathe(0.143, 0.01, 0.037, duplicate(blackPaint), 8);
  for (let j = 0; j < 44; j++) {
    let a = (PI * j) / 22;
    for (let s of [-1, 1]) {
      let tread = (da, y, d) => {
        return o.add(radial(a + da * s).scale(r + d - 0.0146 * y * y)).add(Y.scale(0.041 * y * s));
      };
      quad(
        tread(0, 0.03, 0.0006),
        tread(0.021, 0.03, 0.0007),
        tread(0.096, 0.95, 0.0003),
        tread(0.07, 0.95, 0.0008),
        new M(0x111114),
      );
    }
  }
  for (let side of [-1, 1]) {
    let hub = o.add(Y.scale(0.028 * side));
    for (let j = 0; j < 6; ++j) {
      let d = radial((PI * j) / 3),
        t = d.cross(Y);
      let p = (a, b) => {
        return hub.add(d.scale(a)).add(t.scale(b));
      };
      quad(p(0.041, -0.015), p(0.15, -0.043), p(0.15, -0.022), p(0.041, 0.012), new M(k ? 0x49454f : 0x787980));
      rod(p(0.04, 0.002), p(0.141, 0.035), 0.005, duplicate(moulding), 6);
      let nut = p(0.035, 0).add(Y.scale(0.013 * side));
      rod(nut.clone(), nut.add(Y.scale(0.014 * side)), 0.006, duplicate(satin), 6);
    }
  }
  rod(o.sub(Y.scale(0.047)), o.add(Y.scale(0.047)), k ? 0.108 : 0.043, duplicate(blackPaint), 24);
  let disk = o.sub(Y.scale(0.043));
  rod(disk.clone(), disk.sub(Y.scale(0.005)), 0.103, duplicate(satin), 30);
  rod(disk.sub(Y.scale(0.005)), disk.sub(Y.scale(0.008)), 0.069, duplicate(blackPaint), 24);
  for (let j = 0; j < 20; ++j) {
    let q = disk.add(radial(j * PI * 0.1).scale(0.088)).sub(Y.scale(0.005));
    rod(q.clone(), q.sub(Y.scale(0.001)), 0.0041, duplicate(blackRubber), 6);
  }
  rod(o.sub(Y.scale(0.089)), o.add(Y.scale(0.089)), 0.015, new M(steel), 10);
  scene.joint = part(i) >>> 0;
  patchMesh(28, 9, paint, (a, b) => {
    let h = PI * (b - 0.5);
    return o
      .add(radial(PI * (0.163 + a * 0.831)).scale(r + 0.018 + 0.022 * Math.cos(h)))
      .add(Y.scale(0.088 * Math.sin(h)));
  });
  for (let s of [-1, 1]) {
    let nut = o.add(Y.scale(0.086 * s));
    rod(nut.clone(), nut.add(Y.scale(0.01 * s)), 0.018, duplicate(satin), 6);
    if (!k) {
      let start = o.add(Y.scale(0.075 * s)),
        end = new V(x - 0.139, 0.079 * s, 0.761);
      rod(start.clone(), end.clone(), 0.019, duplicate(satin), 10);
      rod(start.sub(Z.scale(0.017)), start.add(end.sub(start).scale(0.426)), 0.028, duplicate(moulding), 10);
      rod(start.add(end.sub(start).scale(0.57)), end.clone(), 0.032, duplicate(blackPaint), 10);
      rod(start.add(end.sub(start).scale(0.57)), start.add(end.sub(start).scale(0.63)), 0.036, duplicate(satin), 9);
    } else {
      let p = o.add(Y.scale(0.097 * s));
      rod(p.clone(), new V(-0.281, 0.098 * s, 0.277), 0.037, duplicate(moulding), 10);
      let q = new V(-0.505, 0.117 * s, 0.578);
      rod(p.clone(), q.clone(), 0.012, new M(steel), 8);
      let prior = p.clone();
      for (let a = 1; a <= 80; ++a) {
        let t = p.add(q.sub(p).scale(a / 80)).add(
          X.scale(Math.cos(0.74 * a))
            .add(Y.scale(Math.sin(0.74 * a)))
            .scale(0.021),
        );
        rod(prior.clone(), t.clone(), 0.0045, duplicate(satin), 5);
        prior = t;
      }
    }
  }
  oval(
    o.sub(X.scale(0.076)).sub(Y.scale(0.063)).add(Z.scale(0.058)),
    new V(0.043, 0.027, 0.058),
    duplicate(moulding),
    12,
    8,
    0.644,
  );
}

export function frame(i) {
  let enamel = new M(i ? 0xae1326 : 0xe8e7ea, 0.487),
    trim = new M(0x34303a, 0.39);
  scene.joint = part(i) >>> 0;
  mopedsWheel(i, 0, duplicate(enamel));
  mopedsWheel(i, 1, trim);
  loft(
    new V(),
    1,
    trim,
    [
      new Slice(0.106, 0, 0, 0.332, 0.118),
      new Slice(0.114, 0.016, 0, 0.391, 0.153),
      new Slice(0.154, 0, 0, 0.428, 0.193),
      new Slice(0.184, 0, 0, 0.431, 0.194),
      new Slice(0.202, 0, 0, 0.421, 0.175),
    ],
    26,
    0.413,
  );
  box(new V(-0.368, -0.178, 0.185), new V(0.367, 0.178, 0.22), duplicate(blackRubber));
  for (let h = 0; h < 14; h++) {
    let x = -0.13 + h * 0.029;
    box(new V(x, -0.17, 0.218), new V(x + 0.014, 0.17, 0.222), new M(0x2d2c33));
  }
  loft(
    new V(),
    1,
    duplicate(i ? enamel : blackPaint),
    [
      new Slice(0.216, -0.274, 0, 0.199, 0.124),
      new Slice(0.264, -0.274, 0, 0.203, 0.146),
      new Slice(0.447, -0.319, 0, 0.213, 0.177),
      new Slice(0.524, -0.429, 0, 0.339, 0.186),
      new Slice(0.61, -0.464, 0, 0.363, 0.192),
      new Slice(0.679, -0.422, 0, 0.357, 0.178),
      new Slice(0.707, -0.416, 0, 0.301, 0.171),
    ],
    26,
    0.628,
  );
  oval(new V(-0.424, 0, 0.696), new V(0.401, 0.194, 0.089), duplicate(blackRubber), 26, 12, 0.69);
  patchMesh(
    42,
    5,
    trim,
    (f, t) => {
      let a = 2 * PI * f;
      return new V(-0.424 + 0.403 * sqsign(Math.cos(a), 0.69), 0.195 * sqsign(Math.sin(a), 0.69), 0.692 + 0.014 * t);
    },
    true,
  );
  oval(new V(-0.791, 0, 0.61), new V(0.044, 0.117, 0.043), new M(0xad1224, 0.58), 18, 8, 0.67);
  box(new V(-0.801, -0.082, 0.443), new V(-0.793, 0.082, 0.549), new M(0x292932));
  box(new V(-0.804, -0.078, 0.447), new V(-0.799, 0.078, 0.543), new M(cream));
  for (let j = 0; j < 6; j++) {
    let y = -0.065 + 0.023 * j;
    box(new V(-0.806, y, 0.47), new V(-0.804, y + 0.009, 0.504), new M(0x28466d));
  }
  loft(
    new V(),
    1,
    trim,
    [
      new Slice(0.18, 0.354, 0, 0.112, 0.137),
      new Slice(0.237, 0.371, 0, 0.108, 0.164),
      new Slice(0.457, 0.42, 0, 0.114, 0.175),
      new Slice(0.629, 0.471, 0, 0.126, 0.201),
      new Slice(0.836, 0.423, 0, 0.114, 0.189),
      new Slice(0.919, 0.404, 0, 0.085, 0.102),
    ],
    28,
    0.623,
  );
  loft(
    new V(),
    1,
    duplicate(enamel),
    [
      new Slice(0.451, 0.495, 0, 0.044, 0.131),
      new Slice(0.486, 0.506, 0, 0.059, 0.138),
      new Slice(0.676, 0.522, 0, 0.094, 0.165),
      new Slice(0.814, 0.508, 0, 0.108, 0.171),
      new Slice(0.875, 0.482, 0, 0.118, 0.159),
      new Slice(0.952, 0.439, 0, 0.075, 0.082),
    ],
    24,
    i ? 0.62 : 0.759,
  );
  rod(new V(0.443, 0, 0.71), new V(0.341, 0, 1.059), 0.049, duplicate(moulding), 14);
  if (i) {
    oval(new V(0.549, 0, 0.716), new V(0.091, 0.131, 0.109), duplicate(machined), 20, 10, 0.651);
    oval(new V(0.554, 0, 0.722), new V(0.093, 0.118, 0.091), new M(0x8c999f, 0.83), 20, 10, 0.624);
    for (let s of [1, -1]) {
      let top = new V(0.553, 0.181 * s, 0.875),
        mid = new V(0.616, 0.161 * s, 0.665),
        bot = new V(0.543, 0.154 * s, 0.444);
      cable(new V(0.341, 0.221 * s, 0.188), bot.clone(), mid.clone(), 0.014, duplicate(machined));
      cable(mid.clone(), top.clone(), new V(0.403, 0.179 * s, 0.878), 0.014, duplicate(machined));
      cable(
        mid.clone(),
        mid.add(X.scale(0.083)).sub(Z.scale(0.088)),
        new V(0.65, 0, 0.583),
        0.012,
        duplicate(machined),
      );
    }
  } else {
    let c = new V(0.519, 0, 0.894);
    for (let [d, r, m] of [
      [0.103, 0.108, moulding],
      [0.127, 0.106, blackPaint],
      [0.137, 0.089, machined],
      [0.142, 0.079, trim],
    ]) {
      rod(c.add(X.scale(d - 0.11)), c.add(X.scale(d)), r, m, 24);
    }
    for (let s of [1, -1]) {
      rod(
        c.add(X.scale(0.127)).add(Y.scale(s * 0.027)),
        c.add(X.scale(0.144)).add(Y.scale(s * 0.027)),
        0.019,
        new M(0xc5d3ec, 1.56),
        12,
      );
    }
    for (let j = 0; j < 7; j++) {
      let p = new V(0.616, j * 0.008 - 0.023, 0.64 + j * 0.006);
      rod(p.clone(), p.add(Z.scale(0.014)), 0.0022, new M(0x979ca2, 0.59), 5);
    }
  }
  if (i) {
    for (let s of [-1, 1]) {
      let q = new V(0.624, 0.081 * s, 0.766);
      rod(q.clone(), q.add(X.scale(0.006)), 0.022, new M(0xced4d6, 1.332), 18);
      cable(
        new V(0.543, s * 0.154, 0.839),
        new V(0.594, s * 0.164, 0.747),
        new V(0.592, s * 0.074, 0.653),
        0.007,
        new M(0xe2ddd7, 0.713),
      );
    }
  }
  oval(new V(0.346, 0, 1.021), new V(0.118, 0.201, 0.077), duplicate(i ? enamel : moulding), 18, 10, 0.735);
  for (let s of [-1, 1]) {
    let grip = new V(0.296, s * 0.314, 1.042);
    rod(new V(0.39, 0, 1.019), grip.clone(), 0.018, duplicate(satin));
    rod(grip.sub(Y.scale(s * 0.087)), grip.add(Y.scale(s * 0.048)), 0.025, duplicate(blackRubber));
    rod(
      grip.add(X.scale(0.043)).sub(Y.scale(s * 0.082)),
      grip.add(X.scale(0.037)).add(Y.scale(s * 0.034)),
      0.007,
      duplicate(machined),
      6,
    );
    cable(
      grip.sub(Y.scale(s * 0.061)),
      new V(0.254, s * 0.137, 0.829),
      new V(0.37, 0, 0.746),
      0.0055,
      duplicate(blackRubber),
    );
    let mirror = new V(0.412, s * 0.321, 1.272);
    cable(new V(0.371, 0.195 * s, 1.055), new V(0.42, 0.21 * s, 1.189), mirror.clone(), 0.0066, duplicate(satin));
    oval(mirror.clone(), new V(0.023, 0.054, 0.069), duplicate(i ? blackPaint : enamel), 16, 9, 0.761);
    oval(mirror.sub(X.scale(0.018)), new V(0.008, 0.051, 0.062), new M(0x99afbc, 0.856), 16, 9, 0.656);
    oval(grip.add(X.scale(0.083)), new V(0.061, 0.091, 0.062), duplicate(moulding), 16, 8, 0.67);
    oval(grip.add(X.scale(0.114)), new V(0.042, 0.085, 0.03), duplicate(satin), 16, 6, 0.663);
    rod(new V(-0.7, s * 0.147, 0.587), new V(-0.74, s * 0.154, 0.804), 0.019, duplicate(satin));
    let tail = new V(-0.64, s * 0.198, 0.55);
    oval(tail.clone(), new V(0.052, 0.018, 0.021), new M(0xb6481b, 0.38), 12, 7);
  }
  if (i) {
    oval(new V(-0.742, 0, 0.881), new V(0.223, 0.237, 0.143), duplicate(blackPaint), 21, 13, 0.751);
    oval(new V(-0.742, 0, 0.937), new V(0.227, 0.241, 0.061), duplicate(enamel), 21, 9, 0.66);
  } else {
    loft(
      new V(),
      1,
      new M(0x29272e, 0.113),
      [
        new Slice(0.773, -0.674, 0, 0.169, 0.211),
        new Slice(0.79, -0.674, 0, 0.193, 0.245),
        new Slice(0.983, -0.673, 0, 0.186, 0.244),
        new Slice(1.066, -0.67, 0, 0.174, 0.239),
      ],
      32,
      0.21,
    );
    for (let side of [-1, 1]) {
      let y = 0.246 * side;
      for (let j = 0; j < 5; j++) {
        let x = -0.811 + j * 0.066;
        let q = new V(x, y, 0.812);
        quad(
          q.clone(),
          q.add(X.scale(0.014)).add(Z.scale(0.09)),
          q.add(X.scale(0.023)).add(Z.scale(0.196)),
          q.add(X.scale(0.017)).add(Z.scale(0.051)),
          new M(0x312f35, 0.183),
        );
      }
      let a = new V(-0.847, y, 0.79),
        b = new V(-0.5, y, 1.054);
      for (let z of [0.798, 1.013]) {
        rod(new V(a.x, a.y, z), new V(b.x, a.y, z), 0.004, duplicate(blackRubber), 6);
      }
      for (let x of [-0.805, -0.564]) {
        let q = new V(x, y, 0.782);
        box(
          q.clone(),
          q
            .add(X.scale(0.016))
            .add(Y.scale(0.009 * side))
            .add(Z.scale(0.283)),
          duplicate(blackRubber),
        );
        box(
          q.add(Z.scale(0.152)),
          q
            .add(X.scale(0.017))
            .add(Y.scale(0.012 * side))
            .add(Z.scale(0.168)),
          duplicate(satin),
        );
      }
    }
    box(new V(-0.873, -0.251, 1.059), new V(-0.475, 0.251, 1.091), duplicate(blackRubber));
    for (let s of [-1, 1]) {
      box(new V(-0.855, s * 0.244, 0.835), new V(-0.493, s * 0.247, 0.862), duplicate(satin));
    }
  }
}

export function mopedsSleeve(start, end, r, rEnd, material, wrinkles) {
  let axis = end.sub(start).unit(),
    u = Y.cross(axis).unit(),
    w = axis.cross(u);
  patchMesh(
    16,
    19,
    duplicate(material),
    (f, t) => {
      let a = f * 2 * PI,
        rad = r + (rEnd - r) * t;
      let fold = 0.069 * Math.sin(PI * wrinkles * t + 0.61 * Math.cos(3 * a)) + 0.031 * Math.cos(39 * t + 4 * a);
      rad *= 0.917 + 0.179 * Math.sin(PI * t) + fold;
      return start.add(end.sub(start).scale(t)).add(
        u
          .scale(Math.cos(a))
          .add(w.scale(Math.sin(a)))
          .scale(rad),
      );
    },
    true,
  );
}

export function operatorPose(i) {
  let main = part(i);
  scene.joint = main >>> 0;
  let shell = new M(i ? 0x342e35 : 0x282934, 0.045),
    dark = new M(0x292931, 0.044),
    cuff = new M(0x19191e, 0.056),
    leather = new M(0x39383c, 0.121);
  loft(
    new V(),
    1,
    duplicate(shell),
    [
      new Slice(0.759, -0.223, 0, 0.115, 0.181),
      new Slice(0.777, -0.208, 0, 0.144, 0.184),
      new Slice(0.863, -0.21, 0, 0.164, 0.195),
      new Slice(0.933, -0.197, 0, 0.151, 0.186),
      new Slice(1.017, -0.191, 0, 0.157, 0.187),
      new Slice(1.155, -0.159, 0, 0.151, 0.198),
      new Slice(1.263, -0.132, 0, 0.147, 0.213),
      new Slice(1.309, -0.125, 0, 0.126, 0.204),
      new Slice(1.347, -0.117, 0, 0.08, 0.123),
    ],
    22,
    0.887,
  );
  loft(
    new V(),
    1,
    duplicate(cuff),
    [
      new Slice(1.265, -0.121, 0, 0.125, 0.137),
      new Slice(1.349, -0.127, 0, 0.112, 0.112),
      new Slice(1.395, -0.137, 0, 0.11, 0.106),
    ],
    19,
    0.84,
  );
  cable(new V(-0.056, 0, 0.794), new V(-0.041, 0, 1.14), new V(0.022, 0, 1.305), 0.0051, duplicate(satin));
  rod(new V(-0.118, 0, 1.351), new V(-0.096, 0, 1.461), 0.069, new M(0x684237), 13);
  let centre = new V(-0.076, 0, 1.486);
  let start = scene.v.length;
  emit(centre.sub(Z.scale(1.617)), 1, i ? 4 : 12);
  for (let k = start; k < scene.v.length; k++) {
    let d = scene.v[k].p.sub(centre);
    if (d.z > 0.034) {
      let scale = 1 - 0.25 * Math.min(1, (d.z - 0.034) / 0.063);
      d.x *= scale;
      d.y *= scale;
    }
    let nod = (p) => {
      return new V(0.995 * p.x + 0.099875 * p.z, p.y, 0.995 * p.z - 0.099875 * p.x);
    };
    scene.v[k].p = centre.add(nod(d.clone()));
    scene.v[k].n = nod(scene.v[k].n.clone());
  }
  let cap = new M(i ? 0xc1c2c4 : 0x282934, 0.423),
    stripe = new M(i ? 0x262732 : 0x42444b, 0.381);
  let surface = (a, t, extra = 0) => {
    let back = sqsign(Math.min(1, Math.max(0, 0.5 - 0.77 * Math.cos(a))), 0.83);
    let theta = (0.197 - back * (i ? 0.437 : 1.248)) * (1 - t) + t * 1.567;
    return centre.add(
      new V(
        -0.021 + (0.163 + extra) * Math.cos(a) * Math.cos(theta),
        (0.139 + extra) * Math.sin(a) * Math.cos(theta),
        0.008 + (0.163 + extra) * Math.sin(theta),
      ),
    );
  };
  patchMesh(
    32,
    12,
    duplicate(cap),
    (u, t) => {
      return surface(u * PI * 2, t);
    },
    true,
  );
  patchMesh(
    32,
    2,
    duplicate(blackRubber),
    (u, t) => {
      return surface(u * PI * 2, 0.067 * t - 0.018, 0.0017);
    },
    true,
  );
  for (let j = 0; j < (i ? 7 : 3); j++) {
    let a = (j - (i ? 3 : 1)) * 0.374;
    patchMesh(3, 8, duplicate(stripe), (f, t) => {
      return surface(a + (f - 0.5) * 0.174, 0.161 + t * 0.681, 0.0013);
    });
  }
  if (!i) {
    patchMesh(20, 4, new M(0x313442, 0.582), (u, t) => {
      let a = (u - 0.5) * 2.32;
      return surface(a, 0.06, 0.0013).add(new V(0.036 * t * Math.cos(a), 0.011 * t * Math.sin(a), -0.014 * t));
    });
  }
  for (let d of [-1, 1]) {
    for (let f = 0; f < 3; f++) {
      let h = 0.842 + f * 0.048;
      cable(
        new V(-0.301, 0.141 * d, h),
        new V(-0.175, 0.227 * d, h + 0.011),
        new V(-0.064, 0.139 * d, h - 0.027),
        0.0041,
        new M(0x1c1c21),
      );
    }
    let hem = new V(-0.162, 0.188 * d, 0.857);
    cable(
      hem.clone(),
      hem.add(new V(-0.027, 0.029 * d, 0.149)),
      new V(-0.133, 0.213 * d, 1.237),
      0.0061,
      new M(0x1c1c21),
    );
    let jaw = centre.add(new V(0.016, d * 0.062, -0.082));
    rod(centre.add(Y.scale(d * 0.103)), jaw.clone(), 0.013, duplicate(blackRubber), 8);
    rod(jaw.clone(), centre.add(X.scale(0.015)).sub(Z.scale(0.091)), 0.011, duplicate(blackRubber), 7);
    if (!i) {
      oval(centre.add(Y.scale(d * 0.116)), new V(0.044, 0.021, 0.061), duplicate(cap), 12, 7, 0.751);
    }
    let shoulder = new V(-0.13, d * 0.191, 1.253),
      elbow = new V(0.029, d * 0.298, 1.051),
      wrist = new V(0.243, d * 0.298, 1.063);
    oval(shoulder.clone(), new V(0.079, 0.068, 0.077), duplicate(shell), 14, 8);
    mopedsSleeve(shoulder.clone(), elbow.clone(), 0.074, 0.066, duplicate(shell), 7);
    mopedsSleeve(elbow.clone(), wrist.clone(), 0.068, 0.042, duplicate(shell), 8);
    oval(elbow.clone(), new V(0.069, 0.063, 0.067), duplicate(shell));
    oval(wrist.clone(), new V(0.043, 0.056, 0.051), duplicate(cuff));
    let palm = new V(0.292, 0.31 * d, 1.057);
    oval(palm.clone(), new V(0.062, 0.048, 0.039), duplicate(leather), 12, 7, 0.73);
    for (let n = 0; n < 4; n++) {
      let f = palm.add(Y.scale(0.018 * (n - 1.5)));
      rod(
        f.add(X.scale(0.026)).add(Z.scale(0.022)),
        f.add(X.scale(0.052)).sub(Z.scale(0.026)),
        0.009,
        duplicate(blackRubber),
        6,
      );
    }
    if (!i) {
      rod(elbow.sub(X.scale(0.009)), elbow.add(X.scale(0.025)), 0.068, new M(0x818492, 0.18), 14);
      cable(
        new V(-0.029, 0.16 * d, 1.173),
        new V(0.008, 0.094 * d, 1.16),
        new V(0.015, 0, 1.16),
        0.013,
        new M(0x8a8a93),
      );
    }
    let leg = position(i, 0, d);
    if (d < 0) {
      scene.joint = (main + 3) >>> 0;
    }
    mopedsSleeve(leg.hip.clone(), leg.knee.clone(), 0.099, 0.076, duplicate(dark), 6);
    oval(leg.hip.clone(), new V(0.103, 0.089, 0.081), duplicate(dark));
    if (d < 0) {
      scene.joint = (main + 4) >>> 0;
    }
    mopedsSleeve(leg.knee.clone(), leg.ankle.clone(), 0.077, 0.055, duplicate(dark), 9);
    oval(leg.knee.clone(), new V(0.077, 0.071, 0.076), duplicate(dark), 14, 8);
    if (d < 0) {
      scene.joint = (main + 3) >>> 0;
    }
    let seam = Y.scale(0.0715 * d);
    cable(
      leg.hip.add(Y.scale(0.086 * d)),
      leg.hip.add(new V(0.265, 0.114 * d, -0.158)),
      leg.knee.add(seam),
      0.0036,
      new M(0x54505a, 0.093),
    );
    if (d < 0) {
      scene.joint = (main + 4) >>> 0;
    }
    if (!i) {
      for (let j = 0; j < 2; j++) {
        let stripe = leg.knee.add(new V(-j * 0.017, 0.069 * d, 0.039));
        rod(stripe.clone(), stripe.add(new V(-0.037, 0, -0.153)), 0.005, new M(0xaeacb1, 0.217), 6);
      }
    }
    let a = leg.ankle.clone();
    if (d < 0) {
      scene.joint = (main + 5) >>> 0;
    }
    oval(a.add(Z.scale(0.023)), new V(0.062, 0.053, 0.076), duplicate(dark));
    let shoe = new M(i ? 0x373645 : 0xaca8a2, 0.238);
    oval(a.add(new V(0.059, 0, -0.026)), new V(0.129, 0.059, 0.048), duplicate(shoe), 17, 9, 0.72);
    oval(a.add(new V(0.059, 0, -0.063)), new V(0.131, 0.06, 0.016), new M(i ? 0x858484 : 0x9e978b, 0.15), 18, 7, 0.52);
    for (let j = 0; j < 4; j++) {
      let b = a.add(X.scale(0.039 + 0.014 * j)).add(Z.scale(0.024 - 0.003 * j));
      rod(b.sub(Y.scale(0.036)), b.add(Y.scale(0.036)).add(X.scale(0.014)), 0.0031, new M(cream), 6);
    }
    scene.joint = main >>> 0;
  }
}

export function build(i) {
  group(i ? 'Dundas / crimson scooter' : 'Dundas / white scooter');
  let first = scene.v.length;
  frame(i);
  group(i ? 'Dundas / rider with vented helmet' : 'Dundas / rider with black helmet');
  operatorPose(i);
  for (let k = first; k < scene.v.length; k++) {
    let a = scene.v[k];
    a.p = bind[i].add(new V(-a.p.x, -a.p.y, a.p.z));
    a.n = new V(-a.n.x, -a.n.y, a.n.z);
  }
  scene.joint = 0;
}
