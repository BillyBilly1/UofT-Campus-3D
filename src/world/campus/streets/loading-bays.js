// Saw the four openings out of the College walk, its vertical kerbs
// and its incised joints. All lanes terminate at the surveyed road edge.
import {loadingBays,loadingLip} from '../../../simulation/campus/station-service.js';
import {bounds} from '../../spadina/road-ribbons.js';
import {M} from '../../../engine/geometry/context.js';
import {V} from '../../../engine/geometry/math.js';
import {quad} from '../core/geometry.js';

export const bayCuts=loadingBays.map(([a,b,rear])=>bounds([
  [a,rear],[b,rear],[b,loadingLip(b)+.001],[a,loadingLip(a)+.001]
]));

export function loadingPaving() {
  const cement=new M(0x89857e,.0214),tar=new M(0x686765,.0213),chalk=new M(0xd7d2bf,.118);
  for(const [a,b,rear,run,z,kind] of loadingBays) {
    const paint=kind==='parking',m=kind==='concrete'?cement:tar;
    const edge=x=>new V(x,loadingLip(x),.021);
    const foot=x=>new V(x,loadingLip(x)-run,z);
    const at=(x,y)=>new V(x,y,z);
    quad(foot(a),foot(b),edge(b),edge(a),m);
    // End cheeks occupy the cut through the old 156 mm walk.
    for(const x of [a,b]) {
      const u=edge(x),v=foot(x),h=y=>new V(x,y,.156);
      const t=Math.max(rear,loadingLip(x)-3.54);
      const wall=q=>quad(...(x===a?q:q.reverse()),cement);
      wall([v,u,h(u.y),h(v.y)]);
      wall([at(x,t),v,h(v.y),h(t)]);
      if(t>rear)wall([new V(x,rear,-.04),new V(x,t,-.04),at(x,t),at(x,rear)]);
    }
    const band=(l,r,surface)=>quad(at(l,rear),at(r,rear),foot(r),foot(l),surface);
    if(paint) {
      // Four individual dividers, all on the parking side of the fence.
      let start=a;
      for(const x of [199.62,202.42,205.22,208.02]){
        band(start,x,m);band(x,x+.078,chalk);start=x+.078;
      }
      band(start,b,m);
    } else band(a,b,m);
    quad(new V(a,rear,-.04),new V(b,rear,-.04),at(b,rear),at(a,rear),m);
  }
}
