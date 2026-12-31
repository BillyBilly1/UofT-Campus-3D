// Fronts in campus metres. u runs to the right as seen from outside,
// v toward the building. The mesh, surface and route mask share these flights.
function flight(x, y, dx, dy, width, edge, run, rise, count, end) {
  const length = Math.hypot(dx, dy);
  return { x, y, c: dx / length, s: dy / length, width, edge, run, rise, count, end };
}

export const simcoe = flight(559.10, -158.945, -7.64, 8.39, 6.52, -2.99, 0.33, 0.155, 6, 0.38);
export const knoxEast = flight(543.215, -90.55, -0.16, 8.83, 5.18, -2.70, 0.312, 0.149, 7, 0.31);
export const approach = flight(482.146, -91.11, 0.2, -11.45, 3.78, -9.82, 0.408, 0.139, 7, -1.23);
export const knoxWest = {
  ...flight(482.146, -91.11, 0.2, -11.45, 3.78, -1.23, 0.366, 0.136, 2, 0.48),
  base: 0.17 + approach.rise * approach.count,
};
export const alumni = flight(544.485, -19.065, -0.03, 18.27, 9.32, -4.51, 0.371, 0.132, 4, 0.29);
export const landing = (f) => (f.base ?? 0.17) + f.rise * f.count;

function level(f, x, y) {
  const u = (x - f.x) * f.c + (y - f.y) * f.s;
  const v = (y - f.y) * f.c - (x - f.x) * f.s;
  // The 19 mm nosing of the lowest Prichard tread falls between
  // terrain samples. Outside it retain Erindale's pavers, the two
  // borders of the sloping public path and the lawn at the south end.
  // The outer planters and their existing collision volumes stay intact.
  if(f===alumni && Math.abs(u)<4.03 && v>=f.edge-.106 && v<f.edge){
    if(v>=f.edge-.019)return .17+f.rise*(.5+(v-f.edge)/f.run);
    if(y>=-18.0608)return .147;
    const lower=-20.25-(x-547.17)*1.83/12.09;
    const upper=-18.13-(x-547.49)*1.64/10.78;
    if(y>=lower&&y<=upper)return .166;
    return y>=lower-.1127&&y<=upper+.1127?.151:.095;
  }
  if (Math.abs(u) > f.width / 2 || v < f.edge || v > f.end) return null;
  return (f.base ?? 0.17) + f.rise * Math.min(f.count, (v - f.edge) / f.run + 0.5);
}

export function circleWestSteps(x, y) {
  if (x < 471 || x > 565 || y < -163 || y > -13) return null;
  if (y < -151) return level(simcoe, x, y);
  if (y > -24) return level(alumni, x, y);
  if (y < -94 || y > -87) return null;
  return x < 500 ? level(knoxWest, x, y) ?? level(approach, x, y) : level(knoxEast, x, y);
}
