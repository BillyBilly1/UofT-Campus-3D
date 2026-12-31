// Bell Trinity Square. The diagonal lobby grid is fixed by the 2026 atrium
// roof. Local x goes towards Albert Street, local y towards Trinity Square.
import { shell, bearings, site } from './bell-survey.js';
import { links } from './osm-trinity.js';
export { shell, bearings, site };
export const [rearWest,rearEast,frontEast,frontWest]=shell.bridge;
export const width=Math.hypot(frontEast[0]-frontWest[0],frontEast[1]-frontWest[1]);
export const depth=Math.hypot(rearWest[0]-frontWest[0],rearWest[1]-frontWest[1]);
const ex=(frontEast[0]-frontWest[0])/width,ey=(frontEast[1]-frontWest[1])/width;
export const point=(u,t)=>[frontWest[0]+ex*u-ey*t,frontWest[1]+ey*u+ex*t];
export const local=(x,y)=>[(x-frontWest[0])*ex+(y-frontWest[1])*ey,
                           (y-frontWest[1])*ex-(x-frontWest[0])*ey];
export const paving=.218,lobby=.251,garage=-3.662;
export const path1=lobby-4.64,path2=path1-3.68;
export const landing=path1+2.4;
export const podium=4.4,second=8.11,north=58.2,south=39.9,roof=32.1;
export const northBody=[point(0,3),...shell.ground.slice(4,9)];
export const southBody=[point(width,3),...shell.ground.slice(1,4).reverse(),shell.ground[0],shell.ground.at(-1)];
export const parkIntake=[1356,-1166.45,1378.91,-1158.60];
export const loading=[1356,-1220.55,1377.31,-1213.30];
export const ramps=[parkIntake,loading];
export const intakeGrade=x=>.132-3.794*Math.min(1,Math.max(0,(x-1356.18)/21.55));
export const dockGrade=x=>.132-1.338*Math.min(1,Math.max(0,(x-1357.28)/19.79));
export const axis=links[350230726];
export const stairs=[
  [axis[0],axis[1],1.65,15,path1,landing],
  [axis[2],axis[3],1.65,14,landing,lobby],
  [...links[1449893785],3,23,path2,path1],
];
export const doorLines=[[4.43,3],[5.106,depth],[59.357,43.21]];
export const turn=[18.26,42.02];
export const stepsCentre=point(12.24,22.11);
export const porch=[rearWest,point(0,56.2),point(width,56.2),rearEast];
export const fenceEast=[[1411.485,-1242.079],[1415.518,-1237.954],[1419.865,-1242.198],[1416.994,-1245.129]];

export const mainAxis=doorLines[0][0]+2.165,gardenAxis=doorLines[1][0]+2.165,
  jamesAxis=doorLines[2][1]+2.165;
export const cross=[39.306,44.624];
export const lobbyRing=[
  point(0,3),point(width,3),point(width,cross[0]),point(52.176,cross[0]),
  point(59.357,37.426),point(59.357,49.175),point(52.176,cross[1]),
  point(width,cross[1]),point(width,depth),point(0,depth),
];
export const well=[
  point(5.187,14.653),point(10.419,14.653),point(10.419,18.459),point(14.378,18.301),
  point(14.707,28.106),point(5.187,28.106),
];
export const returnLanding=[
  point(5.511,26.393),point(14.411,26.101),point(14.433,27.967),point(5.511,27.967),
];
export const lowerBay=[
  point(5.194,14.807),point(14.566,14.807),point(14.566,27.965),point(5.194,27.965)
];
export const egress=[...links[367351309],1.571,29,path1,paving];
// Low-level waits are on platforms at opposite ends of the lower PATH
// staircase. The reduced-level shop bays are separately reserved.
export const cellarEnd=point(63.438,32.955);
export const pathLanding=[point(60.871,30.533),point(63.811,30.321),
  point(64.181,35.219),point(61.186,35.435)];
export const upperEntrance=[point(42.361,31.916),point(44.832,31.738),
  point(45.195,36.627),point(42.61,36.818)];
export const channel=[[0,3],[width,3],[width,depth],[0,depth]];
export const pots=[
  [3.922,14.648],[3.913,20.834],[3.918,26.837],
  [15.929,21.217],[15.932,26.176],[14.383,29.423],
];
export const lobbyLights=[
  [3.851,16.57],[3.871,23.905],[4.012,30.139],[15.883,24.313],
  [17.967,31.798],[20.695,38.174],[2.579,42.581],[8.67,49.654],
];
export const liftOutline=shell.lift.slice(2,31);
export const wallSeats=[
  [1.049,7.293,2.589,12.783],
  [1.011,30.92,2.964,39.529],
  [21.014,13.438,width-.215,23.631],
  [20.343,23.723,width-.208,29.219],
];
export const galleryBox=[5.482,6.111,12.262,8.299];
export const landings=[returnLanding,pathLanding,upperEntrance];

export const depot=[
  [1370.782,-1213.3],[1377.31,-1213.3],[1377.31,-1195.974],[1370.782,-1195.974],
];
export const lowerDeck=[
  [1378.91,-1158.6],[1399.306,-1158.6],[1399.306,-1175.524],[1376.248,-1175.524],
  [1376.248,-1166.45],[1378.91,-1166.45],
];

export const yardGrade=(x,y)=>dockGrade(x)+(dockGrade(1377.31)-dockGrade(x))*Math.max(0,Math.min(1,(y+1213.3)/5.727));
