import { Variation, faded } from './shopfit.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { rod, quad, B, iron, PI, ring, pole, face, tile, white, box, cream } from '../core/geometry.js';
import { M, scene, block } from '../../../engine/geometry/context.js';
import { patchMesh, oval, loft, Slice } from '../core/shapes.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { label } from './letters.js';
import { teaCard } from './china-signs.js';

export function strawEave(l, r, y) {
  let vary = new Variation(l);
  let at = (x, t) => {
    return new V(x, y - 0.19 - 0.524 * Math.sin(t * 1.468), 2.985 - 0.402 * t - 0.287 * t * t);
  };
  for (let x = l + 0.074; x < r; x += 0.821) {
    rod(at(x, 0), at(x, 0.76), 0.033, new M(0x5f3c2b));
    rod(new V(x, y + 0.036, 2.391), at(x, 0.731), 0.023, new M(0x584632));
  }
  for (let t of [0.14, 0.68]) {
    rod(at(l, t), at(r, t), 0.043, new M(0x55331e), 10);
  }
  patchMesh(8, 6, new M(0x745035), (u, t) => {
    return at(l + (r - l) * u, 0.887 * t);
  });
  let colors = [0xb19973, 0x9d7b53, 0xb29268, 0xb99e76, 0x91724e, 0x755a3f, 0xc1ab8a];
  for (let layer = 0; layer < 2; layer++) {
    for (let x = l + 0.004; x < r - 0.011; x += vary.sample(0.006, 0.012)) {
      let reach = vary.sample(0.933, 1.078) + 0.017 * Math.sin(26 * x),
        lean = vary.sample(-0.036, 0.036);
      let offset = vary.sample(0.017, 0.064) + 0.034 * layer;
      let width = vary.sample(0.007, 0.012);
      let stain = colors[Math.trunc(vary.sample(0, 7))];
      let bundle = (t) => {
        return at(x + lean * t * t, t * reach).add(new V(0, -offset * t, 0.025 + offset * (1 - t)));
      };
      let p = bundle(0);
      for (let i = 1; i <= 5; i++) {
        let q = bundle(i * 0.2);
        let w = width * (i < 4 ? 1 : i == 4 ? 0.66 : 0.057);
        let ridge = new V(0, -0.004, 0.003);
        quad(p.sub(X.scale(width)), q.sub(X.scale(w)), q.add(ridge), p.add(ridge), new M(stain));
        quad(p.add(ridge), q.add(ridge), q.add(X.scale(w)), p.add(X.scale(width)), new M(faded(stain, 0.87)));
        p = q;
        width = w;
      }
      if (layer) {
        let tip = p.add(new V(vary.sample(-0.037, 0.037), vary.sample(-0.029, 0.019), vary.sample(-0.08, -0.011)));
        let q = bundle(0.766).add(new V(0.003, -0.011, 0));
        quad(
          q.sub(X.scale(0.003)),
          tip.sub(X.scale(0.0006)),
          tip.add(X.scale(0.0006)),
          q.add(X.scale(0.003)),
          new M(faded(stain, 1.15)),
        );
      }
    }
  }
  for (let x = l + 0.015; x < r - 0.02; x += 0.0051) {
    let lean = vary.sample(-0.061, 0.061),
      d = vary.sample(0.075, 0.123),
      reach = vary.sample(0.91, 1.105);
    let p = at(x, 0.32).sub(Y.scale(d)).add(Z.scale(0.075));
    let tint = colors[Math.trunc(vary.sample(0, 7))];
    for (let k = 1; k < 4; k++) {
      let t = 0.32 + ((reach - 0.32) * k) / 3;
      let q = at(x + (lean * k) / 3, t)
        .sub(Y.scale(d))
        .add(Z.scale(d * (1 - t)));
      quad(p.sub(X.scale(0.0016)), q.sub(X.scale(0.0008)), q.add(X.scale(0.0008)), p.add(X.scale(0.0016)), new M(tint));
      p = q;
    }
  }
  B(l, y - 0.34, 3.035, r, y - 0.164, 3.104, new M(0x573927));
  for (let x = l + 0.072; x < r; x += 0.135) {
    rod(new V(x, y - 0.323, 3.087), new V(x, y - 0.389, 3.087), 0.031, new M(0x796258));
    oval(new V(x, y - 0.39, 3.087), new V(0.026, 0.029, 0.026), new M(0xffe3bb, 1.52), 8, 5);
  }
}

