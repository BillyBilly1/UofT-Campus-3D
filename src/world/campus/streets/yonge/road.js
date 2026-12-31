import {bands,cutBed} from '../../downtown/streets/shafts.js';
import {waltonCourt,waltonCuts} from './walton.js';
import {waltonGrade} from './dundas.js';
import {queenWorks} from '../../../../simulation/campus/queen-works.js';
import {inlays} from '../inlays.js';
import { onGrade } from './section.js';
import { irwinBed } from './irwin.js';
import { seamCuts, driveCuts, driveWalls } from './seams.js';
import { laneCuts, laneBedCuts } from './ramsden-aprons.js';
import { outside,mask } from '../axis/joins.js';
import { stationBase } from '../../buildings/site-ground.js';
import { eastGrade, dundasZ, crossingGrade } from './dundas.js';
import { ShapeUtils,Vector2 } from 'three';
import { paving } from '../../buildings/yonge-returns/surface-plan.js';
import { armFrame, bedLine, lineAt, returnX, victoriaMasks, armMasks } from './ownership.js';
import { backTrees } from '../../buildings/yonge-returns/road.js';
import { collegeTrees } from '../../buildings/yonge-park/grove.js';
import { mcGillTrees } from '../../buildings/yonge-college/garden.js';
import { stair, floor as plazaFloor, edge as plazaEdge } from '../../buildings/yonge-square/plan.js';
import { scene } from '../../../../engine/geometry/context.js';
import { car } from '../../../../modeling/vehicles/campus/vehicle.js';
import { tram } from '../../../../modeling/vehicles/campus/streetcar.js';
import { noseX, centreY } from '../../../../simulation/campus/traffic.js';
import {
  B,
  M,
  X,
  Y,
  v,
  quad,
  tri,
  group,
  rod,
  place,
  lead,
  zinc,
  ash,
  charcoal,
  lamp,
  inscription,
} from '../../buildings/bloor/detail.js';
import {
  axis,
  heights,
  intersections,
  armY, clearApproach,
  rise,
  profile,
  roadHeight,
  bloorGap,
} from '../../../../simulation/campus/yonge-profile.js';
import { masts, sites, parked, trams, protection } from '../../../../simulation/campus/yonge-furniture.js';
import { southMast, southStrip } from '../college.js';
import { cycleStamp, postAndRing, streetBin } from '../../buildings/cycling.js';
import { hydrant } from '../curbside.js';
import { seat, mail, transit, light } from '../bloor-furniture.js';
import { northTrees } from '../../buildings/yonge-north/parks.js';
import { Tree } from '../../landscape/grove.js';
import { pole } from '../../core/geometry.js';

const pair = [-1, 1],
  paint = new M(0xe4e1d8, 0.118),
  yellow = new M(0xe0ac4e, 0.123),
  green = new M(0x388267, 0.0219),
  road = new M(0x525154, 0.0213),
  seal = new M(0x38383c, 0.0213),
  tarmac = new M(0x464648, 0.0213),
  base = new M(0x928c83, 0.0214),
  red = new M(0xb74332, 0.0219),
  curb = new M(0xbdb7ab, 0.0214),
  dark = new M(0x676767, 0.0214),
  wet = new M(0xacb7ba, -11.44),
  orange = new M(0xe77326, 0.0219),
  slab = [0xbeb7a9, 0xb9b3aa, 0xb8b1a6, 0xaaa49b, 0xb2aca3].map((c) => new M(c, 0.0214)),
  paver = new M(0x988779, 0.0222),
  steel = new M(0x545455, 0.48);
const cuts = Array.from(new Set([...axis, ...heights].map((p) => p[0]).concat([603.75, 649.75]))).sort(
  (a, b) => a - b,
);
const point = (d, y, h = 0) => v(profile(y)[0] + d, y, roadHeight(y) + h);
// Resolve the footprints of individual strokes within the group and
// across group boundaries (cycle stamps, arrow heads and stop bars).
// The same coverage clips rainwater after the signals are laid out.
let markings,runoff;
function sheet(points,ink,base) {
  const [a,b,c,d]=points;
  for(const [p,q,r] of [[a,b,c],[a,c,d]]){
    const area=(q.x-p.x)*(r.y-p.y)-(r.x-p.x)*(q.y-p.y);
    if(Math.abs(area)<1e-6)continue;
    const abc=area>0?[p,q,r]:[p,r,q];
    ink.tile(abc,base,(u,v,w,m)=>tri(u,v,w,m));
    if(ink===markings)ink.add(abc,null);
  }
}
function stroke(a,b,w,m) {
  const diff=b.sub(a),side=v(-diff.y,diff.x).unit().scale(w/2);
  onGrade([a.sub(side),b.sub(side),b.add(side),a.add(side)],face=>sheet(face,markings,m));
}
import {baySurvey} from '../../../../simulation/campus/bay-survey.js';
// The short garage polygon is concave only at its west end, outside
// the Yonge bed. Use a convex partition for the general cutter.
const upperBlock=baySurvey.district.flatMap(q=>{
  if(q.length===4)return [mask(q.map(p=>v(...p)))];
  const p=q.map(t=>new Vector2(...t));
  return ShapeUtils.triangulateShape(p,[]).map(tri=>mask(tri.map(i=>v(...q[i]))));
});
const bayBlock=[mask([v(1325.47,-382.61),v(1364.64,-382.61),v(1364.64,-191),v(1325.47,-191)]),
  mask([v(1325.47,-191),v(1361.76,-191),v(1361.76,-113.569),v(1325.47,-113.569)]),
  mask([v(1325.47,-113.569),v(1360.452,-113.569),v(1360.452,-11),v(1325.47,-11)])];
