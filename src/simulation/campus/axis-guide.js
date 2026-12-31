import {southernStreet,linkRoads} from '../spadina-corridor.js';
import {east as eastOffset,north} from '../spadina-origin.js';
import {southRoads} from '../spadina.js';
import { annexZone, northRoads, sectionAt, asphalt } from '../spadina.js';
import {inYonge} from './yonge.js';
import {profile as yongeProfile,branch as crossRoad} from './yonge-profile.js';
// Two 0.5 m local searches meet the original campus graph at open doorways
// across the former survey boundary. A long guide remains one continuous
// Route, including when one or both destinations are in the new districts.
import { V, MinHeap } from '../../engine/geometry/math.js';
import { inExtension } from './axis.js';
import { profile, junctions, crossY } from './axis-profile.js';
const branch = (p) => southernStreet(p.x,p.y) ? 5 : annexZone(p.x,p.y) ? 4 : inYonge(p.x,p.y) ? 2 : (inExtension(p.x, p.y) ? Math.sign(p.y) : 0);
const doors = {
  5: [[129.5,-436],[163,-436],[137,-436],[156.5,-436]],
  4: [[133.5,741],[115,741],[124.5,741],[215,741]],
  2: [[1547.5,635],[1564,618.5],[1556,626.5]],
  1: [
    [928, 702],
    [948, 702],
    [935, 702],
  ],
  '-1': [
    [928, -457],
    [968, -457],
    [939, -457],
  ],
};
const delta = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
  [1, 1],
  [-1, 1],
  [-1, -1],
  [1, -1],
];
// Share results of the static wall tests between searches. Moving traffic
// remains live in Route.advance, including across the junctions.
// Each guide has a static collision index. Retain computed edge tests for
// subsequent clicks and only validate the neighbours that improve a path.
const cache = new WeakMap();
// The 38 m Yonge mask runs down the service court, between the lane and
// the doors at 538–552 and both service courts south of Breadalbane. A trip
// across this cut used to try the Bloor portals, over 600 m away.
// The same cut crosses both the 15 Grosvenor entrance and the
// Grenville return. The north Irwin row also straddles it at the stairs.
// Keep short walks inside their own block.
const stLuke = ({x,y}) => (x >= 1507 && x <= 1540 && y >= -168 && y <= 6)
  || (x >= 1486 && x <= 1525 && y >= 201 && y <= 226)
  || (x >= 1490 && x <= 1516 && y >= -229 && y <= -217)
  || (x >= 1464 && x <= 1518 && y >= -312 && y <= -299);
