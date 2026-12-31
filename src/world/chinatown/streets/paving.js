import {aroundPit} from '../downtown/lumb-level.js';
import {aroundGallery} from '../../campus/downtown/streets/shafts.js';
import {eastDundasInfill} from '../downtown/beverley-relief.js';
import {inlays} from '../../campus/streets/inlays.js';
import {packedTop} from '../../spadina/court-boundaries.js';
import { laneMouth, laneRise } from '../../../simulation/chinatown/service.js';
import {dundasApron} from './dundas-apron.js';
import { junction } from './spadina-rail.js';
import {
  RandomStream,
  clamp,
  V,
  upperBound,
  duplicate,
  lerp,
  lowerBound,
  append,
  copyRows,
  code,
} from '../../../engine/geometry/math.js';
import {
  quad,
  PI,
  tile,
  face as _face,
  rod,
  B,
  iron as _iron,
  box,
  pole as _pole,
  steel as _steel,
} from '../core/geometry.js';
import { Z, X, Y as _Y } from '../../../simulation/chinatown/coordinates.js';
import { M as _M, scene, group, choose, rnd } from '../../../engine/geometry/context.js';
import { castZ } from '../core/craft.js';
import { VertexBuffer, Vertex } from '../../../engine/geometry/buffer.js';
import { Placement } from '../core/city.js';
import {
  inward,
  ramp,
  radius as _radius,
  warningFront,
  warningBack,
  span as _span,
  depth as _depth,
  warning as _warning,
  covers as _covers,
  valves,
} from '../../../simulation/chinatown/scene.js';

export class Random {
  constructor(seed) {
    this.state = new RandomStream(seed);
    {
    }
  }
  range(a = 0, b = 1) {
    return a + (b - a) * ((this.state.sample() >>> 8) / 16777216);
  }
  pick(colors) {
    return colors[this.state.sample() % colors.length];
  }
}