export function lantern(x, y) {
  let c = new V(x, y, 2.274);
  rod(c.add(Z.scale(0.13)), c.add(Z.scale(0.653)), 0.008, new M(iron), 6);
  for (let t of [-0.128, 0.12]) {
    rod(c.add(Z.scale(t)), c.add(Z.scale(t + 0.014)), 0.059, new M(0xa87a3f), 10);
  }
  oval(c.clone(), new V(0.154, 0.154, 0.126), new M(0xb51c2c), 16, 9, 0.75);
  for (let i = 0; i < 12; i++) {
    let r = X.scale(Math.cos((i * PI) / 6)).add(Y.scale(Math.sin((i * PI) / 6)));
    let a = c.sub(Z.scale(0.126)).add(r.scale(0.037));
    for (let j = 1; j <= 5; j++) {
      let t = (PI * j) / 5;
      let b = c.add(r.scale(0.038 + 0.12 * Math.sin(t))).sub(Z.scale(0.125 * Math.cos(t)));
      rod(a.clone(), b.clone(), 0.002, new M(0x8a1b29), 4);
      a = b;
    }
  }
  rod(c.sub(Z.scale(0.128)), c.sub(Z.scale(0.223)), 0.005, new M(0xb28c54), 5);
  rod(c.sub(Z.scale(0.208)), c.sub(Z.scale(0.298)), 0.012, new M(0xa72026), 7, 0.026);
}

export function roundSigns(l, y) {
  for (let i = 0; i < 4; i++) {
    let c = new V(l + 0.318 + 0.644 * i, y, 3.619);
    rod(c.clone(), c.sub(Y.scale(0.086)), 0.33, new M(0x98232d), 32);
    let p = c.sub(Y.scale(0.087));
    ring(p.clone(), X.clone(), Z.clone(), 0.317, 0.012, new M(0xe05c66, 0.17), 24);
    label(['小', '鍋', '烙', '餅'][i], p.sub(Y.scale(0.009)), X.clone(), 0.414, 0.429, 0.022, new M(0xf4dbbe));
  }
}

export function mealBoard(x, y) {
  B(x - 0.251, y - 0.293, 0.203, x + 0.251, y + 0.293, 0.272, new M(0x36383e, 0.2));
  B(x - 0.223, y - 0.265, 0.262, x + 0.223, y + 0.265, 0.312, new M(0x252426));
  for (let a of [x - 0.196, x + 0.196]) {
    for (let b of [y - 0.236, y + 0.236]) {
      rod(new V(a - 0.016, b, 0.177), new V(a + 0.016, b, 0.177), 0.032, new M(iron), 10);
    }
  }
  pole(x, y, 0.273, 2.047, 0.057, new M(iron), 10);
  let uv = [
    [0.5, 0.005, 0.472, 0.176],
    [0.01, 0.275, 0.529, 0.229],
    [0.081, 0.511, 0.777, 0.22],
    [0.015, 0.771, 0.648, 0.219],
  ];
  for (let i = 0; i < 4; i++) {
    let angle = 0.017 + 0.152 * Math.sin(3.87 * i);
    let u = new V(Math.cos(angle), Math.sin(angle), 0),
      v0 = Z.cross(u);
    let c = new V(x, y, 0.313 + 0.432 * i);
    for (let j = 0; j < 4; j++) {
      let q = c.sub(u.add(v0).scale(0.221));
      face(q.clone(), u.scale(0.442), Z.scale(0.416), new M(0x17151b));
      let p = q.add(u.scale(0.018)).sub(v0.scale(0.003)).add(Z.scale(0.017));
      let start = scene.v.length;
      face(p.clone(), u.scale(0.406), Z.scale(0.38), tile('matHot', 0, white, 0.26));
      let [a, b, w, h] = uv[(i + (j % 2)) % 4];
      for (let k = start; k < scene.v.length; k++) {
        scene.v[k].u = a + w * scene.v[k].u;
        scene.v[k].v = b + h * scene.v[k].v;
      }
      let prev = u.clone();
      u = v0;
      v0 = prev.scale(-1);
    }
    face(c.add(Z.scale(0.416)).sub(u.add(v0).scale(0.221)), u.scale(0.442), v0.scale(0.442), new M(iron));
    face(c.sub(u.add(v0).scale(0.221)), v0.scale(0.442), u.scale(0.442), new M(iron));
  }
  block(x - 0.263, y - 0.301, x + 0.263, y + 0.301);
}

