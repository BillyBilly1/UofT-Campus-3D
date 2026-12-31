// 23 Henry. Stations run south, looking towards the three main doors.
export const henryDoor=[[606.867,-599.237],[607.021,-607.941]];
const [[x,y],[u,v]]=henryDoor;
export const run=Math.hypot(u-x,v-y),centre=run*.5;
const dx=(u-x)/run,dy=(v-y)/run;
export const tread=.305,landing=1.256,risers=7,rise=.148,first=-landing-tread*(risers-1);
export const bars=[-3.605,-1.111,1.111,3.605];
export function henryFloor(X,Y) {
  if(X<603||X>607.42||Y< -608.55||Y> -598.8)return;
  const a=(X-x)*dx+(Y-y)*dy-centre,d=(Y-y)*dx-(X-x)*dy;
  if(Math.abs(a)>3.847||d<first||d>.325)return;
  return .215+Math.min(risers,Math.floor((d-first)/tread)+1)*rise;
}
export function henryRail(X,Y) {
  if(X<603||X>607.42||Y< -608.55||Y> -598.8)return false;
  const a=(X-x)*dx+(Y-y)*dy-centre,d=(Y-y)*dx-(X-x)*dy;
  return d>=first-.19&&d< -landing+.436&&bars.some(b=>Math.abs(a-b)<.201);
}
