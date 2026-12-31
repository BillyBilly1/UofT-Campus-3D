// Pole footprints use the same municipal IDs as the electrical model.
// Include the signal push button at waist height where a mast is shared.
import {supports} from '../../../world/campus/downtown/streets/college-masts.js';
const posts=supports.flat().map(([id,x,y,k])=>[x,y,k&2?.409:.385]);
import {signals,lights} from '../../../world/campus/downtown/streets/college-profile.js';
for(const [,x,y] of signals)posts.push([x,y,.389]);
for(const [id,x,y] of lights)posts.push([x,y,id===129578?.435:.398]);
const byX=new Map();
for(const p of posts)for(let j=Math.floor((p[0]-.5)/8);j<=Math.floor((p[0]+.5)/8);j++){
  if(!byX.has(j))byX.set(j,[]);
  byX.get(j).push(p);
}
export function collegePole(x,y,z){
  if(x<658||x>1452||y< -420||y> -378||z<-.36||z>7.8)return false;
  const cell=byX.get(Math.floor(x/8));
  if(cell)for(const [a,b,r] of cell)if((a-x)**2+(b-y)**2<r*r)return true;
  return false;
}

