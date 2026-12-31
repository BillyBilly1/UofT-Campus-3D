// A sightline beyond 365 Queen West. Register the junctions against
// Toronto Centreline 10486298, 10486221, 14676249, 8041181, 20139610,
// 60052177 (Open Government Licence – Toronto). Continue the existing
// alignment and road section at x=267. The offset at 278.5 preserves the
// four rail profiles' endpoint normals. The intermediate track alignment,
// masts and kerb radii are estimates. No route or play boundary changes.
import {group} from '../../../engine/geometry/context.js';
import {way,network,sectionAt} from '../../../simulation/spadina.js';
import {paving} from '../../spadina/paving.js';
import {track,span} from '../../spadina/rail.js';
import {v,quad,pole,zinc,M} from './kit.js';

const bed=new M(0xb5a895,.0214),joint=new M(0xaba297,.0214);
const points=[[267,-489.557],[278.5,-489.4955],[353.0086,-489.7767],
              [439.0745,-489.5737],[488.9366,-489.1928]];
// StreetBase ends at local y=-440. Spadina South lot tiles end at
// x=-232+11*48=296. The Campus axis substrate begins at 684-152.17.
// Meet both surfaces by their edges. A downward return covers their
// 19–35 mm lower datum without adding an overlapping horizontal cover.
// This belongs with the temporary continuation and leaves the surveyed
// track bed, every walk, and all access tests unchanged.
function foundation(){
  const lane=new M(0x807b70,.0213),z=-.009,edge=531.83;
  group('皇后西街东段 · 地表衔接');
  for(let x=296;x<edge;x+=48){
    const r=Math.min(edge,x+48);
    for(let y=-714;y< -440;y+=48){
      const n=Math.min(-440,y+48);
      quad(v(x,y,z),v(r,y,z),v(r,n,z),v(x,n,z),lane);
      if(n===-440)
        quad(v(r,n,-.028),v(x,n,-.028),v(x,n,z),v(r,n,z),lane);
      if(r===edge)
        quad(v(r,y,-.054),v(r,n,-.054),v(r,n,z),v(r,y,z),lane);
    }
  }
}
export function queenRailReturn(){
  foundation();
  const queen=way('Queen St W',false,points,7.44,3.97);
  const streets=network([
    queen,
    way('Beverley St',true,[[-489.7767,353.0086],[-438.7196,352.7088]],3.81,2.106),
    way('John St',true,[[-537.0319,440.4318],[-489.5737,439.0745],[-438.7196,438.8758]],4.29,2.56)
  ]);
  paving(streets,false,'Queen east return');
  group('皇后西街 · 501 past Beverley and John');
  const centre=x=>sectionAt(queen,x)[0];
  const offsets=[-1.54,1.51];
  for(const d of offsets){
    const axis=points.map(([x,y])=>[x,y+d]);
    track(d>0?axis.reverse():axis,1);
  }
  for(let x=267;x<queen.end;x+=2){
    const at=(u,r)=>v(u,centre(u)+r,.0107),b=Math.min(x+1.983,queen.end);
    quad(at(x,-3.26),at(b,-3.26),at(b,3.26),at(x,3.26),(x+139)%8?joint:bed);
  }
  for(const x of [291,319,343,372,401,429,458,488]){
    const y=centre(x);
    for(const s of [-1,1])pole(x,y+s*8.14,.105,7.56,.105,zinc,9);
    span(v(x,y-8.14,7),v(x,y+8.14,7),offsets.map(d=>v(x,y+d,5.74)));
  }
}
