import {stoop,stoops} from './crescent-houses.js';
import {indexBarriers,sweep} from '../barriers.js';
import {annexZone} from '../spadina.js';
import { cottageFront,cottages } from '../../world/campus/buildings/quad/east/cottage-site.js';
import { northIrwin } from '../../world/campus/buildings/quad/east/irwin-site.js';
import { westOffset, collisionCols, collisionRows } from './grid.js';
import { extensionRoute } from './axis-guide.js';
import { aboveStand, stackedFlight, atStair } from './grandstand.js';
import { V, clamp, MinHeap } from '../../engine/geometry/math.js';
import { overlap, bridgeY } from './bridge.js';
import { blocked } from './scene.js';
import { W, H } from './trail-grade.js';
import { Data } from '../../engine/geometry/input.js';
import { surface } from './grade.js';

export class Route {
  constructor(points = [], next = 1, length = 0, travel = 0, waiting = 0) {
    this.points = points;
    this.next = next;
    this.length = length;
    this.travel = travel;
    this.waiting = waiting;
  }
  active() {
    return this.next < this.points.length;
  }
  reset() {
    this.points.length = 0;
    this.next = 1;
    this.length = this.travel = this.waiting = 0;
  }
  advance(player, dt, fast, boxes, support = surface, collision = blocked) {
    if (!this.active()) {
      return;
    }
    let pos = new V(player.x, player.y, 0),
      d = this.points[this.next].sub(pos);
    let len = d.len();
    if (len < 0.003) {
      ++this.next;
      return;
    }
    let look = this.points[this.next].clone();
    let extent = 2.02 - len;
    for (let j = ((this.next + 1) >>> 0) | 0; extent > 0 && j < this.points.length; ++j) {
      let e = this.points[j].sub(look);
      let u = e.len();
      if (u < 0.001) {
        continue;
      }
      look = look.add(e.scale(Math.min(extent, u) / u));
      extent -= u;
    }
    let f = look.sub(pos);
    let heading = Math.atan2(f.y, f.x) * 57.2957795;
    let turn = heading - player.yaw - Math.round((heading - player.yaw) / 360) * 360;
    let speed = fast ? 143 : 95;
    player.yaw += clamp(turn * dt * 8.2, -speed * dt, speed * dt);
    player.pitch += (-1.25 - player.pitch) * Math.min(1, dt * 3.2);
    let stride = Math.min(len, (fast ? 4.24 : 1.67) * dt * clamp(1.65 - Math.abs(turn) / 65, 0.041, 1));
    let target = pos.add(d.scale(stride / len));
    const floor = support(player.x, player.y, player.floor);
    if (collision(target.x, target.y, boxes, floor) || Math.abs(support(target.x, target.y, floor) - floor) > 0.34) {
      this.waiting += dt;
      if (this.waiting > 6.75) {
        this.reset();
      }
      return;
    }
    this.waiting = 0;
    player.x = target.x;
    player.y = target.y;
    player.floor = support(player.x, player.y, floor);
    this.travel += stride;
    if (stride >= len - 0.00001) {
      ++this.next;
    }
  }
}

export const cols = Math.trunc(W / 3);

export const rows = Math.trunc(H / 3);

export const N = cols * rows;

export const delta = [1, cols, -1, -cols, cols + 1, cols - 1, -cols - 1, 1 - cols];

// The map grid projects the tunnel onto a single plane. Keep only the
// stacked deck cells in a second strip of rows, using the same directions
// and metric as the normal A* graph. Both portals can be traversed in
// either direction. The horizontal road can never turn up onto the deck.
const firstDeckRow = (460 - 4) * 2;
const firstDeck = firstDeckRow * cols;
const bridgeSize = 48 * cols;
// A compact rectangle for the upper grandstand keeps the extra A* cost
// proportional to the actual second storey, not to 150m of full map rows.
const standBase = N + bridgeSize,
  standCols = 38;
const standY = (450 + 460) * 2,
  standX = (691 + westOffset) * 2;
const deckSize = bridgeSize + standCols * 306;
const standIndex = (i) => standBase + (Math.floor(i / cols) - standY) * standCols + ((i % cols) - standX);
const unprojectStand = (i) =>
  (standY + Math.floor((i - standBase) / standCols)) * cols + standX + ((i - standBase) % standCols);
