// One Address 10513446, inside the cream tiled row, no sidewalk
// encroachment. Recess, rise and run are estimates from April 2026.
const w=Math.hypot(.06,11.6),u=-.06/w,v=-11.6/w;
export const officeAxis=w*(5.41+3.10)/(5.41+6.2);
export const officeDoor=1.587;
export const officeSteps=[[.023,.316],[.306,.471],[.589,.626]];
export function officeHeight(x,y){
  if(x<167.65||x>169.49||y< -623.11||y> -620.71)return;
  const s=(x-167.81)*u+(y+613.47)*v;
  if(Math.abs(s-officeAxis)>.921)return;
  const depth=(y+613.47)*u-(x-167.81)*v;
  if(depth>officeDoor+.164)return;
  for(let j=officeSteps.length-1;j>=0;j--)
    if(depth>=officeSteps[j][0])return officeSteps[j][1];
}
