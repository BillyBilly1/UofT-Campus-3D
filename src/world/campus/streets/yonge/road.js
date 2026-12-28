import { stationBase } from '../../buildings/site-ground.js';
import { backTrees } from '../../buildings/yonge-returns/road.js';
import { collegeTrees } from '../../buildings/yonge-park/grove.js';
import { mcGillTrees } from '../../buildings/yonge-college/garden.js';
import { stair, floor as plazaFloor, edge as plazaEdge } from '../../buildings/yonge-square/plan.js';
import { scene } from '../../../../engine/geometry/context.js';
import { car } from '../../../../modeling/vehicles/campus/vehicle.js';
import { tram } from '../../../../modeling/vehicles/campus/streetcar.js';
import { noseX, centreY } from '../../../../simulation/campus/traffic.js';
import {
  B,
  M,
  X,
  Y,
  v,
  quad,
  tri,
  group,
  rod,
  place,
  lead,
  zinc,
  ash,
  charcoal,
  lamp,
  inscription,
} from '../../buildings/bloor/detail.js';
import {
  axis,
  heights,
  intersections,
  armY,
  rise,
  profile,
  roadHeight,
  bloorGap,
} from '../../../../simulation/campus/yonge-profile.js';
import { masts, sites, parked, trams, protection } from '../../../../simulation/campus/yonge-furniture.js';
import { southMast, southStrip } from '../college.js';
import { cycleStamp, postAndRing, streetBin } from '../../buildings/cycling.js';
import { hydrant } from '../curbside.js';
import { seat, mail, transit, light } from '../bloor-furniture.js';
import { northTrees } from '../../buildings/yonge-north/parks.js';
import { Tree } from '../../landscape/grove.js';
import { pole } from '../../core/geometry.js';

const pair = [-1, 1],
  paint = new M(0xe4e1d8, 0.118),
  yellow = new M(0xe0ac4e, 0.123),
  green = new M(0x388267, 0.0219),
  road = new M(0x525154, 0.0213),
  seal = new M(0x38383c, 0.0213),
  tarmac = new M(0x464648, 0.0213),
  base = new M(0x928c83, 0.0214),
  red = new M(0xb74332, 0.0219),
  curb = new M(0xbdb7ab, 0.0214),
  dark = new M(0x676767, 0.0214),
  wet = new M(0xacb7ba, -11.44),
  orange = new M(0xe77326, 0.0219),
  slab = [0xbeb7a9, 0xb9b3aa, 0xb8b1a6, 0xaaa49b, 0xb2aca3].map((c) => new M(c, 0.0214)),
  paver = new M(0x988779, 0.0222),
  steel = new M(0x545455, 0.48);
