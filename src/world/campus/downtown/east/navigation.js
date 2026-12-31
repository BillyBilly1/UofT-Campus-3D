// Query the support level reached in the last simulation substep. This
// lets the same XY point represent pavement, a bridge and the upper park.
export const within=(x,y,l,b,r,t,d=0)=>x>=l-d&&x<=r+d&&y>=b-d&&y<=t+d;
export const ring=([l,b,r,t])=>[[l,b],[r,b],[r,t],[l,t]];
export function inside(x,y,p){
  let hit=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
    const [a,b]=p[i], [u,w]=p[j];
    if((b>y)!==(w>y)&&x<(u-a)*(y-b)/(w-b)+a)hit=!hit;
  }
  return hit;
}
export function along(x,y,[ax,ay],[bx,by]) {
  const u=bx-ax,w=by-ay,d=Math.hypot(u,w);
  return [((x-ax)*u+(y-ay)*w)/d,((y-ay)*u-(x-ax)*w)/d,d];
}
export function beside(x,y,a,b,r,s=0){
  const [t,w,n]=along(x,y,a,b);
  return t>=-s&&t<=n+s&&Math.abs(w)<r;
}
export function closeTo(x,y,p,r,closed=true) {
  for(let i=0;i<p.length-(closed?0:1);i++)if(beside(x,y,p[i],p[(i+1)%p.length],r,r))return true;
  return false;
}
export function tread(x,y,[a,b,width,count,z,Z],epsilon=0) {
  if(!within(x,y,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),width*.5+epsilon))return;
  const [d,w,n]=along(x,y,a,b);
  if(d<-.006||d>n+.006||Math.abs(w)>width*.5+epsilon)return;
  const i=d<=.0001?0:Math.max(1,Math.min(count,Math.ceil(d/n*count)));
  return [z+(Z-z)*i/count,Math.abs(w),width*.5];
}
export function onFlight(x,y,stair,previous) {
  const p=tread(x,y,stair);
  if(!p)return;
  const [z,w,h]=p;
  if(w>h-.052)return;
  // A flat pavement remains under the high end of each outdoor stair.
  if(stair[4]<0 || Math.abs(z-(previous??.215))<.62)return z;
}
export function flightBlock(x,y,stair,previous) {
  const p=tread(x,y,stair,.158);
  if(!p)return false;
  const [z,w,h]=p, old=previous??.215;
  if(stair[4]>=0&&z-old>2.53)return false;
  if(w>h-.264)return true;
  return z-old>.49;
}
