// Cross-sections from the edge-of-road survey and the precise ends of
// the Yonge arms. Keep the slanted Victoria kerb, rather than closing
// Dundas Square at a constant X. All distances and elevations in metres.
import { rise } from './yonge-profile.js';
import { victoriaLine, victoriaHalf, victoriaZ } from '../../world/campus/streets/yonge/dundas.js';

function section(x,y,r,z,walk,h) {
  return { south:[x,y-r], north:[x,y+r], z, walk, h };
}
const [a,b]=victoriaLine.slice(1);
const west=y=>[a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1])-victoriaHalf,y];
export const collegeRows = [
  section(1353,-401.315,8.285,.174,4.04,.182),
  section(1376,-401.29,8.28,.201,2.91,.330),
  section(1432.6,-401.41,8.28,.201,2.91,.330),
  section(1451.76,-401.56304,6.78,.201,1.96,.330),
];
export const squareRows = [
  section(1658.21,-1058.27954,3.3,.201,1.96,.330),
  section(1666.60,-1058.25,4.75,.201,1.88,.318),
  section(1671,-1058.15,4.95,.201,1.88,.318),
  section(1673,-1058.19,5.51,.201,1.76,.303),
  section(1674.63,-1058.38,6.56,.201,1.68,.284),
  section(1675.84,-1058.58,8.16,.200,1.66,.258),
  {south:west(-1067.9),north:west(-1049.32),z:victoriaZ,walk:1.65,h:.251},
];
export const seamProfiles=[
  ['college-bay','College Street at Bay',collegeRows],
  ['dundas-square','Dundas Square at Victoria',squareRows],
];
// Return corners meet the same oblique line as the Victoria carriageway.
export function edgePoint(row,k,offset=0) {
  const [x,y] = k<0 ? row.south : row.north;
  return row===squareRows.at(-1) ? west(y+k*offset) : [x,y+k*offset];
}
// These are return lanes through the *side* of an existing arm. Match
// its changing crown at the lip and the older survey at the property line.
// Vertex order is the actual triangle order used by emitQuad.
const baxter = x => {
  const y=1214.2+.036*(x-1551.4)+3.05;
  return [x,y,rise(y)+.065+.017*Math.min(8,x-1593.4)];
};
const byLane=x=>[x,1222.04,rise(1222.04)+.201];
const queen=x=>[x,-1443.39+.004*(x-1586.05)-6.7,.199];
// Intersect the surveyed kerbs from yonge-returns/streets.js with
// the sloping lip and outer cut. A rounded endpoint left two nearly
// coincident lines and split the existing vertical kerb lengthwise.
function edge(x,y,u,t,lip,outer) {
  const slope=(u-x)/(t-y), k=lip(x+1)[1]-lip(x)[1];
  const h=(lip(x)[1]-y)/(1-slope*k);
  return [lip(x+slope*h),x+slope*(outer-y)];
}
const [bw,xw]=edge(1598.67,1221.79,1598.44,1243.18,baxter,1222.04);
const [be,xe]=edge(1602.58,1218.89,1602.33,1243.44,baxter,1222.04);
const [qw,uw]=edge(1683.25,-1452.54,1684.04,-1520.02,queen,-1452.8);
const [qe,ue]=edge(1690.25,-1452.51,1691.04,-1520.02,queen,-1452.8);
export const returnDrives = [
  [bw,baxter(1601.4),byLane(1601.4),byLane(xw)],
  [baxter(1601.4),be,byLane(xe),byLane(1601.4)],
  [[uw,-1452.8,.201],[ue,-1452.8,.201],qe,qw],
];
const entryTris=returnDrives.flatMap(([a,b,c,d])=>[[a,b,c],[a,c,d]]);
function drivewayLevel(x,y) {
  for(const [a,b,c] of entryTris) {
    const dx=x-a[0],dy=y-a[1],u=b[0]-a[0],v=b[1]-a[1],s=c[0]-a[0],t=c[1]-a[1];
    const det=u*t-v*s,l=(dx*t-dy*s)/det,r=(u*dy-v*dx)/det;
    // The 7 m Queen drive meets a 129 mm kerb. Avoid treating the
    // adjoining high slab as part of the lower lane at the cut.
    const margin=y<0?1e-6:.00005;
    if (l>=-margin && r>=-margin && l+r<1+margin) return a[2]+l*(b[2]-a[2])+r*(c[2]-a[2]);
  }
}
export function seamLevel(x,y) {
  if ((x>1598 && x<1603 && y>1218 && y<1223) ||
      (x>1683 && x<1691 && y< -1449 && y> -1453)) return drivewayLevel(x,y);
  const rows = x>=1352.9998 && x<=1451.7602 && y>-416 && y<-386 ? collegeRows :
    x>=1658.2098 && x<1678 && y>-1071 && y<-1046 ? squareRows : null;
  if (!rows) return;
  if (rows===squareRows && x>west(y)[0]+.0002) return;
  for (let i=1;i<rows.length;++i) {
    const a=rows[i-1], b=rows[i];
    if (x>b.south[0] && i<rows.length-1) continue;
    const t=Math.min(1,(x-a.south[0])/(b.south[0]-a.south[0]));
    const mix=(u,v)=>u+(v-u)*t;
    const offset=Math.max(mix(a.south[1],b.south[1])-y, y-mix(a.north[1],b.north[1]));
    if (offset<0) return mix(a.z,b.z);
    if (offset<=mix(a.walk,b.walk)) return mix(a.h,b.h);
    return;
  }
}