const cuts = Array.from(new Set([...axis, ...heights].map((p) => p[0]).concat([603.75, 649.75]))).sort(
  (a, b) => a - b,
);
const point = (d, y, h = 0) => v(profile(y)[0] + d, y, roadHeight(y) + h);
function top(p, q, r, t, m) {
  // Trim the elevated pavement bed and the subgrade around the TMU
  // entrance, retaining every piece outside the four inside half-planes.
  if (
    m === base &&
    Math.max(p.x, q.x, r.x, t.x) > stair[0] &&
    Math.min(p.x, q.x, r.x, t.x) < stair[1] &&
    Math.max(p.y, q.y, r.y, t.y) > stair[2] &&
    Math.min(p.y, q.y, r.y, t.y) < stair[3]
  ) {
    let poly = [p, q, r, t];
    if ((q.x - p.x) * (t.y - p.y) < (q.y - p.y) * (t.x - p.x)) poly.reverse();
    for (let k = 0; k < 4 && poly.length; k++) {
      const inner = [],
        outer = [],
        axis = k < 2 ? 'x' : 'y',
        sign = k % 2 ? -1 : 1;
      for (let j = 0; j < poly.length; j++) {
        const a = poly[j],
          b = poly[(j + 1) % poly.length];
        const l = sign * (a[axis] - stair[k]),
          h = sign * (b[axis] - stair[k]);
        if (l >= 0) inner.push(a);
        if (l <= 0) outer.push(a);
        if (l * h < 0) {
          const u = a.add(b.sub(a).scale(l / (l - h)));
          inner.push(u);
          outer.push(u);
        }
      }
      for (let j = 1; j + 1 < outer.length; j++) tri(outer[0], outer[j], outer[j + 1], m);
      poly = inner;
    }
    return;
  }
  if ((q.x - p.x) * (t.y - p.y) < (q.y - p.y) * (t.x - p.x)) quad(p, t, r, q, m);
  else quad(p, q, r, t, m);
}
function patch(a, b, d, e, h, m) {
  top(point(d, a, h), point(e, a, h), point(e, b, h), point(d, b, h), m);
}
function gutter(y, s, w) {
  const p = point(s * (w - 0.32), y, 0.007);
  place(p, X, () => {
    B(-0.23, -0.312, -0.035, 0.23, 0.312, 0.008, charcoal);
    for (let i = -4; i <= 4; i++) B(-0.201, i * 0.064 - 0.014, 0.007, 0.201, i * 0.064 + 0.014, 0.018, lead);
    B(-0.019, -0.294, 0.01, 0.019, 0.294, 0.019, zinc);
  });
  const q = point(s * 1.31, y + 2, 0.009);
  pole(q.x, q.y, q.z - 0.024, q.z + 0.006, 0.381, charcoal, 24);
  pole(q.x, q.y, q.z + 0.006, q.z + 0.012, 0.344, steel, 24);
  for (let i = -3; i <= 3; i++)
    B(q.x - 0.202, q.y + i * 0.063, q.z + 0.012, q.x + 0.202, q.y + i * 0.063 + 0.018, q.z + 0.018, lead);
}
// Each shallow puddle has a scalloped edge. It uses the same planar
// reflection pass as the rest of the city, including reflected LED artwork.
function pool(y, d, w, l, k) {
  const c = point(d, y, 0.006);
  const at = (i) => {
    const a = (Math.PI * i) / 9,
      r = 1 + 0.13 * Math.sin(5 * a + k) + 0.24 * Math.sin(3 * a + k * 0.7);
    return point(d + w * r * Math.cos(a), y + l * r * Math.sin(a), 0.006);
  };
  for (let i = 0; i < 18; i++) quad(c, at(i), at(i + 1), c, wet);
}
function carriageway() {
  let n = 0;
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i],
      count = Math.ceil((b - a) / 3.46);
    if (bloorGap((a + b) / 2)) continue;
    group('Yonge St / carriageway ' + a + ' to ' + b);
    for (let j = 0; j < count; j++, n++) {
      const l = a + ((b - a) * j) / count,
        r = a + ((b - a) * (j + 1)) / count,
        y = (l + r) / 2;
      const [, w, lanes] = profile(y),
        [, wa] = profile(l),
        [, wb] = profile(r);
      const jct = intersections.find((q) => Math.abs(q.y - y) < Math.max(2, ...q.arms.map((o) => o.r)) + 5.38);
      top(point(-wa - 0.13, l), point(wa + 0.13, l), point(wb + 0.13, r), point(-wb - 0.13, r), road);
      if (jct) continue;
      const cycle = y > 527.6;
      const turn = cycle && lanes === 3;
      const divider = turn ? 1.38 : 0;
      for (const s of pair) {
        const u = divider + s * 0.085;
        patch(l, r, u - 0.041, u + 0.041, 0.008, yellow);
        const arm = cycle ? w - 1.82 : w - 3.16;
        if (cycle) {
          patch(l, r, s * arm, s * (arm + 0.107), 0.009, paint);
          if (n % 2 === 0) {
            const da = s * (arm - 0.34),
              db = s * (arm - 0.095);
            patch(l + 0.13, r - 0.13, da, db, 0.044, dark);
            const edge = [point(da, l + 0.13), point(db, l + 0.13), point(db, r - 0.13), point(da, r - 0.13)];
            if (s < 0) edge.reverse();
            for (let j = 0; j < 4; j++) {
              const a = edge[j],
                b = edge[(j + 1) % 4];
              quad(a, b, b.add(v(0, 0, 0.044)), a.add(v(0, 0, 0.044)), curb);
            }
            const p = point(s * (arm - 0.217), y, 0.019);
            pole(p.x, p.y, p.z, p.z + 0.068, 0.143, lead, 8);
            pole(p.x, p.y, p.z + 0.063, p.z + 0.824, 0.041, paint, 8);
            for (const h of [0.51, 0.69]) pole(p.x, p.y, p.z + h, p.z + h + 0.066, 0.043, ash, 8);
          }
          if (n % 13 === 4) cycleStamp(point(s * (w - 0.84), y, 0.018), Y.scale(s));
          if (turn && n % 2 === 0) patch(l + 0.1, r - 0.07, -1.48, -1.37, 0.01, paint);
        } else if (n % 3 !== 1 && !(s === 1 && y > -562 && y < -413))
          patch(l, r, s * arm, s * (arm + 0.104), 0.01, paint);
        if (n % 12 === (s < 0 ? 1 : 7) && r - l > 2.72) gutter(y, s, w);
        if (n % 6 === (s < 0 ? 2 : 5)) pool(y, s * (w - 0.62), 0.29, 1.21, n);
      }
      if (n % 9 === 1) {
        const d = n % 2 === 0 ? 1.6 : -3.7;
        patch(l + 0.09, r - 0.22, d, d + 2.1, 0.003, tarmac);
        southStrip(point(d, l + 0.09, 0.005), point(d + 0.07, r - 0.22, 0.005), 0.042, seal);
      }
      if (n % 13 === 8) pool(y, -1.36, 0.72, 1.65, n);
    }
  }
}
// Follow the entire kerb between successive side streets. Parameterise
// the returns separately at every depth so angled approaches cut the
// sidewalk instead of being drawn over it. Bed plates extend behind houses.
function pavement(s) {
  const edge = intersections.flatMap((j) => j.arms.filter((a) => a.s === s).map((a) => ({ j, a }))).reverse();
  const limits = [{ y: -1528 }, ...edge, { y: 2164 }];
  function bound(o, d, sign) {
    if (!o.j) return o.y;
    const { j, a } = o;
    const radius = a.r > 5 ? 2.28 : 1.49;
    const curve = d < radius ? radius - Math.sqrt(Math.max(0, radius ** 2 - (radius - d) ** 2)) : 0;
    return armY(j, a, (j.w + Math.min(d, a.length - j.w)) * s) + sign * (a.r + curve);
  }
  for (let k = 1; k < limits.length; k++) {
    const low = limits[k - 1],
      high = limits[k];
    const a = bound(low, 0, 1),
      b = bound(high, 0, -1);
    group('Yonge St / ' + (s < 0 ? 'west' : 'east') + ' walk ' + a.toFixed(1));
    const count = Math.ceil((b - a) / 1.59);
    const p = (i, d, z) => {
      const t = i / count;
      const y = bound(low, d, 1) * (1 - t) + bound(high, d, -1) * t;
      const [c, w] = profile(y);
      return v(c + s * (w + d), y, rise(y) + z);
    };
    const flat = (i, j, u, t, h, m) => top(p(i, u, h), p(i, t, h), p(j, t, h), p(j, u, h), m);
    for (let i = 0; i < count; i++) {
      const y = a + ((b - a) * (i + 0.5)) / count;
      const lip = i < 2 || i >= count - 2 ? 0.104 : 0.19;
      if (!bloorGap(y)) {
        const end = i + 1,
          z = lip - 0.008;
        const u = p(i, 0, 0.049),
          t = p(end, 0, 0.049);
        const wall = [u, t, p(end, 0, lip), p(i, 0, lip)];
        quad(...(s < 0 ? wall : wall.reverse()), curb);
        flat(i, end, 0, 0.215, lip, curb);
        flat(i, end, 0.21, 4.63, 0.164, dark);
        flat(i + 0.004, end - 0.004, 0.222, 1.06, lip === 0.19 ? 0.189 : 0.181, y > 645 ? paver : slab[(i + k) % 4]);
        for (const [d, f] of [
          [1.07, 2.82],
          [2.831, 4.63],
        ])
          flat(i + 0.004, end - 0.004, d, f, 0.19, slab[(i * 7 + k) % 5]);
        if (i === 1 || i === count - 2) {
          flat(i + 0.03, end - 0.03, 0.243, 0.856, 0.185, red);
          for (let h = 0; h < 5; h++) flat(i + 0.077 + h * 0.17, i + 0.101 + h * 0.17, 0.273, 0.827, 0.192, orange);
        }
      }
      if (i % 3 === 0) {
        for (const [d, f] of [
          [4.61, 12],
          [12, 31],
          [31, 72],
          [72, 119],
          [119, 196],
        ]) {
          // Bloor has its own crowned asphalt, footways and side arms. These
          // plates span three bays and run up to 196 m behind the Yonge kerb.
          // Keep both ends below the finished paving across that whole block.
          const j = Math.min(count, i + 3);
          const below =
            p(i, d, 0).y < 714 && p(j, d, 0).y > 540 && (d >= 12 || (p(i, d, 0).y < 646 && p(j, d, 0).y > 607));
          flat(i, j, d, f, below ? 0.029 : 0.18, base);
        }
      }
    }
  }
}
// Ground under the radial lanes and behind the far kerb returns.
function foundation() {
  for (let y = -1528; y < 2164; y += 16) {
    if ((y + 1528) % 160 === 0) group('Yonge St / subgrade ' + y);
    const h = (y) => rise(y) - 0.072;
    for (let x = 1316; x < 1800; x += 34) {
      // The westernmost flat sheet extends under Bay. Reuse the rotated
      // garage cut at 56 Wellesley, including the ground beneath the ramp.
      if (x === 1316 && y === 72) stationBase(x, y, x + 34, y + 16, h(y), base);
      else top(v(x, y, h(y)), v(x + 34, y, h(y)), v(x + 34, y + 16, h(y + 16)), v(x, y + 16, h(y + 16)), base);
    }
  }
}
// 506 Carlton and 505 Dundas, including the departing easterly curves.
// The two rail heads are 1.495 m apart, with a dark flangeway on the inside.
function approach(j, a) {
  const { x, w, y } = j,
    { s, r, length, name } = a;
  const track = y === -402.48 || y === -988.73;
  const pedestrian = name === 'Gould St',
    closed = y === -1443.39;
  const p = (d, o, z = 0) => {
    const t = armY(j, a, d * s) + o;
    // Join the higher context pavement over the last eight metres. The
    // projected road network starts under this shoulder, avoiding an
    // exposed vertical lip at the change of tessellation.
    const shoulder = .136 * Math.min(1,Math.max(0,(d-length+8)/8));
    return v(x + s * d, t, roadHeight(t) + shoulder + z);
  };
  const span = (d, e, b, t, z, m) => top(p(d, b, z), p(e, b, z), p(e, t, z), p(d, t, z), m);
  for (let d = 0; d < length; d += 2) {
    const e = Math.min(d + 2, length);
    if (e > w - 0.3) {
      span(d, e, -r - 0.48, r + 0.48, -0.003, pedestrian ? paver : tarmac);
      for (const k of pair) {
        span(d, e, k * r, k * (r + 0.18), 0.131, curb);
        quad(p(d, k * r), p(e, k * r), p(e, k * r, 0.132), p(d, k * r, 0.132), dark);
        span(d, e, k * (r + 0.18), k * (r + (r > 4 ? 2.91 : 1.97)), 0.129, slab[(d / 2 + 2) % 5]);
      }
    }
    if (d > w + 4 && !pedestrian && !closed && r > 3.25) span(d, e, -0.057, 0.057, 0.006, yellow);
    if (track || closed) {
      for (const k of pair) {
        const u = k * 1.612;
        for (const h of pair) {
          const b = u + 0.7475 * h;
          span(d, e, b - 0.102, b + 0.102, 0.014, lead);
          span(d, e, b - 0.036, b + 0.036, 0.019, zinc);
          span(d, e, b - 0.061 * h, b - 0.095 * h, 0.018, charcoal);
        }
        if (!closed) {
          rod(p(d, u, 5.69), p(e, u, 5.69), 0.013, lead, 5);
          if (d % 28 === 14) {
            const poleAt = p(d, k * (r + 1.16), 0);
            pole(poleAt.x, poleAt.y, poleAt.z, poleAt.z + 7.64, 0.099, steel, 9);
            const root = p(d, k * (r + 1.16), 6.91);
            rod(root, p(d, 0, 5.69), 0.016, lead, 5);
            rod(p(d, u, 5.69), p(d, u, 5.97), 0.024, zinc, 7);
          }
        }
      }
    }
  }
  // Close the asymmetric joint between a cross-section taken parallel
  // to Yonge and the perpendicular cap of a mapped centre line.
  if (!closed && !pedestrian) {
    const taper = Math.min(8,1.58 + 5 * Math.abs((armY(j,a,s*length)-armY(j,a,s*(length-4)))/4));
    span(length-.014,length+taper,-r+.07,r-.07,-.002,tarmac);
    for(const k of pair){
      span(length-.024,length+taper,k*(r-.02),k*(r+.183),.118,curb);
      span(length-.024,length+taper,k*(r+.18),k*(r+1.96),.093,slab[2]);
    }
    for(let d=14.4+(Math.abs(Math.round(y))%7);d<length-4;d+=23.6){
      const side=Math.sin(d+y)>0?-1:1;
      const g=side*(r-.36);
      span(d-.42,d+.42,g-.241,g+.241,.009,charcoal);
      for(let i=-4;i<=4;i++)span(d+i*.086-.014,d+i*.086+.016,g-.21,g+.21,.017,lead);
      span(d-1.31,d-.73,g-.22,g+.1,.001,seal);
      const q=p(d+3.21,side*r*.49,.005);
      pole(q.x,q.y,q.z-.02,q.z+.009,.302,lead,22);
      pole(q.x,q.y,q.z+.009,q.z+.015,.261,steel,22);
      for(let i=-2;i<=2;i++)B(q.x-.166,q.y+i*.077-.012,q.z+.014,q.x+.166,q.y+i*.077+.012,q.z+.019,charcoal);
    }
    for (const k of pair) {
      for(let d=10.02;d<length;d+=2.01){
        span(d,d+.024,k*(r+.17),k*(r+(r>4?2.91:1.96)),.132,dark);
        span(d,d+1.927,k*(r-.22),k*(r-.014),.002,seal);
      }
    }
  }
  if (name === 'Wellesley St E') {
    // Film 25, 1217 s. The westbound bicycle and two chevrons are painted
    // in the shared traffic lane, just south of the double row of pavers.
    const worn = new M(0xb2afaa, 0.0219);
    for (let d = 12; d < length - 4; d += 6) {
      for (const k of pair) span(d, d + 2.63, k * 2.78, k * 2.87, 0.002, paint);
      span(d, d + 5.99, r - 0.19, r - 0.14, 0.003, seal);
      span(d + 0.15, d + 2.34, r - 0.32, r - 0.26, 0.004, dark);
    }
    for (const d of [19.2, 34.3, 65.2, 94.7]) {
      const pt = (u, t) => p(d - u, r - 1.07 - t, 0.01);
      let i = 0;
      function mark(a, b, c, e, w = 0.063) {
        const chipped = (++i + Math.floor(d)) % 5 === 0;
        const l = chipped ? 0.73 : 1;
        southStrip(pt(a, b), pt(a + (c - a) * l, b + (e - b) * l), w, chipped ? worn : paint);
      }
      for (const k of pair) {
        for (const u of [1.28, 1.74]) {
          mark(u, 0, u - 0.16, k * 0.25, 0.105);
          mark(u - 0.18, k * 0.28, u - 0.33, k * 0.52, 0.105);
        }
        const wheel = (t) => [k * 0.54 + 0.3 * Math.cos(t * Math.PI / 8), 0.265 * Math.sin(t * Math.PI / 8)];
        for (let j = 0; j < 16; j++) mark(...wheel(j), ...wheel(j + 1));
      }
      mark(-0.54, 0, -0.29, 0.28);
      mark(-0.54, 0, -0.06, -0.066);
      mark(-0.06, -0.066, -0.29, 0.28);
      mark(-0.29, 0.28, 0.306, 0.28);
      mark(0.306, 0.28, -0.06, -0.066);
      mark(0.54, 0, 0.22, 0.393);
      mark(0.21, 0.393, 0.42, 0.393);
      mark(-0.43, 0.32, -0.185, 0.32);
    }
  }
  if (closed) {
    // Ontario Line construction. Maintain a continuous pedestrian corridor
    // along each edge and through Yonge, beside the fenced excavation.
    for (const k of pair) {
      for (let d = 12; d < length - 1; d += 2.42) {
        const q = p(d, k * 4.16);
        B(q.x - 1.21, q.y - 0.083, 0.08, q.x + 1.21, q.y + 0.083, 2.51, steel);
        B(q.x - 1.19, q.y - 0.098, 0.19, q.x + 1.19, q.y + 0.098, 2.43, new M(0x292a31, 0.022));
        B(q.x - 1.2, q.y - 0.126, 2.51, q.x + 1.2, q.y + 0.126, 2.61, lead);
        if (d < 15 || (d > 39 && d < 42))
          place(v(q.x, q.y + k * 0.108, 1.34), X.scale(-k), () =>
            inscription('ONTARIO LINE', -1, -0.018, 0, 2, 0.191, paint),
          );
      }
      for (let i = 0; i < 3; i++) {
        const q = p(10.3, k * (1.61 + i * 1.37));
        pole(q.x, q.y, 0.068, 0.16, 0.301, charcoal);
        for (let f = 0; f < 6; f++)
          pole(q.x, q.y, 0.16 + f * 0.153, 0.313 + f * 0.153, 0.197, f % 2 ? orange : charcoal);
      }
    }
    const q = p(12.21, 0);
    B(q.x - 0.128, q.y - 4.16, 0.066, q.x + 0.128, q.y + 4.16, 2.58, steel);
    for (const k of pair) {
      pole(q.x - s * 0.34, q.y + 2 * k, 0.08, 1.83, 0.038, zinc);
      rod(v(q.x - s * 0.31, q.y + 2 * k, 1.42), v(q.x - s * 0.38, q.y + 2 * k, 1.42), 0.354, red, 20);
      B(q.x - s * 0.395, q.y + 2 * k - 0.273, 1.357, q.x - s * 0.382, q.y + 2 * k + 0.273, 1.48, paint);
    }
  }
  if (pedestrian) {
    for (let k = -3; k <= 3; k++) {
      const q = p(11.7, k * 1.242);
      pole(q.x, q.y, 0.067, 0.88, 0.085, steel);
      pole(q.x, q.y, 0.731, 0.816, 0.088, paint);
    }
  }
  if (r > 2.98) {
    for (let t = -r + 0.12; t < r - 0.33; t += 0.85) span(w + 0.22, w + 2.91, t, t + 0.378, 0.019, paint);
    if (j.lights) span(w + 4.01, w + 4.39, s < 0 ? 0.12 : -r, s < 0 ? r : -0.12, 0.012, paint);
  }
}
function crossing(j) {
  const { x, y, w, arms, lights } = j;
  group(
    'Yonge St / ' +
      (arms
        .map((a) => a.name)
        .filter(Boolean)
        .join(' & ') || 'crossing ' + y),
  );
  for (const a of arms) approach(j, a);
  if (!lights) return;
  for (const s of pair) {
    const t = (d, k) => {
      const arm = arms.find((a) => d * a.s > 0);
      const offset = arm ? armY(j, arm, d) : y;
      const b = offset + s * ((arm?.r ?? arms[0]?.r ?? 0) + k);
      return v(x + d, b, roadHeight(b) + 0.025);
    };
    for (let i = -w + 0.16; i < w - 0.33; i += 0.84)
      top(t(i, 0.26), t(i + 0.374, 0.26), t(i + 0.374, 2.96), t(i, 2.96), paint);
    top(t(-s * 0.12, 4.11), t(-s * w, 4.11), t(-s * w, 4.51), t(-s * 0.12, 4.51), paint);
    const side = arms.find((a) => a.s === s);
    if (y > 600 && side) {
      const q = side.r + 4.25;
      for (let k = -q; k < q; k += 0.91) patch(y + k, y + k + 0.781, s * (w - 1.57), s * (w - 0.19), 0.012, green);
    }
    if (y === -988.73) {
      for (let i = -6; i < 6; i++) {
        const p = (t) => point(t, y + s * t, 0.033);
        southStrip(p(i), p(i + 0.47), 0.183, paint);
      }
    }
    if ([931.23, 1246.63, 447.47, -402.48, -667.38, 11.04, -1251.46].includes(y)) {
      const q = y - s * (Math.max(3, ...arms.map((a) => a.r)) + 12.5);
      const mark = (d, k) => point(s * (1.65 + d), q + s * k, 0.02);
      southStrip(mark(0, -1.63), mark(0, 1.01), 0.178, paint);
      for (const h of pair) southStrip(mark(h * 0.39, 0.34), mark(0, 1.09), 0.14, paint);
      if (arms.length === 2) {
        southStrip(mark(0, -0.42), mark(-0.85, -0.29), 0.148, paint);
        for (const h of pair) southStrip(mark(-0.58, -0.29 + 0.29 * h), mark(-0.93, -0.29), 0.128, paint);
      }
    }
  }
}
function staticFleet() {
  group('Yonge St / side street parking');
  for (const [x, y, s, paint, k] of parked) {
    place(v(x, y, roadHeight(y) - 0.003), v(s, s * k).unit(), () => {
      car(0, 0, paint, true);
      scene.obstacles.pop();
    });
  }
  // Leave the moving streetcar fleet's joint range unchanged.
  for (const [x, y, k, line] of trams) {
    const first = scene.v.length,
      previous = scene.joint;
    scene.joint = 1;
    scene.carltonRun = line === 506;
    scene.dundasRun = line === 505;
    scene.stopped = true;
    try {
      tram();
    } finally {
      scene.stopped = scene.dundasRun = scene.carltonRun = false;
      scene.joint = previous;
    }
    scene.obstacles.pop();
    const along = v(-1, -k).unit(),
      side = v(-along.y, along.x);
    for (let i = first; i < scene.v.length; i++) {
      const q = scene.v[i],
        p = q.p,
        n = q.n;
      q.p = v(x, y, 0.081 + p.z)
        .add(along.scale(p.x - noseX))
        .add(side.scale(p.y - centreY));
      q.n = along
        .scale(n.x)
        .add(side.scale(n.y))
        .add(v(0, 0, n.z));
      q.joint = 0;
    }
  }
}
export function yongeRoad() {
  staticFleet();
  foundation();
  carriageway();
  for (const s of pair) pavement(s);
  intersections.forEach(crossing);
  group('College Station / Stage 4 east footway protection');
  for (const [i, [x, y]] of protection.entries()) {
    place(v(x, y, 0.065), v(-0.0201, 1).unit(), () => {
      B(-1.202, -0.274, 0, 1.202, 0.274, 0.231, curb);
      B(-1.202, -0.091, 0.214, 1.202, 0.091, 0.915, curb);
      for (const s of pair) {
        const end = (k) => v(k, s * 0.274, 0.229);
        const neck = (k) => v(k, s * 0.091, 0.532);
        const pts = [end(-1.201), end(1.201), neck(1.201), neck(-1.201)];
        quad(...(s < 0 ? pts : pts.reverse()), curb);
        const a = v(s * 1.2, -0.273, 0.228),
          b = v(s * 1.2, 0.273, 0.228),
          c = v(s * 1.2, 0.091, 0.53),
          d = v(s * 1.2, -0.091, 0.53);
        quad(...(s > 0 ? [a, b, c, d] : [d, c, b, a]), dark);
      }
      if (i % 3 === 0) B(-0.208, -0.114, 0.766, 0.208, 0.114, 0.884, orange);
    });
    southStrip(point(3.664, y - 1.144, 0.014), point(6.124, y + 1.153, 0.014), 0.098, yellow);
    if (!i || i === protection.length - 1) {
      pole(x, y, 0.962, 2.032, 0.038, lead, 6);
      B(x - 0.29, y - 0.051, 1.416, x + 0.29, y + 0.063, 2.08, orange);
      for (let k = 0; k < 3; k++)
        southStrip(
          v(x - 0.26, y - 0.069, 1.49 + k * 0.168),
          v(x + 0.26, y - 0.069, 1.676 + k * 0.168),
          0.091,
          charcoal,
        );
    }
  }
  // Satin wetting over the bowed granite slab. Each strip follows its
  // own grade so the horizontal reflection stays close to the stone.
  group('Sankofa Square / rain film');
  const film = new M(0x778995, -11.28);
  for (let i = 0; i < 50; i++) {
    const x = 1590 + i * 1.6;
    const pt = (u, j) => {
      const edge = plazaEdge(u);
      const y = j < 22 ? -1050.88 + ((edge - 9 + 1050.88) * j) / 22 : edge - 9 + (j - 22) * 1.5;
      return v(u, y, plazaFloor(u, y) + 0.011);
    };
    for (let j = 0; j < 28; j++) {
      if (j > 23 && (i + 2 * j) % 5 === 0) continue;
      quad(pt(x, j), pt(x + 1.6, j), pt(x + 1.6, j + 1), pt(x, j + 1), film);
    }
  }
  // Broken rainwater patches at the low gutter by Yonge–Dundas.
  group('Yonge St / Sankofa crossing and apron drainage');
  for (const [y, x, w, l] of [
    [-1012, 4.83, 0.91, 3.741],
    [-1007, -4.94, 0.89, 4.496],
    [-998.92, 3.29, 1.32, 2.87],
    [-982.43, 1.89, 1.15, 2.25],
    [-1036, 2.69, 2.01, 4.23],
    [-410, -2.13, 1.74, 3.92],
    [-682, 4.91, 0.85, 4.98],
  ]) {
    pool(y, x, w, l, y);
  }
  group('Yonge St / signals and street blades');
  for (const [x, y, s, t, label, lights] of masts)
    southMast(v(x, y), s === t ? X.scale(s) : Y.scale(s), label.toUpperCase(), lights, true, rise(y));
  group('Yonge St / fixtures, tree guards and TTC shelters');
  for (const [x, y, s, k, extra] of sites) {
    const q = v(x, y, rise(y) + 0.19),
      axis = Y.scale(-s);
    if (k === 'bicycle_parking') postAndRing(q, axis);
    else if (k === 'waste_basket') streetBin(q, axis);
    else if (k === 'plug') hydrant(x, y, s > 0 ? -Math.PI / 2 : Math.PI / 2, true, q.z);
    else
      place(q, axis, () => {
        if (k === 'shelter' || k === 'ttc') transit(k === 'shelter');
        else if (k === 'bench') seat();
        else if (k === 'tree') {
          B(-0.87, -0.61, -0.07, 0.87, 0.61, 0.017, new M(0x43372c, 0.0218));
          for (const h of pair) {
            B(-0.89, h * 0.596, 0, 0.89, h * 0.652, 0.049, lead);
            for (let i = -9; i <= 9; i++)
              B(
                i * 0.088 - 0.019,
                h * (Math.abs(i) < 3 ? 0.241 : 0.004),
                0.014,
                i * 0.088 + 0.019,
                h * 0.59,
                0.032,
                charcoal,
              );
          }
        } else if (k === 'light') light(extra);
        else mail(k === 'post_box');
      });
  }
}
export function yongeTrees(g) {
  northTrees(g);
  mcGillTrees(g);
  collegeTrees(g);
  backTrees(g);
  for (const [x, y, , k, info] of sites) {
    if (k !== 'tree') continue;
    const [code, d, id] = info,
      f = Math.min(0.96, Math.max(0.22, d / 46));
    g.placements.push(
      new Tree(
        code.startsWith('HL') ? 7 : code.startsWith('M') ? 0 : 3,
        v(x, y, rise(y) + 0.192),
        Number(id) % 6.23,
        f,
        f ** 0.64,
        55,
        true,
      ),
    );
  }
}
