import {inYonge} from './yonge.js';
import {profile as yongeProfile,branch as crossRoad} from './yonge-profile.js';
// Two 0.5 m local searches meet the original campus graph at open doorways
// across the former survey boundary. A long guide remains one continuous
// Route, including when one or both destinations are in the new districts.
import { V, MinHeap } from '../../engine/geometry/math.js';
import { inExtension } from './axis.js';
import { profile, junctions, crossY } from './axis-profile.js';
const branch = (p) => inYonge(p.x,p.y) ? 2 : (inExtension(p.x, p.y) ? Math.sign(p.y) : 0);
const doors = {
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
  const local=sign===3, east=sign===2||local, x0=east?1376:800;
  const index = (x, y) => Math.round((x - x0) * 2) + Math.round((y + 1550) * 2) * 768;
  const at = (k) => new V(x0 + (k % 768) * 0.5, Math.floor(k / 768) * 0.5 - 1550);
  function cost(k) {
    const known = pass.get(k);
    if (known != null) return known;
    const p = at(k),
      { x, y } = p;
    let price = 0;
    if(local){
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
          const k = base + i + j * 768,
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
    const dx = Math.abs((i % 768) - (last % 768)),
      dy = Math.abs(Math.floor(i / 768) - Math.floor(last / 768));
    const node = { i, g, parent, lower: g + (east?1.59:1.23) * (Math.max(dx, dy) + 0.414 * Math.min(dx, dy)) };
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
      const k = n.i + dy * 768 + dx,
        f = cost(k);
      if (!f || (dx && dy && (!cost(n.i + dx) || !cost(n.i + dy * 768)))) continue;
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
        if (!guide.path(left || a, right || b, inner, right ? 0.05 : maxSnap)) continue;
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
