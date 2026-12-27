// The measured north face runs from (1068.22,327.44) towards (1100.68,328.01).
// Use the same stair profile for the mesh, floor flood and the player.
export const prattLanding = {
  x: 1086.68,
  y: 327.765,
  slope: 0.01756,
  half: 4.48,
  tread: 0.374,
  depth: 1.29,
  count: 7,
  rise: 0.145,
  base: 0.17,
};
export function prattLevel(x, y) {
  const p = prattLanding,
    dx = x - p.x,
    dy = y - p.y,
    normal = dy - p.slope * dx;
  if (Math.abs(dx + p.slope * dy) > p.half || normal < -0.91 || normal > p.depth + p.tread * p.count) return null;
  return p.base + p.rise * (p.count - Math.max(0, Math.floor((normal - p.depth) / p.tread)));
}

// The other raised entrance in this part of campus faces west. The survey
// line turns slightly west on the way north. Use its normal for all treads.
export const annesleyLanding = {
  x: 989.987,
  y: 503.08,
  slope: 0.00889,
  half: 1.75,
  depth: 1.92,
  count: 5,
  tread: 0.348,
  rise: 0.149,
  base: 0.114,
};
export function annesleyLevel(x, y) {
  const p = annesleyLanding,
    dx = x - p.x,
    dy = y - p.y,
    d = -dx - p.slope * dy;
  if (Math.abs(dy - p.slope * dx) > p.half || d < -0.39 || d > p.depth + p.tread * p.count) return null;
  return p.base + p.rise * (p.count - Math.max(0, Math.floor((d - p.depth) / p.tread)));
}

// The arched door at 43 Queen’s Park Crescent is near the north end.
// Coordinates follow the measured 12.23 m west wall, south to north.
export const masonLanding = {
  x: 1076.019,
  y: 109.489,
  slope: 0.01554,
  half: 1.173,
  depth: 1.243,
  count: 6,
  tread: 0.316,
  rise: 0.15,
  base: 0.176,
};
export function masonLevel(x, y) {
  const p = masonLanding,
    dx = x - p.x,
    dy = y - p.y,
    d = -dx - p.slope * dy;
  if (Math.abs(dy - p.slope * dx) > p.half || d < -0.32 || d > p.depth + p.count * p.tread) return null;
  return p.base + p.rise * (p.count - Math.max(0, Math.floor((d - p.depth) / p.tread)));
}

// OID 139271. Two flights separated by a broad landing. The OSM step
// line continues through the arch to the door of the recessed porch.
export const vicPorch = {
  x: 1050.68,
  y: 366.38,
  half: 3.24,
  base: 0.169,
  rise: 0.143,
  tread: 0.335,
  lower: 5,
  upper: 8,
  landing: 0.955,
  door: 374.19,
};
export const vicEast = {
  x: 1080.72,
  y: 387.38,
  half: 3.62,
  base: 0.162,
  rise: 0.143,
  tread: 0.339,
  count: 6,
  door: 1075.29,
};
export function oldVicLevel(x, y) {
  const s = vicPorch,
    t = vicEast;
  if (Math.abs(x - s.x) <= s.half + 0.19 && y >= s.y && y <= s.door + 0.03) {
    const d = y - s.y,
      first = s.lower * s.tread;
    const step =
      d < first
        ? 1 + Math.floor(d / s.tread)
        : s.lower + Math.min(s.upper, Math.max(0, 1 + Math.floor((d - first - s.landing) / s.tread)));
    return s.base + s.rise * step;
  }
  if (Math.abs(y - t.y) <= t.half && x <= t.x && x >= t.door - 0.02)
    return t.base + t.rise * Math.min(t.count, 1 + Math.floor((t.x - x) / t.tread));
  return null;
}

