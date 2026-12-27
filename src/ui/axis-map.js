import { axisRings } from '../simulation/campus/axis.js';
import { branches, stations, profile, junctions, crossY, islands } from '../simulation/campus/axis-profile.js';

function trace(ctx, points, color, width) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  if (width) {
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  } else {
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
}
export function drawAxis(ctx) {
  ctx.save();
  for (const rows of [stations.filter((q) => q[0] < 0), stations.filter((q) => q[0] > 0)]) {
    const edge = (s, extra) => rows.map(([y, x, w]) => [x + (w + extra) * s, y]);
    for (const [w, color] of [
      [5, '#fffef7'],
      [0, '#b2afa6'],
    ])
      trace(ctx, [...edge(-1, w), ...edge(1, w).reverse()], color);
  }
  for (const [, w, points] of branches) trace(ctx, points, '#b2afa6', 2 * w);
  for (const j of junctions) {
    if (!j[1]) continue;
    const c = profile(j[0])[0],
      points = [];
    for (let d = -j[2]; d <= j[3] - (j[9] || 0); d += 1.5) points.push([c + d, crossY(j, d)]);
    trace(ctx, points, '#b2afa6', 2 * j[4]);
    if (j[8]) trace(ctx, points, '#8e8a81', 1.3);
  }
  for (const [id, y, t] of islands) {
    const left = [],
      right = [];
    for (let s = y; s < t; s += 2) {
      const [x, , h] = profile(s);
      left.push([x - h, s]);
      right.push([x + h, s]);
    }
    trace(ctx, [...left, ...right.reverse()], id === 'C' ? '#b49f83' : '#b3c99e');
  }
  for (const ring of axisRings) trace(ctx, ring, '#d8cdbd');
  ctx.restore();
}
