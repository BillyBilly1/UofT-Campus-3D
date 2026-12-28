// A shared recessed porch separates the 522 and 522A plate-glass
// windows. 524 is the narrow stair entrance at the north end.
// CBRE 522A brochure pp 1–4, 7. Rear follows T139480 and the coach yard.
import { fryMain, breadWing, breadKitchen, coachHouse } from './breadalbane-site.js';
export const soupEnds=[[1553.9,-135.65],fryMain[0]];
export const effiEnds=[[1554.065,-144.721],soupEnds[0]];
export const canteenNorth=[fryMain[0],fryMain[3],breadWing[3],breadKitchen[5],coachHouse[0],coachHouse[3]];
export const canteenSouth=[[1516.16,-135.83],[1528.6,-135.92],[1541.48,-135.63],soupEnds[0]];
export const effiSouth=[[1516.14,-144.91],[1521.12,-144.77],[1528.85,-145.03],[1535.32,-145.0],
  [1541.53,-144.73],effiEnds[0]];
export function jambPoint([a,b],x,depth){
  const r=b[0]-a[0],t=b[1]-a[1],w=Math.hypot(r,t);
  return [a[0]+(x*r-depth*t)/w,a[1]+(x*t+depth*r)/w];
}
function profile(ends,recess,rest){
  const ring=[ends[0]];
  for(const [left,right,d]of recess)ring.push(jambPoint(ends,left,0),jambPoint(ends,left,d),
    jambPoint(ends,right,d),jambPoint(ends,right,0));
  return [...ring,ends[1],...rest];
}
export const shared522=[2.606,5.449,1.126],stairs524=[7.995,9.019,.586];
export const show518=[1.856,3.697,.539],stairs518=[7.616,8.757,.877];
export const canteenEnvelope=profile(soupEnds,[shared522,stairs524],
  [...canteenNorth.slice(1),...canteenSouth.slice(0,-1)]);
export const cycleEnvelope=profile(effiEnds,[show518,stairs518],
  [...canteenSouth.slice(0,-1).reverse(),...effiSouth.slice(0,-1)]);