// Use the same surveyed openings as the plaza decks for west Yonge.
// Several stairs and both Eaton escalators descend through this layer.
const siteBeds=[[[1208.11,-1431.27],[1228.45,-1431.27],[1228.45,-1427.77],[1208.11,-1427.77]],[[1280.79,-1296.17],[1283.29,-1296.17],[1283.29,-1289.12],[1280.79,-1289.12]],[[1296.16,-1375.03],[1298.83,-1375.03],[1298.83,-1366.17],[1296.16,-1366.17]],[[1356,-1296.8],[1458.6,-1296.8],[1458.6,-1226.8],[1461.2,-1226.8],[1461.2,-1168.47],[1436.01,-1168.47],[1436.01,-1141.65],[1356,-1141.65]],[[1508.82,-1237.23],[1528.71,-1237.23],[1528.71,-1165.36],[1508.82,-1165.36]],[[1508.82,-1423.98],[1532.82,-1423.98],[1532.82,-1237.4],[1528.71,-1237.4],[1528.71,-1237.23],[1508.82,-1237.23]],[[1488.45,-1308.31],[1532.82,-1308.31],[1532.82,-1296.61],[1488.45,-1296.61]],[[1470.75,-1318.707],[1488.687,-1318.707],[1488.687,-1285.818],[1470.75,-1285.818]],[[1385.326,-1099.65],[1416.773,-1099.65],[1416.773,-1083.015],[1385.326,-1083.015]],[[1457.72,-1008.74],[1554.33,-1008.74],[1554.33,-1007.52],[1563.58,-1007.52],[1563.58,-1008.74],[1567.2,-1008.74],[1567.2,-1163.52],[1504.85,-1163.52],[1504.85,-1105.14],[1464,-1105.14],[1464,-1082.49],[1457.72,-1082.49]],[[1508.82,-1165.36],[1528.71,-1165.36],[1528.71,-1176.85],[1543.2,-1176.85],[1543.2,-1163.52],[1508.82,-1163.52]],[[1355.91,-1007.52],[1457.72,-1007.52],[1457.72,-1082.49],[1421.65,-1082.49],[1421.65,-1082.46],[1355.91,-1082.46]],[[1553.91,-1008.74],[1573.2,-1008.74],[1573.2,-988.32],[1553.91,-988.32]]].flatMap(bands);
function top(p, q, r, t, m) {
  if(m===base && cutBed(siteBeds,p,q,r,t,m,tri))return;
  if(markings&&(m===paint||m===yellow||m===green)) {
    onGrade([p,q,r,t],face=>sheet(face,markings,m));
    return;
  }
  if (m===base && p.z>rise(p.y) && Math.min(p.x,q.x,r.x,t.x)<1368 && Math.max(p.x,q.x,r.x,t.x)>1290 &&
      Math.min(p.y,q.y,r.y,t.y)<613.12 && Math.max(p.y,q.y,r.y,t.y)>-11) {
    const face=[p,q,r,t];
    if((q.x-p.x)*(t.y-p.y)<(q.y-p.y)*(t.x-p.x))face.reverse();
    return outside(face,m,[...bayBlock,...upperBlock,...irwinBed]);
  }
  if (m===base && p.z>rise(p.y) && Math.min(p.x,q.x,r.x,t.x)<1364.64 && Math.max(p.x,q.x,r.x,t.x)>1325.47 &&
      Math.min(p.y,q.y,r.y,t.y)< -11 && Math.max(p.y,q.y,r.y,t.y)> -382.61) {
    const face=[p,q,r,t];
    if((q.x-p.x)*(t.y-p.y)<(q.y-p.y)*(t.x-p.x))face.reverse();
    return outside(face,m,bayBlock);
  }
  if (m===base && p.z>rise(p.y) && Math.min(p.x,q.x,r.x,t.x)<1542 && Math.max(p.x,q.x,r.x,t.x)>1523 &&
      Math.min(p.y,q.y,r.y,t.y)< -711 && Math.max(p.y,q.y,r.y,t.y)> -727) {
    const face=[p,q,r,t];
    if((q.x-p.x)*(t.y-p.y)<(q.y-p.y)*(t.x-p.x))face.reverse();
    return outside(face,m,waltonCuts);
  }
  if (m === base && ((Math.min(p.x,q.x,r.x,t.x)<1452 && Math.max(p.x,q.x,r.x,t.x)>1352 &&
      Math.min(p.y,q.y,r.y,t.y)<-386 && Math.max(p.y,q.y,r.y,t.y)>-416) ||
      (Math.min(p.x,q.x,r.x,t.x)<1679 && Math.max(p.x,q.x,r.x,t.x)>1658 &&
      Math.min(p.y,q.y,r.y,t.y)<-1045 && Math.max(p.y,q.y,r.y,t.y)>-1071) ||
      // Baxter's sloped driveway descends through the raised backing.
      // Leave the lower foundation in place beneath the ramp.
      (p.z>rise(p.y) && Math.min(p.x,q.x,r.x,t.x)<1603 && Math.max(p.x,q.x,r.x,t.x)>1598 &&
      Math.min(p.y,q.y,r.y,t.y)<1223 && Math.max(p.y,q.y,r.y,t.y)>1218))) {
    const face = [p,q,r,t];
    if ((q.x-p.x)*(t.y-p.y)<(q.y-p.y)*(t.x-p.x)) face.reverse();
    return outside(face,m,seamCuts);
  }
  if (m === base && Math.min(p.x,q.x,r.x,t.x)<1476 && Math.max(p.x,q.x,r.x,t.x)>1345 &&
      Math.min(p.y,q.y,r.y,t.y)<297 && Math.max(p.y,q.y,r.y,t.y)>166) {
    const face = [p,q,r,t];
    if ((q.x-p.x)*(t.y-p.y) < (q.y-p.y)*(t.x-p.x)) face.reverse();
    return outside(face,m,irwinBed);
  }
  if (m !== tarmac && p.y > 1400 && p.y < 1565 && Math.min(p.x, q.x, r.x, t.x) < 1509 &&
      Math.max(p.x, q.x, r.x, t.x) > 1504) {
    const face = [p, q, r, t];
    if ((q.x - p.x) * (t.y - p.y) < (q.y - p.y) * (t.x - p.x)) face.reverse();
    return outside(face, m, m === base ? laneBedCuts : laneCuts);
  }
  // Trim the elevated pavement bed and the subgrade around the TMU
  // entrance, retaining every piece outside the four inside half-planes.
  if (
    m === base &&
    Math.max(p.x, q.x, r.x, t.x) > stair[0] &&
    Math.min(p.x, q.x, r.x, t.x) < stair[1] &&
    Math.max(p.y, q.y, r.y, t.y) > stair[2] &&
    Math.min(p.y, q.y, r.y, t.y) < stair[3]
  ) {
    let poly = [p, q, r, t];
    if ((q.x - p.x) * (t.y - p.y) < (q.y - p.y) * (t.x - p.x)) poly.reverse();
    for (let k = 0; k < 4 && poly.length; k++) {
      const inner = [],
        outer = [],
        axis = k < 2 ? 'x' : 'y',
        sign = k % 2 ? -1 : 1;
      for (let j = 0; j < poly.length; j++) {
        const a = poly[j],
          b = poly[(j + 1) % poly.length];
        const l = sign * (a[axis] - stair[k]),
          h = sign * (b[axis] - stair[k]);
        if (l >= 0) inner.push(a);
        if (l <= 0) outer.push(a);
        if (l * h < 0) {
          const u = a.add(b.sub(a).scale(l / (l - h)));
          inner.push(u);
          outer.push(u);
        }
      }
      for (let j = 1; j + 1 < outer.length; j++) tri(outer[0], outer[j], outer[j + 1], m);
      poly = inner;
    }
    return;
  }
  if ((q.x - p.x) * (t.y - p.y) < (q.y - p.y) * (t.x - p.x)) quad(p, t, r, q, m);
  else quad(p, q, r, t, m);
}
function patch(a, b, d, e, h, m) {
  top(point(d, a, h), point(e, a, h), point(e, b, h), point(d, b, h), m);
}
function gutter(y, s, w) {
  const p = point(s * (w - 0.32), y, 0.007);
  place(p, X, () => {
    B(-0.23, -0.312, -0.035, 0.23, 0.312, 0.008, charcoal);
    for (let i = -4; i <= 4; i++) B(-0.201, i * 0.064 - 0.014, 0.007, 0.201, i * 0.064 + 0.014, 0.018, lead);
    B(-0.019, -0.294, 0.01, 0.019, 0.294, 0.019, zinc);
  });
  const q = point(s * 1.31, y + 2, 0.009);
  pole(q.x, q.y, q.z - 0.024, q.z + 0.006, 0.381, charcoal, 24);
  pole(q.x, q.y, q.z + 0.006, q.z + 0.012, 0.344, steel, 24);
  for (let i = -3; i <= 3; i++)
    B(q.x - 0.202, q.y + i * 0.063, q.z + 0.012, q.x + 0.202, q.y + i * 0.063 + 0.018, q.z + 0.018, lead);
}
// Each shallow puddle has a scalloped edge. It uses the same planar
// reflection pass as the rest of the city, including reflected LED artwork.
function pool(y, d, w, l, k) {
  const c = point(d, y, 0.006);
  const at = (i) => {
    const a = (Math.PI * i) / 9,
      r = 1 + 0.13 * Math.sin(5 * a + k) + 0.24 * Math.sin(3 * a + k * 0.7);
    return point(d + w * r * Math.cos(a), y + l * r * Math.sin(a), 0.006);
  };
  for(let i=0;i<18;++i){
    const a=at(i),b=at(i+1);
    onGrade([c,a,b,b],face=>sheet(face,markings,wet));
  }
}
function carriageway() {
  let n = 0;
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i],
      count = Math.ceil((b - a) / 3.46);
    if (bloorGap((a + b) / 2)) continue;
    group('Yonge St / carriageway ' + a + ' to ' + b);
    for (let j = 0; j < count; j++, n++) {
      const start = a + ((b - a) * j) / count,
        end = a + ((b - a) * (j + 1)) / count,
        [, wa] = profile(start),
        [, wb] = profile(end);
      top(point(-wa,start), point(wa,start), point(wb,end), point(-wb,end), road);
      const [l,r]=clearApproach(start,end);
      if (r-l<.08) continue;
      const y=(l+r)/2, [, w, lanes] = profile(y);
      const cycle = y > 527.6;
      const turn = cycle && lanes === 3;
      const divider = turn ? 1.38 : 0;
      for (const s of pair) {
        const u = divider + s * 0.085;
        patch(l, r, u - 0.041, u + 0.041, 0.008, yellow);
        const arm = cycle ? w - 1.82 : w - 3.16;
        if (cycle) {
          patch(l, r, s * arm, s * (arm + 0.107), 0.009, paint);
          if (n % 2 === 0 && r - l > 0.54) {
            const da = s * (arm - 0.34),
              db = s * (arm - 0.095);
            patch(l + 0.13, r - 0.13, da, db, 0.044, dark);
            const edge = [point(da, l + 0.13), point(db, l + 0.13), point(db, r - 0.13), point(da, r - 0.13)];
            if (s < 0) edge.reverse();
            for (let j = 0; j < 4; j++) {
              const a = edge[j],
                b = edge[(j + 1) % 4];
              quad(a, b, b.add(v(0, 0, 0.044)), a.add(v(0, 0, 0.044)), curb);
            }
            const p = point(s * (arm - 0.217), y, 0.019);
            pole(p.x, p.y, p.z, p.z + 0.068, 0.143, lead, 8);
            pole(p.x, p.y, p.z + 0.063, p.z + 0.824, 0.041, paint, 8);
            for (const h of [0.51, 0.69]) pole(p.x, p.y, p.z + h, p.z + h + 0.066, 0.043, ash, 8);
          }
          if (n % 13 === 4 && r-l>1.96) cycleStamp(point(s * (w - 0.84), y, 0.018), Y.scale(s));
          if (s < 0 && turn && n % 2 === 0 && r - l > 0.23) patch(l + 0.1, r - 0.07, -1.48, -1.37, 0.01, paint);
        } else if (n % 3 !== 1 && !(s === 1 && y > -562 && y < -413))
          patch(l, r, s * arm, s * (arm + 0.104), 0.01, paint);
        if (n % 12 === (s < 0 ? 1 : 7) && r - l > 2.72) gutter(y, s, w);
        if (n % 6 === (s < 0 ? 2 : 5)) runoff.push([y,s*(w-.62),.29,1.21,n]);
      }
      if (n % 9 === 1 && r - l > 0.39) {
        const d = n % 2 === 0 ? 1.6 : -3.7;
        patch(l + 0.09, r - 0.22, d, d + 2.1, 0.003, tarmac);
        southStrip(point(d, l + 0.09, 0.005), point(d + 0.07, r - 0.22, 0.005), 0.042, seal);
      }
      if (n % 13 === 8) runoff.push([y,-1.36,.72,1.65,n]);
    }
  }
}
// Shared stationing in metres outward from the actual, varying Yonge
// kerb. Each side arm owns the asphalt up to this line, the longitudinal
// walk owns everything on the other side until its last pour at 4.63 m.
const returnCuts = [0, 0.036, 0.105, 0.215, 0.389, 0.653, 1.065, 1.49, 1.94, 2.28, 2.82, 4.63];
function returnY(j, a, d, sign) {
  const radius = a.r > 5 ? 2.28 : 1.49;
  const curve = d < radius ? radius - Math.sqrt(Math.max(0, d * (2 * radius - d))) : 0;
  return armY(j, a, (j.w + Math.min(d, a.length - j.w)) * a.s) + sign * (a.r + curve);
}
// The Victoria kerb now meets a connected pair of backing surfaces.
// Use the oblique Dundas track slab, the western square returns and
// the actual survey triangles through the eastern side of this block.
const localCut = q=>q.left<1784 && q.right>1658 && q.bottom< -1005 && q.top> -1072;
const victoriaBed = [...armMasks,...victoriaMasks,...seamCuts].filter(localCut);
for (const [,ring] of paving) {
  if (ring.every(([x])=>x<=1658) || ring.every(([x])=>x>=1784) ||
      ring.every(([,y])=>y<= -1072) || ring.every(([,y])=>y>= -1005)) continue;
  const points=ring.map(p=>v(...p));
  for (const indices of ShapeUtils.triangulateShape(ring.map(p=>new Vector2(...p)),[])) {
    const cut=mask(indices.map(i=>points[i]));
    if(localCut(cut))victoriaBed.push(cut);
  }
}

