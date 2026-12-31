import {beverleyOpening,beverleyApron,walkWidth,joinedWalkZ,endBlend} from '../../simulation/spadina-beverley.js';
// Street stationing stays continuous through turns, curb cuts and the Bloor
// grade change. Short runs let the packet builder discard individual blocks.
import { approachMarks } from './approach-marks.js';
import { indexRibbons, trim } from './road-ribbons.js';
import { V } from '../../engine/geometry/math.js';
import { group, M, emitQuad as quad } from '../../engine/geometry/context.js';
import { sectionAt, joinHeight, grangeEast, grangeWalk, corners, roundCorner, dupontAccess, dupontApron } from '../../simulation/spadina.js';
const pave = (tone) => new M(tone, 0.0214);
const white = new M(0xe8e2d8, 0.114),
  centre = new M(0xdfac48, 0.109);
const dark = new M(0x464447, 0.0213),
  iron = new M(0x3f4140, 0.38),
  seam = pave(0x81796e);
const asphalt = [0x565658, 0x535456, 0x555356, 0x525253].map((c) => new M(c, 0.0213));
const concrete = [0xb8afa5, 0xb3aba3, 0xb7afa6, 0xaea79f, 0xb2aca2, 0xb6ada3].map(pave);
const kerb = pave(0xa0998d),
  gutter = pave(0x79736d),
  warning = new M(0xab6145, 0.0219);
