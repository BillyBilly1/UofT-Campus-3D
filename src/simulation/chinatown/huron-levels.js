// The two doors on each Huron frontage share a head landing in plan,
// separated vertically. Local u increases southwards and d eastwards.
export const faceX = 164.09,
  northY = 48.97,
  nose = -1.45,
  tread = 0.267,
  count = 7;
export const levels = [
  [0.115, 2.706, 4.938, '81'],
  [4.938, 7.123, 9.804, '79'],
  [9.804, 12.369, 14.567, '77'],
  [14.567, 17.318, 19.29, '75'],
];
export const low = 0.149 - 0.176 * count,
  high = 0.149 + 0.165 * count;
export function huronHeight(x, y) {
  const u = northY - y,
    d = x - faceX;
  if (d < nose || d > 1.02) return;
  for (const [l, m, r] of levels)
    if (u >= l && u <= r) {
      const n = Math.min(count, 1 + Math.floor((d - nose) / tread));
      return 0.149 + n * (u < m ? 0.165 : -0.176);
    }
}
// Clip all three overlapping ground sheets and the paving to the wells.
export function splitHuron(x, y, r, t, put, dx = 0, dy = 0) {
  const l = dx + faceX + nose,
    b = dy + northY - levels.at(-1)[2],
    u = dx + faceX + 4.73,
    v = dy + northY - levels[0][0];
  if (x >= u || r <= l || y >= v || t <= b) {
    put(x, y, r, t);
    return;
  }
  if (x < l) put(x, y, l, t);
  if (r > u) put(u, y, r, t);
  if (y < b) put(Math.max(x, l), y, Math.min(r, u), b);
  if (t > v) put(Math.max(x, l), v, Math.min(r, u), t);
}