// Follow the entire kerb between successive side streets. Parameterise
// the returns separately at every depth so angled approaches cut the
// sidewalk instead of being drawn over it. Bed plates extend behind houses.
function pavement(s) {
  const edge = intersections.flatMap((j) => j.arms.filter((a) => a.s === s).map((a) => ({ j, a }))).reverse();
  const limits = [{ y: -1528 }, ...edge, { y: 2164 }];
  function bound(o, d, sign) {
    if (!o.j) return o.y;
    return returnY(o.j, o.a, d, sign);
  }
  for (let k = 1; k < limits.length; k++) {
    const low = limits[k - 1],
      high = limits[k];
    const a = bound(low, 0, 1),
      b = bound(high, 0, -1);
    group('Yonge St / ' + (s < 0 ? 'west' : 'east') + ' walk ' + a.toFixed(1));
    const count = Math.ceil((b - a) / 1.59);
    const p = (i, d, z) => {
      const t = i / count;
      const y = bound(low, d, 1) * (1 - t) + bound(high, d, -1) * t;
      return v(returnX(y, s, d), y, rise(y) + z);
    };
    // The same arm stations define both edges of a raised bed. The old
    // 31, 72 and 119 m chords crossed both lanes and rails on bends.
    const l = bedLine(low, 1, s), r = bedLine(high, -1, s);
    const bends = [...new Set([...l, ...r].map(([d]) => d))].sort((a, b) => a - b);
    function bed(i, j, d, f, h) {
      const point = (a, b, k, u) => {
        const t = k / count, y = a[1] + (b[1] - a[1]) * t;
        return v(returnX(y, s, u) + a[0] + (b[0] - a[0]) * t, y, rise(y) + h);
      };
      let first = Math.max(4.63, d);
      for (const next of [...bends.filter(u => u > first + 1e-6 && u < f - 1e-6), f]) {
        const a = lineAt(l, first, s), b = lineAt(r, first, s);
        const c = lineAt(l, next, s), e = lineAt(r, next, s);
        const p=point(a,b,i,first), q=point(c,e,i,next), u=point(c,e,j,next), t=point(a,b,j,first);
        if (s>0 && Math.max(q.x,u.x)>1658 && Math.min(p.y,q.y)< -1005 && Math.max(u.y,t.y)> -1072)
          outside([p,q,u,t],base,victoriaBed);
        else top(p,q,u,t,base);
        first = next;
      }
    }
    const flat = (i, j, u, t, h, m) => {
      const band = (a, b) => top(p(i, a, h), p(i, b, h), p(j, b, h), p(j, a, h), m);
      if ((i < 1 || j > count - 1) && t <= 4.63)
        for (const d of returnCuts) if (u < d && d < t) {
          band(u, d);
          u = d;
        }
      band(u, t);
    };
    for (let i = 0; i < count; i++) {
      const y = a + ((b - a) * (i + 0.5)) / count;
      const lip = i < 2 || i >= count - 2 ? 0.104 : 0.19;
      if (!bloorGap(y)) {
        const end = i + 1,
          z = lip - 0.008;
        const u = p(i, 0, 0.049),
          t = p(end, 0, 0.049);
        const wall = [u, t, p(end, 0, lip), p(i, 0, lip)];
        quad(...(s < 0 ? wall : wall.reverse()), curb);
        flat(i, end, 0, 0.215, lip, curb);
        flat(i, end, 0.215, 4.63, 0.164, dark);
        flat(i + 0.004, end - 0.004, 0.222, 1.06, lip === 0.19 ? 0.189 : 0.181, y > 645 ? paver : slab[(i + k) % 4]);
        for (const [d, f] of [
          [1.07, 2.82],
          [2.831, 4.63],
        ])
          flat(i + 0.004, end - 0.004, d, f, 0.19, slab[(i * 7 + k) % 5]);
        if (i === 1 || i === count - 2) {
          flat(i + 0.03, end - 0.03, 0.243, 0.856, 0.185, red);
          for (let h = 0; h < 5; h++) flat(i + 0.077 + h * 0.17, i + 0.101 + h * 0.17, 0.273, 0.827, 0.192, orange);
        }
      }
      if (i % 3 === 0) {
        for (const [d, f] of [
          [4.61, 12],
          [12, 31],
          [31, 72],
          [72, 119],
          [119, 196],
        ]) {
          // Bloor has its own crowned asphalt, footways and side arms. These
          // plates span three bays and run up to 196 m behind the Yonge kerb.
          // Keep both ends below the finished paving across that whole block.
          const j = Math.min(count, i + 3);
          const below = (s<0 && d>=12 && p(i,d,0).y< -451) ||
            p(i, d, 0).y < 714 && p(j, d, 0).y > 540 && (d >= 12 || (p(i, d, 0).y < 646 && p(j, d, 0).y > 607));
          bed(i, j, d, f, below ? 0.029 : 0.18);
        }
      }
    }
  }
}
// Ground under the radial lanes and behind the far kerb returns.
function foundation() {
  for (let y = -1528; y < 2164; y += 16) {
    if ((y + 1528) % 160 === 0) group('Yonge St / subgrade ' + y);
    const h = (y) => rise(y) - 0.072;
    for (let x = 1316; x < 1800; x += 34) {
      // The westernmost flat sheet extends under Bay. Reuse the rotated
      // garage cut at 56 Wellesley, including the ground beneath the ramp.
      if (x === 1316 && y === 72) stationBase(x, y, x + 34, y + 16, h(y), base);
      else top(v(x, y, h(y)), v(x + 34, y, h(y)), v(x + 34, y + 16, h(y + 16)), v(x, y + 16, h(y + 16)), base);
    }
  }
}
// 506 Carlton and 505 Dundas, including the departing easterly curves.
// The two rail heads are 1.495 m apart, with a dark flangeway on the inside.
function approach(j, a) {
  const { x, w, y } = j,
    { s, r, name } = a;
  const { victoria, length, kerbEnd, taper, plan } = armFrame(j, a);
  if (name==='Walton St') waltonCourt(waltonGrade(),tarmac,curb,dark);
  const track = y === -402.48 || y === -988.73;
  const pedestrian = name === 'Gould St',
    closed = y === -1443.39;
  const p = (d, o, z = 0) => {
    const pt = plan(d, o);
    const h = roadHeight(pt.y);
    const shoulder = .136 * Math.min(1,Math.max(0,(d-length+8)/8));
    const grade = crossingGrade(j, a, d, h) ?? h + shoulder;
    return v(pt.x, pt.y, grade + z);
  };
  // The last metres of a side road may climb to the sidewalk survey
  // or meet a skew turning lane. Inset the tar seams in the actual
  // tarmac triangles to follow that rise, including each grade break.
  const joints=inlays();
  function inset(l,h,b,t) {
    joints.add([p(l,b),p(h,b),p(h,t),p(l,t)],seal);
  }
  if(!closed&&!pedestrian){
    for(let d=14.4+(Math.abs(Math.round(y))%7);d<kerbEnd-4;d+=23.6){
      const g=(Math.sin(d+y)>0?-1:1)*(r-.36);
      inset(d-1.31,d-.73,g-.22,g+.1);
    }
    for(const k of pair) for(let d=w+4.65;d<kerbEnd-.024;d+=2.01)
      inset(d,Math.min(kerbEnd,d+1.927),k*(r-.22),k*(r-.014));
  }
  if(name==='Wellesley St E')for(let d=12;d<length-4;d+=6)
    inset(d,Math.min(d+5.99,length),r-.19,r-.14);
  const span = (d, e, b, t, z, m) => {
    const points = [p(d, b, z), p(e, b, z), p(e, t, z), p(d, t, z)];
    if (s>0 && ((y===1214.2 && b>0) || (closed && b<0)) &&
        (m===curb || m===dark || slab.includes(m))) {
      const masks=closed?[...victoriaMasks,...driveCuts]:driveCuts;
      return outside(t<b?points.reverse():points,m,masks);
    }
    if (s > 0 && x + e > 1674 && y < -950 && m !== tarmac && m !== zinc && m !== lead && m !== charcoal) {
      return outside(t < b ? points.reverse() : points, m, victoriaMasks);
    }
    onGrade(points, face => {
      if(m===tarmac)sheet(face,joints,m);
      else top(...face, m);
    });
  };
  // The corner fillets are part of the side street boundary. Splitting
  // the first row at profile knots also closes the sloping north joins.
  const mouth = (d, q, z = 0) => {
    const lo = returnY(j, a, d, -1), hi = returnY(j, a, d, 1);
    const t = lo + (hi - lo) * q;
    return v(returnX(t, s, d), t, roadHeight(t) + z);
  };
  const lo = returnY(j, a, 0, -1), hi = returnY(j, a, 0, 1);
  const fractions = [0, ...cuts.filter(t => t > lo && t < hi).map(t => (t - lo) / (hi - lo)), 1];
  for (let i = 1; i < returnCuts.length; i++) {
    const d = returnCuts[i - 1], e = returnCuts[i];
    for (let n = 1; n < fractions.length; n++) {
      const l = fractions[n - 1], h = fractions[n];
      onGrade([mouth(d, l), mouth(e, l), mouth(e, h), mouth(d, h)],
        face => top(...face, pedestrian ? paver : tarmac));
    }
    for (const k of pair) {
      const q = k > 0 ? 1 : 0;
      const lip = f => 0.039 + 0.086 * Math.min(1, f / 1.06);
      const wall = [mouth(d, q), mouth(e, q), mouth(e, q, lip(e)), mouth(d, q, lip(d))];
      onGrade(s === k ? wall : wall.reverse(), p => quad(...p, curb));
    }
  }
  for (let d = 0; d < length; d += 2) {
    const e = Math.min(d + 2, length);
    const start = Math.max(d, w + returnCuts.at(-1));
    if (e > start) {
      // Keep intermediate profile knots on both sides of the last return
      // seam. Joining that polyline to one straight edge left alternating
      // slivers of missing and doubled asphalt on skewed side streets.
      for (let n = 1; n < fractions.length; ++n)
        span(start, e, (2*fractions[n-1]-1)*r, (2*fractions[n]-1)*r, 0, pedestrian ? paver : tarmac);
      const end = Math.min(e, kerbEnd);
      if (end > start) for (const k of pair) {
        span(start, end, k * r, k * (r + 0.18), 0.131, curb);
        const face = [p(start, k * r), p(end, k * r), p(end, k * r, 0.131), p(start, k * r, 0.131)];
        onGrade(face, piece => {
          if (s>0 && y===1214.2 && k>0) outside(piece,dark,driveWalls);
          else if (s > 0 && x + end > 1674 && y < -950)
            outside(piece,dark,closed?[...victoriaMasks,...driveWalls]:victoriaMasks);
          else if (y > 1400 && y < 1565) outside(piece, dark, laneCuts);
          else quad(...piece, dark);
        });
        span(start, end, k * (r + 0.18), k * (r + (r > 4 ? 2.91 : 1.97)), 0.129, slab[(d / 2 + 2) % 5]);
      }
    }
    if (d > w + 4.42 && !pedestrian && !closed && r > 3.25 && d < kerbEnd)
      span(d, Math.min(e, kerbEnd), -0.057, 0.057, 0.006, yellow);
    if (track || closed) {
      for (const k of pair) {
        const u = k * 1.612;
        for (const h of pair) {
          const b = u + 0.7475 * h;
          span(d, e, b - 0.102, b + 0.102, 0.014, lead);
          span(d, e, b - 0.036, b + 0.036, victoria ? 0.016 : 0.019, zinc);
          span(d, e, b - 0.061 * h, b - 0.095 * h, 0.018, charcoal);
        }
        if (!closed) {
          const wire = t => p(t, u, 5.69 - (victoria ? eastGrade(x + t) * (dundasZ - .065) : 0));
          rod(wire(d), wire(e), 0.013, lead, 5);
          if (d % 28 === 14 && d < kerbEnd) {
            const poleAt = p(d, k * (r + 1.16), 0);
            pole(poleAt.x, poleAt.y, poleAt.z, poleAt.z + 7.64, 0.099, steel, 9);
            const root = p(d, k * (r + 1.16), 6.91);
            rod(root, p(d, 0, 5.69), 0.016, lead, 5);
            rod(p(d, u, 5.69), p(d, u, 5.97), 0.024, zinc, 7);
          }
        }
      }
    }
  }
  // Close the asymmetric joint between a cross-section taken parallel
  // to Yonge and the perpendicular cap of a mapped centre line.
  if (!closed && !pedestrian) {
    if (!victoria) {
      for (let n = 1; n < fractions.length; ++n)
        span(length, length+taper, (2*fractions[n-1]-1)*r, (2*fractions[n]-1)*r, 0, tarmac);
      if (r > 3.25) span(length, length+taper, -.057, .057, .006, yellow);
      // Meet the 505 contact wire at the outer edge of the last
      // tapered pour, 1.6 m beyond the nominal length of the approach.
      if (track && s<0 && y< -451 && taper>.001)
        for (const k of pair) rod(p(length,k*1.612,5.69),
          p(length+taper,k*1.612,5.69),.013,lead,5);
      if (track) for (const k of pair) for (const side of pair) {
        const u = k * 1.612 + side * .7475;
        span(length, length+taper, u-.102, u+.102, .014, lead);
        span(length, length+taper, u-.036, u+.036, .019, zinc);
      }
      for(const k of pair){
        span(length,length+taper,k*r,k*(r+.18),.131,curb);
        span(length,length+taper,k*(r+.18),k*(r+1.96),.129,slab[2]);
        onGrade([p(length,k*r), p(length+taper,k*r), p(length+taper,k*r,.131), p(length,k*r,.131)],
          piece => outside(piece, dark, y===1214.2 && k>0 ? driveWalls : laneCuts));
      }
    }
    for(let d=14.4+(Math.abs(Math.round(y))%7);d<kerbEnd-4;d+=23.6){
      const side=Math.sin(d+y)>0?-1:1;
      const g=side*(r-.36);
      span(d-.42,d+.42,g-.241,g+.241,.009,charcoal);
      for(let i=-4;i<=4;i++)span(d+i*.086-.014,d+i*.086+.016,g-.21,g+.21,.017,lead);
      const q=p(d+3.21,side*r*.49,.005);
      pole(q.x,q.y,q.z-.02,q.z+.009,.302,lead,22);
      pole(q.x,q.y,q.z+.009,q.z+.015,.261,steel,22);
      for(let i=-2;i<=2;i++)B(q.x-.166,q.y+i*.077-.012,q.z+.014,q.x+.166,q.y+i*.077+.012,q.z+.019,charcoal);
    }
    for (const k of pair) {
      for(let d=w+4.65;d<kerbEnd-.024;d+=2.01){
        span(d,d+.024,k*(r+.17),k*(r+(r>4?2.91:1.96)),.135,dark);
      }
    }
  }
  if (name === 'Wellesley St E') {
    // Film 25, 1217 s. The westbound bicycle and two chevrons are painted
    // in the shared traffic lane, just south of the double row of pavers.
    const worn = new M(0xb2afaa, 0.0219);
    for (let d = 12; d < length - 4; d += 6) {
      for (const k of pair) span(d, d + 2.63, k * 2.78, k * 2.87, 0.002, paint);
      span(d + 0.15, d + 2.34, r - 0.32, r - 0.26, 0.004, dark);
    }
    for (const d of [19.2, 34.3, 65.2, 94.7]) {
      const pt = (u, t) => p(d - u, r - 1.07 - t, 0.01);
      let i = 0;
      function mark(a, b, c, e, w = 0.063) {
        const chipped = (++i + Math.floor(d)) % 5 === 0;
        const l = chipped ? 0.73 : 1;
        stroke(pt(a, b), pt(a + (c - a) * l, b + (e - b) * l), w, chipped ? worn : paint);
      }
      for (const k of pair) {
        for (const u of [1.28, 1.74]) {
          mark(u, 0, u - 0.16, k * 0.25, 0.105);
          mark(u - 0.18, k * 0.28, u - 0.33, k * 0.52, 0.105);
        }
        const wheel = (t) => [k * 0.54 + 0.3 * Math.cos(t * Math.PI / 8), 0.265 * Math.sin(t * Math.PI / 8)];
        for (let j = 0; j < 16; j++) mark(...wheel(j), ...wheel(j + 1));
      }
      mark(-0.54, 0, -0.29, 0.28);
      mark(-0.54, 0, -0.06, -0.066);
      mark(-0.06, -0.066, -0.29, 0.28);
      mark(-0.29, 0.28, 0.306, 0.28);
      mark(0.306, 0.28, -0.06, -0.066);
      mark(0.54, 0, 0.22, 0.393);
      mark(0.21, 0.393, 0.42, 0.393);
      mark(-0.43, 0.32, -0.185, 0.32);
    }
  }
  if (closed) {
    // Ontario Line construction. Maintain a continuous pedestrian corridor
    // along each edge and through Yonge, beside the fenced excavation.
    const works=queenWorks.find(q=>q.s===s);
    for(const {side:k,centre,width,dir} of works.walls) {
      // A continuous backing meets the transverse wall and the far
      // crossing exactly. Individual inset panels follow its tangent.
      place(v(...centre),v(...dir),()=>{
        const l=-width/2,r=width/2,step=width/works.count;
        B(l,-.083,.063,r,.083,2.51,steel);
        B(l,-.126,2.51,r,.126,2.61,lead);
        for(let i=0;i<works.count;i++) {
          const x=l+step*(i+.5);
          B(x-step/2+.02,-.098,.19,x+step/2-.02,.098,2.43,new M(0x292a31,.022));
          const d=11.65+width/2+s*x;
          if(d<15 || (d>39&&d<42))
            place(v(x,k*.108,1.34),X.scale(-k),()=>
              inscription('ONTARIO LINE',-1,-.018,0,2,.191,paint));
        }
      });
    }
    for(const [x,y] of works.drums) {
      pole(x,y,.068,.16,.301,charcoal);
      for(let f=0;f<6;f++)pole(x,y,.16+f*.153,.313+f*.153,.197,f%2?orange:charcoal);
    }
    const q=v(...works.cross);
    B(q.x - 0.128, q.y - 4.16, 0.066, q.x + 0.128, q.y + 4.16, 2.58, steel);
    for (const k of pair) {
      pole(q.x - s * 0.34, q.y + 2 * k, 0.08, 1.83, 0.038, zinc);
      rod(v(q.x - s * 0.31, q.y + 2 * k, 1.42), v(q.x - s * 0.38, q.y + 2 * k, 1.42), 0.354, red, 20);
      B(q.x - s * 0.395, q.y + 2 * k - 0.273, 1.357, q.x - s * 0.382, q.y + 2 * k + 0.273, 1.48, paint);
    }
  }
  if (pedestrian) {
    for (let k = -3; k <= 3; k++) {
      const q = p(11.7, k * 1.242);
      pole(q.x, q.y, 0.067, 0.88, 0.085, steel);
      pole(q.x, q.y, 0.731, 0.816, 0.088, paint);
    }
  }
  if (r > 2.98) {
    // Centre a whole number of bars inside the surveyed opening.
    // The last Price and Shaftesbury bars used to extend 38 mm past
    // the far kerb, under the raised paving.
    const bar=.378, step=.85, count=1+Math.floor((2*r-.24-bar)/step);
    for(let i=0;i<count;i++) {
      const t=step*(i-(count-1)/2)-bar/2;
      span(w+.22,w+2.91,t,t+bar,.006,paint);
    }
    if (j.lights) span(w + 4.01, w + 4.39, s < 0 ? 0.12 : -r, s < 0 ? r : -0.12, 0.006, paint);
  }
}
function crossing(j) {
  const { x, y, w, arms, lights } = j;
  group(
    'Yonge St / ' +
      (arms
        .map((a) => a.name)
        .filter(Boolean)
        .join(' & ') || 'crossing ' + y),
  );
  for (const a of arms) approach(j, a);
  if (!lights) return;
  for (const s of pair) {
    // Grenville and Wood form one staggered signalised intersection.
    // Do not put an inward-facing pair of stop lines and duplicate
    // crossings in the short space between opposing side streets.
    const radius=Math.max(...arms.map(a=>a.r),0);
    if(intersections.some(other=>other!==j && other.lights &&
        (other.y-y)*s>0 && (other.y-y)*s<radius+Math.max(0,...other.arms.map(a=>a.r))+9.02))continue;
    const t = (d, k) => {
      const arm = arms.find((a) => d * a.s > 0);
      const offset = arm ? armY(j, arm, d) : y;
      const b = offset + s * ((arm?.r ?? arms[0]?.r ?? 0) + k);
      // The two kerbs at Gerrard and several skew approaches move
      // laterally between the junction centre and the stop bar.
      const [centre,half]=profile(b);
      return v(centre+d*(half-.028)/w, b, roadHeight(b) + 0.007);
    };
    for (let i = -w + 0.16; i < w - 0.33; i += 0.84)
      top(t(i, 0.26), t(i + 0.374, 0.26), t(i + 0.374, 2.96), t(i, 2.96), paint);
    top(t(-s * 0.12, 4.11), t(-s * w, 4.11), t(-s * w, 4.51), t(-s * 0.12, 4.51), paint);
    const side = arms.find((a) => a.s === s);
    if (y > 600 && side) {
      const q = side.r + 4.25;
      for (let k = -q; k < q; k += 0.91) patch(y + k, y + k + 0.781, s * (w - 1.57), s * (w - 0.19), 0.003, green);
    }
    if (y === -988.73) {
      for (let i = -6; i < 6; i++) {
        const p = (t) => point(t, y + s * t, 0.008);
        stroke(p(i), p(i + 0.47), 0.183, paint);
      }
    }
    if ([931.23, 1246.63, 447.47, -402.48, -667.38, 11.04, -1251.46].includes(y)) {
      const q = y - s * (Math.max(3, ...arms.map((a) => a.r)) + 12.5);
      const mark = (d, k) => point(s * (1.65 + d), q + s * k, 0.006);
      stroke(mark(0, -1.63), mark(0, 1.01), 0.178, paint);
      for (const h of pair) stroke(mark(h * 0.39, 0.34), mark(0, 1.09), 0.14, paint);
      if (arms.length === 2) {
        stroke(mark(0, -0.42), mark(-0.85, -0.29), 0.148, paint);
        for (const h of pair) stroke(mark(-0.58, -0.29 + 0.29 * h), mark(-0.93, -0.29), 0.128, paint);
      }
    }
  }
}
function staticFleet() {
  group('Yonge St / side street parking');
  for (const [x, y, s, paint, k] of parked) {
    place(v(x, y, roadHeight(y) - 0.003), v(s, s * k).unit(), () => {
      car(0, 0, paint, true);
      scene.obstacles.pop();
    });
  }
  // Leave the moving streetcar fleet's joint range unchanged.
  for (const [x, y, k, line] of trams) {
    const first = scene.v.length,
      previous = scene.joint;
    scene.joint = 1;
    scene.carltonRun = line === 506;
    scene.dundasRun = line === 505;
    scene.stopped = true;
    try {
      tram();
    } finally {
      scene.stopped = scene.dundasRun = scene.carltonRun = false;
      scene.joint = previous;
    }
    scene.obstacles.pop();
    const along = v(-1, -k).unit(),
      side = v(-along.y, along.x);
    for (let i = first; i < scene.v.length; i++) {
      const q = scene.v[i],
        p = q.p,
        n = q.n;
      q.p = v(x, y, 0.081 + p.z)
        .add(along.scale(p.x - noseX))
        .add(side.scale(p.y - centreY));
      q.n = along
        .scale(n.x)
        .add(side.scale(n.y))
        .add(v(0, 0, n.z));
      q.joint = 0;
    }
  }
}
export function yongeRoad() {
  markings=inlays();
  runoff=[];
  staticFleet();
  foundation();
  carriageway();
  for (const s of pair) pavement(s);
  intersections.forEach(crossing);
  group('College Station / Stage 4 east footway protection');
  for (const [i, [x, y]] of protection.entries()) {
    place(v(x, y, 0.065), v(-0.0201, 1).unit(), () => {
      B(-1.202, -0.274, 0, 1.202, 0.274, 0.231, curb);
      B(-1.202, -0.091, 0.214, 1.202, 0.091, 0.915, curb);
      for (const s of pair) {
        const end = (k) => v(k, s * 0.274, 0.229);
        const neck = (k) => v(k, s * 0.091, 0.532);
        const pts = [end(-1.201), end(1.201), neck(1.201), neck(-1.201)];
        quad(...(s < 0 ? pts : pts.reverse()), curb);
        const a = v(s * 1.2, -0.273, 0.228),
          b = v(s * 1.2, 0.273, 0.228),
          c = v(s * 1.2, 0.091, 0.53),
          d = v(s * 1.2, -0.091, 0.53);
        quad(...(s > 0 ? [a, b, c, d] : [d, c, b, a]), dark);
      }
      if (i % 3 === 0) B(-0.208, -0.114, 0.766, 0.208, 0.114, 0.884, orange);
    });
    southStrip(point(3.664, y - 1.144, 0.014), point(6.124, y + 1.153, 0.014), 0.098, yellow);
    if (!i || i === protection.length - 1) {
      pole(x, y, 0.962, 2.032, 0.038, lead, 6);
      B(x - 0.29, y - 0.051, 1.416, x + 0.29, y + 0.063, 2.08, orange);
      for (let k = 0; k < 3; k++)
        southStrip(
          v(x - 0.26, y - 0.069, 1.49 + k * 0.168),
          v(x + 0.26, y - 0.069, 1.676 + k * 0.168),
          0.091,
          charcoal,
        );
    }
  }
  // Satin wetting over the bowed granite slab. Each strip follows its
  // own grade so the horizontal reflection stays close to the stone.
  group('Sankofa Square / rain film');
  const film = new M(0x778995, -11.28);
  for (let i = 0; i < 50; i++) {
    const x = 1590 + i * 1.6;
    const pt = (u, j) => {
      const edge = plazaEdge(u);
      const y = j < 22 ? -1050.88 + ((edge - 9 + 1050.88) * j) / 22 : edge - 9 + (j - 22) * 1.5;
      return v(u, y, plazaFloor(u, y) + 0.011);
    };
    for (let j = 0; j < 28; j++) {
      if (j > 23 && (i + 2 * j) % 5 === 0) continue;
      quad(pt(x, j), pt(x + 1.6, j), pt(x + 1.6, j + 1), pt(x, j + 1), film);
    }
  }
  // Broken rainwater patches at the low gutter by Yonge–Dundas.
  group('Yonge St / Sankofa crossing and apron drainage');
  for (const [y, x, w, l] of [
    [-1012, 4.83, 0.91, 3.741],
    [-1007, -4.94, 0.89, 4.496],
    [-998.92, 3.29, 1.32, 2.87],
    [-982.43, 1.89, 1.15, 2.25],
    [-1036, 2.69, 2.01, 4.23],
    [-410, -2.13, 1.74, 3.92],
    [-682, 4.91, 0.85, 4.98],
  ]) {
    pool(y, x, w, l, y);
  }
  let bucket;
  for(const params of runoff){
    const band=Math.floor(params[0]/192);
    if(band!==bucket)group('Yonge St / drainage '+band*192);
    bucket=band;
    pool(...params);
  }
  runoff=markings=null;
  group('Yonge St / signals and street blades');
  for (const [x, y, s, t, label, lights] of masts)
    southMast(v(x, y), s === t ? X.scale(s) : Y.scale(s), label.toUpperCase(), lights, true, rise(y));
  group('Yonge St / fixtures, tree guards and TTC shelters');
  for (const [x, y, s, k, extra] of sites) {
    const q = v(x, y, rise(y) + 0.19),
      axis = Y.scale(-s);
    if (k === 'bicycle_parking') postAndRing(q, axis);
    else if (k === 'waste_basket') streetBin(q, axis);
    else if (k === 'plug') hydrant(x, y, s > 0 ? -Math.PI / 2 : Math.PI / 2, true, q.z);
    else
      place(q, axis, () => {
        if (k === 'shelter' || k === 'ttc') transit(k === 'shelter');
        else if (k === 'bench') seat();
        else if (k === 'tree') {
          B(-0.87, -0.61, -0.07, 0.87, 0.61, 0.017, new M(0x43372c, 0.0218));
          for (const h of pair) {
            B(-0.89, h * 0.596, 0, 0.89, h * 0.652, 0.049, lead);
            for (let i = -9; i <= 9; i++)
              B(
                i * 0.088 - 0.019,
                h * (Math.abs(i) < 3 ? 0.241 : 0.004),
                0.014,
                i * 0.088 + 0.019,
                h * 0.59,
                0.032,
                charcoal,
              );
          }
        } else if (k === 'light') light(extra);
        else mail(k === 'post_box');
      });
  }
}
export function yongeTrees(g) {
  northTrees(g);
  mcGillTrees(g);
  collegeTrees(g);
  backTrees(g);
  for (const [x, y, , k, info] of sites) {
    if (k !== 'tree') continue;
    const [code, d, id] = info,
      f = Math.min(0.96, Math.max(0.22, d / 46));
    g.placements.push(
      new Tree(
        code.startsWith('HL') ? 7 : code.startsWith('M') ? 0 : 3,
        v(x, y, rise(y) + 0.192),
        Number(id) % 6.23,
        f,
        f ** 0.64,
        55,
        true,
      ),
    );
  }
}
