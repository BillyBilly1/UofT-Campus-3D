// OID 141406. Tied to the survey party line with 276, then the stepped
// east wall at Beverley. Both porticoes are outside the collision hull.
export const storeOrigin=[483.007,-1441.628];
const length=Math.hypot(13.018,.019);
export const storeAxis=[13.018/length,.019/length];
export function storeAt(x,y){
  return [storeOrigin[0]+x*storeAxis[0]-y*storeAxis[1],
    storeOrigin[1]+x*storeAxis[1]+y*storeAxis[0]];
}
export const eastWall=[[13.018,0],[12.915,7.016],[12.097,7.003],
  [11.666,36.517],[9.177,36.482],[-.594,36.535]];
export const party=[.0183,1.556];
export const westDoor=[[1.607,0],[1.607,1.09],[3.338,1.09],[3.338,.355],[3.68,0]];
export const eastDoor=[[8.264,0],[8.264,1.253],[11.123,1.253],[11.123,0]];
const outer=[[0,0],...eastWall,party];
export const storeRoof=outer.map(p=>storeAt(...p));
export const sideA=[11.781,6.998],sideB=[11.465,36.508];
export const storeHull=[[0,0],...westDoor,...eastDoor,...eastWall.slice(0,2),sideA,sideB,...eastWall.slice(4),party].map(p=>storeAt(...p));
export const storeSolids=[storeHull];
export function storeGrade(x,y){
  if(x<484.59||x>494.22||y< -1441.713||y> -1440.322)return;
  const u=(x-storeOrigin[0])*storeAxis[0]+(y-storeOrigin[1])*storeAxis[1];
  const l=(y-storeOrigin[1])*storeAxis[0]-(x-storeOrigin[0])*storeAxis[1];
  if(l>=-.085&&((u>1.594&&u<3.692&&l<1.093)||(u>8.251&&u<11.136&&l<1.257)))
    return .239;
}