function parts(road) {
  const breaks = [...road.points.map((p) => p[0])];
  for (const { t, r } of road.cuts)
    for (const s of [-1, 1])
      for (const d of [0, 0.14, 0.42, 0.91, 1.42, 2.1, 2.58, 3.91, 4.75, 6.05]) breaks.push(t + s * (r + d));
  if (joinHeight(road, road.start)) breaks.push(road.start + 15);
  breaks.sort((a, b) => a - b);
  const rows = [road.start];
  for (const v of breaks) {
    const a = rows.at(-1);
    if (v - a < 0.012 || v > road.end) continue;
    const count = Math.ceil((v - a) / (road.main ? 1.81 : 2.36));
    for (let i = 1; i <= count; i++) rows.push(a + ((v - a) * i) / count);
  }
  return rows;
}
// Keep packet group boundaries stable, but split the mesh at the actual
// mouth on *each* kerb. A corner on one side never cuts the opposite walk.
function schedule(road) {
  const stations = new Set(road.points.map(p => p[0]));
  if (road.name==='Beverley St') for(const y of beverleyOpening) stations.add(y);
  for (const gate of road.driveways??[]) for (const q of gate.slice(1))
    if (q>road.start && q<road.end) stations.add(q);
  if (road.name==='Dupont St') for(const x of dupontAccess) stations.add(x);
  const anchors = new Set();
  let last = -Infinity;
  for (const t of parts(road)) {
    if (t - last <= 54 || t >= road.end) continue;
    anchors.add(t);
    stations.add(t);
    last = t;
  }
  if (joinHeight(road, road.start)) stations.add(road.start + 15);
  for (const j of road.cuts) {
    for (const arm of [j.low, j.high]) if (arm)
      for (const d of [0, .14, .42, .91, 1.42, 2.1, 2.58, 3.91, 4.75, 6.05]) {
        stations.add(arm[0] - d);
        stations.add(arm[1] + d);
      }
  }
  const rows = [];
  let a = road.start;
  for (const b of [...stations].sort((a,b) => a-b)) {
    if (b <= a || b > road.end || Math.fround(a) === Math.fround(b)) continue;
    const n = Math.ceil((b-a)/(road.main ? 1.81 : 2.36));
    for (let j=0; j<n; j++) rows.push({
      a: a+(b-a)*j/n, b: j+1===n ? b : a+(b-a)*(j+1)/n, anchor: !j && anchors.has(a)
    });
    a = b;
  }
  return { road, rows };
}
function roadbed(road, i, a, b, campus, masks) {
  const t = (a + b) / 2,
    [, r, w] = sectionAt(road, t);
  const north = road.north;
  const data = [a, b].map((q) => {
    const [x, width, walk] = sectionAt(road, q),
      fade = joinHeight(road, q);
    const z = (north ? 0.002 : 0.004)*(1-endBlend(road,q)) + 0.183 * fade;
    const pave = 0.145 + (north ? 0 : 0.0019) + 0.054 * fade;
    return { x, width, walk, z, pave, q, at: (d, h) => (north ? new V(x + d, q, h) : new V(q, x + d, h)) };
  });
  const [u, v] = data;
  const arcade=!campus&&north&&a< -453.9&&b> -469.4;
  function sidewalk(points,m,clips = masks.walk) {
    trim(points, clips, row => {
      if (arcade && cutWalk(row,m,east,districtY)) return;
      quad(...row,m);
    });
  }
  function ribbon(l, r, m, clips) {
    const p = [l(u, 0), r(u, 0), r(v, 1), l(v, 1)];
    if (!north) p.reverse();
    sidewalk(p,m,clips);
  }
  const major = road.main || road.name === 'Dupont St' || road.name === 'Queen St W';
  const rail = !campus && major;
  const margin = (o, s) => o.walk ? roundCorner(corners(road,o.q,s)) : 0;
  ribbon(
    o => o.at(-o.width - margin(o,-1), o.z),
    o => o.at(o.width + margin(o,1), o.z),
    asphalt[Math.abs(Math.floor(t / 24)) % 4],
    masks.lane,
  );
  // Lane dashes have a fixed phase independent of panel subdivisions.
  // Both directions stop before the farthest projected crosswalk/stop bar.
  const clearance = Math.min(corners(road,t,-1), corners(road,t,1));
  if (major && clearance >= 4.75 && !(campus && road.main && Math.abs(t-772.47)<5.9)) {
    const paint = (s, l, h) => {
      const point = (q, k) => {
        const [x, w] = sectionAt(road,q);
        const d = x + s * (rail ? w - 3.48 : w * .49) + k * .055;
        const z = (north ? .002 : .004) + .183 * joinHeight(road, q) + .005;
        return north ? new V(d,q,z) : new V(q,d,z);
      };
      const p = [point(l,-1),point(l,1),point(h,1),point(h,-1)];
      sidewalk(north ? p : p.reverse(), s ? white : centre, masks.lane);
    };
    if (!rail) paint(0,a,b);
    if (rail ? road.main : r > 6) {
      const period = rail ? 5 : 6;
      for (let q = Math.floor(a/period)*period; q < b; q += period) {
        const l = Math.max(q,a), h = Math.min(q + period*.5,b);
        if (h - l > .001) for (const s of [-1,1]) paint(s,l,h);
      }
    }
  }
  for (const s of [-1, 1]) {
    const hand = s > 0 ? 1 : -1;
    const gap = corners(road, t, s);
    if (gap < 0 || !w) continue;
    const d = [corners(road, a, s), corners(road, b, s)];
    const edge = (o, k) => o.width + roundCorner(d[k]);
    const end = (o, k) => Math.max(edge(o, k) + 0.26, o.width + walkWidth(road,o.q,s,o.walk));
    const at = (o, k, f, h) => o.at(s * (edge(o, k) + f), h);
    const up = (o, k, f) => {
      const fall = Math.min(1, Math.max(0, Math.min(d[k] - 1.42, 4.75 - d[k]) / 0.85));
      let level=o.pave - 0.121 * fall * Math.max(0, 1 - f / 1.62);
      if(road.returns)level=joinedWalkZ(road,o.q,s,f,walkWidth(road,o.q,s,o.walk),level);
      if(road.name==='Beverley St' && s<0)return beverleyApron(o.q,f,o.walk,level);
      if(road===grangeEast)return grangeWalk(o.q,level);
      return road.name==='Dupont St' && s<0 ? dupontApron(o.q,f,o.walk,level) : level;
    };
    const band = (l, h, m) => (hand > 0 ? ribbon(l, h, m) : ribbon(h, l, m));
    band(
      (o, k) => at(o, k, -0.257, o.z + 0.002),
      (o, k) => at(o, k, 0, o.z + 0.002),
      gutter,
    );
    band(
      (o, k) => at(o, k, 0, o.z),
      (o, k) => at(o, k, 0, up(o, k, 0)),
      kerb,
    );
    // Cap the kerb up to the joint bed. The old 6 mm slot was open
    // all the way down to the asphalt.
    const kerbTop = 0.209;
    band(
      (o, k) => at(o, k, 0, up(o, k, 0) + 0.003),
      (o, k) => at(o, k, kerbTop, up(o, k, kerbTop) + 0.003),
      kerb,
    );
    const slab = (o, k, f, h) => {
      const len = kerbTop + (end(o, k) - edge(o, k) - kerbTop) * f;
      return at(o, k, len, up(o, k, len) + h);
    };
    band(
      (o, k) => slab(o, k, 0, -0.009),
      (o, k) => slab(o, k, 1, -0.009),
      seam,
    );
    band(
      (o, k) => slab(o, k, 1, 0),
      (o, k) => o.at(s * end(o, k), -0.012),
      seam,
    );
    const count = road.main ? (w > 4 ? 4 : 2) : 1;
    for (let j = 0; j < count; j++) {
      const p = (x, h) => slab(x, h, j / count, 0),
        q = (x, h) => slab(x, h, (j + 0.995) / count, 0);
      const aa = p(u, 0),
        bb = q(u, 0),
        cc = q(v, 1),
        dd = p(v, 1);
      const row = [aa, bb, cc.add(bb.sub(cc).scale(0.006)), dd.add(aa.sub(dd).scale(0.006))];
      if (north !== s > 0) row.reverse();
      sidewalk(row, concrete[(i * 7 + j * 3 + (s > 0 ? 2 : 0)) % 6]);
    }
    if (gap > 2.1 && gap < 3.91 && !(road===grangeEast && t>158.74)) {
      band(
        (o, k) => slab(o, k, 0.025, 0.006),
        (o, k) => slab(o, k, 0.22, 0.006),
        warning,
      );
      for (const f of [0.058, 0.102, 0.146, 0.19])
        band(
          (o, k) => slab(o, k, f, 0.01),
          (o, k) => slab(o, k, f + 0.006, 0.01),
          iron,
        );
    }
    if (major && b - a > 1.2 && i % 17 === 7 && clearance > 6) {
      const drain = (lo, hi, start, end, m, z) => {
        const p = (f,g) => {
          const [centre,width] = sectionAt(road,t+g);
          const d = centre + s * (width + f);
          const h = u.z + (v.z-u.z) * ((t+g-a)/(b-a)) + z;
          return north ? new V(d,t+g,h) : new V(t+g,d,h);
        };
        const row = [p(lo, start), p(hi, start), p(hi, end), p(lo, end)];
        if (north !== s > 0) row.reverse();
        quad(...row, m);
      };
      drain(-0.58, -0.07, -0.344, 0.344, iron, 0.009);
      for (let q = -0.31; q < 0.32; q += 0.063) drain(-0.54, -0.11, q, q + 0.029, dark, 0.014);
    }
  }
}
import {belowWell,cutWalk} from './corridor-lots.js';
import {east,north as districtY} from '../../simulation/spadina-origin.js';
function land(campus) {
  const line = (a, b, l, r, z, m) => quad(new V(l, a, z), new V(r, a, z), new V(r, b, z), new V(l, b, z), m);
  const sod = new M(0x77814e, 0.0217),
    lane = new M(0x807b70, 0.0213);
  const [x0, x1, y0, y1] = campus ? [-150, 336, 741, 1940] : [-232, 274, -714, -75];
  for (let y = y0; y < y1; y += 48) {
    group((campus ? 'Annex' : 'Spadina South') + ' / lot ground ' + y);
    for (let x = x0; x < x1; x += 48) {
      const t=Math.min(y1,y+48);
      if(!campus&&belowWell(x,y,x+48,t,-.009,lane,east,districtY))continue;
      line(y,t,x,x+48,-.009,campus&&y<1530?sod:lane);
    }
    // East of Huron Street Playground the last 48 m tile ended at
    // x=378. Continue the same grade under the park and distant blocks.
    // The Campus base already meets this row from the south at y=850.
    // No change to the playable boundary or street cross sections.
    if (campus && y >= 837 && y < 1221)
      for (let x = 378; x < 570; x += 48) line(Math.max(y,850),y+48,x,x+48,-.009,sod);
  }
}
// Same station schedule as the road mesh, including flared kerb returns.
// Used once at build time to split a pre-existing block of asphalt.
export function pavingMasks(roads,b,t) {
  const masks=[];
  for(const road of roads) {
    const reaches=road.north
      ? road.end>b && road.start<t
      : road.points.some(([q,c,r,w])=>c+r+w+2.36>b && c-r-w-2.36<t);
    if(!reaches)continue;
    const plan=schedule(road);
    indexRibbons([plan]);
    for(const {full} of plan.rows)if(full.t>b && full.b<t)masks.push(full);
  }
  return masks;
}
export function paving(roads, campus, corridor = false) {
  if (!corridor) land(campus);
  const plans = roads.map(schedule);
  const nearby = indexRibbons(plans);
  for (const { road, rows } of plans) {
    for (const [i,row] of rows.entries()) {
      if (row.anchor) {
        group((typeof corridor==='string' ? corridor : corridor ? 'Kensington' : campus ? 'Annex' : 'Spadina South') + ' / ' + road.name + ' road & walk ' + Math.round(row.a));
      }
      roadbed(road, i+1, row.a, row.b, campus, nearby(row));
      if (!campus) approachMarks(road,row.a,row.b);
    }
  }
}
