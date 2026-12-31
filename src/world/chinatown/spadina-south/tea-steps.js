// OID 141462, side 0, in the Chinatown survey frame. Local u runs from
// left to right and d increases into the shop. Shared with the stone mesh.
const length = Math.hypot(0.34, 14.57);
const south = -14.57 / length,
  west = -0.34 / length;
export const teaEntry = {
  jamb: 0.38,
  farJamb: 1.488,
  left: 0.019,
  right: length * 0.26 - 0.01,
  count: 4,
  first: -1.348,
  run: 0.267,
  lip: 0.051,
  tread: 0.296,
  rise: 0.151,
  noseDepth: 0.143,
  noseRise: 0.029,
};
export function teaHeight(x, y) {
  // The rest of this street's footway stays at its normal grade.
  if (x < 21.39 || x > 23.61 || y < -191.76 || y > -187.81) return undefined;
  const dx = x - 22.89,
    dy = y + 187.9;
  const u = west * dx + south * dy,
    d = west * dy - south * dx;
  const s = teaEntry;
  if (u < s.left || u > s.right || d < s.first || d > 0.635) return undefined;
  if (d > 0.39 && (u < s.jamb || u > s.farJamb)) return undefined;
  const step = Math.min(s.count - 1, Math.floor((d - s.first) / s.run));
  const nose = d - s.first - step * s.run;
  return s.tread + step * s.rise + (nose < s.noseDepth ? s.noseRise : 0);
}
