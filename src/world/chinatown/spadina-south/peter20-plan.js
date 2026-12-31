// City of Toronto 2025 Massing / One Address. Chinatown local coordinates,
// translated from the shared Campus survey by (-152.17, +961.01). The
// shopfront is splayed at 373. Upper turn follows the entrance.
export const panCorner = [233.484, -501.059];
// prettier-ignore
export const peterLots = [
 [137084,11.903,[[242.228,-501.17],[234.6189,-501.0734],[233.4695,-502.1939],[233.212,-522.383],[233.28,-522.384],[241.956,-522.494],[241.993,-519.641],[242.27,-519.645],[241.999,-519.186]]],
 [137049,10.249,[[233.31,-522.619],[233.357,-528.92],[242.427,-528.853],[242.38,-522.552],[233.362,-522.619]]],
 [137023,9.406,[[233.616,-538.38],[233.547,-568.425],[255.65,-568.475],[255.691,-550.874],[254.732,-550.872],[254.757,-539.824],[252.724,-539.819],[252.728,-538.423]]],
 // Replacement on the former construction site. ADDRESS_POINT_ID, as
 // there is no corresponding footprint yet in the municipal massing.
 [10486300,11.762,[[252.535,-501.164],[242.262,-501.171],[242.478,-529.876],[252.416,-529.903]]]
];
export const peterDoors = {};
for (const [no, index, k, u, d, w] of [
  ['369A', 3, 0, 1.739, 1.236, 1.118],
  ['369', 3, 0, 5.267, 0.322, 1.145],
  ['371', 0, 0, 3.463, 0.788, 1.057],
  ['373', 0, 1, 0.8026, 0.292, 1.039],
  ['145', 1, 0, 1.382, 0.442, 1.172],
  ['137', 2, 0, 5.063, 0.659, 1.128],
  ['129', 2, 0, 23.725, 0.476, 1.895],
]) {
  const [id, , p] = peterLots[index],
    [l, b] = p[k],
    [r, t] = p[k + 1];
  const len = Math.hypot(r - l, t - b),
    c = (r - l) / len,
    s = (t - b) / len;
  const ax = l + c * u,
    ay = b + s * u;
  peterDoors[no] = {
    id,
    no,
    k,
    c,
    s,
    u,
    d,
    w,
    ax,
    ay,
    x: ax - s * d,
    y: ay + c * d,
    n: 0,
    rise: 0,
    tread: 0,
    pad: 0,
    z: 0.152,
    run: 0,
    half: w * 0.5 + 0.11,
  };
}
const intake = peterDoors[129];
Object.assign(intake, { z: 0.304, n: 1, rise: 0.159, tread: 0.29, run: 1.399, pad: 1.399, half: 3.86 });
export function peterHeight(x, y) {
  if (x < 232 || x > 234.32 || y < -566.3 || y > -558.05) return 0;
  const { ax, ay, c, s, d, z, half, run } = intake;
  const u = (x - ax) * c + (y - ay) * s,
    a = (y - ay) * c - (x - ax) * s;
  return Math.abs(u) < half + 0.001 && a >= -run - 0.001 && a <= d + 0.05 ? z : 0;
}
