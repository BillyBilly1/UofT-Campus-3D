// Centre line follows the north bank of the 44 Walmer fountain. Each
// length goes through the same path and obstacle tests as a straight walk.
export const flowerRoute = [
  [-21.815,954.39],[-20.53,954.403],[-20.58,957.42],[-19.46,959.63],
  [-17.81,960.826],[-14.64,960.977],[-11.01,959.62],[-6.56,956.73],[-3.31,953.63],[-.999,953.43]
];

// Bisect adjacent centre lines so the drawn edges and the support
// footprint meet on one common mitre, including the turn at the door.
export const pathLevel=.188, pathHalfWidth=.848;
const sides=flowerRoute.slice(1).map(([x,y],i)=>{
  const [x0,y0]=flowerRoute[i],dx=x-x0,dy=y-y0,len=Math.hypot(dx,dy);
  return [-dy/len,dx/len];
});
export const routeEdges=flowerRoute.map(([x,y],i)=>{
  const [u,v]=sides[i-1]||sides[i],[a,b]=sides[i]||sides[i-1];
  const scale=1/(1+u*a+v*b);
  return d=>[x+(u+a)*scale*d,y+(v+b)*scale*d];
});
const shapes=routeEdges.slice(1).map((end,i)=>{
  const start=routeEdges[i],w=pathHalfWidth;
  return [start(-w),end(-w),end(w),start(w)];
});
export function onFlowerWalk(x,y){
  if(x< -22||x>0||y<952||y>962)return false;
  for(const p of shapes){
    let inside=true;
    for(let j=0;j<4;j++){
      const a=p[j],b=p[(j+1)%4];
      if((x-a[0])*(b[1]-a[1])-(y-a[1])*(b[0]-a[0])>1e-7){inside=false;break;}
    }
    if(inside)return true;
  }
  return false;
}
