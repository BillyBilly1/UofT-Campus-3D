// Contains information licensed under the Open Government Licence –
// Toronto. City 2025 ortho and OSM w695649258/259, w680230313. The two
// southern arms have different markings. Keep steel clear at turnouts.
import { v, quad, M } from '../buildings/bloor/detail.js';
import { returnGrade } from './returns.js';
const stripe=new M(0xe4e1d8,.118);
function crossing(l,b,r,t,grade) {
  const p=(x,y)=>v(x,y,grade(x,y)+.004);
  quad(p(l,b),p(r,b),p(r,t),p(l,t),stripe);
}
export function collegeSouthCrossings(){
  const z=(x,y)=>returnGrade(x,y,.129);
  // McCaul has paired edges. Intersections of the two bands with the
  // welded castings differ through the turnout. Keep 47 mm clearance.
  const edges=[
    [-416.21,[[687.047,689.021],[691.642,692.886],[695.361,698.7]]],
    [-413.16,[[687.047,688.341],[688.749,689.899],[691.774,692.727],[696.143,698.7]]],
  ];
  for(const [y,pieces] of edges)for(const [l,r] of pieces) crossing(l,y,r,y+.146,z);
  // Bay south. Stations avoid the track junction and its channel.
  for (let i=0;i<15;++i) {
    const x=1327.677+i*1.048;
    if(x+.51>1332.153 && x<1339.591)continue;
    crossing(x,-417.72,x+.51,-414.29,z);
  }
}
