// The two former survey limits were 411.17 and 415. The full width
// of the Queen road packet ends at 419.17 in the common Campus datum.
import {east,north} from '../../spadina-origin.js';
import {southRoads,pavementHeight,sectionAt} from '../../spadina.js';
const road=southRoads.find(q=>q.name==='Queen St W');
const cross=southRoads.find(q=>q.name==='Soho St');
export const outer=x=>{
 const [c,r,w]=sectionAt(road,x-east);
 return c+r+w+north;
};
export const corner=y=>{
 const [c,r,w]=sectionAt(cross,y-north);
 return c+r+w+east;
};
const unit=a=>Math.min(1,Math.max(0,a));
export const joinZ=(x,y)=>.1469+.0701*unit((x-401.25)/9.398)*unit((y-outer(x))/5.023);
export const ceiling=x=>x<410.729?-1433.612:-1433.516;
export function sohoFloor(x,y) {
 if(x<401.19||x>419.17||y< -1462.14||y> -1433.066)return;
 const [c,r,w]=sectionAt(road,x-east);
 if(Math.abs(y-north-c)<=r+w+.001) {
   if(y< -1457.84&&x<418.17)return;
   // The old limit discarded the northern footway as well as the tracks.
   return pavementHeight([road],x-east,y-north);
 }
 if(x<=415&&x>=corner(y)&&y>outer(x)&&y<=ceiling(x))return joinZ(x,y);
 // The first new triangles at the Black Bull are graded between the
 // surveyed western edge of the slab and the 217 mm public threshold.
 if(x>=415&&x<=419.17&&y>outer(x)&&y< -1434.12)return joinZ(x,y);
}
export const stop={x:415.018,y:-1439.537,dx:.999922,dy:-.01249};
export const eastTree=[419.662,-1439.674],westTree=[411.239,-1440.033];
export const furniture=[
 ['bin',[408.62,-1439.131,.999922,-.01249,'WR5']],
 ['light',[417.325,-1441.067,.999922,-.01249]],
 ['stopPole',[416.788,-1441.232,.999922,-.01249]],
];
export const panels=[
 [-1.971,.593,1.971,.673],
 [-2.015,-.679,-1.912,.646],
 [1.907,-.621,2.017,.645],
 [.012,.088,1.506,.497]
];
export const westOak=[...westTree,stop.dx,stop.dy,15,25,0,'Tree Pit'];
// The surveyed trees remain in groves. The west buildings supply their
// individual grates and the raised terrace around the 168 John courtyard.
const terraceTrees=[[535.438,-1404.975],[529.215,-1405.025]];
export const replacedBeds=[
 [447.169,-1440.186],[454.409,-1439.904],[437.163,-1440.1],
 [519.891,-1444.251],[527.922,-1444.45],[535.914,-1443.948],[544.617,-1444.783],
 ...terraceTrees
];
export function treeFoot(x,y){
 if(y> -1405.1&&y< -1404.9&&terraceTrees.some(([u,v])=>x===u&&y===v))return .187;
 return sohoFloor(x,y);
}

