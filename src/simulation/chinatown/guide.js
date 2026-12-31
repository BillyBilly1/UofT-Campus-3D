// Dundas has a denser set of doors, small steps and service alleys than
// Campus. Its quarter-metre graph is built directly from the same static
// colliders as free walking, without another geometry or navigation packet.
import { MinHeap, V, clamp } from '../../engine/geometry/math.js';
import { bodyRadius, indexBarriers, sweep } from '../barriers.js';
import { blocked, boundary, surface, westEdge, eastEdge } from './scene.js';

const { left, bottom, right, top } = boundary;
const scale = 4;
// The Queen boundary is measured to a decimetre. Count only complete
// grid intervals inside it. Fractional strides silently miss neighbours.
const width = Math.floor((right - left) * scale) + 1,
  height = Math.floor((top - bottom) * scale) + 1;
const size = width * height,
  wall = 255;
const X = (i) => left + (i % width) / scale;
const Y = (i) => bottom + Math.floor(i / width) / scale;
const point = (i) => new V(X(i), Y(i));
const step = [1, width, -1, -width, width + 1, width - 1, -width - 1, 1 - width];

function paint(cells, boxes) {
  for (const { left: l, right: r, bottom: b, top: t } of boxes) {
    const a = Math.max(0, Math.floor((l - left - 0.56) * scale)),
      u = Math.min(width - 1, Math.ceil((r - left + 0.56) * scale));
    const d = Math.max(0, Math.floor((b - bottom - 0.56) * scale)),
      v = Math.min(height - 1, Math.ceil((t - bottom + 0.56) * scale));
    for (let j = d; j <= v; j++) {
      const y = bottom + j / scale,
        dy = Math.max(0, b - y, y - t);
      for (let i = a; i <= u; i++) {
        const k = i + width * j;
        if (cells[k] === wall) continue;
        const x = left + i / scale,
          dx = Math.max(0, l - x, x - r);
        const dist = dx * dx + dy * dy;
        // Keep the centre of long routes away from lamp posts and walls.
        if (dist < bodyRadius ** 2) cells[k] = wall;
        else if (dist < 0.36 ** 2) cells[k] = Math.max(cells[k], 85);
        else if (dist < 0.56 ** 2) cells[k] = Math.max(cells[k], 26);
      }
    }
  }
}

// Test against actual objects, including corners between adjacent free
// cells. The order of samples matters when a flight starts beside a wall.
function visible(a, b, boxes, keepLane = false) {
  const n = Math.ceil(Math.hypot(a.x - b.x, a.y - b.y) / 0.04);
  // Corners are tested continuously, samples below are only for
  // elevation, road preferences and the two re-entrant district corners.
  if (blocked(a.x, a.y, []) || blocked(b.x, b.y, []) || sweep(a, b, boxes)) return false;
  let z = surface(a.x, a.y);
  for (let j = 1; j <= n; j++) {
    const x = a.x + ((b.x - a.x) * j) / n,
      y = a.y + ((b.y - a.y) * j) / n;
    if (blocked(x,y,[])) return false;
    if (keepLane && y >= -8.65 && y <= -2.12 && Math.abs(a.x - b.x) > 2.5) return false;
    const h = surface(x, y);
    if (Math.abs(h - z) > 0.34) return false;
    z = h;
  }
  return true;
}

function snap(q, cells, boxes, from, range) {
  if (!Number.isFinite(q.x + q.y)) return -1;
  const x = clamp(Math.round((q.x - left) * scale), 0, width - 1),
    y = clamp(Math.round((q.y - bottom) * scale), 0, height - 1);
  let score = range + 0.001,
    result = -1;
  for (let r = 0; r <= Math.ceil(score * scale + 1); r++) {
    const a = Math.max(x - r, 0),
      b = Math.min(x + r, width - 1);
    for (let j = Math.max(y - r, 0); j <= Math.min(y + r, height - 1); j++) {
      for (let i = a; i <= b; i++) {
        if (Math.abs(j - y) !== r && Math.abs(i - x) !== r) continue;
        const k = i + j * width;
        if (cells[k] === wall) continue;
        const p = point(k);
        const d = Math.hypot(q.x - p.x, q.y - p.y) + cells[k] * 0.001;
        if (d >= score || (from && !visible(q, p, boxes))) continue;
        result = k;
        score = d;
      }
    }
  }
  return result;
}

export class StreetGuide {
  constructor(boxes) {
    this.boxes = boxes.slice();
    indexBarriers(this.boxes, this.boxes.length);
  }