export function antiques(l, r, y) {
  let vary = new Variation(l);
  let colors = [0xa89669, 0xb88b45, 0x918e82, 0x678674, 0xdcd6bc, 0x756352];
  for (let x of [l + 0.036, r - 0.036]) {
    pole(x, y + 0.42, 0.748, 3.178, 0.011, new M(0x756754), 8);
  }
  for (let i = 0; i < 4; i++) {
    let z = 0.817 + 0.391 * i;
    B(l, y + 0.119, z, r, y + 0.437, z + 0.019, new M(0x4c433e));
    B(l, y + 0.116, z, r, y + 0.127, z + 0.016, new M(0xb9bab6, 0.37));
    for (let j = 0; j < 3; j++) {
      let x = l + ((r - l) * (j + 0.5)) / 3;
      let color = colors[Math.trunc(vary.sample(0, 6))];
      let scale = vary.sample(0.68, 0.99);
      let p = new V(x, y + 0.252, z + 0.045);
      box(p.add(new V(-0.123, -0.094, -0.027)), p.add(new V(0.123, 0.088, 0)), new M(0x362d28));
      let slip = p.add(new V(-0.043, -0.096, -0.024));
      face(slip.clone(), X.scale(0.079), Z.scale(0.018), new M(0xcdbb98));
      if ((i + j) % 3 == 0) {
        let normal = new V(0, -0.974, 0.226);
        let c = p.add(Z.scale(0.127));
        rod(c.clone(), c.add(normal.scale(0.023)), 0.094, new M(color, 0.42), 20, 0.131);
        rod(c.add(normal.scale(0.023)), c.add(normal.scale(0.028)), 0.13, new M(cream, 0.28), 20);
        rod(c.add(normal.scale(0.027)), c.add(normal.scale(0.029)), 0.114, new M(0x2f5264, 0.34), 20);
        rod(c.add(normal.scale(0.028)), c.add(normal.scale(0.031)), 0.099, new M(color, 0.4), 20);
        rod(p.add(Y.scale(0.046)), c.clone(), 0.012, new M(iron));
      } else {
        if ((i + j) % 3 == 1) {
          loft(
            p.clone(),
            1,
            new M(color, 0.334),
            [
              new Slice(0, 0, 0, 0.052, 0.052),
              new Slice(0.023, 0, 0, 0.057, 0.057),
              new Slice(0.118 * scale, 0, 0, 0.102, 0.102),
              new Slice(0.183 * scale, 0, 0, 0.092, 0.092),
              new Slice(0.213 * scale, 0, 0, 0.038, 0.038),
              new Slice(0.267 * scale, 0, 0, 0.026, 0.026),
              new Slice(0.281 * scale, 0, 0, 0.052, 0.052),
            ],
            12,
          );
          ring(p.add(Z.scale(0.281 * scale)), X.clone(), Y.clone(), 0.05, 0.006, new M(0x817157), 12);
          rod(p.add(Z.scale(0.137 * scale)), p.add(Z.scale(0.145 * scale)), 0.1, new M(0x715746), 12);
          rod(p.add(Z.scale(0.27 * scale)), p.add(Z.scale(0.275 * scale)), 0.039, new M(0x27222a), 12);
        } else {
          oval(p.add(Z.scale(0.087)), new V(0.095, 0.073, 0.091), new M(color, 0.335), 9, 6);
          oval(p.add(Z.scale(0.169)).add(X.scale(0.044)), new V(0.069, 0.063, 0.071), new M(color, 0.29), 9, 6);
          for (let side of [1, -1]) {
            oval(p.add(new V(0.052 * side, -0.058, 0.031)), new V(0.032, 0.049, 0.028), new M(0x8c7345), 7, 4);
            oval(p.add(new V(0.04 * side + 0.044, 0, 0.213)), new V(0.018, 0.041, 0.029), new M(color), 7, 4);
          }
        }
      }
    }
  }
}

