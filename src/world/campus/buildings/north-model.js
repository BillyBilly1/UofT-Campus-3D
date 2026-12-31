import {ShapeUtils,Vector2} from 'three';
import { V, duplicate } from '../../../engine/geometry/math.js';
import {
  pavement, laneSection as section,
  courtSteps,stairRun,
  wilsonDoors,
  wilsonPaths,
  road,
  buff,
  quadstone,
  stone as _stone,
  brick,
  sidneybank,
  slab,
  legacy,
  serviceSteps,
} from '../../../simulation/campus/north-walk.js';
import { mask as roadMask, outside as outsideRoads } from '../streets/axis/joins.js';
import { quad } from '../core/geometry.js';
import { M, group, block } from '../../../engine/geometry/context.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { Dice } from './design.js';
import { paths as _paths } from '../../../simulation/campus/north-routes.js';
import { smithBuild } from './north-smith.js';
import { collegeBuild } from './north-college.js';
import { residenceBuild } from './north-residence.js';
import { gardensBuild, gardensPlant } from '../landscape/north-gardens.js';
import { serviceBuild } from './north-service.js';

export class Panel {
  constructor(q) {
    this.l = 1e5;
    this.r = -1e5;
    this.b = 1e5;
    this.t = -1e5;
    this.outline = q;
    {
      for (let p of this.outline) {
        this.l = Math.min(this.l, p.x);
        this.r = Math.max(this.r, p.x);
        this.b = Math.min(this.b, p.y);
        this.t = Math.max(this.t, p.y);
      }
    }
  }
  touches(rhs) {
    return this.l < rhs.r && this.r > rhs.l && this.b < rhs.t && this.t > rhs.b;
  }
}

export function pavingSide(a, b, p) {
  return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
}

// Convex clipping against each side produces disjoint exterior polygons.
export function outside(p, mask, result) {
  for (let i = 0; i < mask.outline.length && p.length >= 3; ++i) {
    let a = mask.outline[i].clone(),
      b = mask.outline[((i + 1) >>> 0) % mask.outline.length].clone();
    let inValue = [],
      out = [];
    let u = p[p.length - 1].clone();
    let s = pavingSide(a.clone(), b.clone(), u.clone());
    for (let v of p) {
      let t = pavingSide(a.clone(), b.clone(), v.clone());
      if (Math.trunc(s > 0) != Math.trunc(t > 0)) {
        let q = u.add(v.sub(u).scale(s / (s - t)));
        inValue.push(q);
        out.push(q);
      }
      if (t > 0) {
        inValue.push(v);
      } else {
        out.push(v);
      }
      u = v;
      s = t;
    }
    if (out.length >= 3) {
      result.push(out);
    }
    p = inValue;
  }
}

// A yard can climb above a sloping lane even when it sits below the
// crown. Cut its turf and banks to the same mitred sections as the lane.
export const serviceLanes = _paths.filter(s => s.kind === road).map(s => roadMask([
  section(s, 0, -s.radius), section(s, 1, -s.radius),
  section(s, 1, s.radius), section(s, 0, s.radius),
]));

