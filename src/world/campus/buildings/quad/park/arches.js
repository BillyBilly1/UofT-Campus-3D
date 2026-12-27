// Actual openings through the masonry. r is half the clear width. A rise
// equal to r makes a semicircle. Taller heads comprise two circular arcs
// meeting at the key, so the impost remains tangent to the jamb.
import { quad, tri, rod } from '../../park-east/common.js';

export function arch(x, z, r, h, n=7) {
  const radius=(h*h+r*r)/(2*r), a=Math.atan2(h,radius-r), p=[];
  for(let j=0;j<=n;j++) {
    const t=a*j/n;
    p.push([x-r+radius*(1-Math.cos(t)),z+radius*Math.sin(t)]);
  }
  for(let j=n-1;j>=0;j--) p.push([2*x-p[j][0],p[j][1]]);
  return p;
}
export function trim(f,p,q,d,m) {
  for(let j=1;j<p.length;j++) {
    quad(f.at(...p[j],d),f.at(...p[j-1],d),f.at(...q[j-1],d),f.at(...q[j],d),m);
  }
}
export function intrados(f,p,front,back,m) {
  for(let j=1;j<p.length;j++) {
    const a=p[j-1], b=p[j];
    quad(f.at(...a,front),f.at(...b,front),f.at(...b,back),f.at(...a,back),m);
  }
}
export function mould(f,p,d,r,m,sides=6) {
  for(let j=1;j<p.length;j++) rod(f.at(...p[j-1],d),f.at(...p[j],d),r,m,sides);
}
export function infill(f,p,z,d,m) {
  for(let j=1;j<p.length;j++) {
    const a=p[j-1],b=p[j];
    const l=f.at(a[0],z,d), r=f.at(b[0],z,d);
    if(a[1]-z<.001)tri(r,l,f.at(...b,d),m);
    else if(b[1]-z<.001)tri(r,l,f.at(...a,d),m);
    else quad(r,l,f.at(...a,d),f.at(...b,d),m);
  }
}
export function opening(f,p,z,top,back,wall,lining) {
  const a=p[0][0],b=p.at(-1)[0];
  for(let j=1;j<p.length;j++) {
    const l=p[j-1],r=p[j];
    quad(f.at(...r),f.at(...l),f.at(l[0],top),f.at(r[0],top),wall);
  }
  intrados(f,[[a,z],...p,[b,z],[a,z]],0,back,lining);
}
