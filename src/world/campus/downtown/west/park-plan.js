
// Share the exact bent pavilion outlines, road transitions, fixtures and
// railings with the walk solver. Dimensions below are Campus metres.
import { benches,bins,racks,tables,poles } from './park-fixtures.js';
import {dogRun,flowerBeds} from './park-edges.js';
import { street } from './grange-road.js';
import {waterside} from './rill-plan.js';
import { within } from './block-plan.js';
export function placed(x,y,theta,w,d,u=0,t=0){
  const c=Math.cos(theta),s=Math.sin(theta);
  return [[u-w/2,t-d/2],[u+w/2,t-d/2],[u+w/2,t+d/2],[u-w/2,t+d/2]].map(([a,b])=>[x+a*c-b*s,y+a*s+b*c]);
}
export function rounds(p,n=2) {
  let pts=p;
  for(let j=0;j<n;j++){
    const r=[];
    for(let i=0;i<pts.length;i++){
      const [x,y]=pts[i],[u,t]=pts[(i+1)%pts.length];
      r.push([.75*x+.25*u,.75*y+.25*t],[.25*x+.75*u,.25*y+.75*t]);
    }
    pts=r;
  }
  return pts;
}
export const pavilions=[
  rounds([[650.296,-1145.117],[653.336,-1147.771],[657.343,-1147.911],[657.304,-1145.593],[655.39,-1144.917],[650.57,-1144.418]]),
  rounds([[649.22,-1154.976],[649.433,-1156.67],[651.381,-1159.981],[658.551,-1161.271],[658.82,-1159.042],[656.49,-1157.747],[652.733,-1156.009]]),
  rounds([[652.432,-1177.39],[658.146,-1177.748],[658.511,-1166.696],[656.625,-1167.714],[652.056,-1171.568],[652.112,-1174.658]]),
];
// The double service leaf is wider than the local curved-wall chord.
// Derive its centre, tangent, jambs and latch clearance from that chord.
export const hutDoors=pavilions.map((p,j)=>{
  const id=[2,18,21][j],[x,y]=p[id],[s,t]=p[id+1];
  return {x:(x+s)/2,y:(y+t)/2,angle:Math.atan2(t-y,s-x),width:j===2?2.339:1.199};
});
const doorStops=hutDoors.flatMap(({x,y,angle,width:w},j)=>[
  placed(x,y,angle,w+.164,.382,0,.033),
  placed(x,y,angle,j===2?.389:.048,.091,j===2?0:w/2-.208,-.193),
]);
// Orient unusually long school rack banks parallel to the facade.
export const cycleStands=racks.flatMap(([x,y,r,n])=>{
  if(n===30)return [[693.476,-1114.017,1.583,6,.487],[693.454,-1122.121,1.583,20,.522],[693.281,-1129.613,1.583,4,.519]];
  if(x>690&&n>8)return [[x,y,1.583,n,.531]];
  if(x<514)return [[x,y,1.583,n,.837]];
  if(x>696)return [[696.455,y,1.579,n,.802]];
  return [[x,y,r,n,.841]];
});
export const press=[
  [544.778,-1137.183,-.541,4.475,3.853],
  [685.716,-1138.711,0,.218,.24],[605.341,-1186.455,0,.347,.342],
  [621.989,-1148.54,0,.493,.818],[594.714,-1189.914,0,.493,.818],
  [690.012,-1191.351,0,13.578,.727],
];
export const parkSolids=[
  ...pavilions,...doorStops,...flowerBeds,...waterside,
  ...dogRun.flatMap(([x,y],i)=>{
    const [u,v]=dogRun[(i+1)%dogRun.length];
    const n=Math.max(1,Math.round(Math.hypot(u-x,v-y)/2.349));
    const end=i===0||i===16 ? 1-1/n : 1;
    if(end<.001)return [];
    return [placed(x+(u-x)*end*.5,y+(v-y)*end*.5,Math.atan2(v-y,u-x),Math.hypot(u-x,v-y)*end,.094)];
  }),
  ...benches.map(([x,y,r])=>placed(x,y,r,1.892,.579)),
  ...bins.map(([x,y,r])=>placed(x,y,r,.726,.446)),
  ...tables.map(([x,y,r])=>placed(x,y,r,1.807,1.573)),
  ...poles.map(([x,y])=>placed(x,y,0,.204,.204)),
  ...cycleStands.map(([x,y,r,n,d])=>placed(x,y,r,(n-1)*d+.191,.797)),
  ...press.map(p=>placed(...p)),
];
export function parkGrade(x,y) {
  if(x<629.7||y> -1177.4||x>698.87||y< -1195.69)return;
  if(within(street,x,y))return x<634?.211:.105;
}
