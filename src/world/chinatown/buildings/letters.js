import { Lettering } from '../../../engine/geometry/library.js';
import { scene } from '../../../engine/geometry/context.js';
import { Z } from '../../../simulation/chinatown/coordinates.js';
import { quad } from '../core/geometry.js';

export class Point {
  constructor(u = 0, v = 0, d = 0) {
    this.u = u;
    this.v = v;
    this.d = d;
  }
}

export class Run {
  constructor(p = [], aspect = 0) {
    this.p = p;
    this.aspect = aspect;
  }
}

let labelLibrary;
export function label(words, center, along, w, h, depth, paint) {
  let library = (labelLibrary ??= new Lettering(scene.sourceDir + '/../type.mesh'));
  let found = library.labels[words];
  if (found === undefined) {
    throw new Error('No inscription for ' + words);
  }
  let run = found;
  if (h <= 0) {
    h = w / run.aspect;
  }
  if (w <= 0) {
    w = h * run.aspect;
  }
  let normal = along.cross(Z).unit();
  let point = (p) => {
    return center
      .add(along.scale((p.u / 65535 - 0.5) * w))
      .add(Z.scale((p.v / 65535 - 0.5) * h))
      .add(normal.scale((p.d / 65535) * depth));
  };
  for (let i = 0; i < run.p.length; i += 3) {
    let a = point(run.p[i]),
      b = point(run.p[i + 1]),
      c = point(run.p[i + 2]);
    quad(a.clone(), b.clone(), c.clone(), c.clone(), paint);
  }
}
