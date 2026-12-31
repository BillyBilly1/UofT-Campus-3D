import {linkRoads,rails,linkIslands} from '../simulation/spadina-corridor.js';
import {linkRings} from '../world/campus/spadina-link/plan.js';
import { annexRings } from '../simulation/campus/annex.js';
import { dupontExtent, northRoads, southRoads } from '../simulation/spadina.js';
import { islands, queenIsland } from '../simulation/chinatown/queen-stops.js';
import { switches } from '../world/spadina/switches.js';

function path(ctx, points, colour, width = 0) {
  ctx.beginPath();
  for (const [x, y] of points) ctx.lineTo(x, y);
  if (width) {
    ctx.lineWidth = width;
    ctx.strokeStyle = colour;
    ctx.stroke();
  } else {
    ctx.closePath();
    ctx.fillStyle = colour;
    ctx.fill();
  }
}

function ribbon(ctx, road, paving) {
  const side = (s) =>
    road.points.map(([t, c, r, w]) => {
      const d = c + s * (r + (paving ? w : 0));
      return road.north ? [d, t] : [t, d];
    });
  path(ctx, [...side(-1), ...side(1).reverse()], paving ? '#fffef7' : '#b2afa6');
}
export function drawAnnex(ctx) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(-144,745.76,469,1149.24);
  for (const [l,b,r,t] of dupontExtent) ctx.rect(l,b,r-l,t-b);
  ctx.clip();
  ctx.fillStyle = '#d4e2c9';
  ctx.fill();
  for (const paving of [true, false]) for (const road of northRoads) ribbon(ctx, road, paving);
  for (const ring of annexRings) path(ctx, ring, '#d7c9b6');
  for (const y of [1642.03, 1646.21, 1650.18]) {
    path(
      ctx,
      [
        [17, y],
        [235, y],
      ],
      '#817f7d',
      1.6,
    );
    path(
      ctx,
      [
        [17, y],
        [235, y],
      ],
      '#fdf4e4',
      0.59,
    );
  }
  ctx.restore();
}

// Render road and rail overlays just once on the outdoor map backing store.
export function drawQueen(ctx) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(-224, -680, 483, 605);
  ctx.rect(-272.4, -504.1, 48.41, 25.1);
  ctx.rect(-22.26, -697.6, 40.62, 17.61);
  ctx.rect(-23.48, -682.34, 1.221, 2.35);
  ctx.clip();
  for (const road of southRoads) ribbon(ctx, road, false);
  const rail = (points) => path(ctx, points, '#827c73', 0.33);
  for (const s of [-1, 1]) {
    rail(southRoads[0].points.map(([y, x]) => [x + s * 1.58, y]));
    rail(southRoads.find((r) => r.name === 'Queen St W').points.map(([x, y]) => [x, y + s * 1.56]));
  }
  for (const line of Object.values(switches)) rail(line);
  for (const { rows } of [...islands, { rows: queenIsland }]) {
    const side = (i) => rows.map((q) => (rows === queenIsland ? [q[0], q[i]] : [q[i], q[0]]));
    path(ctx, [...side(1), ...side(2).reverse()], '#eee3c3');
  }
  ctx.restore();
}

export function drawKensington(ctx){
  for(const paving of [true,false])for(const road of linkRoads)ribbon(ctx,road,paving);
  for(const ring of linkRings)path(ctx,ring,'#d7c9b6');
  for(const i of [1,2])path(ctx,rails.map(q=>[q[i],q[0]]),'#827c73',.35);
  for(const {rows} of linkIslands)
    path(ctx,[...rows.map(q=>[q[1],q[0]]),...rows.map(q=>[q[2],q[0]]).reverse()],'#e3c999');
}
