import { bodyRadius } from './barriers.js';

export const sprintSpeed = 30 / 3.6; // 30 km/h in metres per second

// Keep collision checks within one body radius even at low frame rates.
export function sprint(p, dx, dy, boxes, blocked, surface, tread = bodyRadius) {
  const x = p.x, y = p.y;
  const count = Math.ceil(Math.hypot(dx, dy) / Math.min(bodyRadius, tread));
  let floor = surface(x, y, p.floor);
  for (let i = 1; i <= count; i++) {
    const nextX = x + dx * (i / count), nextY = y + dy * (i / count);
    if (blocked(nextX, nextY, boxes, floor)) break;
    const nextFloor = surface(nextX, nextY, floor);
    if (Math.abs(nextFloor - floor) > 0.34) break;
    p.x = nextX;
    p.y = nextY;
    floor = nextFloor;
  }
  p.floor = floor;
}
