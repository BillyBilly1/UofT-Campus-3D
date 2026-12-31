import {parlour,bayCut} from '../spadina-west/parlours.js';
import {westHouses,doorCentre} from '../../../simulation/campus/crescent-houses.js';
import {crescentHouse,streetDetails} from '../spadina-west/crescent-woodwork.js';
import {casing,doorLeaf,finishFor} from '../spadina-west/joinery.js';
import { M, group } from '../../../engine/geometry/context.js';
import { voussoirs, housesWall, address, housesTone, Random, Finish, entry } from './house-joinery.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Y, X } from '../../../simulation/campus/coordinates.js';
import { tile, quad, face, rod, B } from '../core/geometry.js';
import { roofSlope, vergeBoard, chimney, gutter } from './house-roofs.js';
import { spadina, axis } from '../../../simulation/campus/plan.js';
import { stoneArch } from './house-landmarks.js';
import { approach as _approach, Portland, Brick, divider, Timber, Iron, LowStone } from '../landscape/house-gardens.js';
import { housesPlace, Box, Spirea, Lily, Violet, Hosta, Yew, Hydrangea } from '../landscape/house-flora.js';
import { mewsSurface } from './house-mews.js';

// The visible ends of adjoining blocks use fewer interior partitions.
// Window depths, storey levels and individual roof returns remain explicit.
export function secondaryWindow(w, c, d, sill, h, width, trim, arch = false) {
  let a = c - width * 0.5,
    b = c + width * 0.5;
  w.slab(a - 0.051, b + 0.051, d - 0.137, d + 0.034, sill - 0.012, h + 0.044, new M(trim, 0.122));
  w.flat(a + 0.012, b - 0.012, d + 0.041, sill + 0.051, h - 0.023, new M(0x343335));
  w.flat(a + 0.019, b - 0.019, d + 0.058, sill + 0.052, h - 0.035, new M(0x8f999c, -6));
  w.slab(a, b, d + 0.026, d + 0.077, (h + sill) * 0.5, (h + sill) * 0.5 + 0.076, new M(trim));
  w.slab(a - 0.122, b + 0.122, d - 0.031, d + 0.143, sill - 0.091, sill + 0.011, new M(0xafa090));
  if (arch) {
    voussoirs(w.move(0, d + 0.027), c, h + 0.014, width * 0.5 + 0.057, 0.125, 0.117, 0xc5ad88, 9);
  } else {
    w.slab(a - 0.114, b + 0.114, d - 0.02, d + 0.089, h, h + 0.115, new M(0xa69582));
  }
}

