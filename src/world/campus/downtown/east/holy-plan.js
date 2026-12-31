// 19 Trinity Square. Nave coordinates with a single rigid rotation measured
// from the 2023 slate planes. The church has its own orientation (not CF's).
import { within,inside,closeTo,beside,along,tread } from './navigation.js';
export const plaza=.218;
export const axis=[1443.101,-1146.958];
const angle=.00894,cs=Math.cos(angle),sn=Math.sin(angle);
export const station=(u,t)=>[axis[0]+cs*u-sn*t,axis[1]+sn*u+cs*t];
export function local(x,y) {
  const X=x-axis[0],Y=y-axis[1];
  return [cs*X+sn*Y,cs*Y-sn*X];
}
export const naveWidth=8.121,westShoulder=3.297;
export const crossWest=27.209,crossEast=37.192,crossMid=(crossWest+crossEast)*.5;
export const south=-13.791,north=13.396;
export const ridge=16.781,edge=12.094;
export const chancelEnd=44.516;
export const front=.447;
export const westSteps=[[-2.327,.009],[-.878,.009],5.263,4,plaza,plaza+.636];
export const southSteps=[[crossMid,-16.708],[crossMid,-14.805],4.453,5,plaza,plaza+.795];
export const cafeSteps=[[47.684,-18.389],[46.874,-18.389],1.499,2,plaza,plaza+.318];
export const stairs=[westSteps,southSteps,cafeSteps];
// The western steps fan out towards Trinity Square. Use the same mitres
// for the six-sided slabs and the grade lookup.
export const westOutline=k=>{
  const [[x,y],[top],w,n]=westSteps;
  const a=x+(top-x)*k/n,t=w*.5+(n-k)*.158,b=t-.334;
  return [[a,y-b],[a+.334,y-t],[top+.002,y-t],[top+.002,y+t],[a+.334,y+t],[a,y+b]];
};
export const westParts=Array.from({length:westSteps[3]},(_,k)=>westOutline(k));
export const westRail=[[[-2.202,-3.237],[-.914,-2.805],[.412,-2.805]],[[-2.202,3.244],[-.915,2.824],[.412,2.824]]];
export const vestibules=[
  [-.882,-2.626,.611,2.647],
  [crossMid-2.219,-14.818,crossMid+2.219,-13.672],
  [44.927,-19.124,46.876,-17.641],
];
export const towerPositions=[[.014,-5.672],[-.036,5.739]];
export const streetLine=[
  [front,-5.635],[3.27,-5.635],[3.27,-naveWidth],
  [crossWest,-naveWidth],[crossWest,south],[crossEast,south],
  [crossEast,-20.593],[44.928,-20.593],[44.928,-14.087],
  [46.894,-14.087],[46.894,-7.632],[44.985,-7.632],[44.985,-4.794],[chancelEnd,-4.794],
  [chancelEnd,4.865],[44.935,4.865],[44.935,7.858],[40.166,7.858],[40.166,8.113],[crossEast,8.113],
  [crossEast,north],[crossWest,north],[crossWest,naveWidth],[3.27,naveWidth],
  [3.27,5.621],[front,5.621],
];
export const closeWest=[[0,-3.433],[0,3.438]];
export const fieldGuide=[[-2.438,-4.324,.521,1.183],[27.226,-14.767,.614,.353],[13.832,-9.527,.406,.354]];
export const ramp=[42.624,-20.711,44.728,-18.326];
export const shrineLine=[[45.942,-16.734],[46.935,-16.734]];
export const spine=[[46.893,-17.52],[46.893,-19.291]];
export const hallObstacles=[
  [44.9,-17.612,46.963,-17.422],
  [44.898,-17.568,46.352,-14.061],
  [46.534,-20.631,46.967,-18.993],
  [44.861,-15.895,46.286,-14.683],
];
export const sideAnchors=[3.566,11.272,19.105,26.969];
export function churchGrade(x,y) {
  if(!within(x,y,1439.81,-1169.013,1491.422,-1132.137))return;
  const [u,t]=local(x,y);
  if(within(u,t,45.024,-19.451,46.508,-19.119))return plaza+.159;
  for(const [i,s]of stairs.entries()){
    if(!i){
      if(within(u,t,...vestibules[i]))return s[5];
      for(let j=westParts.length-1;j>=0;j--)if(inside(u,t,westParts[j]))return plaza+(s[5]-plaza)*(j+1)/s[3];
      continue;
    }
    const h=tread(u,t,s);
    if(h)return h[0];
    if(within(u,t,...vestibules[i]))return s[5];
  }
}
export function churchBlocked(x,y){
  if(!within(x,y,1439.804,-1169.113,1491.596,-1131.541))return false;
  const [u,t]=local(x,y);
  if(inside(u,t,streetLine)||closeTo(u,t,streetLine,.451))return true;
  for(const [x,y]of towerPositions)if(Math.hypot(u-x,t-y)<2.42)return true;
  for(const [x,y,w,d]of fieldGuide)if(Math.abs(u-x)<w*.5+.329&&Math.abs(t-y)<d*.5+.34)return true;
  if(t>-21.021&&t<-19.587&&u>44.838&&u<47.126)
    return u<45.779||u>46.019;
  if(within(u,t,46.244,-16.854,46.905,-14.043)||within(u,t,46.325,-18.211,47.229,-17.298))return true;
  if(hallObstacles.some(p=>within(u,t,...p,.338)))return true;
  if(Math.abs(Math.abs(t)-4.467)<.906&&u>44.316&&u<45.841)return true;
  if(t>-20.094&&t<-18.957&&u>46.126&&u<46.978)return true;
  if(Math.abs(t)>7.86&&Math.abs(t)<9.642&&sideAnchors.some(q=>Math.abs(u-q)<1.068))return true;
  // Two stepped chapel buttresses and the return by the north gutter.
  if(within(u,t,crossEast-1.229,-20.801,crossEast+.018,-19.288)||within(u,t,crossEast-1.229,-16.174,crossEast+.018,-14.674))return true;
  if(within(u,t,46.534,-8.644,48.162,-7.006)||within(u,t,44.738,-7.854,45.739,-4.016))return true;
  if(t<-16.074&&t> -20.857&&u>36.729&&u<37.335)return true;
  if((Math.abs(u-crossWest)<1.099||Math.abs(u-crossEast)<1.093)&&(t>north-1.363&&t<north+1.538||t<south+1.49&&t>south-1.561))return true;
  for(const [i,s]of stairs.entries()) {
    if(!i){
      if(westRail.some(p=>closeTo(u,t,p,.398,false)))return true;
      continue;
    }
    const [a,b,w]=s;
    const [d,l,n]=along(u,t,a,b);
    if(i===2){
      if(d>-.04&&d<n+.209&&Math.abs(l+w*.5)<.256)return true;
      continue;
    }
    if(d>n*.246&&d<n+1.504&&Math.abs(Math.abs(l)-w*.5)<.312)return true;
  }
  return false;
}