  raster() {
    if (!this.map) {
      const cells = new Uint8Array(size), limits = [];
      // Fill the missing corners before route search, using whole scanlines.
      for(let j=0;j<height;j++){
        const y=Y(j*width);
        // West of the continuous corridor, the small courts extend
        // varying distances beyond the roadway. A route must stay within
        // their outline even when both endpoints are inside the district.
        if (y <= -75) {
          const row = j * width;
          const check = (a,b) => {
            for (let k = row + a; k < row + b; ++k)
              if (blocked(X(k), y, limits)) cells[k] = wall;
          };
          if (y < -680) check(0,width);
          else {
            check(0,Math.ceil((-224-left)*scale));
            check(Math.floor((259-left)*scale)+1,width);
          }
        } else {
          const west=y>112?150:westEdge(y);
          cells.fill(wall,j*width,j*width+Math.ceil((west-left)*scale));
          cells.fill(wall,j*width+Math.floor((eastEdge(y)-left)*scale)+1,(j+1)*width);
        }
      }
      paint(cells, this.boxes);
      this.map = { cells, width, height, left, bottom, scale };
    }
    return this.map;
  }

  path(from, goal, route, range = 15, moving = []) {
    route.reset();
    const map = this.raster();
    const cells = moving.length ? map.cells.slice() : map.cells;
    const boxes = moving.length ? this.boxes.concat(moving) : this.boxes;
    if (moving.length) {
      indexBarriers(boxes, boxes.length);
      paint(cells, moving);
    }
    const s = snap(from, cells, boxes, true, 1.25),
      t = snap(goal, cells, boxes, false, range);
    if (s < 0 || t < 0) return false;
    const g = (this.cost ??= new Int32Array(size));
    const prev = (this.prev ??= new Int8Array(size));
    const dx = t % width,
      dy = Math.floor(t / width);
    function estimate(i) {
      const x = Math.abs((i % width) - dx),
        y = Math.abs(Math.floor(i / width) - dy);
      return 109 * Math.max(x, y) + 44 * Math.min(x, y);
    }
    const queue = new MinHeap();
    g.fill(0x7fffffff);
    g[s] = 0;
    prev[s] = -1;
    queue.push({ i: s, g: 0, lower: estimate(s) });
    while (!queue.empty()) {
      const { i, g: cost } = queue.top();
      queue.pop();
      if (cost !== g[i]) continue;
      if (i === t) break;
      // Close an expanded cell once. Reopening the mouth of every
      // dead end is expensive in this district's long, narrow lanes.
      g[i] = -1;
      const col = i % width,
        row = Math.floor(i / width),
        y = bottom + row / scale;
      for (let d = 0; d < 8; d++) {
        const j = i + step[d];
        if (j < 0 || j >= size || cells[j] === wall || Math.abs(col - (j % width)) > 1) continue;
        if (d >= 4 && (cells[i + step[d - 4]] === wall || cells[i + step[(d - 3) % 4]] === wall)) continue;
        const cross = y >= -8.5 && y <= -2.25;
        // Prefer a short transverse crossing. Waiting for live traffic
        // happens while walking. A passing car is never a permanent wall.
        const lane = y < -95 && X(i)>-18 && X(i)<8
          ? (Math.abs(y+242.83)<8 || Math.abs(y+490.95)<12 ? 6 : 32)
          : cross ? (d === 1 || d === 3 ? 26 : 160) : y >= -11.75 && y <= 1 ? 17 : 0;
        const value = cost + (d >= 4 ? 141 : 100) + lane + cells[j] + (prev[i] === d ? 0 : 7);
        if (g[j] <= value) continue;
        // Only stair and door cells can have abrupt vertical transitions.
        if (
          ((y >= 3 && y <= 7.5) || (y <= -14 && y >= -19.75)) &&
          Math.abs(surface(X(i), y) - surface(X(j), Y(j))) > 0.34
        )
          continue;
        if ((cells[i] === 85 || cells[j] === 85) && !visible(point(i), point(j), boxes)) continue;
        g[j] = value;
        prev[j] = d;
        queue.push({ i: j, g: value, lower: value + estimate(j) });
      }
    }
    if (g[t] === 0x7fffffff) return false;
    const line = [];
    for (let i = t; i !== s; i -= step[prev[i]]) line.push(point(i));
    line.push(point(s));
    line.reverse();
    const tail = line.at(-1);
    if (
      !blocked(goal.x, goal.y, boxes) &&
      Math.hypot(tail.x - goal.x, tail.y - goal.y) < 0.58 &&
      visible(tail, goal, boxes)
    )
      line.push(goal);
    route.points.push(from);
    let i = 0;
    while (i < line.length) {
      const a = route.points.at(-1);
      let j = Math.min(line.length - 1, i + 72);
      while (j > i && !visible(a, line[j], boxes, true)) j -= Math.max(1, Math.floor((j - i) / 6));
      if (j === i && !visible(a, line[i], boxes)) {
        route.reset();
        return false;
      }
      const length = Math.hypot(line[j].x - a.x, line[j].y - a.y);
      if (length > 0.002) {
        route.length += length;
        route.points.push(line[j]);
      }
      i = j + 1;
    }
    return route.active();
  }
}