export function lay(s, laid, rng) {
  let width = s.radius * 2;
  let pos = (step, across) => section(s, step, across);
  let patch = (u, v, a, b) => {
    return [pos(u, a), pos(v, a), pos(v, b), pos(u, b)];
  };
  let shape = patch(0, 1, -s.radius, s.radius);
  let bounds = new Panel(duplicate(shape));
  let cuts = [];
  for (let panel of laid) {
    if (panel.touches(bounds)) {
      let skip = false;
      for (let i = 0; i < 4; ++i) {
        let a = panel.outline[i].clone(),
          b = panel.outline[(i + 1) % 4].clone();
        let far = -1e5;
        for (let q of shape) {
          far = Math.max(far, pavingSide(a.clone(), b.clone(), q.clone()));
        }
        if (far < 0.00004) {
          skip = true;
          break;
        }
      }
      if (!skip) {
        cuts.push(panel);
      }
    }
  }
  let put = (p, dz, material) => {
    let bits = [p],
      next = [];
    for (let panel of cuts) {
      for (let bit of bits) {
        outside(bit, panel, next);
      }
      [bits, next] = [next, bits];
      next.length = 0;
    }
    for (let bit of bits) {
      for (let a of bit) {
        a.z = pavement(s, a.x, a.y) + dz;
      }
      if (
        bit.length == 4 &&
        pavingSide(bit[0].clone(), bit[1].clone(), bit[2].clone()) > 1e-6 &&
        pavingSide(bit[0].clone(), bit[2].clone(), bit[3].clone()) > 1e-6
      ) {
        quad(bit[0].clone(), bit[1].clone(), bit[2].clone(), bit[3].clone(), duplicate(material));
      } else {
        for (let k = 2; k < bit.length; ++k) {
          if (pavingSide(bit[0].clone(), bit[k - 1].clone(), bit[k].clone()) > 0.000005) {
            quad(bit[0].clone(), bit[k - 1].clone(), bit[k].clone(), bit[k].clone(), duplicate(material));
          }
        }
      }
    }
  };
  let length = Math.hypot(s.u - s.x, s.v - s.y);
  let isRoad = s.kind == road;
  put(
    duplicate(shape),
    isRoad ? 0 : -0.005,
    isRoad ? new M(rng.tint(0x686765, 0.044), 0.0213) : new M(0x645f56, 0.0216),
  );
  for (let side of [-1, 1]) {
    let a = pos(side > 0 ? 0 : 1, side * s.radius),
      b = pos(side > 0 ? 1 : 0, side * s.radius);
    a.z = pavement(s, a.x, a.y) - 0.004;
    b.z = pavement(s, b.x, b.y) - 0.004;
    quad(a.clone(), b.clone(), b.sub(Z.scale(0.24)), a.sub(Z.scale(0.24)), new M(0x81786b, 0.0216));
  }
  let hue =
    s.kind == buff
      ? 0xb9a992
      : s.kind == quadstone
        ? 0xa99c86
        : s.kind == _stone
          ? 0xaaa190
          : s.kind == brick
            ? 0xa18069
            : s.kind == sidneybank
              ? 0x9f9583
              : 0xb9aea0;
  let kerb = isRoad ? 0.17 : s.kind == slab ? 0.095 : 0.132;
  let cols = isRoad
    ? 1
    : Math.max(
        1,
        Math.trunc(
          Math.round(
            (width - 2 * kerb) / (s.kind == slab ? 1.46 : s.kind == brick ? 0.221 : s.kind == buff ? 0.372 : 0.454),
          ),
        ),
      );
  for (let col = -1; col <= cols; ++col) {
    let border = col < 0 || col == cols;
    if (!border && isRoad) {
      continue;
    }
    let stride = (width - 2 * kerb) / cols;
    let a = col < 0 ? -s.radius : -s.radius + kerb + stride * col;
    let b = col == cols ? s.radius : a + (border ? kerb : stride);
    let pitch = border ? 1.185 : s.kind == brick ? 0.405 : s.kind == slab ? 1.59 : s.kind == buff ? 0.611 : 0.704;
    // Retain the original five curb joints on the shortened Classic apron.
    let count = s.x===158.461 ? 5 : Math.max(1, Math.trunc(Math.round(length / pitch)));
    let alternate = !border && s.kind != slab && col % 2 != 0 && count > 1;
    let gap = s.kind == brick ? 0.0042 : 0.0038;
    for (let j = 0; j < count + Math.trunc(alternate); j++) {
      let l = Math.max(0, (j - (alternate ? 0.5 : 0)) / count) + gap / length;
      let h = Math.min(1, (j + 1 - (alternate ? 0.5 : 0)) / count) - gap / length;
      if (h <= l) {
        continue;
      }
      let z = border ? (isRoad ? 0.022 : 0.0035) : rng.sample(-0.0007, 0.0007);
      let mat = new M(
        rng.tint(border ? 0xb3a695 : hue, border ? 0.059 : s.kind == slab ? 0.041 : 0.084),
        border ? 0.0216 : s.kind == brick ? 0.0215 : s.kind == slab ? 0.0214 : 0.0216,
      );
      put(patch(l, h, a + gap, b - gap), z, mat);
      if (!border) {
        continue;
      }
      let u = pos(l, col < 0 ? a + gap : b - gap),
        v = pos(h, col < 0 ? a + gap : b - gap);
      u.z = pavement(s, u.x, u.y) + z;
      v.z = pavement(s, v.x, v.y) + z;
      if (col < 0) {
        [u, v] = [v, u];
      }
      quad(u.clone(), v.clone(), v.sub(Z.scale(0.027)), u.sub(Z.scale(0.027)), new M(0x998e7b, 0.0216));
    }
  }
  laid.push(bounds);
}

