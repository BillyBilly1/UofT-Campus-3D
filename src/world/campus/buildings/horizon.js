import {linkApproach} from '../streets/college-returns.js';
import {ShapeUtils,Vector2} from 'three';
import {westCollege} from '../streets/college-west-survey.js';
import {tri} from './botany.js';
import { stationBase } from './site-ground.js';
import { block, group, M } from '../../../engine/geometry/context.js';
import { rod, quad, steel, iron2 } from '../core/geometry.js';
import { V } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { southStrip } from './campus.js';

// College's end survey uses a rotated normal. At the first section
// east of McCaul the independent road, paths and tracks all use x=659.
function collegeJoint() {
  const point=(t,d,z)=>{
    const n=Math.hypot(52.374,.26);
    const x=644.94-d*.26/n, y=-400.74+d*52.374/n;
    return new V(x+(659-x)*t,y+(-400.665+d-y)*t,z);
  };
  const kerb=(side,t,u,h)=>{
    const y=side>0?-390.807:-410.817;
    // End on the same surveyed normal as the asphalt and TTC tracks.
    const x=644.94-(y+400.74)*.26/52.374;
    return new V(x+t*(659-x),y+t*(-400.665+side*10.12-y)+u*side,h);
  };
  const strip=(l,r,m)=>quad(l(0),l(1),r(1),r(0),m);
  strip(t=>kerb(-1,t,0,t?.174:.021),t=>kerb(1,t,0,t?.174:.021),new M(0x69686b,.0213));
  for(const s of [-1,1]) {
    const band=(a,b,m)=>strip(...(s>0?[a,b]:[b,a]),m);
    const foot=t=>kerb(s,t,0,t?.182:.156);
    band(foot,t=>kerb(s,t,4.04,t?.182:.156),new M(0xb4ac9f,.0214));
    band(t=>kerb(s,t,0,t?.174:.021),foot,new M(0x8e8a86));
    const bar=(d,w,g,z,h,m,shift=0)=>strip(
      t=>point(t,d-(t?g:w)+(t?0:shift),t?h:z),
      t=>point(t,d+(t?g:w)+(t?0:shift),t?h:z),m);
    bar(s*1.65,1.64,1.63,.023,.175,new M(0x85817f,.0214));
    rod(point(0,s*1.65,5.94),point(1,s*1.65,6.102),.019,new M(iron2),5);
    for(const w of [-.7475,.7475]){
      bar(s*1.65+w,.097,.0785,.026,.184,new M(0x343337));
      bar(s*1.65+w,.0355,.0345,.032,.191,new M(0xaaa8a1,.6),.022);
    }
  }
}
export function roadReturns() {
  group('Horizon / College and south approach streets');
  let road = (a, b, half, rail) => {
    let u = b.sub(a).unit(),
      n = Z.cross(u);
    let at = (x, y, z) => {
      // Match the authored College track bed and the south survey edge.
      const rise=a.y<-440 ? .009 : 0;
      return a.add(u.scale(x)).add(n.scale(y)).add(Z.scale(z+rise));
    };
    let len = b.sub(a).len();
    const asphalt=new M(0x666568,.0213);
    const lead=rail?0:linkApproach(a,b,half,at);
    if(lead===null)return;
    southStrip(at(lead,0,.012),at(len,0,.012),half*2,asphalt);
    for (let s of [1, -1]) {
      let t = s * half;
      if(!rail){
        southStrip(at(lead,t+s*2.06,.114),at(len,t+s*2.06,.114),4.12,new M(0xb4ac9f,.0214));
        quad(at(lead,t,-.154),at(len,t,-.154),at(len,t,.116),at(lead,t,.116),new M(0x8e8a86));
      }
      if (rail) {
        southStrip(at(0, s * 1.65, 0.013), at(len, s * 1.65, 0.013), 3.26, new M(0x85817f, 0.0214));
        rod(at(0, s * 1.65, 5.94), at(len, s * 1.65, 5.94), 0.022, new M(iron2), 5);
        for (let w of [-0.7475, 0.7475]) {
          let y = s * 1.65 + w;
          southStrip(at(0, y, 0.022), at(len, y, 0.022), 0.157, new M(0x343337));
          southStrip(at(0, y, 0.029), at(len, y, 0.029), 0.069, new M(0xa0a2a1, 0.59));
        }
      }
      if(!rail)for (let x = 13; x < len - 4; x += 31.31) {
        let p = at(Math.max(x,lead+.9), t + s * 0.434, 0.111);
        rod(p.clone(), p.add(Z.scale(8.515)), 0.143, new M(0x666561), 7, 0.072);
        rod(p.add(Z.scale(8.49)), p.add(Z.scale(8.617)).sub(n.scale(2.111 * s)), 0.063, new M(steel), 6);
        block(p.x-.143,p.y-.143,p.x+.143,p.y+.143);
      }
      for (let x = 2; x < len - 3.8; x += 6.1) {
        if(x<lead)continue;
        southStrip(at(x, s * half * 0.417, 0.023), at(x + 3.35, s * half * 0.417, 0.023), 0.127, new M(0xd8d6ca));
      }
    }
  };
  road(new V(96,-381.28),new V(-195,-381.28+291*3.05/283.3),10.1,true);
  // Anchor the catenary to the actual standard on the opposite
  // sidewalk. Both ends share the same span even on a skew section.
  for(const pair of westCollege.standards) {
    const [a,b]=pair.map(([,x,y],i)=>{
      const p=new V(x,y,.114);
      block(x-.143,y-.143,x+.143,y+.143);
      rod(p.clone(),p.add(Z.scale(8.515)),.143,new M(0x666561),7,.072);
      const arm=new V(.010766,1,0).unit().scale(i?-2.111:2.111);
      rod(p.add(Z.scale(8.49)),p.add(Z.scale(8.617)).add(arm),.063,new M(steel),6);
      return p.add(Z.scale(6.131));
    });
    rod(a,b,.018,new M(iron2),5);
  }
  for(const rings of westCollege.walk){
    const loops=rings.map(r=>r.map(p=>new Vector2(...p)));
    const faces=ShapeUtils.triangulateShape(loops[0],loops.slice(1));
    const pts=loops.flat().map(p=>new V(p.x,p.y,.114));
    for(const [a,b,c]of faces)tri(pts[a],pts[b],pts[c],new M(0xb4ac9f,.0214));
  }
  for(const [[x,y],[u,v]] of westCollege.lips)
    quad(new V(x,y,.114),new V(u,v,.114),new V(u,v,.012),new V(x,y,.012),new M(0x8e8a86));
  collegeJoint();
  road(new V(398.35, -441), new V(398.50, -456.04), 4.2, false);
  road(new V(494, -450), new V(494.15, -456.04), 5.88, false);
  road(new V(592.8, -450), new V(592.88, -456.04), 4.14, false);
  stationBase(-239, -723, 1042, -274, -0.237, new M(0x918a7b, 0.0214));
}
