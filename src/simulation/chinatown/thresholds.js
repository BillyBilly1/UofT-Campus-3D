import {bankLevel} from '../../world/chinatown/downtown/bank-plan.js';
import {outerStair,lumbLevel} from '../../world/chinatown/downtown/lumb-level.js';
// Arcade and shop entrances. Match the *built* tread sequence in Flight,
// which can differ from the nominal floor value of a parcel.
export const treadRise = 0.156,
  treadRun = 0.284;
export const portalStart = (setback, steps) => (steps ? Math.max(-0.86, setback - 0.63 - treadRun * steps) : -0.025);
function portal(l, r, wall, n, setback) {
  return [l, r, wall + portalStart(setback, n), wall + setback, n, treadRun, 0.15, treadRise];
}
function south(a, b, wall, step) {
  const door = a + (b - a) * 0.35,
    w = Math.min((b - a) * 0.37, 1.88) / 2;
  const n = Math.round(step / 0.155);
  return [door - w, door + w, wall + 0.04 + n * 0.265, wall - 0.818, n, 0.265, 0.15, step / n];
}
// l, r, first riser, closed door plane, count, run, base, rise.
// Nine estimated treads in the red tiled flight under the N.B. fascia.
// Both figures are explicit because local coordinates run south here.
export const salonFlight=[122.562,125.628,-15.103,-18.45,9,.281,.145,.16];
export const nbDoor={x:124.095,y:salonFlight[3],c:-1,s:0,d:.058,w:1.529,z:salonFlight[6]+salonFlight[4]*salonFlight[7]};
export const nbGate={x:126.721,y:-15.85,c:-1,s:0,d:.628,w:1.386,z:.15};
export const stairs = [
  portal(49.1, 51.15, 4.65, 3, 0.84),
  portal(52.95, 57.25, 4.65, 1, 1.86),
  portal(67.53, 69.91, 4.91, 3, 0.825),
  portal(71.84, 76.29, 4.91, 3, 0.996),
  portal(76.78, 80.96, 4.91, 4, 1.025),
  portal(81.98, 85.18, 4.91, 2, 1.37),
  // Both flights at 478 are in harmony-well.js and share a dividing wall.
  portal(91.589, 93.99, 4.85, 1, 1.18),
  [94.943, 97.139, 4.583, 7.161, 7, treadRun, 0.15, treadRise],
  portal(97.63, 102.8, 4.51, 1, 1.01),
  portal(129.783, 131.417, 4.34, 1, 0.57),
  [173.13, 175.81, 5.56, 6.57, 3, 0.27, 0.145, 0.15],
  [40.325, 44.495, -15.68, -19.31, 10, 0.28, 0.148, 0.156],
  [110, 112.31, -15.35, -18.952, 9, 0.33, 0.144, 0.164],
  south(116.5, 122.1, -15.22, 0.46),
  salonFlight,
  outerStair,
  south(127.8, 134.6, -15.22, 0.31),
  south(139.6, 145, -15.45, 0.31),
];
export function threshold(x, y) {
  const landing=lumbLevel(x,y)??bankLevel(x,y);if(landing!==undefined)return landing;
  if (x < 40.315 || x > 218.06 || (y < 3.1 && y > -14.25) || y > 7.17 || y < -19.32) return null;
  for (const [l, r, first, door, n, run, base, rise] of stairs) {
    if (x < l || x > r || y < Math.min(first, door) || y > Math.max(first, door)) continue;
    return base + rise * Math.min(n, Math.floor(Math.abs(y - first) / run) + 1);
  }
  return null;
}