export function northPavingBuild() {
  group('Campus walks / clipped joints, curb courses and stone paths');
  let r = new Dice(1882703);
  let surfaces = [];
  for (let line of _paths.concat(wilsonPaths)) {
    if (line.kind != legacy && line.kind != serviceSteps) {
      lay(line, surfaces, r);
    }
  }
}

export function yard(x0, y0, x1, y1, za, zb, color) {
  let leaf = new M(color, 0.0217);
  let a = new V(x0, y0, za),
    b = new V(x1, y0, zb),
    c = new V(x1, y1, zb),
    d = new V(x0, y1, za);
  outsideRoads([a, b, c, d], duplicate(leaf), serviceLanes);
  for (let p of [
    [a, b],
    [b, c],
    [c, d],
    [d, a],
  ]) {
    let l = p[0].clone(),
      r = p[1].clone(),
      lo = l.clone(),
      hi = r.clone();
    lo.z = hi.z = Math.min(-0.17, Math.min(za, zb) - 0.073);
    outsideRoads([l, lo, hi, r], new M(0x504737, 0.0216), serviceLanes);
  }
}

// Erindale Walk runs between the Ferguson forecourt and the south gate.
// Follow the surveyed beds and the 2025 Toronto leaf-on image at the gate.
// Clip to the rendered mitres, not the straight street axis.
function erindaleEdges() {
  // End exactly at the first landing, short of the brick path on the east.
  yard(542.065, 78.04, 544.069, 89.941, .141, .141, 0x536632);
  const cuts = _paths.filter(s => Math.min(s.x,s.u)<558 && Math.max(s.x,s.u)>532 &&
      Math.min(s.y,s.v)<11 && Math.max(s.y,s.v)>-21)
    .map(s => roadMask([section(s,0,-s.radius),section(s,1,-s.radius),
      section(s,1,s.radius),section(s,0,s.radius)]));
  const edge=(p,z,m)=>{
    const xyz=p.map(([x,y])=>new V(x,y,z));
    for(const [i,j,k]of ShapeUtils.triangulateShape(p.map(([x,y])=>new Vector2(x,y)),[]))
      outsideRoads([xyz[i],xyz[j],xyz[k],xyz[k]],m,cuts);
  };
  const garden=new M(0x536937,.0217),pavers=new M(0x968e82,.0216);
  // The south elevation continues 14.698 m east of the last Daniel
  // courtyard slab. Turn the bed along it up to the brick foundation.
  // The slanted south edge is cut by the actual Erindale walk above.
  edge([[529.41,-4.4],[555.07,-4.4],[555.07,-.6415],[554.86,1.2],
    [554.86,10.067],[544.108,10.067],[544.108,-2.014],[529.41,-2.014]],.13,garden);
  // The low planter and the south wall at 549.006 are existing boundaries.
  edge([[533.72,-15.814],[542.316,-16.2516],[542.187,-8.12],[533.72,-8.12]],.132,garden);
  edge([[542.316,-16.2516],[544.2864,-16.2483],[548.6143,-14.3982],
    [548.6143,-7.975],[542.187,-8.12]],.147,pavers);
  edge([[548.6143,-14.3982],[549.0063,-14.3886],[555.07,-14.3886],
    [555.07,-7.975],[548.6143,-7.975]],.147,pavers);
  edge([[549.0124,-18.0608],[554.92,-18.06],[555.07,-17.85],
    [555.07,-14.3886],[549.0063,-14.3886]],.147,pavers);
}

