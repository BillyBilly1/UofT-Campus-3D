// Ground-level west entrance on James Street. Leasing plan level 2,
// B014 / 2101 and the paired drums at n773005490, corroborated in
// #184 from 1446 to 1455 seconds. The plan gives relative dimensions.
// The OSM node and the ends of the arcaded walls set the local datum.
export const fasciaX=1488.687,centreY=-1302.002,drumX=fasciaX+.691;
export const drumOffset=2.009,drumRadius=1.064;
export const jamb=.906, sideHinge=4.333;
export const accessible=3.691;
export function patioBlock(x,y,z){
  if(x<fasciaX-1.548||x>drumX+1.738||z< -1.62||z>3.461)return false;
  const s=Math.abs(y-centreY),u=x-fasciaX;
  if(s>4.992)return false;
  const n=Math.abs(s-drumOffset);
  if(Math.hypot(x-drumX,n)<drumRadius+.328)return true;
  if(u<.391&&u> -1.331){
    if(s<jamb-.409)return false;
    if(s>3.477&&s<sideHinge-.437)return false;
    return true;
  }
  if(u<.582&&u>-.414&&s>sideHinge-.363)return true;
  return false;
}
