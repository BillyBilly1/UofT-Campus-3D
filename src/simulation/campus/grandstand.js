// Varsity east stand. One datum shared by the mesh, free walk and 2nd
// navigation layer. Rake and landing dimensions fit the surveyed footprint.
// Twelve stairs measured on the 2015, 2024 and 2025 City orthophotos.
// The gaps between the paired landings alternate by a metre.
export const aisles = 12;
export const aisle = (i) => 459.125 + 12 * i + (i % 2) * 0.5;
// The rink vestibule is under the rake, between two column lines.
export const rinkGate={x:708.763,y:496.11,half:4.979};
export const sideOf = (i) => (i % 2 === 0 ? 1 : -1);
export const apron = 0.168,
  gallery = 2.825,
  lowerCount = 14,
  lowerRise = (gallery - apron) / lowerCount,
  run = 0.282;
export const lip = 693.21,
  front = 695.29,
  pitch = 0.836,
  rise = 0.411,
  rows = 17;
export const landing = 0.824,
  edge = 691.52;
export const pressSouth = 513.332,
  pressNorth = 543.88,
  accessNorth = 548.427,
  shortRows = 12,
  firstBack = front + pitch * rows,
  press = front + shortRows * pitch;
export const tier = (k) => gallery + k * rise;
export const westStep = front - pitch / 2;
export const aboveStand = (x, y) => x >= lip && x <= 709.62 && y >= 450.21 && y <= 602.04;
export const nearStand = (x, y) => x > 690.96 && x < 710 && y > 449.95 && y < 602.39;
const bay = (y) => Math.max(0, Math.min(aisles - 1, Math.round((y - 459.375) / 12)));
const stairT = (y, i) => (y - aisle(i)) * sideOf(i);
const runEnd = landing + lowerCount * run;
export function atStair(x, y) {
  if (x < edge || x >= lip) return false;
  const j = bay(y),
    t = stairT(y, j);
  return t >= -landing && t < runEnd;
}
export function atLanding(x, y) {
  if (x < edge || x >= lip) return false;
  const j = bay(y);
  return Math.abs(y - aisle(j)) < landing;
}
// The first three suspended treads and landing have headroom under
// them. Keep a 24 cm radius from the first low brace. The layer joins
// the lower flight behind that solid edge, away from either corridor.
const lowBeam = landing + 3.55 * run - 0.245;
const overlapEnd = landing + 5 * run;
export const stackedFlight = (x, y) => atStair(x, y) && stairT(y, bay(y)) < overlapEnd;
export const upperFloor = (x, y, z) => (aboveStand(x, y) && z > 2.4) || (stackedFlight(x, y) && z > 1.11);
export function standLevel(x, y, previous) {
  if (!nearStand(x, y)) return null;
  if (atStair(x, y)) {
    const t = stairT(y, bay(y));
    if (t < overlapEnd && !(previous > 1.11)) return apron;
    return gallery - Math.max(0, 1 + Math.floor((t - landing) / run)) * lowerRise;
  }
  if (!aboveStand(x, y) || !(previous > 2.4)) return apron;
  if (x < westStep) return gallery;
  const k = Math.floor((x - westStep) / (pitch / 2)) + 1;
  if (Math.abs(y - aisle(bay(y))) < 0.81) return Math.min(tier(rows), gallery + k * rise * 0.5);
  return tier(Math.max(0, Math.min(rows, Math.floor(k / 2))));
}

// null delegates to the ground-floor collision grid. The stair run is
// bounded by rails, and only its upper landing leads east to the deck.
export function standCollision(x, y, previous) {
  if (!nearStand(x, y)) return null;
  if (!(previous > 2.4) && x > rinkGate.x-.244 && Math.abs(y-rinkGate.y)<rinkGate.half+.245) {
    const d=Math.abs(y-rinkGate.y);
    if (d>3.09 && d<3.778) return true;
    if (x>rinkGate.x-.162) return true;
  }
  const j = bay(y),
    d = Math.abs(y - aisle(j)),
    t = stairT(y, j);
  if (!(previous > 1.11) && x > edge - 0.244 && x < lip + 0.226 && t < overlapEnd) {
    if (t >= lowBeam) return true;
    return null;
  }
  if (x < lip && x > edge - 0.235 && t >= -landing - 0.233 && t < runEnd + 0.043) {
    if (x < edge + 0.254 || t < -landing + 0.251) return true;
    if (x > lip - 0.261 && t > landing - 0.251) return true;
    if (t >= runEnd) return null;
    return false;
  }
  if (!(previous > 2.4)) return null;
  if (!aboveStand(x, y) || y < 450.528 || y > 601.72 || x > firstBack - 0.251) return true;
  if (x < lip + 0.254 && d > landing - 0.255) return true;
  if (x < westStep - 0.22) return false;
  if (x > press - 0.257 && y > pressSouth - 0.24 && y < accessNorth + 0.24) return true;
  if (d < 0.611) return false;
  if (x < front - 0.226) return d < 0.826;
  // Two staggered half-steps lead onto the top of each concrete riser.
  // Blue benches occupy the back 26 cm, leaving a narrow footwell.
  if (x < front + 0.22) return true;
  const along = (x - front) % pitch;
  return along < 0.225 || along > pitch - 0.26 - 0.225;
}
