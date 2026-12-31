// 12 Degrees, 15–27 Beverley. Units: metres. u runs to the south along
// the doorway row, t towards Cayley Lane. +11.00° from the as-built
// corners of the middle curtain wall. The project name is not a survey.
import {within} from './block-plan.js';
export const degreeOrigin=[513.004,-1334.998];
const n=Math.hypot(.00854,1);
export const degreeAxis=[.00854/n,-1/n];
const [a,b]=degreeAxis,[x0,y0]=degreeOrigin;
export const degreePt=(u,t)=>[x0+a*u-b*t,y0+b*u+a*t];
export const degreeUV=(x,y)=>[a*(x-x0)+b*(y-y0),a*(y-y0)-b*(x-x0)];
export const degreeLot=[[511.13,-1334.958],[511.442,-1371.985],[544.275,-1371.681],[543.927,-1334.655]];
export const pierLimits=[[7.044,7.843],[18.244,19.046],[29.444,30.244]];
export const patioBounds=[[.995,5.911],[9.292,17.397],[20.288,28.418]];
// Adjacent entrances share yards, not glazing. Two openings into each
// paired courtyard are just over 1 m wide, independent of the bay above.
export const timberDoors=[[2.743,3.683],[4.105,5.045],[11.455,12.395],[13.713,14.653],[22.657,23.597],[24.898,25.838]];
export const westBay=[[2.227,5.894],[8.987,11.294],[14.794,17.109],[20.193,22.496],[25.992,29.444]];
export const lobbyDoor=[3.064,4.172];
export const serviceFront=33.071;
export const serviceReturns=[[16.851,17.388],[22.788,23.587],[28.984,29.763]];
export const degreeBase=[
  [.009,1.199],[1.62,1.199],[1.62,1.299],[3.675,1.299],[3.675,1.196],[3.841,1.196],[3.841,1.299],[7.044,1.299],[7.044,0],[7.843,0],[7.843,1.299],
  [12.432,1.299],[12.432,1.191],[12.445,1.191],[12.445,1.199],[13.645,1.199],[13.645,1.299],[18.244,1.299],[18.244,0],
  [19.046,0],[19.046,1.299],[23.61,1.299],[23.61,1.193],[23.644,1.193],[23.644,1.199],[24.845,1.199],[24.845,1.299],
  [29.444,1.299],[29.444,0],[30.244,0],[30.244,.133],[30.415,.133],[30.415,1.08],[30.244,1.08],[30.244,1.279],
  [35.101,1.279],[35.101,2.89],[35.172,2.89],[35.172,3.224],[35.101,3.224],[35.101,5.605],
  [36.56,5.605],[36.56,15.861],[33.294,15.861],[33.294,16.851],[33.764,16.851],[33.764,17.388],
  [serviceFront,17.388],[serviceFront,22.788],[33.863,22.788],[33.863,23.587],[serviceFront,23.587],
  [serviceFront,28.984],[33.769,28.984],[33.769,29.763],[9.95,29.763],[9.95,28.606],[2.698,28.606],[2.698,28.651],[1.173,28.651],[1.173,28.606],[.913,28.606],
  [.913,29.783],[.009,29.783],
];
const rect=(x,y,r,t)=>[[x,y],[r,y],[r,t],[x,t]];
const xy=p=>p.map(a=>degreePt(...a));
// Short wall sconces between the pairs of townhome entrances. Although
// mounted high their lower bezels overlap the player's swept eye height.
export const litReturns=[[12.445,13.645,4],[23.644,24.845,9]];
const lightStops=litReturns.flatMap(([l,r])=>[l+.351,r-.351].map(x=>
 Array.from({length:12},(_,j)=>[x+.044*Math.cos(j*Math.PI/6),1.131+.044*Math.sin(j*Math.PI/6)])));