export function fade(a, b, x) {
  let t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export function pulse(x) {
  return Math.exp(-x * x);
}

export function triangle(a, b, c, m) {
  quad(a.clone(), b.clone(), c.clone(), c.clone(), m);
}

// A fragment partially buried in the substrate. Vary the silhouette, the
// pitch of the facets and the aspect ratio. No alpha cards or screen noise.
export function fleck(r, p, radius, height, tint, sides, oval = 1) {
  let a = r.range(-PI, PI);
  let u = new V(radius * Math.cos(a), radius * Math.sin(a), 0),
    w = new V(-u.y * oval, u.x * oval, 0);
  let edge = (j) => {
    let t = (j + r.range(-0.17, 0.17)) * ((2 * PI) / sides);
    return p
      .add(
        u
          .scale(Math.cos(t))
          .add(w.scale(Math.sin(t)))
          .scale(r.range(0.72, 1.17)),
      )
      .sub(Z.scale(0.00048 + height * 0.55));
  };
  let c = p.add(Z.scale(height)).add(u.scale(r.range(-0.24, 0.24)));
  let start = edge(0),
    b = start.clone();
  for (let j = 1; j <= sides; j++) {
    let next = j == sides ? start.clone() : edge(j);
    triangle(c.clone(), b.clone(), next.clone(), tint);
    b = next;
  }
}

// An increase in distance from the curb goes toward the rail bed. A shallow
// sag in the north channel catches water under the hydrant from frames 184–191.
export function edgeFor(s) {
  return s > 0 ? 1.02 : -12;
}

export function asphaltProfile(x, y) {
  let d = Math.min(1.02 - y, y + 12);
  let variation =
    0.0013 * Math.sin(1.64 * x + 2.53 * y) + 0.0014 * Math.sin(0.52 * x - 5.11 * y) + 0.0008 * Math.sin(9 * x - 14 * y);
  let tire = pulse((Math.abs(d - 1.54) - 0.79) / 0.215);
  let z = 0.0048 + 0.0042 * fade(0.04, 2.92, d) - 0.0035 * tire + variation;
  z -= 0.0025 * pulse((d - 0.19) / 0.27);
  if (y > 0) {
    let bowl = fade(91.78, 93.32, x) * fade(101.77, 99.45, x);
    let rim = 0.405 + 0.062 * Math.sin(2.43 * x) + 0.047 * Math.sin(4.11 * x) + 0.013 * Math.sin(19.03 * x);
    let bank = fade(90.87, 91.4, x) * fade(102.35, 101.84, x) * fade(0.97, 0.65, d);
    z = Math.max(z + 0.0041 * bank, 0.0057 * bank);
    z -= 0.0104 * bowl * fade(rim + 0.11, rim - 0.16, d);
  }
  let apron = Math.max(fade(13.8, 13.44, x), fade(144, 144.36, x));
  return z * fade(10, 10.68, x) * fade(149, 148.42, x) * (1 - apron * (1 - fade(0, 0.17, d)));
}

// Interpolate the actual triangle under each small stone, leaf, paint corner
// or tar cut. The wheel-rut profile alone can be several millimetres off.
export class SurfaceGrid {
  constructor(x = [], d = [], rows = []) {
    this.x = x;
    this.d = d;
    this.rows = rows;
  }
  at(px, py, side) {
    let interval = (t, v) => {
      return clamp(upperBound(t, v) - 1, 0, t.length - 2);
    };
    let depth = side * (edgeFor(side) - py);
    let i = interval(this.x, px),
      j = interval(this.d, depth);
    let u = clamp((px - this.x[i]) / (this.x[i + 1] - this.x[i]), 0, 1);
    let t = clamp((depth - this.d[j]) / (this.d[j + 1] - this.d[j]), 0, 1);
    let ja = side > 0 ? j + 1 : j,
      jb = side > 0 ? j : j + 1;
    if (side > 0) {
      t = 1 - t;
    }
    let a = this.rows[i][ja].z,
      b = this.rows[i + 1][ja].z,
      c = this.rows[i + 1][jb].z,
      d = this.rows[i][jb].z;
    return a + (b - a) * Math.max(0, u - t) + (d - a) * Math.max(0, t - u) + (c - a) * Math.min(u, t);
  }
}

export const lanes = Array.from({ length: 2 }, () => new SurfaceGrid());

export function asphaltHeight(x, y) {
  if (x < 10 || x > 149) {
    return 0;
  }
  return lanes[+(y > -5.5)].at(x, y, y > -5.5 ? 1 : -1);
}

export const drains = [15.6, 39.1, 66.8, 90.5, 114.79, 141.86];

export function lane(r, side, stains=drips()) {
  let edge = edgeFor(side),
    span = side > 0 ? 3.27 : 3.24;
  let from = 10;
  let road = tile('road');
  function paint(a,b,c,finish) {
    if(packedTop(a,b,c,originX,originY))triangle(a,b,c,duplicate(finish));
  }
  let depths = [
    0,
    0.03,
    0.12,
    0.205,
    0.29,
    0.365,
    0.427,
    0.506,
    0.582,
    0.68,
    0.765,
    0.86,
    1.01,
    1.22,
    1.52,
    1.84,
    2.1,
    2.28,
    2.4,
    2.62,
    2.83,
    3.04,
    span,
  ];
  let grid = lanes[+(side > 0)];
  grid.x.length = 0;
  grid.rows.length = 0;
  grid.d = depths;
  let row = (x) => {
    let points = [];
    for (let d of depths) {
      let y = edge - side * d;
      points.push(new V(x, y, asphaltProfile(x, y)));
    }
    grid.x.push(x);
    grid.rows.push(points);
    return points;
  };
  let split = [from, 149];
  for (let center of drains) {
    split.push(center - 0.325);
    split.push(center + 0.325);
  }
  split.sort((a, b) => a - b);
  let a = row(from);
  for (let k = 1; k < split.length; k++) {
    let limit = split[k];
    let opening = k % 2 == 0;
    for (let x = split[k - 1]; x < limit; ) {
      let step = side > 0 && Math.abs(x - 96.7) < 6 ? 0.059 : 0.196;
      x = Math.min(limit, x + step * r.range(0.84, 1.16));
      if (limit - x < 0.024) {
        x = limit;
      }
      let b = row(x);
      for (let i = 1; i < depths.length; i++) {
        if (opening && i >= 2 && i <= 9) {
          continue;
        }
        const j=side>0?i:i-1,k=side>0?i-1:i;
        stains.tile([a[j],b[j],b[k]],road,paint);
        stains.tile([a[j],b[k],a[k]],road,paint);
      }
      [a, b] = [b, a];
    }
  }
  for (let k = 0; k < (side > 0 ? 2950 : 1050); k++) {
    let x = r.range(12, 145),
      d = 0.014 + 3.1 * Math.pow(r.range(), 4),
      y = edge - side * d;
    if (
      d < 0.69 &&
      drains.some((a) => {
        return Math.abs(x - a) < 0.4;
      })
    ) {
      continue;
    }
    let rad = r.range(0.0035, 0.013);
    fleck(
      r,
      new V(x, y, asphaltHeight(x, y)),
      rad,
      rad * 0.25,
      new _M(r.pick([0x8d8983, 0x6a6259, 0x34312d, 0x464344, 0x737374, 0x978e7f])),
      4,
      r.range(0.6, 1.4),
    );
  }
  if (side > 0) {
    _face(new V(91.45, 0.33, 0.0035), X.scale(10.37), _Y.scale(0.69), new _M(0x2d3038, -1.18));
    let wash = new Random((scene.currentCity.detail.seed + 157) >>> 0);
    for (let i = 0; i < 1950; i++) {
      let x = wash.range(92.3, 100.88),
        a = 0.338,
        b = 0.99;
      if (asphaltHeight(x, b) > 0.0035) {
        continue;
      }
      for (let k = 0; k < 8; k++) {
        let y = 0.5 * (a + b);
        if (asphaltHeight(x, y) < 0.0035) {
          b = y;
        } else {
          a = y;
        }
      }
      let y = a + wash.range(-0.07, 0.03);
      let rad = wash.range(0.0039, 0.012);
      let col = wash.pick([0x25232a, 0x35343b, 0x38373b, 0x242127, 0x36343c, 0x555056, 0x8d8883]);
      fleck(wash, new V(x, y, asphaltHeight(x, y)), rad, rad * 0.29, new _M(col, 0.18), 5, wash.range(0.64, 1.2));
    }
    for (let i = 0; i < 322; i++) {
      let x = wash.range(93.1, 99.83),
        y = wash.range(0.395, 0.903);
      let z = asphaltHeight(x, y),
        size = wash.range(0.0019, 0.008);
      if (z < -0.001 || z > 0.0051) {
        continue;
      }
      let c = wash.pick([0x866c52, 0x635744, 0x725f49, 0x928980, 0xbcb7b3, 0x5e5d58]);
      fleck(wash, new V(x, y, z), size, 0.002 + size * 0.46, new _M(c, 0.42), 5, 0.71);
    }
    for (let i = 0; i < 23; i++) {
      let x = r.range(93.2, 100.06),
        y = r.range(0.8, 0.985);
      if (asphaltHeight(x, y) > 0.0032) {
        continue;
      }
      let p = new V(x, y, 0.0047),
        q = p.add(new V(r.range(-0.024, 0.024), r.range(-0.014, 0.012), 0.0003));
      rod(p.clone(), q.clone(), 0.0028, new _M(i % 4 ? 0xafa69a : 0x6c5644), 5);
    }
  }
}

// Edge of the working rail face is 747.5 mm from the track centre. A separate
// shallow guard lip and a recessed dark floor form the 34 mm flangeway.
export const gaugeHalf = 0.7475;

export const railCenters = [-7.04, -3.96];

export class Roll {
  constructor(offset = 0, z = 0, mat = new _M()) {
    this.offset = offset;
    this.z = z;
    this.mat = mat;
  }
}

export function rails() {
  let r = new Random((scene.currentCity.detail.seed + 8101) >>> 0);
  let tread = new _M(0x827e7c, 0.148),
    cheek = new _M(0x6b5748, 0.062),
    web = new _M(0x4c3a31, 0.05),
    rubber = new _M(0x413c38),
    slot = new _M(0x2b2524);
  let rim = [
    new Roll(-0.092, 0.013, duplicate(rubber)),
    new Roll(-0.061, 0.013, duplicate(web)),
    new Roll(-0.057, 0.017, duplicate(cheek)),
    new Roll(-0.037, 0.017, duplicate(cheek)),
    new Roll(-0.034, 0.013, duplicate(web)),
    new Roll(-0.034, -0.014, duplicate(slot)),
    new Roll(0, -0.014, duplicate(web)),
    new Roll(0, 0.014, duplicate(cheek)),
    new Roll(0.004, 0.019, duplicate(tread)),
    new Roll(0.021, 0.021, duplicate(tread)),
    new Roll(0.047, 0.0205, duplicate(cheek)),
    new Roll(0.061, 0.018, duplicate(web)),
    new Roll(0.065, 0.013, duplicate(rubber)),
    new Roll(0.096, 0.013, duplicate(web)),
  ];
  for (let c of railCenters) {
    for (let sign of [-1, 1]) {
      let y = c + sign * gaugeHalf;
      let pos = (x, t) => {
        return new V(x, y + t.offset * sign, t.z);
      };
      for (let l = -253.5; l < 218; ) {
        let h = l < 7 ? 7 : l > 149 ? 218 : Math.min(218, l + r.range(2.3, 4.17));
        let oxide = r.pick([0x675349, 0x57463a, 0x60524b, 0x775b47]);
        for (let i = 0; i + 1 < rim.length; i++) {
          let a = rim[i],
            b = rim[i + 1];
          let m = duplicate(a.mat);
          if (m.col == cheek.col) {
            m.col = oxide >>> 0;
          }
          if (sign < 0) {
            [a, b] = [b, a];
          }
          quad(pos(l, a), pos(h, a), pos(h, b), pos(l, b), m);
        }
        l = h;
      }
      for (let i = 0; i < 112; i++) {
        let left = r.range(10, 148),
          len = r.range(0.05, 0.96);
        let z = r.range(-0.012, -0.009);
        let base = new V(left, y - sign * 0.017, z);
        let dir = _Y.scale(sign);
        let sediment = new _M(r.pick([0x433629, 0x554338, 0x684e39, 0x57493c]));
        let a = base.sub(dir.scale(0.017)).sub(Z.scale(z + 0.014)),
          b = a.add(dir.scale(0.034));
        for (let j = 1; j <= 6; j++) {
          let t = j / 6;
          let p = base.add(X.scale(len * t)).add(Z.scale(j == 6 ? -(z + 0.014) : r.range(-0.0021, 0.0015)));
          let c = p.sub(dir.scale(0.017)),
            d = p.add(dir.scale(0.017));
          if (sign > 0) {
            quad(a.clone(), c.clone(), d.clone(), b.clone(), duplicate(sediment));
          } else {
            quad(a.clone(), b.clone(), d.clone(), c.clone(), duplicate(sediment));
          }
          if (j < 6) {
            let color = r.pick([0x705947, 0x655442, 0x403631, 0x957e6e, 0x523d2d]);
            fleck(
              r,
              p.add(dir.scale(r.range(-0.009, 0.009))),
              r.range(0.0035, 0.009),
              r.range(0.002, 0.0045),
              new _M(color),
              4,
            );
          }
          a = c;
          b = d;
        }
      }
      for (let i = 0; i < 360; i++) {
        let x = r.range(10, 149);
        let d = r.range() > 0.52 ? r.range(-0.055, -0.041) : r.range(0.051, 0.061);
        let z = d < 0 ? 0.017 : 0.0205 - (d - 0.047) * (0.0025 / 0.014);
        let rust = r.pick([0x784c31, 0x514338, 0x624134, 0x534034]);
        fleck(r, new V(x, y + sign * d, z), r.range(0.004, 0.014), 0.00083, new _M(rust), 4, 0.44);
      }
    }
  }
}

// The drops are a change of asphalt finish, with no second layer.
// Cut the same irregular silhouettes into each actual rut triangle.
export function drips() {
  const stain=inlays();
  let r = new Random((scene.currentCity.detail.seed + 3891) >>> 0);
  for (let k = 0; k < 146; k++) {
    let side = k % 3 ? 1 : -1;
    let x = r.range(14.27, 144.58);
    let y = (side > 0 ? -0.532 : -10.54) + r.range(-0.35, 0.34);
    if (k % 7 == 1) {
      y = edgeFor(side) - side * r.range(0.093, 0.58);
    }
    let size = r.range(0.013, 0.058);
    let tilt = r.range(-0.31, 0.31);
    let dark = tile('road', 3.3, r.pick([0xa1a0a5, 0x87878d, 0x676365, 0x747179, 0x8a898c, 0xacaab1]));
    let count = Math.trunc(r.range(3, 10));
    for (let j = 0; j < count; j++) {
      let dx = j ? r.range(-0.062, 0.338) : 0;
      let d = j ? r.range(0.005, 0.023) : size;
      let center = new V(x + dx, y + tilt * dx + (j ? r.range(-0.055, 0.055) : 0), 0);
      if (
        Math.abs(y - edgeFor(side)) < 0.66 &&
        drains.some((v) => {
          return Math.abs(center.x - v) < 0.389;
        })
      ) {
        continue;
      }
      const ring=[],sides=j?5:9;
      // Keep the last pair of draws used to close the old fan.
      for(let i=0;i<=sides;i++){
        const theta=(2*PI*(i+r.range(-.23,.23)))/sides;
        const radius=d*r.range(.74,1.26);
        if(i<sides)ring.push(center.add(new V(Math.cos(theta),.746*Math.sin(theta)).scale(radius)));
      }
      const convex=ring.every((a,i)=>{
        const b=ring[(i+1)%sides],c=ring[(i+2)%sides];
        return (b.x-a.x)*(c.y-a.y)>(b.y-a.y)*(c.x-a.x);
      });
      if(convex)stain.add(ring,dark);
      else for(let i=0;i<sides;i++)stain.add([center,ring[i],ring[(i+1)%sides]],dark);
    }
  }
  return stain;
}

// The seal alongside the rail bed is squeezed into shallow scallops in
// the cast. Stop well outside the rail boot and leave the running face clear.
export function bedEdge(x, y, side, concrete) {
  let r = new Random((((scene.currentCity.detail.seed + ((x * 1593) >>> 0)) >>> 0) + (side >>> 0)) >>> 0);
  let old = Array.from({ length: 4 }, () => new V());
  let pit = r.range(0.15, 0.93),
    depth = r.range(0.002, 0.023);
  let n = side > 0 ? 39 : 19;
  for (let i = 0; i <= n; i++) {
    let t = i / n,
      u = x + 3.484 * t;
    let loss = depth * pulse((t - pit) / 0.039) + r.range(0.0006, 0.0081);
    let wet = asphaltHeight(u, y);
    let at = (d, z) => {
      return new V(u, y - side * d, z);
    };
    let edge = [
      at(0.063, 0.013),
      at(0.011 + loss, 0.0129 + r.range(-0.00065, 0.00048)),
      at(0.005 + loss, lerp(0.012, wet, 0.38)),
      at(-0.003, wet - 0.00033),
    ];
    if (i) {
      let chip = new _M(r.pick([0x8b7f77, 0x918986, 0xa59b95, 0x847770]));
      let pitch = new _M(r.pick([0x4f4a48, 0x554f4c, 0x514d4a, 0x504947, 0x423c3a]));
      for (let k = 0; k < 3; k++) {
        let mat = duplicate(k == 0 ? concrete : k == 1 ? chip : pitch);
        if (side > 0) {
          quad(old[k].clone(), edge[k].clone(), edge[k + 1].clone(), old[k + 1].clone(), mat);
        } else {
          quad(old[k + 1].clone(), edge[k + 1].clone(), edge[k].clone(), old[k].clone(), mat);
        }
      }
    }
    if (i == 0 || i == n) {
      for (let k = 0; k < 3; k++) {
        let a = edge[k].clone(),
          b = edge[k + 1].clone();
        if (Math.trunc(i == n) == Math.trunc(side > 0)) {
          [a, b] = [b, a];
        }
        quad(a.clone(), b.clone(), new V(u, b.y, 0.0001), new V(u, a.y, 0.0001), new _M(0x796f68));
      }
    }
    old = edge.slice();
  }
}

export function bed(x, tint) {
  let l = -8.76;
  let segment = (a, b) => {
    let concrete = tile('bed', 4.45, tint);
    let z = 0.013;
    let local = x >= 10.5 && x < 147;
    let south = local && a == -8.76,
      north = local && b == -2.25;
    let start = a + (south ? 0.063 : 0),
      end = b - (north ? 0.063 : 0);
    quad(
      new V(x, start, z),
      new V(x + 3.484, start, z),
      new V(x + 3.484, end, z),
      new V(x, end, z),
      duplicate(concrete),
    );
    if (north || south) {
      bedEdge(x, north ? b : a, north ? 1 : -1, duplicate(concrete));
    }
    _face(new V(x + 3.484, a, 0.008), X.scale(0.016), _Y.scale(b - a), new _M(0x514945));
    for (let u of [x, x + 3.484]) {
      _face(new V(u, start, -0.005), _Y.scale(end - start), Z.scale(0.018), new _M(0x968a7f));
    }
  };
  for (let c of railCenters) {
    for (let s of [-1, 1]) {
      let y = c + s * gaugeHalf;
      segment(l, y - (s > 0 ? 0.092 : 0.096));
      l = y + (s > 0 ? 0.096 : 0.092);
    }
  }
  segment(l, -2.25);
}

// Cast-in yellow divider, weather-frayed white lane marks.
export function strip(r, x, y, length, width, yellowLine) {
  let old = Array.from({ length: 4 }, () => new V());
  let n = Math.trunc(Math.ceil(length / 0.153));
  let wear = new Random((scene.currentCity.detail.seed + ((30000 + x * 377 + y * 477) >>> 0)) >>> 0);
  let scuff = wear.range(-0.5, 1);
  for (let j = 0; j <= n; j++) {
    let t = j / n,
      px = x + length * t;
    let point = (py, lift) => {
      let z = yellowLine ? 0.013 : asphaltHeight(px, py);
      return new V(px, py, z + lift);
    };
    let end = j == 0 || j == n;
    let flake = 0.006 * pulse((t - scuff) / 0.078);
    let left = y - width * 0.5 + r.range(-0.001, 0.001) + flake;
    let right = y + width * 0.5 + r.range(-0.001, 0.001) - 0.31 * flake;
    let deposit = wear.range(0.00054, 0.00083);
    let row = [
      point(left, -0.00011),
      point(left + wear.range(0.0012, 0.006), deposit),
      point(right - wear.range(0.0014, 0.0046), deposit),
      point(right, -0.00011),
    ];
    if (end) {
      for (let k of [1, 2]) {
        row[k].x += j ? -0.003 : 0.003;
      }
      for (let k = 0; k < 3; k++) {
        let a = row[k].clone(),
          b = row[k + 1].clone();
        if (j) {
          [a, b] = [b, a];
        }
        quad(
          a.clone(),
          b.clone(),
          new V(px, b.y, a.z - 0.0017),
          new V(px, a.y, a.z - 0.0017),
          new _M(yellowLine ? 0xa87d40 : 0x999694),
        );
      }
    }
    if (j) {
      let color = yellowLine
        ? r.pick([0xdbab57, 0xd2a550, 0xd9ac58])
        : r.pick([0xd9d6d3, 0xd1cfcd, 0xd6d4d0, 0xdddcd9]);
      for (let k = 0; k < 3; k++) {
        quad(
          old[k].clone(),
          row[k].clone(),
          row[k + 1].clone(),
          old[k + 1].clone(),
          new _M(k == 1 ? color : yellowLine ? 0xc3964e : 0xbdbbb9),
        );
      }
    }
    old = row.slice();
  }
}

import {belowWell} from '../../spadina/corridor-lots.js';
import {pavingMasks} from '../../spadina/paving.js';
import {trim} from '../../spadina/road-ribbons.js';
import {southRoads} from '../../../simulation/spadina.js';
import {east as originX,north as originY} from '../../../simulation/spadina-origin.js';
import {splitHuron} from '../../../simulation/chinatown/huron-levels.js';
export function streetBase() {
  dundasApron();
  group('01 Paving / asphalt and track bed');
  const base=tile('road',4);
  const fill=(x,y,r,t)=>belowWell(x,y,r,t,-.028,base,originX,originY)||
    _face(new V(x,y,-.028),X.scale(r-x),_Y.scale(t-y),base);
  splitHuron(-650,-440,1007.83,440,aroundGallery(scene.currentCity.joined,originX,originY,aroundPit(fill)));
  let road = tile('road', 3.3);
  // Dundas and the later north-south survey overlap across a 20 m strip.
  // Keep the exposed Dundas asphalt, including the filmed Huron leg,
  // but remove it under the neighbouring ribbons and their kerb returns.
  const masks=pavingMasks(southRoads,-95,-75);
  function join(l,r) {
    trim([new V(l,-95,0),new V(r,-95,0),new V(r,-75,0),new V(l,-75,0)],
      masks, ([a,b,c,d])=>{
        // A clipped fan may collapse only after translation into Campus.
        if(c!==d||packedTop(a,b,c,originX,originY))quad(a,b,c,d,duplicate(road));
      });
  }
  _face(new V(-500, -95, 0), X.scale(388), _Y.scale(180), duplicate(road));
  const edgePoint=([x,y])=>new V(x,y,0);
  eastDundasInfill((...corners)=>quad(...corners.map(edgePoint),duplicate(road)));
  for (let [x, w] of [
    [-112, 122],
    [149, 131],
  ]) {
    join(x,x+w);
    aroundPit((l,b,r,t)=>_face(new V(l,b,0),X.scale(r-l),_Y.scale(t-b),duplicate(road)))(x,-75,x+w,-8.76);
    splitHuron(x,-2.25,x+w,85,(l,b,r,t)=>_face(new V(l,b,0),X.scale(r-l),_Y.scale(t-b),duplicate(road)));
  }
  for (let edge of [-8.76, -2.25]) {
    _face(new V(-112, edge, -0.029), X.scale(122.5), Z.scale(0.042), new _M(0x504943));
    _face(new V(147, edge, -0.029), X.scale(133), Z.scale(0.042), new _M(0x504943));
    _face(new V(10.5, edge, -0.029), X.scale(136.5), Z.scale(0.0368), new _M(0x504943));
  }
  join(10,149);
  _face(new V(10,-75,0),X.scale(139),_Y.scale(63),duplicate(road));
  belowWell(10,1.02,149,85,0,duplicate(road),originX,originY)||
    _face(new V(10, 1.02, 0), X.scale(139), _Y.scale(83.98),duplicate(road));
  let r = new Random((scene.currentCity.detail.seed + 11073) >>> 0);
  const stains=drips();
  for (let s of [-1, 1]) {
    lane(r, s, stains);
  }
  rails();
  for (let i = -32; i < 80; i++) {
    let x = i * 3.5;
    const tint=choose([0xf4edeb, 0xe4dbda, 0xf1edeb]);
    if(x<218)bed(x,tint);
    if (i > 3 && i < 41) {
      strip(r, x, -5.5, 3.48, 0.093, true);
    }
    for (let y of [-2.04, -8.96]) {
      if (i > 3 && i < 41) {
        strip(r, x, y, 2.7, 0.105, false);
      } else {
        if (i < 2 || i > 42) {
          _face(new V(x, y, 0.0012), X.scale(2.7), _Y.scale(0.105), tile('paint', 1.2));
        }
      }
    }
  }
}

export const sx = 134.2 / 82 - 0.012;

export const sy = 1.656;

export function splitPanel(r, o, tint, along, nearGutter) {
  let w = along ? sy : sx,
    h = along ? sx : sy;
  let pos = (x, y) => {
    if (along) {
      [x, y] = [y, x];
    }
    return o.add(new V(x, y, castZ(x, y, 1)));
  };
  let top = tile('sidewalk', 2.1, tint);
  let steps = 32;
  let start = nearGutter ? 0.172 + 0.035 * Math.sin(o.x * 1.7) : r.range(0.24, w - 0.24);
  let drift = nearGutter ? 0.09 : r.range(-0.38, 0.38),
    walk = 0;
  let breadth = nearGutter ? r.range(0.00067, 0.00158) : r.range(0.0014, 0.0032);
  let a = Array.from({ length: 16 }, () => new V()),
    b = Array.from({ length: 16 }, () => new V());
  for (let i = 0; i <= steps; i++) {
    let u = i / steps,
      y = u * h;
    walk = clamp(0.83 * walk + r.range(-0.013, 0.013), -0.045, 0.045);
    let cut = clamp(start + drift * u + walk + 0.045 * Math.sin(u * 5.4), 0.095, w - 0.095);
    let inner = breadth * r.range(0.4, 1.65);
    for (let s of [-1, 1]) {
      let k = s > 0 ? 8 : 7;
      let bevel = inner * r.range(1.7, 3.7);
      let edge = s > 0 ? w : 0;
      b[k] = pos(cut + s * inner, y).sub(Z.scale(0.011));
      b[k + s] = pos(cut + s * inner, y).sub(Z.scale(0.0027));
      b[k + 2 * s] = pos(cut + s * bevel, y);
      for (let j = 1; j <= 4; j++) {
        let t = j * 0.25;
        b[k + (2 + j) * s] = pos((cut + s * bevel) * (1 - t) + (edge - s * 0.009) * t, y);
      }
      b[k + 7 * s] = pos(edge, y);
    }
    if (i) {
      for (let j = 0; j < 15; j++) {
        let d = Math.abs(j - 7);
        let m =
          d == 0
            ? new _M(0x292323)
            : d == 1
              ? new _M(0x584941)
              : d == 2
                ? new _M(r.pick([0x978a78, 0xb6a192, 0x817262]))
                : duplicate(top);
        if (along) {
          quad(a[j + 1].clone(), a[j].clone(), b[j].clone(), b[j + 1].clone(), m);
        } else {
          quad(a[j].clone(), a[j + 1].clone(), b[j + 1].clone(), b[j].clone(), m);
        }
      }
      for (let j of [0, 15]) {
        let c = a[j].clone(),
          d = b[j].clone();
        c.z = d.z = 0.124;
        quad(a[j].clone(), b[j].clone(), d.clone(), c.clone(), new _M(0x766a62));
      }
    }
    if (i == 0 || i == steps) {
      for (let j = 0; j < 15; j++) {
        let c = b[j].clone(),
          d = b[j + 1].clone();
        c.z = d.z = 0.124;
        quad(b[j].clone(), b[j + 1].clone(), d.clone(), c.clone(), new _M(0x766a62));
      }
    }
    a = b.slice();
  }
}

export function jointTar(r, p, step, n, gap) {
  let count = 12;
  let a = new V(),
    b = new V();
  let seal = new _M(
    n.y ? r.pick([0x38312e, 0x443931, 0x4b423f, 0x312b29]) : r.pick([0x4d4540, 0x655d57, 0x8e857b, 0x524946]),
  );
  for (let i = 0; i <= count; i++) {
    let q = p.add(step.scale(i / count)).add(Z.scale(r.range(-0.0014, 0.0012)));
    let swelling = 0.0035 * Math.cos(i * 2.146 + p.x * 5.836);
    let c = q.sub(n.scale(r.range(0.0009, 0.0057) + swelling)),
      d = q.add(n.scale(gap + r.range(0.0011, 0.0051) + swelling));
    if (i) {
      quad(a.clone(), c.clone(), d.clone(), b.clone(), duplicate(seal));
      quad(a.sub(Z.scale(0.012)), c.sub(Z.scale(0.012)), c.clone(), a.clone(), new _M(0x433930));
      quad(b.sub(Z.scale(0.012)), d.sub(Z.scale(0.012)), d.clone(), b.clone(), new _M(0x433930));
    }
    a = c;
    b = d;
  }
}

// Saw-cut and recast around the service pole. Model a genuine depression with
// an exposed, rougher mix in the repair and small chips along its four cuts.
export function repair(o, tint, poleX) {
  let cx = poleX - o.x,
    cy = 1.54 - o.y;
  let west = Math.max(0.055, cx - 0.547),
    east = Math.min(sx - 0.047, cx + 0.473);
  let front = 0.047,
    back = 0.891;
  let cuts = (a, b, length) => {
    let out = [0, 0.008, a - 0.017, a - 0.006, a, a + 0.006, a + 0.017];
    let n = Math.trunc(Math.ceil((b - a) / 0.066));
    for (let i = 1; i < n; i++) {
      out.push(a + ((b - a) * i) / n);
    }
    for (let d of [b - 0.017, b - 0.006, b, b + 0.006, b + 0.017, length - 0.008, length]) {
      out.push(d);
    }
    return out;
  };
  let x = cuts(west, east, sx),
    y = cuts(front, back, sy);
  let r = new Random((scene.currentCity.detail.seed + (Math.trunc(poleX * 91) >>> 0)) >>> 0);
  let base = tile('sidewalk', 2, tint),
    edge = new _M(0x504644);
  let distance = (px, py) => {
    return Math.min(px - west, east - px, py - front, back - py);
  };
  let at = (px, py) => {
    let d = distance(px, py),
      z = castZ(px, py, 1);
    let u = 0.0013 * Math.sin(py * 45 + px * 17),
      v = 0.0014 * Math.sin(px * 27 + py * 61);
    if (Math.abs(d) < 0.02) {
      px += u;
      py += v;
    }
    if (Math.abs(d) < 0.0025) {
      z -= 0.0055 + 0.0006 * Math.cos(41 * px + 38 * py);
    } else {
      if (Math.abs(d) < 0.014) {
        z -= 0.001;
      } else {
        if (d > 0) {
          z += 0.0006 * Math.sin(83 * px + 7 * py) + 0.00072 * Math.cos(23 * py - 54 * px);
        }
      }
    }
    return o.add(new V(px, py, z));
  };
  for (let i = 1; i < x.length; i++) {
    for (let j = 1; j < y.length; j++) {
      let a = x[i - 1],
        b = x[i],
        c = y[j - 1],
        d = y[j],
        u = (a + b) * 0.5,
        v = (c + d) * 0.5;
      let dist = distance(u, v),
        shade = pulse(Math.hypot(u - cx, v - cy) / 0.496);
      let tone = Math.trunc(223 + r.range(-8, 6) - shade * 23);
      let inner = tile('sidewalk', 2, (tone << 16) | ((tone - 4) << 8) | (tone - 8));
      let m = duplicate(Math.abs(dist) < 0.005 ? edge : dist < 0 ? base : inner);
      quad(at(a, c), at(b, c), at(b, d), at(a, d), m);
    }
  }
  for (let [a, b] of [
    [new V(0, 0, 0), new V(sx, 0, 0)],
    [new V(sx, 0, 0), new V(sx, sy, 0)],
    [new V(sx, sy, 0), new V(0, sy, 0)],
    [new V(0, sy, 0), new V(0, 0, 0)],
  ]) {
    let p = at(a.x, a.y),
      q = at(b.x, b.y);
    quad(p.sub(Z.scale(0.016)), q.sub(Z.scale(0.016)), q.clone(), p.clone(), new _M(0x776861));
  }
  for (let i = 0; i < 221; i++) {
    let px = r.range(west, east),
      py = r.range(front, back);
    let p = at(px, py);
    fleck(
      r,
      p.clone(),
      r.range(0.005, 0.021),
      r.range(0.0013, 0.0035),
      new _M(r.pick([0x51473c, 0x827664, 0xc7b9a9, 0xa09480, 0x675a4e])),
      5,
      r.range(0.46, 0.94),
    );
  }
}

// The two castings cut open for street lighting have their own topologies.
// A scored patch, loss of paste and fracture branches are modelled in the
// surface itself. All loose grit is seated on its final triangles.
export class WornSlab {
  constructor(columns = []) {
    this.columns = columns;
  }
  static variation(x, y) {
    let a = Math.trunc(Math.floor(x)),
      b = Math.trunc(Math.floor(y));
    let h = (i, j) => {
      let n = ((Math.imul(i >>> 0, 0x8da6b343) >>> 0) + (Math.imul(j >>> 0, 0xd8163841) >>> 0)) >>> 0;
      n ^= n >>> 16;
      n = Math.imul(n, 0x7feb352d) >>> 0;
      n ^= n >>> 15;
      n = Math.imul(n, 0x846ca68b) >>> 0;
      n ^= n >>> 16;
      return (n >>> 8) * (1 / 16777216);
    };
    let u = fade(0, 1, x - a),
      w = fade(0, 1, y - b);
    return lerp(lerp(h(a, b), h(a + 1, b), u), lerp(h(a, b + 1), h(a + 1, b + 1), u), w);
  }
  form(o, tint, repair) {
    let shop = o.x > 110;
    let bay = Math.trunc(Math.round((o.x - 11.8) / (sx + 0.012)));
    let fan = bay == 64 || bay == 66;
    let reverse = bay == 66;
    let left = shop ? 0.044 : 0.888,
      right = shop ? 0.797 : 1.577;
    let front = shop ? 0.031 : 0.046,
      back = shop ? 0.706 : 0.679;
    let divisions = (len, a, b) => {
      let out = [0, 0.002, 0.0078, 0.018];
      let span = (end) => {
        let start = out[out.length - 1];
        let n = Math.max(1, Math.trunc(Math.ceil((end - start) / (repair ? 0.023 : fan ? 0.024 : 0.032))));
        for (let i = 1; i <= n; i++) {
          out.push(start + ((end - start) * i) / n);
        }
      };
      if (repair) {
        for (let cut of [a, b]) {
          span(cut - 0.012);
          for (let e of [-0.0056, -0.0032, -0.00147, 0.00152, 0.0037, 0.0066, 0.012]) {
            out.push(cut + e);
          }
        }
      }
      span(len - 0.018);
      out.push(...[len - 0.0078, len - 0.002, len]);
      return out;
    };
    let xs = divisions(sx, left, right);
    if (fan) {
      for (let i = 0; i < 18; i++) {
        let d = 0.013 + 0.007 * i;
        let x = reverse ? d : sx - d;
        let p = lowerBound(xs, x);
        if (xs[p] - x > 0.002 && x - xs[p - 1] > 0.002) {
          xs.splice(p, 0, x);
        }
      }
    }
    let ys = divisions(sy, front, back);
    let colors = [];
    let channel = (n, v) => {
      return (clamp(n * v, 0, 255) + 0.5) >>> 0;
    };
    for (let x of xs) {
      let px = o.x + x;
      append(this.columns, []);
      append(colors, []);
      let point = (y, cut = 0, wall = 0) => {
        let py = o.y + y;
        let mask = fade(0.009, 0.065, Math.min(x, y, sx - x, sy - y));
        let large = WornSlab.variation(px * 2.14 + py, py * 3.8);
        let coarse = WornSlab.variation(px * 8.23, py * 7.812 - px);
        let fine = WornSlab.variation(px * 41, py * 37 + px * 5.2);
        let run = fade(0.24, 1.12, sy - y);
        let spill =
          pulse((px - 67.15) / 0.57) * pulse((py - 1.558) / 0.58) +
          pulse((px - 69.91) / 0.68) * pulse((py - 1.794) / 0.54);
        let crushed = WornSlab.variation(px * 17.7, py * 16.2);
        let dust = 0.297 * large + 0.36 * coarse + 0.229 * crushed + 0.114 * fine;
        let grime = fade(0.517, 0.608, dust + 0.084 * spill);
        let salt = fade(0.616, 0.772, 0.51 * (1 - coarse) + 0.49 * fine);
        let amount = shop ? 0.207 : fade(64.3, 66.5, px) * (1 - fade(70.42, 72.74, px));
        let stain = amount * (0.669 + 0.331 * run) * grime;
        let value = 0.997 - stain * 0.14 - 0.04 * spill + salt * 0.078 + 0.036 * (coarse - 0.5);
        let z = castZ(x, y, 1) + mask * (-0.00135 * stain + 0.00103 * (fine - 0.46));
        if (repair) {
          let d = Math.min(x - left, right - x, y - front, back - y);
          let r = Math.hypot(px - (shop ? 118.6 : 68.8), py - 1.54);
          let near = fade(0.013, 0.004, Math.abs(d));
          let bare = WornSlab.variation(px * 56 - 41, py * 42 + 58);
          let raw = fade(0.00377, 0.00168, Math.abs(d));
          let drill = Math.hypot(x - left - 0.003, y - front - 0.0022);
          let pit = fade(0.019, 0.005, drill + 0.006 * (bare - 0.5));
          let notch = fade(0.107, 0.015, Math.hypot(x - left, y - back));
          let chip = near * fade(0.54, 0.85, bare) * (0.0031 + 0.002 * notch);
          let loss = notch * fade(0.336, 0.823, 0.455 * fine + 0.545 * coarse);
          z -= raw * (0.0034 + 0.0019 * bare) + chip + 0.0048 * pit + 0.0039 * loss;
          value *= 1 - (0.431 + 0.31 * bare) * raw - 0.04 * near - 0.22 * loss;
          value *= 1 - 0.66 * pit - 0.21 * near * fade(0.5, 0.89, bare);
          if (d > 0) {
            z += 0.00108 * (fine - 0.5) - 0.00068 * grime;
            let oxide = fade(0.231, 0.118, r + 0.046 * (bare - 0.5));
            value *= 0.954 + 0.085 * (coarse - 0.34) - 0.247 * oxide;
            if (!shop) {
              value += 0.112 * fade(0.011, 0.056, d) * pulse((r - 0.207) / 0.159) * (0.49 + crushed);
            }
          }
        }
        if (fan) {
          let reach = reverse ? x : sx - x;
          let v = reverse ? 0.768 : 0.702;
          let missing = fade(0.118, 0.019, reach + Math.abs(y - v) * 0.82 + 0.053 * (fine - 0.5));
          z -= missing * (0.0041 + 0.003 * coarse);
          value *= 1 - missing * (0.105 + 0.44 * crushed);
        }
        value *= 1 - wall;
        z -= cut;
        let rgb =
          (((((channel((((tint >>> 16) & 255) >>> 0) | 0, value - 0.037 * stain) << 16) >>> 0) |
            ((channel((((tint >>> 8) & 255) >>> 0) | 0, value) << 8) >>> 0)) >>>
            0) |
            channel(((tint & 255) >>> 0) | 0, value + 0.036 * stain)) >>>
          0;
        this.columns[this.columns.length - 1].push(new V(px, py, o.z + z));
        colors[colors.length - 1].push(rgb);
      };
      if (!fan) {
        for (let y of ys) {
          point(y);
        }
      } else {
        let u = reverse ? x : sx - x;
        let a = WornSlab.variation(43.1 * x, 13.44),
          b = WornSlab.variation(23.11 * x, 21.06);
        let high = reverse ? 0.765 : 0.711;
        let path =
          high +
          (reverse ? 0.157 : -0.166) * u +
          0.027 * (b - 0.5) +
          0.019 * (a - 0.5) +
          0.062 * (WornSlab.variation(u * 3.25, high * 28.56) - 0.5);
        let last = 0;
        let section = (n, y) => {
          for (let k = 1; k <= n; k++) {
            point(last + ((y - last) * k) / n);
          }
          last = y;
        };
        point(0);
        point(0.002);
        point(0.008);
        last = 0.008;
        for (let k = -1; k <= 1; k++) {
          let near = fade(reverse ? 1.22 : 0.886, 0.438, u),
            f = path;
          if (k) {
            let longSide = Math.trunc(k == 1) == Math.trunc(reverse);
            let spread = longSide ? 0.231 : 0.139;
            let reach = longSide ? 0.584 : 0.327;
            let q = fade(0.04, reach, u);
            near = fade(reach, reach * 0.446, u);
            let err = 0.028 * (WornSlab.variation(x * 44, k * 8.234) - 0.5) + 0.033 * (b - 0.5);
            f += k * (0.028 + q * (spread + err));
          }
          let width = (0.00054 + 0.00109 * a) * (0.27 + 0.73 * near);
          let broken = fade(0.12, 0.016, u) * (0.5 + 0.5 * b);
          let shoulder = 0.0037 + 0.0057 * broken;
          section(k == -1 ? 26 : 5, f - shoulder);
          point(f - width, 0.0007 * near, 0.056 * near);
          point(f - width * 0.36, (0.0024 + 0.0016 * a) * near, 0.48 * near);
          point(f + width * 0.46, (0.0027 + 0.0019 * b) * near, 0.52 * near);
          point(f + width, 0.00081 * near, 0.092 * near);
          point(f + shoulder);
          last = f + shoulder;
        }
        section(29, sy - 0.009);
        point(sy - 0.002);
        point(sy);
      }
    }
    let nx = this.columns.length - 1,
      ny = this.columns[0].length - 1;
    let mat = tile('sidewalk', 2.1, tint | 0);
    let points = new VertexBuffer();
    for (let i = 0; i <= nx; i++) {
      for (let j = 0; j <= ny; j++) {
        let p = this.columns[i][j].clone();
        let east = this.columns[Math.min(nx, i + 1)][j].sub(this.columns[Math.max(0, i - 1)][j].clone());
        let north = this.columns[i][Math.min(ny, j + 1)].sub(this.columns[i][Math.max(0, j - 1)].clone());
        points.push(
          new Vertex(
            p.clone(),
            east.cross(north).unit(),
            p.x / 2.1,
            p.y / 2.1,
            colors[i][j],
            mat.tex,
            mat.g,
            scene.joint,
          ),
        );
      }
    }
    let facet = (i, j, k) => {
      let u = points[j].p.sub(points[i].p.clone()),
        w = points[k].p.sub(points[i].p.clone());
      let n = u.cross(w);
      n = n.scale(1 / Math.max(1e-14, n.len()));
      for (let h of [i, j, k]) {
        let a = duplicate(points[h]);
        if (a.n.x * n.x + a.n.y * n.y + a.n.z * n.z < 0.942) {
          a.n = n;
        }
        scene.v.push(a);
      }
    };
    let stride = ny + 1;
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        let k = i * stride + j;
        facet(k, k + stride, k + stride + 1);
        facet(k, k + stride + 1, k + 1);
      }
    }
    for (let [a, b] of [
      [new V(0, 0, 0), new V(sx, 0, 0)],
      [new V(sx, 0, 0), new V(sx, sy, 0)],
      [new V(sx, sy, 0), new V(0, sy, 0)],
      [new V(0, sy, 0), new V(0, 0, 0)],
    ]) {
      quad(
        o.add(a).sub(Z.scale(0.019)),
        o.add(b).sub(Z.scale(0.019)),
        o.add(b).sub(Z.scale(0.008)),
        o.add(a).sub(Z.scale(0.008)),
        mat,
      );
    }
  }
  packing(x, y, radius, r) {
    let prev = Array.from({ length: 4 }, () => new V()),
      first = Array.from({ length: 4 }, () => new V());
    let n = radius > 0.06 ? 42 : 21;
    for (let i = 0; i <= n; i++) {
      let a = (2 * PI * i) / n;
      let u = new V(Math.cos(a), Math.sin(a), 0),
        c = new V(x, y, 0);
      let edge = radius + r.range(0.006, 0.019);
      let row = Array.from({ length: 4 }, () => new V());
      if (i == n) {
        copyRows(first, 4, row);
      } else {
        row[0] = c.add(u.scale(radius * 0.71)).add(Z.scale(0.147));
        row[1] = c.add(u.scale(radius + 0.0007));
        row[1].z = Math.max(0.1459, this.seat(row[1].clone()).z + 0.00067) + r.range(0.00014, 0.00071);
        row[2] = this.seat(c.add(u.scale(edge))).add(Z.scale(0.00034));
        row[3] = this.seat(c.add(u.scale(edge + 0.005))).sub(Z.scale(0.0016));
      }
      if (i == 0) {
        copyRows(row, 4, first);
      } else {
        let m = new _M(r.pick([0x4d3c32, 0x46352c, 0x493e38, 0x38322f, 0x54463d]));
        for (let k = 0; k < 3; k++) {
          quad(prev[k].clone(), prev[k + 1].clone(), row[k + 1].clone(), row[k].clone(), m);
        }
      }
      copyRows(row, 4, prev);
    }
  }
  grit(r, p, size, height, tint, sides, shape = 1) {
    let begin = scene.v.length;
    fleck(r, p.clone(), size, height, new _M(tint), sides, shape);
    if (!this.columns.length) {
      return;
    }
    for (let i = begin; i < scene.v.length; i += 3) {
      let a = scene.v[i].p;
      let b = scene.v[i + 1].p;
      let c = scene.v[i + 2].p;
      a.z = this.seat(a.clone()).z + height;
      b.z = Math.min(b.z, this.seat(b.clone()).z - 0.00018);
      c.z = Math.min(c.z, this.seat(c.clone()).z - 0.00018);
      let n = b.sub(a).cross(c.sub(a));
      scene.v[i].n = scene.v[i + 1].n = scene.v[i + 2].n = n.scale(1 / Math.max(1e-14, n.len()));
    }
  }
  weathering(o, shop) {
    let r = new Random((scene.currentCity.detail.seed + ((o.x * 11247) >>> 0)) >>> 0);
    let mast = new V(shop ? 118.6 : 68.8, 1.54, 0);
    let x0 = o.x + (shop ? 0.044 : 0.888),
      x1 = o.x + (shop ? 0.797 : 1.577);
    let y0 = o.y + (shop ? 0.031 : 0.046),
      y1 = o.y + (shop ? 0.706 : 0.679);
    let corners = [new V(x0, y0, 0), new V(x1, y0, 0), new V(x1, y1, 0), new V(x0, y1, 0)];
    for (let k = 0; k < 4; k++) {
      let axis = corners[(k + 1) % 4].sub(corners[k].clone());
      let normal = axis.unit().cross(Z);
      for (let cluster = 0; cluster < 17; cluster++) {
        let u = r.range(0.022, 0.978);
        for (let j = 0; j < 6; j++) {
          let p = corners[k].add(axis.scale(u + r.range(-0.036, 0.036))).add(normal.scale(r.range(-0.011, 0.009)));
          let c = r.pick([0x75685e, 0x675a4d, 0x4a413b, 0x514538, 0x978980, 0x655748, 0x392e27]);
          let size = r.range(0.00165, 0.0054);
          this.grit(r, this.seat(p.clone()), size, size * r.range(0.16, 0.43), c, 5, r.range(0.37, 1));
        }
      }
    }
    for (let k = 0; k < 30; k++) {
      let a = r.range(-PI, PI),
        d = r.range(shop ? 0.143 : 0.117, shop ? 0.219 : 0.247);
      let center = mast.add(new V(Math.cos(a), Math.sin(a), 0).scale(d));
      for (let j = 0; j < 12; j++) {
        let p = center.add(new V(r.range(-0.039, 0.039), r.range(-0.032, 0.032), 0));
        if (p.y < y0 + 0.01 || p.x > x1 - 0.013 || p.sub(mast).len() < (shop ? 0.135 : 0.109)) {
          continue;
        }
        let tint = shop
          ? r.pick([0x493e39, 0x2d2928, 0x3b352e, 0x877368, 0x584d45, 0x756860])
          : r.pick([0x968373, 0xe0d5c4, 0xb9afa0, 0x877366, 0xa39386, 0x66564f]);
        let radius = r.range(0.00187, shop ? 0.009 : 0.0074);
        this.grit(r, this.seat(p.clone()), radius, r.range(0.00094, 0.00274), tint, 5, r.range(0.49, 0.97));
      }
    }
  }
  residue(o) {
    let r = new Random((scene.currentCity.detail.seed + ((o.x * 3141) >>> 0)) >>> 0);
    let shop = o.x > 110;
    let point = (u, v) => {
      return this.seat(o.add(new V(u, v, 0)));
    };
    let gum = (x, y, size) => {
      let pigment = r.pick([0x493c39, 0x453737, 0x695854, 0x463935, 0x3e3431, 0x615250]);
      let angle = r.range(0, 2 * PI),
        stretch = r.range(0.56, 0.89);
      let u = new V(Math.cos(angle) * size, Math.sin(angle) * size, 0),
        w = new V(-u.y * stretch, u.x * stretch, 0);
      let middle = point(x, y).add(Z.scale(r.range(0.00044, 0.00131)));
      let last = new V(),
        start = new V();
      for (let k = 0; k <= 10; k++) {
        let a = 0.2 * PI * (k + r.range(-0.22, 0.22));
        let d = u
          .scale(Math.cos(a))
          .add(w.scale(Math.sin(a)))
          .scale(r.range(0.65, 1.17));
        let edge = k == 10 ? start.clone() : point(x + d.x, y + d.y).sub(Z.scale(0.00019));
        if (!k) {
          start = edge;
        } else {
          triangle(middle.clone(), last.clone(), edge.clone(), new _M(pigment));
        }
        last = edge;
      }
    };
    for (let i = 0; i < (shop ? 14 : 37); i++) {
      let x = r.range(0.075, sx - 0.08),
        y = r.range(0.096, sy - 0.139);
      if (Math.abs(o.x + x - (shop ? 118.6 : 68.8)) < 0.259 && y < 0.47) {
        continue;
      }
      let s = r.range(0.009, shop ? 0.024 : 0.038);
      gum(x, y, s);
      if (i % 4 == 0) {
        gum(x + s, y - s * 0.49, s * 0.596);
      }
    }
    for (let i = 0; i < (shop ? 233 : 421); i++) {
      let x = r.range(0.016, sx - 0.016),
        y = r.range(0.016, sy - 0.045);
      if (Math.abs(o.x + x - (shop ? 118.6 : 68.8)) < 0.195 && y < 0.43) {
        continue;
      }
      let d = r.range(0.0019, 0.0074);
      let c = r.pick([0xd5c7ba, 0xd3c4aa, 0xaba395, 0xf3ece2, 0x776763, 0x9b9485, 0x69564b]);
      this.grit(r, point(x, y), d, r.range(0.00052, 0.00162), c, 4, r.range(0.43, 0.98));
    }
    let light = o.x > 67 && o.x < 68,
      winch = o.x > 118 && o.x < 119;
    if (light || winch) {
      this.weathering(o.clone(), winch);
    }
    if (light) {
      this.packing(68.8, 1.54, 0.109, r);
    }
    if (winch) {
      this.packing(118.6, 1.54, 0.134, r);
      this.packing(118.6 - 0.168, 1.54 - 0.042, 0.036, r);
      this.packing(118.6 - 0.082, 1.54 - 0.169, 0.039, r);
      this.packing(118.6 - 0.134 * Math.cos(-0.129 / 0.134), 1.54 - 0.134 * Math.sin(-0.129 / 0.134), 0.024, r);
    }
  }
  seat(p) {
    if (!this.columns.length) {
      return p;
    }
    let bound = upperBound(this.columns, p.x, (x, col) => {
      return x < col[0].x;
    });
    let i = clamp(bound, 1, this.columns.length - 1);
    let a = this.columns[i - 1];
    let b = this.columns[i];
    let t = clamp((p.x - a[0].x) / (b[0].x - a[0].x), 0, 1);
    let at = (j) => {
      return a[j].add(b[j].sub(a[j].clone()).scale(t));
    };
    let lo = 0,
      hi = a.length - 1;
    while (hi - lo > 1) {
      let k = Math.trunc((lo + hi) / 2);
      if (at(k).y > p.y) {
        hi = k;
      } else {
        lo = k;
      }
    }
    let m = a[lo].add(b[hi].sub(a[lo].clone()).scale(t));
    let q = at(p.y < m.y ? lo : hi);
    p.z = Math.abs(m.y - q.y) < 1e-7 ? m.z : lerp(q.z, m.z, clamp((p.y - q.y) / (m.y - q.y), 0, 1));
    return p;
  }
}

