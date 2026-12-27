import { segment, rod, v, Z, bronze, ash, light } from '../../park-east/common.js';
export { parkStairs } from '../../../../../simulation/campus/quad-park.js';

// Position the tread nosings at exactly the same distances as parkLevel.
// A rail is a separate solid so a wood porch can use turned spindles.
export function stairFrame(p) {
  const h=p.half;
  return segment([p.x-p.ny*h,p.y+p.nx*h],[p.x+p.ny*h,p.y-p.nx*h]);
}
export function stair(p,m=ash,edge=light) {
  const f=stairFrame(p),z=p.base+p.count*p.rise;
  f.ledge(0,f.width,.052,z,-.168,p.depth,m);
  for(let i=0;i<p.count;i++) {
    const y=p.depth+i*p.tread,t=z-i*p.rise;
    if(i>0) f.ledge(0,f.width,.062,t,y-p.tread,y,m);
    f.ledge(-.014,f.width+.014,t-.051,t+.003,y-.177,y+.022,edge);
  }
}
export function stairRails(p,m=bronze,h=.914,sides=[-1,1]){
  const f=stairFrame(p), z=p.base+p.count*p.rise;
  for(const side of sides) {
    const u=p.half+side*(p.half-.088);
    const a=f.at(u,z,p.depth), b=f.at(u,p.base+p.rise,p.depth+(p.count-1)*p.tread);
    for(const q of [f.at(u,z,.277),a,b]) rod(q,q.add(Z.scale(h)),.032,m,7);
    rod(f.at(u,z+h,.258),a.add(Z.scale(h)),.033,m,7);
    rod(a.add(Z.scale(h)),b.add(Z.scale(h)),.033,m,7);
    rod(b.add(v(0,0,h)),b.add(v(0,0,h)).add(f.n.scale(.216)),.033,m,7);
  }
}
