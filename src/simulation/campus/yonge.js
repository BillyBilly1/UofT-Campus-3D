import {continuationLevel,victoriaKerb} from './yonge-grade-returns.js';
import {sheardLevel} from './sheard.js';
import {gouldLevel, gouldZ, precinct} from './gould.js';
import { samLanding } from '../../world/campus/buildings/yonge-returns/sam-tile.js';
import {queenWorks} from './queen-works.js';
import { northNetwork, northHeights } from '../../world/campus/buildings/yonge-north/north-network.js';
import { seamLevel } from './yonge-seams.js';
import { walks } from './yonge-walks.js';
import { inWalton } from './walton.js';
import { waltonGrade, crossingGrade, eastDeck, atVictoria, victoriaApron } from '../../world/campus/streets/yonge/dundas.js';
import { inRamsdenLane, laneHeight } from './ramsden-lane.js';
import {
  gardenRings,
  devonian,
  gould,
  vic,
  tmuCourt,
  refuse,
  loops,
  lamps,
  seats,
} from '../../world/campus/buildings/yonge-returns/garden.js';
// Indexed separately from the 6 samples per metre main campus ground.
// The Bloor crossing remains in the original graph and keeps its live traffic.
import { rings as returns, trunks } from '../../world/campus/buildings/yonge-returns/plan.js';
import * as north from '../../world/campus/buildings/yonge-north/plan.js';
import * as mid from '../../world/campus/buildings/yonge-mid/plan.js';
import * as park from '../../world/campus/buildings/yonge-park/plan.js';
import * as college from '../../world/campus/buildings/yonge-college/plan.js';
import * as square from '../../world/campus/buildings/yonge-square/plan.js';
import { bloorGap, branch, profile, rise, roadHeight, armContains, intersections } from './yonge-profile.js';
import { sites, masts, parked, trams, protection } from './yonge-furniture.js';
import { inside } from './axis.js';
// The paved lanes reach farther than the arterial's parametric arms.
// Use the offline street cells only inside the established Yonge district.
// Physical doors, trees, vehicles, hoarding and walls are checked below.
const returnsByCell = new Map();
for (const [id,z,ring] of walks) {
  if (!returnsByCell.has(id)) returnsByCell.set(id,[]);
  returnsByCell.get(id).push([z,ring]);
}
function returnLevel(x,y) {
  const cell=returnsByCell.get(Math.floor(x/32)+4096*Math.floor(y/32));
  if (cell) for(const [z,ring] of cell) if(inside(x,y,ring,0)) return rise(y)+z;
}
const sections = [north, mid, park, college, square];
export const yongeRings = [...sections.flatMap((s) => s.rings), ...returns];
export const yongeStops = sections.flatMap((s) => s.stops);
const bins = new Map();
const key = (x, y) => Math.floor(x / 8) + 4096 * Math.floor(y / 8);
function add(ring) {
  const x = ring.map((p) => p[0]),
    y = ring.map((p) => p[1]);
  const l = Math.min(...x) - 0.248,
    r = Math.max(...x) + 0.248,
    b = Math.min(...y) - 0.248,
    t = Math.max(...y) + 0.248;
  if (!Number.isFinite(l + r + b + t)) throw Error('Yonge invalid footprint ' + ring);
  for (let i = Math.floor(l / 8); i <= Math.floor(r / 8); i++)
    for (let j = Math.floor(b / 8); j <= Math.floor(t / 8); j++) {
      const id = i + j * 4096;
      if (!bins.has(id)) bins.set(id, []);
      bins.get(id).push({ ring, l, r, t, b });
    }
}
const box = (x, y, w, h) =>
  add([
    [x - w, y - h],
    [x + w, y - h],
    [x + w, y + h],
    [x - w, y + h],
  ]);
