// 190 John at Stephanie, City model 2956. u follows John north, t
// points towards Cayley Lane. All six ground parts remain separate.
import {within} from './block-plan.js';
import {johnRamp} from './190-cut.js';

const n=Math.hypot(.005362,1);
export const aptOrigin=[580.034,-1334.55],aptAxis=[-.005362/n,1/n];
const [a,b]=aptAxis,[x0,y0]=aptOrigin;
export const aptPoint=(u,t)=>[x0+a*u-b*t,y0+b*u+a*t];
export const aptUV=(x,y)=>[a*(x-x0)+b*(y-y0),a*(y-y0)-b*(x-x0)];
export const aptLot=[[548.25,-1334.806],[580.15,-1334.806],[580.15,-1303.85],[548.25,-1303.85]];
export const aptTrees=[[550.258,-1325.239,4.94],[562.694,-1322.441,9.51],[562.696,-1317.223,7.75],[579.068,-1304.147,8.82]];
export const aprons=[.59,5.985,2.327,11.947]; // sidewalls, start and gate
const [left,right,start,gate]=aprons;
export const gradeAtGate=-1.184;
export const aptDoor=[9.17,11.563];
export const wallSouth=.0,wallNorth=30.43,back190=30.897;
export const northYardEdge=[[20.317,30.897],[20.317,24.895],[18.393,24.895],[18.393,18.747],[20.317,18.747],[20.317,15.615]];
// 2023 survey: the courtyard steps back along two straight lines. The
// roof does not follow the 2010-era city blanket across these balconies.
export const eastWing=[[0,0],[29.045,0],[30.43,1.346],[30.43,30.897],
  ...northYardEdge,[7.783,15.615],[7.783,12.616],[0,12.616]];
export const shell190=[[5.982,7.45],[8.633,7.45],[8.635,.701],[12.135,.7],[12.135,0],
 [29.045,0],[30.43,1.346],[30.43,30.897],[18.4,30.897],[18.4,15.599],[5.982,15.599]];
export const pillars190=[[0,0,.59,.665],[5.985,0,6.575,.665],[5.985,2.465,6.575,3.13],[5.985,4.93,6.575,5.595]];
export const aptFloor=[.215,3.218,5.916,8.615,11.354];
export const aptSill=[.998,3.746,6.446,9.146],aptHead=[2.708,5.439,8.139,10.839];
export const aptDeck=12.364;
const cap=t=>Math.max(0,Math.min(t,1));
export const aptRamp=t=>.215+cap((t-start)/(gate-start))*(gradeAtGate-.215);
export const aptYardSurface=(u,t)=>1.195-.093*cap((u-4.352)/13.944)-.024*cap((t-25.91)/4.24);
export const aptTreePoint=aptTrees.map(([x,y])=>aptUV(x,y));
export const planterHeight=[.542,.582,.574,.697];
export const aptYardTrees=aptTreePoint.map(([u,t],i)=>i===3?.215:aptYardSurface(u,t)+[planterHeight[1],0,planterHeight[2]][i]);
const rect=(x,y,l,r)=>[[x,y],[l,y],[l,r],[x,r]];
const toPlan=ring=>ring.map(p=>aptPoint(...p));
// Four open piers and the two side walls enclose only the actual ramp.
// Passing the covered east court is independent of riding down the ramp.
const concreteWest=[
 [left,start],[right,start],[right,gate],[left,gate],
];
const rects=[
 ...pillars190,
 // Intercom, door levers and three louvre jambs.
 [8.652,.661,8.969,.701],[11.734,.644,11.889,.701],
 [10.221,.647,10.513,.701],[7.712,7.369,7.766,7.45],[6.837,7.415,7.931,7.45],
 [5.891,12.844,5.982,15.155],[8.628,15.599,8.824,15.786],
 [11.976,.001,12.135,.701],[8.6,2.012,8.634,6.856],[0,2.045,left,12.573],[0,12.573,5.982,12.616],[left,gate,right,12.573],
 [right-.012,2.241,6.336,2.465],[right-.012,3.13,6.336,4.93],[right-.012,5.595,6.336,7.45],
];
// Bounding-box test is shared by geometry and player. After the player
// descends below street-grade, ordinary building obstacles no longer apply.
export function aptRampBlock(x,y,z){
  if(z>2.71||x<johnRamp[0]-.3||x>johnRamp[2]+.3||y<johnRamp[1]-.3||y>johnRamp[3]+.3)return false;
  const [u,t]=aptUV(x,y);
  // Same lateral clearance on either side of the public ground switch
  // at -.18. Keep the alley beside the outer wall and the porch free.
  return u>left-.024&&u<right+.024&&t>start-.014&&t<gate+.026&&
    (u<left+.298||u>right-.304||t>gate-.394);
}
export const aptWalls=[shell190,...rects.map(v=>rect(...v))];
export const aptCaps=[eastWing,rect(7.783,12.614,11.241,15.615),rect(6.246,-.941,12.128,.39),
 rect(18.406,15.641,20.307,30.883)].map(toPlan);
