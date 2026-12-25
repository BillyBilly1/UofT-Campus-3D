// Geometry and simulation share the hinge centre. An interaction proxy,
// not a claim about public access hours or the historic door operators.
import { V, clamp } from '../../engine/geometry/math.js';
import { Collider } from './coordinates.js';

export const collegeAxis = 641.72;
export const collegeThreshold = -1.28;
export const collegeLeaf = 1.317;
export const visitorsCentre = new V(538.19, -131.69, 0);
export const visitorsRight = new V(12.32, 0.22, 0).unit();
export const visitorsBack = new V(-visitorsRight.y, visitorsRight.x, 0);
export const visitorsDepth = 0.16,
  visitorsLeaf = 0.954;
export const visitorsOrigin = visitorsCentre.add(visitorsBack.scale(visitorsDepth));

export class CollegeEntrance {
  constructor(origin = new V(collegeAxis, collegeThreshold, 0), right = new V(1, 0, 0), leaf = collegeLeaf) {
    this.origin = origin;
    this.right = right;
    this.leaf = leaf;
  }
  pivot(side) {
    return this.origin.add(this.right.scale(this.leaf * side));
  }
  openness = 0;
  hold = 0;
  angle() {
    const a = this.openness;
    return a * a * (3 - 2 * a) * 1.535;
  }
  tick(dt, eye) {
    const a = eye.x - this.origin.x,
      b = eye.y - this.origin.y;
    const dx = Math.abs(a * this.right.x + b * this.right.y),
      dy = b * this.right.x - a * this.right.y;
    if (dx < 2.48 && dy > -4.54 && dy < 5.83) this.hold = 1.28;
    else this.hold = Math.max(0, this.hold - dt);
    this.openness = clamp(this.openness + dt * (this.hold > 0 ? 1.44 : -0.8), 0, 1);
  }
  colliders(boxes) {
    const angle = this.angle(),
      cs = Math.cos(angle),
      sn = Math.sin(angle);
    for (let side of [-1, 1]) {
      const pivot = this.pivot(side);
      for (let j = 0; j < 12; j++) {
        const distance = ((j + 0.5) * this.leaf) / 12;
        const x = pivot.x - (side * cs * this.right.x + sn * this.right.y) * distance,
          y = pivot.y + (sn * this.right.x - side * cs * this.right.y) * distance;
        boxes.push(new Collider(x - 0.064, y - 0.064, x + 0.064, y + 0.064));
      }
    }
  }
}

// Five accessible game treads and the level lobby behind them. Number and
// dimensions inferred for the space available in the reconstructed shell.
export const collegeFloor = 0.179,
  stepRun = 0.433,
  stepRise = 0.1275,
  treadCount = 5,
  stepStart = 2.568;
export function lobbyFloor(x, y) {
  const tread = Math.max(0, Math.min(treadCount, Math.floor((y - stepStart) / stepRun) + 1));
  return collegeFloor + tread * stepRise;
}

export const eastEntrance = 671.103,
  eastStair = 0.466,
  eastRise = 0.144,
  eastRun = 0.345,
  eastTreads = 5;
export function sideStep(x, y) {
  if (Math.abs(x - eastEntrance) > 1.157 || y < eastStair || y > 3.497) return null;
  return 0.166 + eastRise * Math.min(eastTreads, Math.floor((y - eastStair) / eastRun) + 1);
}
