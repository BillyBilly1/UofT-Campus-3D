// The civic step arrays have the same face, landing and run as stepsAt.
// A riser occupies the full width at the old ground plane. It cannot
// be treated as a solid wall in the plane of a higher tread.
import { medicalLevel } from '../../../world/campus/buildings/axis-medical/plan.js';
import { civicLevel } from '../../../world/campus/buildings/axis-civic/plan.js';
export const civicFlights=[
  [1,935,-1336.35,9.5,0,.927,5,.369],
  [1,934,-1177.66,2.71,0,.64,3,.36],
  [1,934,-1165.34,2.71,0,.64,3,.36],
  [1,934.6,-1204.5,12.6,1.22,1.36,7,.32],
  [-1,1019.7,-1226,20.7,.69,1.144,6,.41],
  [0,-1415.1,919.4,2.19,1.87,1.125,6,.337],
  [0,-1375.16,1082,16.66,0,1.17,7,.287]
];
export function porticoHeight(x,y){
  if(x<842||x>1092||y> -535||y< -1420)return;
  if(y> -940)return medicalLevel(x,y)??undefined;
  if(y> -1149||x<916)return;
  // Each 21 mm nosing extends in the direction of the approach.
  for(const [dir,face,centre,width,land,,n,run] of civicFlights){
    const offset=(dir?y:x)-centre;
    if(Math.abs(offset)>width*.5)continue;
    const d=dir?dir*(x-face):face-y;
    if(d<-.25||d>=land+n*run+.021)continue;
    const h=civicLevel(dir?x-dir*.021:x,dir?y:y+.021);
    if(h!==null)return h;
  }
}
export function porticoRail(x,y){
  if(x<916||x>1092||y> -1149||y< -1420)return false;
  for(const [dir,face,centre,width,land,,n,run] of civicFlights){
    const d=(dir?dir*(x-face):face-y)-land;
    const u=Math.abs((dir?y:x)-centre);
    if(Math.hypot(Math.max(0,-d,d-n*run),u-(width*.5-.16))<.282)return true;
  }
  if(x>1018.77&&x<1020.55&&y> -1239&&y< -1213){
    // Eight engaged stone piers in the entrance to 361 University.
    const d=Math.max(0,1019.01-x,x-1020.31);
    for(let i=0;i<8;i++){
      const u=Math.max(0,Math.abs(y+1226+(i-3.5)*3.5)-.34);
      if(Math.hypot(u,d)<.239)return true;
    }
  }
  return false;
}
