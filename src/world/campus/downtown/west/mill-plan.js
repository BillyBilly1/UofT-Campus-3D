// 14 McCaul Street. The GDB south edge is a half-metre inside the
// brick. At the other end the high return is within inches of #22.
const n=Math.hypot(1,.015112);
export const millOrigin=[698.545,-1395.245],millAxis=[-.015112/n,1/n];
const [x,y]=millOrigin,[a,b]=millAxis;
export const millPoint=(u,t)=>[x+a*u-b*t,y+b*u+a*t];
export const millLocal=(s,d)=>[a*(s-x)+b*(d-y),a*(d-y)-b*(s-x)];
export const southEnd=-.634,northEnd=33.212;
// The differential parapet heights and the fire wall just ahead of the
// fifth north pier are visible above the service lane.
export const millBays=[[-.096,3.414],[4.02,7.412],[8.129,11.616],[12.231,15.636],
  [16.246,19.621],[20.377,24.107],[24.749,28.389],[29.035,32.573]];
export const frontEntries=[
  {l:8.128,r:11.623,t:.102,back:.996},
  {l:17.792,r:19.62,t:.104,back:.684}
];
export const millLane=[[-.534,16.81],[33.201,16.635]];
export const millRearT=u=>16.81-.175*(u+.534)/33.735;
const mp=pts=>pts.map(p=>millPoint(...p)),rect=(a,b,c,d)=>mp([[a,b],[c,b],[c,d],[a,d]]);
const [gate,portal]=frontEntries;
export const millCap=mp([[southEnd,-.063],[northEnd,-.079],millLane[1],millLane[0]]);
export const millWalls=[
 mp([[southEnd,1.08],[northEnd,1.08],millLane[1],millLane[0]]),
 rect(southEnd,.028,gate.l,1.087),rect(gate.l,gate.back,gate.r,1.093),
 rect(gate.r,.029,portal.l,1.088),rect(portal.l,portal.back,portal.r,1.092),rect(portal.r,.009,northEnd,1.094),
 // Guard and the two folded grille leaves. The upper fire escape on
 // the lane does not fill its shadow with a ground obstruction.
 rect(8.131,.064,8.348,.954),rect(11.426,.062,11.659,.91),
 rect(17.793,.033,17.924,.668),rect(19.509,.019,19.641,.66),
 rect(32.903,-.321,33.191,.052),rect(33.185,.056,33.296,4.015),
 rect(-.839,3.409,-.543,3.803),rect(-.629,16.495,-.448,16.799),
 // Surveyed canopy has low surface bulbs and a projecting stone sill.
 rect(32.691,-.161,32.934,.116),rect(33.124,16.608,33.224,16.762),
 rect(9.723,.879,10.018,1.008),rect(18.535,.565,18.911,.688),
 ...[3.721,7.769,11.928,15.939,19.999,24.431,28.673]
  .map(u=>rect(u-.105,-.095,u+.106,.055)),
 rect(4.651,16.763,4.818,16.954),rect(23.602,16.65,23.764,16.897)
];
export const millChecks=[[8.611,11.167,.633],[18.233,19.164,.31]];
export function millGrade(x,y){
  if(x<696.99||x>698.96||y< -1387.499||y> -1375.45)return;
  const [u,t]=millLocal(x,y);
  for(const {l,r,back}of frontEntries)if(u>=l&&u<=r&&t>=-.418&&t<=back+.033)return .215;
}