export function neighbour(number, low, high, x, last, height, annex) {
  let width = high - low,
    depth = x - last;
  let e = height - (annex ? 1.12 : 1.39),
    rise = annex ? 2.83 : 2.23;
  let right = Math.trunc(number / 2) % 2;
  let trim = number % 6 ? 0xcfbfa6 : 0x4e514c;
  const palette=finishFor(number);
  const parcel=crescentHouse(number);
  if(palette){
    trim=palette[0];
    rise=parcel[0];
  }
  let w = new housesWall(new V(x, low, 0), Y.clone());
  let brick = tile(parcel?parcel[3]:number % 4 ? 'terracotta' : 'wine', 3.1, number % 8 ? 0xe5d9d0 : 0xc8bbb0);
  let roofDepth = Math.min(depth, annex ? 11.571 : 9.94);
  let roof = number % 4 ? 0x474444 : 0x44484a;
  w.slab(0, width, -roofDepth, bayCut(number)?-.822:palette?-.619:0, 0.109, e, duplicate(brick));
  w.slab(0.234, width - 0.215, -depth, -roofDepth + 0.08, 0.119, e - 0.558, duplicate(brick));
  w.slab(0.17, width - 0.131, -depth - 0.125, -roofDepth, e - 0.637, e - 0.487, new M(0x5b5652));
  w.slab(0, width, -0.113, 0.104, 0.097, 0.701, tile('grit', 2, 0x998775));
  w.slab(0, width, -0.09, 0.112, e - 0.167, e + 0.102, new M(trim));
  w.slab(0, width, -0.069, 0.216, e - 0.094, e + 0.014, new M(0x63574e));
  let ridge = -roofDepth * 0.5;
  for (let x of [0, width]) {
    let a = w.at(x, 0, e),
      b = w.at(x, -roofDepth, e),
      t = w.at(x, ridge, e + rise);
    quad(a.clone(), b.clone(), t.clone(), t.clone(), duplicate(brick));
  }
  let u = w.at(0, ridge, e + rise),
    v = w.at(width, ridge, e + rise);
  roofSlope(w.at(0, 0.222, e - 0.119), w.at(width, 0.222, e - 0.119), v.clone(), u.clone(), roof, 11, number);
  quad(
    u.clone(),
    v.clone(),
    w.at(width, -roofDepth - 0.174, e - 0.059),
    w.at(0, -roofDepth - 0.174, e - 0.059),
    new M(roof),
  );
  let span = width * (annex ? 0.586 : 0.552);
  let left = right ? width - span - 0.18 : 0.18,
    r = left + span,
    mid = (left + r) * 0.5;
  let portal = parcel ? doorCentre(number,width) : right ? left * 0.5 : (r + width) * 0.5;
  let d = parcel?parcel[1]:annex ? 0.796 : 0.775;
  if(!palette)w.slab(left, r, -0.054, d, 0.11, e, duplicate(brick));
  else {
    const half=Math.min(.505,span*.1735);
    const back=bayCut(number)?-.822:-.619;
    for (const [l,b] of [[0,portal-.464],[portal+.464,width]]) {
      if(!bayCut(number)||b<=left||l>=r)w.slab(l,b,back,0,.11,e,duplicate(brick));
      else {
        w.slab(l,left,back,0,.11,e,duplicate(brick));
        w.slab(r,b,back,0,.11,e,duplicate(brick));
      }
    }
    const h=e*.5+.835,cap=Math.min(e-.504,h+2.216);
    for(const [z,t] of [[.11,.69],[3.123,h],[cap,e]])
      w.slab(portal-.464,portal+.464,back,0,z,t,duplicate(brick));
    if(!parlour(w,number,left,r,d,e,brick,trim)){
    w.slab(left,r,-.08,d,.11,1.349,duplicate(brick));
    for(let i=0;i<2;i++){
      const c=left+(i+.5)*span*.5;
      const a=c-span*.25,b=c+span*.25;
      w.slab(a,c-half,0,d,1.349,e,duplicate(brick));
      w.slab(c+half,b,0,d,1.349,e,duplicate(brick));
      for(const [z,t] of [[Math.min(3.565,e*.5-.204),h],[cap,e]])
        w.slab(c-half,c+half,0,d,z,t,duplicate(brick));
    }
    }
  }
  let s = (number===602||number===604||number===608) ? span*.694 : annex ? span * 0.58 : span * 0.556;
  let c = w.at(mid, d + 0.042, e + rise * 0.91);
  let begin = w.at(mid - s, d + 0.043, e),
    end = w.at(mid + s, d + 0.043, e);
  quad(begin.clone(), end.clone(), c.clone(), c.clone(), duplicate(brick));
  for (let side of [-1, 1]) {
    let a = w.at(mid + side * s, d + 0.216, e - 0.02);
    roofSlope(
      a.clone(),
      c.add(w.out.scale(0.174)),
      w.at(mid, ridge * 0.919, e + rise * 0.91),
      w.at(mid + side * s, 0, e),
      roof,
      11,
      number + Math.trunc(side),
    );
    vergeBoard(w, mid + side * s, e, mid, e + rise * 0.91, d + 0.229, 0.143, trim);
  }
  w.slab(mid - s, mid + s, -0.062, d + 0.161, e - 0.126, e + 0.053, new M(trim));
  secondaryWindow(w, mid, d + 0.043, e + 0.17, e + rise * 0.49, 0.688, trim);
  let floor = e * 0.5 + 0.21;
  w.slab(left - 0.031, r + 0.031, 0.082, d + 0.043, floor - 0.069, floor + 0.081, new M(0xb69d7d));
  for (let k = 0; k < 2; k++) {
    let sill = k ? floor + 0.625 : 1.349;
    let head = Math.min(k ? e - 0.504 : floor - 0.414, sill + (annex ? 2.216 : 1.868));
    for (let i = 0; i < 2; i++) {
      let x = left + (i + 0.5) * span * 0.5;
      if(bayCut(number))continue;
      if(palette){
        const b=Math.min(.505,span*.1735);
        casing(w,x-b,x+b,sill,head,d,trim,palette[2],k);
        if(annex)voussoirs(w.move(0,d+.037),x,head+.028,b+.057,.125,.117,0xc5ad88,9);
      } else secondaryWindow(w, x, d, sill, head, Math.min(1.01, span * 0.347), trim, annex);
    }
    if (k) {
      if(palette)casing(w,portal-.464,portal+.464,sill,head,0,trim,palette[2],true);
      else secondaryWindow(w, portal, 0, sill, head, 0.919, trim, annex);
    }
  }
  let level = annex ? 0.793 : 0.634;
  if(palette)doorLeaf(w,portal,level,palette[1],number);
  else {
  w.slab(portal - 0.625, portal + 0.625, -0.104, 0.06, level, level + 2.536, new M(trim));
  w.slab(
    portal - 0.522,
    portal + 0.522,
    0.05,
    0.092,
    level + 0.045,
    level + 2.246,
    new M(number % 4 ? 0x453a2f : 0x354d42),
  );
  w.flat(portal - 0.45, portal + 0.45, 0.102, level + 1.057, level + 2.191, new M(0x708487, -6));
  }
  address(w, portal, palette?.129:.094, level + 2.377, number);
  let steps = annex ? 4 : 3;
  for (let j = 0; j < steps; j++) {
    w.slab(
      portal - 0.748,
      portal + 0.748,
      j * 0.267 - 0.016,
      (j + 1) * 0.267,
      0.128,
      level - j * 0.16,
      tile('bed', 2.3, 0xc3beb5),
    );
  }
  let distance = (x < 0 ? -7.78 : number == 568 ? 128.18 : spadina - 16) - x;
  if(parcel)streetDetails(w,number,portal,left,r,s,e,floor,trim);
  if (annex && (!parcel||parcel[2]==='arch')) {
    for (let side of [-1, 1]) {
      let t = portal + side * 0.709;
      w.slab(t - 0.137, t + 0.137, -0.088, 0.649, 0.113, 2.716, duplicate(brick));
      w.slab(t - 0.161, t + 0.161, -0.069, 0.713, 2.639, 2.759, new M(0xb59e83));
    }
    stoneArch(w.move(0, 0.645), portal, 0.569, 0.631, 2.756, 0.592, 3.636, 0.611, duplicate(brick));
    w.slab(portal - 0.918, portal + 0.918, -0.04, 0.796, 3.638, 3.781, new M(0xbca990));
    w.slab(portal - 0.95, portal + 0.95, -0.06, 0.844, 3.739, 3.826, new M(0x655951));
  }
  let flank = number == 596 ? 0 : width;
  if (number == 596 || number == 590 || number == 130 || number == 108) {
    let side = flank
      ? new housesWall(w.at(flank, 0, 0), X.scale(-1))
      : new housesWall(w.at(0, -roofDepth, 0), X.clone());
    for (let j = 0; j < 3; j++) {
      for (let k = 0; k < 2; k++) {
        secondaryWindow(
          side,
          ((j + 0.5) * roofDepth) / 3,
          0,
          k ? floor + 0.656 : 1.405,
          k ? e - 0.661 : floor - 0.562,
          0.843,
          trim,
        );
      }
    }
  }
  if (annex) {
    let rear = new housesWall(w.at(width, -depth, 0), w.u.scale(-1));
    for (let j = 0; j < 2; j++) {
      for (let i = 0; i < 2; i++) {
        let sill = j ? floor + 0.571 : 1.268;
        secondaryWindow(rear, (i + 0.5) * width * 0.5, 0, sill, sill + 1.858, 0.882, trim);
      }
    }
    rear.slab(0.244, width - 0.228, -0.081, 0.075, 0.123, 0.796, tile('grit', 2.1, 0xb0a394));
    w.slab(left - 0.058, r + 0.058, d - 0.047, d + 0.112, 0.117, 0.831, tile('grit', 2.2, 0xaf9d8a));
    w.slab(left - 0.071, r + 0.071, d - 0.045, d + 0.158, 0.824, 0.954, new M(0xbeae96));
    for (let x of [left + 0.104, r - 0.104]) {
      w.slab(x - 0.105, x + 0.105, 0.053, d + 0.073, 0.964, e - 0.181, duplicate(brick));
      w.slab(x - 0.158, x + 0.158, d - 0.09, d + 0.114, floor - 0.127, floor + 0.118, new M(0xa89377));
      w.slab(x - 0.157, x + 0.157, d - 0.01, d + 0.127, e - 0.257, e - 0.118, new M(0xa99476));
    }
  }
  if (number % 3) {
    chimney(w, right ? width - 0.728 : 0.216, ridge + 0.867, e + rise * 0.269, e + rise + 0.436, duplicate(brick));
  }
  _approach(w, portal, 1.174, steps * 0.267 - 0.05, distance, 0, number % 3 ? Portland : Brick, number);
  w.obstacle(0, width, -depth, d);
  for (let a of [left + 0.417, r - 0.438]) {
    housesPlace(number % 4 ? Box : Spirea, w.at(a, d + 0.466, 0.132), number * 0.46, 0.915, 1.248);
  }
}

