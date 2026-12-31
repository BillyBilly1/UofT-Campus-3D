// Individual solids in the Baldwin shop windows. Local x along the counter,
// y into the room. Furniture, stock placement and sizes are interpretations.
import {v,B,quad,tri,pipe,rod,panel,satin,cream,paint,iron,lit,brass,wall} from './detail.js';

// Lathe an oval through the given (height, scale) sections. Join the
// shoulders directly, without buried caps inside every bend.
export function turned(x,y,z,rx,ry,rings,m,n=8){
  const at=(i,[h,r])=>v(x+rx*r*Math.cos(i*2*Math.PI/n),y+ry*r*Math.sin(i*2*Math.PI/n),z+h);
  for(let i=0;i<n;i++){
    const bottom=rings[0],top=rings.at(-1);
    tri(v(x,y,z+bottom[0]),at(i+1,bottom),at(i,bottom),m);
    for(let k=1;k<rings.length;k++){
      const a=rings[k-1],b=rings[k];
      quad(at(i,a),at(i+1,a),at(i+1,b),at(i,b),a[2]??m);
    }
    tri(v(x,y,z+top[0]),at(i,top),at(i+1,top),top[2]??m);
  }
}
export function bun(x,y,z,rx,ry,h,m){
  turned(x,y,z,rx,ry,[[0,.77],[.42*h,1],[.8*h,.84],[h,.39]],m);
}
export function jar(x,y,z,r,h,m,top=brass){
  turned(x,y,z,r,r,[[0,.93],[.13*h,1,cream],[.64*h,1],[.84*h,.91],[.86*h,.93,top],[h,.93,top]],m,7);
  panel(x-r*.42,x+r*.42,y-r-.002,z+.26*h,z+.49*h,m);
}
export function squeeze(x,y,z,m){
  turned(x,y,z,.057,.057,[[0,.96],[.17,1],[.191,.68,cream],[.212,.72,cream],[.274,.13,cream]],m,7);
}
export function lamps(xs,y,t,z,m){
  for(const x of xs){
    pipe(x,y,z+.141,t,.009,iron,5);
    turned(x,y,z,.151,.151,[[0,.89,lit.gold],[.012,1],[.079,.73],[.128,.27],[.17,.25]],m,10);
  }
}
export function scale(x,y,z){
  B(x-.137,y-.15,z,x+.137,y+.15,z+.064,paint.bottle);
  B(x-.052,y-.02,z+.062,x+.052,y+.075,z+.31,paint.ivory);
  rod(v(x,y,z+.192),v(x,y-.104,z+.192),.123,iron,12);
  rod(v(x,y-.104,z+.192),v(x,y-.115,z+.192),.104,cream,12);
  rod(v(x,y-.119,z+.192),v(x+.064,y-.119,z+.24),.008,paint.red,4);
  turned(x,y,z+.304,.214,.17,[[0,.44],[.062,1],[.08,1]],satin,10);
}
export function bag(x,y,z,w,h,m,brand){
  B(x-w/2,y-.068,z,x+w/2,y+.068,z+h*.79,m);
  for(const s of [-1,1]){
    const a=x-s*w/2,b=x+s*w/2;
    quad(v(a,y-s*.068,z+h*.79),v(b,y-s*.068,z+h*.79),v(b,y,z+h),v(a,y,z+h),m);
    tri(v(b,y-s*.068,z+h*.79),v(b,y+s*.068,z+h*.79),v(b,y,z+h),m);
  }
  B(x-w*.515,y-.017,z+h*.946,x+w*.515,y+.013,z+h,wall.sand);
  panel(x-w*.301,x+w*.301,y-.07,z+h*.23,z+h*.653,brand);
}
