import { Dice } from '../buildings/design.js';
import { M, scene } from '../../../engine/geometry/context.js';
import { V, resize, duplicate, clamp, extend, append } from '../../../engine/geometry/math.js';
import { quad, PI, rod } from '../core/geometry.js';
import { Vertex, VertexBuffer } from '../../../engine/geometry/buffer.js';
import { blendColour } from '../../../modeling/cast/campus/portrait.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { Tree } from './grove.js';
import { crescentLength, position, streetWidth } from '../../../simulation/campus/arc.js';
import { northCourt } from '../buildings/context-crescent.js';
import { treesAlongPath, rearPlant } from './context-garden.js';

export const Maple = 0;

export const NewLeaf = 1;

export const avenuesBroad = 2;

export const avenuesCrimson = 3;

export const avenuesElm = 4;

export const avenuesVarieties = 5;

// Distant crowns share branch skeletons and clustered sprays. Even in the
// lower model, air between individual clusters stays open to the sky.
export function specimen(dest, kind, coarse) {
  let r = new Dice((194427 + (Math.imul(33541, kind) >>> 0)) >>> 0),
    spray = new Dice((435905 + (Math.imul(1999, kind) >>> 0)) >>> 0);
  let mature = [0x4c6b31, 0x5c7638, 0x3e642d, 0x672632, 0x4b6b35];
  let fresh = [0x88a541, 0x98aa4b, 0x749a40, 0x943c3e, 0x879644];
  let bark = new M(kind == avenuesElm >>> 0 ? 0x69594e : 0x63564a, -0.75);
  let first = scene.v.length;
  let path = [
    new V(0, 0, -0.18),
    new V(0.035, -0.11, 1.47),
    new V(-0.119, -0.084, 2.56),
    new V(0.03, 0.015, 3.89),
    new V(0.047, 0.041, 5.17),
    new V(0.182, -0.179, 6.98),
    new V(0.419, -0.118, 8.42),
  ];
  let leaflet = (a, b, c, m) => {
    let first = scene.v.length;
    quad(a.clone(), b.clone(), c.clone(), c.clone(), m);
    if (scene.v.length > first + 3) {
      resize(scene.v, first + 3, () => new Vertex());
    }
  };
  let steps = coarse ? 6 : 24,
    sides = coarse ? 7 : 17;
  let stem = (row, j) => {
    let f = (6 * row) / steps;
    let i = Math.min(5, Math.trunc(f));
    let p = path[i].add(path[i + 1].sub(path[i].clone()).scale(f - i));
    let a = (2 * PI * j) / sides;
    let u = new V(Math.cos(a), Math.sin(a), 0);
    let toe = Math.exp(-Math.max(0, p.z) * 3.95);
    let rib = Math.cos(a * 7 + kind * 0.61 + p.z * 0.293);
    let r = (0.217 - f * 0.025) * (1 + 0.054 * rib + 0.035 * Math.sin(a * 3 + p.z * 2.3));
    return p.add(u.scale(r + toe * (0.114 + 0.079 * rib)));
  };
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < sides; j++) {
      let a = stem(i, j),
        b = stem(i, j + 1),
        c = stem(i + 1, j + 1),
        e = stem(i + 1, j);
      let hue = blendColour(bark.col | 0, 0x352d24, 0.157 + 0.105 * Math.sin(j * 3.8 + i * 0.43));
      quad(a.clone(), b.clone(), c.clone(), e.clone(), new M(hue, -0.75));
      if (!coarse && i < 8) {
        let foot = a.add(b.sub(a).scale(0.34)),
          head = e.add(c.sub(e).scale(0.51));
        let rib = foot.add(head.sub(foot).scale(0.63)).add(b.sub(a).cross(e.sub(a)).unit().scale(0.0063));
        leaflet(foot.clone(), rib.clone(), head.clone(), new M(0x59463b, -0.75));
        leaflet(head.clone(), rib.clone(), foot.add(b.sub(a).scale(0.15)), new M(0x463729, -0.75));
      }
    }
  }
  if (!coarse) {
    for (let k = 0; k < 7; k++) {
      let a = (2 * PI * k) / 7 - kind * 0.061;
      let u = new V(Math.cos(a), Math.sin(a), 0),
        side = Z.cross(u);
      let joint = u.scale(0.25).add(Z.scale(0.036));
      rod(u.scale(0.106).add(Z.scale(0.34)), joint.clone(), 0.093, duplicate(bark), 7, 0.062);
      rod(
        joint.clone(),
        u
          .scale(0.439 + 0.084 * Math.sin(2.33 * k))
          .add(side.scale(0.043))
          .sub(Z.scale(0.041)),
        0.063,
        duplicate(bark),
        6,
        0.012,
      );
    }
  }
  let clump = (c, forward) => {
    let count = coarse ? 14 : 51;
    for (let j = 0; j < count; j++) {
      let a = 2.3999632 * j + spray.sample(-0.17, 0.17);
      let dir = new V(Math.cos(a), Math.sin(a), spray.sample(-0.413, 0.87));
      let reach = Math.sqrt(spray.sample(0.008, 1.61));
      let center = c
        .add(dir.scale(reach))
        .add(forward.scale(spray.sample(-0.6, 0.6)))
        .add(Z.scale(spray.sample(-0.81, 0.52)));
      let axis = dir
        .add(forward.scale(spray.sample(-0.5, 0.79)))
        .sub(Z.scale(spray.sample(0.23, 0.878)))
        .unit();
      let width = spray.sample(0.189, 0.479) * (coarse ? 1.518 : 0.803);
      let u = axis.scale(width),
        side = Z.cross(axis)
          .unit()
          .scale(width * spray.sample(0.451, 0.97));
      side.z = width * spray.sample(-0.4, 0.4);
      let t = clamp(0.42 + 0.131 * (center.z - 7) + spray.sample(-0.316, 0.246), 0, 1);
      let pigment = blendColour(mature[kind], fresh[kind], t);
      if (kind != 3) {
        pigment = blendColour(pigment, 0x365532, 0.109);
      }
      let a0 = center.sub(u),
        tip = center.add(u).add(Z.scale(spray.sample(-0.196, 0.175)));
      let m = new M(spray.tint(pigment, 0.127), -0.76);
      if (coarse) {
        let strut = a0.sub(c).cross(Z).unit().scale(0.0094);
        leaflet(c.sub(strut), c.add(strut), a0.clone(), new M(0x4c4133, -0.78));
        leaflet(a0.clone(), center.add(side), tip.clone(), m);
        leaflet(a0.clone(), tip.clone(), center.sub(side).add(Z.scale(width * 0.27)), m);
      } else {
        let link = a0.sub(c).cross(Z).unit().scale(0.0032);
        leaflet(c.sub(link), c.add(link), a0.clone(), new M(0x574834, -0.78));
        leaflet(a0.sub(link), a0.add(link), tip.clone(), new M(0x615434, -0.78));
        for (let k = -2; k <= 2; k++) {
          let along = k == 0 ? 0.53 : Math.abs(k) == 2 ? 0.086 : 0.343;
          let bud = a0.add(tip.sub(a0).scale(along));
          let lateral = k == 0 ? 0.113 : 0.488 * k;
          let end = tip
            .sub(u.scale(0.319 * Math.abs(k)))
            .add(side.scale(lateral))
            .add(Z.scale(width * 0.264 * Math.sin(j + k)));
          let d = end.sub(bud);
          let wing = d
            .cross(Z)
            .unit()
            .scale(width * 0.248);
          wing.z = width * 0.083 * Math.cos(k * 3.42 + j);
          let A = bud
            .add(d.scale(0.417))
            .add(wing)
            .add(Z.scale(width * 0.13));
          let B = bud
            .add(d.scale(0.563))
            .sub(wing)
            .add(Z.scale(width * 0.068));
          leaflet(bud.clone(), A.clone(), end.clone(), m);
          leaflet(bud.clone(), end.clone(), B.clone(), new M(blendColour(m.col | 0, mature[kind], 0.186), -0.76));
        }
      }
    }
  };
  for (let i = 0; i < 11; i++) {
    let f = i / 10;
    let a = 2.39996 * i + kind * 0.372;
    let spread = new V(Math.cos(a), Math.sin(a), 0),
      side = Z.cross(spread);
    let root = path[2 + Math.trunc(3.25 * f)].clone();
    let z = 4.78 + 4.631 * f + r.sample(-0.16, 0.593);
    let radius = kind == avenuesElm >>> 0 ? 2.51 : kind == avenuesBroad >>> 0 ? 3.867 : 3.412;
    let canopy = spread.scale(radius * (1 - 0.62 * f * f) * r.sample(0.74, 1.062)).add(Z.scale(z));
    let knee = root
      .add(canopy)
      .scale(0.5)
      .add(side.scale(r.sample(-0.384, 0.374)))
      .sub(Z.scale(r.sample(0.213, 0.594)));
    rod(root.clone(), knee.clone(), 0.112, duplicate(bark), coarse ? 4 : 6, 0.074);
    rod(knee.clone(), canopy.clone(), 0.071, duplicate(bark), coarse ? 4 : 5, 0.025);
    for (let j = 0; j < 4; j++) {
      let tip = canopy
        .add(spread.scale(r.sample(-1.267, 0.573)))
        .add(side.scale((j - 1.5) * r.sample(0.719, 1.083)))
        .add(Z.scale(r.sample(-0.362, 1.247)));
      rod(
        knee.add(canopy.sub(knee).scale(r.sample(0.03, 0.76))),
        tip.clone(),
        0.037,
        duplicate(bark),
        coarse ? 3 : 5,
        0.009,
      );
      clump(tip.clone(), tip.sub(knee).unit());
    }
  }
  extend(dest, scene.v.slice(first), scene.v.length - first);
  resize(scene.v, first, () => new Vertex());
}

