import {axisTurns} from '../../../../simulation/campus/axis-profile.js';
import {tramMasks} from '../../downtown/streets/axis-bed.js';
import { cutShaft } from '../../buildings/site-ground.js';
import {armouryBox,armouryFaces} from '../../../../simulation/campus/axis-armoury.js';
import {medianEdges,inRange} from './contacts.js';
import {branchStreet} from '../../../../simulation/campus/axis-profile.js';
import {block} from '../../../../engine/geometry/context.js';
import {westPosition} from '../../../../simulation/campus/axis-west.js';
import {plate} from '../../buildings/axis-north/fabric.js';
import { tram } from '../../../../modeling/vehicles/campus/streetcar.js';
import { noseX, centreY } from '../../../../simulation/campus/traffic.js';
import { car } from '../../../../modeling/vehicles/campus/vehicle.js';
import { scene } from '../../../../engine/geometry/context.js';
// Split the sloping road strips at every survey station and crossing.
// No overlapping sidewalk across a side road, including the bent 505 rails.
import { B, M, X, Y, quad, v, place, pair, rod, group, zinc, charcoal, lead } from '../../buildings/bloor/detail.js';
import {
  queenCar,
  avenueReturns, boswell, boswellEnd, boswellBack,
  cutAt,
  worksLane,
  drums,
  nearJunction,
  roadSegments,
  parked,
  branches,
  junctions,
  profile,
  patrickEdge,
  surveyedReturns, stations,
  returnSection,
  crossY,
} from '../../../../simulation/campus/axis-profile.js';
import { crossing, lampPost, utilities } from './fixtures.js';
import { branchSpans, mask, outside as clip } from './joins.js';
const asphalt = new M(0x555558, 0.0213),
  cement = new M(0xa9a7a4, 0.0214),
  joint = new M(0x716e6a, 0.0214),
  paint = new M(0xe8e5d9, 0.121),
  yellow = new M(0xeaa830, 0.12),
  green = new M(0x40836d, 0.0213),
  steel = new M(0xb7b3aa, 0.48),
  slab = [0xb9b7b3, 0xb3b0ac, 0xb8b5af, 0xbebcb7].map((c) => new M(c, 0.0214));
