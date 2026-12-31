// 276–278 Queen Street West. MP128 wraps the entire block, but its
// plane 1 and the 2021 outline separate this reconstructed building.
// Coordinates use the party corner at 280 and the corner opposite 274.
export const rebuiltOrigin=[470.237,-1441.686];
const length=Math.hypot(12.77,.058);
export const rebuiltAxis=[12.77/length,.058/length];
export function rebuiltAt(x,y){
  return [rebuiltOrigin[0]+x*rebuiltAxis[0]-y*rebuiltAxis[1],
    rebuiltOrigin[1]+x*rebuiltAxis[1]+y*rebuiltAxis[0]];
}
export const dormerEnds=[[-.0692,36.7247],[12.2891,36.5366],[12.7932,1.5559]];
export const canopyPost=[9.871,10.758,11.462,12.313];
export const cookiesBoard={x:9.344,y:-.574,w:.587,depth:.662,turn:-1.183};
const turnBoard=(x,y)=>{
  const {x:u,y:l,turn}=cookiesBoard;
  return rebuiltAt(u+x*Math.cos(turn)-y*Math.sin(turn),l+x*Math.sin(turn)+y*Math.cos(turn));
};
export const rebuiltHull=[
  [0,.113],[.496,.113],[.496,.823],[3.108,.823],[3.108,.066],
  [9.871,.066],[9.871,.849],[12.313,.849],[12.313,.015],[12.77,.015],
  dormerEnds[2],dormerEnds[1],dormerEnds[0],[.5014,1.6357],[.456,1.6357],
].map(([x,y])=>rebuiltAt(x,y));
export const rebuiltSolids=[
  rebuiltHull,
  [[-.321,-.367],[.321,-.367],[.321,.367],[-.321,.367]].map(([x,y])=>turnBoard(x,y)),
  [[5.148,-.181],[5.531,-.181],[5.531,.096],[5.148,.096]].map(([x,y])=>rebuiltAt(x,y)),
];
export function rebuiltGrade(x,y){
  if(x<470.18||x>483.01||y< -1441.739||y> -1440.69)return;
  const u=(x-470.237)*rebuiltAxis[0]+(y+1441.686)*rebuiltAxis[1];
  const s=(y+1441.686)*rebuiltAxis[0]-(x-470.237)*rebuiltAxis[1];
  if(s>=-.021&&s<.87&&((u>.485&&u<3.13)||(u>9.839&&u<12.345)))
    return .218+.034*Math.max(s,0);
}
