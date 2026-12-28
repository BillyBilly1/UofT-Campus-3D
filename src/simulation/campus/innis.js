// Keep the walk clear down the middle of the quad. The lamp standards,
// bike rings and picnic benches have independent footprints.
export const innisTables = [
  [497.897, 428.652],
  [496.558, 440.248],
  [499.914, 439.831],
];
export const innisStandards = [
  [500.194, 431.622, 3.696],
  [500.188, 437.581, 3.696],
  [502.004, 435.874, 0.934],
  [505.745, 435.871, 0.934],
];
export function innisGround(x, y) {
  if (x < 470 || x > 510 || y < 425 || y > 445) return null;
  if (x > 472.81 && x < 477.374 && Math.abs(y - 436.83) < 0.218) return -1;
  if (x > 472.239 && x < 472.71 && y > 431.137 && y < 432.904) return -1;
  if (x < 492.7) return null;
  for (const [u, t] of innisTables) if (Math.abs(x - u) < 1.033 && Math.abs(y - t) < 1.327) return -1;
  for (const [u, t] of innisStandards) if (Math.hypot(x - u, y - t) < 0.252) return -1;
  if ((x <= 500.565 && y > 426.433 && y < 442.434) || (x <= 509.194 && Math.abs(y - 434.383) < 1.124)) return 0.17;
  return null;
}