export function teaWindow(l, r, y) {
  B(l, y - 0.016, 0.774, r, y + 0.009, 1.294, new M(0x252222));
  let width = (r - l) / 11;
  for (let i = 0; i < 11; i++) {
    for (let j = 0; j < 2; j++) {
      let x = l + i * width,
        z = 0.794 + 0.241 * j;
      B(x + 0.002, y - 0.029, z, x + width - 0.002, y - 0.015, z + 0.238, new M((i + j) % 2 ? 0xe6e5d9 : 0x688a4f));
      teaCard(x, y, z, width, i, j);
    }
  }
  for (let i = 0; i <= 6; i++) {
    let x = l + ((r - l) * i) / 6;
    B(x - 0.018, y - 0.018, 1.277, x + 0.018, y + 0.063, 2.408, new M(0x29252a));
  }
  for (let z of [1.286, 2.39]) {
    B(l, y - 0.024, z, r, y + 0.066, z + 0.059, new M(0x2d282a));
  }
}

export function teaJars(l, r, y) {
  let vary = new Variation(l);
  let tin = [0x7a413b, 0x487152, 0xb6954e, 0xc4bb92];
  for (let j = 0; j < 2; j++) {
    let z = 0.841 + j * 0.226;
    B(l, y + 0.136, z, r, y + 0.522, z + 0.026, new M(0x665341));
    for (let x = l + 0.143; x < r - 0.09; x += 0.184) {
      if ((x - l > 0.572 && x - l < 0.921) || r - x < 0.51) {
        continue;
      }
      let q = new V(x, y + 0.297, z + 0.026);
      rod(q.clone(), q.add(Z.scale(0.164)), 0.06, new M(tin[Math.trunc(vary.sample(0, 4))], 0.27), 12);
      rod(q.add(Z.scale(0.162)), q.add(Z.scale(0.188)), 0.065, new M(0xb69757, 0.49), 12);
      rod(q.add(Z.scale(0.053)), q.add(Z.scale(0.098)), 0.061, new M(cream), 12);
      face(q.add(new V(-0.019, -0.061, 0.059)), X.scale(0.038), Z.scale(0.032), new M(0x96382d, 0.18));
    }
  }
  for (let x of [l + 0.043, r - 0.043]) {
    for (let d of [0.177, 0.471]) {
      pole(x, y + d, 0.824, 1.16, 0.014, new M(0x6e503c), 8);
    }
  }
  let tea = new V(r - 0.251, y + 0.324, 1.132);
  let clay = new M(0x753521, 0.27);
  oval(tea.clone(), new V(0.083, 0.072, 0.051), duplicate(clay), 14, 7);
  ring(tea.sub(X.scale(0.08)), X.clone(), Z.clone(), 0.041, 0.009, duplicate(clay), 13);
  rod(tea.add(X.scale(0.054)), tea.add(X.scale(0.134)).add(Z.scale(0.052)), 0.031, duplicate(clay), 9, 0.012);
  rod(tea.add(Z.scale(0.044)), tea.add(Z.scale(0.053)), 0.044, duplicate(clay), 12);
  oval(tea.add(Z.scale(0.058)), new V(0.009, 0.009, 0.009), duplicate(clay), 7, 4);
  for (let q of [-0.082, 0.028, 0.122]) {
    let cup = tea.add(new V(q, -0.126, -0.038));
    rod(cup.clone(), cup.add(Z.scale(0.051)), 0.019, new M(cream), 12, 0.034);
    rod(cup.add(Z.scale(0.05)), cup.add(Z.scale(0.052)), 0.027, new M(0x8e724d), 12);
  }
}