export function neighbours() {
  group('Robert / outer terrace');
  neighbour(108, -50.76, -45.06, -11.31, -39.12, 8.27, false);
  for (let i = 0; i < 7; i++) {
    let a = 16.37 + i * 5.19;
    neighbour(130 + i * 2, a, a + 5.19, i < 2 ? -12.49 : i < 5 ? -12.68 : -14.29, -29.92, 7.86, false);
  }
  group('Spadina / surrounding houses');
  neighbour(582, ...westHouses[582], true);
  neighbour(584, ...westHouses[584], true);
  neighbour(586, ...westHouses[586], true);
  neighbour(588, ...westHouses[588], true);
  neighbour(590, ...westHouses[590], true);
  neighbour(596, ...westHouses[596], true);
  neighbour(598, ...westHouses[598], true);
  neighbour(600, ...westHouses[600], true);
  neighbour(602, ...westHouses[602], true);
  neighbour(604, ...westHouses[604], true);
}

export function garage(w, width, length, bays, trim, slats, gable) {
  let brick = tile('terracotta', 3.1, 0xd3c6ba);
  w.slab(0, width, -length, 0, 0.102, 2.883, duplicate(brick));
  w.slab(-0.087, width + 0.087, -length - 0.09, 0.184, 2.82, 2.959, new M(trim));
  w.slab(-0.102, width + 0.102, -length - 0.132, 0.231, 2.926, 3.031, new M(0x504d48));
  if (gable) {
    let a = w.at(0, 0.012, 3.01),
      b = w.at(width, 0.012, 3.01),
      c = w.at(width * 0.5, 0.012, 3.774);
    quad(a.clone(), b.clone(), c.clone(), c.clone(), duplicate(brick));
    quad(
      a.sub(w.out.scale(length)),
      b.sub(w.out.scale(length)),
      c.sub(w.out.scale(length)),
      c.sub(w.out.scale(length)),
      duplicate(brick),
    );
    for (let x of [-0.127, width + 0.127]) {
      let p = w.at(x, 0.218, 2.941);
      face(p.clone(), c.add(w.out.scale(0.206)).sub(p), w.out.scale(-length - 0.36), new M(0x4c4d51));
      vergeBoard(w, x, 2.941, width * 0.5, 3.774, 0.229, 0.117, trim);
    }
  }
  for (let i = 0; i < bays; i++) {
    let a = (width * i) / bays + 0.171,
      b = (width * (i + 1)) / bays - 0.171;
    w.slab(a - 0.082, b + 0.082, -0.041, 0.119, 0.142, 2.748, new M(trim));
    w.slab(a, b, 0.115, 0.144, 0.157, 2.57, new M(0x352d27));
    let rows = 5;
    for (let j = 0; j < rows; j++) {
      let z = 0.156 + 0.477 * j;
      w.slab(a + 0.014, b - 0.014, 0.131, 0.165, z, z + 0.461, new M(housesTone(slats, 0.98 - 0.021 * (j % 2))));
      for (let k = 0; k < 4; k++) {
        let l = a + (b - a) * k * 0.25 + 0.072,
          r = a + (b - a) * (k + 1) * 0.25 - 0.072;
        w.slab(l, r, 0.155, 0.181, z + 0.072, z + 0.394, new M(housesTone(slats, 0.75)));
        w.slab(
          l + 0.026,
          r - 0.026,
          0.179,
          0.191,
          z + 0.097,
          z + 0.363,
          j == rows - 1 ? new M(0x454d52, 0.278) : new M(slats, 0.104),
        );
      }
    }
    w.slab((a + b) * 0.5 - 0.145, (a + b) * 0.5 + 0.145, 0.17, 0.235, 1.041, 1.101, new M(0x383532));
    w.slab(a - 0.156, b + 0.156, 0.102, 0.178, 2.603, 2.732, new M(0xb7a589));
  }
  w.obstacle(0, width, -length, 0.18);
  gutter(w, -0.07, width + 0.08, 0.194, 2.962, new M(0x5e5f5b));
}

