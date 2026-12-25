import { M, block, scene, group } from '../../../engine/geometry/context.js';
import { pole, rod, B, iron2, face, cream, quad, PI, ring } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { place, Wall, Dice } from './design.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { scuff, midnight } from '../streets/equipment.js';
import { patchMesh, loft, Slice } from '../core/shapes.js';
import { axis } from '../../../simulation/campus/plan.js';

export function equipmentBarrel(x, y, z) {
  let rubber = new M(0x1d1e20, 0.048),
    safety = new M(0xe74a14, 0.206);
  for (let i = 0; i < 2; i++) {
    pole(x, y, z + 0.077 * i, z + 0.077 * (i + 1), 0.254, duplicate(rubber), 12);
  }
  rod(new V(x, y, z + 0.123), new V(x, y, z + 0.952), 0.181, duplicate(rubber), 24, 0.162);
  for (let i = 0; i < 3; i++) {
    let h = z + 0.242 + i * 0.253;
    rod(new V(x, y, h), new V(x, y, h + 0.119), 0.182 - i * 0.005, duplicate(safety), 22, 0.178 - i * 0.005);
    pole(x, y, h - 0.008, h + 0.008, 0.186 - i * 0.005, duplicate(rubber), 22);
  }
  pole(x, y, z + 0.952, z + 0.974, 0.147, new M(0x333132), 16);
  B(x - 0.056, y - 0.064, z + 0.948, x + 0.07, y + 0.064, z + 1.061, duplicate(rubber));
  B(x - 0.067, y - 0.031, z + 1.032, x + 0.076, y + 0.037, z + 1.078, duplicate(safety));
  block(x - 0.178, y - 0.181, x + 0.178, y + 0.178);
}

export function cone(p, toppled = false) {
  place(p.clone(), new V(0.94832366, 0.31730467, 0), () => {
    let first = scene.v.length;
    let blaze = new M(0xe44219, 0.254);
    B(-0.181, -0.178, 0, 0.181, 0.178, 0.045, new M(0x292727, 0.1));
    rod(new V(0, 0, 0.034), new V(0, 0, 0.711), 0.141, duplicate(blaze), 15, 0.023);
    rod(new V(0, 0, 0.376), new V(0, 0, 0.506), 0.084, new M(0xe8dfc8, 0.399), 15, 0.061);
    pole(0, 0, 0.711, 0.713, 0.018, new M(iron2), 12);
    if (toppled) {
      for (let i = first; i < scene.v.length; i++) {
        let flip = (a) => {
          return new V(a.x, 0.205 * a.y + 0.97876 * a.z, -0.97876 * a.y + 0.205 * a.z);
        };
        let t = scene.v[i];
        t.p = flip(t.p.clone()).add(Z.scale(0.177));
        t.n = flip(t.n.clone());
      }
    }
  });
}

