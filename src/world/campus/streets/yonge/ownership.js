// The arm, the backing bed and the context network use the same cross
// sections. Convex masks are built once for the offline street generators.
import { intersections, armY, armRadius, armTaper, profile } from '../../../../simulation/campus/yonge-profile.js';
import { v } from '../../buildings/bloor/detail.js';
import { mask } from '../axis/joins.js';
import { atVictoria, victoriaX, eastDundas, eastY, dundasHalf } from './dundas.js';
export { victoriaLine, victoriaHalf, victoriaZ } from './dundas.js';
import { victoriaRows } from './dundas.js';

export function returnX(y, s, d) {
  const [c, w] = profile(y);
  return c + s * (w + d);
}
export function armFrame(j, a) {
  const { x, w, y } = j, { s, name } = a;
  const victoria = atVictoria(a);
  const length = victoria ? victoriaX - x : a.length;
  const kerbEnd = victoria ? length - 4.18 : length;
  const taper=armTaper(j,a);
  function plan(d, offset) {
    const dr = armRadius(j,a,d*s) - a.r;
    const across = offset + dr*Math.max(-1,Math.min(1,offset/a.r));
    const t = (victoria && d > 90 ? eastY(x + d) : armY(j, a, d * s)) + across;
    // Ease the varying width of the Yonge kerb across two paving bays.
    const f = Math.max(0, Math.min(1, (d - w + 2) / 2, (w + 8 - d) / 3.37));
    const u = x + s * d;
    return v(u + f * (returnX(t, s, d - w) - u), t);
  }
  return { victoria, length, kerbEnd, taper, plan };
}

// Keep the exact vertices of the side street. Coalesce collinear runs
// only if both kerbs agree, including the end of the surveyed taper.
function boundaries(j, a) {
  const { length, taper, plan } = armFrame(j, a);
  const rows = [];
  function station(d) {
    const row = [d, plan(d, -a.r), plan(d, a.r)];
    const l = rows.at(-2), r = rows.at(-1);
    if (l && r) {
      const t = (r[0] - l[0]) / (d - l[0]);
      if ([1, 2].every(k => Math.abs(l[k].x + (row[k].x - l[k].x) * t - r[k].x) < 1e-8 &&
                            Math.abs(l[k].y + (row[k].y - l[k].y) * t - r[k].y) < 1e-8)) rows.pop();
    }
    rows.push(row);
  }
  for (let d = j.w + 4.63; d < length; d = 2 * (Math.floor(d / 2) + 1)) station(d);
  station(length);
  if (taper) station(length + taper);
  return rows;
}
const rows = new Map();
export const armMasks = [];
for (const j of intersections) for (const a of j.arms) {
  const section = boundaries(j, a);
  rows.set(a, section);
  for (let i = 1; i < section.length; ++i) {
    const [, lo, hi] = section[i - 1], [, u, t] = section[i];
    armMasks.push(mask(a.s > 0 ? [lo, u, t, hi] : [hi, t, u, lo]));
  }
}
for (let i = 2; i < eastDundas.length; ++i) {
  const p = (k, s) => v(eastDundas[k][0], eastDundas[k][1] + s * dundasHalf);
  armMasks.push(mask([p(i-1, -1), p(i, -1), p(i, 1), p(i-1, 1)]));
}
export const victoriaMasks = victoriaRows.slice(1).flatMap((b, i) => {
  const a = victoriaRows[i];
  return [0,1].map(k => mask([v(...a[k]), v(...b[k]), v(...b[k+1]), v(...a[k+1])]));
});

// Signed offsets from the actual profile remain zero at the inner seam.
// No long chord from the backing bed can cut a corner through a traffic lane.
export function bedLine(o, sign, side) {
  if (!o.j) return [4.63, 196].map(d => [d, returnX(o.y, side, d), o.y]);
  const { j, a } = o;
  const line = rows.get(a).map(row => {
    const p = row[sign > 0 ? 2 : 1], d = row[0] - j.w;
    return [d, p.x, p.y];
  });
  let y = line.at(-1)[2];
  if (atVictoria(a) || a.name==='Dundas Sq') {
    // Both parcels continue east of the last Yonge bay. Join their
    // backing seams *inside* the surveyed throat, then subtract the true
    // roadway. Extending two parallel kerbs across the block left open
    // strips at 277 Victoria and the Citytv entrance.
    const [d,x] = line.at(-1);
    const [,south,north] = rows.get(a).at(-1);
    y=(south.y+north.y)/2;
    const run=(north.y-south.y)/4;
    line.push([d+run,x+run,y]);
  }
  line.push([196, returnX(y, a.s, 196), y]);
  return line;
}
export function lineAt(line, d, s) {
  let i = 1;
  while (i < line.length - 1 && line[i][0] < d) ++i;
  const a = line[i - 1], b = line[i], t = (d - a[0]) / (b[0] - a[0]);
  const x = a[1] + t * (b[1] - a[1]), y = a[2] + t * (b[2] - a[2]);
  return [x - returnX(y, s, d), y];
}