const doorHandles=timberDoors.map(([l,r],i)=>{
  const x=i%2?r-.116:l+.116;
  return rect(x-.015,1.27,x+.015,1.299);
});
export const degreeSolids=[degreeBase,...lightStops,...doorHandles,...patioBounds.map(([l,r])=>rect(l,.109,r,.502)),
 rect(12.943,.502,13.146,1.199),rect(24.143,.502,24.346,1.199)].map(xy);
// Multipatch 2691 F1156,1285,1685,728,729,735,740,748. Wall centreline
// corners extend through the 150 mm corner jambs, but we preserve the
// balcony nibs, north stair head, both east setbacks and service well.
export const secondPlate=[[.171,1.299],[35.095,1.299],[35.095,15.526],[33.619,15.526],[33.619,23.084],
 [33.171,23.084],[33.171,29.634],[32.37,29.634],[32.37,29.558],[.912,29.558],[.912,29.411],[.171,29.411]];
export const thirdPlate=[[.171,1.299],[25.744,1.299],[25.744,1.45],[33.645,1.45],[33.645,8.199],
 [34.944,8.199],[34.944,8.447],[36.294,8.447],[36.294,15.527],[33.619,15.527],[33.619,23.088],
 [33.519,23.088],[33.519,29.663],[18.646,29.663],[18.646,27.287],[.909,27.287],[.909,27.14],[.171,27.14]];
export const fourthPlate=[[.171,2.501],[7.249,2.501],[7.597,.544],[17.675,2.501],[35.095,2.501],
 [35.095,6.998],[36.294,6.998],[36.294,15.527],[33.619,15.527],[33.619,27.285],[30.972,27.285],
 [30.758,28.393],[25.063,27.285],[.171,27.286]];
export const pivotPlate=[[7.626,.546],[35.129,5.889],[30.758,28.393],[3.254,23.048]];
export const rotatedPlate=[
 [6.287,1.138],[8.335,1.536],[8.62,-.002],[11.102,-.002],[34.492,4.543],[34.104,6.541],
 [36.149,6.939],[32.095,27.798],[30.134,27.417],[29.745,29.417],[3.891,24.392],
 [4.279,22.394],[2.234,21.998],
];
const backStep=u=>[[u,4.175],[u+2.22,4.175],[u+2.22,2.098],[31.781,2.098],[31.781,4.175],
 [34.003,4.175],[34.003,25.224],[31.781,25.224],[31.781,27.298],[u+2.22,27.298],
 [u+2.22,25.224],[u,25.224]];
export const ninthPlate=backStep(5.311), tenthPlate=backStep(7.811);
export const skyPlate=rect(12,.098,31.999,29.759);
export const penthouse=[[14.194,9.573],[25.228,9.588],[25.204,27.084],[17.829,27.075],[17.833,23.781],[14.175,23.776]];
export const degreeCaps=[degreeBase,secondPlate,thirdPlate,fourthPlate,pivotPlate,rotatedPlate,ninthPlate,tenthPlate,
 skyPlate,penthouse,...westBay.map(([l,r])=>rect(l,.026,r,1.401)),...pierLimits.map(([l,r])=>rect(l,0,r,2.911)),
 rect(29.455,0,35.097,7.553),rect(33.064,15.508,33.759,29.757)].map(xy);
const cap=x=>Math.max(0,Math.min(x,1));
// The survey lane behind is higher than the frontage. Match adjacent
// simulation road profiles at all four boundaries rather than importing
// that absolute datum directly and leaving an impassable step.
export function degreePaving(u,t){
  const east=cap((t-5.722)/10.126),south=cap((u-35.349)/1.552);
  const north=1-cap((u+.023)/1.06);
  const edge=cap((t+1.794)/1.83);
  return (.215-.076*(east+(1-east)*north*edge))*(1-south)+.116*south;
}
export function degreeGrade(x,y) {
  if(x<511.12||x>544.28||y< -1371.99||y> -1334.65||!within(degreeLot,x,y))return;
  return degreePaving(...degreeUV(x,y));
}
