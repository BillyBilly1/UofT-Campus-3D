import { M, emitQuad, scene, group, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { tram } from '../../../modeling/vehicles/campus/streetcar.js';
import { tramTrack, platformNose, northFleet } from '../../../simulation/campus/mobility.js';
import {
  centreY,
  noseX,
  firstCarlton,
  firstDoor,
  trafficCars,
  firstWheel,
} from '../../../simulation/campus/traffic.js';
import { car } from '../../../modeling/vehicles/campus/vehicle.js';
import { pavingBuild } from '../streets/paving.js';
import { build } from '../landscape/trees.js';
import { sites, CedarA, CedarB, BlueSpruce } from '../landscape/tree-sites.js';
import { grass } from '../landscape/turf.js';
import { plant } from '../landscape/house-flora.js';
import { cityscapePlant } from '../landscape/context-foliage.js';

export const white = 0xffffff;

export const iron2 = 0x343337;

export const black = 0x1c1b1e;

export const silver = 0xaaa9a3;

export const steel = 0x737477;

export const cream = 0xe1dacc;

export const red = 0xad2026;

export const yellow = 0xfeb421;

export const blue = 0x18385a;

export const PI = 3.14159265;

export function tile(k, size = 0, c = white, g = 0) {
  return new M(k, size, c, g);
}

export function quad(a, b, c, d, m) {
  emitQuad(a, b, c, d, m);
}

export function face(a, w, h, m) {
  quad(a.clone(), a.add(w), a.add(w).add(h), a.add(h), m);
}

export function box(a, b, m) {
  let o = new V(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.min(a.z, b.z)),
    u = X.scale(Math.abs(a.x - b.x)),
    t = Y.scale(Math.abs(a.y - b.y)),
    h = Z.scale(Math.abs(a.z - b.z));
  face(o.clone(), u.clone(), h.clone(), m);
  face(o.add(u), t.clone(), h.clone(), m);
  face(o.add(u).add(t), u.scale(-1), h.clone(), m);
  face(o.add(t), t.scale(-1), h.clone(), m);
  face(o.add(h), u.clone(), t.clone(), m);
  face(o.clone(), t.clone(), u.clone(), m);
}

export function B(a, b, c, x, y, z, m) {
  box(new V(a, b, c), new V(x, y, z), m);
}

export function rod(a, b, r, m, seg = 8, end = -1) {
  // Cylindrical column drums and carved trim have physical seams. Retain
  // coursed stone on full-scale rotundas, without mutating the shared paint.
  if (m?.g === 0.0216 && Math.max(r, end) < 1.1) m = new M(m.col, 0.0212);
  let axis = b.sub(a).unit(),
    u = axis.cross((Math.abs(axis.z) > 0.9 ? Y : Z).clone()).unit(),
    w = axis.cross(u);
  if (end < 0) {
    end = r;
  }
  let at = (i) => {
    return u.scale(Math.cos((i * 2 * PI) / seg)).add(w.scale(Math.sin((i * 2 * PI) / seg)));
  };
  for (let i = 0; i < seg; i++) {
    let p = at(i),
      q = at(i + 1);
    quad(a.add(p.scale(r)), a.add(q.scale(r)), b.add(q.scale(end)), b.add(p.scale(end)), m);
    quad(b.clone(), b.add(p.scale(end)), b.add(q.scale(end)), b.add(q.scale(end)), m);
    quad(a.clone(), a.add(q.scale(r)), a.add(p.scale(r)), a.add(p.scale(r)), m);
  }
}

export function pole(x, y, a, b, r, m, n = 12) {
  rod(new V(x, y, a), new V(x, y, b), r, m, n);
}

export function ring(a, u, w, r, thickness, m, n = 20) {
  let at = (i) => {
    return a.add(u.scale(r * Math.cos((i * 2 * PI) / n))).add(w.scale(r * Math.sin((i * 2 * PI) / n)));
  };
  for (let i = 0; i < n; i++) {
    rod(at(i), at(i + 1), thickness, m, 6);
  }
}

export function xf(x, y, z, w, h, k, s = 1) {
  face(new V(x, y - (s * w) / 2, z), Y.scale(s * w), Z.scale(h), tile(k));
}

export function front(x, y, z, w, h, m, s = 1) {
  face(new V(x - s * w * 0.5, y, z), X.scale(s * w), Z.scale(h), m);
}

export function transit() {
  scene.joint = 1;
  let a = scene.v.length;
  tram();
  scene.obstacles.pop();
  for (let j = a; j < scene.v.length; ++j) {
    let pt = scene.v[j];
    let p = pt.p.clone(),
      n = pt.n.clone();
    pt.p = new V(tramTrack - (p.y - centreY), platformNose + p.x - noseX, p.z - 0.006);
    pt.n = new V(-n.y, n.x, n.z);
  }
  let second = scene.v.length;
  scene.joint = 1;
  scene.carltonRun = true;
  tram();
  scene.obstacles.pop();
  scene.carltonRun = false;
  for (let j = second; j < scene.v.length; ++j) {
    let pt = scene.v[j];
    let p = pt.p.clone(),
      n = pt.n.clone();
    pt.p = new V(tramTrack - (p.y - centreY), platformNose + p.x - noseX, p.z - 0.006);
    pt.n = new V(-n.y, n.x, n.z);
    pt.joint = ((firstCarlton >>> 0) + (pt.joint == 1 ? 0 : (((pt.joint - (firstDoor >>> 0)) >>> 0) + 1) >>> 0)) >>> 0;
  }
  for (let k = 0; k < trafficCars; k++) {
    group(
      (k < 3 ? 'Spadina' : k < 5 ? 'St George' : k < northFleet ? 'College' : 'Bloor') +
        ' / through traffic ' +
        String(k + 1),
    );

    let author = k % 3;
    let start = scene.v.length;
    scene.joint = (2 + author) >>> 0;
    car(
      0,
      -7.04,
      [
        0x355260, 0x682529, 0xece5da, 0x474b54, 0x751e23, 0x394652, 0xe1e2db, 0xd9d8ce, 0x962c24, 0xe4dfd2, 0x1e344e,
        0x374344, 0xada7a3, 0x5a2023, 0x333637,
      ][k],
    );
    scene.obstacles.pop();
    if (k != author) {
      for (let j = start; j < scene.v.length; j++) {
        let id = scene.v[j].joint;
        if (id == (2 + author) >>> 0) {
          id = (2 + k) >>> 0;
        } else {
          if (id >= firstWheel >>> 0) {
            id += (2 * (k - author)) >>> 0;
          }
        }
        scene.v[j].joint = id;
      }
    }
  }
  scene.joint = 0;
}

export function wcGrounds() {
  pavingBuild();
}

export function wcPlant(city) {
  build(city.grove);
  for (let p of sites()) {
    if (p.model == CedarA >>> 0 || p.model == CedarB >>> 0) {
      continue;
    }
    let r = p.model == BlueSpruce >>> 0 ? 1.39 * p.scaleXY : Math.max(0.044, p.radius * 0.83);
    block(p.x - r, p.y - r, p.x + r, p.y + r);
  }
  grass(city.grove);
  plant(city.grove);
  cityscapePlant(city.grove);
}
