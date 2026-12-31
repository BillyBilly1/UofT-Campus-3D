// Extensions to the western survey. Keep the open garden walk between
// the two Kensington homes. Door glazing is permanent. The terrain
// builder handles the small recessed porches and projecting bay cheeks
// directly from the mesh in tools/walkable.js.
import { bodyRadius } from '../barriers.js';
const r=bodyRadius;
const school=[
  [-368.78,231.683],[-368.78,272.433],[-365.34,272.433],[-365.34,280.59],[-349.18,280.12],
  [-349.18,272.524],[-345.238,268.833],[-320.233,268.833],[-316.3,272.511],[-316.3,280.326],
  [-299.35,280.998],[-299.35,272.484],[-296.863,272.484],[-296.863,264.411],[-295.957,264.411],
  [-295.957,257.268],[-296.863,257.268],[-296.863,231.727],[-316.827,231.727],[-316.827,227.169],
  [-329.041,227.169],[-329.041,226.071],[-336.487,226.071],[-336.487,227.169],[-349.492,227.169],[-349.492,231.683]
];
const ideal=[
  [-547.4,-406.2],[-569.8,-406.3],[-569.8,-410.1],[-569.8,-414.5],[-580.7,-414.5],
  [-580.8,-394.9],[-582,-395],[-582,-390.1],[-547.4,-389.9]
];
export const brunswickAdditions=[school,ideal];
function contains(x,y,poly){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const [a,b]=poly[j],[u,v]=poly[i],dx=u-a,dy=v-b;
    if((b>y)!==(v>y)&&x<a+dx*(y-b)/dy)inside=!inside;
    const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));
    if((x-a-t*dx)**2+(y-b-t*dy)**2<r*r)return true;
  }
  return inside;
}
// Positions on the actual canopy edges 10, 11 and 12 of 139624.
const columns=[
  [-125.984,-317.224,.411,.428],[-130.616,-317.224,.411,.428],
  [-125.782,-307.474,.318,.318],[-125.782,-312.918,.318,.318],
  [-130.818,-313.726,.318,.318],[-130.818,-308.282,.318,.318],
];
export function brunswickSolid(x,y){
  if(x> -123||x< -583||y< -416||y>354)return;
  if(y>225&&y<282&&x> -370&&x< -295){
    if(contains(x,y,school))return true;
  }else if(y> -416&&y< -389&&x< -546){
    if(contains(x,y,ideal))return true;
  }else if(y>338&&y<353&&x> -375&&x< -366){
    // The 2.7 m rise is outside the walkable approach to Bathurst.
    if(x> -374.28&&Math.abs(y-345.45)<6.941)return true;
  }else if(y> -318.03&&y< -303.312&&x> -131.65&&x< -124.96){
    for(const [a,b,w,h] of columns)
      if(Math.hypot(Math.max(0,Math.abs(x-a)-w),Math.max(0,Math.abs(y-b)-h))<r)return true;
    if(y> -304.039&&x> -131.34&&x< -125.26)return true;
    // Clear only the old 5.6 m by 13.6 m building projection. The
    // sheltered path remains open laterally between the six columns.
    if(y<= -304.039&&x> -131.37&&x< -125.23)return false;
  }
}
