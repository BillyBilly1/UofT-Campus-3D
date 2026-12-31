// 575 Bay / 55 Dundas West. Local abscissa runs east, ordinate south.
// City of Toronto 3D Massing, 50H_SOUTH_3 feature 68. The south return
// ends where the separately measured hotel meets it. Only the roof and
// its edge beam project past the hotel lot. Do not claim the whole mall.
const c=.9999955537,s=.002982;
export function schoolXY(u,d){
  return [1355.998+c*u+s*d,-1008.356+s*u-c*d];
}
export function schoolUV(x,y){
  x-=1355.998;y+=1008.356;
  return [c*x+s*y,s*x-c*y];
}
// Eastern coping overhang. The wall below (100.609) is inset by over half a metre.
export const roofLine=[[0,0],[101.098,0],[101.238,74.273],[.498,74.932]];
export const bayWall=d=>d*.498/74.932;
export const southWall=u=>74.932-(u-.498)*.655/100.111;
// f11713–11736 & f11746–11780. Door sets are the inset lines, not the
// slab above. The back of each set lies on the collision boundary.
export const dundasDoors=[
  [15.164,19.33,1.651,1.625],[21.261,25.426,1.611,1.585],
  [51.917,56.336,1.319,1.319],[57.403,61.822,1.318,1.318],
  [70.788,82.521,1.319,1.319]
];
export const bayDoors=[
  [12.674,14.199,1.014],[20.091,21.616,1.014],[22.988,24.512,1.014],
  [41.124,45.238,1.421],[53.925,55.449,1.014],
  [61.342,62.867,1.014],[64.239,65.763,1.014]
];
export const cutCorner=[[.029,4.343],[4.153,0]];
export const atriumFoot=[[90.394,0],[90.381,.861],[100.235,2.314],[100.25,11.371],[100.604,11.803]];
export const columns=[[100.147,3.282,.432],[100.147,11.816,.431],[100.203,20.353,.432]];
export const innerColumns=[[92.13,7.67,.359],[92.157,16.508,.359],[98.079,17.58,.359],[94.31,23.847,.359]];
const eastEnd=100.609;
export const bayService=[[.44,66.271],[20.861,66.137],[20.913,73.935],[.492,74.068]];
// Ticket controls are placed behind the pedestrian crossing.
export const bayDividers=[[4.213,69.854,11.172,70.312],[17.775,69.862,20.894,70.318]];
export const rampBars=[9.631,11.914];
// Window piers, display cabinets, services and gate actuators. All
// rectangles are in the same east/south frame as the visible fittings.
export const northDisplayPiers=[1.532,7.841,9.406];
export const northDisplayCases=[2.27,5.42,8.54];
export const schoolEquipment=[
  ...northDisplayPiers.map(x=>[15.164-x-.184,.168,15.164-x+.203,.573]),
  ...northDisplayCases.map(x=>[15.164-x-.445,.274,15.164-x+.445,.875]),
  [67.499,.101,67.869,.838],
  ...[1.549,4.694].map(x=>[90.394-x-.167,.153,90.394-x+.167,.723]),
  ...[6.91,36.479].map(a=>[100.608,74.277-a-1.292,100.899,74.277-a-.337]),
  ...[8.932,42.249].map(a=>[a+.948,74.932-a*.00655,a+1.204,75.274-a*.00655]),
  ...rampBars.map((u,i)=>[u-.229,(i?70.073:66.392)+.061,u+.22,(i?70.073:66.392)+.419])
];
export const lowerSchool=[
  ...cutCorner,
  ...dundasDoors.flatMap(([l,r,d,e])=>[[l,0],[l,d],[r,e],[r,0]]),
  ...atriumFoot,[eastEnd,southWall(eastEnd)],[64.799,74.511],
  [.498,74.932],
  ...bayService.slice().reverse(),
  ...bayDoors.slice().reverse().flatMap(([l,r,h])=>[
    [bayWall(r),r],[bayWall(r)+h,r-.007],[bayWall(l)+h,l-.007],[bayWall(l),l]])
];
export const schoolGround=lowerSchool.map(p=>schoolXY(...p));
// Open air at L7 through L9. 2023 elevation returns, clockwise on the
// page. The two south intrusions are breakout rooms and the stair shaft.
export const garden=[
  [12.52,35.18],[13.94,35.47],[15.32,36.13],[18.84,38.07],[19.86,38.52],
  [20.782,38.765],[28.968,38.72],[30.29,38.539],[31.44,38.141],
  [32.83,37.425],[41.884,31.69],[43.33,30.916],[44.92,30.273],
  [46.49,29.947],[48.26,29.829],[58.913,29.758],[65.684,34.341],
  [65.817,53.922],[58.134,53.97],[58.116,51.423],[48.202,51.489],
  [48.219,54.039],[39.773,54.096],[39.762,52.196],[20.426,52.326],
  [20.439,54.327],[12.649,54.379]
];
