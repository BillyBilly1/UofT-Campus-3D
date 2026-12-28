// Ground-level survey of 9, 11, 15 and 21 Wellesley W. The lobby is set
// behind the outer balcony line and opens off the covered east drop-off.
// The office door is farther west, along the Wellesley street wall.
// The retail plan was registered against the north and south returns and
// the west column line. Paths use +X along the wall and +Y in the unit.
export const northVR=[[1480.365,-5.663],[1471.593,-6.489]];
export const teaWest=[[1465.748,-51.016],[1465.187,-55.046]];
export const teaSouth=[[1470.744,-60.786],[1479.416,-60.377]];
export const vrSide=[
  [1465.089,-12.998],[1465.158,-13.347],[1466.214,-22.706],
  [1467.321,-31.743],[1468.211,-38.65],[1467.629,-41.229],
  teaWest[0],
];
export const laneRetail=[teaSouth[1],[1498.971,-65.862]];
export const officeDoor=[[1484.87,-5.706],[1480.365,-5.663]];
export const lobbyCentre=[1493.108,-7.772];
export const lobbyGate=[[1497.698,-13.811],[1497.686,-8.931]];
export const wheel=[1502.822,-11.629,.621];
export const passengerDrop=[[1507.47,-22.223],[1507.351,-16.627]];
export const parkingWalk=[[1504.417,-3.638],[1501.672,-3.193]];
export const plazaBeds=[
  [1469.24,-1.167,1474.473,-.676],
  [1479.687,-.781,1484.281,-.168],
  [1486.631,-.414,1492.013,.202],
];
const bend=(p,q,r,s,n)=>Array.from({length:n+1},(_,i)=>{
  const a=i/n,b=1-a;
  return [0,1].map(k=>p[k]*b**3+3*a*b*(q[k]*b+r[k]*a)+s[k]*a**3);
});
export const vrCorner=bend(northVR[1],[1467.403,-6.871],[1464.802,-9.429],vrSide[0],9);
export const teaCorner=bend(teaWest[1],[1465.134,-58.247],[1467.459,-60.959],teaSouth[0],8);
export const loadingTurn=bend(laneRetail[1],[1504.079,-66.042],[1507.977,-62.987],[1507.887,-57.863],10);
export const lobbyGlazing=[
  ...bend([1497.686,-8.931],[1497.966,-4.751],[1496.639,-2.541],[1492.982,-2.747],9),
  ...bend([1492.982,-2.747],[1488.812,-2.612],[1487.463,-4.979],officeDoor[0],8).slice(1),
];
export const lobbyReturn=bend(passengerDrop[1],[1504.238,-15.458],[1499.646,-17.883],lobbyGate[0],8);
export const laneWalls=[loadingTurn.at(-1),[1507.797,-54.691],[1507.734,-48.478],[1507.673,-42.359],
  [1507.635,-39.742],[1507.503,-30.024],[1507.474,-25.579],passengerDrop[0],passengerDrop[1]];
export const greenP=[
  ...parkingWalk,...bend(parkingWalk[1],[1500.177,-3.013],[1499.448,-3.839],[1499.663,-5.242],6).slice(1),
  [1499.724,-6.781],...bend([1499.724,-6.781],[1499.716,-8.557],[1502.376,-8.706],[1503.346,-8.628],5).slice(1),
  [1507.176,-8.563],...bend([1507.176,-8.563],[1506.853,-6.317],[1506.177,-4.824],parkingWalk[0],6).slice(1,-1),
];
export const elevenBase=[...northVR,...vrCorner.slice(1),...vrSide.slice(1),teaWest[1],...teaCorner.slice(1),
  ...laneRetail,...loadingTurn.slice(1),...laneWalls.slice(1),...lobbyReturn.slice(1),...lobbyGlazing];
export const bollards=[[1476.317,-5.839],[1479.652,-5.397],[1497.27,-16.747],[1497.687,-14.739]];
export const dropPosts=[[1506.962,-10.241,.381],[1506.942,-14.847,.391]];