export function transfer(x, y) {
  place(new V(x, y, 0.004), X.clone(), () => {
    let shell = new M(0xccc3af, 0.366),
      top = new M(0x8e8982, 0.247),
      recess = new M(0x4e514c, 0.174);
    for (let a of [-1.01, -0.43, 0.43, 1.01]) {
      B(a - 0.092, -0.56, 0.001, a + 0.103, 0.58, 0.111, duplicate(shell));
    }
    B(-1.162, -0.609, 0.097, 1.161, 0.609, 1.274, duplicate(shell));
    B(-1.163, 0.611, 0.764, 1.17, 0.621, 0.805, duplicate(top));
    B(-1.179, -0.559, 1.278, 1.173, 0.575, 1.391, duplicate(top));
    B(-0.92, -0.416, 1.393, 0.01, 0.283, 1.477, duplicate(recess));
    face(new V(-0.91, 0.265, 1.469), X.scale(0.903), new V(0, -0.592, 0.383), duplicate(top));
    for (let s of [-1, 1]) {
      let k = s * 0.891;
      B(k - 0.082, 0.61, 1.129, k + 0.087, 0.696, 1.481, duplicate(top));
      rod(new V(k - 0.047, 0.687, 1.483), new V(k + 0.051, 0.687, 1.483), 0.034, new M(0xc1c1b8, 0.474), 8);
      B(k - 0.064, 0.691, 1.236, k + 0.07, 0.704, 1.319, new M(0x716f6d));
      for (let z of [0.179, 0.329, 0.937]) {
        rod(new V(1.16 * s, 0.557, z), new V(1.178 * s, 0.557, z), 0.014, new M(0x564f46), 6);
      }
    }
    let f = new Wall(0.622, -1);
    f.part(-0.829, 0.029, -0.012, -0.006, 0.885, 1.144, new M(0x242022));
    f.text('TRANSFER', -0.385, -0.015, 1.08, 0.521, 0.067, 0.002, new M(cream));
    f.text('TANK', -0.397, -0.015, 0.97, 0.233, 0.071, 0.002, new M(cream));
    f.part(0.13, 0.65, -0.011, -0.004, 0.88, 1.144, new M(0x302d2c));
    f.text('DIESEL', 0.39, -0.013, 1.006, 0.384, 0.112, 0.003, new M(cream));
    let c = new V(0.144, 0.625, 0.422);
    quad(c.sub(X.scale(0.181)), c.add(Z.scale(0.184)), c.add(X.scale(0.181)), c.sub(Z.scale(0.184)), new M(0xba2723));
    f.text('1202', c.x, -0.006, 0.428, 0.154, 0.049, 0.002, new M(0xead9c8));
    let r = new Dice(Math.trunc(x * 929) >>> 0);
    for (let j of [-1, 1]) {
      let k = 0.891 * j;
      scuff(new V(k, 0.698, 1.144), new V(k, 0.698, 1.452), X.clone(), 0.047, 0x8e8982, 0x584330, r, 56);
      scuff(new V(k, 0.612, 1.138), new V(k, 0.612, 0.818), X.clone(), 0.036, 0xccc3af, 0x947251, r, 47);
      scuff(new V(1.16 * j, 0.613, 0.13), new V(1.16 * j, 0.613, 1.173), X.clone(), 0.033, 0xccc3af, 0x8a6a4a, r, 52);
    }
    scuff(new V(1.15, 0.61, 0.127), new V(-1.15, 0.61, 0.127), Z.clone(), 0.05, 0xccc3af, 0x806b55, r, 238);
    scuff(new V(1.151, 0.622, 0.769), new V(-1.151, 0.622, 0.769), Z.clone(), 0.018, 0x8e8982, 0x554737, r, 154);
    for (let i = 0; i < 11; i++) {
      let a = r.sample(-1.038, 1.039),
        z = r.sample(0.137, 0.243);
      scuff(
        new V(a, 0.61, z),
        new V(a + r.sample(-0.153, 0.088), 0.61, z + r.sample(0.026, 0.187)),
        Z.clone(),
        0.031,
        0xccc3af,
        0x91775d,
        r,
        27,
      );
    }
  });
  block(x - 1.21, y - 0.616, x + 1.21, y + 0.632);
}

export function reels(x, y) {
  let cage = new M(0x8d8c80, 0.467),
    rubber = new M(0x292729, 0.058),
    hose = new M(0xd19a36, 0.316);
  place(new V(x, y, 0.006), X.clone(), () => {
    B(-0.715, -0.559, 0.049, 0.715, 0.57, 0.132, duplicate(cage));
    for (let s of [-1, 1]) {
      B(-0.721, s * 0.511 - 0.045, 0, 0.723, s * 0.511 + 0.047, 0.081, new M(iron2));
      for (let z of [0.141, 0.456, 0.88, 1.281]) {
        rod(new V(-0.741, 0.567 * s, z), new V(0.741, 0.567 * s, z), 0.018, duplicate(cage), 6);
        rod(new V(0.741 * s, -0.57, z), new V(0.741 * s, 0.57, z), 0.018, duplicate(cage), 6);
      }
      for (let j = -5; j <= 5; j++) {
        pole(0.145 * j, 0.569 * s, 0.127, 1.298, 0.016, duplicate(cage), 6);
      }
      for (let j = -3; j <= 3; j++) {
        pole(0.741 * s, 0.143 * j, 0.127, 1.294, 0.017, duplicate(cage), 6);
      }
    }
    for (let j = 0; j < 7; ++j) {
      let at = new V(0.025, 0.412 - 0.121 * j, 0.816);
      patchMesh(
        26,
        6,
        duplicate(rubber),
        (u, t) => {
          let a = u * PI * 2,
            b = t * PI * 2;
          return at
            .add(
              X.scale(Math.cos(a))
                .add(Z.scale(Math.sin(a)))
                .scale(0.559 + 0.066 * Math.cos(b) - 0.037 * Math.cos(2 * a)),
            )
            .add(Y.scale(0.064 * Math.sin(b)));
        },
        true,
      );
    }
    for (let i = 0; i < 6; i++) {
      let hub = new V(-0.044, 0.764 + 0.025 * i, 0.346);
      ring(hub.clone(), X.clone(), Z.clone(), 0.214 + 0.013 * (i % 3), 0.017, duplicate(hose), 16);
    }
    for (let k of [-0.327, -0.71, -1.023]) {
      loft(
        new V(k, 0.976, 0),
        1,
        duplicate(hose),
        [
          new Slice(0, 0, 0, 0.123, 0.071),
          new Slice(0.04, 0, 0, 0.135, 0.077),
          new Slice(0.323, 0, 0, 0.135, 0.077),
          new Slice(0.404, -0.041, 0, 0.094, 0.058),
          new Slice(0.421, -0.041, 0, 0.092, 0.063),
        ],
        10,
        0.46,
      );
      rod(new V(k - 0.123, 0.974, 0.401), new V(k + 0.029, 0.974, 0.438), 0.014, duplicate(hose), 7);
      pole(k + 0.085, 0.974, 0.369, 0.391, 0.021, new M(midnight));
    }
  });
  block(x - 0.86, y - 0.577, x + 0.752, y + 0.782);
}

