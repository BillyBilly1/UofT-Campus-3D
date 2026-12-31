// Toronto Lane Edge 43095 and the 2025 orthophoto. The narrow east leg
// opens into the north court. Keep both surveyed edges at the actual turn,
// including the inset beside the row of garages and the garden at the NE.
export const mews = [
  { side: -1, mouth: [62.801, 67.003], lane: [62.93, 66.22], rear: 195.66 },
  { side:  1, mouth: [62.432, 66.934], lane: [62.66, 67.45], rear: 216.19 },
  { side:  1, mouth: [91.374, 94.162], lane: [91.405, 94.163], rear: 215.68 },
].map(q => ({ ...q, left: Math.min(q.lane[0], q.mouth[0]) - .86, right: Math.max(q.lane[1], q.mouth[1]) + .86 }));
export const lanes=[
  [mews[0].lane[0],158.36,mews[0].lane[1],mews[0].rear],
  [mews[1].lane[0],mews[1].rear,mews[1].lane[1],251.24],
];
// Stations occur on either side. Never slide one kerb to the nearest
// vertex of the opposite side.
function interpolate(points,t){
  const i=Math.max(1,points.findIndex(([q])=>q>=t));
  const [a,u]=points[i-1],[b,v]=points[i];
  return u+(v-u)*(t-a)/(b-a);
}
function paired(a,b,t){
  const grid=[...new Set([...a,...b].map(p=>p[0]).filter(u=>u<=t))].sort((a,b)=>a-b);
  return grid.map(q=>[q,interpolate(a,q),interpolate(b,q)]);
}
const [west,east]=mews[2].lane,north=249.9942;
const outer=[94.20026,255.91562];
export const eastLeg=paired(
  [[mews[2].rear,west],[225.02322,91.4778],[234.29203,91.54987],[north,91.67174]],
  [[mews[2].rear,east],[222.99956,94.16447],[224.7881,94.17521],[228.33957,94.19632],
    [233.48752,94.13654],[246.64657,94.49614],[outer[1],outer[0]]],north);
const [,innerX,outerX]=eastLeg.at(-1);
export const acrossCourt=paired(
  [[62.66,251.24],[67.45,251.24],[68.5425,250.87389],[75.49824,250.77261],[80.81629,250.51662],[innerX,north]],
  [[62.66,256.127],[67.45,256.127],[68.11705,255.81276],[80.6149,255.86233],outer],innerX);
export const elbow=[[innerX,north],[outerX,north],outer,[innerX,acrossCourt.at(-1)[2]]];
export function mewsFootprints(){
  const court=[...acrossCourt.map(([x,y])=>[x,y]),...eastLeg.slice(0,-1).reverse().map(([y,x])=>[x,y]),
    ...eastLeg.map(([y,,x])=>[x,y]),outer,...acrossCourt.slice().reverse().map(([x,,y])=>[x,y])];
  return [...lanes.map(([a,b,c,d])=>[[a,b],[c,b],[c,d],[a,d]]),court];
}
// Patrol between the real edges and through the inner bend, without
// treating the broad yard as a constant-width eastbound carriageway.
export const mewsPath=[
  [65.055,212.83,2.395],[65.055,253.68,2.395],
  ...acrossCourt.slice(1,-1).map(([x,s,n])=>[x,(s+n)/2,(n-s)/2]),
  [89.9,253.02,2.72],[91.076,252.79,2.475],[92.084,252.134,2.15],[92.72,251.144,1.69],
  ...eastLeg.slice().reverse().map(([y,l,r])=>[(l+r)/2,y,(r-l)/2]),[92.768,212.39,1.394],
];
