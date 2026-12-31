// Two public cross-galleries finish at the same survey line but have
// different finished levels. Stop each transition at the walking slabs,
// whose edge follows Toronto Centreline rather than a constant X.
import { profile,rise } from '../yonge-profile.js';
export const eastSill=1568.27;
export const galleries=[
 [-1177,-1163.52,.218,12],
 [-1308.31,-1296.61,.215,11]
];
export function yongeEdge(y){
  const [centre,half]=profile(y);
  return centre-half-4.63;
}
export function thresholdZ(u,y,sill){
  return sill+u*(rise(y)+.19-sill);
}
export function linkFloor(x,y){
  if(x<eastSill||x>1574||y< -1308.31||y> -1163.52)return;
  for(const [b,t,h] of galleries)if(y>=b&&y<=t){
    const edge=yongeEdge(y);
    if(x<=edge)return thresholdZ((x-eastSill)/(edge-eastSill),y,h);
  }
}
