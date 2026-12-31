import {collegeFloor} from '../../world/campus/downtown/streets/college-profile.js';
import { cityFloor, closeToDistrict } from './downtown/streets.js';
import {cumberlandHeight} from './cumberland-link.js';
import {bayJunctionZ} from './bay-junctions.js';
import {harbordApproach,harbordTop} from './harbord-junction.js';
import {beverleyLaneZ} from '../spadina-beverley.js';
import {serviceHeight} from './station-service.js';
import { bayApproachZ } from './college-bay.js';
import { fireLevel } from './fire-apron.js';
import { belowAwning } from './college-awning.js';
import {yardWalk} from './college-service.js';
import { sussexLanding } from './sussex-west.js';
import { oslerLanding } from './huron-455.js';
import { robertLanding } from './robert-village.js';
import { collegeReturnLanding } from './college-returns.js';
import { rossSouthLanding } from './ross-south.js';
import { gageLanding } from './gage.js';
import { oldAdminLanding } from './old-admin.js';
import { stewartSurface } from './college-south.js';
import { galbraithSurface, arcadeGrade } from './galbraith.js';
import {jccSurface} from './jcc.js';
import {crossingLip,raisedCrossing} from './crescent-crossing.js';
import {stoop} from './crescent-houses.js';
import {crescentRoadHeight} from './arc.js';
import {sussexHeight} from './sussex.js';
import {southernStreet,linkFloor} from '../spadina-corridor.js';
import { annexZone, northGrade } from '../spadina.js';
import { parkLevel } from './quad-park.js';
import { eastLevel } from './quad-east.js';
import { northSideLevel } from './north-side29.js';
import { brunswickLevel } from './brunswick-park.js';
import { majorLevel } from './major-park.js';
import { howlandLevel } from './howland-park.js';
import { bloorRecess } from './bloor-recesses.js';
import { bloorStair } from './bloor-stairs.js';
import { sushiLanding } from './sushi-entry.js';
import {inYonge,yongeSurface} from './yonge.js';
import { turnHeight } from './bathurst-turn.js';
import { curbAt, bookshop, bookshopLevel, mezcalero, mezcaleroLevel } from './bloor-road.js';
import {richmondGrade} from './richmond.js';
import { inExtension, axisSurface } from './axis.js';
import { nearTrinity, trinityLevel } from './trinity.js';
import { civicLevel } from './civic-stairs.js';
import { parkWestLevel } from './park-west.js';
import { collegeWestLevel } from './west.js';
import { westLevel } from './quad-west.js';
import { coreLevel } from './quad-core.js';
import { robartsLevel } from './robarts.js';
import { prattLevel, annesleyLevel, masonLevel, oldVicLevel, vicLandingLevel } from './park-steps.js';
import { stationLevel } from './museum.js';
import { circleLevel } from './circle.js';
import { bloorSteps } from './bloor.js';
import { legislativeSteps } from './legislature.js';
import { danielsApron,danielsWalk } from './heritage-levels.js';
import { irwinGrade } from './irwin.js';
import { hockey } from './site-levels.js';
import { standLevel } from './grandstand.js';
import { courtLevel } from './court-grade.js';
import { sideStep } from './college-entry.js';
import { walkLevel } from './philosophers.js';
import { groundAt } from './corridor.js';
import { wilsonStep } from './wilson.js';
import { bridgeSurface } from './bridge.js';
import { collegeSteps } from './college-steps.js';
import { robert, spadina, huron, george, axis } from './plan.js';
import { clamp } from '../../engine/geometry/math.js';
import { kofflerApron } from './koffler-apron.js';
import { northLevel } from './north-walk.js';
import { stairHeight } from './stair-height.js';
import { seatPaving, plazaTop, vestibule, entrance, north, siteAxis, crown, bloorApproachGrade, garden } from './site-levels.js';
import { ground, top, authored, terrace, R } from './trail-grade.js';
import { accessible, grade } from './paths.js';
import { onBahenStair } from './bahen.js';

export class Block {
  constructor(start = 0, end = 0, kerb = 0, inner = 0, outer = 0, limit = 0) {
    this.start = start;
    this.end = end;
    this.kerb = kerb;
    this.inner = inner;
    this.outer = outer;
    this.limit = limit;
  }
}

