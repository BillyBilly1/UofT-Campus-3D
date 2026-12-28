// Repeated physical components, never a whole frontage. Keep the actual
// opening, reveals and collision in the wall, even if the fitting is culled.
import { prototype } from '../../botany.js';
import { Tree } from '../../../landscape/grove.js';
const types=new Map();
export function beginFittings() { types.clear(); }
export function fit(make,at,yaw=0,xy=1,z=1,reach=65){
  let entries=types.get(make);
  if(!entries)types.set(make,entries=[]);
  entries.push([at,yaw,xy,z,reach]);
}
export function install(grove){
  for(const [make,rows] of types) {
    const id=prototype(grove,make);
    if(!grove.high[id].length||!grove.low[id].length)
      throw Error('Missing architectural fitting detail level for '+make.name);
    for(const row of rows)grove.placements.push(new Tree(id,...row));
  }
  types.clear();
}
