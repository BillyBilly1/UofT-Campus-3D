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
  width: 20.48,
  n: 5,
  run: 0.406,
  rise: 0.15,
  landing: 1.67,
  recess: 0.61,
};
export const threshold = (f) => 0.175 + f.n * f.rise;

// Nine risers, including the deep intermediate tread. Heights at tread
// centres match the granite. Ease over the nosing for first-person motion.
export const redeemer = {
  x: 961.08, y: 646.17, half: 5.673, base: .188, rise: .16,
  treads: [-5.982,-5.628,-5.274,-4.92,-4.566,-3.494,-3.14,-2.786,-2.432]
};
// The porch at 417 is at the eastern end of the elevated dining room.
// Use the same section in the geometry and in the walkable-ground raster.
export const woojooSteps={x:50.959,lip:618.705,n:6,base:.176,rise:.154,run:.309};
export function bloorSteps(x, y) {
  if(x>42.64 && x<52.207 && y>=616.074 && y<618.973){
    const f=woojooSteps;
    if(Math.abs(x-f.x)>.857)return x<49.644&&y<618.731?.237:f.base;
    let level=f.base;
    for(let i=0;i<f.n;i++)level+=f.rise*Math.min(1,Math.max(0,(f.lip-y-i*f.run+.092)/.184));
    return level;
  }
  if (y > 639.926 && y <= redeemer.y && Math.abs(x - redeemer.x) <= redeemer.half) {
    const u = y - redeemer.y;
    let level = redeemer.base;
    for (const lip of redeemer.treads) {
      if (u < lip - .11) break;
      level += redeemer.rise * Math.min(1, (u - lip + .11) / .22);
    }
    return level;
  }
  if (x < 745 || x > 920 || y < 521 || y > 606) return null;
  const f = x < 752 ? conservatory : queensPark;
  const out = f === conservatory ? y - f.y : x - f.x;
  const side = f === conservatory ? x - f.x : y - f.y;
  const s = (f.landing + f.n * f.run - out) / f.run;
  if (Math.abs(side) > f.width / 2 || out < -f.recess) return null;
  // Bridge the last raster cell on the apron. It straddles the first
  // riser and otherwise falls back to the grass elevation at its edge.
  if (s < 0) return f === queensPark && s > -0.6 ? 0.175 : null;
  return 0.175 + f.rise * Math.min(f.n, s + 0.5);
}