export function sidewalk(r, x, y, z, tint, side, row) {
  let o = new V(x, y, z);
  let gutter = side > 0 && row == 0 && x > 88 && x < 103;
  let broken = gutter || (row < 2 && r.range() < (side > 0 ? 0.135 : 0.066));
  let repaired = 0;
  if (row == 0 && side > 0) {
    for (let c of [44.6, 68.8, 118.6, 140.5]) {
      if (c - x > 0.192 && x + sx - c > 0.192) {
        repaired = c;
      }
    }
  }
  let slab = new WornSlab();
  let surveyed = (x > 65 && x < 70) || (x > 116 && x < 122);
  if (side > 0 && row == 0 && surveyed && (!broken || repaired)) {
    slab.form(o.clone(), tint >>> 0, repaired != 0);
    slab.residue(o.clone());
  } else {
    if (repaired) {
      repair(o.clone(), tint, repaired);
    } else {
      if (broken) {
        splitPanel(r, o.clone(), tint, gutter || r.range() < 0.52, gutter);
      } else {
        scene.currentCity.places.push(new Placement(o.clone(), tint >>> 0));
      }
    }
  }
  if (row > 1) {
    return;
  }
  let z0 = z - 0.0055;
  if (side > 0) {
    jointTar(r, new V(x + sx, y, z0 + 0.0013), _Y.scale(sy + 0.014), X.clone(), 0.012);
    jointTar(r, new V(x, y + sy, z0), X.scale(sx), _Y.clone(), 0.014);
  } else {
    B(x + sx - 0.002, y, z0 - 0.009, x + sx + 0.014, y + sy + 0.014, z0, new _M(0x52473d));
    B(x, y + sy - 0.002, z0 - 0.009, x + sx, y + sy + 0.016, z0, new _M(0x493e38));
  }
  let sand = side > 0 ? 7 : 2;
  for (let i = 0; i < sand; i++) {
    let u = r.range(),
      v = r.range();
    let p = i % 2 ? new V(x + sx + 0.012 * u, y + sy * v, z0) : new V(x + sx * u, y + sy + 0.014 * v, z0);
    fleck(
      r,
      p.clone(),
      r.range(0.003, 0.012),
      r.range(0.001, 0.004),
      new _M(r.pick([0x504338, 0x7f7261, 0x9e907a, 0x554b3e])),
      4,
    );
  }
  let pole = false;
  for (let t of [26.7, 44.6, 68.8, 86.4, 93.13, 118.6, 140.5]) {
    if (Math.abs(x + sx * 0.5 - t) < 1 && row == 0 && side > 0) {
      pole = true;
    }
  }
  let threshold = side > 0 && row == 1 && (x < 60 || x > 124);
  let gum = Math.trunc(r.range(5, 17) * (side > 0 ? 1 : 0.5)) + (pole ? 21 : threshold ? 16 : 0);
  for (let i = 0; i < gum; i++) {
    let u = r.range(0.052, sx - 0.052),
      v = r.range(0.047, sy - 0.046);
    if (pole && i > 5) {
      v = r.range(0.075, 0.677);
    }
    if (threshold && i > 5) {
      v = r.range(0.93, 1.56);
    }
    let size = r.range(0.012, 0.048);
    let tint = r.pick([0x574b44, 0x554847, 0x473d39, 0x6e6358, 0x5c5250, 0x857671, 0x4c4240]);
    let p = slab.seat(o.add(new V(u, v, castZ(u, v, 1))));
    if (slab.columns.length > 0) {
      size *= 0.78;
    }
    slab.grit(r, p.clone(), size, r.range(0.0016, 0.0031), tint, 9, r.range(0.45, 0.97));
    if (r.range() < 0.22) {
      slab.grit(r, slab.seat(p.add(X.scale(size * 0.67))), size * 0.37, 0.0018, tint, 6);
    }
  }
  let stones = side > 0 ? (pole ? 98 : row == 0 ? 47 : 29) : 10;
  if (side > 0 && row == 0) {
    let wear = new Random((scene.currentCity.detail.seed + (Math.trunc(x * 161.57) >>> 0)) >>> 0);
    let count = Math.trunc(wear.range(2, 6));
    for (let i = 0; i < count; i++) {
      let u = wear.range(0.1, sx - 0.34),
        v = wear.range(0.08, 0.671);
      let angle = wear.range(-0.17, 0.17),
        size = wear.range(0.003, 0.009);
      for (let k = 0; k < 9; k++) {
        u += wear.range(0.009, 0.027);
        v += angle * 0.017;
        if (wear.range() < 0.22) {
          continue;
        }
        let spot = slab.seat(o.add(new V(u, v, castZ(u, v, 1))));
        slab.grit(
          wear,
          spot.clone(),
          size,
          0.0018,
          wear.pick([0xede6d9, 0xd2c8b9, 0xe8d9cf]),
          5,
          wear.range(0.4, 0.87),
        );
      }
    }
  }
  for (let i = 0; i < stones; i++) {
    let u = r.range(0.022, sx - 0.022),
      v = r.range(0.022, sy - 0.022);
    let size = r.range(0.0057, 0.015);
    let tint = r.pick([0xe3ddcd, 0xc4b4a4, 0x7e746c, 0x605a56, 0x93887a, 0xaaa299, 0x504639]);
    slab.grit(r, slab.seat(o.add(new V(u, v, castZ(u, v, 1)))), size, size * 0.222, tint, 4, r.range(0.62, 1.23));
  }
}

