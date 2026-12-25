import { V, duplicate } from '../../../engine/geometry/math.js';
import { Plane, Crimson, Linden, Norway, Sugar, Oak, Elm } from '../landscape/tree-sites.js';
import { Tree } from '../landscape/grove.js';
import { prototype, chips, polar } from './botany.js';
import { softscapeHedge } from './botany-props.js';
import { Dice, place, emitter } from './design.js';
import { objects, ObjectValue } from '../../../simulation/campus/trail-grade.js';
import { block, group, M } from '../../../engine/geometry/context.js';
import { B, rod, PI } from '../core/geometry.js';
import { quarryLead, quarryBand, soft, quarryTrim, bone, quarryField, deep } from './trail-stone.js';
import { Y, Z } from '../../../simulation/campus/coordinates.js';
import { southParked } from './assets.js';

export class Planting {
  constructor(p = new V(), form = 0, spread = 0, height = 0, angle = 0) {
    this.p = p;
    this.form = form;
    this.spread = spread;
    this.height = height;
    this.angle = angle;
  }
}

export const extendedViewsVerge = [
  new Planting(new V(1148.28, 375.17, 0.095), Plane, 0.78, 0.81, 2.36),
  new Planting(new V(1164.03, 378.63, 0.095), Crimson, 0.87, 0.91, 0.67),
  new Planting(new V(1195.4, 376.67, 0.095), Linden, 0.91, 0.98, 4.13),
  new Planting(new V(1216.27, 376.82, 0.095), Norway, 1.19, 1.03, 0.44),
  new Planting(new V(161.14, -432.62, 0.161), Plane, 0.74, 0.85, 1.34),
  new Planting(new V(161.52, -446.4, 0.114), Norway, 0.87, 0.93, 3.08),
  new Planting(new V(131.23, -441.71, 0.114), Sugar, 1.29, 1.11, 2.24),
  new Planting(new V(131.06, -459.73, 0.114), Linden, 0.9, 0.79, 2.11),
  new Planting(new V(161.46, -465.13, 0.114), Linden, 0.68, 0.76, 5.87),
  new Planting(new V(161.73, -479.12, 0.114), Oak, 0.85, 0.94, 0.51),
  new Planting(new V(131.36, -487.93, 0.114), Plane, 0.77, 0.83, 1.43),
  new Planting(new V(162.03, -494.63, 0.114), Norway, 1.17, 1.05, 3.2),
  new Planting(new V(566.08, -127.66, 0.095), Norway, 1.17, 1.16, 0.54),
  new Planting(new V(575.74, -146.87, 0.095), Plane, 1.14, 1.19, 2.81),
  new Planting(new V(583.08, -151.88, 0.095), Linden, 0.82, 0.96, 1.17),
  new Planting(new V(568.51, -164.48, 0.095), Oak, 1.19, 1.18, 5.01),
  new Planting(new V(653.12, -181.05, 0.095), Norway, 0.91, 1.02, 4.31),
  new Planting(new V(671.8, -173.05, 0.095), Linden, 0.68, 0.81, 1.98),
  new Planting(new V(605.81, -151.01, 0.095), Linden, 1.16, 1.17, 2.64),
  new Planting(new V(615.74, -157.35, 0.095), Plane, 0.94, 1.06, 0.62),
  new Planting(new V(625.03, -161.23, 0.095), Elm, 1.54, 1.32, 3.63),
  new Planting(new V(652.42, -163.76, 0.095), Sugar, 0.93, 1.04, 5.22),
  new Planting(new V(661.33, -159.89, 0.095), Linden, 0.82, 0.87, 3.28),
  new Planting(new V(669.69, -156.51, 0.095), Plane, 0.71, 0.84, 1.45),
  new Planting(new V(680.18, -149.53, 0.095), Crimson, 0.91, 0.82, 2.66),
];

export function treesAlongWalks(g) {
  for (let t of extendedViewsVerge) {
    g.placements.push(new Tree(t.form >>> 0, t.p.clone(), t.angle, t.spread, t.height, 34));
  }
  let first = g.high.length >>> 0;
  for (let i = 0; i < 2; i++) {
    prototype(g, (near) => {
      softscapeHedge(i, near);
    });
  }
  let d = new Dice(131379);
  for (let x = 1144.14; x < 1199.83; x += 0.846) {
    if (x > 1157.62 && x < 1162.83) {
      continue;
    }
    g.placements.push(
      new Tree(
        (first + (d.next() % 2)) >>> 0,
        new V(x, 374.78 + d.sample(-0.1, 0.09), 0.097),
        d.sample(0, 6.28),
        d.sample(0.87, 1.11),
        d.sample(0.77, 1.32),
        19,
      ),
    );
  }
}

export function extendedViewsLantern(x, y, z) {
  objects.push(new ObjectValue(10, x, y, z, 0, 0, 1));
  block(x - 0.117, y - 0.117, x + 0.117, y + 0.117);
}