export function jack(x, y) {
  pole(x, y, 0.022, 0.961, 0.063, new M(0xc9371f, 0.123), 10);
  pole(x, y, 0.027, 0.075, 0.164, new M(0x32312c), 8);
  for (let z of [0.611, 0.778, 0.918]) {
    pole(x, y, z - 0.06, z, 0.064, new M(0xece6d6), 12);
  }
}

export function compound() {
  group('Lash Miller / mobile workshops and switchgear');
  let alu = new M(0x918f87, 0.325),
    thin = new M(0x747270, 0.403);
  for (let k = 0; k < 2; k++) {
    for (let j = 0; j < 2; j++) {
      let x = 329.791 + j * 6.457,
        z = k ? 6.714 : 3.737;
      if (j == 0 && k) {
        continue;
      }
      B(x, -15.571, z, x + 6.339, -11.966, z + 2.952, duplicate(alu));
      for (let s = 0; s < 32; s++) {
        let a = x + s * 0.198;
        B(a, -11.977, z + 0.044, a + 0.031, -11.928, z + 2.83, duplicate(thin));
      }
      for (let u of [x + 0.047, x + 6.288]) {
        B(u - 0.06, -15.588, z - 0.038, u + 0.06, -11.889, z + 2.951, duplicate(thin));
      }
      for (let u of [x + 1.151, x + 3.244, x + 5.166]) {
        B(u - 0.506, -11.88, z + 0.84, u + 0.485, -11.855, z + 2.202, new M(0xc5c5b9));
        B(u - 0.436, -11.843, z + 0.916, u + 0.415, -11.837, z + 2.144, new M(0x363c3c, 0.303));
        B(u - 0.017, -11.831, z + 0.926, u + 0.023, -11.825, z + 2.181, new M(0xbdbeba));
        for (let n = 0; n < 11; n++) {
          B(u - 0.431, -11.82, z + 2.113 - n * 0.039, u + 0.413, -11.817, z + 2.131 - n * 0.039, new M(0x716e68));
        }
      }
      B(x - 0.063, -15.64, z + 2.806, x + 6.479, -11.805, z + 2.966, new M(k ? 0xc58631 : 0x73726e, 0.25));
    }
  }
  let w = new Wall(-11.787, -1);
  w.part(336.324, 337.758, -0.013, 0.014, 8.252, 9.174, new M(0xc0c1bd));
  w.text('AMPERE', 337.023, -0.016, 8.727, 1.224, 0.193, 0.006, new M(0x332e34));
  for (let j = 0; j < 3; j++) {
    let a = 344.012 + j * 1.648;
    B(a, -11.874, 3.729, a + 1.591, -11.114, 4.898, new M(0x7a7f7a, 0.272));
    for (let z of [3.974, 4.17, 4.364, 4.557]) {
      B(a + 0.087, -11.118, z, a + 1.503, -11.073, z + 0.072, new M(0x434646));
    }
  }
  group('Lash Miller / storage cages, palletised stock and road barrels');
  for (let x of [325.711, 326.58, 327.462]) {
    equipmentBarrel(x, -9.051, 0.143);
  }
  equipmentBarrel(324.704, -2.042, 0.138);
  cone(new V(331.414, -8.301, 0.003));
  cone(new V(332.385, -8.517, 0.003), true);
  for (let i = 0; i < 2; i++) {
    let x = i ? 349.722 : 354.005;
    transfer(x, -8.156);
    jack(x + 1.297, -7.446);
  }
  reels(351.886, -8.281);
  let rng = new Dice(3421);
  for (let x of [355.896, 357.143, 358.576]) {
    for (let u of [x - 0.485, x, x + 0.485]) {
      B(u - 0.051, -8.782, 0.003, u + 0.041, -7.438, 0.102, new M(0x66503c));
    }
    for (let j = 0; j < 9; j++) {
      let y = -8.761 + 0.147 * j;
      B(x - 0.567, y, 0.096, x + 0.567, y + 0.122, 0.149, new M(rng.tint(0xa17b53, 0.187)));
    }
    if (x < 357) {
      for (let j = 0; j < 7; j++) {
        let y = -8.77 + j * 0.195;
        B(x - 0.495, y, 0.149, x + 0.521, y + 0.187, 1.016, new M(rng.tint(0x81563c, 0.16)));
      }
      for (let s of [-0.425, 0.425]) {
        B(x + s, -8.8, 0.091, x + s + 0.018, -7.377, 1.024, duplicate(thin));
        for (let z of [0.325, 0.923]) {
          B(x - 0.522, -7.418, z, x + 0.521, -7.373, z + 0.029, duplicate(thin));
        }
      }
    } else {
      for (let j = 0; j < 14; j++) {
        let u = x - 0.396 + (j % 4) * 0.224,
          z = 0.221 + Math.trunc(j / 4) * 0.176;
        rod(new V(u, -8.811, z), new V(u, -7.336 + rng.sample(), z), 0.107, duplicate(alu), 9);
      }
    }
    block(x - 0.57, -8.831, x + 0.584, -7.37);
  }
  jack(356.726, -7.276);
  for (let i = 0; i < 2; i++) {
    let a = 360.151 + 0.139 * i,
      y = -9.077 + 2.037 * i;
    let hue = i ? 0x262d37 : 0xd49829;
    for (let leg of [a + 0.256, a + 3.976]) {
      B(leg - 0.146, y + 0.021, 0.012, leg + 0.154, y + 1.562, 0.149, new M(iron2));
    }
    B(a + 0.231, y, 0.149, a + 4.059, y + 1.582, 0.359, new M(hue));
    for (let k of [y, y + 1.581]) {
      quad(
        new V(a + 0.23, k, 0.16),
        new V(a + 4.053, k, 0.16),
        new V(a + 4.373, k, 1.658),
        new V(a - 0.213, k, 1.658),
        new M(hue, 0.306),
      );
      B(a - 0.219, k - 0.041, 1.625, a + 4.383, k + 0.049, 1.713, new M(hue));
      for (let t = 0; t < 9; t++) {
        B(a + 0.293 + t * 0.456, k - 0.014, 0.311, a + 0.329 + t * 0.456, k + 0.037, 1.639, new M(hue));
      }
    }
    for (let s of [1, -1]) {
      let p = new V(a + 2.136 + s * 1.906, y, 0.206);
      face(p.clone(), Y.scale(1.581), X.scale(s * 0.376).add(Z.scale(1.481)), new M(hue, 0.302));
    }
    block(a - 0.211, y - 0.035, a + 4.383, y + 1.631);
  }
  for (let x of [340.311, 354.971, 363.047]) {
    let y = axis(x) - 1.86;
    if (x < 341) {
      x -= 2.24;
    }
    pole(x, y, 0.113, 2.791, 0.029, new M(0x5b4940, 0.223), 7);
    B(x - 0.194, y - 0.056, 2.394, x + 0.179, y - 0.029, 2.724, duplicate(alu));
    B(x - 0.181, y - 0.06, 2.419, x + 0.157, y - 0.057, 2.702, new M(0xe0ddd0));
    block(x - 0.054, y - 0.053, x + 0.054, y + 0.052);
  }
}
