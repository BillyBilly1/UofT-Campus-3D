import { Z } from '../../../simulation/chinatown/coordinates.js';
import { clamp, duplicate } from '../../../engine/geometry/math.js';
import { M, scene } from '../../../engine/geometry/context.js';
import { quad } from './geometry.js';

export function ribbon(a, b, radius, seed, grade, strength = 1) {
  let u = b.sub(a).unit(),
    n = Z.cross(u);
  let length = b.sub(a).len();
  let count = Math.max(4, Math.trunc(Math.ceil(length / 0.36)));
  let phase = (seed % 157) * 0.337;
  let edge = (i, s) => {
    let q = (length * i) / count,
      t = phase + q;
    let basin = 0.58 + 0.21 * Math.sin(t * 0.95) + 0.13 * Math.sin(t * 2.46 + s) + 0.08 * Math.cos(t * 6.71);
    let pool = clamp(Math.min(q, length - q) * 1.6, 0, 1);
    let w = radius * pool * Math.max(0.03, basin - Math.abs(grade) * q * 0.23);
    return a.add(u.scale(q)).add(n.scale(s * w + radius * 0.11 * Math.sin(t * 1.727)));
  };
  for (let i = 0; i < count; i++) {
    let A = edge(i, -1),
      B = edge(i + 1, -1),
      C = edge(i + 1, 1),
      D = edge(i, 1);
    let film = new M(0xa3afb6, -11.0 - strength * 0.5);
    let first = scene.v.length;
    quad(A.clone(), B.clone(), C.clone(), D.clone(), duplicate(film));
    for (let k = first; k < scene.v.length; k++) {
      let delta = scene.v[k].p.sub(a);
      let along = delta.x * u.x + delta.y * u.y;
      scene.v[k].n = Z;
      if (along < 0.001 || along > length - 0.001) {
        scene.v[k].gloss = -11;
      }
    }
  }
}