yongeRings.forEach(add);
trunks.forEach(add);
gardenRings.forEach(add);
add(devonian);
for (const [x, y, k] of refuse) box(x, y, k === 'basket' ? 0.261 : 0.473, k === 'basket' ? 0.264 : 0.367);
for (const [x, y, n] of loops) box(x, y, 0.43, (n - 1) * 0.377 + 0.082);
for (const [x, y] of lamps) box(x, y, 0.111, 0.111);
for (const [x, y] of seats) box(x, y, 1.1, 0.351);
// The analytical approaches run past the Bloor corner walls. Reference the
// same boundaries as bloor-mink. Leave the hoarded, covered footway open.
add([
  [1506.39, 638.99],
  [1545.41, 639.05],
  [1544.54, 678.37],
  [1505.82, 678.12],
]);
add([
  [1570.4, 644.59],
  [1604.81, 645.04],
  [1603.95, 709.06],
  [1569.54, 708.61],
]);
add([
  [1566.4, 537.06],
  [1617.88, 534.31],
  [1618.57, 571.91],
  [1631.61, 572.44],
  [1631.62, 605.91],
  [1611.82, 610.29],
  [1592.2, 608.53],
  [1582.08, 608.53],
  [1580.03, 610.14],
  [1566.4, 610.14],
]);
box(1528.08, 585.045, 17.17, 28.86);
for (const y of [-590, -570]) for (let i = 0; i < 4; i++) box(1499.31 + 14 * i, y + 0.93, 5.37, 0.967);
function vehicle(x, y, length, width, slope) {
  add(
    [
      [-length, -width],
      [length, -width],
      [length, width],
      [-length, width],
    ].map(([u, d]) => [x + u - d * slope, y + d + u * slope]),
  );
}
for (const [x, y, , , slope] of parked) vehicle(x, y, 2.295, 0.975, slope);
for (const [x, y, slope] of trams) vehicle(x - 15.093, y - 15.093 * slope, 15.093, 1.27, slope);
for (const [x, y] of protection) box(x, y, 0.274, 1.225);
for (const [x, y] of masts) box(x, y, 0.11, 0.11);
for (const [x, y, s, k] of sites) {
  const [r, h] = {
    tree: [0.153, 0.153],
    bench: [0.24, 0.91],
    light: [0.132, 0.132],
    plug: [0.15, 0.186],
    bicycle_parking: [0.045, 0.271],
    waste_basket: [0.261, 0.386],
    shelter: [0.048, 0.048],
    ttc: [0.043, 0.043],
  }[k] || [0.25, 0.32];
  box(x, y, r, h);
  if (k === 'shelter') {
    box(x + 1.86 * s, y - 2.85 * s, 0.046, 1.71);
    box(x + 1.18 * s, y - 2.85 * s, 0.236, 0.886);
  }
}
for(const {fence,drums} of queenWorks){
  add(fence);
  for(const [x,y] of drums)box(x,y,.197,.197);
}
for (let k = -3; k <= 3; k++) box(1589.1, -864.373 + k * 1.242, 0.087, 0.087);
function westGarden(x, y) {
  return x > 1407 && x < 1465 && y > -97 && y < 8;
}
function victoria(x, y) {
  return x > 1675.5 && x < 1692 && y > -1438 && y < -1050;
}
function collegeGardens(x, y) {
  return x > 1415 && x < 1555 && y > -590 && y < -500;
}
// The surveyed Gould pedestrian precinct reaches Bond. Retain the
// building polygons and pool as hard boundaries within that apron.
function devonianSquare(x, y) {
  if (x < 1665 || x > 1774 || y < -943 || y > -843) return false;
  // Shared edges must not leave an impassable seam between polygons.
  return (
    inside(x, y, gould) ||
    inside(x, y, vic) ||
    inside(x, y, tmuCourt) ||
    (x >= 1670 && x <= 1726 && y >= -868.6 && y <= -867.8) ||
    (x > 1687.65 && x < 1688.26 && y < -868 && y > -904.58)
  );
}
export function inYonge(x, y) {
  if(x>=1368&&x<1487.82&&y>=-3.3&&y<468.62&&returnLevel(x,y)!=null)return true;
  if (seamLevel(x,y)!=null) return true;
  if (collegeGardens(x, y) || westGarden(x, y) || devonianSquare(x, y)) return true;
  if (x < 1440 || x > 1733 || y < -1526 || y > 2162 || bloorGap(y)) return false;
  // Retain the measured campus graph west of the new lots. A rectangular
  // exclusion here would make the older guide aim at blocked open space.
  if (y >= -458 && y < 753) {
    const bound = y > 520 && y < 729 ? 15.3 : 38;
    if (Math.abs(x - profile(y)[0]) > bound && !branch(x, y, 4.32)) return false;
  }
  return true;
}
// The surveyed street cells predate the west half of the EOR 3628
// turning loop. Use the same rings as the mesh, including the hole
// for island 3627. Keep checking building and tree collisions below.
const scrivener = northNetwork.find(([, name])=>name==='scrivener')[2];
const turningSurfaces = Object.keys(northHeights);
function turningLevel(x,y) {
  if (x<1632 || x>1656 || y<1816 || y>1841) return;
  for (const k of turningSurfaces) {
    for (const polygon of scrivener[k]) {
      if (!inside(x,y,polygon[0],0)) continue;
      if (polygon.length===2 && inside(x,y,polygon[1],0)) continue;
      return rise(y)+northHeights[k];
    }
  }
}
export function yongeBlocked(x, y, district = false) {
  const [c] = profile(y);
  if (!district && (y < -1508 || y > 2146)) return true;
  if (x > 1678 && x < 1732 && y < -939 && y > -1085)
    return (bins.get(key(x, y)) || []).some((q) => inside(x, y, q.ring));
  if (
    !district && Math.abs(x - c) > 38 &&
    !branch(x, y, 4.33) && !inWalton(x,y) &&
    !inRamsdenLane(x, y) && samLanding(x,y) == null &&
    seamLevel(x,y)==null && returnLevel(x,y)==null && turningLevel(x,y)==null &&
    !collegeGardens(x, y) &&
    !westGarden(x, y) &&
    !victoria(x, y) &&
    !devonianSquare(x, y) &&
    !(y < -985 && y > -1058 && x > 1585 && x < 1672) &&
    !(y > 1798 && y < 1876 && x > 1558 && x < 1622) &&
    !(y > 1345 && y < 1420 && x > 1491 && x < 1611) &&
    !(y > 1970 && y < 2012 && x > 1560 && x < 1656)
  )
    return true;
  for (const q of bins.get(key(x, y)) || [])
    if (x >= q.l && x <= q.r && y >= q.b && y <= q.t && inside(x, y, q.ring)) return true;
  return false;
}
export function yongeSurface(x, y) {
  const sheard=sheardLevel(x,y);
  if(sheard!=null)return sheard;
  const stair = samLanding(x,y);
  if (stair != null) return stair;
  if(inWalton(x,y))return waltonGrade();
  const seam=seamLevel(x,y);
  if (seam!=null) return seam;
  const turning=turningLevel(x,y);
  if (turning!=null) return turning;
  const lane = laneHeight(x, y);
  if (lane != null) return lane;
  // Short transition from the existing walkway to the raised unit paving.
  const apron = victoriaApron(x, y);
  if (apron != null) return apron;
  if (x>=1661 && x<1774 && y>=-943 && y< -843) {
    const ramp=gouldLevel(x,y);
    if(ramp!=null)return ramp;
    // Collision polygons include a body margin. A grade needs the
    // exact edge instead, especially where the paving meets Bond.
    if(inside(x,y,precinct,0))return gouldZ;
    if(inside(x,y,vic,0))return .318;
    if(inside(x,y,tmuCourt,0))return .325;
  }
  const z = (y > 645 ? north : y < -920 ? square : y < -405 ? college : mid).level(x, y);
  if (z != null) return z;
  const [c, w] = profile(y);
  if (Math.abs(x - c) <= w) return roadHeight(y);
  const kerb=victoriaKerb(x,y);
  const deck = eastDeck(x, y);
  if (deck != null) return kerb??deck;
  const extension=continuationLevel(x,y);
  if(kerb!=null)return Math.max(kerb,extension??returnLevel(x,y)??0);
  if(extension!=null)return extension;
  for (const j of intersections) {
    const d = x - j.x;
    if (Math.abs(y - j.y) > 67) continue;
    for (const a of j.arms) {
      const end = d * a.s - a.length;
      if (atVictoria(a) && d >= 90) continue;
      if (armContains(j,a,x,y)) {
        const h = roadHeight(y);
        return crossingGrade(j, a, d * a.s, h) ?? h + .017 * Math.max(0, Math.min(8,end+8));
      }
    }
  }
  return returnLevel(x,y) ?? rise(y) + 0.19;
}
