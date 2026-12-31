// Site 2499 · main tower, return at Elm and the Elizabeth entrance.
// Bridge projections are deliberately absent from this ground contour.
export const publicDoor=[[1229.268,-747.692],[1227.364,-757.742]];
const [[x,y],[u,v]]=publicDoor, w=Math.hypot(x-u,y-v);
const dx=(u-x)/w,dy=(v-y)/w;
function loc(a,d){return [x+a*dx-d*dy,y+a*dy+d*dx]}
export const patientPlan=[
  [1227.536,-796.148],[1259.393,-797.119],[1259.286,-773.35],[1256.98,-773.36],
  [1256.426,-725.11],[1226.632,-725.246],[1229.616,-745.858],publicDoor[0],
  loc(.939,0),loc(.939,-1.248),loc(1.286,-1.248),loc(1.286,1.419),
  loc(8.822,1.419),loc(8.822,-1.248),loc(9.174,-1.248),loc(9.174,0),publicDoor[1]
];
export function patientFloor(X,Y){
  const a=(X-x)*dx+(Y-y)*dy,d=-(X-x)*dy+(Y-y)*dx;
  if(a>.75&&a<9.26&&d> -2.254&&d<1.68)return .225;
}
export function patientObstacle(X,Y){
  if(X<1189.36 || X>1233 || Y< -760||Y> -738.77)return false;
  const a=(X-x)*dx+(Y-y)*dy,d=-(X-x)*dy+(Y-y)*dx;
  if((a-8.455)**2+(d+.345)**2<.124)return true;
  return false;
}
