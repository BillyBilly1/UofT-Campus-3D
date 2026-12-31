import { westGardens } from '../buildings/west/gardens.js';
import { Crimson } from './tree-sites.js';
import { huronTrees } from '../buildings/robarts/verges.js';
import { robartsPlant } from '../buildings/robarts/mask.js';
import { PI } from '../core/geometry.js';
import { scene, block } from '../../../engine/geometry/context.js';
import { links } from '../../../simulation/campus/plan.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { V, clamp, duplicate } from '../../../engine/geometry/math.js';
import { edge as _edge, lineDist } from '../../../simulation/campus/paths.js';
import { Dice } from '../buildings/design.js';
import { ribbon } from '../core/runoff.js';
import { fleet, grates } from '../buildings/assets.js';
import {
  modelCount,
  Budding,
  Plane,
  Linden,
  Norway,
  Elm,
  Sugar,
  BlueSpruce,
  diameter,
  Broad,
  Spreading,
  Birch,
  Chestnut,
  Oak,
  Whip,
  Amber,
  Open,
} from './tree-sites.js';
import { Tree } from './grove.js';
import { runs } from '../../../simulation/campus/crowd.js';
import { prototype, sedge, hosta } from '../buildings/botany.js';
import { Nursery } from '../buildings/botany-beds.js';
import { siteAxis } from '../../../simulation/campus/site-levels.js';
import { court } from '../../../simulation/campus/trail.js';
import { boxwood, laneway } from '../buildings/botany-props.js';
import { Garden } from './garden-api.js';
import { objects } from '../../../simulation/campus/trail-grade.js';
import { corridor } from './garden-corridor.js';
import { habit } from './trees.js';
import { gb, position } from '../../../simulation/campus/galbraith.js';
import { eastTrees } from '../buildings/heritage-wings.js';
export function southPlant(g) {
  fleet(g);
  let treeslots = grates(g);
  let d = new Dice(3577862);
  let tree = (x, y, z, scale, model, opening = true) => {
    for (let l of g.placements) {
      if (Math.hypot(x - l.origin.x, y - l.origin.y) < 2.75 && l.model < modelCount >>> 0) {
        return;
      }
    }
    let angle = d.sample(0, 2 * PI),
      height = scale * d.sample(0.96, 1.21);
    if (
      (x>316.2&&x<340.4&&y> -203&&y< -194.2) ||
      (y < -368.44 && y > -383.41 && (Math.abs(x - 442.29) < 5.914 || Math.abs(x - 399.155) < 4.51)) ||
      (x > 449.33 && x < 457.46 && Math.abs(y + 307.21) < 3.119) ||
      (x > 304 && x < 313.3 && y < -352.67 && y > -360.97) ||
      (x > 322.96 && x < 332.53 && y < -378.4 && y > -386.45) ||
      (x > 289.4 && x < 310.5 && y > -107.3 && y < -89.1)
    ) {
      return;
    }
    if (y > -198 && y < -181 && x > 237 && x < 450) {
      if (model >>> 0 == Budding >>> 0) {
        model = Plane;
      }
      scale = clamp(scale * 1.18, 0.71, 0.927);
      height = clamp(height * 1.23, 0.78, 1.09);
    }
    if (y > -110 && y < -89 && x > 207 && x < 291) {
      if (model >>> 0 == Budding >>> 0) {
        model = Linden;
      }
      scale *= 1.109;
      height *= 1.188;
    }
    g.placements.push(new Tree(model >>> 0, new V(x, y, z), angle, scale, height, 35));
    block(x - 0.12, y - 0.12, x + 0.12, y + 0.12);
    if (opening && z > 0.14) {
      let k = (Math.abs(Math.trunc(x * 71 + y * 23)) >>> 0) % 3;
      let angle = 0,
        distance = 1e4;
      for (let e of links) {
        let h = lineDist(x, y, e);
        if (h < distance) {
          distance = h;
          angle = Math.atan2(e[3] - e[1], e[2] - e[0]);
        }
      }
      const base = new Tree((treeslots + k) >>> 0, new V(x, y, z), angle, 1, 1, 31);
      g.placements.at(-1).base = base;
      g.placements.at(-1).grated = true;
      g.placements.push(base);
    }
  };
  for (let e of links) {
    let a = new V(e[0], e[1], 0),
      b = new V(e[2], e[3], 0),
      u = b.sub(a).unit(),
      n = Z.cross(u);
    let k = Math.trunc(e[5]);
    if (k >= 7) {
      continue;
    }
    for (let s of [1, -1]) {
      for (let q = d.sample(5, 15); q < b.sub(a).len() - 3; q += d.sample(10.6, 18.54)) {
        let p = a.add(u.scale(q)).add(n.scale((e[4] + d.sample(1.1, 1.49)) * s));
        if (_edge(p.x, p.y, k) < 6 || (p.x > 452 && p.x < 463 && p.y > -298 && p.y < -274)) {
          continue;
        }
        let avoid = false;
        for (let c of scene.obstacles) {
          if (p.x > c.left - 1.01 && p.x < c.right + 1.01 && p.y > c.bottom - 1.01 && p.y < c.top + 1.01) {
            avoid = true;
          }
        }
        let scale = d.sample(0.54, 0.88);
        let model = d.pick([Norway, Linden, Elm, Plane, Budding, Sugar]);
        for (let path of runs) {
          let e = [path.a, path.b, path.x, path.y];
          if (lineDist(p.x, p.y, e) < 0.618) {
            avoid = true;
          }
        }
        if (
          (Math.abs(p.x - 585) < 4.5 && Math.abs(p.y + 389.9) < 2.3) ||
          (Math.abs(p.x - 313.06) < 3.2 && Math.abs(p.y + 114.22) < 3.1) ||
          (Math.abs(p.x - 261.16) < 4.12 && Math.abs(p.y + 94.97) < 1.41) ||
          (p.x > 454 && p.x < 461 && Math.abs(p.y + 261.7) < 6.65) ||
          (Math.abs(p.y + 373.84) < 3.81 && Math.abs(p.x - 161.44) < 3.32) ||
          (Math.abs(p.y + 196.57) < 3 && p.x > 408 && p.x < 426) ||
          (Math.abs(p.y + 99.44) < 3.43 && Math.abs(p.x - 261.16) < 3.3) ||
          (p.x > 260 && p.x < 276 && p.y < -381 && p.y > -386)
        ) {
          avoid = true;
        }
        let stream = duplicate(d);
        if (!avoid) {
          if(Math.hypot(p.x-264.66,p.y+103.81)<0.079)p.x=268.638;
          if(Math.hypot(p.x-251.03,p.y+94.82)<0.079)p.x=247.696;
          if(Math.hypot(p.x-279.85,p.y+103.64)<0.079)p.x=284.066;
          const entrance = Math.hypot(p.x-362.754,p.y+185.081)<0.053;
          tree(entrance ? 367.53 : p.x, p.y, 0.156, scale, model);
        }
        d = stream;
      }
    }
  }
  for (let s of [-1, 1]) {
    tree(145.49 + s * 10.73, -240.49, 0.122, 0.77, Linden);
    tree(145.49 + s * 15.33, -229.49, 0.121, 0.79, Sugar);
  }
  for (let x of [198, 202.27, 215.758, 221.28]) {
    tree(x, -13.7, 0.129, d.sample(0.32, 0.54), BlueSpruce);
  }
  let nursery = new Nursery(g);
  let reserved = (x, y, margin) => {
    for (let o of scene.obstacles) {
      if (x > o.left - margin && x < o.right + margin && y > o.bottom - margin && y < o.top + margin) {
        return true;
      }
    }
    return false;
  };
  let landscapeTree = (x, y, z, id, size, height, paved = false) => {
    if (reserved(x, y, 0.54)) {
      return;
    }
    for (let t of g.placements) {
      if (t.model < modelCount >>> 0 && Math.hypot(x - t.origin.x, y - t.origin.y) < 3.79) {
        return;
      }
    }
    let place = new V(x, y, z);
    nursery.put(id, place.clone(), size, height, 41, nursery.d.sample(0, 2 * PI));
    let r = diameter[id] * size * 0.0046;
    block(x - r, y - r, x + r, y + r);
    if (paved) {
      let yaw = Math.atan2(siteAxis(x + 1) - siteAxis(x - 1), 2);
      nursery.put((treeslots + 2) >>> 0, place.clone(), 0.925, 1, 26, yaw);
    } else {
      nursery.soil(place.clone(), 0.442 + r);
    }
  };
  for (let i = 0, n = g.placements.length; i < n; i++) {
    let t = g.placements[i];
    if (t.detailDistance != 62) {
      continue;
    }
    let p = t.origin;
    let portico = p.x > 119 && p.x < 171 && p.y > -264 && p.y < -243;
    let northCourt = p.x > 121 && p.x < 173 && p.y > -156 && p.y < -132;
    if (portico || northCourt) {
      if (portico) {
        if (Math.abs(p.x - 145.49) < 1.91) {
          p.x += 4.2;
        }
        p.z = 0.119;
        t.model = (p.x < 145 ? Linden : Sugar) >>> 0;
        t.scaleXY *= 0.843;
        t.scaleZ *= 0.872;
        nursery.soil(p.clone(), 0.579);
      } else {
        t.model = (p.x < 142 ? Sugar : Elm) >>> 0;
        t.scaleXY *= 0.914;
        t.scaleZ *= 0.932;
      }
      t.detailDistance = 42;
      g.placements[i] = t;
      block(p.x - 0.114, p.y - 0.114, p.x + 0.114, p.y + 0.114);
      continue;
    }
    let east = Math.abs(p.x - 475.891) < 0.06,
      west = Math.abs(p.x - 453.429) < 0.06;
    let corner = p.y < -371 && p.y > -382 && p.x > 445 && p.x < 461;
    if (!east && !west && !corner) {
      continue;
    }
    // One original avenue tree fell inside the new Galbraith apron.
    // Move the same trunk, both crowns and its litter into the north bed.
    if (east && Math.abs(p.y + 265.11) < .06) {
      const [x, y] = position(gb, -11.33, -7.5);
      t.origin = new V(x, y, .265);
      g.placements[i] = t;
      nursery.soil(new V(x, y, .271), .641);
      block(x - .19, y - .19, x + .19, y + .19);
      continue;
    }
    if (east && (Math.abs(p.y + 158.2) < 0.3 || Math.abs(p.y + 171.19) < 0.3)) {
      p = t.origin = new V(476.79, p.y < -164.58 ? -174.22 : -155.46, 0.489);
      t.model = (p.y < -164.58 ? Linden : Plane) >>> 0;
      t.scaleXY = 0.678;
      t.scaleZ = 0.782;
      t.detailDistance = 37;
      g.placements[i] = t;
      nursery.soil(p.add(Z.scale(0.008)), 0.62);
      continue;
    }
    if(west && Math.abs(p.y+163.87)<0.08) p=t.origin=new V(451.932,-170.426,0.156);
    let lawn = west && p.y > -240 && p.y < -198;
    let edge = _edge(p.x, p.y);
    p.z = lawn
      ? 0.223
      : edge < 3.54
        ? 0.156
        : corner
          ? p.x < 448
            ? 0.237
            : p.x < 449
              ? 0.119
              : -0.044
          : p.y < -166
            ? -0.041
            : -0.051;
    if (lawn) {
      t.model = (p.y < -222 ? Broad : p.y < -206 ? Spreading : Sugar) >>> 0;
      t.scaleXY = 0.93;
      t.scaleZ = 0.99;
      t.detailDistance = 43;
    }
    g.placements[i] = t;
    if (edge < 3.54) {
      nursery.put((treeslots + 1) >>> 0, p.clone(), 1, 1, 29, 0.016);
    } else {
      nursery.soil(p.clone(), lawn ? 0.857 : 0.641);
    }
    if (p.x > 445 && p.x < 464) {
      block(p.x - 0.187, p.y - 0.187, p.x + 0.187, p.y + 0.187);
    }
  }
  for (let [a, b] of [
    [-239.74, -223.56],
    [-220.93, -207.84],
    [-205.24, -198.48],
  ]) {
    nursery.lawn(452.46, a, 2.82, b - a, 0.166, 0.974);
    nursery.ribbon(new V(452.196, a, 0.123), new V(452.196, b, 0.123), 0.39, 0.047, true);
  }
  nursery.ribbon(new V(442.65, -214.78, 0.123), new V(442.65, -206.21, 0.123), 1.27, 0.051);
  nursery.lawn(308.599, -378.27, 4.38, 18.601, 0.148);
  nursery.lawn(308.597, -353.692, 4.419, 18.306, 0.147);
  nursery.lawn(313.198, -381.54, 10.437, 2.923, 0.147);
  nursery.lawn(331.872, -381.59, 10.87, 2.92, 0.147);
  landscapeTree(322.061, -380.083, 0.214, Plane >>> 0, 0.794, 0.929);
  landscapeTree(335.52, -380.173, 0.214, Broad >>> 0, 0.827, 0.948);
  landscapeTree(310.452, -351.08, 0.214, Linden >>> 0, 0.664, 0.819);
  for (let s of [-1, 1]) {
    for (let t of [10, 20]) {
      let x = 420.54 + s * (t === 20 ? 14.16 : t);
      tree(x, -376.341, 0.22, 0.809, Sugar, false);
      nursery.soil(new V(x, -376.341, 0.245), 0.72);
      tree(145.414 + s * t, -226.725, 0.119, 0.57, Birch, false);
    }
  }
  for (let x of [226.3, 234.69, 252.27, 268.57, 282.71]) {
    landscapeTree(
      x,
      -375.71,
      0.185,
      nursery.d.pick([Plane, Linden, Norway]) >>> 0,
      nursery.d.sample(0.73, 0.91),
      nursery.d.sample(0.769, 0.987),
    );
    if (x >= 282) {
      landscapeTree(283.65, -352.14, 0.102, Sugar >>> 0, 0.78, 0.813);
    }
  }
  for (let [x, y, end] of [
    [289.82, -274, -249],
    [289.82, -241, -218],
    [290.22, -323, -317],
    [290.22, -347, -334],
    [289.63, -373, -352],
    [310.24, -236, -220],
    [310.24, -213, -205],
    [310.24, -293, -284],
    [310.24, -309, -300],
    [310.24, -332, -320],
  ]) {
    nursery.ribbon(new V(x, y, -0.041), new V(x, end, -0.041), 1.414, 0.163, false, 0.966);
  }
  let copse = (x, y, end, width, trees) => {
    let z = 0.129;
    const gap=y< -180 && y> -183 ?
      x===328.03?[357.63,364.271]:x===378.21?[388.829,396.95]:x===404.57?[414.529,418.481]:null : null;
    const reservedX=t=>gap && t>gap[0]-0.18 && t<gap[1]+0.18;
    nursery.lawn(x, y, end - x, width, z, 0.724, gap);
    let line = y + width * 0.52;
    if (trees) {
      for (let t = x + Math.min(4, (end - x) * 0.5); t < end - 0.94; t += nursery.d.sample(8.79, 13.63)) {
        let size = nursery.d.sample(0.795, 1.049);
        let id = nursery.d.pick([Linden, Chestnut, Plane, Sugar, Norway]) >>> 0;
        const trunk=reservedX(t) ? gap[0]-3.102 : Math.hypot(t-279.81,line+91.12)<0.085?274.29:t;
        landscapeTree(trunk, line, z + 0.069, id, size, size * nursery.d.sample(0.982, 1.132));
      }
    }
    for (let p = x + 0.24; p < end - 0.31; ) {
      let length = Math.min(nursery.d.sample(0.997, 3.833), end - p);
      for (let t = p; t < p + length; t += nursery.d.sample(0.311, 0.713)) {
        let b = line + nursery.d.sample(-0.31, 0.34);
        if (!reserved(t, b, 0.18)) {
          nursery.clump(
            new V(reservedX(t)?gap[0]-0.491-(gap[1]-t)*0.548:t, b, z + Nursery.mound(t - x, b - y, end - x, width)),
            nursery.d.next() % 7 | 0,
            nursery.d.sample(0.49, 0.932),
          );
        }
      }
      p += length + nursery.d.sample(1.65, 4.61);
    }
  };
  for (let [a, b] of [
    [211.57, 231.09],
    [239.768, 258.231],
    [262.775, 287.184],
  ]) {
    copse(a, -92.482, b, 2.618, true);
  }
  copse(212.41, -107.14, 241.73, 1.016, true);
  copse(247.76, -106.641, 265.73, 0.698, true);
  for (let [a, b] of [
    [227.1, 240.7],
    [246.2, 262.12],
    [267.31, 281.29],
    [285.19, 294.69],
    [328.03, 372.98],
    [378.21, 399.5],
    [404.57, 440.76],
  ]) {
    copse(a, -182.54 + 0.0051 * (a - 319), b, 1.639, true);
  }
  for (let [a, b] of [
    [231.22, 255.04],
    [259.76, 291.33],
    [361.14, 377.98],
    [382.73, 404.84],
    [409.98, 441.14],
  ]) {
    copse(a, -201.24 + 0.0052 * (a - 319), b, 2.315, true);
  }
  for (let t of g.placements) {
    let p = t.origin.clone();
    if (p.x < 529.27 || p.x > 530.99 || p.y < 150.61 || p.y > 218.89 || t.detailDistance != 20) {
      continue;
    }
    t.model = (nursery.singles + (t.model % 4)) >>> 0;
    if (p.x < 530.014) {
      t.origin.x += 0.365;
    }
    t.scaleXY *= 0.976;
    t.scaleZ *= 0.941;
    t.origin.x += 0.108 * Math.sin(t.origin.y * 6.1);
  }
  for (let [a, b] of [
    [150.85, 179.24],
    [193.64, 205.34],
  ]) {
    for (let y = a + 0.38; y < b - 0.42; y += nursery.d.sample(0.669, 1.13)) {
      for (let s of [-1, 1]) {
        let bend = court(y);
        let x = (s < 0 ? 531.657 + bend.lo : 535.28 - bend.hi) + nursery.d.sample(-0.069, 0.076);
        let z = s < 0 ? 0.132 : 0.14;
        if (nursery.d.sample() < 0.56) {
          nursery.put(
            (nursery.litter + (nursery.d.next() % 5)) >>> 0,
            new V(x, y, z),
            nursery.d.sample(0.48, 0.851),
            0.82,
            14,
            PI * 0.5 + nursery.d.sample(-0.26, 0.26),
          );
        }
        nursery.put((nursery.turf + (nursery.d.next() % 5)) >>> 0, new V(x, y, z - 0.007), 0.37, 0.776, 14, PI * 0.5);
      }
    }
  }
  for (let [a, b] of [
    [200.44, 204.58],
    [212.39, 219.14],
  ]) {
    for (let x = a + 0.256; x < b - 0.199; x += nursery.d.sample(0.388, 0.633)) {
      // Wrap the bed along the return. The 2.025 m Faculty Club side
      // entrance and its hedge gap must stay clear of both clumps and trunks.
      const place = x > 216.109 ? new V(215.648 - (x - 216.109), -14.382, 0.131) : new V(x, -12.404, 0.131);
      nursery.clump(place, nursery.d.next() % 4 | 0, nursery.d.sample(0.756, 0.957));
    }
  }
  boxwood(nursery);
  laneway(nursery);
  {
    let garden = new Garden(nursery);
    garden.whitney();
    for (let p of objects) {
      p = robartsPlant(p);
      let root = new V(p.x, p.y, p.z);
      let tag = Math.trunc(p.tag);
      if (tag == 1) {
        garden.tree(root.clone(), Math.trunc(p.k), p.w);
      }
      if (tag == 2) {
        garden.sapling(root.clone(), p.w);
      }
      if (tag == 3) {
        garden.boulder(root.clone(), p.k);
      }
      if (tag >= 4 && tag <= 7) {
        garden.edge(root.clone(), root.add(new V(Math.cos(p.yaw), Math.sin(p.yaw), 0).scale(p.k)), p.w, 1, tag - 4);
      }
    }
    // #17 234–265 s. Keep the plinth, bridge and ramp open. Trees
    // continue west of the stairs and east of the Astronomy walk.
    for (let i = 0; i < 4; i++) {
      garden.tree(new V(401.151 + i*3.174,-177.661 - i*0.236,0.128),i%2?Linden:Elm,10.32+i*0.527,0.291);
    }
    garden.tree(new V(397.91, -178.028, 0.142), Sugar, 13.07, 0.461);
    garden.tree(new V(372.74, -180.598, 0.138), Plane, 12.426, 0.439);
    for(const x of [407.124,414.622,424.118,432.129,447.021])
      garden.tree(new V(x,-118.022-2.622*Math.sin(x),0.134),x>433?Sugar:Plane,12.121+1.7*Math.sin(x*0.3),0.372);
    garden.tree(new V(399.49, -140.291, 0.12), Sugar, 11.262, 0.369);
    garden.tree(new V(387.229, -121.413, 0.12), Budding, 12.412, 0.317);
    garden.tree(new V(391.831, -120.511, 0.12), Elm, 10.237, 0.236);
    for (let a of [385.329, 398.431]) {
      for (let i = 0; i < 4; i++) {
        let y = -82.635 - i * 9.774;
        garden.edge(new V(a, y, 0.121), new V(a, y - 8.791, 0.121), 0.91, 1, i & 1 ? 1 : 0);
      }
    }
    garden.edge(new V(386.49, -92.51, 0.121), new V(386.49, -70.55, 0.121), 1.41, 1, 3);
    garden.edge(new V(399.927, -64.576, 0.121), new V(399.943, -75.57, 0.121), 1.132, -1, 3);
    garden.edge(new V(388.413,-161.49,0.165),new V(388.413,-142.77,0.165),0.61,1,3);
    for(const p of [new V(386.354,-182.93,0.145),new V(401.923,-180.617,0.134)])
      garden.boulder(p,1.034);
    for (let i = 0; i < 6; i++) {
      let x = 331.03 + 7.279 * i;
      garden.tree(new V(x, -48.493, 0.113), i % 3 ? Sugar : Linden, 10.84 + 0.617 * i, 0.327);
      garden.edge(new V(x - 0.867, -48.733, 0.116), new V(x + 3.617, -48.631, 0.116), 0.826, 1, i % 3 ? 1 : 3);
      if (i < 4) {
        garden.tree(new V(x + 2.418, -63.527, 0.097), i % 3 ? Norway : Plane, 10.47 + 0.43 * i, 0.318);
      }
    }
    for (let x of [389.433, 395.622, 401.447]) {
      garden.tree(new V(x, -48.222, 0.12), Linden, 7.21, 0.174);
    }
    for (let y of [-182, -169, -157]) {
      garden.tree(new V(633.91 + (y + 170) * 0.13, y, 0.11), Oak, y < -160 ? 13.22 : 17.837, 0.541);
    }
    for (let i = 0; i < 8; i++) {
      let y = 111.688 + i * 11.276;
      // Slender juvenile row in #171, 598–610. The first position
      // used to emerge through the accessible parking bay.
      if (i < 5)
        garden.tree(new V(686.618, i === 0 ? 119.126 : y, 0.133), Whip, [4.2, 5.32, 5.8, 5.173, 6.7][i], 0.048);
      else garden.tree(new V(686.271, y, 0.129), i % 2 ? Whip : Budding, i % 2 ? 7.21 : 9.412, 0.153);
      if (i >= 5) garden.edge(new V(687.427, y - 3.921, 0.13), new V(687.431, y + 4.644, 0.13), 1.19, 1, i & 1 ? 0 : 1);
      if (i % 2 == 0) {
        garden.tree(
          i === 6 ? new V(696, 191, 0.133) : i === 2 ? new V(699.81, 148.65, 0.133) : new V(699.219, y + 4.241, 0.12),
          i ? Linden : Sugar,
          i ? 12.99 : 9.838,
          0.441,
        );
      }
    }
    towerBeds(garden);
    garden.edge(new V(698.167, 106.329, 0.114), new V(698.167, 121.434, 0.114), 1.253, -1, 1);
    garden.edge(new V(712.719, 96.435, 0.095), new V(719.806, 96.42, 0.095), 1.473, 1, 3);
    garden.edge(new V(682.729, 41.736, 0.102), new V(682.729, 71.447, 0.102), 1.139, -1, 1);
    garden.edge(new V(692.48, 292.206, 0.11), new V(709.993, 292.582, 0.11), 0.813, -1, 3);
    garden.edge(new V(724.96, 293.997, 0.11), new V(724.962, 301.49, 0.11), 1.214, -1, 2);
    garden.edge(new V(695.694, 341.238, 0.107), new V(713.117, 341.309, 0.107), 1.19, 1, 3);
    garden.edge(new V(718.581, 341.33, 0.107), new V(725.73, 341.36, 0.107), 1.19, 1, 3);
    garden.edge(new V(696.35, 333.482, 0.106), new V(708.81, 333.482, 0.106), 0.816, 1, 1);
    garden.edge(new V(688.63, 266.411, 0.111), new V(710.664, 266.918, 0.111), 1.67, 1, 0);
    garden.edge(new V(722.181, 266.512, 0.104), new V(737.17, 266.528, 0.104), 1.381, 1, 0);
    garden.tree(new V(697.8, 340.11, 0.103), Elm, 11.64, 0.32);
    garden.tree(new V(728.258, 336.926, 0.104), Linden, 8.923, 0.252);
    garden.tree(new V(730.768, 246.829, 0.104), Sugar, 15.776, 0.46);
    garden.tree(new V(1020.386, 370.713, 0.128), Crimson, 6.36, 0.151);
    garden.tree(new V(1068.571, 369.355, 0.471), Budding, 5.417, 0.152);
    garden.tree(new V(1062.617, 369.374, 0.469), Budding, 3.711, 0.109);
    garden.edge(new V(1033.722, 368.812, 0.469), new V(1046.673, 368.872, 0.469), 1.09, 1, 1);
    garden.edge(new V(1054.781, 369.016, 0.469), new V(1072.173, 369.087, 0.469), 1.21, 1, 2);
    garden.edge(new V(687.74, 105.63, 0.114), new V(690.734, 105.63, 0.114), 1.023, 1, 3);
    garden.edge(new V(687.981, 106.461, 0.114), new V(690.33, 106.461, 0.114), 0.64, -1, 1);
    garden.edge(new V(703.53, 111.82, 0.115), new V(703.438, 123.24, 0.115), 1.02, -1, 1);
    corridor(garden);
    huronTrees(garden);
    westGardens(garden);
  }
  {
    class StreetTree {
      constructor(x = 0, form = 0, width = 0, height = 0) {
        this.x = x;
        this.form = form;
        this.width = width;
        this.height = height;
      }
    }
    let bloorRow = [
      new StreetTree(752, Elm, 0.76, 0.93),
      new StreetTree(766, Sugar, 0.62, 0.84),
      new StreetTree(781, Birch, 0.98, 1.03),
      new StreetTree(792, Elm, 0.69, 0.82),
      new StreetTree(807, Sugar, 0.59, 0.85),
      new StreetTree(826, Amber, 0.72, 0.87),
      new StreetTree(842, Birch, 0.91, 1.08),
      new StreetTree(864, Open, 0.61, 0.89),
    ];
    for (let s of bloorRow) {
      landscapeTree(s.x, siteAxis(s.x) + 8.32, 0.183, s.form >>> 0, s.width, s.height, true);
    }
  }
  {
    class Crown {
      constructor(x = 0, y = 0, form = 0, reach = 0, height = 0) {
        this.x = x;
        this.y = y;
        this.form = form;
        this.reach = reach;
        this.height = height;
      }
    }
    let row = [
      new Crown(310.55, -38.53, Open, 3.62, 10.8),
      new Crown(310.55, -53.16, Elm, 1.87, 5.73),
      new Crown(310.55, -66.08, Budding, 2.91, 9.26),
      new Crown(313.14, -58.2, Open, 2.31, 6.85),
      new Crown(324.25, -57.6, Whip, 1.14, 4.62),
      new Crown(327.45, -67.29, Birch, 2.24, 9.88),
      new Crown(327.45, -49.84, Elm, 2.13, 6.13),
      new Crown(327.45, -41.15, Broad, 4.24, 11.98),
      new Crown(331.03, -48.49, Linden, 2.89, 9.56),
      new Crown(333.45, -63.53, Plane, 3.47, 9.91),
      new Crown(338.31, -48.49, Sugar, 4.93, 10.34),
    ];
    for (let t of g.placements) {
      if (t.model >= modelCount >>> 0 && t.detailDistance != 62) {
        continue;
      }
      if (t.origin.x < 309 || t.origin.x > 339 || t.origin.y < -68 || t.origin.y > -38) {
        continue;
      }
      for (let s of row) {
        if (Math.abs(t.origin.x - s.x) > 0.045 || Math.abs(t.origin.y - s.y) > 0.045) {
          continue;
        }
        let h = habit[s.form];
        t.model = s.form >>> 0;
        t.scaleXY = s.reach / h.reach;
        t.scaleZ = s.height / h.height;
        t.detailDistance = Math.max(t.detailDistance, 36);
        break;
      }
    }
  }
  eastTrees(g);
}

