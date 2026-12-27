// OSM 63049289, heading into Temerty Plaza. Both the mesh and the walking
// surface share this basis. The rear slope returns to the existing vestibule.
export const temerty = {
  x: 721.89,
  y: -172.17,
  sx: 1.66 / Math.hypot(1.66, 3.18),
  sy: -3.18 / Math.hypot(1.66, 3.18),
  length: Math.hypot(1.66, 3.18),
  half: 5.28,
  steps: 7,
  rise: 0.142,
  base: 0.17,
  landing: 6.85,
  foot: 13.16,
};

// The west side meets the laboratory wall first. Clip both the surface
// and the low railing against that oblique intersection.
export function terraceEnd(u) {
  const { y, sx, sy, foot } = temerty;
  return Math.min(foot, (-184.742 - y - sx * u) / sy);
}

export function terraceProfile(d, u = 0) {
  const { base, length, steps, rise, landing } = temerty;
  const foot = terraceEnd(u);
  if (d < 0 || d > foot) return base;
  if (d < length) return base + (Math.floor((d * steps) / length) + 1) * rise;
  return base + steps * rise * Math.min(1, (foot - d) / (foot - landing));
}

export function temertyLevel(x, y) {
  const { x: x0, y: y0, sx, sy, half, foot } = temerty;
  const lateral = (x0 - x) * sy + (y - y0) * sx;
  if (Math.abs(lateral) > half) return;
  const d = (x - x0) * sx + (y - y0) * sy;
  if (d >= 0 && d <= foot && d <= terraceEnd(lateral)) return terraceProfile(d, lateral);
}

// OSM 8033739 and the level turn to the lobby. The historic step samples
// in the path raster override ordinary paving, so the exact same slopes
// used for the new geometry have to be consulted by the player as well.
const junction = [799.19, -229.35, 0.264];
export const welcomePath = [
  [[815.75, -231.08, 0.173], junction, -1.76, 1.76],
  [junction, [789.42, -228.005, 0.173], -1.755, 1.723],
  [[799.228, -229.268, 0.261], [799.068, -240.75, 0.167], -2.517, 2.914],
];

export function welcomeLevel(x, y) {
  let height;
  for (const [[a, b, z], [u, v, h], left, right] of welcomePath) {
    const dx = u - a,
      dy = v - b,
      length2 = dx * dx + dy * dy;
    const t = ((x - a) * dx + (y - b) * dy) / length2;
    if (t < -1e-7 || t > 1 + 1e-7) continue;
    const offset = ((y - b) * dx - (x - a) * dy) / Math.sqrt(length2);
    if (offset >= left && offset <= right) height = Math.max(height ?? 0, z + t * (h - z));
  }
  return height;
}
