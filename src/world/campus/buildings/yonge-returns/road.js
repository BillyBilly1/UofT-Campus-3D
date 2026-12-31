import {continuations} from '../../../../simulation/campus/yonge-grade-returns.js';
import {gouldRamp,precinct,gouldZ} from '../../../../simulation/campus/gould.js';
import { samPorches } from './sam-tile.js';
import { block } from '../../../../engine/geometry/context.js';
import { waltonCuts } from '../../streets/yonge/walton.js';
import { makeSeams, seamCuts } from '../../streets/yonge/seams.js';
import { surveyCuts } from '../../streets/survey-cuts.js';
import { irwinReturn, irwinApron } from '../../streets/yonge/irwin.js';
import { ShapeUtils, Vector2 } from 'three';
import { mcGillFootprint } from '../yonge-college/garden.js';
import { engineMask } from '../../../../simulation/campus/fire-apron.js';
import { outside, mask } from '../../streets/axis/joins.js';
import { Tree } from '../../landscape/grove.js';
import { M, v, quad, group, rod, zinc, charcoal, lead, ash } from '../axis-north/fabric.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import { woodRise } from '../yonge-north/gardens.js';
import { extra, city } from './plan.js';
import { fitted } from './fitted.js';
import { paving, edges, lawns } from './surface-plan.js';
import { onGrade } from '../../streets/yonge/section.js';
import { armMasks, victoriaMasks } from '../../streets/yonge/ownership.js';
import { northMasks } from '../yonge-north/exclusions.js';
import { yardTrees } from '../quad/east/yard-site.js';
const road = new M(0x464649, 0.0213),
  concrete = new M(0x98928a, 0.0214),
  lane = new M(0xc6a35c, 0.0219);
