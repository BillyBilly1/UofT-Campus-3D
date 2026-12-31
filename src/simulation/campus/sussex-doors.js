// 658, 660, 662 Spadina. Face 18 of the Sussex podium runs 10 mm east
// over 27.11 m. Test the stiles, pull posts and lugs in the actual plane
// of the two glazed leaves. The wall raster rounds these small parts up
// to complete cells and splits a single pull across neighbouring cells.
import {bodyRadius} from '../barriers.js';
const length=Math.hypot(.01,27.11),c=27.11/length,s=.01/length;
const centre=[0,7.112,13.986,20.773].slice(0,-1).map((a,i)=>
  (a+.441)*.75+([7.112,13.986,20.773][i]-.451)*.25);
const cap=(offset)=>Math.sqrt(Math.max(0,bodyRadius**2-offset**2));
export function sussexDoor(x,y){
  if(x<124.88||x>125.48||y<247.23||y>262.72)return;
  const u=(y-246.02)*c+(x-125.87)*s;
  const dx=(x-125.87)*c-(y-246.02)*s+.928;
  for(const k of centre){
    const d=Math.abs(u-k);
    if(d>.704)continue;
    const jamb=Math.min(d,.871-d);
    const bar=Math.abs(d-.178);
    const limit=Math.max(
      bodyRadius,
      .089+cap(Math.max(0,jamb-.059)),
      .183+cap(Math.max(0,bar-.025)),
      .179+Math.sqrt(Math.max(0,(bodyRadius+.023)**2-bar**2))
    );
    // The left return at 658 alone intersects the upper shoulder
    // slice. Its corner comes from the packed podium triangles.
    if(k===centre[0] && u<k && .8469-d<bodyRadius &&
       dx<=.2318+cap(.8469-d))return true;
    return dx<=limit;
  }
}