function segment(guide, a, b, sign, reach) {
  if (!cache.has(guide)) cache.set(guide,new Map());
  const areas=cache.get(guide);
  if(!areas.has(sign))areas.set(sign,{pass:new Map(),edges:new Map()});
  const {pass,edges}=areas.get(sign);
  const local=sign===3, east=sign===2||local, stride=sign===5?1536:sign===4?1280:768, x0=sign===4?-240:sign===5?-152:east?1376:800;
  const index = (x, y) => Math.round((x - x0) * 2) + Math.round((y + 1750) * 2) * stride;
  const at = (k) => new V(x0 + (k % stride) * 0.5, Math.floor(k / stride) * 0.5 - 1750);
  function cost(k) {
    const known = pass.get(k);
    if (known != null) return known;
    const p = at(k),
      { x, y } = p;
    let price = 0;
    if(sign===4){
      if((annexZone(x,y)||(y>=736&&y<745.76&&x>=-144&&x<=325))&&guide.safe(p)){
        const [c,r,w]=sectionAt(northRoads[0],y);
        const d=Math.abs(x-c)-r;
        price=d>.26&&d<w?1:asphalt(northRoads,x,y)?1.48:1.11;
      }
    }else if(sign===5){
      if(x>=-138&&x<590&&y<=-430&&y>=-1658.61&&guide.safe(p)){
        const [c,r,w]=y>=-883?sectionAt(linkRoads[0],y):y> -1036?[147.4,14.3,6]:sectionAt(southRoads[0],y-north);
        const d=Math.abs(x-c-(y<=-1036?eastOffset:0))-r;
        price=d>.24&&d<w?1:d<0?1.39:1.09;
      }
    }else if(local){
      if(stLuke(p)&&guide.safe(p))price=1;
    }else if(east){
      // The public path through McGregor Park reaches the service drive
      // west of 1440. Keep the same inYonge limit as the physical walk.
      if(x>1407&&x<=1733&&y>=-1510&&y<=2147&&(inYonge(x,y)||(Math.abs(y-626.75)<=20&&Math.abs(x-1556)<14))&&guide.safe(p)){
        const [c,w]=yongeProfile(y),d=Math.abs(x-c)-w;
        price=d>.29&&d<3.61?1:d>0?1.12:crossRoad(x,y,3.1)?1.17:1.53;
      }
    }else if (x >= 811 && x <= 1155 && (sign > 0 ? y >= 671 && y < 1400 : y <= -456 && y > -1527) && guide.safe(p)) {
      const [c, w] = profile(y),
        d = Math.abs(x - c);
      const zebra = junctions.some(
        (j) => !j[9] && Math.abs(y - j[0]) < 17 && Math.abs(Math.abs(crossY(j, x - c) - y) - j[4] - 1.75) < 1.58,
      );
      price = zebra || (d > w + 0.38 && d < w + 4.57) ? 1 : d > w ? 1.18 : 1.52;
    }
    pass.set(k, price);
    return price;
  }
  function snap(p, r, start) {
    let hit,
      dist = r + 0.0001;
    const base = index(p.x, p.y);
    for (let n = 0; n <= Math.ceil(r * 2) && n <= dist * 2 + 2; n++) {
      for (let j = -n; j <= n; j++)
        for (let i = -n; i <= n; i++) {
          if (Math.abs(i) !== n && Math.abs(j) !== n) continue;
          const k = base + i + j * stride,
            q = at(k),
            d = q.sub(p).len();
          if (d < dist && cost(k) && (!start || guide.visible(p, q))) {
            hit = k;
            dist = d;
          }
        }
    }
    return hit;
  }
  const first = snap(a, 2.12, true),
    last = snap(b, reach, false);
  if (first == null || last == null) return null;
  const heap = new MinHeap(),
    record = new Map();
  function enqueue(i, g, parent) {
    const dx = Math.abs((i % stride) - (last % stride)),
      dy = Math.abs(Math.floor(i / stride) - Math.floor(last / stride));
    const node = { i, g, parent, lower: g + (east||sign===4||sign===5?1.59:1.23) * (Math.max(dx, dy) + 0.414 * Math.min(dx, dy)) };
    record.set(i, node);
    heap.push(node);
  }
  enqueue(first, 0, null);
  while (!heap.empty()) {
    const n = heap.top();
    heap.pop();
    if (n !== record.get(n.i)) continue;
    if (n.i === last) {
      const raw = [];
      for (let q = n; q; q = q.parent) raw.push(at(q.i));
      raw.reverse();
      if (guide.visible(raw.at(-1), b) && guide.safe(b)) raw.push(b);
      const path = [a];
      for (let i = 0; i < raw.length; ) {
        let j = Math.min(raw.length - 1, i + 29);
        while (j > i && !guide.visible(path.at(-1), raw[j])) j -= Math.max(1, (j - i) >> 2);
        if (j === i && !guide.visible(path.at(-1), raw[j])) return null;
        if (raw[j].sub(path.at(-1)).len() > 0.0001) path.push(raw[j]);
        i = j + 1;
      }
      return path;
    }
    for (const [dx, dy] of delta) {
      const k = n.i + dy * stride + dx,
        f = cost(k);
      if (!f || (dx && dy && (!cost(n.i + dx) || !cost(n.i + dy * stride)))) continue;
      const g = n.g + f * (dx && dy ? Math.SQRT2 : 1);
      if (record.has(k) && record.get(k).g <= g) continue;
      const link = n.i * 8 + (dy + 1) * 3 + dx + 1 - (dy > 0 || (!dy && dx > 0) ? 1 : 0);
      if (!edges.has(link)) edges.set(link, guide.visible(at(n.i), at(k)));
      if (!edges.get(link)) continue;
      enqueue(k, g, n);
    }
  }
  return null;
}
// This connection previously searched the whole campus on a half-metre
// grid in one operation. Break the long diagonal into walks between open
// paths. Verify every leg against the current ground graph and retain the
// unrestricted search if a crossing changes in a later revision.
function throughCampus(guide,from,to,route,snap) {
  const reverse=to.y>from.y;
  const a=reverse?to:from, b=reverse?from:to;
  if(a.y!==741 || a.x>146 || b.x<520 || b.x>1050 || b.y>100 || a.upper || b.upper)
    return guide.path(from,to,route,snap);
  const via=[[140.5,617],[199,453.5],[307,380],[383,215.5],[480.5,124.5],
    [550,66.5],[581,-21],[696,-139.5],[788,-225],[891.5,-323.5]];
  const middle=via.filter(([x,y])=>x<b.x-10 && y>b.y+6).map(([x,y])=>new V(x,y));
  const path=[from,...(reverse?middle.reverse():middle),to];
  for(let i=1;i<path.length;i++) {
    const part=new route.constructor();
    if(!guide.path(path[i-1],path[i],part,i===path.length-1?snap:.05))
      return guide.path(from,to,route,snap);
    route.points.push(...part.points.slice(i===1?0:1));
  }
  return true;
}

export function extensionRoute(guide, a, b, route, maxSnap) {
  const start = branch(a),
    end = branch(b);
  if (!start && !end) return null;
  route.reset();
  if((start===2||end===2)&&stLuke(a)&&stLuke(b)){
    const local=guide.safe(a)&&guide.safe(b)&&guide.visible(a,b)
      ? [a,b] : segment(guide,a,b,3,Math.min(maxSnap,1.1));
    if(local&&local.length>1){
      route.points.push(...local);
      for(let i=1;i<local.length;i++)route.length+=local[i].sub(local[i-1]).len();
      return route.active();
    }
  }
  const options = (s) => (s ? doors[s].map(([x, y]) => new V(x, y)) : [null]);
  for (const left of options(start))
    for (const right of options(end)) {
      let path = [];
      if (start === end) {
        path = segment(guide, a, b, start, maxSnap);
        if (!path) return false;
      } else {
        if (left) {
          path = segment(guide, a, left, start, 0.05);
          if (!path) continue;
        }
        const inner = new route.constructor();
        const reaches = start===4 || end===4
          ? throughCampus(guide,left||a,right||b,inner,right ? .05 : maxSnap)
          : guide.path(left||a,right||b,inner,right ? .05 : maxSnap);
        if (!reaches) continue;
        path.push(...inner.points);
        if (right) {
          const tail = segment(guide, right, b, end, maxSnap);
          if (!tail) continue;
          path.push(...tail);
        }
      }
      route.points.push(path[0]);
      for (const p of path.slice(1)) {
        const d = route.points.at(-1).sub(p).len();
        if (d < 1e-4) continue;
        route.points.push(p);
        route.length += d;
      }
      return route.active();
    }
  return false;
}
