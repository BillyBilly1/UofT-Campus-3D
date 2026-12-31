// 168 John. Local x follows the south edge surveyed along Queen.
// y is positive into the block. The only below-grade route in this lot
// is the visible approach to the 256 Queen basement entrance.
import {within} from './block-plan.js';
import {ground168,piers168,queen168,mid168,residence168,drive168} from './manor-survey.js';
export const manorOrigin=[547.99,-1440.533];
const d=Math.hypot(31.363,.637);
export const manorAxis=[31.363/d,.637/d];
const [a,b]=manorAxis,[ox,oy]=manorOrigin;
export const at168=(u,t)=>[ox+u*a-t*b,oy+u*b+t*a];
export const local168=(x,y)=>[(x-ox)*a+(y-oy)*b,(y-oy)*a-(x-ox)*b];
export const manorLot=[[548.39,-1440.874],[582.348,-1440.18],[583.042,-1385.468],
  [583.521,-1377.913],[547.259,-1378.264],[546.562,-1377.313],[513.02,-1377.25],
  [513.558,-1409.182],[524.285,-1409.018],[524.391,-1410.428],[548.29,-1410.326],
  [548.621,-1431.608],[547.979,-1431.687]];
export const surveyTrees=[[535.438,-1404.975],[529.215,-1405.025]].map(p=>local168(...p));
export const site168=manorLot.map(p=>local168(...p));
// Three pairs of Queen balconies differ by more than 2 m from the
// simplified massing. LiDAR slab edges at 92.95 and 95.54 and the two
// BIA frontage photographs put the centres on a 10.12 m rhythm.
export const bays168=[5.90,16.02,26.14];
export const queenFace=queen168.map(([x,y],j)=>{
  if(j===0||j>=13)return [x,y];
  const i=Math.floor((j-1)/4),right=(j-1)%4>=2;
  return [bays168[i]+(right?2.057:-2.057),y];
});
export const manorCaps=[queenFace,mid168,residence168,drive168,ground168]
  .map(p=>p.map(q=>at168(...q)));
export const basement={l:1.117,r:3.728,first:2.413,count:17,tread:.279,rise:.167,top:.234,end:8.109};
const {l,r,first,count,tread,rise,top,end}=basement;
export const basementZ=t=>top-Math.min(count,Math.max(0,Math.floor((t-first)/tread+1e-9)+1))*rise;
export const basementHole=[[l-.073,first-.156],[r+.074,first-.156],[r+.074,end+.231],[l-.073,end+.231]];
export const apronZ=t=>t<=23.65?.216:t<30.09?.216-(t-23.65)*.029/6.44:
  t<=38.683?.187:t<46.701?.187-(t-38.683)*.062/8.018:.125;
// The recessed doors are cut out of the hull, rather than placed over
// a closed rectangle. A pushed-open shop door and clothing rail stand
// beside the stair. Walking space in front of all four stores is shared.
export const marketRack=[1.483,.184,1.881,.948];
export const opteaqEntrance=[7.976,9.433,1.864];
export const steakDoor=[15.863,17.041,1.834];
export const pizzaDoor=[25.453,27.204,1.699];
export const corner=[30.989,-.276,31.456,.397];
export const patioShield=[18.013,-.272,21.119,-.167];
export const noodleBenches=[[29.342,12.947,29.712,14.034],[29.342,14.057,29.712,15.144]];
export const shopBench=[21.583,1.028,24.956,1.516];
export const canopyShop=[20.799,.336,.951];
export const foldingSigns=[
  [3.328,-.079,-.314,.652,.676],[8.281,.389,-.266,.625,.612],
  [16.474,.496,-.502,.692,.63],[21.658,-.127,-.527,.649,.587],
  [25.609,.133,-.253,.725,.681],[29.518,.021,-.442,.693,.623],
  [31.96,-.214,-.721,.686,.643],[36.2261,.9176,-.622,.58,.448],[36.1135,2.5132,-1.334,.58,.448],
  [30.711,7.061,-.167,.58,.448],
];
// Temporary parking occupancy, read from the 2025 orthophoto.
// The north alley remains continuous. Driveway u=23.65…27.68 is free.
export const parked168=[
  [-31.167,61.255,1.565,0x474b54],[-18.244,61.185,-1.561,0xadafae],
  [-7.817,61.095,1.578,0x343336],[3.485,59.216,-1.581,0xd9d8ce],
  [17.082,59.429,1.57,0x6a2924],[22.662,59.156,-1.558,0x2b3942],
  [30.716,59.169,1.539,0xadafae],
];
export const pot168=[[35.712,41.072,.449],[35.736,42.612,.432],
  [34.581,41.081,.39],[34.606,42.368,.399]];
export const enc168=[30.917,26.846,34.545,30.163];
const front=([x,u,t])=>[[x,1.531],[x,t],[u,t],[u,1.531]];
const storeHull=[ground168[0],[l,1.541],[l,first],[l+.081,first],[l+.081,end-.242],[r-.08,end-.242],
  [r-.08,first],[r,first],[r,1.541],...front(opteaqEntrance),...front(steakDoor),...front(pizzaDoor),
  ...ground168.slice(1,5),
  // A covered entrance for the building is recessed between the
  // loading doors and the curved return. It opens onto the through drive.
  ground168[5],[23.633,35.912],[22.695,35.911],[22.698,39.932],[23.64,39.932],
  ...ground168.slice(6,-1),[.597,-.279],[.628,-.665],[1.047,-.665],[1.047,-.286],ground168.at(-1)];
const rect=(x,y,r,t)=>[[x,y],[r,y],[r,t],[x,t]];
const turn=([x,y,angle,w,d])=>rect(-w/2,-d/2,w/2,d/2).map(([u,t])=>
  [x+u*Math.cos(angle)-t*Math.sin(angle),y+u*Math.sin(angle)+t*Math.cos(angle)]);
const round=([x,y,r])=>Array.from({length:10},(_,i)=>[x+r*Math.cos(.62831853*i),y+r*Math.sin(.62831853*i)]);
export const manorSolids=[storeHull,...piers168,...pot168.map(round),
  rect(1.117,1.581,1.851,1.708),rect(3.163,.415,3.671,1.72),
  rect(...marketRack),rect(...corner),rect(...patioShield),rect(...shopBench),...noodleBenches.map(p=>rect(...p)),rect(enc168[0]-.027,enc168[1]-.162,enc168[2]+.037,enc168[3]+.082),
  round([canopyShop[0],canopyShop[1],.168]),...foldingSigns.map(turn),
  ...parked168.map(([x,y,angle])=>turn([x,y,angle,4.74,2.08])),
].map(p=>p.map(q=>at168(...q)));
export function manorGrade(x,y){
  if(x<513||y< -1440.91||x>583.53||y> -1377.24||!within(manorLot,x,y))return;
  const [u,t]=local168(x,y);
  if(u>=l-.079&&u<=r+.079&&t>=1.506&&t<=end+.189)return basementZ(t);
  return apronZ(t);
}
