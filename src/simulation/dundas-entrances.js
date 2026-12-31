import {willisonLevel} from './willison-entrance.js';
// 140184 edge 1, after the 1.586 m ground-storey setback. Door leaf
// widths and the two stone risers at 546 are estimates. The studio
// stair remains a separate entrance at the western end.
const span=Math.hypot(11.84,.16),c=11.84/span,s=.16/span;
function door(u,w,z,d=.544){
  return {u,c,s,w,z,d,x:-122.52+c*u-s*d,y:2.636+s*u+c*d};
}
export const dundasDoors={
  studio:door(1.0435,1.054,.145),
  club:door(4.233,1.706,.145),
  side:door(5.885,1.121,.145),
  kitchen:door(7.531,1.167,.397,.683)
};
export function dundasLevel(x,y){
  // The two swept strips along the shallow bend otherwise leave
  // a 0.1–0.3 m remnant of road height under the lobby approach.
  if(x>=-61.31&&x<=-38.97&&y>=-79.037&&y<=-76.411)return .145;
  if(x>=-92.71&&x<=-88.406&&y>=-80.941&&y<=-77.903){
    const step=willisonLevel(x,y);
    if(step!==undefined)return step;
  }
  // The stepped northern apron of 140667 extends farther south than
  // the road shoulder at the western four Dundas doorways.
  if(x>=-161.807&&x<=-144.009&&y>=-37.914&&y<=-23.098)return .145;
  if(x< -116||x> -114||y<1.5||y>3.8)return;
  const a=dundasDoors.kitchen;
  const p=x-a.x,q=y-a.y;
  if(Math.abs(p*c+q*s)>.716)return;
  const t=p*s-q*c-a.d;
  if(t>1.169||t<-.832)return;
  return t>.837?.271:a.z;
}