export function cityscapePlant(grove) {
  let base = grove.high.length >>> 0;
  for (let i = 0; i < avenuesVarieties >>> 0; i++) {
    specimen(append(grove.high, new VertexBuffer()), i, false);
    specimen(append(grove.low, new VertexBuffer()), i, true);
  }
  let random = new Dice(632771);
  let set = (x, y, scale, kind, z = 0.104) => {
    let h = scale * random.sample(0.94, 1.066);
    // Tower Road now has a single, surveyed line of juvenile trees in
    // the garden pass. Consume the historical yaw to preserve all other
    // placements; omit the duplicate elm row across the field entrance.
    if (x === 687 && y > 106 && y < 155) {
      random.sample(0, 2 * PI);
      return;
    }
    grove.placements.push(
      new Tree((base + (kind >>> 0)) >>> 0, new V(x, y, z), random.sample(0, 2 * PI), scale, h, 62),
    );
  };
  set(164.29, -83.012, 0.93, avenuesCrimson);
  set(164.12, -89.87, 0.827, avenuesCrimson);
  set(165.47, -95.267, 0.984, avenuesCrimson);
  set(171.16, -105.59, 0.89, avenuesCrimson);
  set(177.72, -111.24, 0.72, avenuesCrimson);
  set(127.86, -94.34, 0.501, avenuesElm);
  set(127.43, 112.18, 0.911, avenuesBroad);
  set(126.53, 129.46, 0.94, Maple);
  set(126.75, 139.68, 0.931, NewLeaf);
  set(126.271, 146.46, 0.847, avenuesBroad);
  set(128.16, 162.53, 1.179, Maple);
  set(128.48, 171.22, 1.043, avenuesBroad);
  for (let y of [97.54, 106.72, 121.62, 130.28, 147.51, 156.87, 165.45, 182.6, 193.9]) {
    set(
      162.41 + random.sample(-0.3, 0.44),
      y,
      random.sample(0.611, 1.117),
      random.sample() < 0.51 ? avenuesElm : avenuesBroad,
    );
  }
  for (let y of [189.42, 214.36, 228.15, 246.31, 256.84, 273.5]) {
    // The three northern pits lie on the raised southbound pavement.
    const sill = y > 240 ? 0.198 : y > 227 ? 0.2 : y > 210 ? 0.173 : 0.089;
    set(127.75, y, random.sample(0.702, 1.169), random.sample() < 0.5 ? Maple : NewLeaf, sill);
  }
  for (let y of [218.99, 233.57, 243.65, 251.76, 257.74, 263.51, 269.45, 275.47]) {
    set(163.81, y, random.sample(0.62, 0.897), y < 246 ? avenuesElm : Maple);
  }
  for (let side of [-1, 1]) {
    let run = crescentLength(side);
    for (let s = 44.2; s < run - 17; s += random.sample(8.7, 15.6)) {
      let p = position(side, s, -10.31 + random.sample(-1.17, 0.81));
      set(
        p.x,
        p.y,
        random.sample(0.591, 1.14),
        random.sample() < 0.4 ? Maple : avenuesBroad,
        0.109 + northCourt(p.x, p.y),
      );
    }
    for (let s = 51.9; s < run - 39; s += random.sample(9.01, 15.92)) {
      if (side < 0 && s > 81 && s < 124) {
        continue;
      }
      let p = position(side, s, streetWidth(s) + 2.89);
      if(p.x>204&&p.x<217&&p.y> -154&&p.y< -139){
        const north=p.y> -145;
        p.x=north?205.619:213.937;p.y=north?-140.323:-154.893;
      }
      set(p.x, p.y, random.sample(0.557, 0.912), random.sample() < 0.57 ? NewLeaf : Maple);
    }
  }
  // The second tree used to land in the curving concrete ramp. Keep its
  // random sample and diameter, move it inward onto the planted bank.
  for (let x of [123.41, 131.18, 135.22, 161.39, 167.4]) {
    let y = random.sample(-154.4, -145.7);
    set(x, y, random.sample(0.43, 0.71), x < 134 ? NewLeaf : avenuesElm, 0.09 + northCourt(x, y));
  }
  for (let y of [
    -33.4, -40.57, -62.03, -87.32, -108.81, -120.14, 35.39, 39.1, 54.32, 60.1, 74.93, 91.61, 114.24, 142.86,
  ]) {
    set(
      -8.27,
      y,
      Math.abs(y + 87.32) < 3 || Math.abs(y + 108.81) < 2 || Math.abs(y - 60.1) < 2
        ? 1.42
        : random.sample(0.579, 1.061),
      y > 135 ? avenuesCrimson : Maple,
    );
  }
  for (let y of [-138.08, -100.21, -59.12, 49.34, 66.06, 75.68, 86.78, 92.14, 107.46, 120.28, 133.16, 150.36]) {
    set(8.13, y, random.sample(0.508, y > 93 ? 1.37 : 0.96), random.sample() < 0.244 ? avenuesBroad : NewLeaf);
  }
  for (let y of [80.26, 93.12, 105.84, 130.94, 155.83, 163.98]) {
    set(312.36, y, random.sample(0.941, 1.211), Maple);
  }
  for (let y of [-38.53, -53.16, -66.08, -79.72, -92.35, -117.54]) {
    set(310.55, y, random.sample(0.732, 1.131), y < -64 ? Maple : avenuesBroad);
  }
  for (let y of [-119.31, -105.74, -87.544, -67.29, -49.84, -41.15, 87.16, 114.73, 142.56]) {
    set(327.45, y, random.sample(0.69, 1.231), random.sample() < 0.47 ? avenuesElm : avenuesBroad);
  }
  for (let y of [-139.9, -115.17, -94.73, -85.39, -66.59]) {
    set(452.1, y, random.sample(0.834, 1.171), avenuesBroad);
  }
  for (let y of [-148.28, -130.3, -117.1, -87.59, -78.69, -59.01]) {
    set(473.67, y, random.sample(0.563, 0.883), Maple);
  }
  for (let y of [137.1, 145.12, 154.32, 163.94, 176.46, 185.54, 195.06, 204.45, 216.36]) {
    set(469.4, y, random.sample(0.53, 0.91), y > 177 ? NewLeaf : avenuesElm, 0.152);
  }
  for (let y of [134.47, 151.51, 174.61, 188.75, 216.35]) {
    set(455.4, y, random.sample(0.71, 0.966), y < 160 ? Maple : NewLeaf, 0.152);
  }
  set(438.015, 130.821, 0.814, avenuesBroad, 0.13);
  set(426.141, 131.062, 0.732, Maple, 0.117);
  set(440.547, 165.897, 1.11, avenuesBroad, 0.117);
  set(442.019, 175.826, 0.796, avenuesCrimson, 0.117);
  set(475.395, 151.482, 0.692, avenuesElm, 0.149);
  set(474.964, 173.041, 0.784, avenuesBroad, 0.149);
  for (let y of [255.1, 262.7, 281.6, 296.1, 313.8, 348.4, 363.2, 376.3]) {
    set(450.75, y, random.sample(0.81, 1.38), y < 310 ? avenuesBroad : avenuesElm, 0.107);
    set(474.07, y - 4.353, random.sample(0.91, 1.35), Maple, 0.107);
  }
  set(431.301, 233.771, 0.81, avenuesCrimson, 0.111);
  set(442.734, 239.564, 1.17, avenuesBroad, 0.111);
  set(449.876, 242.58, 0.916, avenuesElm, 0.111);
  set(448.738, 211.01, 0.991, Maple, 0.114);
  for (let x of [564.7, 578.4, 589.01, 602.8, 611.7, 624.3, 631.66, 643.41, 654.63, 664.15, 675.67, 682.67]) {
    set(x, 96.8 + random.sample(-0.35, 0.336), random.sample(0.621, 1.106), x > 619 ? Maple : avenuesElm, 0.14);
  }
  for (let y of [107.31, 119.07, 128.33, 137.84, 148.5, 159.9, 170.54, 181.97, 190.61, 200.8, 211.66]) {
    set(687, y, random.sample(0.794, 1.141), random.sample() < 0.37 ? avenuesBroad : avenuesElm, 0.14);
  }
  for (let x of [477.531, 485.794, 498.237, 514.186, 523.223, 532.337, 543.115, 553.38, 567.217, 578.126]) {
    set(x, 243.996 + random.sample(-0.25, 0.176), random.sample(0.74, 1.084), x < 510 ? Maple : avenuesBroad, 0.11);
  }
  for (let x of [486.62, 501.133, 515.184, 527.668, 556.267, 568.531]) {
    set(x, 223.734 + random.sample(-0.41, 0.62), random.sample(0.683, 0.956), x > 510 ? NewLeaf : avenuesBroad, 0.129);
  }
  // South lawn at 63 St George, clear of the service walk.
  set(481.433, -58.65, 0.968, Maple, 0.129);
  set(478.358, -70.341, 1.144, avenuesBroad);
  set(474.41, -103.163, 1.172, avenuesBroad);
  set(475.27, -119.346, 0.983, avenuesElm);
  for (let y of [-158.2, -171.19, -195.14, -209.916, -231.09, -249.788, -265.11, -287.53, -322.4, -337.2]) {
    set(475.891, y, random.sample(0.84, 1.322), y > -218 ? Maple : avenuesBroad, 0.102);
    if (y > -245 || y < -271) {
      set(453.429, y - 5.673, random.sample(0.961, 1.41), y > -210 ? avenuesElm : NewLeaf, 0.098);
    }
  }
  for (let x of [449.49, 451.33, 456.234, 460.17]) {
    set(x, -376.12 + random.sample(-4.542, 3.142), random.sample(0.891, 1.314), avenuesBroad, 0.077);
  }
  set(513.53, -31.892, 0.649, avenuesBroad, 0.141);
  set(519.631, -41.914, 1.079, avenuesElm, 0.112);
  set(523.784, -35.822, 0.991, avenuesCrimson, 0.115);
  treesAlongPath(grove);
  rearPlant(grove);
  // Queue these after the historical generators to preserve their random
  // sequences. Keep sight lines to the two Whitney portals and Frost steps.
  const east = [
    [1001,-298,.79],[1010,-299,.99],[1022,-274,.73],[1037,-259,.94],[1059,-249,.81],
    [1001,-189,.96],[1009,-178,.88],[1019,-185,.98],[1030,-163,.93],[1035,-105,.85],[1033,-124,.79],
    [1069,-202,.96],[1077,-203,.65],[1097,-204,.91],[1129,-204,.93],[1140,-205,.68],
    [1079,-225,.71],[1094,-225,.67],[1125,-225,.76],[1139,-225,.68],[1146,-243,.79],
    [1069,-156,.91],[1085,-142,.91],[1113,-142,.98],[1136,-140,.79],[1146,-102,.65],
    [1069,-124,.89],[1069,-98,.8],[1071,-73,.95],[1067,-61,.68],[1068,-32,.8],
    [1168.66,-181.112,.81,.17],[1170,-163,.93],[1211,-155,.87],[1237,-161,.73],[1266,-157,.91],
    [1177,-11,.91],[1193,-14,.83],[1218,-14,.75],[1247,-19,.9],[1259,-11,.87]
  ];
  east.forEach(([x,y,s,z=.104],i)=>grove.placements.push(
    new Tree(base + [Maple, avenuesElm, avenuesBroad, NewLeaf, avenuesCrimson, avenuesElm][i%6],
      new V(x,y,z), (i*1.942)%6.28, s,s*1.08,68,true)));
}