export function curb(r, a, b, y, side) {
  let top = tile('sidewalk', 2.1, r.pick([0xe4dfdc, 0xf5efeb, 0xe8e5e1, 0xefebe7]));
  let faceMat = tile('curb', 2.35, 0xd6dee8);
  let pos = r.range(0.025, 0.965),
    depth = r.range(0.003, 0.025),
    radius = r.range(0.032, 0.107);
  let n = side > 0 ? 24 : 13;
  let loss = new Random((((((a * 7559) >>> 0) + scene.currentCity.detail.seed) >>> 0) + (side >>> 0)) >>> 0);
  let scale = loss.range(2.74, 4.18),
    slope = loss.range(-0.102, 0.102),
    shift = loss.range(-0.4, 0.54);

  let old = Array.from({ length: 7 }, () => new V()),
    row = Array.from({ length: 7 }, () => new V());
  let crown = [];
  let stone = (p, q, t) => {
    let dir = q.sub(p).unit(),
      normal = dir.cross(t.sub(p)).unit(),
      up = normal.cross(dir);
    let mid = p.add(q.sub(p).scale(loss.range(0.2, 0.42))).add(t.sub(p).scale(loss.range(0.23, 0.54)));
    if (mid.z < 0.009 || mid.z > 0.136) {
      return;
    }
    let d = loss.range(0.0025, 0.0093);
    let apex = mid.add(normal.scale(0.26 * d)),
      last = new V(),
      first = new V();
    let m = new _M(loss.pick([0x978c81, 0x716761, 0x9a9184, 0x6c625b, 0x83796b, 0xa29a8d, 0xb3a998]));
    for (let j = 0; j <= 5; j++) {
      let k = ((j + loss.range(-0.18, 0.18)) * 2 * PI) / 5;
      let end =
        j == 5
          ? first.clone()
          : mid
              .add(
                dir
                  .scale(Math.cos(k))
                  .add(up.scale(0.75 * Math.sin(k)))
                  .scale(d * loss.range(0.66, 1.23)),
              )
              .sub(normal.scale(0.00075));
      if (j) {
        triangle(apex.clone(), last.clone(), end.clone(), m);
      } else {
        first = end;
      }
      last = end;
    }
  };
  let face = (p, q, t, w, m, level) => {
    let offset = scene.v.length;
    if (side > 0) {
      quad(p.clone(), q.clone(), t.clone(), w.clone(), m);
    } else {
      quad(w.clone(), t.clone(), q.clone(), p.clone(), m);
    }
    if (m.tex != faceMat.tex) {
      return;
    }
    for (let i = offset; i < scene.v.length; i++) {
      let h = scene.v[i];
      h.u = h.p.x * (scale / 2.35);
      h.v = h.p.z * (scale / 2.35) + shift + h.u * slope;
      if (level == 0 && h.p.z < 0.001) {
        h.rgb = 0x87868b;
      }
    }
    if (level <= 2 && loss.range() < (side > 0 ? 0.36 : 0.19)) {
      if (side > 0) {
        stone(p.clone(), q.clone(), t.clone());
      } else {
        stone(w.clone(), t.clone(), q.clone());
      }
    }
  };
  for (let i = 0; i <= n; i++) {
    let t = i / n,
      x = a + t * (b - a);
    let chip = depth * pulse((t - pos) / radius) + r.range(0.0001, 0.0028);
    let z = 0.144 + r.range(-0.0013, 0.0012) - chip * 0.3;
    let q = (d, h) => {
      return new V(x, y + side * d, h);
    };
    row = [
      q(0, -0.013),
      q(0.001, 0.076),
      q(0.23 * chip, 0.129 - chip),
      q(0.003 + 0.75 * chip, z - 0.006 - chip * 0.37),
      q(0.013 + 1.24 * chip, z - 0.001),
      q(0.035 + chip, z),
      q(0.247, 0.1415 + 0.00091 * Math.sin(6 * x)),
    ].slice();
    crown.push([row[5], row[6]]);
    if (i) {
      let section = Array.from({ length: 6 }, () => new _M());
      for (let j = 0; j < 6; j++) {
        section[j] =
          j < 2
            ? duplicate(faceMat)
            : j < 4 && chip > 0.009
              ? new _M(r.pick([0x726759, 0x90857a, 0x968878]))
              : duplicate(top);
      }
      let breaks = chip > 0.008 ? 4 : 1;
      let from = old;
      for (let k = 1; k <= breaks; k++) {
        let to = row;
        if (k < breaks) {
          for (let j = 1; j <= 5; j++) {
            to[j] = old[j].add(row[j].sub(old[j].clone()).scale(k / breaks));
          }
          for (let j = 2; j <= 4; j++) {
            to[j].z += loss.range(-0.003, 0.0026);
            to[j].y += side * loss.range(-0.0014, 0.0036);
          }
        }
        for (let j = 1; j < 5; j++) {
          let mat = duplicate(j < 3 || (j == 3 && chip > 0.007) ? faceMat : section[j]);
          if (j == 3 && chip > 0.007) {
            mat.col = (section[j].tex == 0 ? 0xe2dedc : 0xf5f5f5) >>> 0;
          }
          face(from[j].clone(), to[j].clone(), to[j + 1].clone(), from[j + 1].clone(), mat, j);
        }
        from = to.slice();
      }
      for (let j of [0, 5]) {
        face(old[j].clone(), row[j].clone(), row[j + 1].clone(), old[j + 1].clone(), duplicate(section[j]), j);
      }
    }
    if (i == 0 || i == n) {
      let foot = q(0.247, -0.013);
      for (let j = 0; j < 6; j++) {
        triangle(foot.clone(), row[j].clone(), row[j + 1].clone(), duplicate(faceMat));
      }
    }
    old = row.slice();
  }
  B(b, y + 0.002 * side, -0.003, b + 0.012, y + 0.246 * side, 0.139, new _M(0x584e46));
  for (let i = 0; i < (side > 0 ? 10 : 3); i++) {
    let x = r.range(a + 0.012, b - 0.012);
    let p = new V(x, y + side * r.range(0.062, 0.215), 0);
    let t = (n * (x - a)) / (b - a);
    let k = Math.min(n - 1, Math.trunc(t));
    let [c, d] = crown[k];
    let [e, f] = crown[k + 1];
    let mid = side > 0 ? c.add(f.sub(c).scale(t - k)) : d.add(e.sub(d).scale(t - k));
    let end = side * (p.y - mid.y) > 0 ? d.add(f.sub(d).scale(t - k)) : c.add(e.sub(c).scale(t - k));
    p.z = lerp(mid.z, end.z, clamp((p.y - mid.y) / (end.y - mid.y), 0, 1));
    fleck(r, p.clone(), r.range(0.004, 0.016), 0.002, new _M(r.pick([0x8f8276, 0x443934, 0x71675a, 0x958375])), 5);
  }
}