export function lawns() {
  group('Campus walks / banks and raised courts');
  yard(493.023, 10.067, 539.1, 78.04, 0.614, 0.614, 0x576a36);
  for (let center of [43.8, ...wilsonDoors]) {
    let w = center == 43.8 ? 1.78 : 1.052;
    yard(491.58, center - w, 493.023, center + w, 0.614, 0.614, 0x576a36);
  }
  yard(539.1, 10.067, 548.1, 78.04, 0.614, 0.134, 0x576a36);
  yard(548.1, 10.067, 554.17, 78.04, 0.134, 0.134, 0x536836);
  erindaleEdges();
  yard(179.71, 26.942, 260.78, 76.523, 0.127, 0.127, 0x526437);
  yard(260.78, 32.46, 295.19, 81.523, 0.127, 0.127, 0x546638);
  yard(199.13, 76.523, 260.78, 81.523, 0.127, 0.127, 0x526437);
  yard(180.08, 76.52, 204.19, 80.461, 0.124, 0.124, 0x4f6234);
  yard(161.06, 68.15, 173.61, 105.16, 0.055, 0.055, 0x526433);
  yard(173.61, 97.49, 256.43, 105.29, 0.047, 0.047, 0x526333);
  yard(256.43, 86.31, 307.12, 105.84, 0.067, 0.067, 0x52663a);
  yard(175.45, 105.28, 256.45, 113.44, 0.067, 0.067, 0x566439);
  yard(256.45, 105.84, 308.16, 112.21, 0.067, 0.067, 0x536a38);
  yard(325.77, 11.04, 336.88, 25.515, 0.127, 0.127, 0x576e36);
  yard(336.88, 11.057, 342.45, 20.996, 0.127, -0.679, 0x58713a);
  yard(325.79, 73.12, 337.11, 110.16, 0.123, 0.123, 0x526735);
}

export function barriers() {
  block(281.66, 40.05, 286.74, 41.82);
  block(364.96, 11.14, 405.17, 12.375);
  block(407.017, 113.499, 413.258, 121.735);
  for (let y of [113.581, 114.73, 120.205, 121.712]) {
    block(413.443, y - 0.075, 413.593, y + 0.075);
  }
  for (let x of [444.755, 446.597]) {
    block(x - 0.034, 130.374, x + 0.034, 139.946);
  }
  for (let side of [-1, 1]) {
    let a = 144.505 + side * 2.323,
      b = a + side * 0.286;
    block(446.442, Math.min(a, b) - 0.023, 451.864, Math.max(a, b) + 0.022);
  }
  block(446.598, 147.087, 448.437, 148.916);
  block(500.486, 128.196, 502.285, 128.869);
  block(500.266, 130.047, 502.136, 130.826);
  block(523.405, 180.084, 523.945, 180.421);
  for (let center of wilsonDoors) {
    block(491.87, center - 0.787, 492.052, center + 0.786);
    for (let s of [-1, 1]) {
      block(492.09, center + s * 0.927 - 0.027, 491.726+stairRun(courtSteps), center + s * 0.927 + 0.027);
    }
  }
  for (let side of [-1, 1]) {
    let x = side < 0 ? 502.704 : 509.658,
      y = side < 0 ? 77.914 : 10.178;
    block(x - 0.797, y + side * 0.317 - 0.047, x + 0.797, y + side * 0.317 + 0.047);
    for (let s of [-1, 1]) {
      block(
        x + s * 0.927 - 0.027,
        Math.min(y + 0.391 * side, y + stairRun(courtSteps) * side),
        x + s * 0.927 + 0.027,
        Math.max(y + 0.391 * side, y + stairRun(courtSteps) * side),
      );
    }
  }
  block(491.49, 10.07, 491.69, 42.18);
  block(491.49, 45.43, 491.69, 78.09);
  block(490.96, 183.77, 491.37, 188.53);
  block(477.52, 182.55, 477.96, 185.97);
  block(444.51, 140.46, 445.05, 148.66);
  block(445.11, 140.33, 445.489, 140.61);
  for (let y of [142.303, 146.693]) {
    block(446.08, y - 0.06, 448.35, y + 0.06);
  }
  block(450.19, 138.571, 450.47, 139.77);
  for (let y of [130.331, 141.345, 147.777, 168.138, 182.471]) {
    block(451.41, y - 0.1, 451.62, y + 0.1);
  }
}

export function northBuild() {
  lawns();
  northPavingBuild();
  barriers();
  smithBuild();
  collegeBuild();
  residenceBuild();
  gardensBuild();
  serviceBuild();
}

export function northPlant(g) {
  gardensPlant(g);
}