const lift = (y) => 0.105 + 0.064 * Math.max(0, 1 - Math.min(Math.abs(y - 703.56), Math.abs(y + 458)) / 3);
// Mirroring an offset reverses the face, including on the inner edge
// of a cycle track. Orient the deck before clipping. Vertical faces
// carry an explicit outward direction and must not be flattened.
function up(points) {
  const [a, b, c, d] = points;
  const det = (c.x - a.x) * (d.y - b.y) - (c.y - a.y) * (d.x - b.x);
  return det < 0 ? [a, d, c, b] : points;
}
const solidStrip = (a, b, c, d, mat) => quad(...up([a, b, c, d]), mat);
function strip(a,b,c,d,mat) {
  if(Math.min(a.x,b.x,c.x,d.x)<923.98 && Math.max(a.x,b.x,c.x,d.x)>870 &&
      Math.min(a.y,b.y,c.y,d.y)<-422 && Math.max(a.y,b.y,c.y,d.y)>-505.68 &&
      Math.abs((b.x-a.x)*(d.y-a.y)-(b.y-a.y)*(d.x-a.x))>1e-7){
    const positive=(b.x-a.x)*(d.y-a.y)>(b.y-a.y)*(d.x-a.x);
    cutShaft(a,positive?b:d,c,mat);
    cutShaft(a,c,positive?d:b,mat);
    return;
  }
  solidStrip(a,b,c,d,mat);
}
const outside = (points, mat, masks) => clip(up(points), mat, masks);
function wall(forward, a, b, c, d, mat, cuts) {
  const points = forward ? [a, b, c, d] : [a, d, c, b];
  if (cuts) clip(points, mat, cuts);
  else quad(...points, mat);
}
const pad = (x, y, u, t, z, m) => strip(v(x, y, z), v(u, y, z), v(u, t, z), v(x, t, z), m);
function bike(x, y, s, z) {
  place(v(x, y, z), X.scale(s), () => {
    // Flat stencils. Keep only the uncovered portion of each stroke,
    // even where the frame intersects a wheel or the arrow shaft.
    const parts = [];
    function mark(...points) {
      const poly = up(points);
      clip(poly, paint, parts);
      parts.push(mask(poly));
    }
    function stroke(a, b, c, d, radius) {
      const k = radius / Math.hypot(c - a, d - b), u = (d - b) * k, t = (a - c) * k;
      mark(v(a + u, b + t), v(c + u, d + t), v(c - u, d - t), v(a - u, b - t));
    }
    for (const b of [-0.49, 0.49])
      for (let i = 0; i < 12; i++) {
        const p = (a, r) => v(r * Math.cos(a), b + r * 1.48 * Math.sin(a));
        const a = (i * Math.PI) / 6;
        const end = ((i + 1) * Math.PI) / 6;
        mark(p(a, 0.127), p(a, 0.173), p(end, 0.173), p(end, 0.127));
      }
    for (const [a, b, c, d] of [
      [0, -0.49, -0.17, 0.12],
      [0, -0.49, 0.14, -0.04],
      [0.14, -0.04, -0.09, -0.04],
      [-0.09, -0.04, 0, 0.49],
      [0, 0.49, 0.14, -0.04],
      [-0.19, 0.47, 0.15, 0.47],
      [-0.16, -0.2, 0.15, -0.2],
    ])
      stroke(a, b, c, d, 0.026);
    stroke(0, 1, 0, 2.14, 0.055);
    for (const k of pair) stroke(0, 2.14, 0.25 * k, 1.73, 0.053);
  });
}
function feeder(a, b) {
  // Overhead service wire clipped to the collars on two real lamp posts.
  const sample = (t) => a.add(b.sub(a).scale(t)).sub(v(0, 0, 2.4 * t * (1 - t)));
  for (let k = 0; k < 10; k++) rod(sample(k / 10), sample((k + 1) / 10), 0.016, charcoal, 5);
}
const dropOff = new M(0x646467, 0.0213);
// In the joined district these are the actual TTC pours, including
// the flangeways. The standalone build clips to its two rail pairs.
const railExclusions=tramMasks();
function span(a, b, i, previous, mouths, medians) {
  const mid = (a + b) / 2,
    [cx, w, m] = profile(mid),
    north = a > 0,
    end = (y) => {
      const [c, r, h] = profile(y);
      return { y, c, r, h, z: lift(y) };
    },
    A = end(a),
    D = end(b);
  const p = (o, x, z = 0) => v(o.c + x, o.y, o.z + z);
  const j = nearJunction(mid);
  // Both kerbs and the back of the footway must meet the skew arm,
  // including the part *inside* an otherwise open station at Dundas.
  const edges = mouths.filter(m=>m.bottom<b && m.top>a);
  const islands=inRange(medians,a,b);
  const tracks=inRange(railExclusions,a,b,cx-w-2,cx+w+2);
  outside([p(A, -A.r), p(A, A.r), p(D, D.r), p(D, -D.r)], asphalt, islands);
  for (const s of pair) {
    const equipment = !j && i % 12 === (s < 0 ? 2 : 7);
    const exclude = [...islands,...tracks];
    if(equipment)exclude.push(utilityCover(cx,mid,w,s));
    const road = (l, r, h, mat, edge = false) => {
      const q = (o, d) => p(o, s * (edge ? o.r - d : d), h);
      outside([q(A, l), q(A, r), q(D, r), q(D, l)], mat, exclude);
    };
    const opening = j && j[s < 0 ? 2 : 3] && Math.abs(mid - crossY(j, cx + s * w - profile(j[0])[0])) < j[4] + 0.12;
    const crossingBand = j && (!north || j[7]) && !j[9];
    const access = s > 0 && cutAt(mid);
    const cycle = mid < 1321 && mid > -1447;
    const works = north && s > 0 && worksLane(mid);
    const track = cycle ? (north ? 2.54 : 2.29) : 0;
    if (!j || (north && !j[7] && !opening)) {
      if (north) road(0.058, 0.163, 0.008, yellow);
      else road(m + 0.026, m + 0.145, 0.007, yellow);
      const lanes = (north ? mid > 1325 || (mid > 1260 && s > 0) : mid < -910 && (s < 0 || mid > -1215 || mid < -1448))
        ? 3
        : 2;
      for (let l = 1; l < lanes; l++) {
        const off = m + ((w - track - m) * l) / lanes;
        if (i % 5 < 2 || (j && j[7])) road(off - 0.053, off + 0.053, 0.006, paint);
      }
    }
    if (cycle) {
      if (opening) road(0.03, 1.96, 0.003, green, true);
      if (!crossingBand && (!opening || i % 2 === 0)) road(1.92, 2.03, 0.006, paint, true);
      if (works && !opening) {
        road(2.32, 2.44, 0.008, paint, true);
        if (i % 3 === 1)
          strip(p(A, A.r - 2.116, 0.008), p(A, A.r - 2.03, 0.008),
            p(D, D.r - 2.234, 0.008), p(D, D.r - 2.32, 0.008), paint);
      }
      if (!works && !access && !opening && !crossingBand && i % 6 !== 0) {
        const k = (o, d, h) => p(o, s * (o.r - d), h);
        const run = Math.min(b - a - 0.08, 1.62);
        if (run > 0.18) {
          const C = end(a + run),
            cc = mid < 0 && s > 0 && mid < -1215;
          if (!cc) {
            strip(k(A, 2.11, 0.114), k(A, 2.42, 0.114), k(C, 2.42, 0.114), k(C, 2.11, 0.114), cement);
            for (const d of [2.11, 2.42])
              wall((d === 2.11) === (s > 0), k(A, d, 0), k(C, d, 0), k(C, d, 0.114), k(A, d, 0.114), joint);
            for (const o of [A, C])
              wall((o === C) === (s > 0), k(o, 2.11, 0), k(o, 2.42, 0), k(o, 2.42, 0.114), k(o, 2.11, 0.114), cement);
            if (i % 9 === 1) {
              const base = k(A, 2.27, 0.115);
              rod(base, base.add(v(0, 0, 0.85)), 0.047, paint, 7, 0.037);
              for (const h of [0.55, 0.67]) rod(base.add(v(0, 0, h)), base.add(v(0, 0, h + 0.052)), 0.048, zinc, 7);
            }
          }
        }
      }
      if (i % 22 === 7 && !j) bike(cx + s * (w - 1.02), mid, s, lift(mid) + 0.008);
    }
    const cuts = edges.filter(m=>s<0 ? m.left<cx && m.right>cx-w-11 : m.right>cx && m.left<cx+w+11);
    // A sampled opening can extend past its skew mouth at Queen.
    // Keep those shoulder stones. The exact road masks trim the rest.
    if(opening&&!cuts.length&&j[1]!=='QUEEN ST W')continue;
    const surface = (a,b,c,d,mat) => outside([a,b,c,d],mat,cuts);
    const r = (o, d, z) => v(o.c + s * (o.r + d), o.y, z);
    if (access && !opening) {
      const band = (d, e, z, h, mat) => surface(r(A, d, z), r(A, e, h), r(D, e, h), r(D, d, z), mat);
      band(0, 1.38, 0.116, 0.19, slab[2]);
      band(1.38, 3.57, 0.19, 0.197, slab[1]);
      band(3.57, 8.74, 0.197, 0.197, slab[0]);
      // The drive surface tapers to the OSM width at the private lot.
      const terminal = access[2],
        start = cx + w + 3.57;
      if (start < terminal + 0.77) {
        const u = Math.min(start, terminal - 0.65);
        strip(v(u, a, 0.199), v(terminal + 0.61, a, 0.199), v(terminal + 0.61, b, 0.199), v(u, b, 0.199), dropOff);
      }
      for (const o of [A, D]) {
        if (cutAt(o.y + (o === A ? -1 : 1) * 0.86)) continue;
        wall(o === D, r(o, 0, 0.116), r(o, 1.38, 0.19), r(o, 1.38, 0.193), r(o, 0, 0.19), cement);
      }
      if (i % 2 === 0) road(0.054, 1.88, 0.011, green, true);
      continue;
    }
    const ramp = j && Math.abs(Math.abs(mid - crossY(j, cx + s * w - profile(j[0])[0])) - j[4]) < 3.08;
    const z = ramp ? 0.139 : 0.19,
      back = north ? 6.14 : 8.74;
    wall(s < 0, r(A, 0, A.z), r(D, 0, D.z), r(D, 0, z), r(A, 0, z), joint, cuts);
    surface(r(A, 0, z), r(A, 0.28, z), r(D, 0.28, z), r(D, 0, z), cement);
    const band = (l, t, h, u, mat) => surface(r(A, l, h), r(A, t, u), r(D, t, u), r(D, l, h), mat);
    band(0.28, 1.24, z, 0.19, ramp ? new M(0xb98e65, 0.0214) : slab[(i + 1) % 4]);
    if (ramp)
      for (let n = 0; n < 5; n++)
        band(0.34 + n * 0.13, 0.369 + n * 0.13, z + 0.009 + n * 0.007, z + 0.011 + n * 0.007, joint);
    const dt = (back - 1.24) / (north ? 3 : 4);
    for (let k = 0; k < (north ? 3 : 4); k++) {
      const d = 1.24 + k * dt;
      band(d, d + 0.019, 0.19, 0.19, joint);
      band(d + 0.019, d + dt, 0.19, 0.19, slab[(i + k * 7) % 4]);
    }
    const C = end(a + Math.min(0.018, (b - a) / 2));
    surface(r(A, 0.28, 0.194), r(A, back, 0.194), r(C, back, 0.194), r(C, 0.28, 0.194), joint);
    if (!j && i % 19 === (s < 0 ? 2 : 11)) {
      const x = cx + s * (w + 0.63);
      lampPost(x, mid, s, north);
      if (north) {
        const point = v(x, mid, 6.879);
        if (previous[s] && mid - previous[s].y < 60) feeder(previous[s], point);
        previous[s] = point;
      }
    }
    if (equipment) utilities(cx, mid, w, s, i);
  }
}
// One-way approaches in the OSM extract. Only the part of Lowther west of
// the first 52 m is one-way. Prince Arthur widens into a left turn pocket.
const oneWay = new Set([
  'BERNARD AVE',
  'WEBSTER AVE',
  'TRANBY AVE',
  'YORKVILLE AVE',
  'PRINCE ARTHUR AVE',
  'ORDE ST',
  'RICHMOND ST W',
]);
// At a change in the through profile the two ends of a skew return
// do not determine a straight joining edge. Clip the arm to each
// surveyed trapezoid so cycle paint at the nose cannot be buried.
const throughCuts=stations.slice(1).flatMap(([t,b,s],i)=>{
  const [y,a,r]=stations[i];
  if(t-y>500)return [];
  return [mask([v(a-r,y),v(a+r,y),v(b+s,t),v(b-s,t)])];
});
// The utility casting has an 18-sided rim. Omit paint only within its
// actual footprint. Never cover a dash with another piece of asphalt.
function utilityCover(c,y,w,s) {
  const x=c+s*(w-4.26);
  return mask(Array.from({length:18},(_,j)=>{
    const theta=2*Math.PI*j/18;
    return v(x+.398*Math.cos(theta),y+.398*Math.sin(theta));
  }));
}
// Exclusive ownership of the corner by the through sidewalk. The arm
// takes the carriageway out of this area before we tessellate either.
const flanks=stations.slice(1).flatMap(([t,b,s],i)=>{
  const [y,a,r]=stations[i];
  if(t-y>500)return [];
  const back=t>0?6.14:8.74;
  return [mask([v(a-r-back,y),v(a+r+back,y),v(b+s+back,t),v(b-s-back,t)])];
});
import {richmondApproach,richmondCut} from './richmond.js';
throughCuts.push(richmondCut);
flanks.push(richmondCut);
function layout(j) {
  const [y, name, l, r, w, , , signal, rail, skip] = j,
    [c, k] = profile(y);
  if (name===boswell.name) return; // The entire terminating arm is EOR 6406.
  const a = l ? -l : -k,
    b = r ? r : k;
  const measured = surveyedReturns.get(y);
  const p = (u, d, h) => {
    const x = c + u, centre = crossY(j, u);
    const q = measured && returnSection(j, x);
    if (!q) {
      // The municipal survey reserves 3.27 m on these cross streets.
      // Lock the curb at 280 mm, sharing the last 30 mm between slabs.
      const f=y< -455?Math.min(1,Math.max(0,(Math.abs(d)-w-.28)/2.96)):0;
      return v(x,centre+d+Math.sign(d)*.03*f,h);
    }
    const offset = Math.abs(d) - w;
    const z = h < .18 ? q.z + h - .112 : q.walk + h - .192;
    if (offset < 0) return v(x, (q.divider ?? (q.lo + q.hi) / 2) + d, z);
    const edge = d > 0 ? q.hi : q.lo;
    const back = (d > 0 ? q.north : q.south) ?? centre + Math.sign(d) * (w + 3.27);
    // Keep the 280 mm curb face. Only the two slab courses taper.
    const lip = edge + Math.sign(d) * .28;
    const t = (offset - .28) / (3.24 - .28);
    return v(x, t <= 0 ? edge + Math.sign(d) * offset : lip + t * (back - lip), z);
  };
  const peaks = measured ? measured.map(row => row[0] - c) : [];
  const turns=axisTurns(y);
  if(turns)for(const [u] of turns)
    if(!peaks.some(x=>Math.abs(x-u)<.024))peaks.push(u);
  const stops = [a, b, ...peaks.filter(u => u > a + .001 && u < b - .001)];
  for (let u = a + 1.64; u < b - .001; u += 1.64)
    if (!peaks.some(s => Math.abs(u-s) < .12)) stops.push(u);
  stops.sort((a,b) => a-b);
  const mouths=[];
  for(let i=1;i<stops.length;i++){
    const u=stops[i-1],t=stops[i],d=(u+t)/2;
    if(!name || (skip && d > -skip) || Math.abs(d)<=k-1.76)continue;
    mouths.push(mask([p(u,-w,.112),p(t,-w,.112),p(t,w,.112),p(u,w,.112)]));
  }
  return {j,c,k,p,stops,mouths};
}
import { middleCumberland } from './cumberland-link.js';
import { princeMouth } from '../../../../simulation/campus/bedford-aisle.js';
// One return replaces both intersecting tangent sidewalks. Through roads
// and their markings keep the original survey boundaries.
const [al,ab,ar,atop]=armouryBox;
const armouryCut=mask([v(al,ab),v(ar,ab),v(ar,atop),v(al,atop)]);
function armouryTurn(){
  const materials={wall:joint,cement,slab:slab[2],road:asphalt};
  for(const [kind,a,b,c] of armouryFaces){
    const last=v(...c);
    quad(v(...a),v(...b),last,last,materials[kind]);
  }
}
function side({j,c,k,p,stops}, branchMasks, streetMasks, medians) {
  const [y, name, l, r, w, , , signal, rail, skip] = j;
  if (name) group('横街 · ' + name);
  if(name==='CUMBERLAND ST')middleCumberland();
  const crossCuts=[...inRange(medians,y-w-9,y+w+9),...inRange(railExclusions,y-w-10,y+w+10,c-k-6,c+k+6)];
  const lineCuts=rail?[...branchMasks,...inRange(railExclusions,y-60,y+60,c-l,c+r)]:branchMasks;
  const footCuts=[...branchMasks,...flanks.filter(m=>m.bottom<y+40 && m.top>y-40)];
  if(name==='ARMOURY ST')footCuts.push(armouryCut);
  // Surveyed north mouth of EOR 6412. Remove both the vertical curb and
  // the side slabs under the entrance. An interior overlap of 20 mm also
  // clips the coincident upright face. The through deck remains whole.
  if(name==='PRINCE ARTHUR AVE')
    footCuts.push(mask(princeMouth.map(([x,y])=>v(x,y>765?y+.02:y)).reverse()));
  for (let i = 0; i < stops.length - 1; ++i) {
    const u = stops[i], t = stops[i+1],
      d = (u + t) / 2;
    if (skip && d > -skip) continue;
    const piece = (a, b, z) => [p(u, a, z), p(t, a, z), p(t, b, z), p(u, b, z)];
    const run = (a, b, z, mat, cuts=lineCuts) => outside(piece(a, b, z), mat, cuts);
    if (name) {
      // Stop the side strip precisely at the through road. The turn and
      // its opening use the same profile. Only rails cross that seam.
      if (Math.abs(d) > k - 1.76) {
        const poly=piece(-w,w,.112);
        streetMasks.push(mask(poly));
        const a=returnSection(j,c+u), b=returnSection(j,c+t);
        if(a?.through!=null && b?.through!=null && (a.hi-a.through>1e-5||b.hi-b.through>1e-5)){
          const lo=v(c+u,a.through,a.z),hi=v(c+t,b.through,b.z);
          outside([poly[0],poly[1],hi,lo],asphalt,throughCuts);
          // The tapered ends each have only three distinct corners.
          if(a.hi-a.through>1e-5 && b.hi-b.through>1e-5)quad(lo,hi,poly[2],poly[3],dropOff);
          else if(a.hi-a.through>1e-5)quad(lo,hi,poly[3],poly[3],dropOff);
          else quad(lo,hi,poly[2],poly[2],dropOff);
        }else outside(poly,asphalt,throughCuts);
      }
    }
    if(name==='LANE N DAVENPORT W AVENUE')continue;
    for (const s of pair) {
      if (Math.abs(d) > k + 1.12 && name) {
        // A dash is a whole station span. Test the nearest edge of
        // the span against the far edge of the striped crossing.
        if (name==='RICHMOND ST W'?Math.min(Math.abs(u),Math.abs(t))>=k+4.22:Math.abs(d)>k+3.36) {
        if (name === 'RICHMOND ST W') {
          if (i % 4 < 2) run(s * (w / 3 - 0.05), s * (w / 3 + 0.05), 0.121, paint);
        } else if (name === 'PRINCE ARTHUR AVE') {
          if (s > 0 && d > -39.26 && (d > -24 || i % 3)) run(-0.055, 0.055, 0.121, paint);
        } else if (name !== 'CUMBERLAND ST' && !oneWay.has(name) && (name !== 'LOWTHER AVE' || d >= -52.06)) {
          if (w > 3.45) run(s * 0.019, s * 0.109, 0.121, yellow);
          if (w > 5.7 && i % 4 < 2) run(s * 3.1, s * 3.2, 0.121, paint);
        }
        }
        if (Math.abs(d) > k + 2.12) {
          wall(s > 0, p(u, s * w, 0.102), p(t, s * w, 0.102), p(t, s * w, 0.196), p(u, s * w, 0.196), joint, footCuts);
          run(w * s, (w + 0.28) * s, 0.196, cement, footCuts);
          for (let m = 0; m < 2; m++)
            run(s * (w + 0.28 + 1.48 * m), s * (w + 0.28 + 1.48 * (m + 1)), 0.192, slab[(i + m) % 4], footCuts);
          outside([
            p(u, s * w, 0.195),
            p(u + 0.019, s * w, 0.195),
            p(u + 0.019, s * (w + 3.24), 0.195),
            p(u, s * (w + 3.24), 0.195)],
            joint, footCuts);
        }
      }
      // The 501 and 505 rail castings, wire and stirrups are continuous across University.
    }
  }
  if ((!name && !signal) || name==='LANE N DAVENPORT W AVENUE') return;
  if (name==='RICHMOND ST W') {
    // The south crossing is already inlaid in the two curved decks.
    // The north crossing stops at each of the planted island kerbs.
    const cuts=[...crossCuts,richmondCut];
    for(const s of pair) {
      for(let i=0;i<12;i++) {
        const a=7.19+i*1.061, b=a+.522, edge=(x,y)=>v(c+s*x,y,.114);
        outside([edge(a,-1528.91),edge(b,-1528.91),edge(b,-1525.49),edge(a,-1525.49)],paint,cuts);
      }
      for(let i=0;i<10;i++){
        const a=-4.98+i*1.036,b=a+.502;
        const bar=(t,h)=>p(s*(k+t),h,.121);
        outside([bar(1.04,a),bar(4.22,a),bar(4.22,b),bar(1.04,b)],paint,cuts);
      }
    }
  } else if (signal) crossing(j, c, k, crossCuts);
  else if (!skip) {
    const s = l ? -1 : 1;
    for (const d of [k + 1.18, k + 3.22]) {
      const u=s*d, bar=(x,h)=>p(x,h*(w-.14),.120);
      quad(bar(u-.079,-1),bar(u+.079,-1),bar(u+.079,1),bar(u-.079,1),paint);
    }
  }
}
// Offline continuation of the west approaches. Both ends use the existing
// normal and height, including the raised Prince Arthur section at Bedford.
function westPaving(branchMasks,streetMasks) {
  const verge=new M(0x6d7e46,.0217);
  const pieces=[];
  for (const arm of avenueReturns) {
    const at=(row,d,z)=>arm.north?v(row[1]-d,row[0],z):v(row[0],row[1]+d,z);
    for (let j=1;j<arm.points.length;++j) {
      const start=arm.points[j-1][0],end=arm.points[j][0];
      const count=Math.ceil((end-start)/1.76);
      for(let i=0;i<count;i++) {
        const from=westPosition(arm,start+(end-start)*i/count);
        const to=westPosition(arm,start+(end-start)*(i+1)/count);
        const band=(lo,hi)=>[lo(from),lo(to),hi(to),hi(from)];
        const kerb=s=>q=>at(q,s*q[2],q[7]);
        const lane=band(kerb(-1),kerb(1));
        pieces.push({arm,from,to,at,band,lane,cut:mask(lane)});
      }
    }
  }
  const walks=pieces.map(q=>q.cut);
  let current,phase;
  for(const {arm,from,to,at,band,lane,cut} of pieces) {
    if (arm!==current) {
      group('大道西侧 · '+arm.name+' / '+arm.id);
      current=arm;
      phase=0;
    }
    // Boswell owns the bend into its service lane. The existing north
    // branch of Avenue is clipped against the Pears mouth below.
    outside(lane,asphalt,arm.id===59800?streetMasks:[]);
    streetMasks.push(cut);
    const nearby=m=>m!==cut && m.right>cut.left-11 && m.left<cut.right+11 &&
      m.top>cut.bottom-11 && m.bottom<cut.top+11;
    const openings=walks.filter(nearby);
    if(arm.id===6390)openings.push(...branchMasks.filter(nearby),...flanks.filter(nearby));
    for(const s of pair){
      if(arm.id===6396||arm.id===6408){
        const mark=(d,w,mat)=>outside(band(q=>at(q,d-w,q[7]+.009),q=>at(q,d+w,q[7]+.009)),mat,[]);
        mark(s*.064,.045,yellow);
        if(arm.id===6396 && phase%4<2)mark(s*3.14,.051,paint);
      }
      const w=s<0?3:4,g=s<0?5:6;
      if(!from[w]&&!to[w])continue;
      const p=(q,d,z)=>{
        const a=at(q,s*(q[2]+d),z);
        // Existing walks stop 370 mm before the asphalt at Bedford.
        return arm.id===6411 && q[0]===arm.start?v(718.86,a.y,z):a;
      };
      const edge=(offset,z)=>q=>p(q,offset(q),z(q));
      const run=(a,b,m)=>outside(s>0?band(a,b):band(b,a),m,openings);
      const curb=edge(()=>0,q=>q[8]+.004);
      const lip=edge(()=>.26,q=>q[8]+.004);
      run(edge(()=>0,q=>q[7]),curb,joint);
      run(curb,lip,cement);
      if(from[g]||to[g]){
        const low=edge(()=>.26,q=>q[8]-.023);
        const high=edge(q=>q[g]+.26,q=>q[8]-.023);
        run(lip,low,joint);
        run(low,high,verge);
        run(high,edge(q=>q[g]+.26,q=>q[8]),joint);
      }else run(lip,edge(()=>.26,q=>q[8]),joint);
      const back=edge(q=>q[w]+q[g],q=>q[8]);
      run(edge(q=>q[g]+.26,q=>q[8]),back,slab[phase%4]);
      run(back,edge(q=>q[w]+q[g],()=>-.09),joint);
    }
    ++phase;
  }
  // Closed end of Boswell, 2025 orthophoto and physical sidewalk
  // 12034. Tie both walks across the end without opening a road to Avenue.
  const [x,y,r,s,n]=boswellEnd, lo=y-r, hi=y+r;
  quad(v(x,lo,.112),v(x,lo,.196),v(x,hi,.196),v(x,hi,.112),joint);
  const end=(a,b,z,m)=>strip(v(a,lo,z),v(b,lo,z),v(b,hi,z),v(a,hi,z),m);
  end(x,x+.26,.196,cement);
  end(x+.26,x+1.35,.192,slab[1]);
  const bed=x+1.35;
  strip(v(bed,lo,.169),v(boswellBack(lo),lo,.169),v(boswellBack(hi),hi,.169),v(bed,hi,.169),verge);
  const path=(a,b)=>strip(v(x,a,.192),v(boswellBack(a),a,.19),v(boswellBack(b),b,.19),v(x,b,.192),slab[1]);
  path(lo-s,lo);
  path(hi,hi+n);
  // Surveyed dog-leg at the service court. Keep the return clear of the
  // occupied slab of Pears at x=852.20 rather than extending into the shop.
  plate([[852.05,1372.30],[852.05,1374.62],[852.01,1388.67],
    [842.95,1388.50],[842.94,1386.25],[842.48,1384.4],[840.65,1381.33],
    [839.25,1380],[837.14,1378.69],[834.03,1378.02],[837.76,1367.81],
    [842.14,1371.76],[843.96,1372.32]],.112,asphalt);
}

