// Gould meets the TMU precinct after the last 92 m Yonge arm. Use
// exactly its surveyed cross section at the join. Further north the
// legacy street cells have a second strip of paving and its kerb.
import {gould} from '../../world/campus/buildings/yonge-returns/garden.js';
import {armY, intersections, roadHeight} from './yonge-profile.js';

const junction=intersections.find(j=>j.arms.some(a=>a.name==='Gould St'));
const arm=junction.arms.find(a=>a.name==='Gould St');
const west=junction.x+arm.length, cy=armY(junction,arm,arm.length), r=arm.r;
const z=roadHeight(cy)+.136;
export const gouldZ=.312;
export const precinct=gould.filter(([x])=>x>1670);
const [east,bottom]=precinct[0];
const [ax,ay]=precinct.at(-1), [bx,by]=gould.find(([x,y])=>x<1650&&y> -852);
const north=x=>ay+(by-ay)*(x-ax)/(bx-ax);
precinct.push([east,north(east)]);
const top=cy+r+2.91;
// Each row is [ordinate at the arm, ordinate at the square, level
// south of the next row]. Left and right of the ramp the kerb and
// walk meet the flush precinct independently.
export const gouldRows=[
  [cy-r-2.91,bottom,z+.129],
  [cy-r-.18,cy-r-.18,z+.131],
  [cy-r,cy-r,z],
  [cy+r,cy+r,z+.131],
  [cy+r+.18,cy+r+.18,z+.129],
  [top,top,.201],
  [-854.4894,-854.4894,.308],
  [-854.2494,-854.2494,.292],
  [-852.4266,-852.4266,.180],
  [north(west),north(east)],
];
export const gouldRamp=[
  [west,gouldRows[0][0]], [east,bottom], [east,north(east)], [west,north(west)],
];
export function gouldLevel(x,y) {
  if(x<west-8||x>east||y<cy-r-3||y>north(east))return;
  if(x<west){
    const d=Math.abs(y-armY(junction,arm,x-junction.x));
    if(d<=r+2.91)
      return roadHeight(y)+.017*(x-west+8)+(d<=r?0:d<=r+.18?.131:.129);
    return;
  }
  const f=(x-west)/(east-west);
  let prior;
  for(const [a,b,h] of gouldRows) {
    if(y<a+(b-a)*f)return prior==null?undefined:prior+(gouldZ-prior)*f;
    prior=h;
  }
}
