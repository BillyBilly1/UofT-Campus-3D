// Each run is measured from its wall into the street. The local
// right vector follows the window axis on each surveyed elevation.
function flight(x,y,dx,dy,w,apron,n,step,run,land) {
  const d=Math.hypot(dx,dy);
  return {x,y,c:dx/d,s:dy/d,w,apron,n,step,run,land,length:land+n*run,top:apron+n*step};
}
export const gageNorth=flight(377.215,-413.29,-17.57,.18,1.316,.13,6,.15,.29,.935);
export const gageEast=flight(385.885,-424.935,.23,23.11,1.497,.095,6,.156,.28,.97);
export const fellows=flight(353.125,-412.93,-21.39,-.06,1.863,.13,7,.161,.271,1.016);
export const ross=flight(386.97,-444.74,0,1,1.129,-.05,6,.156,.276,.554);
const flights=[gageNorth,gageEast,fellows,ross];
export function gageLanding(x,y) {
  if(x<349||x>391||y< -447||y> -409)return;
  for(const f of flights) {
    const u=(x-f.x)*f.c+(y-f.y)*f.s,t=(x-f.x)*f.s-(y-f.y)*f.c;
    if(Math.abs(u)>f.w+.105||t<-.376||t>f.length)continue;
    if(Math.abs(u)>f.w-.219||t<-.046||f===gageNorth&&t<1.21&&Math.abs(u)>.877)return -1;
    // The Oddfellows stair is wider than the 3.226 m door. Its
    // projecting flight ends at the brick reveals on each side.
    if(f===fellows && t<.24 && t*t+Math.max(0,1.613-Math.abs(u))**2<.24**2)return -1;
    return f.apron+f.step*Math.min(f.n,1+Math.floor((f.length-t)/f.run));
  }
}