export function frontCampus() {
  group("King's College Circle / southwest verge, lights and tree wells");
  for (let t of extendedViewsVerge) {
    let p = t.p.clone();
    block(p.x - 0.117, p.y - 0.117, p.x + 0.117, p.y + 0.117);
    if (p.x < 200) {
      B(p.x - 0.65, p.y - 0.94, p.z - 0.025, p.x + 0.65, p.y + 0.94, p.z + 0.007, duplicate(quarryLead));
      B(p.x - 0.59, p.y - 0.88, p.z + 0.006, p.x + 0.59, p.y + 0.88, p.z + 0.012, new M(0x564134, 0.0218));
    } else {
      let d = new Dice((p.x * 481.2) >>> 0);
      for (let i = 0; i < 27; i++) {
        chips(p.add(polar(i * 2.4).scale(d.sample(0.18, 0.65))), d, 1.14);
      }
    }
  }
  extendedViewsLantern(577.01, -145.03, 0.095);
  extendedViewsLantern(601.22, -165.72, 0.166);
  extendedViewsLantern(648.01, -182.04, 0.095);
  extendedViewsLantern(668.41, -171.19, 0.095);
  objects.push(new ObjectValue(11, 578.26, -152.16, 0.095, 2.368, 1, 1));
  objects.push(new ObjectValue(11, 662.64, -175.73, 0.095, -2.84, 2, 1));
}

export function gatePassage() {
  group('Burwash / transverse ribs, lamp chains and inner parapets');
  for (let x of [1116.71, 1120.59, 1124.95, 1129.43, 1133.94]) {
    let wide = x > 1121;
    let r = wide ? 2.78 : 2.13;
    place(new V(x, wide ? 368.26 : 368.07, 0), Y.scale(-1), () => {
      quarryBand(0, -0.13, 3.176, r, 1.482, 0.205, 0.28, duplicate(soft), true);
      quarryBand(0, -0.158, 3.176, r - 0.02, 1.445, 0.079, 0.32, duplicate(quarryTrim), true);
      for (let s of [-1, 1]) {
        B(s * r, -0.132, 0.138, s * (r + 0.33), 0.151, 3.19, duplicate(soft));
        for (let z of [0.24, 0.503, 3.048]) {
          B(s * (r - 0.031), -0.201, z, s * (r + 0.388), 0.21, z + 0.141, duplicate(bone));
        }
      }
    });
  }
  for (let s of [-1, 1]) {
    let inner = 368.071 + s * 2.341;
    B(1116.355, inner, 0.112, 1121.428, inner + s * 1.412, 4.786, duplicate(quarryField));
    B(1116.361, inner - s * 0.102, 0.078, 1121.442, inner + s * 0.21, 0.542, duplicate(soft));
    B(1116.363, inner - s * 0.112, 3.127, 1121.448, inner + s * 0.22, 3.218, duplicate(quarryTrim));
    let y = 368.27 + s * 2.973;
    B(1121.36, y, 0.114, 1134.19, y + 0.213 * s, 0.485, duplicate(deep));
    B(1121.36, y - 0.038 * s, 0.47, 1134.2, y + 0.229 * s, 0.589, duplicate(quarryTrim));
    B(1121.36, y - 0.026 * s, 3.074, 1134.2, y + 0.235 * s, 3.188, duplicate(soft));
  }
  for (let x of [1118.73, 1127.17, 1131.71]) {
    let c = new V(x, 368.16, 4.075);
    rod(c.add(Z.scale(0.204)), c.add(Z.scale(0.737)), 0.018, duplicate(quarryLead), 6);
    rod(c.add(Z.scale(0.178)), c.add(Z.scale(0.317)), 0.239, duplicate(quarryLead), 8, 0.069);
    rod(c.sub(Z.scale(0.157)), c.add(Z.scale(0.181)), 0.126, new M(0xefe1c6, 1.47), 8, 0.189);
    rod(c.sub(Z.scale(0.211)), c.sub(Z.scale(0.157)), 0.076, duplicate(quarryLead), 8, 0.158);
    for (let j = 0; j < 4; j++) {
      let u = polar(j * PI * 0.5);
      rod(
        c.add(u.scale(0.13)).sub(Z.scale(0.175)),
        c.add(u.scale(0.189)).add(Z.scale(0.192)),
        0.014,
        duplicate(quarryLead),
        5,
      );
    }
    emitter(c.sub(Z.scale(0.243)), 6.68, 12.7, 0xffd297, 3);
  }
  group('St Mary Street / terraced verge and parked cars beyond Burwash');
  for (let [a, b] of [
    [1143.78, 1157.83],
    [1162.51, 1180.32],
    [1180.36, 1200.29],
  ]) {
    let y = 374.07;
    B(a, y, 0.076, b, y + 0.304, 0.532, duplicate(quarryField));
    B(a - 0.029, y - 0.06, 0.521, b + 0.029, y + 0.366, 0.612, duplicate(quarryTrim));
    let count = Math.max(1, Math.trunc(Math.round((b - a) / 3.8)));
    for (let i = 0; i <= count; i++) {
      let x = a + ((b - a) * i) / count;
      if (i == 0 && a > 1180) {
        continue;
      }
      B(x - 0.178, y - 0.03, 0.078, x + 0.178, y + 0.344, 1.089, duplicate(soft));
      B(x - 0.226, y - 0.079, 1.064, x + 0.226, y + 0.398, 1.174, duplicate(bone));
    }
    block(a, y, b, y + 0.304);
  }
  extendedViewsLantern(1156.39, 374.58, 0.095);
  extendedViewsLantern(1173.85, 374.62, 0.095);
  extendedViewsLantern(1192.34, 374.65, 0.095);
  for (let [x, paint] of [
    [1153.68, 0x474b54],
    [1167.18, 0xb1b0ad],
    [1174.77, 0x6f2926],
    [1197.67, 0xd9d8ce],
  ]) {
    let y = 369.21 + (x - 1153.68) * 0.0152;
    southParked(new V(x, y, 0.129), PI + 0.014, paint);
    block(x - 2.39, y - 0.976, x + 2.39, y + 0.976);
  }
}
