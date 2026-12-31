import {hildaLevel} from './devonshire-drive.js';
import {bedfordLevel} from './bedford-road.js';
// A single profile for the raised eastern doors, loading-side return ramp,
// and the two routes onto the rounded terrace at the music library.
export const musicDoor = {
  x: 858.904,
  y: 403.31,
  slope: 0.015304,
  depth: 2.817,
  ramp: 1.21,
  run: 18.25,
  half: 3.31,
  rise: 0.148,
  tread: 0.34,
  count: 8,
};
export const edwards = { x: 837.86, y: 370.57, radius: 5.22, return: 5.883, rise: 0.152, tread: 0.327, count: 7 };
export const approach = 0.176;
export const stairTop = (p) => approach + p.count * p.rise;
function step(p, distance) {
  const i = Math.max(0, Math.floor(distance / p.tread));
  return i >= p.count ? null : stairTop(p) - p.rise * i;
}
export const hartWest = { x: 728.952, y: 90.401, half: 1.738, rise: 0.158, count: 11, tread: 0.349 };
export const hartEast = { x: 773.877, y: 88.208, half: 1.757, rise: 0.145, count: 8, tread: 0.365 };
export const hartRampStart = 758.773,
  hartRampY = 89.282;
export const hildaDoor = { x: 565.922, y: 393.241, half: 2.306, count: 4, tread: 0.42, rise: 0.15, depth: 1.462 };
export const kayStair = { x: 481.077, y: -23.11, half: 1.19, tread: 0.323, count: 6, rise: 0.153 };
export const mowatStair = { x: 489.21, y: -54.02, half: 1.017, tread: 0.314, count: 8, rise: 0.151 };
export const wycliffeDoor = {
  x: 726.186,
  y: 208.829,
  slope: 0.018636,
  depth: 1.744,
  half: 1.244,
  rise: 0.167,
  tread: 0.339,
  count: 8,
};
export const falconerStairs = { x: 905.04, y: 415.45, half: 1.27, depth: 0.626, rise: 0.151, count: 7, tread: 0.302 };
// The two lower risers are outside the column plinths. A broad flag
// separates them from the five upper treads in the recessed portal.
export const falconerEnds=[.714,1.016,1.318,1.62,1.922,2.611,2.94];
export function falconerLevel(x,y){
  const p=falconerStairs,s=x-p.x,t=y-p.y,d=Math.abs(t);
  if(x<903.96||x>918.712||d>1.786)return null;
  if(s<-.73||s<.653&&d>.78)return -1;
  if(s<2.006&&(d>.864||t>.554&&t<.966))return -1;
  if(s<3.027&&d>1.241)return -1;
  if(s>=3.027&&d>1.056)return null;
  const k=falconerEnds.findIndex(r=>s<r);
  return k<0?.181:stairTop(p)-p.rise*k;
}
export const lawDoor = {
  x: 886.13,
  y: 328.08,
  dx: 0.867,
  dy: -0.4983,
  half: 1.01,
  tread: 0.349,
  count: 6,
  depth: 7.045,
  rise: 0.137,
};
export const masseyDoor = { x: 952.726, y: 580.824, rise: 0.156, count: 9, tread: 0.318, half: 5.317 };
const rampY = 524.91;
export const plaza = {
  lower: { x: 954.18, tread: 0.61, count: 5, rise: 0.147 },
  upper: { x: 963.36, tread: 0.431, count: 3, rise: 0.147 },
  south: 530.111,
  north: 537.253,
  rampY,
  rampStart: 954.136,
  rampEnd: 970.833,
  planterWest: 954.304,
  turnX: 969.47,
  turnStart: rampY + 0.876,
  turnEnd: rampY + 1.592,
  deckEast: 973.289,
};
export const plazaMid = stairTop(plaza.lower),
  plazaTop = plazaMid + plaza.upper.count * plaza.upper.rise;
const rampGradient = (plazaTop - approach) / (plaza.rampEnd - plaza.rampStart);
export const turnInside = plazaTop - rampGradient * (plaza.rampEnd - plaza.turnX);

