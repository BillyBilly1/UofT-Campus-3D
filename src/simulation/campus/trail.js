import { easeBand } from './scene.js';
import { V, lowerBound } from '../../engine/geometry/math.js';
import { Spawn } from './coordinates.js';

export class Edges {
  constructor(lo = 0, hi = 0) {
    this.lo = lo;
    this.hi = hi;
  }
  map(x, width) {
    return x + this.lo - (this.lo + this.hi) * (x / width);
  }
  shift() {
    return 0.5 * (this.lo - this.hi);
  }
}

export function whitneyFlare(t, centre, radius) {
  return 1 - easeBand(Math.abs(t - centre), 0, radius);
}

export function field(y) {
  return new Edges(
    0.762 * whitneyFlare(y, 162.13, 6.27) +
      0.851 * whitneyFlare(y, 175.12, 5.73) +
      0.411 * whitneyFlare(y, 194.15, 4.24),
    0.641 * whitneyFlare(y, 156.53, 3.47) +
      0.854 * whitneyFlare(y, 170.89, 4.11) +
      0.282 * whitneyFlare(y, 179.47, 4.12) +
      0.336 * whitneyFlare(y, 190.61, 2.76),
  );
}

export function court(y) {
  return new Edges(
    0.414 * whitneyFlare(y, 161.29, 4.91) +
      0.782 * whitneyFlare(y, 176.12, 6.63) +
      0.496 * whitneyFlare(y, 194.09, 3.26),
    0.39 * whitneyFlare(y, 167.64, 5.22) +
      0.746 * whitneyFlare(y, 191.48, 3.55) +
      0.666 * whitneyFlare(y, 202.69, 5.83),
  );
}

export function spur(x) {
  return new Edges(1.133 * whitneyFlare(x, 541.66, 4.09), 0.528 * whitneyFlare(x, 538.16, 3.02));
}

export class Sample {
  constructor(distance = 0, p = new V()) {
    this.distance = distance;
    this.p = p;
  }
}

// Northbound companion to the east-west walk. The sampling table is
// parameterised by metres of arc length so a bend does not change speed.
export class CampusPath {
  constructor() {
    this.line = [];
    this.length = 0;
    {
      let stops = [
        new V(471.27, 3.41),
        new V(471.27, 12.45),
        new V(471.27, 29),
        new V(471.28, 41.69),
        new V(471.28, 60),
        new V(471.297, 78.93),
        new V(471.315, 91.87),
        new V(471.31, 106.31),
        new V(471.31, 113.521),
        new V(471.333, 116.952),
        new V(471.966, 118.795),
        new V(473.66, 119.195),
        new V(475.771, 119.431),
        new V(477.02, 120.093),
        new V(478.557, 121.18),
        new V(483.117, 121.561),
        new V(491.83, 121.552),
        new V(503.17, 121.552),
        new V(514.141, 121.542),
        new V(522.951, 121.415),
        new V(531.76, 120.986),
        new V(539.266, 120.683),
        new V(543.811, 120.715),
        new V(545.671, 121.14),
        new V(546.91, 122.648),
        new V(547.28, 124.817),
        new V(547.317, 129.45),
        new V(547.26, 147.121),
        new V(547.381, 164.269),
        new V(547.29, 181.965),
        new V(547.21, 198.507),
      ];
      let count = stops.length;
      this.line.push(new Sample(0, stops[0].clone()));
      for (let i = 0; i < count - 1; i++) {
        let a = stops[i].clone(),
          b = stops[i + 1].clone();
        let l = b.sub(a).len();
        let m = b
            .sub(stops[Math.max(0, i - 1)].clone())
            .unit()
            .scale(l),
          n = stops[Math.min(count - 1, i + 2)].sub(a).unit().scale(l);
        let samples = Math.trunc(Math.ceil(l * 40));
        for (let j = 1; j <= samples; j++) {
          let t = j / samples,
            u = 1 - t;
          let p = a
            .add(b.sub(a).scale(t * t * (3 - 2 * t)))
            .add(m.scale(u * u * t))
            .sub(n.scale(t * t * u));
          if (p.y > 150) {
            p.x += field(p.y).shift();
          }
          this.length += p.sub(this.line[this.line.length - 1].p.clone()).len();
          this.line.push(new Sample(this.length, p.clone()));
        }
      }
    }
  }
  at(s) {
    if (s <= 0) {
      return this.line[0].p.clone();
    }
    if (s >= this.length) {
      return this.line[this.line.length - 1].p.clone();
    }
    let index = lowerBound(this.line, s, (a, d) => {
      return a.distance < d;
    });
    let a = this.line[index - 1],
      b = this.line[index];
    return a.p.add(b.p.sub(a.p.clone()).scale((s - a.distance) / (b.distance - a.distance)));
  }
  pose(s) {
    let p = this.at(s),
      d = this.at(s + 3.22).sub(this.at(s - 1.768));
    let yaw = 57.2957795 * Math.atan2(d.y, d.x);
    let look = (from, to, degrees, lead) => {
      return degrees * (easeBand(s, from, from + lead) - easeBand(s, to - lead, to));
    };
    yaw +=
      look(16, 47, -24, 7) +
      look(49, 74, 15, 8) +
      look(86, 114, -41, 10) +
      look(119, 134, 17, 5) +
      look(138, 154, -17, 6) +
      look(184, 197, -17, 5) +
      look(216, 235, 21, 7);
    return new Spawn(p.x, p.y, yaw, 1.25 + look(24, 45, 4, 8) + look(87, 112, 5, 9) - look(127, 148, 5, 6));
  }
}

let campusPathPath;
export function campusPath() {
  let path = (campusPathPath ??= new CampusPath());
  return path;
}
