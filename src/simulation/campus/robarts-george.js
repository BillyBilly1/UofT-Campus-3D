// The steps, approach grade and baked walk mask all use the same nosings.
// Local +x is right as viewed from the street, +y into the building.
export const matthewsFlight = {
  x: 480.07,
  y: 265.38,
  c: 0,
  s: -1,
  width: 3.08,
  edge: -3.71,
  run: 0.325,
  rise: 0.157,
  count: 7,
  end: 1.61,
  base: 0.165,
};
export const chapelFlight = {
  x: 531.86,
  y: 255.78,
  c: 0,
  s: 1,
  width: 2.21,
  edge: -1.37,
  run: 0.295,
  rise: 0.142,
  count: 3,
  end: 0.32,
  base: 0.15,
};
export const missionsFlight = {
  x: 488.87,
  y: 315.18,
  c: 0,
  s: -1,
  width: 2.33,
  edge: -2.72,
  run: 0.315,
  rise: 0.162,
  count: 6,
  end: 0.38,
  base: 0.158,
};

export function georgeLevel(x, y) {
  if (x < 476 || x > 534 || y < 254 || y > 317) return null;
  const f = y > 310 ? missionsFlight : x > 530 ? chapelFlight : matthewsFlight;
  const v = (f.x - x) * f.s;
  if (Math.abs(y - f.y) > f.width / 2 || v < f.edge || v > f.end) return null;
  return f.base + f.rise * Math.min(f.count, (v - f.edge) / f.run + 0.5);
}
