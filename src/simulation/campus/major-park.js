// East of the Sleep Country wall, west of Major. World coordinates, metres.
// The two surveyed seating points constrain the north end of the garden.
// Edges and tree spacings are read from the DTAH obliques, not surveyed.
export const majorBounds={west:-91.527,east:-88.316,south:596.548,north:619.675,z:.189};
export const majorPosts=[612.318,615.632,619.321];
export const majorRacks=[596.971,597.827,598.683,599.539];
export const majorTrees=[[-89.447,603.365],[-89.09,609.259],[-90.248,618.726]];
export const majorSeats=[
  [-89.982,600.211,-89.246,602.634], // short timber
  [-90.325,612.875,-89.163,615.296], // carved granite
  [-89.887,615.862,-89.156,619.307]  // long slatted seat
];
export function bedEdge(y){
  if(y<602.742)return -90.113;
  if(y<603.534)return -90.113+1.279*(y-602.742)/.792;
  if(y<609.493)return -88.834;
  if(y<611.246)return -88.834-1.456*(y-609.493)/1.753;
  return -90.29;
}
export function majorLevel(x,y){
  const {west,east,south,north,z}=majorBounds;
  if(x<west||x>east||y<south||y>north)return null;
  if(y>600.136&&y<619.417&&x<bedEdge(y))return -1;
  for(const [a,b] of majorTrees)if((x-a)**2+(y-b)**2<.226**2)return -1;
  for(const [a,b,c,d] of majorSeats)if(x>a-.104&&x<c+.131&&y>b-.13&&y<d+.13)return -1;
  for(const u of majorPosts)if((x+88.961)**2+(y-u)**2<.231**2)return -1;
  for(const u of majorRacks)if(Math.abs(y-u)<.231&&Math.abs(x+89.586)<.481)return -1;
  return z;
}
