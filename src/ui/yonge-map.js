import { yongeRings } from '../simulation/campus/yonge.js';
import { axis, yongeStreets } from '../simulation/campus/yonge-profile.js';
const roads = yongeStreets().slice(1);
export function drawYonge(ctx) {
  ctx.save();
  ctx.lineJoin = 'round';
  for (const [extra, color] of [
    [3.65, '#fffef7'],
    [0, '#b2afa6'],
  ]) {
    ctx.fillStyle = ctx.strokeStyle = color;
    ctx.beginPath();
    for (const s of [-1, 1])
      for (const [y, x, w] of s < 0 ? axis : axis.slice().reverse()) ctx.lineTo(x + s * (w + extra), y);
    ctx.fill();
    for (const [, width, points] of roads) {
      ctx.lineWidth = 2 * (width - 3.25 + extra);
      ctx.beginPath();
      for (const [x, y] of points) ctx.lineTo(x, y);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#d8cdbd';
  for (const ring of yongeRings) {
    ctx.beginPath();
    for (const [x, y] of ring) ctx.lineTo(x, y);
    ctx.fill();
  }
  ctx.restore();
}
