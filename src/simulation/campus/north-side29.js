// Coordinates of the two front gardens, in the tangent frames of the
// survey edges. u runs to the onlooker's right and d towards the road.
export const court310={x:-193.79,y:659.89,u:.09,v:10.47,length:6.976,width:Math.hypot(.09,10.47)};
export const court313={x:-168.05,y:678.74,u:.08,v:-5.22,length:6.922,width:Math.hypot(.08,5.22)};
export const lawnSeats=[[7.357,3.241],[8.517,3.054]];
export const gardenZ=.187,pathZ=.199;
export const stair313={x:1.172,half:.787,n:7,run:.302,rise:.16,landing:.831};
export const top313=pathZ+stair313.n*stair313.rise;
function local(x,y,r){
  const a=(x-r.x)/r.width,b=(y-r.y)/r.width;
  return [a*r.u+b*r.v,a*r.v-b*r.u];
}
export function northSideLevel(x,y){
  if(x>=-194&&x<=-186.49&&y>=659.82&&y<=670.54){
    const [u,d]=local(x,y,court310),k=Math.abs(u-court310.width*.5);
    if(d<.008||d>court310.length||u<.046||u>court310.width-.046)return null;
    if(k>4.463||d>6.213&&k>1.091)return -1;
    if(Math.abs(k-1.637)<.413&&d<1.187)return -1;
    if(lawnSeats.some(([a,b])=>Math.abs(u-a)<.575&&Math.abs(d-b)<.661))return -1;
    return d<2.231||k<.831?pathZ:gardenZ;
  }
  if(x>=-175.12&&x<=-166.26&&y>=670.91&&y<=678.8){
    const [u,d]=local(x,y,court313),s=stair313,k=Math.abs(s.x-u);
    if(d<.004||d>court313.length||u<.026||u>7.422)return null;
    if(u>6.962)return -1;
    if(d<s.landing+s.run*s.n){
      if(k<s.half-.121)return top313-Math.max(0,Math.floor((d-s.landing)/s.run))*s.rise;
      if(k<s.half+.121||d<.584&&u<5.196)return -1;
    }
    if(u>4.851&&d<1.486)return -1;
    return k<s.half?pathZ:gardenZ;
  }
  return null;
}
