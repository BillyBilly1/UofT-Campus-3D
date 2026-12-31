// Sullivan north frontage. Three entrances on the eastern uninterrupted
// wall, two in the measured setbacks to the west. Trim and paint inferred.
import { edgeLots } from './edge-plan.js';
import { B, quad, roofPanel, panel, v, rod, cream, iron, slate, oak, cast, tin } from './kit.js';
import { paint, redOak, rail, mould, scupper } from './joinery.js';
import { inset, door, peak, post } from './darcy-court.js';
const buff = paint(0xc09268, 0.0215),
  clay = paint(0x964d3d, 0.0215),
  lime = paint(0xede3cb, 0.0214),
  pine = paint(0x244a45),
  plum = paint(0x673e46),
  turf = paint(0x829757, 0.0217),
  grit = paint(0x9a9181, 0.0213);
function walk(id, k, w, paths) {
  // Continue the surveyed side walls to the back of the public strip
  // in forecourts.js. The four setbacks on 50–52 share these boundaries.
  const ring = edgeLots.find(row => row[0] === id)[2];
  const [a, b] = ring[k], [c, d] = ring[k + 1], ux = (c - a) / w, uy = (d - b) / w;
  const limit = -236.547;
  const stop = x => (limit - b - x * uy) / ux;
  const side = j => {
    const [x, y] = ring[j], [tx, ty] = ring[j + 1];
    const east = x + (limit - y) * (tx - x) / (ty - y);
    return (east - a) * ux + (limit - b) * uy;
  };
  const front = (x, z) => v(x, stop(x), z);
  // Only the two perimeter edges have an exposed side. The setbacks
  // between adjoining lawns and their door runs have a shared edge.
  const west = side(k - 1), east = side(k + 1);
  if (id === 141450 || k === 3)
    quad(v(0, 0, .036), front(west, .036), front(west, .126), v(0, 0, .126), turf);
  if (id === 141450 || k === 9)
    quad(front(east, .036), v(w, 0, .036), v(w, 0, .126), front(east, .126), turf);
  let left = 0, start = west;
  const grass = (r, end) => {
    quad(front(start, .126), front(end, .126), v(r, 0, .126), v(left, 0, .126), turf);
  };
  for (const x of paths) {
    const l = x - .722, r = x + .722;
    grass(l, l);
    const p = front(l, .138), q = front(r, .138), u = v(r, .148, .138), t = v(l, .148, .138);
    quad(p, q, u, t, grit);
    quad(front(r, .126), v(r, .148, .126), u, q, grit);
    quad(v(l, .148, .126), front(l, .126), p, t, grit);
    for (let y = Math.max(stop(l), stop(r)) + .33; y < -.16; y += .869)
      roofPanel(l + .008, r - .008, y, y + .02, .141, cast);
    left = start = r;
  }
  grass(w, east);
}
function canopy(l, r, d, c) {
  for (const x of [l + 0.214, r - 0.214]) {
    post(x, -d + 0.17, clay, c, 2.763);
    rod(v(x, -d + 0.166, 2.39), v(x, -d + 0.604, 2.777), 0.056, c, 5);
  }
  B(l, -d, 2.73, r, 0.047, 2.836, c);
  B(l - 0.028, -d - 0.052, 2.835, r + 0.028, 0.02, 2.914, slate);
  for (let x = l + 0.044; x < r; x += 0.193) mould(x, x + 0.069, -d - 0.023, -d + 0.027, 2.661, 2.742, cream);
}
export function sullivanEast(id, k, w, h) {
  if (id === 141449) {
    if (k === 3 || k === 7) {
      const east = k === 7,
        m = east ? clay : buff;
      walk(id, k, w, []);
      inset(0, w, 0, 3.417, 0.802, 2.771, m, east ? cream : pine, east ? 'books' : 'fern', 3);
      inset(0, w, 3.417, h, 4.067, 6.374, m, cream, east ? 'shade' : 'curtain', 2);
      mould(0, w, -0.158, 0.019, 3.296, 3.478, east ? cream : redOak);
      peak(0, w, h, m, slate, east ? cream : pine);
      rail(0.091, w - 0.098, east ? -6.677 : -5.55, 0.127, 0.771, iron);
      scupper(0.118, -0.134, h, tin);
    } else if (k === 5 || k === 9) {
      const east = k === 9,
        x = east ? 1.06 : 1.098,
        m = east ? clay : buff;
      walk(id, k, w, [x]);
      door(0, x * 2, 3.376, m, east ? plum : pine, east ? 50 : 52, 0.21, !east);
      panel(x * 2, w, 0, 0, 3.376, m);
      inset(0, w, 3.376, h, 4.194, 6.121, m, cream, east ? 'desk' : 'blind', east ? 1 : 2);
      canopy(0.018, w - 0.03, east ? 1.22 : 1.99, east ? cream : pine);
    } else return false;
  } else if (id === 141450 && k === 5) {
    walk(id, k, w, [3.626, 5.376, 12.86]);
    inset(0, 2.627, 0, 2.911, 0.68, 2.46, lime, pine, 'tea', 2);
    door(2.627, 4.625, 2.911, lime, pine, 48, 0.198);
    door(4.625, 6.127, 2.911, lime, plum, 46, 0.199);
    inset(6.127, 9.08, 0, 2.911, 0.783, 2.447, lime, cream, 'curtain', 3);
    canopy(2.51, 6.272, 1.177, cream);
    for (const [l, r, f] of [
      [0, 2.63, 'desk'],
      [2.63, 4.625, 'shade'],
      [4.625, 6.132, 'blind'],
      [6.132, 9.08, 'fern'],
    ])
      inset(l, r, 2.911, h, 3.25, 4.883, lime, pine, f, r - l > 2 ? 2 : 1);
    for (const x of [0, 4.625]) peak(x, x + 4.461, h, lime, slate, cream);
    inset(9.08, 11.88, 0, 2.985, 0.64, 2.55, clay, cream, 'books', 2);
    door(11.88, 13.84, 2.985, clay, oak, 44, 0.207, true);
    inset(9.08, 11.767, 2.985, h, 3.385, 4.968, clay, cream, 'curtain', 2);
    inset(11.767, w, 2.985, h, 3.427, 4.861, clay, cream, 'sink');
    mould(9.08, w, -0.161, 0.014, 2.88, 3.091, cream);
    scupper(9.133, -0.133, h, tin);
    for (const [l, r] of [
      [0.116, 2.613],
      [6.283, 8.886],
      [9.146, 11.997],
    ])
      rail(l, r, -3.193, 0.127, 0.62, iron);
  } else return false;
  return true;
}