export const aptShaft=[...concreteWest].map(p=>aptPoint(...p));
export const aptSurface=(u,t)=>{
  // The sidewalk, corner and porch stay level with the public surface.
  if(u>=left&&u<=right&&t>=start&&t<=gate)return aptRamp(t);
  return aptPaving(u,t);
};
export const aptPaving=(u,t)=>{
  const east=cap((5.262-t)/2.817),north=cap((u-28.49)/1.311);
  return .139+.076*Math.max(north,east);
};
export function aptBase(x,y){
  if(x<548.25||x>580.15||y< -1334.806||y> -1303.85)return;
  const [u,t]=aptUV(x,y);
  if(u>=1.263&&u<=2.594&&t>=yardStair.edge&&t<=yardStair.bottom){
    const j=1+Math.floor((t-yardStair.edge)/yardStair.tread);
    return 1.195-Math.min(j,6)*yardStair.rise;
  }
  if(u>=.534&&t>=12.57&&u<18.419&&within(yardDeck,u,t))return aptYardSurface(u,t);
  return aptSurface(u,t);
}
export const asApt=toPlan;

// The garden on top of the garage is roughly a metre above the lane.
// The south-west stair is visible in the returns from t=24.90 to 26.34.
// Riser count and exact position of the handrails are fitted estimates.
export const yardStair={edge:24.926,bottom:26.216,tread:.258,rise:.176};
export const yardDeck=[[.534,12.571],[5.981,12.571],[5.981,15.599],[18.4,15.599],
 [18.4,30.264],[2.594,30.264],[2.594,24.926],[1.263,24.926],[1.263,22.763],
 [1.791,22.308],[.534,21.13]];
export const yardBeds=[
 [[.534,14.368],[2.434,14.368],[2.65,18.721],[3.826,21.707],[3.239,22.271],[1.791,22.308],[.534,21.13]],
 [[2.594,23.256],[4.855,23.256],[6.381,24.44],[8.91,27.587],[10.348,28.824],[13.683,28.824],
  [15.749,27.257],[16.191,24.13],[15.595,21.82],[16.246,20.638],[17.233,20.638],
  [17.474,23.624],[16.786,26.918],[16.786,30.264],[2.594,30.264]],
 [[16.616,16.365],[17.996,16.365],[17.996,18.134],[16.626,18.134]],
 [[8.213,21.316],[8.906,20.641],[10.721,20.277],[11.731,20.662],[10.854,21.42],[9.506,22.289],[8.606,22.427]],
];
const circle=(x,y,r)=>Array.from({length:12},(_,j)=>[x+Math.cos(j*Math.PI/6)*r,y+Math.sin(j*Math.PI/6)*r]);
export const aptSolids=[...aptWalls,...yardBeds,
 // Gate rails on the stair, west and south setbacks and terrace ends.
 rect(1.207,22.763,1.329,26.253),rect(2.503,23.539,2.594,26.254),
 rect(16.787,30.12,18.4,30.264),rect(.534,12.573,.681,14.368),
 [[1.263,22.763],[1.791,22.308],[1.897,22.312],[1.329,22.792]],
 circle(...aptTreePoint[1],.218),circle(...aptTreePoint[3],.213),
].map(toPlan);