const liftIndex = (i) => (i >= standY * cols ? standIndex(i) : i + lift);
const lift = N - firstDeck;
const project = (i) => (i >= standBase ? unprojectStand(i) : i >= N ? i - lift : i);
function stacked(i) {
  if (i >= standY * cols && i < (standY + 306) * cols) {
    const x = (i % cols) * 0.5 - westOffset,
      y = Math.floor(i / cols) * 0.5 - 460;
    return aboveStand(x, y) || stackedFlight(x, y);
  }
  return (
    i >= firstDeck && i < firstDeck + bridgeSize && overlap((i % cols) * 0.5 - westOffset, Math.floor(i / cols) * 0.5 - 460)
  );
}
function neighbour(i, k) {
  const j = project(i) + delta[k];
  if (!stacked(j)) return j;
  if (i >= N) return liftIndex(j);
  const x = (i % cols) * 0.5 - westOffset,
    y = Math.floor(i / cols) * 0.5 - 460;
  if (j >= standY * cols) return atStair(x, y) && !stackedFlight(x, y) ? standIndex(j) : j;
  return Math.abs(y - bridgeY(x)) >= 9 ? j + lift : j;
}

export class Guide {
  constructor(
    outlines = Array.from({ length: 5 }, () => []),
    clearance = [],
    edges = [],
    cells = Array.from({ length: collisionCols * collisionRows }, () => []),
    costs = [],
    parent = [],
    touched = [],
  ) {
    this.outlines = outlines;
    this.clearance = clearance;
    this.edges = edges;
    this.cells = cells;
    this.costs = costs;
    this.parent = parent;
    this.touched = touched;
  }
  static index(x, y) {
    return Math.trunc(Math.round((y + 460) * 2)) * cols + Math.trunc(Math.round((x + westOffset) * 2));
  }
  static at(i) {
    const j = project(i);
    const p = new V((j % cols) * 0.5 - westOffset, Math.trunc(j / cols) * 0.5 - 460, 0);
    if (i >= N) p.upper = true;
    return p;
  }
  static cx(x) {
    return clamp(Math.trunc((x + westOffset) * 0.125), 0, collisionCols - 1);
  }
  static cy(y) {
    return clamp(Math.trunc((y + 460) * 0.125), 0, collisionRows - 1);
  }
  safe(p, floor = p.upper ? 4.5 : undefined) {
    const outside = p.y < -450 || p.y > 740;
    return !blocked(p.x, p.y, outside && this.outside ? this.outside : this.cells[Guide.cx(p.x) + collisionCols * Guide.cy(p.y)], floor);
  }
  width(i) {
    return i < N ? this.clearance[i] : this.deckWidth[i - N];
  }
  bridge() {
    this.deckEdges = new Uint8Array(deckSize);
    this.deckWidth = new Uint8Array(deckSize);
    const build = (i) => {
      const p = Guide.at(i);
      let bits = 0;
      if (this.safe(p)) {
        for (let k = 0; k < 8; k++) {
          const j = neighbour(i, k);
          if (neighbour(j, k ^ 2) !== i) continue;
          const q = Guide.at(j);
          if (this.visible(p, q)) bits |= 1 << k;
        }
      }
      const c =
        (bits === 255 ? 5 : bits ? 1 : 0) | (i < N ? this.clearance[i] & 64 : p.x >= 834 && p.x <= 842.89 ? 64 : 0);
      if (i < N) {
        this.edges[i] = bits;
        this.clearance[i] = c;
      } else {
        this.deckEdges[i - N] = bits;
        this.deckWidth[i - N] = c;
      }
    };
    for (let y = -5; y <= 22; y += 0.5)
      for (let x = 828; x <= 847; x += 0.5) {
        const i = Guide.index(x, y);
        build(i);
        if (stacked(i)) build(i + lift);
      }
    // The raised meeting room over the YMCA forecourt hides the public
    // landing in the raster. Sample both sides of the handrails against
    // the same five risers and sloping surface used by the controller.
    for (let y = -203.5; y <= -188.5; y += 0.5)
      for (let x = 1469.5; x <= 1485.5; x += 0.5) build(Guide.index(x, y));
    // At 22–44 Irwin the upper landing is above the sidewalk raster.
    // Follow the three risers and porch posts at each staggered door.
    for (const [[x,y],[u]] of northIrwin) {
      for (let v = Math.floor(2*y)/2-3.5; v <= y+.6; v += .5) {
        for (let a = Math.floor(2*x)/2-.5; a <= u+.5; a += .5) build(Guide.index(a,v));
      }
    }
    // The tall open treads at 45–63 St Nicholas sit over a walkable
    // path. Route up the visible stair between each pair of handrails.
    const [[ox,oy],[endX,endY]]=cottageFront;
    const run=Math.hypot(endX-ox,endY-oy);
    for(const {x:u} of cottages){
      const x=Math.floor(2*(ox+u*(endX-ox)/run))/2,y=Math.floor(2*(oy+u*(endY-oy)/run))/2;
      for(let i=x-4.5;i<=x+.5;i+=.5)
        for(let j=y-1;j<=y+1.5;j+=.5)build(Guide.index(i,j));
    }
    // Raised shop entrances on the north side of Irwin. Preserve the
    // turn from the central stair to both 12 and 14 on the same landing.
    for(const [west,east] of [[1492,1497],[1503,1506],[1508,1514]]){
      for(let i=west;i<=east;i+=.5)
        for(let j=219;j<=225;j+=.5)build(Guide.index(i,j));
    }
    // Narrow stairs between the garden beds and wire rails, 7–19 Irwin.
    for(let i=1488.5;i<=1523.5;i+=.5)
      for(let j=204;j<=209.5;j+=.5)build(Guide.index(i,j));
    // 23 Irwin has a low threshold. The next three doorways have rising
    // curved stairs beside the garages, with rails on the two stringers.
    for(const [x,y]of [[1458,213],[1453,215.5],[1448,218],[1443,220]])
      for(let k=x-5;k<=x+1;k+=.5)
        for(let j=y-.5;j<=y+6;j+=.5)build(Guide.index(k,j));
    // At 11 Wellesley the office podium bridges the street and lane
    // approaches. Route underneath it, around the two drop-off columns
    // and Green P stair, all the way to the recessed entrance.
    for (let y = -16.5; y <= -3; y += 0.5)
      for (let x = 1496.5; x <= 1508.5; x += 0.5) build(Guide.index(x, y));
    // At 77 Wellesley West the survey crosses eight pairs of rails.
    // Use the same four risers, vestibule and east ramp as the player.
    for (let y = -32.5; y <= -3.5; y += 0.5)
      for (let x = 1194.5; x <= 1217; x += 0.5) build(Guide.index(x, y));
    // The deck rests above a separate, walkable passage. Only the 12
    // actual landings are neighbours of both stair and gallery.
    for (let y = 449.5; y <= 602.5; y += 0.5)
      for (let x = 690.5; x <= 709.5; x += 0.5) {
        const i = Guide.index(x, y);
        if (x <= 694) build(i);
        if (stacked(i)) build(standIndex(i));
      }
  }
  open(dir, boxes, fixed) {
    if (this.edges.length > 0) {
      return;
    }
    let input = new Data(dir + '/guide.gz', 'NAV2');
    this.clearance = input.bytes(N);
    this.edges = input.bytes(N);
    this.outside=boxes.slice(0,fixed).filter(b=>b.bottom < -449 || b.top > 739);
    indexBarriers(this.outside, this.outside.length);
    for (let j = 0; j < Math.min(fixed, boxes.length); ++j) {
      let b = boxes[j];
      if (b.top < -451 || b.bottom > 741) continue;
      for (let y = Guide.cy(b.bottom - 0.37); y <= Guide.cy(b.top + 0.37); ++y) {
        for (let x = Guide.cx(b.left - 0.37); x <= Guide.cx(b.right + 0.37); ++x) {
          this.cells[x + collisionCols * y].push(b);
        }
      }
    }
    this.bridge();
  }
  visible(a, b, margin = 0) {
    // The Annex is outside the baked clearance field. A diagonal can
    // clip a porch between 58 mm samples once a tree splits the route.
    // Test the whole disc sweep against indexed static obstacles. Retain
    // the terrain, step and walkable-area checks below.
    if (this.outside && annexZone(a.x,a.y) && annexZone(b.x,b.y) &&
        sweep(a,b,this.outside)) return false;
    let dist = b.sub(a).len(),
      z = surface(a.x, a.y, a.upper ? 4.5 : undefined);
    let m = Math.max(1, Math.trunc(Math.ceil(dist / 0.058)));
    // A shortcut across a steep planted bank can pass every 58 mm
    // sample but fail a whole running stride (0.212 m at a 50 ms tick).
    // Also check the accumulated rise over the last four samples.
    let one = z,
      two = z,
      three = z;
    for (let i = 1; i <= m; i++) {
      let p = a.add(b.sub(a).scale(i / m));
      if (margin) {
        let f = Guide.index(p.x, p.y);
        if ((z > 2.4 || (f >= standY * cols && z > 1.11)) && stacked(f)) f = liftIndex(f);
        if (f < 0 || f >= N + deckSize || (this.width(f) & 31) < margin) {
          return false;
        }
      }
      if (!this.safe(p, z)) {
        return false;
      }
      // A diagonal shortcut sampling 58 mm apart can miss the corner
      // of a stair rail or column by a few millimetres. Test the swept
      // interval on both sides of the centreline. This is planning
      // clearance only; the physical collisions remain unchanged.
      if (p.x > 690.875 && p.x < 694.85 && p.y > 449 && p.y < 603 && a.x !== b.x && a.y !== b.y) {
        const ox = ((a.y - b.y) * 0.032) / dist,
          oy = ((b.x - a.x) * 0.032) / dist;
        if (!this.safe(new V(p.x + ox, p.y + oy), z) || !this.safe(new V(p.x - ox, p.y - oy), z)) return false;
      }
      let floor = surface(p.x, p.y, z);
      if (Math.abs(floor - z) > 0.34 || Math.abs(floor - three) > 0.34) {
        return false;
      }
      three = two;
      two = one;
      one = z;
      z = floor;
    }
    return Math.abs(z - surface(b.x, b.y, b.upper ? 4.5 : undefined)) <= 0.34;
  }
  nearest(q, start, range = 34) {
    let u = Math.trunc(Math.round(2 * (q.x + westOffset))),
      v = Math.trunc(Math.round(2 * (q.y + 460)));
    if (!Number.isFinite(q.x + q.y) || Math.abs(u) > cols * 3 || Math.abs(v) > rows * 3) {
      return -1;
    }
    let limit = Math.trunc(Math.ceil(2 * range));
    let best = range + 0.001;
    let hit = -1;
    for (let y = Math.max(0, v - limit); y <= Math.min(rows - 1, v + limit); ++y) {
      for (let x = Math.max(0, u - limit); x <= Math.min(cols - 1, u + limit); ++x) {
        let j = y * cols + x;
        if (q.upper && stacked(j)) j = liftIndex(j);
        if (!(j < N ? this.edges[j] : this.deckEdges[j - N])) {
          continue;
        }
        let a = Guide.at(j);
        let d = q.sub(a).len() + Math.max(0, 4 - (this.width(j) & 31)) * 0.036;
        if (d >= best || !this.safe(a)) {
          continue;
        }
        if (start && !this.visible(q, a)) {
          continue;
        }
        best = d;
        hit = j;
      }
    }
    return hit;
  }
  path(from, goal, route, maxSnap = 31) {
    from.z = goal.z = 0;
    // The sidewalk and the landing are separated by a sub-grid stair.
    // Prefer a short swept walk on the real JCC surface to snapping both
    // ends to the old, coarser half-metre navigation mask.
    if(from.x>109&&from.x<126&&goal.x>109&&goal.x<126&&
       from.y>576&&from.y<603&&goal.y>576&&goal.y<603&&
       this.safe(from)&&this.safe(goal)&&this.visible(from,goal)){
      route.reset();
      route.points.push(from,goal);
      route.length=goal.sub(from).len();
      return route.active();
    }
    const extension = extensionRoute(this,from,goal,route,maxSnap);
    if (extension !== null) return extension;
    route.reset();
    if (goal.y > 619 && goal.y < 641 && goal.x > 975) {
      maxSnap = Math.min(3, maxSnap);
    }
    let s = this.nearest(from, true, 3.2),
      t = this.nearest(goal, false, maxSnap);
    if (s < 0 || t < 0) {
      return false;
    }
    if (!this.costs.length) {
      this.costs = new Uint32Array(N + deckSize).fill(0xffffffff);
      this.parent = new Int8Array(N + deckSize);
    }
    let h = (i) => {
      let dx = Math.abs((project(i) % cols) - (project(t) % cols)),
        dy = Math.abs(Math.trunc(project(i) / cols) - Math.trunc(project(t) / cols));
      return (100 * Math.max(dx, dy) + 41 * Math.min(dx, dy)) >>> 0;
    };
    class Node {
      constructor(lower = 0, g = 0, i = 0) {
        this.lower = lower;
        this.g = g;
        this.i = i;
      }
    }
    let banned = new Set();
    for (let attempt = 0; attempt < 12; attempt++) {
      for (let i of this.touched) {
        this.costs[i] = ~0 >>> 0;
      }
      this.touched.length = 0;
      this.touched.push(s >>> 0);
      let queue = new MinHeap();
      queue.push(new Node(h(s), 0, s));
      this.costs[s] = 0;
      this.parent[s] = -1;
      while (queue.data.length > 0) {
        let cur = queue.top();
        queue.pop();
        let j = cur.i;
        if (this.costs[j] != cur.g) {
          continue;
        }
        if (j == t) {
          break;
        }
        let mask = (j < N ? this.edges[j] : this.deckEdges[j - N]) >>> 0;
        while (mask) {
          let k = 31 - Math.clz32(mask & -mask);
          mask &= (mask - 1) >>> 0;
          let a = neighbour(j, k);
          if (a >>> 0 >= N + deckSize) {
            continue;
          }
          let width = this.width(a),
            c = width & 31;
          let score =
            (((((((cur.g + ((k >= 4 ? 141 : 100) >>> 0)) >>> 0) + ((width & 64 ? 26 : 0) >>> 0)) >>> 0) +
              ((c == 1 ? 278 : c == 2 ? 54 : c == 3 ? 18 : c <= 5 ? 5 : 0) >>> 0)) >>>
              0) +
              ((k != this.parent[j] ? 6 : 0) >>> 0)) >>>
            0;
          if (score >= this.costs[a]) {
            continue;
          }
          if (!!banned.size && banned.has(j * 8 + k)) {
            continue;
          }
          if (this.costs[a] == ~0 >>> 0) {
            this.touched.push(a >>> 0);
          }
          this.costs[a] = score;
          this.parent[a] = k;
          queue.push(new Node((score + ((h(a) * 1.056) >>> 0)) >>> 0, score, a));
        }
      }
      if (this.costs[t] == ~0 >>> 0) {
        return false;
      }
      let order = [];
      for (let i = t; i != s; i = neighbour(i, this.parent[i] ^ 2)) {
        order.push(i);
      }
      order.push(s);
      order.reverse();
      let a = 0,
        n = order.length;
      route.reset();
      route.points.push(from);
      if (Guide.at(s).sub(from).len() > 0.001) {
        route.points.push(Guide.at(s));
      }
      let ok = true;
      while (a + 1 < n) {
        let b = Math.min(a + 42, n - 1);
        let start = Guide.at(order[a]);
        while (b > a + 1 && !this.visible(start, Guide.at(order[b]), b > a + 3 ? 3 : 1)) {
          b -= Math.max(1, Math.trunc((b - a) / 5));
        }
        if (b == a + 1 && !this.visible(start, Guide.at(order[b]))) {
          let k = this.parent[order[b]];
          banned.add(order[a] * 8 + k);
          for (let j = b + 1; j < n; j++) {
            if (!this.visible(Guide.at(order[j - 1]), Guide.at(order[j]))) {
              banned.add(order[j - 1] * 8 + this.parent[order[j]]);
            }
          }
          ok = false;
          break;
        }
        route.points.push(Guide.at(order[b]));
        a = b;
      }
      if (!ok) {
        continue;
      }
      // A 50 cm route grid may stop on the lawn. Enter narrow steps
      // along the axis of the treads, validating both legs separately.
      if(stoop(goal.x,goal.y)>=0){
        const a=route.points.at(-1);
        if(this.visible(a,goal))route.points.push(goal.clone());
        else {
          const foot=stoops.find(s=>Math.abs(s.y-goal.y)<.412&&goal.x>=s.x&&goal.x<=s.x+1.53);
          if(foot){
            const landing=new V(foot.x+1.73,foot.y);
            if(this.visible(a,landing)&&this.visible(landing,goal))
              route.points.push(landing,goal.clone());
          }
        }
      }
      for (let i = 1; i < route.points.length; ++i) {
        route.length += route.points[i].sub(route.points[i - 1].clone()).len();
      }
      return route.active();
    }
    route.reset();
    return false;
  }
}