// The same three tuft prototypes vary in mass, azimuth and height.
// Keep the flagstone gaps open, especially the field access at Y=138.
function towerBeds(garden) {
  const d = new Dice(171610);
  const models = [0, 1, 2].map((i) =>
    prototype(garden.g, (fine) => {
      const rng = new Dice(9402 + i);
      sedge(new V(), rng, 0.318 + i * 0.047, 0.492 - i * 0.058, fine ? 51 : 15, fine);
      sedge(new V(0.176, 0.098, 0), rng, 0.306, 0.312, fine ? 24 : 8, fine);
      if (i === 1) hosta(new V(-0.137, 0.147, 0), rng, 0.611, fine, 1);
    }),
  );
  for (const [a, b] of [
    [117.985, 136.934],
    [139.55, 155.032],
  ]) {
    for (let y = a; y < b; y += 0.421) {
      for (let j = 0; j < 5; j++) {
        const x = 685.623 + j * 0.706 + d.sample(-0.118, 0.123);
        const size = d.sample(0.77, 1.42);
        if (d.sample() < 0.11) continue;
        garden.n.put(
          models[d.next() % 3],
          new V(x, y + d.sample(-0.134, 0.134), 0.132),
          size,
          d.sample(0.73, 1.46),
          19,
          d.sample(0, 6.28),
        );
      }
    }
  }
  for (let y = 126.12; y < 136.21; y += 0.416) {
    for (let x = 699.615; x < 705.866; x += 0.621) {
      const scale = d.sample(0.63, 1.51);
      garden.n.put(
        models[d.next() % 3],
        new V(x + d.sample(-0.19, 0.183), y + d.sample(-0.14, 0.14), 0.132),
        scale,
        scale,
        18,
        d.sample(0, 6.28),
      );
    }
  }
  garden.edge(new V(698.612, 125.896, 0.133), new V(698.612, 136.534, 0.133), 1.132, -1, 2);
}
