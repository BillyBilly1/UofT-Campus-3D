// Local details use a clockwise survey edge, whose tangent points left
// when viewed from the street. The normal points towards the viewer.
import { M, V, B, rod, quad, Z, place, inscription } from '../bloor/detail.js';
import { Front } from '../context-skin.js';
import { reveal } from '../reveals.js';
export { M, V, B, rod, quad, Z, place, inscription, Front, reveal };
export { group, block } from '../../../../engine/geometry/context.js';
export { cap, door, masonry, shop, zinc, black } from '../survey/components.js';
export { pole } from '../../core/geometry.js';
export { glazing, upperPane, shopPane } from '../interiors.js';
export const stone = new M(0xbfb7a8,0.0214), chalk = new M(0xddd6c5,0.0212),
  gravel = new M(0x928e86,0.0213), mortar = new M(0x5d5953,0.0212),
  steel = new M(0x9da2a0,0.46), frame = new M(0x343739,0.37),
  clay = new M(0x894632,0.0215), buff = new M(0xc4ad84,0.0216),
  slate = new M(0x44474b,0.26), navy = new M(0x162c45,0.0219);
export const wall = (x,y,u,v)=>new Front(new V(x,y),new V(u,v));
export const sub = (f,a,b,d=0)=>new Front(f.at(a,0,d),f.at(b,0,d));
export function sign(f,words,x,z,w,h,d,m=frame){
  if(!Number.isFinite(x+z+w+h+d))throw Error("Invalid sign dimensions for "+words);
  place(f.at(x,z,d),f.u.scale(-1),()=>inscription(words,-w/2,0,0,w,h,m));
}
export function postSign(f,x,d,words,number=''){
  const w=1.16;
  for(const u of [x-w/2,x+w/2])rod(f.at(u,0.07,d),f.at(u,2.01,d),0.033,frame);
  f.ledge(x-w/2,x+w/2,0.56,1.96,d-0.045,d+0.045,chalk);
  for(const z of [0.79,1.62])f.ledge(x-w/2,x+w/2,z,z+0.029,d+0.045,d+0.06,frame);
  sign(f,'UNIVERSITY OF TORONTO',x,1.748,0.953,0.081,d+0.058,navy);
  sign(f,words,x,1.17,Math.min(words.length*0.069,1),0.107,d+0.058,navy);
  if(number)sign(f,number,x,0.63,Math.min(number.length*0.052,0.91),0.076,d+0.058,navy);
}
export function grille(f,a,b,z,h,d,m=steel,pitch=0.144){
  f.ledge(a,b,z,h,d-0.07,d,frame);
  for(let u=z+0.05;u<h-0.045;u+=pitch) f.ledge(a,b,u,u+0.041,d,d+0.088,m);
  for(let x=a;x<=b+0.001;x+=(b-a)/Math.max(1,Math.round((b-a)/1.45)))
    f.ledge(x-0.027,x+0.027,z,h,d,d+0.1,m);
}
export function parapet(f,h,m,depth=0.12){
  const w=f.width;
  f.ledge(0,w,h-0.14,h+0.24,-0.24,depth,m);
  sub(f,w,0,-0.24).panel(0,w,h-0.025,h+0.24,0,m);
  f.ledge(-0.02,w+0.02,h+0.24,h+0.311,-0.26,depth+0.04,steel);
}
export function rail(f,a,b,lo,hi,d,m=frame,posts=5){
  for(const z of [0.112,0.956])rod(f.at(a,lo+z,d),f.at(b,hi+z,d),0.032,m);
  for(let j=0;j<=posts;j++){
    const x=a+(b-a)*j/posts,z=lo+(hi-lo)*j/posts;
    rod(f.at(x,z-0.05,d),f.at(x,z+0.963,d),0.024,m,6);
  }
}
// Each handed arch has a front ring and a soffit running back to the window.
export function arch(f,x,z,r,rise,band,d,m=chalk,n=18){
  const P=(a,u,t)=>f.at(x+(r+u)*Math.cos(a),z+(rise+u)*Math.sin(a),t);
  for(let k=0;k<n;k++){
    const a=k*Math.PI/n,b=(k+1)*Math.PI/n;
    quad(P(a,0,d),P(b,0,d),P(b,band,d),P(a,band,d),m);
    quad(P(a,0,d),P(a,0,-0.08),P(b,0,-0.08),P(b,0,d),m);
    quad(P(a,band,d),P(b,band,d),P(b,band,0),P(a,band,0),m);
    if(k)rod(P(a,0,d+0.004),P(a,band,d+0.004),0.009,mortar,4);
  }
}
export function cornice(f,h,m,spacing=0.425){
  f.ledge(0,f.width,h-0.42,h-0.29,-0.048,0.24,m);
  for(let x=0.062;x<f.width-0.142;x+=spacing)f.ledge(x,x+0.131,h-0.29,h-0.096,0,0.274,m);
  f.ledge(-0.1,f.width+0.1,h-0.102,h+0.103,-0.164,0.403,m);
}