// The fan is built from concrete, recessed expansion cuts and curved iron
// warning plates. Their raised truncated domes follow the slope of each run.
export function corner(x, y, dir, side) {
  let sectors = 24;
  let sweep = PI * 0.5;
  let r = new Random(
    (((((scene.currentCity.detail.seed + 2333) >>> 0) + (dir >>> 0)) >>> 0) + ((side * 17) >>> 0)) >>> 0,
  );
  let cast = tile('sidewalk', 2, 0xe9e6e4),
    lip = tile('sidewalk', 2, 0xddd6d0);
  let point = (a, b) => {
    let q = inward(a, b);
    return new V(x + dir * a, y + side * b, ramp(a, b, q));
  };
  let section = (t, q) => {
    if (t <= 0) {
      return point(q, _radius - t);
    }
    if (t >= sweep) {
      return point(_radius + t - sweep, q);
    }
    return point(_radius - (_radius - q) * Math.cos(t), _radius - (_radius - q) * Math.sin(t));
  };
  let panel = (a, b, iron, seam) => {
    let plate = new _M(r.pick([0x514541, 0x554945, 0x574946, 0x50443e]), 0.061);
    let last = Array.from({ length: 2 }, () => new V());
    for (let [q, z] of [
      [0, -0.03],
      [0, -0.005],
      [0.011, -0.001],
      [0.03, 0],
      [0.204, 0],
      [0.211, -0.005],
      [warningFront, 0],
      [0.398, 0],
      [0.591, 0],
      [warningBack, 0],
      [0.782, -0.006],
      [0.788, 0],
      [1.15, 0],
      [1.536, 0],
      [_radius, 0],
    ]) {
      let p = section(a, q).add(Z.scale(z)),
        h = section(b, q).add(Z.scale(z));
      if (q > 0 || z > -0.02) {
        let cover = iron && q > warningFront && q <= warningBack;
        let joint = (q > 0.204 && q <= warningFront) || (q > warningBack && q <= 0.788);
        let m = seam || joint ? new _M(0x64574e) : duplicate(cover ? plate : q <= warningFront ? lip : cast);
        if (dir * side < 0) {
          quad(last[0].clone(), p.clone(), h.clone(), last[1].clone(), m);
        } else {
          quad(last[0].clone(), last[1].clone(), h.clone(), p.clone(), m);
        }
      }
      last[0] = p;
      last[1] = h;
    }
  };
  for (let j = 0; j < sectors; j++) {
    let a = (j * sweep) / sectors,
      b = ((j + 1) * sweep) / sectors;
    let iron = j < 14;
    if (j % 4 == 0 && iron) {
      panel(a, a + 0.006, iron, true);
      a += 0.006;
    }
    panel(a, b, iron, false);
  }
  for (let run = 0; run < 2; run++) {
    let d = 0;
    for (let next of [0.349, 0.356, 0.7, 0.707, 0.829, 0.986, 1.139, 1.302, 1.43, 1.527, 1.628, 1.743, 1.84, 1.945]) {
      let end = (run ? _span : _depth) - _radius;
      next = Math.min(next, end);
      panel(run ? sweep + d : -next, run ? sweep + next : -d, d < 0.7, next - d < 0.01);
      d = next;
      if (d >= end) {
        break;
      }
    }
  }
  let c = point(_radius, _radius),
    a = point(_span, _radius),
    b = point(_span, _depth),
    d = point(_radius, _depth);
  if (dir * side > 0) {
    quad(c.clone(), a.clone(), b.clone(), d.clone(), duplicate(cast));
  } else {
    quad(c.clone(), d.clone(), b.clone(), a.clone(), duplicate(cast));
  }
  let dome = (t, q) => {
    let p = section(t, q);
    let n = section(t + 0.01, q)
      .sub(p)
      .cross(section(t, q + 0.01).sub(p))
      .unit();
    if (n.z < 0) {
      n = n.scale(-1);
    }
    let u = n.cross(_Y).unit(),
      w = n.cross(u);
    let worn = new _M(r.pick([0x826f61, 0x77695e, 0x847167, 0x786a5e, 0x725e53]), 0.061);
    let top = p.add(n.scale(r.range(0.0049, 0.0062)));
    let tangent = (i) => {
      return u.scale(Math.cos((i * PI) / 3)).add(w.scale(Math.sin((i * PI) / 3)));
    };
    for (let k = 0; k < 6; k++) {
      let l = tangent(k),
        h = tangent(k + 1);
      let a = top.add(l.scale(0.008)),
        b = top.add(h.scale(0.008));
      quad(
        p.add(l.scale(0.014)).sub(n.scale(0.0008)),
        p.add(h.scale(0.014)).sub(n.scale(0.0008)),
        b.clone(),
        a.clone(),
        new _M(0x5c4b43, 0.061),
      );
      triangle(top.clone(), a.clone(), b.clone(), duplicate(worn));
    }
  };
  for (let ring = 0; ring < 9; ring++) {
    let q = warningFront + 0.031 + ring * 0.062;
    let stop = (14 * sweep) / sectors;
    let count = Math.trunc(Math.round((stop * (_radius - q)) / 0.059));
    for (let k = 0; k < count; k++) {
      dome(((k + 0.5) * stop) / count, q);
    }
    for (let k = 0; k < 11; k++) {
      let u = (k + 0.5) * (0.7 / 11);
      dome(-u, q);
      dome(sweep + u, q);
    }
  }
  // The eastern return starts at 160.5. Its signal is at x = 161.5.
  let mast = point(x === 160.5 ? 1 : 1.2, side > 0 ? 0.52 : 0.54);
  mast.z = 0;
  let green = new _M(0x2e5048, 0.061),
    aged = new _M(0x23483f, 0.061),
    rim = new _M(0x42635a, 0.061);
  class Band {
    constructor(z = 0, r = 0, mat = new _M()) {
      this.z = z;
      this.r = r;
      this.mat = mat;
    }
  }
  let mould = [
    new Band(0.018, 0.242, duplicate(aged)),
    new Band(0.069, 0.242, duplicate(aged)),
    new Band(0.082, 0.25, duplicate(green)),
    new Band(0.086, 0.25, duplicate(green)),
    new Band(0.091, 0.25, duplicate(aged)),
    new Band(0.102, 0.25, duplicate(aged)),
    new Band(0.105, 0.25, duplicate(green)),
    new Band(0.111, 0.253, duplicate(rim)),
    new Band(0.124, 0.253, duplicate(green)),
    new Band(0.134, 0.248, duplicate(green)),
    new Band(0.147, 0.236, duplicate(rim)),
    new Band(0.152, 0.235, duplicate(aged)),
    new Band(0.163, 0.234, duplicate(green)),
    new Band(0.22, 0.222, duplicate(green)),
    new Band(0.284, 0.218, duplicate(aged)),
    new Band(0.458, 0.215, duplicate(green)),
    new Band(0.465, 0.215, duplicate(aged)),
    new Band(0.486, 0.215, duplicate(aged)),
    new Band(0.491, 0.215, duplicate(green)),
    new Band(0.513, 0.221, duplicate(aged)),
    new Band(0.518, 0.228, duplicate(rim)),
    new Band(0.528, 0.23, duplicate(green)),
    new Band(0.543, 0.23, duplicate(aged)),
    new Band(0.55, 0.227, duplicate(rim)),
    new Band(0.559, 0.218, duplicate(green)),
    new Band(0.56, 0.208, duplicate(aged)),
    new Band(0.566, 0.201, duplicate(rim)),
    new Band(0.566, 0.193, duplicate(green)),
    new Band(0.571, 0.192, duplicate(aged)),
    new Band(0.576, 0.188, duplicate(rim)),
    new Band(0.576, 0.172, duplicate(green)),
    new Band(0.581, 0.17, duplicate(aged)),
    new Band(0.587, 0.165, duplicate(rim)),
    new Band(0.593, 0.159, duplicate(green)),
    new Band(0.595, 0.12, duplicate(aged)),
  ];
  let sides = 32;
  for (let j = 0; j < sides; j++) {
    let radial = (k) => {
      return new V(Math.cos(k * ((2 * PI) / sides)), Math.sin(k * ((2 * PI) / sides)), 0);
    };
    let a = radial(j),
      b = radial(j + 1);
    for (let k = 1; k < mould.length; k++) {
      let prev = mould[k - 1],
        now = mould[k];
      let p = mast.add(Z.scale(prev.z)),
        t = mast.add(Z.scale(now.z));
      let radius = (band, i) => {
        let slot = (band.z >= 0.091 && band.z <= 0.102) || (band.z >= 0.465 && band.z <= 0.486);
        return band.r - (slot && i % 8 >= 3 && i % 8 <= 5 ? 0.018 : 0);
      };
      let dark = (now.z == 0.102 || now.z == 0.486) && (j % 8 == 3 || j % 8 == 4);
      quad(
        p.add(a.scale(radius(prev, j))),
        p.add(b.scale(radius(prev, j + 1))),
        t.add(b.scale(radius(now, j + 1))),
        t.add(a.scale(radius(now, j))),
        dark ? new _M(0x192827) : duplicate(now.mat),
      );
    }
  }
  for (let i = 0; i < 97; i++) {
    let a = r.range(0.04, _span - 0.04),
      b = r.range(0.04, _depth - 0.04),
      q = inward(a, b);
    if (q < 0.04 || _warning(a, b, q)) {
      continue;
    }
    fleck(
      r,
      point(a, b),
      r.range(0.005, i % 5 ? 0.018 : 0.04),
      r.range(0.0015, 0.0036),
      new _M(r.pick([0x5a514b, 0x94847c, 0x63574e, 0xa18d7a, 0x443a37, 0xa9a39c])),
      6,
      r.range(0.47, 1),
    );
  }
}

