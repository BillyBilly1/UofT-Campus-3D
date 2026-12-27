// The aggregate UC volume (138609) duplicates the individually surveyed
// masonry, including a 13.47 m flat lid across Croft's 9.02 m eaves.
// Keep the fine drum and lantern and the original footprint for collision.
// This file only deals with rendered faces. No path or survey row changes.
export function northWall(oid, a, b) {
  // Suppress both the solid octagon and the generic lancet panels on
  // the same four visible sides. Otherwise the north door stays hidden.
  if (oid === 138598) return true;
  if (oid === 138609 && [a, b].every((p) => p.x > 682 && p.x < 689.4 && p.y > 12.21 && p.y < 19.54)) return true;
  if (oid === 138607 && Math.abs(a.y + 1.01) < 0.015 && Math.abs(a.x - 587.1) < 0.015) return true;
  // The blond inset at the turn back towards Croft. The 8.5 m bay,
  // the wing and the aggregate all carry overlapping front faces.
  if (oid === 138607 && a.y > 15.7 && a.y < 16.2 && a.x - b.x > 14.4) return true;
  if (oid === 138607 && a.x < 578.33 && a.y > 15.7 && b.y < 11.65) return true;
  if (
    (oid === 138597 || oid === 138609 || oid === 138608) &&
    a.x > 592 &&
    a.x < 594.13 &&
    b.x > 593.8 &&
    b.x < 594.13 &&
    a.y > 17.8 &&
    a.y < 27.5 &&
    b.y < a.y - 1.03
  )
    return true;
  if (oid !== 138608 && oid !== 138609) return false;
  const east = Math.max(a.x, b.x),
    west = Math.min(a.x, b.x);
  const north = Math.max(a.y, b.y),
    south = Math.min(a.y, b.y);
  // Two continuous elevations and the new Laidlaw corner.
  if (west > 610 && a.x - b.x > 57 && south > 87 && north < 89) return true;
  if (west > 668 && east < 669 && south > 79.5 && north > 88 && b.y - a.y > 7) return true;
  if (oid === 138609 && east < 596.6 && north < 16.2) return true;
  // The straight, long west walls and the east gable have their own
  // window reveals. Short returns still belong to the survey shell.
  if (west > 589 && east < 593 && south > 27 && north < 74 && a.y - b.y > 10) return true;
  if (west > 686.8 && south > 1.9 && north < 12.7 && b.y - a.y > 3) return true;
  if (west > 681 && east < 685 && north < 80.3 && south > 19 && b.y - a.y > 25) return true;
  // The west cloister and the arcade facing south into the quadrangle.
  if (west > 603.9 && east < 604.1 && b.y - a.y > 44) return true;
  if (south > 65 && north < 66 && b.x - a.x > 53) return true;
  // The porch and its central tower retain their backing. Windows on
  // either side have modelled rear walls and actual holes in each course.
  return west > 595.3 && north < 5.5 && b.x - a.x > 4 && (east < 637.5 || west > 646.2);
}

export function northRoof(a, b, c, z) {
  // The link is almost a storey lower than the drum. Its pitched roof
  // replaces only the part of the flat 9.02 m lid beside the west tower.
  if (Math.abs(z - 9.02) < 0.005 && [a, b, c].some((p) => p.x > 587.08 && p.x < 592.76 && p.y < -0.95 && p.y > -1.05))
    return true;
  if (Math.abs(z - 13.47) > 0.005) return false;
  // The aggregate northwest block put a flat lid across both pitched
  // ranges of Bissell House. The new hipped roofs meet the lower eaves.
  if ([a,b,c].some(p=>p.x>560.97&&p.x<587.14&&p.y>72&&p.y<94.39)) return true;
  return [a, b, c].some((p) => p.x > 569 && p.x < 596.6 && p.y > -10.2 && p.y < 16.2);
}
