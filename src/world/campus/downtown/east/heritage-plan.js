// City of Toronto 2026 massing MP2562 at +3.05 m. These are two
// detached heritage houses in the survey record for the Eaton Centre.
// They face the south lane and the little square, respectively.
import { inside,closeTo,within } from './navigation.js';
export const scadEaves=[[1495.351,-1164.082],[1503.715,-1164.101],
  [1503.735,-1154.732],[1495.371,-1154.713]];
// The mass polygon reaches the projecting cornice. West wall +.43 m,
// north wall −.20 m on independent vertical returns. East is obscured by
// the iron escape, so the offset on that face is less certain.
export const scadding=[[1495.787,-1164.091],[1503.521,-1164.109],
  [1503.542,-1154.959],[1495.808,-1154.941]];
export const rectoryEaves=[[1491.036,-1134.91],[1504.443,-1134.649],
  [1504.289,-1126.776],[1499.649,-1126.866],[1499.573,-1123.014],[1490.807,-1123.184]];
export const root=[1491.347,-1135.087];
export const recto=grid([root,[1504.407,-1134.833]]);
export const [W0,W1,W2,T0,T1,T2]=[5.534,8.047,13.061,.289,9.284,12.075];
export const outline=[[0,0],[W0,0],[W0,T0],[W2,T0],[W2,T1],[W1,T1],[W1,T2],[0,T2]];
export const rectory=outline.map(([u,t])=>recto.point(u,t));
export const cobble=.218;
export const galleryTop=.537;
export const archCentre=6.499;
export const stoopLeft=archCentre-1.076,stoopRight=archCentre+1.075;
export const stoopSteps=[
  [stoopLeft-.069,-.961,stoopRight+.071,T0+.025,.713],
  [stoopLeft,-.652,stoopRight,T0+.025,.869],
  [stoopLeft+.022,-.355,stoopRight-.01,T0+.025,1.026],
];
export function grid(poly){
  const [[X,Y],[x,y]]=poly,l=Math.hypot(x-X,y-Y),a=(x-X)/l,b=(y-Y)/l;
  return {
    point:(u,t)=>[X+a*u-b*t,Y+b*u+a*t],
    local:(x,y)=>[(x-X)*a+(y-Y)*b,(y-Y)*a-(x-X)*b],
    width:l,
  };
}
export const scad=grid(scadding),old=grid(rectory);
export const scaddingDoor=1.518;
export const scaddingStep=[scaddingDoor-.797,-.278,scaddingDoor+.797,.119];
export const escapeFoot=[1502.66,-1165.887,1504.781,-1155.151];
export const lodgePosts=[[1492.481,-1135.977],[1501.203,-1141.061],[1495.277,-1153.537]];
// Rear service stair is offset from the northern gable. The low final
// step is at +.398 in this datum, so a shallow paving pad closes it.
export const yardTop=W2-(2.841-.5685-.136),yardLength=1.598;
export const yardLeft=W2-(2.841+.5685+.129);
export function housesGrade(x,y){
  if(!within(x,y,1488.3,-1166.52,1504.94,-1121.83))return;
  const [a,b]=scad.local(x,y);
  if(within(a,b,...scaddingStep))return .397;
  const [u,t]=old.local(x,y);
  if(within(u,t,yardLeft,T1-.006,yardTop+yardLength+.023,T1+.751)) {
    if(u<=yardTop+.011)return 1.39;
    return 1.388-.165*Math.min(6,1+Math.floor((u-yardTop)/yardLength*6));
  }
  if(within(u,t,yardLeft,T1,yardTop+yardLength+.168,T1+.861))return .287;
  for(let j=stoopSteps.length-1;j>=0;j--){
    const [l,b,r,e,h]=stoopSteps[j];
    if(within(u,t,l,b,r,e))return h;
  }
}
export function housesBlocked(x,y) {
  if(!within(x,y,1488.3,-1166.52,1504.94,-1121.83))return false;
  const [a,b]=scad.local(x,y);
  const door=Math.abs(a-scaddingDoor)<.297&&b<0;
  if(inside(x,y,scadding)||closeTo(x,y,scadding,door?.211:.401))return true;
  if(within(x,y,...escapeFoot,.184))return true;
  const [u,t]=old.local(x,y);
  if(inside(x,y,rectory)||closeTo(x,y,rectory,t>T1&&u>8.77?.288:t>T2?.376:t<0&&Math.abs(u-archCentre)<.71?.262:.404))return true;
  if(lodgePosts.some(([u,v])=>Math.hypot(x-u,y-v)<.416))return true;
  if(within(u,t,yardLeft-.311,T1+.418,yardTop+yardLength+.209,T1+1.032)||within(u,t,yardLeft-.302,T1,yardLeft+.267,T1+.789))return true;
  if(t>=-1.17&&t<=.345&&Math.abs(Math.abs(u-archCentre)-1.009)<.414)return true;
  if(t<0&&t>-.75&&u>-.189&&u<4.867)return true;
  if(t<.302&&t>-.821&&u>8.12&&u<13.137)return true;
  return false;
}

