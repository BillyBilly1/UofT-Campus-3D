import { charlesLot, museumLot, bloorEastLot, universityLot } from '../charles/sites.js';
// Whole parcels only. Do not match a bounding rectangle: several of
// Victoria's older buildings share a setback with the Colonnade.
export function yorkvilleLot(id) {
  return (
    universityLot(id) || charlesLot(id) || museumLot(id) || bloorEastLot(id) ||
    id === 356519 ||
    id === 356511 ||
    id === 356515 ||
    (id >= 359508 && id <= 359531) ||
    (id >= 359534 && id <= 359542) ||
    id === 359545 ||
    id === 359547 ||
    id === 359548 ||
    (id >= 359559 && id <= 359563) ||
    (id >= 359568 && id <= 359576) ||
    (id >= 360334 && id <= 360343) ||
    (id >= 139296 && id <= 139309)
  );
}
