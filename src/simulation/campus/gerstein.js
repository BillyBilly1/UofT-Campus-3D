import { V } from '../../engine/geometry/math.js';

// Local +x runs towards Anatomy Lane. The wall follows the municipal survey,
// while the walk is centred on OSM 34081568 where it meets the threshold.
export const westDoor = { x: 736.952, y: -72.07, slope: 0.82 / 38.28 };
export const vestibuleAxis = new V(-westDoor.slope, -1, 0).unit();
export const vestibuleBack = new V(-vestibuleAxis.y, vestibuleAxis.x, 0);
export const vestibule = new V(westDoor.x, westDoor.y, 0);
export const leaf = 1.155,
  glassDepth = 0.128;
export const pivotLine = vestibule.add(vestibuleBack.scale(glassDepth));
export const apron = 0.187,
  landing = apron + 4 * 0.153,
  sill = landing + 0.134;
export const firstRiser = -3.12,
  tread = 0.352,
  halfWidth = 4.295;

// The historic reading room follows the semicircle on the library plan.
// The straight eastern return is shared with the hall mesh. The heritage
// threshold, lobby and desk aisle are all at the same floor elevation.
export const hallCenter = new V(756.53, -101.65, 0),
  hallRadius = 7.82,
  hallSouth = -16.39;
export function gersteinLevel(x, y) {
  if (x < 722 || x > 835 || y < -138 || y > -62) return null;
  if (x > 829.1 && x < 833.97 && Math.abs(y + 124.63) < 2.3)
    return 0.168 + Math.min(5, Math.floor((833.97 - x) / 0.345) + 1) * 0.143;
  if (x > 748.48 && x < 766.6 && y >= hallCenter.y + hallSouth - 0.18 && y < -66.62) {
    const dx = x - hallCenter.x,
      dy = y - hallCenter.y;
    if (x >= 749.98 && y >= -96.38) return sill;
    if (dx * dx + Math.max(0, dy) ** 2 < (hallRadius + 0.158) ** 2) return sill;
  }
  if (x < 751 && y > -82) {
    const u = x - westDoor.x,
      v = y - westDoor.y,
      s = westDoor.slope;
    const d = (u - v * s) / Math.hypot(1, s),
      right = (-u * s - v) / Math.hypot(1, s);
    if (d >= 0.53 && d < 13.6 && Math.abs(right) < 5.55) return sill;
    if (Math.abs(right) <= halfWidth && d >= firstRiser && d < 0.56) {
      if (d > -0.49 && Math.abs(right) < 2.35) return sill;
      return apron + Math.min(4, 1 + Math.floor((d - firstRiser) / tread)) * 0.153;
    }
    if (d < 0 && d >= -13.9 && right >= -9.24 && right <= 6.74) return apron;
  }
  if (x >= 734.899 && x < 735.52 && Math.abs(y + 104.46) < 1.24) return 0.17;
  if (x >= 745.792 && x < 746.41 && Math.abs(y + 135) < 1.37) return 0.166;
  if (x >= 735.52 && x < 738.53 && Math.abs(y + 104.46) < 1.24)
    return 0.17 + Math.min(6, Math.floor((x - 735.52) / 0.318) + 1) * 0.15;
  if (x >= 746.41 && x < 750.48 && Math.abs(y + 135) < 1.37)
    return 0.166 + Math.min(10, Math.floor((x - 746.41) / 0.306) + 1) * 0.148;
  return null;
}