export const robertHalf = 4.25;

export const spadinaHalf = 13.75;

export const huronHalf = 4.25;

export const georgeHalf = 6;

export const west = new Block(robert + robertHalf, spadina - spadinaHalf, 3.62, 7.8, 9.84, 10.25);

export const east = new Block(spadina + spadinaHalf, huron - huronHalf, 4.25, 7.58, 9.22, 9.62);

export const corner = 4.8;

export const radius = 2.72;

export const commonStart = huron + huronHalf;

export const commonEnd = george - georgeHalf;

export const pathStart = 326.15;

export const plaza = 425;

export const pathAxis = 2.1;

export const pathHalf = 1.06;

export const driveStart = 224;

export const driveEnd = 235.3;

export class Entrance {
  constructor(start = 0, end = 0, southOnly = false) {
    this.start = start;
    this.end = end;
    this.southOnly = southOnly;
  }
}

export const entries = [
  new Entrance(63.65, 66.88, false),
  new Entrance(95.3, 101.3, false),
  new Entrance(103.5, 109.6, true),
  new Entrance(190, 195.4, true),
  new Entrance(driveStart, driveEnd, true),
];

export const flare = 0.82;

export const grassEdge = 0.119;

export const roadEdge = 0.002;

export function unit(x) {
  return clamp(x, 0, 1);
}