export function sideGate(w, width, paint, seed, h = 1.879) {
  let r = new Random(seed >>> 0);
  let n = Math.max(3, Math.trunc(Math.round(width / 0.136)));
  for (let i = 0; i < n; i++) {
    let a = (width * i) / n,
      b = (width * (i + 1)) / n;
    let top = h + r.sample(-0.024, 0.019);
    w.slab(a + 0.003, b - 0.004, -0.055, 0.011, 0.17, top, new M(housesTone(paint, r.sample(0.863, 1.123))));
  }
  for (let z of [0.32, h - 0.257]) {
    w.slab(0, width, -0.107, -0.052, z, z + 0.126, new M(housesTone(paint, 0.907)));
  }
  for (let x of [0, width]) {
    w.slab(x - 0.046, x + 0.046, -0.113, 0.056, 0.128, h + 0.04, new M(housesTone(paint, 0.81)));
  }
  for (let z of [0.39, h - 0.297]) {
    w.slab(0.009, 0.354, 0.013, 0.034, z, z + 0.049, new M(0x493e32, 0.265));
    for (let x of [0.047, 0.279]) {
      rod(w.at(x, 0.027, z + 0.025), w.at(x, 0.044, z + 0.025), 0.011, new M(0x776756), 5);
    }
  }
  w.slab(width - 0.196, width - 0.029, 0.012, 0.042, 1.081, 1.167, new M(0x524637));
  w.obstacle(0, width, -0.087, 0.052);
}

