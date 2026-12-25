// Rounded from OpenStreetMap ways 682748615 and 682748623, station sides
// confirmed by TTC stops 8121 / 7349. The approach ramps interpolate
// between the crossing and platform ways 690971707 and 690971708.
// Rows: Y, west edge, east edge and top of the concrete island (metres).
export const platforms = [
  {
    north: false,
    rows: [
      [-68.53, -10.5, -8.03, 0.178],
      [-55.14, -10.27, -8.13, 0.178],
      [-44.56, -10.24, -8.14, 0.178],
      [-29.89, -10.17, -8.17, 0.178],
      [-24.98, -10.14, -8.52, 0.178],
      [-20.94, -10.1, -9.31, 0.139],
      [-18.13, -10.31, -9.33, 0.017],
    ],
    shelter: [-55.14, -44.56, 3],
  },
  {
    north: true,
    rows: [
      [8.08, -1.03, 0.04, 0.016],
      [8.92, -0.85, 0.1, 0.077],
      [11.1, -1.53, 0.09, 0.169],
      [14.82, -2.26, 0.08, 0.178],
      [25.85, -2.32, 0.08, 0.178],
      [30.84, -2.32, 0.07, 0.178],
      [44.98, -2.35, 0.12, 0.178],
      [58.84, -2.37, 0.19, 0.178],
    ],
    shelter: [30.84, 44.98, 4],
  },
];
export const centres = [-6.68, -3.66];
export function islandAt(rows, y) {
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1],
      b = rows[i];
    if (y < a[0] || y > b[0]) continue;
    const t = (y - a[0]) / (b[0] - a[0]);
    return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
  }
  return null;
}
export function transitGrade(x, y) {
  if (x < -10.52 || x > 0.2) return null;
  const station = islandAt(platforms[y > 0 ? 1 : 0].rows, y);
  if (station && x >= station[0] && x <= station[1]) return station[2];
  if (x > -8.26 && x < -1.94) return 0.012;
  return null;
}

// Spadina shares the 42-second controller of the east–west movements.
// Both directions stay red between phases. A flashing palm covers the
// crossing clearance period. This is a game timing, not a TTC timetable.
export function junctionLamp(channel, phase, seconds) {
  if (channel % 100 === 0) return channel === (phase + 2) * 100;
  const t = seconds % 42;
  if (channel === 422) return t < 10;
  if (channel === 423) return t >= 26 || (t >= 10 && t % 1 < 0.568);
  if (channel === 210) return t >= 28 && t < 38;
  if (channel === 310) return t >= 38 && t < 41;
  return channel === 410 && (t < 28 || t >= 41);
}
