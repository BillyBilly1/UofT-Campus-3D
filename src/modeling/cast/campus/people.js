import { group, scene, M } from '../../../engine/geometry/context.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { emit } from './portrait.js';
import { pedestrianModels } from '../../../simulation/campus/foot-contacts.js';
import { firstWalker, jointsPerPerson, activeWalkers, walkers } from '../../../simulation/campus/traffic.js';
import { first, Phone } from '../../../simulation/campus/plaza-life.js';
import { box, rod, PI, quad, steel, iron2 } from '../../../world/campus/core/geometry.js';
import { sqsign, patchMesh, oval, loft, Slice } from '../../../world/campus/core/shapes.js';
import { cap, pack } from './wardrobe.js';
import { Z } from '../../../simulation/campus/coordinates.js';

export function person(w, index) {
  group('Pedestrians / ' + String(index + 1));
  let dir = w.speed > 0 ? 1 : -1;
  let p = new V(w.x, w.y, 0.145);
  let bodyStart = scene.v.length;
  emit(p.clone(), dir, pedestrianModels[index], index);
  let bodyEnd = scene.v.length;
  let at = (x, y, z) => {
    return p.add(new V(x * dir, y * dir, z));
  };
  let start = firstWalker + index * jointsPerPerson;
  if (index == first + Phone) {
    scene.joint = (start + 10) >>> 0;
    let c = at(0.028, 0.235, 0.773);
    box(c.sub(new V(0.006, 0.034, 0.072)), c.add(new V(0.006, 0.034, 0.072)), new M(0x191e25, 0.45));
    box(c.add(new V(0.006, -0.03, -0.065)), c.add(new V(0.008, 0.03, 0.062)), new M(0x81a5bb, 1.25));
    box(c.add(new V(0.008, -0.024, 0.024)), c.add(new V(0.009, 0.026, 0.045)), new M(0xa0c6c9, 1.47));
    rod(c.add(new V(-0.006, 0.018, -0.051)), c.add(new V(-0.009, 0.018, -0.051)), 0.007, new M(0x121419, 0.54), 9);
  }
  scene.joint = (start + 11) >>> 0;
  if (index == 10 || index == 16 || index == 20 || index == 22) {
    let rim = new M(0x2f2625, 0.38);
    let front = index == 1 || index == 20 ? 0.156 : index == 22 ? 0.151 : 0.145;
    for (let side of [-1, 1]) {
      let lens = (t) => {
        let y = 0.037 + 0.028 * sqsign(Math.cos(t), 0.74);
        return at(front - 0.296 * y, y * side, 1.624 + 0.021 * sqsign(Math.sin(t), 0.72));
      };
      for (let j = 0; j < 28; j++) {
        rod(lens((PI * j) / 14), lens((PI * (j + 1)) / 14), 0.0021, duplicate(rim), 5);
      }
      let hinge = at(front - 0.031, 0.074 * side, 1.631);
      rod(lens(0.24), hinge.clone(), 0.0037, duplicate(rim), 7);
      rod(hinge.clone(), at(0.015, 0.085 * side, 1.632), 0.0031, duplicate(rim), 6);
      rod(at(0.015, 0.085 * side, 1.632), at(-0.008, 0.082 * side, 1.603), 0.0027, duplicate(rim), 6);
      if (index != 16) {
        patchMesh(
          28,
          3,
          new M(0x201e21, 0.761),
          (u, f) => {
            let mid = at(front - 0.008, 0.037 * side, 1.624);
            return lens(2 * PI * u)
              .scale(f)
              .add(mid.scale(1 - f));
          },
          true,
        );
      }
    }
    rod(at(front - 0.002, -0.011, 1.631), at(front - 0.002, 0.011, 1.631), 0.0027, duplicate(rim), 6);
  }
  if (index == 20) {
    scene.joint = (start + 10) >>> 0;
    oval(at(0.011, 0.271, 0.88), new V(0.041, 0.033, 0.013), new M(0x29282a), 18, 8, 0.54);
    oval(at(0.011, 0.303, 0.88), new V(0.021, 0.006, 0.023), new M(0xaca59b, 0.72), 18, 8, 0.38);
    oval(at(0.011, 0.309, 0.88), new V(0.019, 0.002, 0.021), new M(0x1b1b1f, 0.82), 18, 8, 0.4);
  }
  if (index == 1 || index == 23) {
    let hat = index == 23 ? 0x242322 : 0x232735;
    loft(
      p.clone(),
      dir,
      new M(hat, -0.17),
      [
        new Slice(1.656, 0.013, 0, 0.118, 0.103),
        new Slice(1.665, 0.013, 0, 0.121, 0.106),
        new Slice(1.692, 0.013, 0, 0.122, 0.107),
        new Slice(1.726, 0.013, 0, 0.116, 0.099),
        new Slice(1.751, 0.013, 0, 0.102, 0.084),
        new Slice(1.771, 0.013, 0, 0.075, 0.058),
        new Slice(1.783, 0.013, 0, 0.046, 0.035),
        new Slice(1.787, 0.013, 0, 0.0002, 0.0002),
      ],
      32,
      0.92,
    );
    patchMesh(24, 6, new M(hat, -0.18), (u, t) => {
      let a = 2 * u - 1;
      return at(
        0.065 + 0.067 * t + 0.088 * Math.sqrt(1 - 0.92 * a * a) * t,
        0.091 * a,
        1.681 - 0.014 * a * a - 0.017 * t,
      );
    });
    oval(at(0.013, 0, 1.788), new V(0.006, 0.006, 0.004), new M(hat), 9, 5);
    oval(at(0.135, 0, 1.702), new V(0.002, 0.011, 0.006), new M(0x9a9994), 9, 6);
    cap(p.clone(), dir, hat);
  }
  if (index == 0 || index == 3 || index == 17 || index == 23) {
    scene.joint = start >>> 0;
    let nylon = index == 17 ? 0x695045 : 0x242428;
    oval(at(-0.164, 0, 1.223), new V(0.096, 0.156, 0.227), new M(nylon), 20, 14, 0.54);
    oval(at(-0.248, 0, 1.155), new V(0.034, 0.128, 0.11), new M(0x403e3d), 16, 10, 0.62);
    for (let s of [-1, 1]) {
      class Facet {
        constructor(a = new V(), e = new V(), f = new V()) {
          this.a = a;
          this.e = e;
          this.f = f;
        }
      }
      let fabric = [];
      for (let i = bodyStart; i < bodyEnd; i += 3) {
        if (scene.v[i].gloss != -0.16) {
          continue;
        }
        let a = scene.v[i].p.clone(),
          b = scene.v[i + 1].p.clone(),
          c = scene.v[i + 2].p.clone();
        if (Math.max(a.z, b.z, c.z) < p.z + 1.01 || Math.min(a.z, b.z, c.z) > p.z + 1.53) {
          continue;
        }
        if (
          Math.min((a.y - p.y) * dir * s, (b.y - p.y) * dir * s, (c.y - p.y) * dir * s) > 0.17 ||
          Math.max((a.y - p.y) * dir * s, (b.y - p.y) * dir * s, (c.y - p.y) * dir * s) < 0.087
        ) {
          continue;
        }
        fabric.push(new Facet(a.clone(), b.sub(a), c.sub(a)));
      }
      let dot = (a, b) => {
        return a.x * b.x + a.y * b.y + a.z * b.z;
      };
      let strap = (u, t) => {
        let a = -0.83 + 4.14 * t;
        let y = 0.093 + 0.042 * (s > 0 ? u : 1 - u) + 0.022 * Math.max(0, -a);
        let middle = at(0, y * s, 1.254),
          ray = new V(dir * Math.cos(a), 0, 1.71 * Math.sin(a)).unit();
        let depth = 0.066;
        for (let f of fabric) {
          let h = ray.cross(f.f.clone()),
            r = middle.sub(f.a.clone());
          let det = dot(f.e.clone(), h.clone());
          if (Math.abs(det) < 1e-10) {
            continue;
          }
          let b = dot(r.clone(), h.clone()) / det;
          if (b < 0 || b > 1) {
            continue;
          }
          let k = r.cross(f.e.clone());
          let c = dot(ray.clone(), k.clone()) / det;
          if (c < 0 || b + c > 1) {
            continue;
          }
          let d = dot(f.f.clone(), k.clone()) / det;
          if (d < 0.267) {
            depth = Math.max(depth, d);
          }
        }
        let padding = 0.009 + 0.011 * u * (1 - u);
        return middle.add(ray.scale(depth + padding));
      };
      patchMesh(5, 43, new M(nylon, -0.16), strap);
      let buckle = (u) => {
        return strap(u, 0.028).add(new V(dir * 0.002, 0, -0.002));
      };
      rod(buckle(0), buckle(1), 0.0041, new M(0x6d6960, 0.32), 5);
      let web = (u, t) => {
        let w = (s > 0 ? u : 1 - u) - 0.5;
        let begin = strap(u, 0),
          end = at(-0.178, 0.131 * s, 1.105 + w * 0.024);
        let around = at(0.003, 0.198 * s, 1.063 + w * 0.036);
        return begin
          .scale((1 - t) * (1 - t))
          .add(around.scale(2 * t * (1 - t)))
          .add(end.scale(t * t));
      };
      patchMesh(4, 9, new M(nylon, -0.17), web);
      for (let e of [0, 1]) {
        let a = strap(e, 0);
        for (let j = 1; j <= 17; j++) {
          let b = strap(e, j / 17);
          quad(a.clone(), b.clone(), b.sub(Z.scale(0.004)), a.sub(Z.scale(0.004)), new M(0x171619, -0.17));
          a = b;
        }
      }
      rod(at(-0.251, 0.099 * s, 1.17), at(-0.218, 0.114 * s, 1.364), 0.003, new M(steel), 6);
      rod(at(-0.22, 0.106 * s, 1.346), at(-0.238, 0.106 * s, 1.302), 0.004, new M(iron2), 6);
    }
    oval(at(-0.26, 0, 1.322), new V(0.004, 0.035, 0.016), new M(0x88553b), 10, 6, 0.56);
    pack(p.clone(), dir, nylon);
  }
  scene.joint = 0;
}

export function pedestrians() {
  for (let i = 0; i < activeWalkers; i++) {
    person(duplicate(walkers[i]), i);
  }
}
