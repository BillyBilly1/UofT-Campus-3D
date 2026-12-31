// Local survey frame shared by the player and the rendered Irwin return.
import { V } from '../../engine/geometry/math.js';
export const origin = new V(1411.27,245.72);
export const along = new V(.9289,-.3703).unit(), across = new V(-along.y,along.x);
export const start = 58.78, finish = 64.5;
function section(a,b) {
  const at = q => {
    const delta = new V(...q).sub(origin);
    return [delta.x*along.x+delta.y*along.y,delta.x*across.x+delta.y*across.y];
  };
  const [s,d] = at(a), [t,e] = at(b);
  return d+(e-d)*(finish-s)/(t-s);
}
export const south = section([1459.02,223.35],[1480.30,214.10]);
export const north = section([1444.98,235.19],[1478.95,220.38]);

export const irwinCut=d=>(1414.342-origin.x-d*across.x)/along.x;
export function irwinGrade(x, y) {
  if(x>=1407.658&&x<=1414.342&&y>=166.61&&y<=296.06) return .120;
  if(x<1414.342) return null;
  const dx = x - origin.x, dy = y - origin.y;
  const s = dx * along.x + dy * along.y;
  const d = dx * across.x + dy * across.y;
  if (s < 0 || s > 70) return null;
  const f = Math.min(1, Math.max(0, (s-start)/(finish-start)));
  const left = -3.94+(south+3.94)*f, right = 3.94+(north-3.94)*f;
  if (d >= left && d <= right) {
    if(s<8) return .120+.011*Math.max(0,(s-irwinCut(d))/(8-irwinCut(d)));
    return .131 + .07*f;
  }
  const edge = Math.max(left-d, d-right);
  if (edge <= .23 - .11*f) return .192 + .116*f;
  if (edge <= 3.1 - 1.16*f) return .176 + .116*f;
  return null;
}