const at = ([x, y], z) => v(x, y, rise(y) + z);
// The service loop in OSM way 205300312 is an aisle within lot 195.
// Keep the Price sidewalk and the short public throat, not automatic
// pedestrian buffers, lamps and curbs around the painted parking stalls.
const inPrice = ([x, y]) => x >= 1607.9 && x <= 1635.7 && y >= 1676.5 && y <= 1728;
// Fill the gap to the Bay Street crossings and follow the Queen
// hoarding. These lines extend beyond the walkable junction arms.
const downtownPaving=p=>p.every(([x,y])=>x<1540 && y< -456);
function farPaving() {
  const cuts = [];
  const works = new M(0x393735, 0.31),
    paint = new M(0xd6d3bf, 0.11);
  for (const {section,arm,r,closed,start,runs} of continuations) {
    if(section!==-1443)continue;
    group('Yonge St / intersections ' + section);
    for (const {l:x,b:y,u,t,n,weights} of runs) {
      const at = (k, d, z) => {
        const px = x + ((u - x) * k) / n;
        const f = weights[k];
        // Track and pavement use the same ramp as the asphalt.
        const offset = Math.abs(d) < r ? d : d + Math.sign(d) * (arm.r - r) * f;
        return v(px, y + ((t - y) * k) / n + offset, z + (start - .312) * f);
      };
      // Split at the two stations straddling the end of the taper.
      // A single chord over the whole street exposed the old bed.
      let lo=0;
      for (let hi=1; hi<=n; hi++) {
        if(hi<n && (r===arm.r || (weights[hi-1]>0)===(weights[hi+1]>0)))continue;
        const cut=[at(lo,-r-2.56,0),at(hi,-r-2.56,0),at(hi,r+2.56,0),at(lo,r+2.56,0)];
        cuts.push(mask(u > x ? cut : cut.reverse()));
        lo=hi;
      }
      const strip = (k, d, e, z, m) => {
        const p = [at(k, d, z), at(k + 1, d, z), at(k + 1, e, z), at(k, e, z)];
        if ((u - x) * (e - d) < 0) p.reverse();
        quad(...p, m);
      };
      for (let i = 0; i < n; i++) {
        strip(i, -r, r, 0.312, road);
        for (let k of [-1, 1]) {
          strip(i, (r + .19) * k, (r + 2.56) * k, 0.443, concrete);
          strip(i, r * k, (r + 0.19) * k, 0.448, ash);
          quad(at(i, k * r, 0.3), at(i + 1, k * r, 0.3), at(i + 1, k * r, 0.448), at(i, k * r, 0.448), ash);
          if (r > 5)
            for (const f of [-0.7475, 0.7475]) {
              const q = k * 1.612 + f;
              strip(i, q - 0.119, q + 0.119, 0.319, lead);
              strip(i, q - 0.036, q + 0.036, 0.326, zinc);
            }
          if (!closed && r > 5) {
            rod(at(i, 1.61 * k, 5.96), at(i + 1, 1.61 * k, 5.96), 0.014, lead, 5);
            if (i % 13 === 1) {
              rod(at(i, k * (r + 0.66), 0.416), at(i, k * (r + 0.66), 7.03), 0.083, zinc, 7);
              rod(at(i, k * (r + 0.66), 6.86), at(i, 0, 5.96), 0.019, lead, 5);
            }
          }
          if (closed && Math.abs(at(i, 0, 0).x - 1586) < 171) {
            quad(
              at(i, k * 4.16, 0.29),
              at(i + 1, k * 4.16, 0.29),
              at(i + 1, k * 4.16, 2.54),
              at(i, k * 4.16, 2.54),
              works,
            );
            rod(at(i, k * 4.16, 0.32), at(i, k * 4.16, 2.57), 0.052, ash, 5);
            rod(at(i, k * 4.16, 2.54), at(i + 1, k * 4.16, 2.54), 0.063, lead, 5);
          }
        }
        if (!closed && Math.abs(at(i, 0, 0).x - 1354) > 10.5)
          strip(i, -0.057, 0.057, 0.318, lane);
        if (Math.abs(at(i, 0, 0).x - 1354) < 1.12) {
          // Terminate the enamel at each rail bed. At the western
          // return the track lies above the surrounding road finish.
          const rails=r>5?[-2.3595,-.8645,.8645,2.3595]:[];
          for (let b=-r+.045; b<r-.43; b+=.84) {
            let l=b;
            for (const q of rails) {
              if (q+.12<=l || q-.12>=b+.38) continue;
              if (q-.12>l+.012) strip(i,l,q-.12,.317,paint);
              l=q+.12;
            }
            if (b+.38>l+.012) strip(i,l,b+.38,.317,paint);
          }
        }
      }
    }
  }
  return cuts;
}
// City of Toronto Topographic Mapping, Poles (Open Government Licence
// – Toronto). The two mapped OSM pedestrian lights are kept separately.
// POLE 132640 is closest to the western Victoria/Bond pedestrian lamp
// at (1720.13, -866.70). Keep that asset once rather than double it.
function gouldLighting(){
  for(const [id,x,y] of [
    [132632,1642.4934,-856.1564], [132637,1665.9058,-855.8031],
    [132638,1695.3527,-865.4220], [132639,1698.3203,-855.5594],
    [132641,1719.0531,-855.4870], [132645,1739.8497,-855.1531],
    [132647,1764.2191,-854.9978],
  ]){
    const z=id<132638?.201:gouldZ, s=y> -861?-1:1;
    const g=v(x,y,z),h=v(x,y,6.8);
    rod(g,h,.066,zinc,7);
    rod(g,v(x,y,1.2),.12,charcoal,7);
    rod(h,v(x,y+s*.7,7.33),.067,zinc,7);
    rod(v(x,y+s*.7,7.33),v(x,y+s*1.84,7.34),.092,lead,7);
    block(x-.12,y-.12,x+.12,y+.12);
  }
}
export function backStreets() {
  const far = farPaving();
  // Apply the same boundary to walks, kerbs, posts and planting. Old
  // return-survey circles must not survive inside an authored drive.
  const cuts = [...mcGillFootprint(), ...irwinReturn, ...surveyCuts(1446,540.75,1460,566.1), ...armMasks, ...victoriaMasks, ...northMasks, ...far];
  cuts.push(...seamCuts,...waltonCuts,mask(engineMask.map(([x,y])=>v(x,y))));
  group('Yonge St / approach transitions');
  makeSeams(road,concrete,ash);
  // The pedestrian precinct has its own walk and lighting. Remove
  // the old motor-lane geometry and the curb lights it used to seed.
  for (const ring of [gouldRamp,precinct]){
    const points=ring.map(([x,y])=>v(x,y));
    for(const tri of ShapeUtils.triangulateShape(ring.map(([x,y])=>new Vector2(x,y)),[]))
      cuts.push(mask(tri.map(i=>points[i])));
  }
  gouldLighting();
  const reserved = p => cuts.some(m => m.sides.every(f => f(p) >= 0));
  const emit = (a, b, c, d, mat) => {
    onGrade([a, b, c, d], piece => outside(piece, mat, cuts));
  };
  let last;
  for (const [walk, p] of paving) {
    if(downtownPaving(p))continue;
    if (walk && p.every(inPrice)) continue;
    const q = Math.floor(p[0][1] / 96);
    if (q !== last) group('Yonge St / ' + (walk ? 'pavements ' : 'lane network ') + q * 96);
    last = q;
    if (!walk && p[0][0] === 1478.63 && p[0][1] === 223.14) irwinApron(road, concrete, ash);
    const vertices = p.map((t) => at(t, walk ? 0.292 : 0.201));
    for (const [a, b, c] of ShapeUtils.triangulateShape(
      p.map(([x, y]) => new Vector2(x, y)),
      [],
    ))
      emit(vertices[a], vertices[b], vertices[c], vertices[c], walk ? concrete : road);
  }
  last = null;
  group('Yonge St / TMU west promenade and tree wells');
  // The TMU walk is pedestrian masonry. Tree wells are holes in the
  // paving with their own lower soil faces, including the partial wells.
  for (const [rings,m,z] of [[fitted.promenade,new M(0xaaa497,.0214),.201],
                              [fitted.soil,new M(0x695443,.023),.184]]) {
    for (const p of rings) {
      const vertices = p.map(t => at(t,z));
      for (const [a,b,c] of ShapeUtils.triangulateShape(p.map(q => new Vector2(...q)), []))
        emit(vertices[a],vertices[b],vertices[c],vertices[c],m);
    }
  }
  // Follow the actual paving boundaries on both sides of each soil
  // opening. Preserve open ends where a well meets an existing garden.
  for(const [a,b,z]of fitted.rims)
    emit(at(a,.184),at(b,.184),at(b,z),at(a,z),concrete);
  const turf = new M(0x778c4d, 0.023);
  const turfCuts = [...cuts];
  for (const entry of samPorches.values())
    for (const ring of entry.cuts) turfCuts.push(mask(ring.map(([x,y]) => v(x,y))));
  for (const p of lawns) {
    if(downtownPaving(p))continue;
    const q = Math.floor(p[0][1] / 48);
    if (last !== q) group('Yonge St / planting ' + q * 48);
    last = q;
    const vertices = p.map((t) => at(t, 0.216));
    for (const [a, b, c] of ShapeUtils.triangulateShape(
      p.map(([x, y]) => new Vector2(x, y)),
      [],
    ))
      onGrade([vertices[a], vertices[b], vertices[c], vertices[c]], piece => outside(piece, turf, turfCuts));
  }
  last = null;
  const sorted = [...edges].sort((a, b) => a[0] - b[0] || a[1][0][1] - b[1][0][1]);
  const unlit = new Set(edges.filter(e => e[2] === false).map(e => e[1]));
  for (const [mark, p] of sorted) {
    if(downtownPaving(p))continue;
    const q = Math.floor(p[0][1] / 96);
    if (last !== q) group('Yonge St / ' + (mark ? 'dividers ' : 'curb returns ') + q * 96);
    last = q;
    for (let j = 1; j < p.length; j++) {
      const a = p[j - 1],
        b = p[j],
        dx = b[0] - a[0],
        dy = b[1] - a[1],
        d = Math.hypot(dx, dy);
      if (inPrice(a) || inPrice(b)) continue;
      // The two apparatus lanes at 314 have a continuous apron,
      // so the automatically placed poles would block the engine doors.
      if (!mark && a[0] === 1498.05 && a[1] === -206.11 && b[0] === 1497.9 && b[1] === -196.5) continue;
      if (!mark && a[0] === 1501.71 && a[1] === -196.2 && b[0] === 1501.93 && b[1] === -206.11) continue;
      if (d < 0.02) continue;
      const pt = (t, r, z) => at([a[0] + (dx * t + dy * r) / d, a[1] + (dy * t - dx * r) / d], z);
      const strip = (l, r, u, h, z, m) => emit(pt(l, h, z), pt(r, h, z), pt(r, u, z), pt(l, u, z), m);
      if (mark) {
        strip(0, d, -0.055, 0.055, 0.216, lane);
        continue;
      }
      emit(pt(0, 0, 0.185), pt(d, 0, 0.185), pt(d, 0, 0.293), pt(0, 0, 0.293), ash);
      strip(0, d, -0.12, 0.12, 0.308, ash);
      if (unlit.has(p)) continue;
      for (let t = 4.2; t < d - 1; t += 19.6) {
        // The two inside kerbs meet the enclosed drive on T139453.
        // Lamps sampled along them would pierce the garage and its roof.
        if ((a[0] === 1415 && a[1] === -37.84) || (a[0] === 1419 && a[1] === -18.56)) continue;
        // A pole landed on the Century Plaza loading door. Keep its
        // mounting on the same kerb just beyond the loading clearance.
        // The south door shown in ERA's 145 St Luke survey opened
        // directly onto another sample. Shift to the party wall.
        const stLuke = a[0] === 1512.71 && a[1] === 3.23 && t > 82 && t < 83;
        const u = a[0] === 1483.58 && a[1] === 19.74 && t > 23 && t < 24 ? 28.92 : stLuke ? 84.20 : t;
        const g = pt(u, 0, 0.31),
          h = pt(u, 0, 6.8);
        if (reserved(g)) continue;
        if (a[0]===1645.54 && a[1]===-854.51) continue;
        // Index the actual retained post after clipping, including
        // the private approaches outside the procedural street grid.
        block(g.x-.117,g.y-.117,g.x+.117,g.y+.117);
        rod(g, h, 0.066, zinc, 7);
        rod(g, pt(u, 0, 1.2), 0.12, charcoal, 7);
        rod(h, pt(u, -0.7, 7.33), 0.067, zinc, 7);
        rod(pt(u, -0.7, 7.33), pt(u, -1.84, 7.34), 0.092, lead, 7);
      }
    }
  }
}
export function backTrees(g) {
  for (const [x,y,species,yaw,width,height] of yardTrees) {
    g.placements.push(new Tree(species,v(x,y,rise(y)+.19),yaw,width,height,55,true));
  }
  for (const [x, y, d, s, id] of city) {
    // Irwin's west verge falls outside the Yonge analytical district.
    // A 10 cm sapling can miss the 1/6 m terrain samples entirely.
    if (id === '08160994') {
      const r = d / 200;
      block(x - r, y - r, x + r, y + r);
    }
    const f = Math.min(1.06, Math.max(0.29, d / 42));
    const species = s.startsWith('M')
      ? 0
      : s.startsWith('HL')
        ? 7
        : s.startsWith('O')
          ? 8
          : s.startsWith('E')
            ? 5
            : 3;
    g.placements.push(
      new Tree(species, v(x, y, rise(y) + 0.18 + woodRise(x, y)), Number(id) % 6.19, f, f ** 0.64, 55, true),
    );
  }
  for (const [x, y, n] of extra) {
    const f = 0.425 + 0.016 * n;
    g.placements.push(
      new Tree(
        [0, 3, 7, 8][n % 4],
        v(x, y, rise(y) + 0.18 + woodRise(x, y)),
        0.73 * n,
        f,
        f ** 0.69,
        55,
        true,
      ),
    );
  }
}