// The retaining wall meets the high landing. A raster-only footprint
// admitted a ground-level channel narrower than one grid cell here.
export function gardinerPlanter(x, y) {
  return x >= plaza.planterWest && x < plaza.turnX && y >= plaza.turnStart && y < plaza.south;
}
function museumFront(x, y) {
  const p = plaza;
  if (y > p.rampY - 1.125 && y < p.turnStart && x >= p.rampStart && x < p.deckEast)
    return approach + (plazaTop - approach) * Math.min(1, (x - p.rampStart) / (p.rampEnd - p.rampStart));
  if (x >= p.turnX && x < p.deckEast && y >= p.turnStart && y < p.south) {
    if (x >= p.rampEnd || y >= p.turnEnd) return plazaTop;
    // The approach turns north across two triangles. Both share the
    // diagonal from the inside corner to the high northeast corner.
    const u = (x - p.turnX) / (p.rampEnd - p.turnX);
    const v = (y - p.turnStart) / (p.turnEnd - p.turnStart);
    return turnInside + (plazaTop - turnInside) * Math.max(u, v);
  }
  if (y > p.north || y < p.south || x < p.lower.x || x > 974.83) return null;
  if (x < p.upper.x)
    return approach + Math.min(p.lower.count, 1 + Math.floor((x - p.lower.x) / p.lower.tread)) * p.lower.rise;
  return plazaMid + Math.min(p.upper.count, 1 + Math.floor((x - p.upper.x) / p.upper.tread)) * p.upper.rise;
}
function masseyLevel(x, y) {
  const p = masseyDoor,
    floor = stairTop(p);
  if (x > 952.99 && x < 955.25 && y > 562.71 && y < 575.83)
    return approach + (floor - approach) * Math.min(1, (y - 562.71) / 11.967);
  if (x > 956.61 || Math.abs(y - p.y) > p.half) return null;
  return step(p, p.x - x);
}
// The south podium of OISE sits above the Bloor sidewalk. A short
// flight at the west end and the low front steps share one terrace.
export const oiseMain = { x: 589.32, y: 642.84, half: 4.51, count: 3, rise: 0.148, tread: 0.361 };
export const oiseRamp = { x: 574.341, y: 642.502, end: 583.93, north: 643.96 };
function oiseLevel(x, y) {
  const p = oiseMain,
    q = oiseRamp,
    h = stairTop(p);
  if (y >= 643.96 && x > 568.339 && x < 600.614) return h;
  if (x >= q.x && x <= q.end && y >= q.y && y < q.north)
    return approach + ((x - q.x) / (q.end - q.x)) * (h - approach);
  if (x >= q.end && x < p.x - p.half && y >= q.y && y < q.north) return h;
  if (Math.abs(x - p.x) <= p.half) return step(p, p.y - y);
  if (x > 569.16 && x < 572.814) return step(p, 642.329 - y);
  if (x > 596.02 && x < 599.758) return step(p, 642.993 - y);
  return null;
}
export const larkinDoor = { x: 602.571, y: 355.638, half: 2.472, count: 9, rise: 0.151, tread: 0.362 };
export const lawsonDoor = { x: 599.679, y: 410.241, half: 3.331, count: 5, rise: 0.145, tread: 0.372 };
// The perimeter of the open law lawn and the path beside the library.
// OSM 1567145522 locates the curved corner and the dogleg by the stairs.
export const courtEdge = [
  [815.55, 348.326],
  [817.107, 348.35],
  [817.129, 349.456],
  [818.714, 349.503],
  [818.726, 348.387],
  [822.94, 348.45],
  [822.86, 350.37],
  [828.54, 350.39],
  [835.77, 350.54],
  [838.05, 350.92],
  [839.48, 351.51],
  [840.54, 352.14],
  [841.55, 353.15],
  [842.65, 354.45],
  [843.48, 355.94],
  [843.87, 357.59],
  [844.04, 358.84],
  [844.04, 359.91],
  [843.24, 359.93],
  [843.2, 362.64],
  [845.543, 362.64],
];
export const entryPaving = [
  [845.564, 368.51],
  [850.671, 368.58],
  [850.937, 369.193],
  [851.578, 369.643],
  [855.496, 369.636],
  [862.299, 369.641],
  [862.318, 366.885],
  [866.584, 366.885],
  [866.761, 358.359],
  [873.851, 354.938],
  [880.29, 352.293],
  [881.894, 356.34],
  [877.908, 362.213],
  [877.865, 370.008],
  [875.324, 373.678],
  [863.114, 377.128],
  [858.997, 375.981],
  [845.438, 375.998],
];
const courtPath = [
  ...courtEdge,
  [845.543, 368.663],
  [850.662, 368.67],
  [850.638, 359.767],
  [853.267, 358.611],
  [853.241, 356.888],
  [854.591, 355.829],
  [854.595, 352.472],
  [848.159, 352.475],
  [848.171, 340.422],
  [815.548, 340.419],
];
export { courtPath };
function paved(ring, x, y) {
  let b = ring.at(-1),
    inside = false;
  for (const a of ring) {
    if (a[1] > y !== b[1] > y && x < a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])) inside = !inside;
    b = a;
  }
  return inside;
}
export function parkWestLevel(x, y) {
  if (x > 486.6 && x < 492.63 && Math.abs(y - mowatStair.y) < mowatStair.half)
    return step(mowatStair, mowatStair.x - x);
  if (x > 479 && x < 484.75 && Math.abs(y - kayStair.y) < kayStair.half)
    return step(kayStair, kayStair.x - x);
  if (x > 565.4 && x < 570 && Math.abs(y - hildaDoor.y) < hildaDoor.half)
    {
      const z=step(hildaDoor,x-hildaDoor.x-hildaDoor.depth);
      if(z!==null)return z;
    }
  if(x>565&&x<586&&y>369&&y<419){
    const z=hildaLevel(x,y);
    if(z!=null)return z;
  }
  if (x > 598 && x < 611 && y > 353 && y < 359 && Math.abs(y - larkinDoor.y) < larkinDoor.half)
    return step(larkinDoor, larkinDoor.x - x);
  if (x > 599.69 && x < 601.315 && y > 396.42 && y < lawsonDoor.y - lawsonDoor.half)
    return approach + ((stairTop(lawsonDoor) - approach) * (y - 396.42)) / (lawsonDoor.y - lawsonDoor.half - 396.42);
  if (x > 597 && x < 604 && y > 406 && y < 414 && Math.abs(y - lawsonDoor.y) < lawsonDoor.half)
    return step(lawsonDoor, lawsonDoor.x - x);
  const bedford=bedfordLevel(x,y);
  if(bedford!=null)return bedford;
  if (y > 641 && y < 663 && x > 558 && x < 655) {
    if (y < 647.84 && x > 568 && x < 601) return oiseLevel(x, y);
    if (y >= 641.806) {
      if (x > 633.516 && x < 654.97 && y < 644.863) return 0.174;
      if (x > 558.63 && x < 568.23 && y < 647.926) return 0.173;
    }
  }
  if (y <= 84 || y >= 587 || x <= 723 || x >= 975) return null;
  if (x > 726 && x < 777 && y > 84 && y < 92) {
    const stair = x < 734 ? hartWest : hartEast;
    if (Math.abs(x - stair.x) <= stair.half) return step(stair, stair.y - y);
    if (x >= hartRampStart && x < hartEast.x - hartEast.half && y >= hartRampY && y <= hartRampY + 1.689) {
      const ratio = (x - hartRampStart) / (hartEast.x - hartEast.half - hartRampStart);
      return approach + ratio * hartEast.rise * hartEast.count;
    }
  }
  if (x > 723 && x < 729 && y > 208 && y < 215) {
    const p = wycliffeDoor,
      a = x - p.x,
      b = y - p.y;
    if (b >= -0.124 && Math.abs(a - p.slope * b) < p.half) return step(p, b + p.slope * a - p.depth);
  }
  if (x > 949 && x < 975 && y > 523 && y < 538) return museumFront(x, y);
  if (x > 949 && x < 957 && y > 562 && y < 587) return masseyLevel(x, y);
  if (x > 884 && x < 896 && y > 321 && y < 330) {
    const p = lawDoor,
      a = x - p.x,
      b = y - p.y,
      along = p.dx * a + p.dy * b;
    if (along > -0.34 && Math.abs(a * p.dy - b * p.dx) <= p.half) return step(p, along - p.depth);
  }
  if (x>903.96 && x<918.713 && y>413.65 && y<417.25) {
    const g=falconerLevel(x,y);
    if(g!==null&&g>=0)return g;
  }
  if (x > 858 && x < 865 && y > 381 && y < 407) {
    const p = musicDoor,
      a = x - p.x,
      b = y - p.y,
      d = a + p.slope * b,
      south = p.slope * a - b;
    if (d < -0.41) return null;
    if (Math.abs(south) <= p.half) return step(p, d - p.depth);
    if (south > p.half && south < p.half + p.run && d >= p.ramp && d < p.depth)
      return approach + p.count * p.rise * (1 - (south - p.half) / p.run);
  }
  if (x > 829 && x < 849 && y > 362 && y < 373) {
    const p = edwards,
      dx = x - p.x,
      dy = y - p.y;
    if (dx >= 4.52 && dx < 7.65 + p.count * p.tread && dy > -1.82 && dy < 0.08) {
      const n = step(p, dx - p.return);
      if (n !== null) return n;
    }
    if (dy <= 0.42) {
      const n = step(p, Math.hypot(dx, dy) - p.radius);
      if (n !== null) return n;
    }
  }
  if (x > 806.778 && x < 816.96 && y >= 337.671 && y < 339.671) return y < 339.311 ? 0.337 : 0.245;
  if (x > 815 && x < 883 && y > 337 && y < 378) {
    // The west portico of Holwood has its own low step above the law court.
    if (x >= 847.4 && x <= 852.7 && y >= 340.45 && y <= 352.46) return x < 847.8 ? 0.277 : 0.379;
    if (x > 816.96 && x < 848.127 && y <= 341.43) return 0.23;
    if (y < 369 && x < 855 && paved(courtPath, x, y)) return 0.181;
    if (y > 352 && x > 845 && paved(entryPaving, x, y)) return 0.183;
  }
  return null;
}
