import {collegePole} from './downtown/college.js';
import {bridgeGrade} from '../../world/campus/downtown/east/bridge-plan.js';
import { cityBarrier, cityFloor, closeToDistrict } from './downtown/streets.js';
import {henrySpindles} from './downtown/henry-porches.js';
import {retainedWall} from './downtown/retained.js';
import {surface as facadeFloor} from './grade.js';
import {facades} from './wall-sections.js';
import {onTrunk} from './trail-grade.js';
import {sussexDoor} from './sussex-doors.js';
import { brunswickSolid } from './brunswick-solid.js';
import { belowAwning } from './college-awning.js';
import { sussexLanding } from './sussex-west.js';
import { oslerLanding } from './huron-455.js';
import { robertLanding } from './robert-village.js';
import { collegeReturnLanding } from './college-returns.js';
import { walmerBlocked } from './walmer-place.js';
import { rossSouthLanding } from './ross-south.js';
import { collegeRowSolid } from './college-row.js';
import { gageLanding } from './gage.js';
import { oldAdminLanding } from './old-admin.js';
import { stewartSurface } from './college-south.js';
import { galbraithSurface } from './galbraith.js';
import {jccSurface} from './jcc.js';
import {stoop} from './crescent-houses.js';
import {southernStreet} from '../spadina-corridor.js';
import { annexZone } from '../spadina.js';
import { annexWall, collegeThreshold } from './annex.js';
import { parkPassage } from './quad-park.js';
import { eastPassage } from './quad-east.js';
import { westPassage } from './quad-west.js';
import { diningSurface } from './trinity.js';
import { corePassage } from './quad-core.js';
import { northSideLevel } from './north-side29.js';
import { brunswickLevel } from './brunswick-park.js';
import { majorLevel } from './major-park.js';
import { howlandLevel } from './howland-park.js';
import { bloorRecess } from './bloor-recesses.js';
import { bloorStair } from './bloor-stairs.js';
import { sushiBarrier } from './sushi-entry.js';
import {inYonge,yongeBlocked} from './yonge.js';
import { bookshop, mezcalero } from './bloor-road.js';
import { inExtension, axisBlocked } from './axis.js';
import { stationBarrier } from './museum.js';
import { gardinerPlanter } from './park-west.js';
import { standCollision } from './grandstand.js';
import { onDeck, rail } from './bridge.js';
import { collides } from '../barriers.js';
import { Spawn } from './coordinates.js';
import { clamp } from '../../engine/geometry/math.js';
import { walkY, axis, huron, george } from './plan.js';
import { seatPaving, vestibule, north, garden } from './site-levels.js';
import { walkable } from './north-walk.js';
import { ground, finalized } from './trail-grade.js';
import { accessible } from './paths.js';

// Number keys progress west to east. The opening view follows clip 163
// just east of the concrete forecourt in front of New College.
export const starts = [
  new Spawn(188.44, -7.57, 7, 2),
  new Spawn(18.8, -8.42, 20, 5),
  new Spawn(127.2, -7.05, 34, 2),
  new Spawn(254.42, -8.34, 7, -1),
  new Spawn(331.53, 1.49, 0, 3),
  new Spawn(454.8, 2.22, 177, 3),
];

export const detailsViews = [
  new Spawn(48.11, 3.1, 79, 9),
  new Spawn(178.4, -4.49, -68, 20),
  new Spawn(284.4, -8.8, 152, 3),
  new Spawn(430.05, 3.7, 63, 11),
];

export const routeBegin = 8.05;

export const routeEnd = 455.0;