export function blend(a, b, x) {
  let t = unit((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

export function pulse(x) {
  return Math.exp(-x * x);
}

export function groundRoad(x, d, b) {
  let k = unit(d / b.kerb);
  let end = blend(0, 1.6, Math.min(x - b.start, b.end - x));
  let wheel = 0.0039 * pulse((Math.abs(d - 1.94) - 0.74) / 0.205);
  let noise = 0.0015 * Math.sin(2.17 * x - 3.64 * d) + 0.00084 * Math.sin(8.15 * x + 6.4 * d);
  return roadEdge + end * (0.011 * (1 - k * k) - wheel + noise * blend(1, 0.8, k));
}

export function inward(a, b) {
  return radius - Math.hypot(Math.max(0, radius - a), Math.max(0, radius - b));
}

export function ramp(a, b, depth) {
  let q = inward(a, b);
  let landing = Math.max(blend(3.41, corner - 0.11, a), blend(depth - 0.38, depth - 0.02, b));
  return 0.145 - 0.132 * (1 - unit((q - 0.023) / 1.64)) * (1 - landing);
}

export function forecourt(x, side) {
  return x > (side > 0 ? 302.118 : 301) || (side < 0 && x > east.start && x < 176.45);
}

export function drive(x, side) {
  for (let entry of entries) {
    if (side > 0 && entry.southOnly) {
      continue;
    }
    if (x >= entry.start - flare && x <= entry.end + flare) {
      return blend(entry.start - flare, entry.start, x) * blend(entry.end + flare, entry.end, x);
    }
  }
  return 0;
}

export function driveway(x, d, section, side) {
  let run = section.inner - section.kerb;
  return 0.145 - 0.131 * (1 - unit((d - section.kerb) / run)) * drive(x, side);
}

export function groundGarden(x, d) {
  let mound = 0.079 * pulse((x - 184.85) / 1.38) * pulse((d + 5.41) / 0.57);
  return 0.132 + mound + 0.003 * Math.sin(2.41 * x + 8.18 * d);
}

export function meterPad(x, d) {
  return x > 241.8 && x < 242.94 && d < -6.24 && d >= -7.58;
}

// A shortcut leaves the curb opposite the red-brick passage. It is
// narrowest at the road and fans out into loose grit at the sidewalk.
export function shortcutX(d) {
  let u = unit((d - east.kerb - 0.195) / (east.inner - east.kerb - 0.195));
  return 248.136 + 1.961 * u + 0.052 * Math.sin(7.38 * u) + 0.024 * Math.sin(13.14 * u);
}

export function shortcutDistance(x, d) {
  return 0.846 * Math.abs(x - shortcutX(d));
}

export function trafficMargin(x) {
  let wide = 0.133 + 0.195 * blend(196, 213, x) + 0.178 * blend(230, 239, x) - 0.245 * blend(276, 298, x);
  return Math.max(0.06, wide + 0.077 * Math.sin(1.218 * x) + 0.038 * Math.cos(2.306 * x) + 0.026 * Math.sin(4.137 * x));
}

export function swale(x, d, side, b) {
  let u = unit((d - b.kerb - 0.195) / (b.inner - b.kerb - 0.195));
  let hollow = 4 * u * (1 - u);
  let undulation = 0.012 * Math.sin(0.64 * x + side * 2.24 * d) + 0.008 * Math.cos(2.39 * x + d);
  let z = grassEdge + 0.008 * u + hollow * (undulation - 0.039);
  if (side < 0 && b.start > 10) {
    let groove = shortcutDistance(x, d);
    z -= 0.0135 * pulse(groove / 0.153);
    z -= 0.007 * blend(trafficMargin(x) + 0.16, 0.04, b.inner - d);
  }
  return z;
}

// Measured endpoints of the Harbord plate. Model the change of grade
// along the approach rather than a 177 mm wall at the stop line.
export const harbordStart=180,harbordEnd=194.19;
export function harbordGrade(y,z){
  const f=unit((y-harbordStart)/(harbordEnd-harbordStart));
  return z+f*(.179-roadEdge);
}
export function crossing(x, y) {
  if(y>=harbordStart&&y<harbordEnd)
    return harbordGrade(y,Math.abs(x-spadina)<3?.012:roadEdge);
  let u = x - spadina,
    a = Math.abs(u);
  if (a < 3) {
    return roadEdge + 0.01 * unit((3 - a) / 0.092);
  }
  if (a < 3.19 && (y > 12.6 || y < -9.5)) {
    if (u > 0 && y > 0) {
      return 0.114;
    }
    if (u < 0 && y < 0) {
      return 0.114;
    }
  }
  if (a <= 5.34) {
    let q = u < 0 ? y - 12.6 : -9.5 - y;
    if (q >= 0 && q <= 38.2) {
      return 0.014 + 0.161 * unit(q / 2.3);
    }
    if (q > 38.2 && a < 3.19) {
      return 0.114;
    }
  }
  return roadEdge;
}

export function street(x, d, side, b, camera) {
  let a = Math.min(x - b.start, b.end - x),
    t = d - b.kerb;
  if (t < 0) {
    return groundRoad(x, d, b);
  }
  let q = t,
    z = 0.145;
  if (a < corner) {
    q = inward(a, t);
    if (q < 0) {
      return roadEdge;
    }
    z = ramp(a, t, b.limit - b.kerb);
  } else {
    if (forecourt(x, side)) {
      z = 0.145;
    } else {
      if (d < b.inner && drive(x, side) > 0) {
        z = driveway(x, d, b, side);
      } else {
        if (d < b.inner && t > 0.195) {
          if (side < 0 && x >= 176.45 && x < 189.18) {
            if (x <= 183.39 || d >= 7.277) {
              z = 0.145;
            } else {
              z = groundGarden(x, -d);
            }
          } else {
            if (side < 0 && ((x > 208.2 && x < 210.9) || meterPad(x, -d))) {
              z = 0.145;
            } else {
              z = swale(x, d, side, b);
            }
          }
        } else {
          if (d > b.outer) {
            z = side > 0 && x >= 226 ? 0.145 : 0.138;
          }
        }
      }
    }
  }
  if (camera && q < 0.19) {
    z = roadEdge + (z - roadEdge) * blend(0, 0.19, q);
  }
  return z;
}

export function desire(x) {
  return -1.07 + 0.107 * Math.sin(x * 0.392) + 0.06 * Math.sin(0.792 * x);
}

export const courtGrade = -0.662;

export function grassBank(z, d) {
  let t = unit((d - 7.1) / 3.9);
  let f = t * t * (1.84 - 0.84 * t);
  return z + (courtGrade - z) * f;
}

export function mouthMargin(x, d) {
  let r = d > pathAxis ? 1.35 : 0.79;
  let t = clamp(x - pathStart, 0, r);
  return Math.abs(d - pathAxis) - pathHalf - r + Math.sqrt(Math.max(0, t * (2 * r - t)));
}

export function green(x, d) {
  let y = Math.abs(d - desire(x));
  let verge = unit((Math.abs(d - pathAxis) - 1.31) * 1.84);
  let roots = 0.017 * Math.sin(0.6 * x + 2.4 * d) + 0.011 * Math.sin(2.8 * x - 1.1 * d);
  let z = 0.124 + verge * (roots - 0.026 * pulse(y / 0.28) + 0.014);
  if (x < pathStart + 1.35 && mouthMargin(x, d) < 0.059) {
    z = Math.min(z, 0.121);
  }
  if (x >= 364 && x < plaza && d >= 7.1) {
    return grassBank(z, d);
  }
  return z;
}

export const stands = [
  [375.94, 380.58],
  [393.65, 399.93],
];

export function bikePad(x, d) {
  if (d < -4.75 || d > 0.78) {
    return false;
  }
  for (let p of stands) {
    if (x >= p[0] && x <= p[1]) {
      return true;
    }
  }
  return false;
}

export function common(x, d, camera) {
  if (x < 368 && d <= -2.4 && d >= -8.6) {
    return roadEdge;
  }
  if (x < pathStart) {
    let q = x - commonStart,
      u = unit((2 * q) / (pathStart - commonStart));
    let flare = Math.max(-1.09 + 0.84 * u - d, d - 4.83 + 0.51 * u);
    let access = 1 - blend(0, 1.07, flare);
    let z = 0.145 - 0.1418 * access * (1 - u);
    return camera ? roadEdge + (z - roadEdge) * blend(0, 0.072, q) : z;
  }
  if (x >= plaza) {
    let q = commonEnd - x;
    let access = 1 - blend(1.45, 2.56, Math.abs(d - pathAxis));
    let z = 0.145 - 0.132 * access * (1 - unit(q / 1.65));
    return camera ? roadEdge + (z - roadEdge) * blend(0, 0.19, q) : z;
  }
  if (Math.abs(d - pathAxis) <= pathHalf + 0.26 || (x < pathStart + 1.35 && mouthMargin(x, d) <= 0)) {
    return 0.145;
  }
  if (x < 368 && d < -8.6) {
    return 0.142;
  }
  if (bikePad(x, d)) {
    return 0.145;
  }
  if (x >= 368 && d < -5.4) {
    return 0.134;
  }
  if (x >= 347.5 && x <= 349.21 && d > 3.42) {
    return 0.145;
  }
  if (x >= 357.52 && x <= 360.16 && d > 3.42 && d < 5.18) {
    return 0.145;
  }
  if (x >= 368 && x <= 379 && d >= 3.42 && d <= 3.52) {
    return 0.145;
  }
  if (x > 368 && x < 379 && d > 3.52 && d < 7.1) {
    let k = unit((x - 368) / 2.1);
    if (!camera) {
      k = Math.floor(k * 6) / 6;
    }
    return 0.145 - 0.785 * k * unit((379 - x) / 3.2);
  }
  return green(x, d);
}

// St George's east landing descends into the stone crossing. The three
// risers opposite the tower continue into the raised, paved passage.
export const eastKerb = george + georgeHalf;

// St George's east landing descends into the stone crossing. The three
// risers opposite the tower continue into the raised, paved passage.
export const ironLine = 472.275;

export const gateLow = 36.15;

export const gateHigh = 51.1;

export const porch = 472.1;

export const stepRun = 0.37;

export const porchTop = 0.635;

export const rise = (porchTop - 0.145) / 3;

export function eastWalk(x, y, camera) {
  if (y >= 87.31 && x >= 472.18) {
    return 0.145;
  }
  if (x > 491.75) {
    return 0.364;
  }
  if (x > porch - 0.185 && y >= gateLow && y <= gateHigh) {
    let t = (x - porch) / stepRun;
    if (camera) {
      return 0.145 + rise * clamp(t + 0.5, 0, 3);
    }
    let step = Math.trunc(x >= porch) + Math.trunc(x >= porch + stepRun) + Math.trunc(x >= porch + stepRun * 2);
    return 0.145 + rise * step;
  }
  if (x > ironLine && !(y >= -8.978 && y <= -3.18)) {
    return 0.224;
  }
  let q = x - eastKerb;
  let access = 1 - blend(1.37, 2.68, Math.abs(y - pathAxis));
  let z = 0.145 - 0.132 * access * (1 - unit(q / 1.73));
  let base = y > 0.26 && y < 3.94 ? 0.006 : roadEdge;
  return camera ? base + (z - base) * blend(0, 0.19, q) : z;
}

export function robertWalkZ(x, y, camera) {
  let d = robert - robertHalf - x;
  let landing = 1 - blend(1.08, 2.23, Math.abs(Math.abs(y) - 8.82));
  let z = 0.145 - 0.133 * landing * (1 - unit(d / 1.64));
  return camera ? roadEdge + (z - roadEdge) * blend(0, 0.19, d) : z;
}

// Flush crossing at Morrison Hall. The adjacent sidewalk tapers back to
// its usual height within the innermost 1.67 m, clear of the tree beds.
export const morrisonLow = 80.58;

// Flush crossing at Morrison Hall. The adjacent sidewalk tapers back to
// its usual height within the innermost 1.67 m, clear of the tree beds.
export const morrisonHigh = 95.34;

export function morrisonZ(x, y, camera) {
  let t = Math.abs(x - george) - georgeHalf;
  let fall = blend(morrisonLow, 83.24, y) * (1 - blend(92.84, morrisonHigh, y));
  let road = roadEdge + 0.004 * fall;
  if (t < 0) {
    return road;
  }
  let pavement = 0.145 - 0.134 * fall * (1 - unit(t / 1.67));
  return camera ? road + (pavement - road) * blend(0, 0.19, t) : pavement;
}

export function sample(x, y, camera) {
  if (y >= morrisonLow && y <= morrisonHigh && Math.abs(x - george) < 9.81) {
    return morrisonZ(x, y, camera);
  }
  if (x <= robert - robertHalf) {
    return robertWalkZ(x, y, camera);
  }
  let d = y - axis(x);
  let side = d >= 0 ? 1 : -1;
  if (x >= west.start && x <= west.end) {
    return street(x, Math.abs(d), side, west, camera);
  }
  if (x >= east.start && x <= east.end) {
    return street(x, Math.abs(d), side, east, camera);
  }
  if (x >= commonStart && x <= commonEnd) {
    return common(x, d, camera);
  }
  if (x >= george + georgeHalf) {
    return eastWalk(x, y, camera);
  }
  if (Math.abs(x - spadina) < spadinaHalf) {
    return crossing(x, y);
  }
  if (Math.abs(x - george) < georgeHalf && y > 0.26 && y < 3.94) {
    return 0.006;
  }
  if (Math.abs(x - robert) < robertHalf || Math.abs(x - huron) < huronHalf || Math.abs(x - george) < georgeHalf) {
    return roadEdge;
  }
  return 0.145;
}

export function wcGrade(x, y) {
  {
    let z = northLevel(x, y, false);
    if (z > -8) {
      return z;
    }
  }
  return stairHeight(x, y, false, sample(x, y, false));
}

// During wall extraction the dense terrain already includes new paving.
// Supply its current cell directly, before the final bands are serialized.
export function surface(x, y, previous, cell) {
  if (belowAwning(x,y)) return .115;
  if(x>=1493&&x<=1509&&y>=-205.368&&y<=-195.31){
    const z=fireLevel(x,y);
    if(z!=null)return z;
  }
  if (y> -393.04 && y< -382.6 && x>1320.99 && x<1353.01) {
    const bay=bayApproachZ(x,y);
    if (bay!=null) return bay;
  }
  const landing=stewartSurface(x,y)??galbraithSurface(x,y)??oldAdminLanding(x,y)??gageLanding(x,y)??rossSouthLanding(x,y)??collegeReturnLanding(x,y)??robertLanding(x,y)??oslerLanding(x,y)??sussexLanding(x,y)??jccSurface(x,y)??stoop(x,y);
  if(landing>=0)return landing;
  // Use the street section for foot contact. The inherited trail grid
  // supplies the survey clearance used for static wall extraction.
  const approach=harbordApproach(x,y);
  if(approach!==undefined)return approach;
  if(cell===undefined && y>=-88 && y<194.19 && Math.abs(x-spadina)<13.75)
    return crossing(x,y);
  if(y>=194.19 && y<215.896 && x>126.7 && x<164.09)return harbordTop(x,y);
  if(y>=215.896 && y<382.66 && x>131.81 && x<161.68)
    return sussexHeight(x,y)??.149;
  if((x>=161.68&&x<=165.4&&y>=274.18&&y<381.19)||
     (x>=121.89&&x<=189.34&&y>=378.95&&y<=438.38)){
    const h=sussexHeight(x,y);
    if(h!==undefined)return h;
  }
  if(x>192&&x<208&&y> -100&&y< -96){
    const h=kofflerApron(x,y);
    if(h!==undefined)return h;
  }
  if(x>=286.5&&x<=314.75&&Math.abs(y+99.637-.00505*(x-203.1))<3.2)return .0234;
  if(x>=162&&x<=213&&y>=-360.09&&y<=-295.74){
    const h=serviceHeight(x,y);
    if(h!==undefined)return h;
  }
  const raised=raisedCrossing(x,y);
  if(raised!==undefined)return raised;
  if(y>=-285.216&&y<=-284.8&&x>=131.1342&&x<=144.711&&
     y>=-285.216+(x-131.1342)*.416/(144.711-131.1342))return .161;
  if(y< -88&&y> -285&&x>66&&x<221){
    if(x>=210&&x<=220&&y>=-203&&y<=-181){
      const lip=crossingLip(x,y);
      if(lip!==undefined)return lip;
    }
    const apron=danielsApron(x,y);
    if(apron!==null)return apron;
    if(y> -164 && y< -124 && Math.abs(x-spadina)>32){
      const z=danielsWalk(x,y);
      if(z>=0)return z;
    }
    const h=crescentRoadHeight(x,y);
    if(h!==undefined)return h;
  }
  if(y>=340&&y<624&&x>77.4&&x<165.4){
    const h=sussexHeight(x,y);
    if(h!==undefined)return h;
  }
  // The Madison stair spans the 745.76 m Annex edge. Apply the same
  // tread profile on both sides before selecting the district pavement.
  if(y>673&&y<765&&x> -297&&x<211){
    const level=bloorStair(x,y);
    if(level!==null&&level>=0)return level;
  }
  if (annexZone(x,y)) return northGrade(x,y);
  // Southbound shelter extension abuts the original island. Between
  // its nose and College the road is level, outside the boarding curb.
  if(y>=-433.84 && y<=-403.02 && x>=140.858 && x<=142.758)return .189;
  if(y>=-370.28 && y<=-339.46 && x>=149.874 && x<=151.774)return .189;
  if(y>=-439 && y<=-401.46 && x>140 && x<144){
    if(y<=-433.84){
      const z=linkFloor(x,y);
      return z===.145?.021:z;
    }
    return x<142.96?.021:.026;
  }
  if(x>=166.22&&x<=216.194&&y<=-406.683&&y>=-449.216){
    for(const [l,b,r,t,z] of yardWalk)if(x>=l&&x<=r&&y>=b&&y<=t)return z;
  }
  // At the east mouth the last surveyed lane triangles slope from
  // +.116 to +.011. Interpolate only this panel, before the district
  // samples its generic lane height or the old map takes over.
  if(x>=468&&x<=491.811&&y>=-915.801&&y<=-907.062){
    const lane=beverleyLaneZ(x,y);
    if(lane!==undefined)return lane;
  }
  if(y>=-456&&y< -321.8&&x>658.98&&x<1451.761&&!(previous<-.24 || previous>1.22)){
    const h=collegeFloor(x,y);
    if(h!==undefined)return h;
  }
  if(closeToDistrict(x,y)){
    const level=cityFloor(x,y,previous);
    if(level!==undefined)return level;
  }
  if(southernStreet(x,y))return linkFloor(x,y);
  if(y>659&&y<679&&x> -195&&x< -166){
    const z=northSideLevel(x,y);
    if(z!==null&&z>=0)return z;
  }
  if(y>596&&y<668&&x> -292&&x< -88){
    const plaza=x> -194&&x< -169?brunswickLevel(x,y)
      :x> -92?majorLevel(x,y):x< -285?howlandLevel(x,y):null;
    if(plaza!==null&&plaza>=0)return plaza;
  }
  // One and two empty 1/6-m cells between the public footway and
  // the thresholds of 469, 471 and 475. Keep the higher stone step
  // on the west, and the existing closed leaves and rails in scene.js.
  if(x> -149.37&&x< -122.66&&y<619.21&&y>(x< -142.61?618.746:618.913))
    return .18+(x< -142.61?.075:.01)*Math.max(0,Math.min(1,(619.084-y)/(x< -142.61?.334:.167)));
  if(y>618&&y<652&&x< -110&&x> -334){
    const entry=bloorRecess(x,y);
    if(entry!==null&&entry>=0)return entry;
  }
  if (x > -357 && x < -352 && y > 639 && y < 644) {
    const passage = sushiLanding(x,y);
    if (passage !== null) return passage;
  }
  const eastLanding = eastLevel(x,y);
  if(eastLanding !== null) return eastLanding;
  if (x > 1407 && x < 1481 && y > 166 && y < 297) {
    const irwin = irwinGrade(x,y);
    if (irwin != null) return irwin;
  }
  if(x>=1283&&x<=1395.85&&y>=-393.031&&y<=613.12){
    const h=bayJunctionZ(x,y);
    if(h!=null)return h;
  }
  if(inYonge(x,y)) return yongeSurface(x,y);
  if(y>619.21&&y<=bookshop.front-mezcalero.edge&&
      Math.abs(bookshop.origin-x-mezcalero.axis)<.56)return mezcaleroLevel(y);
  if (x < -266 && y>bookshop.front && y<bookshop.lip) {
    const u=bookshop.origin-x;
    if(u>=bookshop.start && u<=bookshop.end) return bookshopLevel(u);
  }
  if(y < -1540){
    const road=richmondGrade(x,y);
    if(road!==undefined)return road;
  }
  if(y>=717.94&&y<=740.402&&x>=1035.31&&x<=1233.95){
    const here=cumberlandHeight(x,y);
    if(here!==undefined)return here;
  }
  if ((y>=673 || y<=-458) && inExtension(x,y)) return axisSurface(x,y);
  if (nearTrinity(x,y)) {
    const level = trinityLevel(x, y);
    if (level !== null) return level;
  }
  if((x>1085&&x<1094&&y> -426&&y< -416)||(x>1037 && x<1077 && y< -47 && y> -311)||(x>715&&x<721&&y>50&&y<56)||(x>1292&&x<1299&&y>-99&&y< -83)){
    const h=civicLevel(x,y);
    if(h!==null)return h;
  }
  const vicLanding = vicLandingLevel(x, y);
  if (vicLanding !== null) return vicLanding;
  if (x > 1046 && x < 1081 && y > 366 && y < 392) {
    const landing = oldVicLevel(x, y);
    if (landing !== null) return landing;
  }
  if (x > 1081 && x < 1092 && y > 326 && y < 332) {
    const landing = prattLevel(x, y);
    if (landing !== null) return landing;
  }
  if (x > 985 && x < 991 && y > 501 && y < 505) {
    const landing = annesleyLevel(x, y);
    if (landing !== null) return landing;
  }
  if (x > 1072 && x < 1077 && y > 108 && y < 111) {
    const landing = masonLevel(x, y);
    if (landing !== null) return landing;
  }
  const westLanding = parkWestLevel(x, y);
  if (westLanding !== null) return westLanding;
  const subway = stationLevel(x, y, previous);
  if (subway !== null) return subway;
  const step = westLevel(x,y) ?? coreLevel(x,y) ?? parkLevel(x,y) ?? collegeWestLevel(x,y) ?? robartsLevel(x, y) ?? circleLevel(x, y) ?? legislativeSteps(x, y) ?? bloorSteps(x, y);
  if (step !== null) return step;
  if (hockey(x, y)) {
    if (y >= 100.94 && y < 200.802 && Math.min(Math.abs(x - 588.663), Math.abs(x - 651.694)) < 31.31) return 0.146;
    return 0.132;
  }
  if (x > 690.96 && x < 710 && y > 449.95 && y < 602.39) return standLevel(x, y, previous);
  if (x > 325 && x < 446 && y > 10 && y < 30) {
    const terrace = courtLevel(x, y);
    if (terrace !== null) return terrace;
  }
  // The arch flags and the Quad sill meet at the same height. Coarse
  // path endpoints can otherwise expose the 21 cm substrate in a slit.
  if (x >= 480.49 && x <= 492.351 && y >= 42.271 && y <= 45.329) return porchTop;
  if (x > 669 && x < 673 && y > 0 && y < 4) {
    const z = sideStep(x, y);
    if (z !== null) return z;
  }
  if (x > 176 && x < 208 && y > -187 && y < -174) {
    const apron = danielsApron(x, y);
    if (apron !== null) return apron;
  }
  // Keep the analytical bank continuous inside fixed stems and rails as
  // well as outside. Free movement still checks the separate wall mask.
  if (x > 95 && x < 193 && y > -177.4 && y < -133.18) {
    const z = terrace(x, y);
    if (z > 0.2) return z;
  }
  if (x > 775 && x < 816 && y > 394 && y < 408) {
    const deck = walkLevel(x, y);
    if (deck !== null) return deck;
  }
  if (x > 762 && x < 808 && y > 285 && y < 565) {
    const bank = groundAt(x, y);
    if (bank > 0.17) return bank;
  }
  if (x >= 195 && x <= 248 && y >= 22 && y <= 49) {
    const stair = wilsonStep(x, y);
    if (stair !== null) return stair;
    const level = cell ?? ground(x, y);
    if (level >= 171 && level <= 250) return 0.72 + (level - 171) * 0.01;
  }
  if (x > 812 && x < 859 && y > -65 && y < 80) {
    const z = bridgeSurface(x, y, previous);
    if (z !== null) return z;
  }
  if (x > 355.88 && x < 370.24 && y > -316.92 && y < -312.78) {
    return x > 356.267 && x < 369.857 && y > -316.52 ? 0.475 : 0.282;
  }
  if (x >= 533.31 && x <= 535.676 && y >= -146.125 && y <= -141.44) {
    return 0.17 + 0.16 * clamp((-141.44 - y) / 0.298 + 0.5, 0, 8);
  }
  if (x >= 525.34 && x <= 529.82 && y >= -230.395 && y <= -225.9) {
    return arcadeGrade(x,y);
  }
  if (x>=531.99 && x<=535.55 && y>=-226.944+.01745*(x-532) && y<=-221.17+.0433*(x-532)) {
    const west=532+.00124*(y+225);
    return .021+.108*clamp((x-west)/(535.55-west),0,1);
  }
  const college = collegeSteps(x, y);
  if (college !== null) return college;
  if (seatPaving(x, y)) {
    return plazaTop;
  }
  if (
    (Math.abs(x - 527.58) < 1.767 && y > -255.84 && y < -230.395)
  ) {
    return 0.176;
  }
  if (x > 400.89 && x < 405.79 && y > -100.26 && y < -60.84) {
    return x < 401.578 || x > 404.37 ? 0.193 : 0.174;
  }
  if (vestibule(x, y)) {
    let f = clamp((y - entrance.y + 0.35) * 1.7, 0, 1);
    return 0.163 + f * 0.026;
  }
  if (y > 610 && y < 650) {
    const approach = bloorApproachGrade(x,y);
    if (approach != null) return approach;
  }
  if (north(x, y)) {
    let d = y - siteAxis(x);
    if(x>-540&&x< -450&&Math.abs(d)<6.06){
      const z=turnHeight(x,d>0?1:-1,Math.abs(d));
      if(z!==undefined)return z;
    }
    if (Math.abs(d) < curbAt(x) - 2.08) return crown(d);
    const measured = cell ?? ground(x, y);
    if (measured && measured !== authored) return top(measured,x,y);
    return Math.abs(d) >= curbAt(x) ? .175 : .12;
  }
  {
    let h = garden(x, y);
    if (h > 0) {
      return h;
    }
  }
  {
    let z = northLevel(x, y, true);
    if (z > -8) {
      return z;
    }
  }
  // The surveyed strip ends halfway up the east flight. Sample the
  // authored profile across all five treads, including on the way down.
  if (onBahenStair(x, y)) return grade(x, y);
  const z = cell ?? ground(x, y);
  if (z && z !== authored) return top(z, x, y);
  if (y < -32) {
    if (accessible(x, y)) return grade(x, y);
    // The last authored cell extends half a grid step past its sample
    // centre. Keep its street profile through that margin. Falling back
    // to the distant Willcocks landing used to create a narrow 34 cm lip.
    if (z === authored && accessible(Math.round(x * R) / R, Math.round(y * R) / R)) return grade(x, y);
  }
  return stairHeight(x, y, true, sample(x, y, true));
}
