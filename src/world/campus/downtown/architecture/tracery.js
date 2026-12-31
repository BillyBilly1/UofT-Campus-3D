// Stone surrounds and timber sashes cut in the plane of a local wall.
// A contour contains consecutive [station,height] pairs, no repeated end.
import { Vector2,ShapeUtils } from 'three';
import { v as vertex,quad,tri,rod,iron } from '../geometry.js';
import { vision } from '../blocks/parts.js';

export const PI=Math.PI, TAU=2*PI;
export const rectangle=(l,r,z,t)=>[[l,z],[r,z],[r,t],[l,t]];
export function arc(x,z,r,n=16,a=0,b=PI) {
  const q=[];
  for(let j=0;j<=n;j++){
    const angle=a+(b-a)*j/n;
    q.push([x+Math.cos(angle)*r,z+Math.sin(angle)*r]);
  }
  return q;
}
export const disk=(x,z,r,n=32)=>arc(x,z,r,n,0,TAU).slice(0,n);
export const roundHead=(x,z,h,r,n=16)=>[[x+r,z],...arc(x,h,r,n),[x-r,z]];
export function pointed(x,z,h,r,rise,n=11) {
  const R=(r*r+rise*rise)/(2*r),s=R-r;
  const a=Math.atan2(rise,s);
  return [[x+r,z],...arc(x-s,h,R,n,0,a),...arc(x+s,h,R,n,PI-a,PI).slice(1),[x-r,z]];
}
export function cut(f,p,d,m,holes=[],reverse=false){
  const rings=[p,...holes].map(path=>path.map(([x,y])=>new Vector2(x,y)));
  const triangles=ShapeUtils.triangulateShape(rings[0],rings.slice(1));
  const points=rings.flat().map(({x,y})=>f.p(x,d,y));
  for(const [i,j,k] of triangles){
    const a=points[i],b=points[j],c=points[k],v=b.sub(a).cross(c.sub(a));
    if(v.len()<.00000125)continue;
    // Tile storage first rounds absolute vertex coordinates to Float32.
    // Elide numerical slivers that have collapsed in that representation.
    if(v.len()<.00003){
      const point=p=>vertex(Math.fround(p.x),Math.fround(p.y),Math.fround(p.z));
      const A=point(a),B=point(b),C=point(c);
      if(B.sub(A).cross(C.sub(A)).len()<.0000011)continue;
    }
    if((v.x*f.back.x+v.y*f.back.y>0)!==reverse)tri(a,c,b,m);
    else tri(a,b,c,m);
  }
}
export function returnAt(f,p,d,e,m,inside=true,closed=true) {
  if(Math.abs(d-e)<.00002)return;
  for(let i=0;i<p.length-(closed?0:1);i++){
    const [x,y]=p[i],[u,v]=p[(i+1)%p.length];
    if(Math.hypot(x-u,y-v)<.0001)continue;
    const a=f.p(x,d,y),b=f.p(u,d,v),c=f.p(u,e,v),g=f.p(x,e,y);
    if(inside)quad(a,b,c,g,m);
    else quad(b,a,g,c,m);
  }
}
export function carved(f,p,d,e,m,holes=[]){
  cut(f,p,d,m,holes);
  returnAt(f,p,d,e,m,false);
  for(const h of holes)returnAt(f,h,d,e,m);
}
// A swept cut-stone moulding. Inner and outer curves use matching stations,
// so the head can be circular, cusped or pointed without a flat infill.
export function band(f,a,b,d,e,m,closed=false,split=false) {
  if(a.length!==b.length)throw Error('Mismatched profiles');
  for(let j=0;j<a.length-(closed?0:1);j++){
    const k=(j+1)%a.length;
    const u=f.p(a[j][0],d,a[j][1]),v=f.p(b[j][0],d,b[j][1]);
    const p=f.p(b[k][0],d,b[k][1]),q=f.p(a[k][0],d,a[k][1]);
    quad(u,v,p,q,m);
    if(split&&j>0)rod(u.sub(f.back.scale(.002)),v.sub(f.back.scale(.002)),.0067,split,4);
  }
  returnAt(f,a,d,e,m,true,closed);
  returnAt(f,b,d,e,m,false,closed);
}
export function glazingAt(f,opening,depth,back,shade,glass=vision,jamb=iron) {
  cut(f,opening,depth,glass);
  returnAt(f,opening,depth+.007,back,jamb);
  cut(f,opening,back,shade);
}
export function lancet(f,x,z,h,r,rise,d,stone,metal,shade,spacer=.11){
  const line=w=>rise?pointed(x,z-w,h,r+w,rise+w):roundHead(x,z-w,h,r+w);
  const hole=line(0);
  band(f,hole,line(spacer),d-.057,d+.008,stone,true);
  band(f,line(-.053),hole,d+.047,d+.116,metal,true);
  returnAt(f,hole,d,d+.058,stone);
  glazingAt(f,line(-.053),d+.082,d+.872,shade);
  const step=(h-z)/Math.max(1,Math.ceil((h-z)/.89));
  for(let v=h;v>z+.21;v-=step)f.box(x-r+.044,d+.047,v-.02,x+r-.044,d+.103,v+.022,metal);
  if(r>.326)f.box(x-.021,d+.047,z+.034,x+.021,d+.108,h+(rise||r)-.037,metal);
  f.box(x-r-spacer-.038,d-.114,z-.14,x+r+spacer+.038,d+.084,z+.014,stone);
  return hole;
}

