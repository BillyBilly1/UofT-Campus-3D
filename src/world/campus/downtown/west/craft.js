// A section is drawn looking into a building from the street. X follows
// the jambs from left to right, Y goes into the room. Heights are absolute.
import {
  B, M, X, Y, Z, v, rod, quad, face, panel, group, span, place, emitter,
  mix, lead, ash, zinc, ivory, stone, iron, cream, brass, lamp, oak, ice,
} from '../../buildings/axis-civic/detail.js';
import { plate } from '../../buildings/park-east/common.js';
export * from '../../buildings/axis-civic/detail.js';
export { plate };
export { Dice } from '../../buildings/design.js';
export { label } from '../../buildings/axis-north/fabric.js';
export const pi = Math.PI, tau = pi * 2;
export const shell = new M(0xbab9b2, .0214), umber = new M(0x50453c, .31),
  walnut = new M(0x77462d, .0218), maple = new M(0xc78b4f, .0218),
  cedar = new M(0x9c6944, .0218), pine = new M(0xd6aa79, .0218),
  snow = new M(0xe5e5e1, .31), alloy = new M(0xb2b7ba, .52),
  onyx = new M(0x141920, .37), black = new M(0x23252b, .36),
  rubber = new M(0x3b3d41, .199), clear = new M(0xcfe7ed, -6),
  highGlass = new M(0xa6cdd5, -7), shield = new M(0xa4c2c4, -8),
  blueGlass = new M(0x7ca8b8, -7), warmWall = new M(0x6e5949, .37921),
  granite = new M(0x777575, .0212), tile = new M(0xa99d91, .0212),
  oldRed = new M(0x964d3c, .0215), copperRoof = new M(0x596f6a, .413),
  soot = new M(0x3c3c40, .0213), sill = new M(0xc4b9a6, .0212),
  woodLight = new M(0xe5a95e, 1.5), moss = new M(0x7c8d52, .0217);
export const div = (i, n, a = 0, b = 1) => a + (b - a) * i / n;
export const rect = (a,b,c,d) => [[a,b],[c,b],[c,d],[a,d]];

export function edges(p, fn) {
  for (let i = 0; i < p.length; i++) fn(p[i],p[(i+1)%p.length],i);
}
export function slab(p,z,h,mat,top=mat,soffit=mat) {
  plate(p,h,top);
  if (soffit && h>z) plate(p,z,soffit,true);
  edges(p,([x,y],[a,b]) => quad(v(x,y,z),v(a,b,z),v(a,b,h),v(x,y,h),mat));
}
// A closed rectangular section with its width axis projected into the normal
// plane. The beam height follows a changing roof or arch tangent.
export function beam(a,b,w,h,mat,right) {
  const along=b.sub(a);
  if (along.len()<.0008) return;
  const axis=along.unit();
  const r=right || (Math.abs(axis.z)>.89 ? X : Z);
  const j=axis.cross(r);
  const side=(j.len()<.001 ? axis.cross(Math.abs(axis.x)>.89?Y:X) : j).unit();
  const u=side.cross(axis).scale(w*.5),t=side.scale(h*.5);
  const corners=[u.add(t),t.sub(u),u.add(t).scale(-1),u.sub(t)];
  const m=corners.map(p=>p.add(a)), n=corners.map(p=>p.add(b));
  for(let k=0;k<4;k++){
    const l=(k+1)%4;
    quad(m[k],m[l],n[l],n[k],mat);
  }
  quad(m[3],m[2],m[1],m[0],mat);
  quad(n[0],n[1],n[2],n[3],mat);
}
// Loft an unbroken four-corner profile. Unlike independent boxes around a
// curve, headers meet without an exposed cut or cap at every sample.
export function swept(samples,w,h,mat,right=X) {
  let prev;
  for(let i=0;i<samples.length;i++){
    const c=samples[i],axis=samples[Math.min(i+1,samples.length-1)].sub(samples[Math.max(0,i-1)]).unit();
    const j=axis.cross(right);
    const u=(j.len()<.01?axis.cross(Z):j).unit().scale(h*.5);
    const t=u.cross(axis).unit().scale(w*.5);
    const p=[c.add(t).add(u),c.sub(t).add(u),c.sub(t).sub(u),c.add(t).sub(u)];
    if(prev) for(let k=0;k<4;k++){const l=(k+1)%4;quad(prev[k],prev[l],p[l],p[k],mat);}
    else quad(p[3],p[2],p[1],p[0],mat);
    prev=p;
  }
  quad(prev[0],prev[1],prev[2],prev[3],mat);
}
export function tube(pts,r,m,n=7){
  for(let k=1;k<pts.length;k++)if(pts[k].sub(pts[k-1]).len()>.0009)rod(pts[k-1],pts[k],r,m,n);
}
export function frame(a,b,y,z,h,w,d,m){
  B(a,y,z,a+w,y+d,h,m);B(b-w,y,z,b,y+d,h,m);
  B(a+w,y,z,b-w,y+d,z+w,m);B(a+w,y,h-w,b-w,y+d,h,m);
}
export function rim(p,z,h,w,mat) {
  edges(p,([x,y],[a,b]) => beam(v(x,y,(z+h)/2),v(a,b,(z+h)/2),h-z,w,mat,Z));
}
export function corner(p, r, n=12){
  const ring=[];
  for(let i=0;i<n;i++)ring.push([p[0]+r*Math.cos(tau*i/n),p[1]+r*Math.sin(tau*i/n)]);
  return ring;
}

