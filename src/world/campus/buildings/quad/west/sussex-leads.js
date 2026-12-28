// The Sussex Avenue transoms have a rectangular border around diamonds
// of bottle glass and a circular insert. The colours and number of cells
// are taken from the oblique UFH image where the joinery is readable.
import { B, M, V, X, face, arch, line, quad, stroke, turn } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, intake } from '../../robarts/huron-detail.js';
import { directions, drip, wedge } from './fabric.js';

const came = new M(0x3b393d,0.367), glassBlue = new M(0x336378,-1.155);
const glassGreen = new M(0x336951,-1.145), glassHoney = new M(0xbe8654,-1.138);
const burgundy = new M(0x813937,-1.168), clear = new M(0x616678,-1.133);
const cylinder = new M(0xc1bbb6,0.242);
export function squareTransom(x,left,right,z,h,n,blue = true) {
  const a=left+0.027,b=right-0.027,m=h/2+z,step=(b-a)/n;
  B(a,0.131,z,b,0.149,z+0.021,came);
  B(a,0.131,z+h-0.021,b,0.149,z+h,came);
  const v=(u,t)=>new V(u,0.229,t);
  for (let i=0;i<n;i++) {
    const u=a+(i+0.5)*step, r=step*0.5;
    const q=[v(u-r,m),v(u,z+0.017),v(u+r,m),v(u,z+h-0.017)];
    quad(...q,i===1||i===n-2?(blue?glassBlue:burgundy):clear);
    for(let j=0;j<4;j++){
      const p=q[j],t=q[(j+1)%4];
      stroke(p.x,0.138,p.z,t.x,t.z,0.009,came);
    }
    stroke(u-r,0.142,z,u-r,z+h,0.009,came);
    if(i===1||i===n-2||Math.abs(u-x)<0.073) {
      const rad=Math.min(r,h*0.5);
      line(u,0.197,m,u,0.148,m,rad*0.469,came,10);
      line(u,0.147,m,u,0.141,m,rad*0.381,i===1?glassGreen:glassHoney,10);
    }
  }
}
// A bright and narrow sill, a single honed lintel. The weathering
// along its foot leaves the glazing projecting in front of the shade.
export function straight(f,paint,depth=0.1) {
  const a=f.x-f.r-0.103,b=f.x+f.r+0.103;
  B(a,-0.073,f.z,b,0.068,f.z+0.224,paint);
  drip(a,b,0,f.z+0.209,0.096,0.037,paint);
  drip(a,b,0,f.low-0.121,depth+0.023,0.059,paint);
  for(const k of directions) {
    const u=f.x+k*f.r;
    B(u-0.029,0.044,f.low,u+0.029,0.143,f.z,f.trim);
  }
}
export function archRing(x,r,z,h,t,red,joint,key) {
  arch(x,-0.048,z,r+0.031,h+0.031,t,0.072,red,false,26,red);
  arch(x,-0.083,z,r+t+0.037,h+t+0.037,0.046,0.104,red,false,26,red);
  const n=Math.round(r*22);
  const at=(i,s)=>new V(x+(r+s)*Math.cos(i*Math.PI/n),-0.053,z+(h+s)*Math.sin(i*Math.PI/n));
  for(let i=1;i<n;i++)quad(at(i,0.049),at(i,t+0.03),at(i+0.059,t+0.03),at(i+0.059,0.049),joint);
  if(key)wedge(x,-0.107,z+h-0.038,0.084,0.123,t+0.171,key,0.176);
}
export function boxCooler(x,low,w,h) {
  B(x-w/2,-0.218,low,x+w/2,0.25,low+h,cylinder);
  B(x-w/2-0.031,-0.264,low-0.042,x+w/2+0.031,0.153,low,zinc);
  intake(x,-0.22,low+h*0.5,w*0.86,h*0.78,cylinder);
  for(const k of directions) {
    const u=x+k*w*0.382;
    line(u,0.052,low-0.208,u,-0.171,low-0.022,0.017,iron,5);
  }
}
