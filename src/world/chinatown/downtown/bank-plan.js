// 475–485 Dundas W, TO 140897, MP 3690@50H_SOUTH_2#486. The long
// frontage faces north. Along is positive westward, depth southward.
// Keep the measured 0.276 m change of wall line along Dundas.
const from=[75.968,-17.978],to=[49.276,-17.702];
export const width=Math.hypot(to[0]-from[0],to[1]-from[1]);
const dx=(to[0]-from[0])/width,dy=(to[1]-from[1])/width;
export const bankXY=(u,d)=>[from[0]+u*dx-d*dy,from[1]+u*dy+d*dx];
export const localBank=(x,y)=>[(x-from[0])*dx+(y-from[1])*dy,-(x-from[0])*dy+(y-from[1])*dx];
export const eastLimit=8.567,westLimit=14.196;
export const mainDepth=17.474,annexDepth=21.658;
export const retailDoors=[
  // centre, opening, door setback, landing and module
  [2.648,1.948,.782,.263,'tim'],
  [9.64,1.225,.792,.283,'ankang'],
  [12.46,1.675,.795,.283,'ankang'],
  [22.608,2.057,.835,.392,'cibc']
];
export const fences=[
  [.24,1.461,-1.073],[3.954,7.904,-1.073],
  [10.554,11.321,-1.075],[13.711,14.075,-1.075],
  [15.976,21.257,-1.394],[23.931,26.404,-1.394]
];
export function bankRise(u){
 if(u<eastLimit)return .263;
 if(u<westLimit)return .283;
 return .145+.247*Math.min(1,Math.max(0,(u-westLimit)/6.362));
}
export function bankLevel(x,y){
 if(x<49.1||x>76.04||y> -16.23||y< -18.93)return;
 const [u,d]=localBank(x,y);
 if(u<.055||u>width-.038||d>.898)return;
 if(u<westLimit){
   if(d>=-1.159)return bankRise(u);
   return;
 }
 if(d>=-1.468){
   if(u>21.294&&u<23.919&&d<-.998)return .269;
   return bankRise(u);
 }
}
