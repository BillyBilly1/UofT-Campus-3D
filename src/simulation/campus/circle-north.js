// UC main stair. The surveyed path gives the run and the film the
// five risers. The rise and overall flight width are reconstructed.
import { R } from './trail-grade.js';
import { collegeAxis, collegeFloor, lobbyFloor } from './college-entry.js';

export const northToe = -8.8;
export const northCount = 5;
export const northRun = 2.04 / northCount;
export const northRise = 0.124;
export const northWidth = 3.74;
export const northBase = 0.166;
export const northLift = northBase + northCount * northRise - collegeFloor;

export function northStair(a) {
  return Math.abs(a.x - 641.44) < 0.012 && Math.abs(a.y + 6.76) < 0.012;
}

// Authored cells extend half a grid step past their sampled centre.
// Carry the lawn or the approach stones across those last few cm,
// avoiding a brief jump to the unrelated Willcocks fallback grade.
function cell(x) {
  return Math.round(x * R) / R;
}
export function northSteps(x, y) {
  if (x > 681 && x < 695.4 && y > 16 && y < 81) {
    const z = senateGrade(x, y);
    if (z !== null || senateGrade(cell(x), cell(y)) === null) return z;
    return Math.abs(y - senateAxis) <= senateHalf && x > senateToe ? northBase : 0.112;
  }
  if (y > 58 && y < 69 && x > 610 && x < 665) {
    const z = quadrangleGrade(x, y);
    if (z !== null || quadrangleGrade(cell(x), cell(y)) === null) return z;
    return x < quadWest ? 0.165 : 0.12;
  }
  if (Math.abs(x - collegeAxis) > northWidth + 0.1 || y > 17.3 || y < northToe - 0.1) return null;
  return entranceGrade(x, y) ?? entranceGrade(cell(x), cell(y));
}
function entranceGrade(x, y) {
  if (y < northToe || y >= 17.18 || Math.abs(x - collegeAxis) > northWidth) return null;
  if (y >= -2.28) return Math.abs(x - collegeAxis) < 3.1 ? lobbyFloor(x, y) + northLift : null;
  const step = Math.min(northCount, 1 + Math.floor((y - northToe) / northRun));
  return northBase + step * northRise;
}

// Tower Road. The survey has a path at the Senate entrance, but the
// flight and bank are only visible in street photographs. The six treads,
// rise and contour are reconstructed around that alignment.
export const senateAxis = 49.78;
export const senateHalf = 1.424;
export const senateToe = 690.21;
export const senateCount = 6;
export const senateRise = 0.147;
export const senateRun = 0.427;
export const senateLanding = northBase + senateCount * senateRise;
export const senateEdge = senateToe - senateRun * senateCount;

// The path from the octagonal stair tower turns east at 686.09,22.62
// (way 204345904). Clip 171 at 704 s shows the short stone stair on the
// slope. The steps and height of the platform are estimated from the film.
export const octAxis = 22.55,
  octHalf = 1.062,
  octToe = 694.92;
export const octCount = 5,
  octRise = 0.124,
  octRun = 0.384;
export const octEdge = octToe - octRun * octCount,
  octLanding = northBase + octCount * octRise;
const unit = (x) => Math.min(1, Math.max(0, x));
export function senateGrade(x, y) {
  if (x < 681.477 || x > octToe + 0.2 || y < 16.92 || y > 80.2) return null;
  if (y < 29.34) {
    if (x >= 684.54 && x <= 687.424 && y >= 18.914 && y < octAxis - octHalf) return octLanding;
    if (Math.abs(y - octAxis) <= octHalf && x >= 684.491 && x <= octToe) {
      return northBase + octRise * Math.min(octCount, 1 + Math.floor((octToe - x) / octRun));
    }
    const upper = unit((y - octAxis - octHalf) / (29.34 - octAxis - octHalf));
    const lower = unit((y - 16.94) / (octAxis - octHalf - 16.94));
    const west = unit((octToe - x) / (octToe - octEdge));
    const z0 = 0.111 + (octLanding - 0.111) * lower * west;
    const depth = 0.111 + 0.873 * unit((693.6 - x) / 4.57);
    const z = z0 * (1 - upper) + depth * upper;
    return z > 0.111001 ? z : null;
  }
  if (x >= 684.071 && x <= senateToe && Math.abs(y - senateAxis) <= senateHalf) {
    return northBase + senateRise * Math.min(senateCount, 1 + Math.floor((senateToe - x) / senateRun));
  }
  // The lawn tightens against the roadway north of the door.
  const width = 693.6 - 5.61 * unit((y - 46) / 14);
  // Carve back the bank beside the toe so the approach flags stay level.
  const cut = Math.max(0, Math.abs(y - senateAxis) - senateHalf) * 0.378;
  const lip = Math.max(0, senateToe - x) * 0.318 + cut;
  const limit = Math.min(1, (width - x) / 4.57, (y - 24) / 5.34, (80.14 - y) / 4.13, lip);
  if (limit <= 0) return null;
  return 0.111 + 0.873 * limit;
}

// Raised forecourt on the south face of Laidlaw. The wall, two stair
// flights and deck must agree with the free-walk grid and route finder.
export const quadWest = 610.44;
export const quadFront = 61.22;
export const quadSteps = 6;
export const quadRun = 0.343;
export const quadRise = 0.142;
export const quadFloor = 0.099 + quadRise * quadSteps;
export const quadRight = 664.52;
export const quadLeft = quadWest + quadRun * quadSteps;
export const quadMouth = quadFront - quadRun * quadSteps;
export const quadStair = [634.32, 641.26];

function quadrangleGrade(x, y) {
  if (x < quadWest || x > quadRight || y < quadMouth || y > 68.77) return null;
  if (y < quadFront) {
    if (x < quadStair[0] || x > quadStair[1]) return null;
    return 0.099 + quadRise * Math.min(quadSteps, 1 + Math.floor((y - quadMouth) / quadRun));
  }
  if (x < quadLeft)
    return 0.165 + ((quadFloor - 0.165) * Math.min(quadSteps, 1 + Math.floor((x - quadWest) / quadRun))) / quadSteps;
  return quadFloor;
}
