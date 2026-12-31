// #172, #176, #180 John and #29 Cayley Lane. The grade rises gently
// northwards in the return data, but each door must meet the public walk.
// Positive u points towards Stephanie, t towards the rear lane.
const d=Math.hypot(.00781,1);
export const loftOrigin=[581.163,-1370.857],loftAxis=[-.00781/d,1/d];
const [a,b]=loftAxis;
export const loftPoint=(u,t)=>[loftOrigin[0]+u*a-t*b,loftOrigin[1]+u*b+t*a];
export const toLoft=(x,y)=>[(x-loftOrigin[0])*a+(y-loftOrigin[1])*b,
  (y-loftOrigin[1])*a-(x-loftOrigin[0])*b];
export const joint=11.568,end=33.503,back=33.396;
export const bays180=[
  // Clear masonry spans from the 2018 east elevation, adjusted at the
  // two outer piers to the 2023 lidar returns.
  [12.601,14.454],[15.563,18.136],[19.156,21.744],
  [22.704,25.283],[26.327,28.959],[30.113,32.106],
];
export const loftShape=[
  [0,.325],[.674,.325],[.674,.862],[2.909,.862],[2.909,.325],
  [3.645,.325],[3.645,.101],[4.544,.101],[4.544,.77],[6.997,.77],[6.997,.101],
  [8.18,.101],[8.18,.211],[joint,.211],[joint,.073],
  [12.601,.073],[12.601,.882],[14.454,.882],[14.454,.073],
  [26.327,.073],[26.327,1.136],[28.959,1.136],[28.959,.073],
  [end,.073],[end,back],[0,back],
];
export const loftShell=loftShape.map(p=>loftPoint(...p));
export const loftCaps=[[[0,.316],[joint,.316],[joint,-.044],[end,-.044],
  [end,back],[0,back]].map(p=>loftPoint(...p))];
// Distinct pairs of fan decks flank the narrow northern slot, with
// survey returns to grade between decks. No infill across the alley.
export const condensers180=[
 [33.813,.581,18.266,21.984,[18.964,20.104,21.424]],
 [35.162,.857,18.993,21.871,[19.714,21.113]],
 [33.818,.587,22.596,25.594,[23.511,24.922]],
 [35.159,.831,22.563,25.629,[23.478,24.906]],
 [33.812,.582,26.386,29.133,[27.133,28.443]],
 [35.157,.832,26.414,29.124,[27.105,28.427]],
 [33.807,.573,29.72,32.188,[30.151,31.398]],
 [35.192,.851,29.858,32.791,[30.753,32.178]],
];
export const underRoof=[1.641,6.724,11.946,16.131];
const box=(u,t,a,b)=>[[u,t],[a,t],[a,b],[u,b]].map(p=>loftPoint(...p));
export const archJambs172=[.574,2.946];
export const loftSolids=[loftShell,
  ...archJambs172.map(u=>box(u-.197,.04,u+.194,.412)),
 ...condensers180.map(([u,w,l,r])=>box(u-w/2,l,u+w/2,r)),
 ...underRoof.map(t=>box(35.491,t-.102,35.695,t+.102))];

export const threshold180=[[.674,2.909,.325,.862],[4.544,6.997,.101,.77],
  [12.601,14.454,.073,.882],[26.327,28.959,.073,1.136]];
export function loftGrade(x,y) {
  if(x<579.6||x>581.23||y< -1371.03||y> -1337.312)return;
  const [u,t]=toLoft(x,y);
  for(let [l,r,d,q]of threshold180)if(u>=l&&u<=r&&t>=d&&t<=q)return .224;
}
