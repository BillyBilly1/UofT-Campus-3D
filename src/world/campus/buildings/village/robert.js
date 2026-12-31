import { shopWalls,shopRoofs } from './robert-shops.js';
import { eastNorthWalls,eastNorthRoof } from './east-north.js';
import { westNorthWalls,westNorthRoof } from './west-north.js';
import { Face,place } from './joinery.js';
import { schoolWall,schoolRoof } from './lansdowne.js';
import { clementsWalls,clementsRoof } from './clements.js';
import { bartonWalls,bartonRoof,bartonCap } from './barton.js';
import { southEastWalls,southEastRoof } from './south-east.js';
const walls=new Map([...clementsWalls,...bartonWalls,...southEastWalls,...westNorthWalls,...eastNorthWalls,...shopWalls]);
export function robertWall(f,p,i,z,h) {
  const school=p.id>=138885&&p.id<=138889;
  const draw=walls.get(p.id);
  if(!school&&!draw)return false;
  const F=new Face(f,p,i,z,h);
  place(F.origin,f.u.scale(-1),()=>{
    if(school)schoolWall(p.id,F.w,i,z,h);
    else {draw(F);if(!F.done)F.finish()}
  });
  return true;
}
export function robertCap(p,site,roof) {
  return bartonCap(p,site,roof);
}
export function robertRoof(p) {
  schoolRoof(p);clementsRoof(p);bartonRoof(p);southEastRoof(p);westNorthRoof(p);eastNorthRoof(p);shopRoofs(p);
}