// Cast push-button case and battered notice board on the approach side of
// the pole. The ragged layers and paint loss stand off the cylinder by 1 mm.
export function signalPole(x, y, side) {
  let dir = x < 80 ? 1 : -1;
  let r = new Random(
    (((((scene.currentCity.detail.seed + 7333) >>> 0) + (dir >>> 0)) >>> 0) + ((side * 19) >>> 0)) >>> 0,
  );
  let base = new V(x, y, 0),
    out = X.scale(-dir),
    across = _Y.scale(-side);
  let deep = new _M(0x214440, 0.061),
    green = new _M(0x2b4c4c, 0.061);
  rod(base.add(Z.scale(0.558)), base.add(Z.scale(6.8)), 0.14, duplicate(green), 36, 0.131);
  let radial = (angle) => {
    return out.scale(Math.cos(angle)).add(across.scale(Math.sin(angle)));
  };
  let at = (a, z, lift) => {
    return base.add(radial(a).scale(0.14 - 0.00144 * (z - 0.558) + lift)).add(Z.scale(z));
  };
  for (let z of [1.567, 2.208, 3.21]) {
    let d = 0.143 - 0.00144 * (z - 0.558);
    rod(base.add(Z.scale(z)), base.add(Z.scale(z + 0.017)), d, new _M(0x857f75, 0.21), 32);
    let p = at(1.18, z + 0.005, 0.008);
    B(p.x - 0.011, p.y - 0.007, p.z - 0.004, p.x + 0.011, p.y + 0.007, p.z + 0.014, new _M(_iron));
  }
  for (let i = 0; i < 128; i++) {
    let a = r.range(-PI, PI),
      z = r.range(0.638, 2.69);
    let h = r.range(0.002, 0.013) * (i % 11 ? 1 : 2),
      w = r.range(0.016, 0.107) * (i % 9 ? 1 : 1.4);
    if (Math.abs(a) < 0.74 && Math.abs(z - 1.107) < 0.233) {
      continue;
    }
    let p = at(a, z, 0.0015);
    let m = new _M(r.pick([0x132d2d, 0x375956, 0x153b35, 0xa4a59b, 0xb4afa0, 0xc5c2b9, 0x4c6060]));
    let first = new V(),
      prev = new V();
    for (let k = 0; k <= 6; k++) {
      let t = (k * PI) / 3;
      let q =
        k == 6
          ? first.clone()
          : at(a + w * Math.cos(t) * r.range(0.4, 1.35), z + h * Math.sin(t) * r.range(0.43, 1.25), 0.00094);
      if (k) {
        triangle(p.clone(), prev.clone(), q.clone(), m);
      } else {
        first = q;
      }
      prev = q;
    }
  }
  let stroke = (a, z, b, h, width, m) => {
    let l = Math.max(0.00001, Math.hypot((b - a) * 0.14, h - z));
    let da = (((h - z) / l) * width) / 0.14,
      dz = ((-(b - a) * 0.14) / l) * width;
    quad(
      at(a - da, z - dz, 0.0019),
      at(a + da, z + dz, 0.0019),
      at(b + da, h + dz, 0.002),
      at(b - da, h - dz, 0.002),
      m,
    );
  };
  let tags = dir > 0 ? 7 : 4;
  for (let i = 0; i < tags; i++) {
    let angle = r.range(-2.3, 2.5),
      z = r.range(1.28, 1.853);
    let w = r.range(0.3, 0.6),
      h = r.range(0.044, 0.113);
    let pigment = new _M(i % 3 ? 0x122827 : 0x151b21);
    let a = angle,
      b = z;
    for (let k = 1; k <= 19; k++) {
      let t = k / 19;
      let next = angle + w * (t + 0.217 * Math.sin(t * (3.82 + i * 0.087) * PI));
      let level = z + h * (0.52 * Math.cos(t * (6.17 - i * 0.121) * PI) - 0.63 * t);
      stroke(a, b, next, level, 0.002, duplicate(pigment));
      a = next;
      b = level;
    }
  }
  if (dir > 0 && side > 0) {
    let a = 0.864,
      z = 0.894;
    let paint = new _M(0xc8dfeb);
    for (let k = 0; k < 26; k++) {
      let t = (k * 2 * PI) / 26,
        v = ((k + 1) * 2 * PI) / 26;
      stroke(
        a + 0.153 * Math.cos(t),
        z + 0.041 * Math.sin(t),
        a + 0.153 * Math.cos(v),
        z + 0.041 * Math.sin(v),
        0.0032,
        paint,
      );
    }
    stroke(a, 0.854, a + 0.021, 0.745, 0.004, paint);
    stroke(a - 0.178, 0.849, a + 0.179, 0.855, 0.0032, paint);
    stroke(a + 0.031, 0.759, a + 0.043, 0.738, 0.001, paint);
  }
  let local = (d, u, z) => {
    return base.add(out.scale(d)).add(across.scale(u)).add(Z.scale(z));
  };
  let post = (d, u, z, w, l, h, m) => {
    box(local(d, u, z), local(d + l, u + w, z + h), m);
  };
  let amber = new _M(0xc37f26, 0.12),
    edge = new _M(0xe6a435, 0.19),
    rust = new _M(0x875531, 0.08);
  let profile = (k, d, shrink) => {
    let quadrant = Math.trunc(k / 5);
    let t = (quadrant + (k % 5) / 4) * PI * 0.5;
    let u = (quadrant == 0 || quadrant == 3 ? 0.041 : -0.041) + (0.031 - shrink) * Math.cos(t);
    let z = 1.104 + (quadrant < 2 ? 0.123 : -0.123) + (0.031 - shrink) * Math.sin(t);
    return local(d, u, z);
  };
  for (let k = 0; k < 20; k++) {
    let j = (k + 1) % 20;
    let a = profile(k, 0.109, 0),
      b = profile(j, 0.109, 0),
      c = profile(j, 0.163, 0),
      d = profile(k, 0.163, 0);
    let e = profile(k, 0.169, 0.006),
      f = profile(j, 0.169, 0.006);
    quad(a.clone(), b.clone(), c.clone(), d.clone(), duplicate(amber));
    quad(d.clone(), c.clone(), f.clone(), e.clone(), duplicate(edge));
    triangle(local(0.169, 0, 1.104), e.clone(), f.clone(), duplicate(amber));
  }
  for (let [d, z, rad, tint] of [
    [0.168, 0.176, 0.061, rust],
    [0.176, 0.183, 0.056, edge],
    [0.183, 0.186, 0.049, new _M(0x8a8070, 0.22)],
    [0.186, 0.188, 0.043, deep],
    [0.188, 0.192, 0.038, new _M(0x25282a, 0.13)],
  ]) {
    rod(local(d, 0, 1.018), local(z, 0, 1.018), rad, tint, 20);
  }
  let arrow = new _M(0x6c7270, 0.17);
  post(0.192, -0.03, 1.011, 0.039, 0.0024, 0.014, duplicate(arrow));
  triangle(local(0.1944, 0.007, 0.996), local(0.1944, 0.032, 1.018), local(0.1944, 0.007, 1.04), duplicate(arrow));
  post(0.169, -0.064, 1.088, 0.128, 0.003, 0.164, new _M(0x353c44));
  post(0.172, -0.058, 1.094, 0.116, 0.0014, 0.152, new _M(0xaca596));
  post(0.1734, -0.054, 1.146, 0.108, 0.0006, 0.024, new _M(0x425c62));
  for (let i = 0; i < 29; i++) {
    let u = r.range(-0.055, 0.036),
      z = r.range(1.101, 1.22);
    let w = r.range(0.004, 0.019),
      h = r.range(0.002, 0.017),
      d = 0.1744 + i * 0.00004;
    quad(
      local(d, u, z),
      local(d, u + w, z + 0.001),
      local(d, u + w * 0.73, z + h),
      local(d, u - 0.002, z + h * 0.84),
      new _M(r.pick([0x393939, 0x786757, 0xaba898, 0x2d3737, 0x4a4f58, 0xabada2])),
    );
  }
  for (let i = 0; i < 8; i++) {
    let z = r.range(1.105, 1.236),
      u = r.range(-0.054, 0.008),
      length = r.range(0.023, 0.057);
    let d = 0.1759 + i * 0.00022,
      slope = r.range(-0.19, 0.19),
      w = r.range(0.004, 0.011);
    let m = new _M(r.pick([0xb1b7b2, 0x425573, 0x52817c, 0x939277, 0xa9a2a0]));
    let a = local(d, u, z),
      b = local(d, u - w * 0.22, z + w);
    for (let j = 1; j <= 7; j++) {
      let x = u + (length * j) / 7,
        h = z + (x - u) * slope;
      let c = local(d, x, h + r.range(-0.002, 0.002));
      let e = local(d + (j == 7 ? 0.004 : 0), x + r.range(-0.002, 0.002), h + w + r.range(-0.002, 0.002));
      quad(a.clone(), c.clone(), e.clone(), b.clone(), m);
      a = c;
      b = e;
    }
  }
  for (let u of [-0.051, 0.051]) {
    for (let h of [1.102, 1.237]) {
      rod(local(0.173, u, h), local(0.177, u, h), 0.0041, new _M(0x5a5350, 0.18), 6);
    }
  }
}

