// City of Toronto Edge of Road 43601, TCL 30074127. The approach
// joins the College service lane at y = -439 on the 1 cm survey grid.
// Keep the measured skew of the blind end, and meet the yard at .137.
export const collegeLane = [
  [[82.92, -439], [85.04, -439], .129],
  [[82.921, -441], [85.055, -441], .137],
  [[82.92018, -442.87063], [85.06877, -442.87063], .137],
  [[82.93693, -448.60479], [85.11082, -448.60479], .137],
  [[83.00079, -470.46394], [85.1533, -470.55424], .137],
];
// Toronto 34900 and TCL 20006270. The 2025 ortho shows an unkerbed
// concrete entrance beneath CampusOne. Meet the existing Glasgow kerbs,
// fan west into the loading court, then follow its skewed north threshold.
export const glasgowApron = [
  [[224.39189,-456.09027],[229.69114,-455.93348],.137],
  [[224.48977,-464.274],[229.97555,-464.274],.137],
  [[224.58821,-472.5],[230.25633,-472.5],.137],
  [[224.61831,-474.962],[230.34032,-474.962],.068],
  [[225.21,-475.68],[230.43,-475.68],.047],
  [[226.08,-476.55],[230.57,-476.55],.017],
  [[226.33,-477.06],[230.63,-477.06],.002],
];
function strips(rows,apron) {
  return rows.slice(1).map(([a,b,z],i) => {
    const [d,c,w] = rows[i], ring = [a,b,c,d];
    return {ring,apron,heights:[z,z,w,w],
      l:Math.min(a[0],d[0]), r:Math.max(b[0],c[0]),
      b:Math.min(a[1],b[1]), t:Math.max(d[1],c[1])};
  });
}
export const collegeBays=[...strips(collegeLane,false),...strips(glasgowApron,true)];
export function collegeLaneGrade(x,y) {
  if(y> -439 || y< -477.06 || x<82.91 || x>230.63 || (x>85.16 && x<224.39))return;
  for (const bay of collegeBays) {
    if (x < bay.l || x > bay.r || y < bay.b || y > bay.t) continue;
    if (bay.ring.every(([a,b],i) => {
      const [u,v]=bay.ring[(i+1)%4];
      return (u-a)*(y-b) >= (v-b)*(x-a);
    })) return bay.heights[0] + (bay.heights[2]-bay.heights[0]) * (y-bay.b)/(bay.t-bay.b);
  }
}
