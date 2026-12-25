import { Wardrobe } from '../../../engine/geometry/library.js';
import { scene } from '../../../engine/geometry/context.js';
import { Vertex } from '../../../engine/geometry/buffer.js';
import { V } from '../../../engine/geometry/math.js';
import { dye, fit } from './wardrobe.js';
import { firstWalker, jointsPerPerson } from '../../../simulation/chinatown/traffic.js';
import { sculpt } from '../../../world/chinatown/buildings/portrait-detail.js';

export function blendColour(from, to, k) {
  let c = 0;
  for (let b of [0, 8, 16]) {
    c |= Math.trunc(Math.round(((from >> b) & 255) * (1 - k) + ((to >> b) & 255) * k)) << b;
  }
  return c;
}

export class Sample {
  constructor(p = Array(3).fill(0), n = Array(3).fill(0), surface = 0, uv = Array(2).fill(0), primary = 0, blend = 0) {
    this.p = p;
    this.n = n;
    this.surface = surface;
    this.uv = uv;
    this.primary = primary;
    this.blend = blend;
  }
}

export class Actor {
  constructor(points = [], elements = [], palette = [], ao = []) {
    this.points = points;
    this.elements = elements;
    this.palette = palette;
    this.ao = ao;
  }
}

let emitLibrary;
// Preserve the 12 motion channels and the 48-byte common vertex. The upper
// byte of tint stores the second local bone and a 0..15 half-range weight.
export function emit(origin, d, id, walker = -1) {
  let library = (emitLibrary ??= new Wardrobe(scene.sourceDir + '/../cast.mesh'));
  let a = library.actors[id];
  let tag = 'matCast' + (id < 10 ? '0' : '') + String(id);
  let fabric = walker == 20 ? 'matCastPaisley' : walker == 1 ? 'matCastStripe' : tag + 'B';
  let body = scene.ids[fabric],
    head = scene.ids[tag + 'H'];
  let walking = walker >= 0;
  let transit = !walking && scene.joint == 1;
  let points = Array.from({ length: a.points.length }, () => new Vertex());
  for (let i = 0; i < points.length; i++) {
    let s = a.points[i];
    if (!walking && !s.surface) {
      continue;
    }
    let p = new V((s.p[0] * d) / 16000, (s.p[1] * d) / 16000, s.p[2] / 16000);
    let normal = new V(s.n[0] * d, s.n[1] * d, s.n[2]);
    let tint = a.palette[i];
    let finish = s.surface == 1 ? 0.12 : s.surface == 2 ? -0.22 : -0.16;
    if (walking) {
      dye(tint, finish, id, walker, p.clone(), s);
    }
    tint = blendColour(0, tint | 0, a.ao[i] / 255) >>> 0;
    let part = scene.joint;
    if (walking) {
      if (normal.len() == 0 && s.surface == 1 && p.z > 1.5) {
        normal = p.sub(new V(0.015 * d, 0, 1.63));
      }
      if ((walker == 1 || walker == 23) && p.z > 1.643) {
        let w = Math.min(1, (p.z - 1.643) / 0.033);
        p.y *= 1 - 0.18 * w;
        p.x *= 1 - 0.11 * w;
      }
      if (walker == 20) {
        let z = (p.z - 1.107) / 0.263;
        let ease = Math.exp(-z * z);
        normal.z += (normal.x * p.x * ((0.4 * z * ease) / 0.263)) / (1 + 0.2 * ease);
        normal.x /= 1 + 0.2 * ease;
        p.x *= 1 + 0.2 * ease;
      }
      part = (firstWalker + walker * jointsPerPerson + s.primary) >>> 0;
      tint |= ((s.blend >>> 0) << 24) >>> 0;
    }
    points[i] = new Vertex(origin.add(p), normal.unit(), s.uv[0] / 65535, s.uv[1] / 65535, tint, 0, finish, part);
  }
  if (!walking) {
    for (let i of a.elements) {
      if (a.points[i].surface) {
        scene.v.push(points[i]);
      }
    }
    return;
  }
  sculpt(a, points, origin.clone(), d, id);
  fit(origin.clone(), d, id, walker, a, points);
}

export function portrait(centre, d, index, unused3, unused4, unused5) {
  emit(centre.clone(), d, (index * 5 + 3) % 14);
}
