// Axes point out toward the public footway. Same datum for the risers,
// navigation raster and player. The entrance doors themselves stay shut.
export const conservatory = {
  x: 748.72,
  y: 601.21,
  width: 4.46,
  n: 7,
  run: 0.365,
  rise: 0.155,
  landing: 1.23,
  recess: 1.15,
};
export const queensPark = {
  x: 914.47,
  y: 531.61,
  width: 10.8,
  n: 5,
  run: 0.406,
  rise: 0.15,
  landing: 1.67,
  recess: 0.61,
};
export const threshold = (f) => 0.175 + f.n * f.rise;

export function bloorSteps(x, y) {
  if (x < 745 || x > 920 || y < 525 || y > 606) return null;
  const f = x < 752 ? conservatory : queensPark;
  const out = f === conservatory ? y - f.y : x - f.x;
  const side = f === conservatory ? x - f.x : y - f.y;
  const s = (f.landing + f.n * f.run - out) / f.run;
  if (Math.abs(side) > f.width / 2 || out < -f.recess || s < 0) return null;
  return 0.175 + f.rise * Math.min(f.n, s + 0.5);
}
