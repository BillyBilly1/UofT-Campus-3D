// Packed station boundaries, shared by the stop bars, turn pocket and
// paint beneath the transit right of way. Only the offline build uses
// these convex half planes. The controller reads its ordinary profile.
import * as section from '../../../../simulation/campus/axis-profile.js';
import {v} from '../../buildings/bloor/detail.js';
import {mask} from './joins.js';

function medianStations(a,b) {
  // The extended district samples curved ends at equal angles. Older
  // campus-only packages retain their 1.23 m longitudinal stations.
  const stations=Reflect.get(section,'islandSpans');
  if(stations)return stations(a,b);
  const n=Math.ceil((b-a)/1.23);
  return Array.from({length:n+1},(_,i)=>a+i*(b-a)/n);
}
export function medianEdges(){
  const edges=[];
  for(const [,a,b] of section.islands){
    let prior;
    for(const y of medianStations(a,b)){
      const [x,,m]=section.profile(y);
      const r=section.islandWidth(y,m);
      const row=r>1e-7?[v(x-r,y),v(x+r,y)]:[v(x,y)];
      if(prior)edges.push(mask([...prior,...row.toReversed()]));
      prior=row;
    }
  }
  return edges;
}

export function inRange(cuts,a,b,l=-Infinity,r=Infinity){
  return cuts.filter(m=>m.bottom<b&&m.top>a&&m.left<r&&m.right>l);
}