export function drain(x, side) {
  let y = edgeFor(side) - side * 0.355;
  let at = (a, b, z) => {
    return new V(x + a, y + b, z);
  };
  let r = new Random(
    (((scene.currentCity.detail.seed + ((x * 100) >>> 0)) >>> 0) + ((side > 0 ? 400 : 0) >>> 0)) >>> 0,
  );
  let frame = new _M(0x504e4c, 0.061),
    steelWear = new _M(0x686460, 0.061),
    web = new _M(0x3d3633, 0.061),
    inside = new _M(0x201c1b);
  box(at(-0.332, -0.332, -0.047), at(0.332, 0.332, -0.024), duplicate(inside));
  for (let j = 0; j < 48; j++) {
    let point = (i, band) => {
      let t = (i * PI) / 24,
        co = Math.cos(t),
        si = Math.sin(t);
      let radii = [0.285, 0.285, 0.29, 0.304, 0.308, 0.332 / Math.max(Math.abs(co), Math.abs(si))];
      let heights = [-0.026, 0.009, 0.012, 0.012, 0.0085, 0.008];
      return at(co * radii[band], si * radii[band], heights[band]);
    };
    let mats = [duplicate(web), duplicate(steelWear), duplicate(frame), duplicate(inside), duplicate(frame)];
    for (let k = 0; k < 5; k++) {
      quad(point(j, k), point(j, k + 1), point(j + 1, k + 1), point(j + 1, k), duplicate(mats[k]));
    }
  }
  let bar = (a, b) => {
    let norm = Z.cross(b.sub(a)).unit().scale(0.012),
      thick = Z.scale(0.025),
      round = Z.scale(0.0025);
    let patina = new _M(r.pick([0x534e4a, 0x655c54, 0x584f48, 0x564e46, 0x676260]), 0.061);
    quad(
      a.sub(norm.scale(0.79)),
      b.sub(norm.scale(0.79)),
      b.add(norm.scale(0.79)),
      a.add(norm.scale(0.79)),
      duplicate(patina),
    );
    for (let s of [-1, 1]) {
      quad(
        a.add(norm.scale(s * 0.79)),
        b.add(norm.scale(s * 0.79)),
        b.add(norm.scale(s)).sub(round),
        a.add(norm.scale(s)).sub(round),
        duplicate(steelWear),
      );
      quad(
        a.add(norm.scale(s)).sub(round),
        b.add(norm.scale(s)).sub(round),
        b.add(norm.scale(s)).sub(thick),
        a.add(norm.scale(s)).sub(thick),
        duplicate(web),
      );
    }
    for (let k = 0; k < 5; k++) {
      let t = r.range(0.07, 0.94);
      let p = a
        .scale(1 - t)
        .add(b.scale(t))
        .add(norm.scale(r.range(-0.67, 0.67)));
      fleck(
        r,
        p.clone(),
        r.range(0.0026, 0.009),
        0.0008,
        new _M(r.pick([0x77523d, 0x604836, 0x372d26, 0x887368])),
        4,
        0.66,
      );
    }
  };
  bar(at(-0.29, 0, 0.0107), at(0.29, 0, 0.0107));
  for (let i = -7; i <= 5; i++) {
    for (let sign of [-1, 1]) {
      let k = 0.049 * i,
        u = 0.84,
        r = 0.289;
      let q = Math.sqrt((1 + u * u) * r * r - k * k);
      let a = Math.max(0, (-k * u - q) / (1 + u * u)),
        b = (-k * u + q) / (1 + u * u);
      bar(at(k + u * a, sign * a, 0.0103), at(k + u * b, sign * b, 0.0103));
    }
  }
  for (let i of [-1, 1]) {
    for (let j of [-1, 1]) {
      let bolt = at(i * 0.272, j * 0.272, 0.008);
      rod(bolt.clone(), bolt.add(Z.scale(0.003)), 0.015, duplicate(web), 8);
      let p = at(i * 0.316, j * 0.316, 0.0083);
      quad(
        p.clone(),
        p.sub(X.scale(i * 0.173)),
        bolt.sub(X.scale(i * 0.024)).sub(_Y.scale(j * 0.024)),
        p.sub(_Y.scale(j * 0.173)),
        new _M(0x51473f),
      );
      for (let k = 0; k < 20; k++) {
        let u = r.range(0.136, 0.326),
          v = r.range(0.136, 0.326);
        if (u * u + v * v < 0.096) {
          continue;
        }
        fleck(
          r,
          at(i * u, j * v, 0.0083),
          r.range(0.0039, 0.017),
          r.range(0.0009, 0.0021),
          new _M(r.pick([0x7e5037, 0x543b29, 0x675444, 0x292828])),
          5,
        );
      }
    }
  }
}

let embossedTextStrokes;
export function embossedText(p, u, w, letters) {
  let strokes = (embossedTextStrokes ??= Object.fromEntries([
    ['T', '08 48 28 20'],
    ['O', '06 18 38 46 42 30 10 02 06'],
    ['R', '00 08 38 46 35 05 15 40'],
    ['N', '00 08 40 48'],
    ['H', '08 00 04 44 40 48'],
    ['Y', '08 24 48 24 20'],
    ['D', '00 08 28 46 42 20 00'],
    ['-', '04 44'],
    ['E', '48 08 04 34 04 00 40'],
    ['L', '08 00 40'],
    ['C', '46 38 18 06 02 10 30 42'],
    ['I', '08 48 28 20 00 40'],
    ['S', '46 38 18 06 14 34 42 30 10 02'],
    ['M', '00 08 24 48 40'],
  ]));
  p = p.sub(u.scale(3 * letters.length - 1));
  for (let c of letters) {
    let path = strokes[c];
    let last = new V();
    for (let i = 0; i < path.length; i += 3) {
      let point = p.add(u.scale(code(path[i]) - code('0'))).add(w.scale(code(path[i + 1]) - code('0')));
      if (i) {
        let n = Z.cross(point.sub(last)).unit().scale(0.00157);
        quad(last.sub(n), point.sub(n), point.add(n), last.add(n), new _M(0xa99a8c));
        for (let s of [-1, 1]) {
          quad(
            last.add(n.scale(s)),
            point.add(n.scale(s)),
            point.add(n.scale(s)).sub(Z.scale(0.0016)),
            last.add(n.scale(s)).sub(Z.scale(0.0016)),
            new _M(0x65594d),
          );
        }
      }
      last = point;
    }
    p = p.add(u.scale(6));
  }
}

export function serviceCover(r, x, y, z, lettering) {
  let rot = lettering ? 0.427 : 0.04 * x;
  let u = new V(Math.cos(rot), Math.sin(rot), 0),
    w = new V(-u.y, u.x, 0),
    o = new V(x, y, z);
  let rim = new _M(0x4d433c, 0.061),
    lid = new _M(0x362e2b, 0.061),
    edge = new _M(0x766b63, 0.061);
  _pole(x, y, z - 0.018, z, 0.354, duplicate(rim), 48);
  _pole(x, y, z, z + 0.001, 0.325, duplicate(lid), 48);
  let bead = (radius) => {
    for (let i = 0; i < 48; i++) {
      let pos = (j, radius) => {
        return o.add(new V(radius * Math.cos((j * PI) / 24), radius * Math.sin((j * PI) / 24), 0.0022));
      };
      quad(pos(i, radius - 0.003), pos(i, radius), pos(i + 1, radius), pos(i + 1, radius - 0.003), duplicate(edge));
    }
  };
  bead(0.349);
  bead(0.323);
  bead(0.186);
  let bound = lettering ? 10 : 7;
  let step = lettering ? 0.03 : 0.042;
  for (let i = -bound; i <= bound; i++) {
    for (let j = -bound; j <= bound; j++) {
      if ((i * i + j * j) * step * step > 0.3 * 0.3) {
        continue;
      }
      if (lettering && ((Math.abs(i) < 5 && Math.abs(j) < 3) || (Math.abs(i) < 6 && Math.abs(j) < 1))) {
        continue;
      }
      if (Math.abs(i) + Math.abs(j) == bound && (i * j == 0 || Math.abs(i) == Math.abs(j))) {
        continue;
      }
      let h = 0.0036 + r.range(-0.0004, 0.0004),
        k = step * 0.37;
      let c = o.add(u.scale(i * step)).add(w.scale(j * step));
      let q = (a) => {
        return c.add(u.scale(k * Math.cos(a) * 1.4142)).add(w.scale(k * Math.sin(a) * 1.4142));
      };
      let a = q(0.25 * PI),
        b = q(0.75 * PI),
        d = q(1.25 * PI),
        e = q(1.75 * PI);
      let tread = lettering
        ? r.pick([0x857b74, 0x9e948c, 0x89817b, 0x9a8f83, 0x8b7f76])
        : r.pick([0x61554b, 0x7a6961, 0x635954, 0x695e54, 0x716352]);
      let bevel = (point) => {
        return point.add(c.sub(point).scale(0.09)).add(Z.scale(h));
      };
      quad(bevel(a.clone()), bevel(b.clone()), bevel(d.clone()), bevel(e.clone()), new _M(tread, 0.061));
      for (let [p, q] of [
        [a, b],
        [b, d],
        [d, e],
        [e, a],
      ]) {
        quad(p.clone(), q.clone(), bevel(q.clone()), bevel(p.clone()), duplicate(rim));
      }
      if (lettering && r.range() < 0.53) {
        for (let k = 0; k < 4; k++) {
          fleck(
            r,
            c
              .add(u.scale(r.range(-0.008, 0.008)))
              .add(w.scale(r.range(-0.008, 0.008)))
              .add(Z.scale(h)),
            r.range(0.002, 0.005),
            0.00073,
            new _M(r.pick([0x735037, 0x584837, 0x3a3430])),
            4,
          );
        }
      }
    }
  }
  if (lettering) {
    for (let s of [-1, 1]) {
      let a = o
          .add(u.scale(s * 0.129))
          .add(w.scale(0.072))
          .add(Z.scale(0.002)),
        b = a.sub(w.scale(0.144));
      let l = a.add(w.scale(-0.049)).add(u.scale(s * 0.04)),
        r = l.sub(w.scale(0.046));
      let border = (p, q) => {
        let n = Z.cross(q.sub(p)).unit().scale(0.0015);
        quad(p.sub(n), q.sub(n), q.add(n), p.add(n), duplicate(edge));
      };
      border(a.clone(), a.sub(u.scale(s * 0.129)));
      border(b.clone(), b.sub(u.scale(s * 0.129)));
      border(a.clone(), a.sub(w.scale(0.049)));
      border(b.clone(), b.add(w.scale(0.049)));
      border(l.clone(), r.clone());
      border(l.clone(), l.sub(u.scale(s * 0.04)));
      border(r.clone(), r.sub(u.scale(s * 0.04)));
    }
    embossedText(o.add(w.scale(0.034)).add(Z.scale(0.003)), u.scale(0.0042), w.scale(0.0029), 'TORONTO');
    embossedText(o.sub(w.scale(0.01)).add(Z.scale(0.003)), u.scale(0.0035), w.scale(0.0028), 'HYDRO-ELECTRIC');
    embossedText(o.sub(w.scale(0.053)).add(Z.scale(0.003)), u.scale(0.0042), w.scale(0.0029), 'SYSTEM');
  }
}

