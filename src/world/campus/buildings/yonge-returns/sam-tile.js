// Sam Tile Lane adjoins both lots on the east. Toronto's 2025 8 cm
// orthophoto and the surveyed edges place the porches on Roxborough
// (356586, south) and Macpherson (356702, north).
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import { lots } from './lots.js';

export function bayPitch(width, id) {
  return width / Math.max(1, Math.round(width / (2.15 + (id % 5) * 0.147)));
}

function entry(id) {
  const [, points, , , , main] = lots.find(row => row[0] === id);
  const [x, y] = points[main], [r, t] = points[main + 1];
  const w = Math.hypot(r - x, t - y), u = (r - x) / w, v = (t - y) / w;
  const right = w - 0.08, left = right - Math.min(w - 0.16, bayPitch(w, id) * 1.82);
  const pt = (a, b) => [x + a * u + b * v, y + a * v - b * u];
  const rect = (a,b,c,d) => [pt(a,d),pt(c,d),pt(c,b),pt(a,b)];
  const base = rise(pt(left + 0.933, 2.18)[1]);
  // Remove turf only from the landing, stair and narrow entry walk.
  const reach = id === 356586 ? 8.4 : 8.2;
  // The Macpherson walk doglegs west of street tree 08180825.
  const shift = depth => id === 356702 ? Math.max(0, Math.min(1, (depth-2.18) / 2.27)) : 0;
  const cuts = [rect(left-0.03,0,right+0.03,1.68), rect(left+0.2,1.68,left+1.66,2.18)];
  for (const [a,b] of [[2.18,4.45],[4.45,reach]]) {
    const u = left + shift(a), v = left + shift(b);
    cuts.push([pt(v+0.2,b),pt(v+1.66,b),pt(u+1.66,a),pt(u+0.2,a)]);
  }
  return { id, base, cuts, level(a,b) {
    const along = (a-x)*u + (b-y)*v - left, out = (a-x)*v - (b-y)*u;
    if (out < 0 || out > reach) return;
    // The edge cap extends 47 mm past the timber boards.
    if (out <= 1.667 && along > 0 && along < right-left)
      return base + (out <= 1.62 ? 0.466 : 0.462);
    const w = along - shift(out);
    if (w < 0.2 || w > 1.66) return;
    if (out <= 2.18 && along >= 0.296 && along <= 1.57) return base + (out <= 1.907 ? 0.348 : 0.25);
    return rise(b) + 0.18;
  }};
}

export const samPorches = new Map([356586,356702].map(id => [id,entry(id)]));
export function samLanding(x,y) {
  if (x < 1492 || x > 1505 || y < 1559 || y > 1652) return;
  if (y < 1569) return samPorches.get(356586).level(x,y);
  if (y > 1643) return samPorches.get(356702).level(x,y);
}
