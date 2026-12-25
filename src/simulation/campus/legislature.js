// OID 137696. Origin on the south entrance axis. Positive v runs toward Wellesley.
export const origin = [939.36, -134.24];
export const angle = Math.atan2(0.19, 15.15);
const c = Math.cos(angle),
  s = Math.sin(angle);
export const south = { edge: -5.88, width: 21.24, tread: 0.373, rise: 0.153, count: 9, end: 3.16 };
export const north = { edge: 123.24, width: 8.4, tread: 0.36, rise: 0.154, count: 6, end: 117.3 };
export const landing = (flight) => 0.17 + flight.count * flight.rise;

export function legislativeSteps(x, y) {
  if (x < 928 || x > 951 || y < -141 || y > -10 || (y > -130 && y < -18)) return null;
  const u = (x - origin[0]) * c + (y - origin[1]) * s;
  const v = (y - origin[1]) * c - (x - origin[0]) * s;
  const f = v < 30 ? south : north;
  if (
    Math.abs(u + (f === north ? 0.49 : 0)) > f.width / 2 ||
    v < Math.min(f.edge, f.end) ||
    v > Math.max(f.edge, f.end)
  )
    return null;
  return 0.17 + f.rise * Math.min(f.count, Math.abs(v - f.edge) / f.tread + 0.5);
}
