// Walton St north wall. x runs east to west. Stop at the shut doors,
// allowing a real inset behind the folded precast frame.
export const building=[[1261.565,-772.318],[1286.145,-772.138],[1285.839,-730.236],[1261.26,-730.416]];
export const entry=[1.307,4.355,.467];
const [[x,y],[u,v]]=building.slice(2);
const length=Math.hypot(u-x,v-y),dx=(u-x)/length,dy=(v-y)/length;
const wall=(a,d=0)=>[x+dx*a-dy*d,y+dy*a+dx*d];
const [l,r,back]=entry;
const end=Math.hypot(building[2][0]-building[1][0],building[2][1]-building[1][1]);
export const plantPlan=[wall(length+.095,end+.095),wall(-.095,end+.095),
  wall(-.095,-.084),wall(l,-.084),wall(l,back),wall(r,back),wall(r,-.084),wall(length+.094,-.084),
  wall(length+.094,21.205),wall(length+1.32,21.205),wall(length+1.32,24.615),wall(length+.094,24.615)];
export const plantLanding=(X,Y)=>{
  const a=(X-x)*dx+(Y-y)*dy,d=(Y-y)*dx-(X-x)*dy;
  if(a>l&&a<r&&d>-.057&&d<back+.01)return .227;
};
