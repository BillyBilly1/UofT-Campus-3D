// The two legacy perimeter streams have opposite winding conventions.
// Keep each site's ownership next to its architecture. A false return lets
// the original emitter run unchanged, including adjacent authored work.
import * as west from './west/index.js';
import * as core from './core/index.js';
import * as park from './park/index.js';
import * as east from './east/index.js';
const districts = [west, core, park, east];
export function surveyedElevation(a, b, z, h, family, fidelity, oid, frontage) {
  for (const area of districts) {
    if (area.surveyWall(a, b, z, h, family, fidelity, oid, frontage)) return true;
  }
  return false;
}
export function contextElevation(f, id, i, base, height, seed) {
  for (const area of districts) {
    if (area.contextWall(f, id, i, base, height, seed)) return true;
  }
  return false;
}
export function contextCap(p, site, triangulate) {
  for (const area of districts) {
    if (area.contextRoof(p, site, triangulate)) return true;
  }
  return false;
}
export function surveyedSites() {
  west.buildWest();
  core.buildCore();
  park.buildPark();
  east.buildEast();
}

// Register non-wind architectural instances after the established prototype
// indices. Both detail meshes stay in the same slot of their respective LOD.
export function surveyedInstances(grove) {
  east.finishEast(grove);
  park.finishPark(grove);
  core.finishCore(grove);
  west.finishWest(grove);
}