export function fittings() {
  let r = new Random((scene.currentCity.detail.seed + 446) >>> 0);
  group('03 Paving / cast iron and access covers');
  for (let side of [1, -1]) {
    for (let x of drains) {
      drain(x, side);
    }
  }
  for (let [x, y] of [
    [20, -0.1],
    [48, 0.12],
    [78, 0.264],
    [102, -0.31],
    [131, 0.07],
  ]) {
    serviceCover(r, x, y, 0.0097, false);
  }
  for (let p of _covers) {
    serviceCover(r, p.x, p.y, p.z, p.x > 100);
  }
  for (let x of valves) {
    const first=scene.v.length;
    let y = 2.9 + r.range(-0.021, 0.033);
    _pole(x, y, 0.136, 0.147, 0.169, tile('sidewalk', 2.1, 0xe2d9d1), 28);
    _pole(x, y, 0.147, 0.148, 0.079, new _M(0x54453a), 22);
    _pole(x, y, 0.148, 0.149, 0.068, new _M(0x352f28), 22);
    for (let i = -1; i <= 1; i++) {
      for (let j of [0, 1]) {
        let p = new V(x - 0.049, y + i * 0.022, 0.1502);
        if (j) {
          p = new V(x + i * 0.022, y - 0.049, 0.1502);
        }
        _face(p.clone(), j ? _Y.scale(0.098) : X.scale(0.098), j ? X.scale(0.007) : _Y.scale(0.007), new _M(0x94867a));
      }
    }
    // The north service-lane valve sits flush in the graded concrete.
    if(x>laneMouth[0]+.8 && x<laneMouth[1]-.8) {
      for(let i=first;i<scene.v.length;i++) {
        const q=scene.v.at(i), p=q.p, n=q.n;
        q.p=new V(p.x,p.y,p.z+laneRise(p.x,p.y)-.145);
        q.n=new V(n.x,n.y-.145/3.63*n.z,n.z).unit();
      }
    }
  }
}

export function seal(a, b, half, m, bottom) {
  let n = Z.cross(b.sub(a)).unit().scale(half);
  quad(a.sub(n), b.sub(n), b.add(n), a.add(n), m);
  for (let s of [-1, 1]) {
    let c = a.add(n.scale(s)),
      d = b.add(n.scale(s));
    quad(c.sub(Z.scale(bottom)), d.sub(Z.scale(bottom)), d.clone(), c.clone(), new _M(0x342e2b));
  }
}

export function crackFill() {
  let rng = new Random((scene.currentCity.detail.seed + 810) >>> 0);
  group('04 Paving / sealed cuts and asphalt repairs');
  for (let i = 0; i < 240; i++) {
    let x = rnd(12, 145),
      y = rnd(-11.9, 0.99);
    if (y > -2.24 && y < 0.97 && x > 91.3 && x < 102) {
      y = -0.74;
    }
    for (let j = 0; j < 7; j++) {
      let a = new V(x, y, 0);
      x += rnd(0.04, 0.29);
      y += rnd(-0.13, 0.13);
      let width = rnd(0.002, 0.014);
      if (Math.min(y, a.y) < -11.9 || Math.max(y, a.y) > 0.94) {
        continue;
      }
      let road = y > -2.24 || y < -8.78;
      if (road && i % 4 != 0) {
        continue;
      }
      if (!road && (i % 8 != 0 || Math.abs(y + 5.5) < 0.14 || Math.abs(a.y + 5.5) < 0.14)) {
        continue;
      }
      let b = new V(x, y, 0);
      let level = (p) => {
        return road ? asphaltHeight(p.x, p.y) + 0.0016 : 0.0138;
      };
      let prev = a.clone();
      prev.z = level(a.clone());
      for (let k = 1; k <= 4; k++) {
        let q = a.add(b.sub(a).scale(k * 0.25));
        if (k < 4) {
          q.y += rng.range(-0.018, 0.018);
        }
        q.z = level(q.clone());
        let clear = true;
        for (let c of railCenters) {
          if (Math.min(Math.abs(Math.abs(q.y - c) - gaugeHalf), Math.abs(Math.abs(prev.y - c) - gaugeHalf)) < 0.135) {
            clear = false;
          }
        }
        if (Math.trunc(q.y > -2.25 || q.y < -8.76) != Math.trunc(road)) {
          clear = false;
        }
        if (clear) {
          seal(prev.clone(), q.clone(), width * (road ? 0.68 : 0.35), new _M(road ? 0x353132 : 0x655b52), 0.003);
        }
        prev = q;
      }
    }
  }
  for (let x of [37.16, 67.74, 121.7, 138.68]) {
    let point = (a, b) => {
      let px = x + a + rng.range(-0.008, 0.008),
        py = b + rng.range(-0.007, 0.007);
      return new V(px, py, asphaltHeight(px, py) + 0.0012);
    };
    let p = point(0, 0.89);
    for (let i = 1; i <= 44; i++) {
      let q =
        i <= 14
          ? point(0.035 * i, 0.89 - 0.163 * i)
          : i < 17
            ? point(0.49 + 0.13 * (i - 14), -1.39 - 0.066 * (i - 14))
            : point(0.75 + 0.197 * (i - 16), -1.522 + 0.009 * (i - 16));
      seal(p.clone(), q.clone(), rng.range(0.006, 0.013), new _M(0x383537), 0.0032);
      p = q;
    }
  }
}

// Split every white stripe at both the steel and the change from asphalt to
// track bed. Clip its triangles to a continuous wear field, including bare
// wheel runs and surviving islands of paint a few millimetres across.
export function crosswalk(r, left, right, lo, hi, wear) {
  class Sample {
    constructor(p = new V(), coat = 0) {
      this.p = p;
      this.coat = coat;
    }
  }
  let patch = (u, t) => {
    if (t - u < 0.005) {
      return;
    }
    let deck = 0.5 * (u + t) > -8.76 && 0.5 * (u + t) < -2.25;
    let busy = !deck && left > 9 && left < 12;
    let pitch = lo > 1 && left > 146 ? 0.029 : busy ? 0.029 : left < 12 ? 0.046 : 0.057;
    let ni = Math.trunc(Math.ceil((right - left) / pitch)),
      nj = Math.trunc(Math.ceil((t - u) / pitch));
    let sample = (i, j) => {
      let x = left + ((right - left) * (i + (i && i < ni ? r.range(-0.22, 0.22) : 0))) / ni;
      let y = u + ((t - u) * (j + (j && j < nj ? r.range(-0.22, 0.22) : 0))) / nj;
      let huron = lo > 1 && left > 146;
      let z = huron ? 0.0081 : deck ? 0.0148 : asphaltHeight(x, y) + 0.0018;
      let lane = Math.min(Math.abs(y + 0.53), Math.abs(y + 10.54));
      let tire = pulse((Math.abs(lane - 0.73) - 0.07) / 0.24);
      if (huron) {
        let axle = Math.min(Math.abs(x - 149.93), Math.abs(x - 156.71 + 0.044 * (y - 2)));
        tire = pulse((axle - 0.817) / 0.191);
        z -= 0.0014 * tire;
      }
      let scuff = 0.5 + 0.23 * Math.sin(6.47 * x + 7.4 * y) + 0.26 * Math.cos(9.81 * x - 9.6 * y);
      let grain = 0.52 + 0.24 * Math.sin(11.4 * x + 42.9 * y) + 0.23 * Math.cos(102 * x - 48.6 * y);
      let age = wear * ((busy ? 0.953 : 0.76) + 1.14 * tire + 0.81 * scuff * scuff);
      let coverage = 0.67 * r.range() + 0.33 * grain - age;
      return new Sample(new V(x, y, z), coverage);
    };
    let fleckEdge = (a, b, c, m) => {
      let clip = Array.from({ length: 4 }, () => new V());
      let n = 0;
      let include = (p, q) => {
        if (p.coat > 0) {
          clip[n++] = p.p;
        }
        if (Math.trunc(p.coat > 0) != Math.trunc(q.coat > 0)) {
          clip[n++] = p.p.add(q.p.sub(p.p.clone()).scale(p.coat / (p.coat - q.coat))).sub(Z.scale(0.0011));
        }
      };
      include(a, b);
      include(b, c);
      include(c, a);
      if (n >= 3) {
        quad(clip[0].clone(), clip[1].clone(), clip[2].clone(), clip[n - 1].clone(), m);
      }
    };
    let a = Array.from({ length: ni + 1 }, () => new Sample()),
      b = Array.from({ length: ni + 1 }, () => new Sample());
    for (let i = 0; i <= ni; i++) {
      a[i] = sample(i, 0);
    }
    for (let j = 1; j <= nj; j++) {
      for (let i = 0; i <= ni; i++) {
        b[i] = sample(i, j);
      }
      for (let i = 1; i <= ni; i++) {
        let l = a[i - 1],
          r0 = a[i],
          s = b[i],
          h = b[i - 1];
        let n = Math.trunc(l.coat > 0) + Math.trunc(r0.coat > 0) + Math.trunc(s.coat > 0) + Math.trunc(h.coat > 0);
        if (!n) {
          continue;
        }
        if (n == 4) {
          let tint = r.pick([0xe2dfdc, 0xdedcd9, 0xdfddda, 0xe2dfde]);
          if (lo > 1 && left > 146) {
            tint = r.pick([0xcbc8bf, 0xd3cfc6, 0xd7d4ce, 0xcccac4, 0xd9d7cf]);
          }
          quad(l.p.clone(), r0.p.clone(), s.p.clone(), h.p.clone(), new _M(tint));
          continue;
        }
        let m = new _M(r.pick([0xdedbd8, 0xd3cfca, 0xcbc6c2, 0xe3e0dd]));
        if (r.range() < 0.5) {
          fleckEdge(l, r0, s, m);
          fleckEdge(l, s, h, m);
        } else {
          fleckEdge(r0, s, h, m);
          fleckEdge(r0, h, l, m);
        }
      }
      [a, b] = [b, a];
    }
  };
  let run = (u, t) => {
    for (let edge of [-8.76, -2.25]) {
      if (u < edge && t > edge) {
        patch(u, edge);
        u = edge;
      }
    }
    patch(u, t);
  };
  let a = lo;
  for (let c of railCenters) {
    for (let s of [-1, 1]) {
      let y = c + s * gaugeHalf;
      if (y + 0.096 <= lo || y - 0.096 >= hi) {
        continue;
      }
      run(a, Math.min(hi, y - 0.096));
      a = y + 0.096;
    }
  }
  run(a, hi);
}

const clearRuns = (lo, hi, paint, draw) => {
  for (let c of railCenters) {
    for (let side of [-1, 1]) {
      let face = c + side * gaugeHalf;
      let a = face - (paint ? 0.096 : side > 0 ? 0.034 : 0);
      let b = face + (paint ? 0.096 : side < 0 ? 0.034 : 0);
      if (hi <= a || lo >= b) {
        continue;
      }
      if (lo < a) {
        draw(lo, a);
      }
      lo = b;
    }
  }
  if (lo < hi) {
    draw(lo, hi);
  }
};

export function spadinaTrack() {
  let frog = (a, b, c, d, m) => {
    let low = Math.min(a.y, b.y, c.y, d.y),
      high = Math.max(a.y, b.y, c.y, d.y);
    clearRuns(low, high, false, (l, r) => {
      if (l == low && r == high) {
        quad(a.clone(), b.clone(), c.clone(), d.clone(), m);
        return;
      }
      let p = [a.clone(), b.clone(), c.clone(), d.clone()];
      for (let cut of [l, r]) {
        let clipped = [];
        for (let k = 0; k < p.length; k++) {
          let u = p[k].clone(),
            v = p[(k + 1) % p.length].clone();
          let inside = cut == l ? u.y >= cut : u.y <= cut;
          if (inside) {
            clipped.push(u);
          }
          if ((u.y < cut && v.y > cut) || (u.y > cut && v.y < cut)) {
            let q = u.add(v.sub(u).scale((cut - u.y) / (v.y - u.y)));
            q.y = cut;
            clipped.push(q);
          }
        }
        [p, clipped] = [clipped, p];
      }
      for (let k = 2; k < p.length; k++) {
        triangle(p[0].clone(), p[k - 1].clone(), p[k].clone(), m);
      }
    });
  };
  junction(frog, gaugeHalf);
}

export function crossing() {
  group('05 Paving / crosswalks and tactile strips');
  let r = new Random((scene.currentCity.detail.seed + 719) >>> 0);
  let bars = (x, y, z, w, h) => {
    clearRuns(y, y + h, true, (l, r) => {
      _face(new V(x, l, z), X.scale(w), _Y.scale(r - l), tile('paint', 2.8));
    });
  };
  // #164, 232.8 s. The east ladder and stop bar are white even on the track slab.
  const east = new Random((scene.currentCity.detail.seed + 164232) >>> 0);
  for (let x of [9.07, 146.5, 158, -21]) {
    const paint = x === 158 ? east : r;
    for (let i = 0; i < 9; i++) {
      let y = -11.76 + i * 1.46;
      if (x < 0) {
        bars(x, y, 0.0145, 2.64, 0.61);
      } else {
        crosswalk(paint, x + 0.1, x + 2.54, y, y + 0.61, x === 158 ? 0.154 : 0.24);
      }
    }
    if (x > 0) {
      for (let l of [x, x + 2.54]) {
        crosswalk(paint, l, l + 0.1, -12, 1.02, 0.094);
      }
    }
  }
  for (let x of [7.6, 142.4, 161.5, -23]) {
    if (x < 0) {
      bars(x, -12, 0.0148, 0.32, 13.02);
    } else {
      crosswalk(x === 161.5 ? east : r, x, x + 0.32, -12, 1.02, 0.089);
    }
  }
  for (let x of [-21]) {
    for (let s of [1, -1]) {
      let y = s > 0 ? 2.2 : -13.2;
      let side = x == -21 ? -1 : 1;
      B(x + 0.008 * side, y - 0.73, 0.132, x + 0.616 * side, y + 0.73, 0.148, new _M(0x665b54));
      for (let j = 0; j < 10; j++) {
        for (let k = -11; k <= 11; k++) {
          let u = x + (0.043 + 0.059 * j) * side,
            v = y + k * 0.061;
          _pole(u, v, 0.148, 0.154, 0.014, new _M(0x867b72, 0.19), 6);
        }
      }
    }
  }
}