export function paving() {
  const previous = {}, medians=medianEdges();
  const arms=junctions.map(layout).filter(Boolean), mouths=arms.flatMap(a=>a.mouths);
  if(!railExclusions.length) {
    for(const {j,p,stops} of arms)if(j[8]){
      for(let i=1;i<stops.length;i++)for(const s of pair)for(const g of pair){
        const u=stops[i-1],t=stops[i],z=s*1.57+g*.7475;
        railExclusions.push(mask([p(u,z-.099,.131),p(t,z-.099,.131),
                                  p(t,z+.099,.131),p(u,z+.099,.131)]));
      }
    }
  }
  const stationsByPage=Array.from(roadSegments());
  for (const [i,[start,finish,index,title,b]] of stationsByPage.entries()) {
    if (index % 46 === 0) {
      group(title + ' · ' + Math.round(start) + ' m');
      // The next page starts on a survey station. A fixed 112 m span
      // laid successive sheets 25–40 m on top of one another. Avenue
      // uses the surveyed perimeter and no sheet below its street bed.
      if(start<0){
        const next=stationsByPage[i+46];
        const end=next&&next[3]===title?next[0]:b;
        const limit=start< -1110 && end> -1470?1160:1230;
      for (let x = 684; x < limit; x += 42) pad(x, start, Math.min(x + 42,limit), end, -0.038, slab[(x / 2) % 4]);
      }
    }
    span(start, finish, index, previous, mouths, medians);
  }
  // Support the one additional Pears cross section behind the last block.
  group('皮尔斯大道 · Pears frontage');
  for(let x=684;x<953;x+=36)pad(x,1418,Math.min(953,x+36),1435.7,-.089,slab[1]);
  const routes = branchSpans(branches);
  const branchMasks = routes.flatMap(route => route.spans.map(segment => segment.road));
  const streetMasks = [];
  for (const arm of arms) side(arm, branchMasks, streetMasks, medians);
  westPaving(branchMasks,streetMasks);
  connectors(routes, streetMasks, branchMasks);
  group('支路 · UNIVERSITY AVE');
  richmondApproach();
  queenStreetcar();
  group('约克维尔施工慢行带 · Yorkville temporary cycle lane');
  const orange = new M(0xe26020, 0.27),
    rubber = new M(0x272423, 0.24),
    sand = new M(0xd9a33e, 0.31);
  for (const [x, y, large] of drums) {
    const disk = (z, h, r, mat, top = r) => rod(v(x, y, z), v(x, y, z + h), r, mat, 16, top);
    if (large) {
      disk(0.19, 0.83, 0.394, sand, 0.478);
      for (const h of [0.395, 0.84, 0.96]) disk(h, 0.036, 0.478, sand);
      disk(1.02, 0.058, 0.492, rubber);
      disk(1.078, 0.106, 0.488, rubber, 0.108);
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        rod(v(x, y, 1.188), v(x + 0.481 * Math.cos(a), y + 0.481 * Math.sin(a), 1.087), 0.018, rubber, 4);
      }
    } else {
      disk(0.19, 0.069, 0.391, rubber);
      for (let i = 0; i < 8; i++)
        disk(0.259 + i * 0.114, 0.114, 0.243 - 0.008 * i, i % 2 ? orange : rubber, 0.235 - 0.008 * i);
      disk(1.171, 0.038, 0.207, rubber);
      for (const s of pair) B(x + s * 0.103 - 0.013, y - 0.022, 1.206, x + s * 0.103 + 0.013, y + 0.022, 1.32, rubber);
      B(x - 0.115, y - 0.022, 1.302, x + 0.115, y + 0.022, 1.338, rubber);
    }
  }
}
function connectors(routes, streetMasks, branchMasks) {
  let priority = [...streetMasks];
  for (const { title, width: w, spans } of routes) {
    group('支路 · ' + title);
    if(title==='ARMOURY ST')armouryTurn();
    for (const [index, {p: station, length, road}] of spans.entries()) {
      // The legacy mask is needed only at Dundas. At the open north
      // terminal, interpolate both verges and match the skew cut exactly.
      const patrick = title === 'ST PATRICK ST' && !index;
      const p = patrick ? (s, d, z) => {
        const q = station(s, d, z);
        if (s >= 25) return q;
        const {left, right, mix, floor, west, east} = patrickEdge(s);
        const side = Math.sign(d);
        const edge = station(s, side * w, z);
        const walk = Math.max(0, (Math.abs(d) - w) / 2.5);
        const kerb = side < 0 ? left : right;
        const dx = (kerb - edge.x) * mix * (1 - walk);
        const x = q.x + dx;
        let y = q.y + dx * .5 / 39.99;
        // The shared mesh boundary has two additional vertices where
        // the downtown deck crosses a source tile and a lane mouth.
        if (!s) {
          if (Math.abs(d) <= w) {
            const t = (d + w) / (2 * w);
            const px = left + (right - left) * t;
            y = px <= 792 ? -935.034 + .03 * (px - left) / (792 - left)
              : px <= 792.846 ? -935.004 + .009 * (px - 792) / .846
              : -934.995 + .045 * (px - 792.846) / (right - 792.846);
            return v(px, y, z + (z < .18 ? floor - .109 : (side < 0 ? west : east) - .186));
          }
          y = side < 0 ? -935.034 - .030 * walk : -934.95 + .036 * walk;
        }
        return v(x, y, z + (z < .18 ? floor - .109 : (side < 0 ? west : east) - .186));
      } : station;
      const i = index + 1;
      const near = m => m.left < road.right + 3 && m.right > road.left - 3 &&
        m.bottom < road.top + 3 && m.top > road.bottom - 3;
      const cuts = priority.filter(near);
      const openings = [...streetMasks, ...branchMasks].filter(m => m !== road && near(m));
      if((title==='ARMOURY ST'||title==='CENTRE AVE')&&near(armouryCut))openings.push(armouryCut);
      const count = Math.ceil(length / 1.84);
      for (let k = 0; k < count; k++) {
        const start = (length * k) / count,
          end = (length * (k + 1)) / count;
        const run = (x, y, z, m, clip = openings) =>
          outside([p(start, x, z), p(end, x, z), p(end, y, z), p(start, y, z)], m, clip);
        if (patrick && !k) {
          const offset = x => w * (2 * (x - 789.561) / (796.428 - 789.561) - 1);
          const stops = [-w, offset(792), offset(792.846), w];
          for (let t = 1; t < stops.length; t++) run(stops[t-1], stops[t], .109, asphalt, cuts);
        } else run(-w, w, 0.109, asphalt, cuts);
        for (const s of pair) {
          if (w > 3.8) run(0.022 * s, 0.11 * s, 0.119, yellow);
          if (w > 7 && k % 5 < 2) for (let t = 3.12; t < w - 1; t += 3.12) run(s * t, s * (t + 0.11), 0.12, paint);
          wall(s > 0, p(start, w * s, 0.102), p(end, w * s, 0.102), p(end, w * s, 0.187), p(start, w * s, 0.187), joint, openings);
          run(s * w, s * (w + 0.25), 0.187, cement);
          run(s * (w + 0.25), s * (w + 2.5), 0.186, slab[(k + i) % 4]);
          outside([
            p(start, w * s, 0.188),
            p(start + 0.018, w * s, 0.188),
            p(start + 0.018, (w + 2.5) * s, 0.188),
            p(start, (w + 2.5) * s, 0.188)],
            joint, openings);
        }
      }
    }
    priority.push(...spans.map(segment => segment.road));
  }
  group('横街停车 · Curbside parking');
  for (const [x, y, s, paint, slope] of parked) {
    place(v(x, y, 0.112), v(s, s * slope).unit(), () => {
      car(0, 0, paint, true);
      // Car registers a local obstacle. The transformed footprint is shared
      // with the extension guide through the parking table.
      scene.obstacles.pop();
    });
  }
}

// Reuse the project's articulated TTC mesh in its straight, stationary pose.
// It has no dynamic bones, passengers or collision entry in the moving fleet.
function queenStreetcar() {
  const a = scene.v.length,
    previous = scene.joint;
  scene.joint = 1;
  scene.queenRun = true;
  try {
    tram();
  } finally {
    scene.queenRun = false;
    scene.joint = previous;
  }
  scene.obstacles.pop();
  const { x, y, slope } = queenCar;
  const along = v(-1, -slope).unit(),
    across = v(-along.y, along.x);
  for (let i = a; i < scene.v.length; i++) {
    const q = scene.v[i],
      p = q.p,
      n = q.n;
    q.p = v(x, y, 0.122 + p.z)
      .add(along.scale(p.x - noseX))
      .add(across.scale(p.y - centreY));
    q.n = along
      .scale(n.x)
      .add(across.scale(n.y))
      .add(v(0, 0, n.z));
    q.joint = 0;
  }
}