export function easeBand(x, lo, hi) {
  let t = clamp((x - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
}

export function walkLine(x, side) {
  let y = walkY(x, side);
  let k = easeBand(x, 118, 130) - easeBand(x, 159, 170);
  y += (side * (side > 0 ? 10.1 : 7) - y) * k;
  let entry = side > 0 ? 7.9 : -7.75;
  let n = easeBand(x, 302, 311);
  y += (entry - y) * n;
  y += (axis(x) + 2.1 - y) * easeBand(x, 311, 327);
  return y;
}

export function routeY(x) {
  return walkLine(x, -1);
}

// A pedestrian looks into the upcoming side streets, then back at the path.
// This is an offset to the player's own yaw and pitch. Turning the mouse
// during a guided walk therefore keeps the adjusted framing.
export function streetView(x) {
  let yaw = 57.29578 * Math.atan2(routeY(x + 4.1) - routeY(x - 0.65), 4.75);
  let pitch = 0;
  let look = (start, end, angle, tilt, lead) => {
    let w = easeBand(x, start, start + lead) - easeBand(x, end - lead, end);
    yaw += angle * w;
    pitch += tilt * w;
  };
  look(19, 43, 19, 7, 8);
  look(58, 81, -26, 8, 7);
  look(91, 104, 2, -10, 5);
  look(112, 139, 27, 5, 9);
  look(141, 155, 51, 2, 6.8);
  look(159, 181, -43, 16, 8);
  look(182, 195, 20, 7, 5);
  look(196, 215, -32, 10, 7);
  look(222, 242, 6, -9, 9);
  look(245, 264, 30, 3, 8);
  look(275, 292, -29, 9, 7);
  look(294, 309, 25, 6, 7);
  look(328, 347, -22, 8, 7);
  look(353, 369, 31, 5, 7);
  look(377, 392, -12, -6, 6);
  look(399, 417, -26, 11, 7);
  look(422, 443, 36, 13, 9);
  return new Spawn(x, routeY(x), yaw, pitch);
}

export function playable(x, y, previous) {
  if (gardinerPlanter(x, y)) return false;
  if(y>394.87&&y<491.51&&x>141.55&&x<151.22)return false;
  if (y>=-439 && y< -386 && x> -13 && x<326) {
    if (annexWall(x,y)) return false;
    if (collegeThreshold(x,y)) return true;
  }
  // Keep all original walls, stops and traffic islands. Only the length
  // limits of the old side streets are superseded by continuous public paving.
  if(closeToDistrict(x,y)){
    if(cityBarrier(x,y,previous))return false;
    if(cityFloor(x,y,previous)!==undefined){
      if(x<892 && annexWall(x,y))return false;
      if(x>636 && x<1330 && axisBlocked(x,y,true))return false;
      // The Adlaf floor passes over the Queen construction hoarding.
      // cityBarrier above tests the actual bridge sides at this elevation.
      if(x>1235 && yongeBlocked(x,y,true) && bridgeGrade(x,y,previous)===undefined)return false;
      return true;
    }
  }
  if (annexZone(x,y) || southernStreet(x,y)) return !annexWall(x,y);
  if (inYonge(x,y)) return !yongeBlocked(x,y);
  if ((y>=673 || y<=-458) && inExtension(x,y)) return !axisBlocked(x,y);
  // The build retains the authored grades, fills accessible terrain between
  // paths and removes the actual wall planes. Only the generator needs the
  // former footprint tests as a fallback for streets with analytical grades.
  if (finalized) return ground(x, y) !== 0;
  if (seatPaving(x, y) || vestibule(x, y) || north(x, y) || garden(x, y) > 0) {
    return true;
  }
  if (Math.abs(x - 797) < 3.6 && y > 615 && y < 619) {
    return true;
  }
  if (walkable(x, y)) {
    return true;
  }
  if (ground(x, y)) {
    return true;
  }
  if (accessible(x, y)) {
    return true;
  }
  if (Math.abs(x - 209.453) < 0.908 && y > -16.862 && y < -13.245) {
    return true;
  }
  if (x > 226.44 && x < 233.468 && y > -16.366 && y < -13.026) {
    return true;
  }
  if (x > 472.07 && x < 485.91 && y > 117.43 && y < 124.09) {
    return true;
  }
  if (x > 485.82 && x < 549.234 && y > 119.129 && y < 123.092) {
    return true;
  }
  if (x > 531.94 && x < 535.04 && y > 147.78 && y < 203.38) {
    return true;
  }
  if (x > 535 && x < 545.81 && ((y > 183.97 && y < 187.63) || (y > 147.71 && y < 150.432))) {
    return true;
  }
  if (x > 545.21 && x < 556.672 && y > 109.74 && y < 203.38) {
    return true;
  }
  if (x > 423.11 && x < 435.97 && y > 68.381 && y < 73.332) {
    return true;
  }
  if (x > 437 && x < 446.099 && y > 73.565 && y < 110.73) {
    return true;
  }
  if (x > 445.98 && x < 472.173 && y > 58 && y < 119.772) {
    return true;
  }
  if (x > 471.9 && x < 482.47 && y > 87.49 && y < 119.772) {
    return true;
  }
  if (x > 127.7 && x < 161.48 && y > -52.7 && y < 54.8) {
    return true;
  }
  if (x > 445.918 && x < 455.9 && y > 9.8 && y < 58.8) {
    return true;
  }
  if (x > 423.143 && x < 445.945 && y > 10.81 && y < 29.18) {
    return true;
  }
  if (x > 451.01 && x < 454.19 && y > -34.2 && y < 1) {
    return true;
  }
  if (x > 454.16 && x < 472.28 && y > -34.2 && y < 58.8) {
    return true;
  }
  if (x > 471 && x < 480.49 && ((y > 36.15 && y < 51.1) || (y > -8.978 && y < -3.18))) {
    return true;
  }
  if (x > 480.39 && x < 491.29 && y > 42.27 && y < 45.33) {
    return true;
  }
  if (x > -7.64 && x < 5.1 && Math.abs(y) < 22.15) {
    return true;
  }
  if (x < -5 || x > 472.28) {
    return false;
  }
  if (x > 174.575 && x < 184.527 && y > -23.391 && y < -13.917) {
    return true;
  }
  if (x > 161 && x < 191 && y > -19.3 && y < 14) {
    return true;
  }
  if (x > 261.4 && x < 270.1 && y > 9.12 && y < 29.74) {
    return true;
  }
  if (x > 294.1 && x < 314.74 && y > 9.12 && y < 36.08) {
    return true;
  }
  if (x > 230.13 && x < 262.62 && y > 9.12 && y < 20.826) {
    return true;
  }
  if (x > 291.2 && x < 314.1 && y < -9.14 && y > -22.84) {
    return true;
  }
  if (x > 314 && x < 331 && y > -21 && y < 21) {
    return true;
  }
  let span = x > 127 && x <= 161 ? 29 : Math.abs(x - huron) < 8.3 || Math.abs(x - george) < 10.3 ? 21 : 14.45;
  return Math.abs(y - axis(x)) < span;
}

export function blocked(x, y, boxes, previous) {
  if(collegePole(x,y,previous))return true;
  if(facades.hit(x,y,previous,facadeFloor))return true;
  // The east return of 141845 reaches the west wall of the Eaton's
  // building. The original 777 Bay plan ended at the roof court.
  if (x>1461.78 && x<1472.96 && y> -461.4 && y< -433.2) return true;
  const annex = brunswickSolid(x,y);
  if (annex !== undefined) return annex;
  if (belowAwning(x,y)) return false;
  if (walmerBlocked(x,y)) return true;
  const sussex = sussexDoor(x,y);
  if (sussex !== undefined) return sussex;
  const design = collegeRowSolid(x,y);
  if (design !== undefined) return design;
  // The old rectangular collision hulls bridge the shallow door
  // recesses. Only clear the door width, stopping at glazing or hardware.
  // 264 has 0.66 m clear between its jambs. The radius is 0.24 m.
  if(x>96.42&&x<97.18&&Math.abs(y-1824.119)<.236){
    const gap=Math.abs(y-1824.119);
    return x<96.421+Math.max(.383,.352+Math.sqrt(Math.max(0,.24**2-(.33-gap)**2)));
  }
  if(x>129.227&&x<130.036&&Math.abs(y+1645.619)<.343){
    const offset=Math.abs(y+1645.619);
    return x<129.2274+.365+Math.min(.074,offset*.41);
  }
  const landing=stewartSurface(x,y)??galbraithSurface(x,y)??oldAdminLanding(x,y)??gageLanding(x,y)??rossSouthLanding(x,y)??collegeReturnLanding(x,y)??robertLanding(x,y)??oslerLanding(x,y)??sussexLanding(x,y)??jccSurface(x,y,true)??stoop(x,y);
  if(landing!==undefined)return landing<0;
  // At Museum the temporary footway is above a closed underground wall.
  // Select the station deck before testing the surface detour.
  const subway = stationBarrier(x, y, previous);
  if (subway !== null) return subway;
  if (x > 689 && x < 696 && y > 303 && y < 334) {
    const deck = diningSurface(x,y);
    if (deck !== null) return deck < 0;
  }
  // Cawthra gardens straddle the new zone. Their low hedges, planter
  // screens and both gate returns also occupy the original College walk.
  if(x>420&&x<471&&y> -422&&y< -411&&!(previous<-.15||previous>.47)&&retainedWall(x,y))return true;
  if(henrySpindles(x,y))return true;
  const porch = westPassage(x,y) ?? corePassage(x,y) ?? parkPassage(x,y) ?? eastPassage(x,y);
  if (porch !== null) return porch || onTrunk(x,y);
  if(y>659&&y<679&&x> -195&&x< -166){
    const z=northSideLevel(x,y);
    if(z!==null)return z<0;
  }
  if(y>596&&y<668&&x> -292&&x< -88){
    const plaza=x> -194&&x< -169?brunswickLevel(x,y)
      :x> -92?majorLevel(x,y):x< -285?howlandLevel(x,y):null;
    if(plaza!==null)return plaza<0;
  }
  if(y>618&&y<652&&x< -110&&x> -334){
    const entry=bloorRecess(x,y);
    if(entry!==null)return entry<0;
  }
  if(y>673&&y<765&&x> -297&&x<211){
    const level=bloorStair(x,y);
    if(level!==null)return level<0;
  }
  // 469 has an independent recessed stair door beside the restaurant.
  // The street outline bridges this recess with the adjacent brick pier.
  if(x> -128.211&&x< -127.702&&y>618.54&&y<619.83)return y<618.914;
  // Robert Street timber deck at 425 Bloor. Keep the shop-side
  // footway and the path between boulders clear.
  if(x>1.38&&x<7.12&&y>580.53&&y<604.39){
    if(x<2.69&&x>1.38&&y<584.61){
      const k=Math.round((584.384-y)/1.211);
      if(k>=0&&k<4&&Math.abs(y-(584.384-1.211*k))<.197)return true;
    }
    if(x>4.623&&y>586.31){
      if(x<6.81&&y>601.91||x<7.1&&y<588.25)return true;
      if(x<5.92&&y>592.08&&y<597.17)return true;
    }
  }
  if (x>4.64&&x<7.28&&y>588.36&&y<599.37) {
    if (x>5.14&&y>596.58||x<7.06&&y<591.92||
        x>6.34&&x<6.98&&y>593.38&&y<595.21) return true;
  }
  if (x > -357 && x < -352 && y > 639 && y < 644) {
    const passage = sushiBarrier(x,y);
    if (passage !== null) return passage;
  }
  // Up to the closed double doors. Keep both steel rails solid
  // and the separate east end of the downward flight accessible.
  if(x< -264&&x> -266&&y>619.21&&y<621.49){
    const dx=Math.abs(bookshop.origin-x-mezcalero.axis);
    if(dx<.775){
      if(dx>.335||y<bookshop.front-.298)return true;
      return false;
    }
  }
  // Closed shop and retaining rails. The entry from the sidewalk is at
  // the east end beside the upward flight, then three steps lead west.
  if (x < -266 && y>bookshop.front-.24 && y<bookshop.lip+.2) {
    const u=bookshop.origin-x;
    if(u>=bookshop.start && u<bookshop.end+.16) {
      if(y<bookshop.front+.23 || u>bookshop.end-.28) return true;
      if(u>bookshop.head-.18 && y>bookshop.lip-.29) return true;
      if(u>bookshop.start+.13) return false;
    }
  }
  if (x > 690.96 && x < 710 && y > 449.95 && y < 602.39) {
    const test = standCollision(x, y, previous);
    if (test !== null) return test;
  }
  if (rail(x, y, previous)) return true;
  if (onDeck(x, y, previous)) return false;
  if (!playable(x, y, previous)) {
    return true;
  }
  return collides(x, y, boxes);
}