export function fittedDoor(a,b,y,z,h,m=black,glass=clear,double=true,opener=false) {
  const n=double?2:1, split=(b-a)/n;
  B(a-.02,y-.016,z-.012,b+.02,y+.37,z+.021,alloy);
  frame(a,b,y,z,h,.074,.18,m);
  for(let j=0;j<n;j++){
    const lo=a+j*split+(j?.015:.085), hi=a+(j+1)*split-(j===n-1?.085:.015);
    frame(lo,hi,y+.025,z+.022,h-.084,.059,.081,m);
    B(lo+.057,y+.029,z+.08,hi-.057,y+.101,z+.247,lead);
    panel(lo+.055,hi-.05,y+.071,z+.246,h-.135,glass);
    const x=j?lo+.158:hi-.158;
    for (const at of [z+.855,z+1.385])rod(v(x,y-.117,at),v(x,y+.05,at),.019,alloy,8);
    rod(v(x,y-.117,z+.793),v(x,y-.117,z+1.45),.023,alloy,9);
    B(lo+.127,y+.179,h-.199,lo+.395,y+.226,h-.118,iron);
    rod(v(lo+.28,y+.203,h-.142),v(lo+.494,y+.335,h-.048),.013,alloy,5);
    for(let p=lo+.115;p<hi-.08;p+=.13)panel(p,p+.061,y+.054,z+1.215,z+1.246,ice);
  }
  if(opener){
    const x=a-.14;
    B(x-.087,y-.038,z+.905,x+.087,y+.126,z+1.119,zinc);
    rod(v(x,y-.047,z+1.011),v(x,y-.074,z+1.011),.066,new M(0x355890,.45),12);
  }
}

export function rainpipe(x,y,a,b,r=.048,mat=zinc,clamp=lead){
  rod(v(x,y,a+.12),v(x,y,b),r,mat,10);
  rod(v(x,y,a+.12),v(x,y-.177,a+.052),r,mat,10);
  for(let h=a+.35;h<b-.04;h+=2.77) {
    B(x-r*1.33,y-.024,h,x+r*1.33,y+.25,h+.044,clamp);
    rod(v(x,y,h+.042),v(x,y,h+.092),r*1.24,clamp,9);
  }
}
export function flasher(x,y,z,t,r=.09,mat=alloy){
  rod(v(x,y,z),v(x,y,t),r,mat,10);
  rod(v(x,y,z-.015),v(x,y,z+.153),r*1.93,soot,10,r*1.23);
  rod(v(x,y,t-.05),v(x,y,t+.057),r*1.27,lead,10);
  rod(v(x,y,t+.054),v(x,y,t+.119),r*1.12,mat,10,r*.52);
}
export function airUnit(x,y,z,w,d,h,count=1,paint=shell){
  B(x+.037,y+.037,z+.071,x+w-.037,y+d-.037,z+h-.115,paint);
  for(const t of [x+.169,x+w-.169])B(t-.041,y-.058,z,t+.041,y+d+.058,z+.102,lead);
  B(x-.032,y-.032,z+h-.115,x+w+.032,y+d+.032,z+h,alloy);
  for(let k=0;k<count;k++){
    const u=x+w*(k+.5)/count,s=y+d/2,r=Math.min(w/count,d)*.391;
    rod(v(u,s,z+h),v(u,s,z+h+.088),r+.033,lead,14);
    rod(v(u,s,z+h+.087),v(u,s,z+h+.096),r,onyx,14);
    for(let j=0;j<6;j++){
      const a=tau*j/6;
      const at=(b,q)=>v(u+r*q*Math.cos(a+b),s+r*q*Math.sin(a+b),z+h+.104);
      quad(at(.04,.1),at(.29,.73),at(.78,.93),at(.63,.23),ash);
    }
    for(let j=-2;j<=2;j++){
      const e=j*.32;
      const g=Math.sqrt(1-e*e)*r;
      B(u-g,s+e*r-.014,z+h+.122,u+g,s+e*r+.014,z+h+.155,zinc);
    }
  }
  for(let t=.2;t<h-.16;t+=.104)B(x+.084,y+.013,z+t,x+w*.666,y+.041,z+t+.046,rubber);
}
export function glassWell(x,y,z,w,d,h,n,m,glass=highGlass) {
  B(x,y,z,x+w,y+d,z+h*.34,shell);
  for(const s of [0,1]){
    const at=(a,t)=>v(x+w*a,y+d*(s*(1-t)+.5*t),z+h*(.34+.66*t));
    for(let i=0;i<n;i++){
      let a=i/n,b=(i+1)/n;
      const p=at(a,0),q=at(b,0),r=at(b,1),t=at(a,1);
      if(!s)quad(p,q,r,t,glass);else quad(q,p,t,r,glass);
      beam(p,t,.085,.109,m,X);
      if(i===n-1)beam(q,r,.085,.109,m,X);
    }
    beam(at(0,0),at(1,0),.187,.119,m,Z);
  }
  beam(v(x,y+d*.5,z+h),v(x+w,y+d*.5,z+h),.135,.152,m,Z);
  for(let a of [x,x+w]){
    const u=v(a,y,z+h*.34),t=v(a,y+d,z+h*.34),p=v(a,y+d*.5,z+h);
    quad(u,t,p,p,m);
  }
}