// Victoria's shorter exterior stairs. Each normal points out of the
// door so the same tread map works on the west, south and east fronts.
// Side ramp beside the four broad stone steps of the Regis atrium.
export const regisRamp = [1108.63, 1110.522, 14.443, 21.797, 0.171, 0.785];
export const vicLandings = {
  brennan: [1190.03, 257.26, -0.006897, -0.999976, 1.64, 2.27, 10, 0.325, 0.155, 0.17],
  flahiffCourtNorth: [1236.33, 116.247, 0, 1, 5.134, 3.567, 3, 0.381, 0.143, 0.189],
  flahiffCourtSouth: [1236.33, 116.247, 0, -1, 5.134, 3.567, 3, 0.381, 0.143, 0.189],
  flahiffLeft: [1255.87, 138.993, -0.02694, 0.999637, 0.949, 1.796, 14, 0.304, 0.17, 0.182],
  flahiffRight: [1248.478, 138.794, -0.02694, 0.999637, 0.949, 1.796, 14, 0.304, 0.17, 0.182],
  flahiffLanding: [1252.174, 138.894, -0.02694, 0.999637, 2.783, 1.802, 0, 0.304, 0.17, 2.562],
  school: [1226.894, 23.795, 0.01036, -0.999946, 2.818, 0.198, 5, 0.415, 0.143, 0.194, 1.783, 2],
  regis: [1114.762, 23.589, 0.007901, -0.999969, 4.256, 1.481, 4, 0.963, 0.154, 0.169],
  christie: [1077.26, 40.78, -0.99327, 0.11578, 2.467, 1.395, 3, 0.323, 0.155, 0.196],
  teefyNorth: [1076.375, 231.895, 0.01894, -0.99982, 1.267, 0.755, 3, 0.314, 0.144, 0.159],
  teefySouth: [1078.267, 187.415, 0.01756, -0.99985, 1.274, 1.05, 3, 0.317, 0.157, 0.168],
  coach: [1140.038, 70.113, -0.99971, -0.02418, 0.622, 1.483, 17, 0.247, 0.188, 0.177],
  basil: [1258.27, 240.8, 0.95925, -0.282545, 1.657, 1.229, 6, 0.332, 0.15, 0.17],
  charles: [1129.383, 469.539, -0.00557, -0.99998, 1.985, 1.221, 3, 0.337, 0.147, 0.171],
  theology: [1072.18, 129.06, -0.9998, -0.01954, 1.101, 2.458, 5, 0.317, 0.145, 0.162],
  chapelWest: [974.26, 387.114, -1, 0, 1.658, 0.481, 4, 0.344, 0.146, 0.136],
  chapelEast: [994.836, 387.538, 1, 0, 1.851, 0.618, 5, 0.341, 0.149, 0.153],
  chapelSouth: [986.524, 356.495, 0, -1, 1.291, 0.231, 4, 0.311, 0.144, 0.153],
  bader: [1014.106, 443, 0, 1, 1.541, 1.611, 3, 0.381, 0.147, 0.161],
  houseSouth: [1134.478, 396.13, 1, 0, 1.359, 0.21, 4, 0.323, 0.144, 0.118],
  houseNorth: [1134.836, 413.123, 1, 0, 1.359, 0.21, 4, 0.323, 0.144, 0.118],
};
// Group the surveyed entrances by 8 m ground tiles once. Walking and
// building the occupancy sheet share the same intervals, including the
// split flight at St Joseph’s College School.
const byTile = new Map();
const tile = (x, y) => Math.floor(x / 8) * 2048 + Math.floor(y / 8);
for (const stair of Object.values(vicLandings)) {
  const [x, y, u, v, r, d, n, t, , , flat = 0] = stair;
  const depth = d + n * t + flat;
  const widthX = Math.abs(v * r) + 0.25,
    widthY = Math.abs(u * r) + 0.25;
  const x0 = Math.min(x, x + u * depth) - widthX,
    x1 = Math.max(x, x + u * depth) + widthX;
  const y0 = Math.min(y, y + v * depth) - widthY,
    y1 = Math.max(y, y + v * depth) + widthY;
  for (let a = Math.floor(x0 / 8); a <= Math.floor(x1 / 8); a++)
    for (let b = Math.floor(y0 / 8); b <= Math.floor(y1 / 8); b++) {
      const k = a * 2048 + b;
      if (!byTile.has(k)) byTile.set(k, []);
      byTile.get(k).push(stair);
    }
}
export function vicLandingLevel(x, y) {
  if (x < 970 || x > 1264 || y < 14 || y > 471) return null;
  const [left, right, low, hi, base, top] = regisRamp;
  if (x >= left && x <= right && y >= low && y < 24.101)
    return base + (top - base) * Math.min(1, (y - low) / (hi - low));
  // Level apron below the first Brennan riser, above the garden path.
  if (x >= 1188.28 && x <= 1191.7 && y >= 250.78 && y < 251.77) {
    const [a, b, u, v, , d, n, t, , base] = vicLandings.brennan;
    if ((x - a) * u + (y - b) * v > d + n * t) return base;
  }
  const nearby = byTile.get(tile(x, y));
  if (!nearby) return null;
  for (const [a, b, u, v, r, d, n, t, h, z, flat = 0, upper = 0] of nearby) {
    let forward = (x - a) * u + (y - b) * v;
    if (forward < -0.21 || forward > d + n * t + flat || Math.abs((x - a) * v - (y - b) * u) > r) continue;
    if (flat && forward > d + upper * t) forward -= Math.min(flat, forward - d - upper * t);
    return z + h * (n - Math.max(0, Math.floor((forward - d) / t + 1e-8)));
  }
  return null;
}
