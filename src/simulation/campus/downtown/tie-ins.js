// The former limits of the independent strips cut across real pavements.
// Reuse their exact floor solvers, including their streetcar aprons, raised
// hospital drives and existing shop landings. Only their rendered extents
// are listed, with the new civic and gallery court masks subtracted.
import { axisSurface } from '../axis.js';
import { yongeSurface } from '../yonge.js';
import { linkFloor,linkRoads } from '../../spadina-corridor.js';
import { sectionAt } from '../../spadina.js';
import { DistrictIndex } from './spatial.js';
import { returns } from '../../../world/campus/downtown/streets/returns.js';
// Keep the existing raised 92, 96 and 103 Baldwin shop aprons
// distinct from the lane infill and the depressed curb line.
export function baldwinLanding(x,y) {
  if(x<320.6||x>352||y< -750.68||y> -728.3)return;
  const [c,r,w]=sectionAt(linkRoads[8],x);
  if(Math.abs(y-c)>r+w)return linkFloor(x,y);
}
let index;
export function inheritedSurface(x,y) {
  if (!index) {
    index=new DistrictIndex();
    for(const [owner,path] of returns) index.polygon(path,owner);
  }
  switch(index.at(x,y)){
    case 'market':return linkFloor(x,y);
    case 'axis':return axisSurface(x,y);
    case 'arm':return yongeSurface(x,y);
  }
}
