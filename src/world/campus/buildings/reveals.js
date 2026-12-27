// A Front runs clockwise around the survey. Positive depth faces the street.
// An opening owns its reveals. Never put a continuous outer wall behind it.
import { M } from '../../../engine/geometry/context.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { face } from '../core/geometry.js';
import { glazing, upperPane } from './interiors.js';

export const aluminium = new M(0xa9ada9, 0.51);
export const bronze = new M(0x423e3c, 0.41);
export const limestone = new M(0xd0c5ae, 0.0216);
export const precast = new M(0xbab3a6, 0.0214);
const lining = new M(0x8e8b81, 0.17);
const returns = new M(0x5e5c57, 0.23);
const pane = glazing(upperPane);

export function reveal(
  f,
  a,
  b,
  lo,
  hi,
  {
    frame = bronze,
    depth = 1.32,
    divisions = 1,
    transom = 0,
    plane = -0.095,
    tint = 0x364550,
    blind = true,
    sill = true,
    glass = pane,
  } = {},
) {
  if (hi - lo < 0.03 || b - a < 0.03) return;
  divisions = Math.max(1, divisions);
  const rear = plane - depth,
    span = f.u.scale(b - a),
    rise = Z.scale(hi - lo);
  const inward = f.n.scale(rear - Math.max(0, plane));
  const station = f.at((a + b) / 2, lo);
  const phase = Math.abs(Math.round(station.x * 17 + station.y * 7 + lo * 3));
  const light = blind && phase % 11 === 1;
  // Rise cross inward points along +u, towards the inside of the left jamb.
  face(f.at(a, lo, Math.max(0, plane)), rise, inward, returns);
  face(f.at(b, lo, Math.max(0, plane)), inward, rise, returns);
  face(f.at(a, lo, Math.max(0, plane)), inward, span, lining);
  face(f.at(a, hi, Math.max(0, plane)), span, inward, lining);
  f.panel(a, b, lo, hi, rear, light ? new M(0xb4a285, -1.28) : new M(tint, 0.15));
  f.panel(a, b, lo, hi, plane, glass);
  for (let i = 0; i <= divisions; i++) {
    const x = a + ((b - a) * i) / divisions;
    f.panel(Math.max(a, x - 0.038), Math.min(b, x + 0.038), lo, hi, plane + 0.032, frame);
  }
  if (transom) f.panel(a, b, lo + (hi - lo) * transom - 0.035, lo + (hi - lo) * transom + 0.035, plane + 0.034, frame);
  if (sill) f.ledge(a, b, lo - 0.059, lo + 0.018, plane - 0.02, 0.092, frame);
  if (blind && phase % 4 === 0 && b - a > 0.64) {
    const start = hi - (hi - lo) * (0.16 + 0.046 * (phase % 9));
    f.panel(a + 0.09, b - 0.09, start, hi, plane - depth * 0.36, new M(phase % 3 ? 0x9e9d96 : 0x716f68, 0.0218));
    f.panel(a + 0.09, b - 0.09, start, start + 0.035, plane - depth * 0.35, bronze);
  }
}