export function mews() {
  group('Willcocks / lanes and service garages');
  for (let sign of [-1, 1]) {
    mewsSurface(63.65, 66.88, sign, 43, 912);
    mewsSurface(95.31, 101.3, sign, 43, 640);
  }
  garage(new housesWall(new V(95.126, 30.87, 0), Y.clone()), 3.677, 5.837, 1, 0x61594b, 0x897c65, false);
  garage(new housesWall(new V(109.42, -11.86, 0), X.scale(-1)), 5.724, 5.081, 2, 0xc6bba5, 0x8e897e, true);
  mewsSurface(103.57, 109.58, -1, 3.909, 204);
  garage(new housesWall(new V(101.56, 19.962, 0), Y.scale(-1)), 3.963, 5.263, 1, 0x526052, 0xc2b8a4, false);
  let laneDoor = new housesWall(new V(0, 15.999, 0), X.clone());
  let pine = new Finish(tile('terracotta', 3.1), 0x455047, 0xc4b397, 0x38463f);
  entry(laneDoor.move(0, 0.218), pine, 102.958, 0.313, 72, 2.839, false);
  laneDoor.slab(102.214, 103.697, -0.041, 0.541, 0.122, 0.313, tile('grit', 2.2, 0xc6bcae));
  laneDoor.obstacle(102.214, 103.697, 0, 0.542);
  _approach(laneDoor, 102.958, 1.163, 0.474, 15.999 - 9.836 - axis(102.958), -0.00372, Portland, 72);
  garage(new housesWall(new V(9.453, 40.243, 0), Y.scale(-1)), 3.627, 5.88, 1, 0x826550, 0xa99681, true);
  B(7.78, 36.443, -0.032, 9.58, 40.416, 0.147, tile('sidewalk', 2.1, 0xb6b0a8));
  for (let j = 0; j < 3; j++) {
    sideGate(new housesWall(new V(94.981, 33.977 + 3.63 * j, 0), Y.clone()), 3.623, 0x776450, 88 + j);
    sideGate(new housesWall(new V(102.01, -11.5 - 3.63 * j, 0), Y.scale(-1)), 3.626, 0x816c52, 18 + j);
    sideGate(new housesWall(new V(93.551, -29.376 + 3.63 * j, 0), Y.clone()), 3.627, 0x6f5946, 30 + j);
    sideGate(new housesWall(new V(67.506, -34.419 - 3.63 * j, 0), Y.scale(-1)), 3.62, 0x726452, 68 + j);
    sideGate(new housesWall(new V(62.132, 27.806 + 3.63 * j, 0), Y.clone()), 3.623, 0x5e5343, 38 + j);
    sideGate(new housesWall(new V(67.522, 35.911 - 3.63 * j, 0), Y.scale(-1)), 3.61, 0x817258, 24 + j);
  }
  sideGate(new housesWall(new V(93.536, -18.236, 0), X.scale(-1)), 3.84, 0x705843, 78);
  for (let x of [
    [48.713, -20.92, 1.924],
    [82.694, -20.62, 2.087],
  ]) {
    sideGate(new housesWall(new V(x[0], x[1], 0), X.scale(-1)), x[2], 0x846848, 18);
  }
  sideGate(new housesWall(new V(62.835, 16.83, 0), Y.clone()), 6.04, 0x654b39, 63, 1.39);
}

