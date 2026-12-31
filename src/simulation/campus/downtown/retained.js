import {intersectsSection} from './clipped-walls.js';
import { DistrictIndex } from './spatial.js';
import { stairWalls } from './stair-sections.js';
import { lowReturns } from './podium-edges.js';
import { wallsBySite } from './retained-sections.js';

// The outer street masks used to stop the player before these façades.
// In the expanded district the back lanes, gates and courts all need
// their own wall tests. Expand only the traces near the current walker.
const index=new DistrictIndex();
for(const [,walls] of [...wallsBySite,...lowReturns]){
  for(const [l,b,r,t,data] of walls) {
    index.put(l/1000,b/1000,r/1000,t/1000,{l,b,r,t,data});
  }
}
const landings=Array.from({length:14},()=>new DistrictIndex());
for(const [bands,footprints] of stairWalls)for(const [l,b,r,t,data] of footprints){
  const item={l,b,r,t,data};
  for(const k of bands)landings[k].put(l/1000,b/1000,r/1000,t/1000,item);
}
export function retainedWall(x,y,level){
  const source=level===undefined?index:landings[Math.min(13,Math.max(1,Math.floor(level*10)))];
  return intersectsSection(source,x,y);
}
