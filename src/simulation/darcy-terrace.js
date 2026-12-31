// The north side of D’Arcy above the former Chinatown collision raster.
// Campus-frame coordinates projected from the original context rings.
// The replaced 106 site is intentionally absent. There is only one shell
// for each of 101 Huron and 102, 84–100 D’Arcy, still in Chinatown.
const row = [
  [358.0, -828.81],
  [356.6, -828.86],
  [356.83, -836.86],
  [356.89, -838.92],
  [356.96, -841.42],
  [367.56, -841.09],
  [367.52, -839.42],
  [369.25, -839.36],
  [369.29, -841.05],
  [374.85, -840.88],
  [374.79, -838.92],
  [376.5, -838.86],
  [376.57, -841.27],
  [382.28, -841.1],
  [382.23, -839.33],
  [384.16, -839.27],
  [384.2, -840.85],
  [389.69, -840.68],
  [389.66, -839.44],
  [389.87, -839.44],
  [391.31, -839.39],
  [391.37, -841.27],
  [396.75, -841.11],
  [396.95, -841.1],
  [397.01, -843.11],
  [402.09, -842.96],
  [402.04, -841.11],
  [402.42, -841.1],
  [402.38, -839.48],
  [402.3, -836.72],
  [401.88, -822.21],
  [401.88, -822.09],
  [401.77, -818.28],
  [399.98, -818.34],
  [399.92, -816.6],
  [399.16, -816.63],
  [399.13, -815.71],
  [397.72, -815.75],
  [397.74, -816.52],
  [397.11, -816.54],
  [397.16, -818.42],
  [396.73, -818.43],
  [396.87, -822.32],
  [392.75, -822.45],
  [392.96, -829.51],
  [390.81, -829.57],
  [390.76, -828.04],
  [390.58, -821.67],
  [382.78, -821.91],
  [382.97, -828.69],
  [383.0, -829.59],
  [382.08, -829.62],
  [382.05, -828.51],
  [381.86, -821.76],
  [377.91, -821.88],
  [378.11, -829.04],
  [378.13, -829.52],
  [375.93, -829.58],
  [375.9, -828.57],
  [375.71, -821.91],
  [371.84, -822.02],
  [371.81, -820.8],
  [371.65, -815.22],
  [367.53, -815.35],
  [367.71, -821.64],
  [367.71, -821.93],
  [367.94, -829.59],
  [365.76, -829.65],
  [365.56, -822.35],
  [364.41, -822.38],
  [364.35, -820.46],
  [364.23, -816.37],
  [361.48, -816.46],
  [361.54, -818.52],
  [359.09, -818.59],
  [359.2, -822.51],
  [357.82, -822.55],
];
const back102 = [
  [356.47, -840.93],
  [356.36, -831.46],
  [355.96, -831.47],
  [355.84, -821.03],
  [348.94, -821.12],
  [349.06, -831.51],
  [348.55, -831.52],
  [348.67, -841.04],
];
const huron = [
  [317.9, -832.68],
  [317.97, -836.5],
  [333.07, -836.19],
  [332.6, -810.83],
  [317.37, -811.14],
  [317.61, -823.68],
  [321.75, -823.59],
  [321.92, -832.6],
];
// Station of the garden doors along each kitchen projection.
// Rear openings are interpretations within the measured wall breaks.
export const gardenDoors = new Map([
  [32, [0.902]],
  [42, [3.047]],
  [47, [1.148, 6.63]],
  [53, [1.016]],
  [59, [0.789]],
  [62, [1.059]],
  [71, [0.904]],
  [73, [1.608]],
]);
const station = (i, s, d = 0) => {
  const [x, y] = row[i],
    [u, v] = row[i + 1],
    l = Math.hypot(u - x, v - y);
  return [x + ((u - x) * s - (v - y) * d) / l, y + ((v - y) * s + (u - x) * d) / l];
};
// Clip the existing walls where the 16/m walkable raster ends.
// Fill recesses only as far as the physical stiles and exposed pull.
function trim(ring) {
  let a = ring.at(-1);
  const poly = [],
    y = -836.089;
  for (const b of ring) {
    if (a[1] > y !== b[1] > y) poly.push([a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]), y]);
    if (b[1] >= y) poly.push(b);
    a = b;
  }
  return poly;
}
export const darcyWalls = [trim(huron), trim(back102)];
const outer = [];
for (const [i, p] of row.entries()) {
  outer.push(p);
  for (const s of gardenDoors.get(i) ?? []) {
    outer.push(
      station(i, s - 0.531),
      station(i, s - 0.531, 0.318),
      station(i, s + 0.531, 0.318),
      station(i, s + 0.531),
    );
    darcyWalls.push([
      station(i, s + 0.388, 0.255),
      station(i, s + 0.431, 0.255),
      station(i, s + 0.431, 0.322),
      station(i, s + 0.388, 0.322),
    ]);
  }
}
darcyWalls.push(trim(outer));
// Paired veranda visible in the exterior listing for 88. Preserve the
// two nominal axes and the paving underneath the independent flights.
export const porchRise = 0.151,
  porchLanding = 0.903,
  porchTread = 0.286,
  porchTop = 0.136 + 6 * porchRise;
export const porchAxes = [
  [16, 0.8125],
  [21, 0.1855],
].map(([i, u]) => {
  const [x, y] = row[i],
    [a, b] = row[i + 1],
    w = Math.hypot(x - a, y - b);
  const [X, Y] = station(i, u * w);
  return { i, x: X, y: Y, c: (a - x) / w, s: (b - y) / w };
});
export function porchHeight(x, y) {
  for (const { x: u, y: v, c, s } of porchAxes) {
    const out = (x - u) * s - (y - v) * c;
    const side = (x - u) * c + (y - v) * s;
    if (Math.abs(side) > 0.832 || out > porchLanding + 5 * porchTread || out < -2.359) continue;
    return porchTop - Math.max(0, Math.ceil((out - porchLanding) / porchTread)) * porchRise;
  }
}