export function cornerGround() {
  group('Spadina / west side gardens and storefront approach');
  let north = new housesWall(new V(0, 15.09, 0), X.clone());
  for (let x of [111.4, 115.2]) {
    _approach(north, x, 1.276, 0.87, 15.09 - 9.836 - axis(x), -0.00372, Portland, Math.trunc(x));
  }
  let returnWall = new housesWall(new V(106.87, 19.924, 0), Y.scale(-1));
  secondaryWindow(returnWall, 1.537, 0.023, 4.272, 6.076, 0.981, 0x484a43);
  secondaryWindow(returnWall, 3.426, 0.023, 4.272, 6.076, 0.981, 0x484a43);
  let south = new housesWall(new V(123.14, -15.74, 0), X.scale(-1));
  let door = 123.14 - 118.75;
  let end = axis(118.75) - 9.836 + 15.74;
  _approach(south, door, 1.34, 2.612, end, -0.00372, Brick, 592);
  divider(south, -1.36, door - 0.741, end - 0.612, Timber, 592);
  divider(south, door + 0.741, 13.26, end - 0.612, Timber, 592);
  divider(south, -5.286, -1.34, end - 0.619, Iron, 592);
  divider(new housesWall(new V(128.421, -15.74, 0), Y.clone()), 0, end - 0.632, 0, Iron, 592);
  divider(new housesWall(new V(9.041, -16.25, 0), X.clone()), 0.072, 2.228, 0, LowStone, 101);
  let gen = new Random(108725);
  for (let region = 0; region < 3; region++) {
    let left = region == 0 ? 110.1 : region == 1 ? 119.81 : 125.052;
    let right = region == 0 ? 117.62 : region == 1 ? 124.962 : 127.936;
    for (let i = 0; i < 4; i++) {
      for (let x = left + 0.226; x < right; x += gen.sample(0.653, 1.113)) {
        let y = -9.789 - i * 1.529 + gen.sample(-0.246, 0.26);
        if (i == 3 && region == 1) {
          continue;
        }
        let type =
          i == 0 ? (region == 0 ? Lily : Violet) : i == 2 ? Hosta : i == 3 ? Yew : gen.index(2) ? Hydrangea : Spirea;
        housesPlace(
          type,
          new V(x, y, 0.136),
          gen.sample(-3.14, 3.14),
          gen.sample(0.794, 1.197),
          gen.sample(0.834, 1.389),
        );
      }
    }
  }
  for (let x of [91.34, 92.5, 93.33, 94.26, 102.84]) {
    for (let j = 0; j < 4; j++) {
      let y = -12.122 - j * 1.181 + gen.sample(-0.21, 0.29);
      housesPlace(
        j % 2 ? Yew : Box,
        new V(x, y, 0.136),
        gen.sample(-3, 3),
        gen.sample(0.93, 1.529),
        gen.sample(0.84, 1.46),
      );
    }
  }
  for (let y of [14.7, 13.835, 12.66]) {
    for (let x of [102.09, 104.26, 105.27, 107.29, 108.39, 109.56, 113.56, 116.94]) {
      housesPlace(
        y > 14 ? Spirea : Hosta,
        new V(x, y, 0.136),
        gen.sample(-3, 3),
        gen.sample(0.72, 1.19),
        gen.sample(0.7, 0.97),
      );
    }
  }
}
