import { bayDrive, garageWorld } from '../../../simulation/campus/quad-wellesley.js';
import { cutting } from '../../../simulation/campus/west.js';
import { parkRamp, rampPoint, surreyCut } from '../../../simulation/campus/quad-park.js';
import { shafts } from '../../../simulation/campus/museum.js';
import { southStair, servicePoint } from '../../../simulation/campus/quad-planetarium.js';
import { steps, side, bloor, hockeySurface } from '../../../simulation/campus/site-levels.js';
import { append, V } from '../../../engine/geometry/math.js';
import { Y } from '../../../simulation/campus/coordinates.js';
import { tri } from './botany.js';

export class Opening {
  constructor(a, b, c, d) {
    this.p = [a.clone(), b.clone(), c.clone(), d.clone()];
    this.left = 1e6;
    this.right = -1e6;
    this.south = 1e6;
    this.north = -1e6;
    {
      for (let q of this.p) {
        this.left = Math.min(this.left, q.x);
        this.right = Math.max(this.right, q.x);
        this.south = Math.min(this.south, q.y);
        this.north = Math.max(this.north, q.y);
      }
    }
  }
}

const stationHoles = shafts.map(([x, y, u, v]) =>
  new Opening(new V(x, y), new V(u, y), new V(u, v), new V(x, v)),
);
stationHoles.push(new Opening(
  new V(...servicePoint(southStair.west,southStair.south)),new V(...servicePoint(southStair.east,southStair.south)),
  new V(...servicePoint(southStair.east,southStair.north)),new V(...servicePoint(southStair.west,southStair.north)),
));

// The physics service ramp also pierces the backing layers. Keep the
// cutting independent of the Museum station's six entrance outlines.
stationHoles.push(new Opening(
  new V(cutting.west,cutting.south),new V(cutting.east,cutting.south),
  new V(cutting.east,cutting.north),new V(cutting.west,cutting.north),
));
// Keep the old surface and the lower backing out of the Wellesley ramp.
stationHoles.push(new Opening(
  new V(...rampPoint(.294,parkRamp.length-.24)),new V(...rampPoint(parkRamp.width-.294,parkRamp.length-.24)),
  new V(...rampPoint(parkRamp.width-.294,.028)),new V(...rampPoint(.294,.028)),
));
// Bay-facing garage between Rolltation and the St Joseph building.
// Clip in the same rotated frame as the retaining walls and road grade.
stationHoles.push(new Opening(
  new V(...garageWorld(bayDrive.length-.196,.187)),new V(...garageWorld(.012,.187)),
  new V(...garageWorld(.012,bayDrive.width-.187)),new V(...garageWorld(bayDrive.length-.196,bayDrive.width-.187)),
));
// The former surface lane ends at the closed Grosvenor service gate.
// The retaining walls overlap both long edges of this opening.
stationHoles.push(new Opening(
  new V(surreyCut.west,surreyCut.mouth),new V(surreyCut.east,surreyCut.mouth),
  new V(surreyCut.east,surreyCut.back),new V(surreyCut.west,surreyCut.back),
));
export function cutShaft(a, b, c, m) {
  cutEmit(a, b, c, m, 0, stationHoles);
}
export function stationBase(x, y, u, v, z, m) {
  const a = new V(x, y, z), b = new V(u, y, z), c = new V(u, v, z), d = new V(x, v, z);
  cutShaft(a, b, c, m);
  cutShaft(a, c, d, m);
}

export function footprints() {
  let out = [];
  // Trim the old paths at the fencing of the two hockey fields. This
  // preserves the connecting path triangles outside the four boundaries.
  const { left, right, south, north } = hockeySurface;
  append(out, new Opening(new V(left, south), new V(right, south), new V(right, north), new V(left, north)));
  for (let j = 0; j < 6; j++) {
    let a = steps[j].clone(),
      b = steps[j + 1].clone(),
      u = side(j),
      w = side(j + 1);
    append(out, new Opening(a.sub(u), b.sub(w), b.add(w), a.add(u)));
  }
  for (let [x, w] of [
    [400.895, 0.683],
    [404.371, 1.421],
  ]) {
    let y = -100.257;
    append(out, new Opening(new V(x, y), new V(x + w, y), new V(x + w, -60.835), new V(x, -60.835)));
  }
  for (let j = 1; j < bloor.length; j++) {
    let a = bloor[(j - 1) >>> 0].clone(),
      b = bloor[j].clone(),
      s = Y.scale(8);
    append(out, new Opening(a.sub(s), b.sub(s), b.add(s), a.add(s)));
  }
  return out.concat(stationHoles);
}

let cutEmitHoles;
export function cutEmit(a, b, c, m, from = 0, holes = (cutEmitHoles ??= footprints())) {
  let l = Math.min(a.x, b.x, c.x),
    r = Math.max(a.x, b.x, c.x);
  let s = Math.min(a.y, b.y, c.y),
    n = Math.max(a.y, b.y, c.y);
  for (let i = from; i < holes.length; i++) {
    let hole = holes[i];
    if (r <= hole.left || l >= hole.right || n <= hole.south || s >= hole.north) {
      continue;
    }
    let poly = [a.clone(), b.clone(), c.clone()];
    for (let j = 0; j < 4 && poly.length > 0; j++) {
      let p = hole.p[j].clone(),
        dir = hole.p[(j + 1) % 4].sub(p);
      let inside = [],
        outside = [];
      let prev = poly[poly.length - 1].clone();
      let da = dir.cross(prev.sub(p)).z;
      for (let q of poly) {
        let db = dir.cross(q.sub(p)).z;
        if (Math.trunc(da < 0) != Math.trunc(db < 0)) {
          let edge = prev.add(q.sub(prev).scale(da / (da - db)));
          inside.push(edge);
          outside.push(edge);
        }
        (db < 0 ? outside : inside).push(q);
        prev = q;
        da = db;
      }
      for (let k = 2; k < outside.length; k++) {
        let o = outside[0].clone(),
          u = outside[k - 1].clone(),
          v = outside[k].clone();
        if (u.sub(o).cross(v.sub(o)).z > 1e-7) {
          cutEmit(o.clone(), u.clone(), v.clone(), m, i + 1, holes);
        }
      }
      [poly, inside] = [inside, poly];
    }
    return;
  }
  tri(a.clone(), b.clone(), c.clone(), m);
}
