// Queen and Beverley. Based on the twenty corners of the 2025 survey,
// the sloped party wall with 252–258 Queen, and the covered drive down
// from 11 Beverley. x follows Queen eastwards. y follows the store depth.
import {bev11Ramp} from './beverley-cut.js';
const length=Math.hypot(35.752,.149);
export const pharmacyOrigin=[512.907,-1441.704];
export const pharmacyAxis=[35.752/length,.149/length];
export const at260=(x,y)=>[pharmacyOrigin[0]+x*pharmacyAxis[0]-y*pharmacyAxis[1],
  pharmacyOrigin[1]+x*pharmacyAxis[1]+y*pharmacyAxis[0]];
export const pharmacyMeter=[541.436,-1444.076];
export const party260=[[35.752,0],[35.654,1.034],[35.088,1.025],[34.944,9.923],
  [35.936,9.938],[35.871,14.044],[35.594,31.196]];
// The upper plates overhang the line shared with 168 John. Survey
// classes overlap by 19–20 cm here, so only the ground wall stops
// on the west side of the residence instead of filling its web twice.
export const partyBase=[...party260.slice(0,4),[35.731,9.936],[35.667,14.04],[35.4,31.193]];
export const front260=[[.326,6.231],[6.267,.253]];
export const deck260=[...front260,[6.623,.665],[6.611,.557],[7.024,.558],[7.024,0],
  ...party260,[-.007,31.13],[-.008,7.066],[.655,6.703]];
export const can260=deck260.map(p=>at260(...p));
export const booth=[30.527,32.944,1.014];
export const shutters=[15.134,19.675,.427];
export const garage={
  south:25.193,north:30.604,entry:.361,lintel:3.442,
  threshold:3.912,landing:20.377,datum:.224,base:-2.734,
  branch:16.696,end:34.874,turn:18.871,
};
export function parkadeZ(u){
  // One metre easing at the crown and 1.3 m at the bottom. The grade
  // and the vertex heights below use this same longitudinal section.
  const {threshold,landing,datum,base}=garage;
  const d=landing-threshold;
  const x=Math.max(0,Math.min(d,u-threshold));
  const run=x<1?x*x/2:x>d-1.3?d-1.15-(d-x)*(d-x)/2.6:x-.5;
  return datum+(base-datum)*run/(d-1.15);
}
const jamb=([l,r,t])=>[[l,.062],[l,t],[r,t],[r,.062]];
const {south,north,entry,end,landing,branch}=garage;
const pharmacyHull=[...front260,[6.623,.665],[6.69,.065],...jamb(shutters),...jamb(booth),
  ...partyBase,[.282,31.13],[.282,north],[end,north],[end,branch],[landing,branch],[landing,south],
  [entry,south],[entry,20.383],[.084,20.383],[.084,13.06],[entry,13.06],[entry,6.765],[.655,6.703]];
const rect=(x,y,r,t)=>[[x,y],[r,y],[r,t],[x,t]].map(p=>at260(...p));
// Parking at the bottom faces the ramp. The wall line breaks right,
// making room for the portion of the basement visible from the street.
export const bays260=[[31.966,29.133,0x343336],[31.766,26.367,0x474b54],[31.893,21.075,0xb1b0ad]];
export const lifts260=[[28.427,16.704,30.256,19.725],[20.379,16.709,24.057,19.448]];
export const columns260=[[29.513,24.55],[23.111,24.55]];
const [mx,my]=pharmacyMeter;
export const pharmacySolids=[
  pharmacyHull.map(p=>at260(...p)),
  ...bays260.map(([x,y])=>rect(x-2.418,y-1.057,x+2.418,y+1.057)),
  ...columns260.map(([x,y])=>rect(x-.235,y-.268,x+.235,y+.268)),
  ...lifts260.map(p=>rect(...p)),
  rect(21.154,19.923,21.529,20.263),rect(27.132,17.446,27.481,17.816),
  rect(30.516,branch,34.309,branch+.835),rect(24.525,branch,28.158,branch+.736),
  rect(.539,29.938,.984,30.556),
  [[mx-.26,my-.24],[mx+.26,my-.24],[mx+.26,my+.24],[mx-.26,my+.24]],
];
export function pharmacyGrade(x,y) {
  if(x<512.821||x>548.88||y< -1441.903||y> -1410.388)return;
  const dx=x-pharmacyOrigin[0],dy=y-pharmacyOrigin[1];
  const u=dx*pharmacyAxis[0]+dy*pharmacyAxis[1],v=dy*pharmacyAxis[0]-dx*pharmacyAxis[1];
  if(v>=-.046&&v<1.038){
    if(u>booth[0]&&u<booth[1]&&v<booth[2]+.027)return .249;
    if(u>shutters[0]&&u<shutters[1]&&v<shutters[2]+.027)return .235;
  }
  if(u<entry-.092||u>end+.054||v>north+.04||v<(u<landing?south:branch)-.055)return;
  if(u>garage.threshold&&x<bev11Ramp[0])return;
  return parkadeZ(u);
}
