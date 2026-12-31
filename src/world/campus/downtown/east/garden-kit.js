import {
  M, v, B, group, span, quad, tri, plate, slab, strip, tube, rod, pole, sides, Dice, ccw,
  TAU, disk, concrete, sand, nickel, white, grout, bronze, brass, teak, steel,
} from './construction.js';
import { inside } from './navigation.js';
import { plaza } from './civic-plan.js';
export const slate=new M(0x575d5e,.0212), pebbles=new M(0xa4a093,.0214),
  granite=new M(0x888582,.0216), gravel=new M(0x797977,.0214), black=new M(0x373938,.41),
  dark=new M(0x403933,.0218), water=new M(0x485f66,-11.5), basin=new M(0x364246,.32),
  bronzeGreen=new M(0x516358,.46), patina=new M(0x54736d,.47),
  turf=new M(0x6e733f,.023), soil=new M(0x685640,.0219);
const grass=[0x8a943f,0x506634,0x507438,0x53642d,0x7b7934,0x68843b,0x879041].map(c=>new M(c,.023));
const flowers=[0xf1dbb1,0xcf752c,0xeee3c2,0xada7ca,0xd7aa35].map(c=>new M(c,.25));
export function plantBed(shape,z=plaza+.129,seed=5871,density=.9,wild=false,protectEdge=false){
  const p=ccw(shape),rng=new Dice(seed);
  slab(p,plaza+.011,z,wild?turf:soil,slate,null);
  strip(p,.092,-.055,z-.074,z+.044,pebbles,concrete,null,true);
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);
  const count=Math.ceil((x1-x0)*(y1-y0)*density);
  for(let i=0;i<count;i++){
    const x=rng.sample(x0,x1),y=rng.sample(y0,y1);
    if(!inside(x,y,p))continue;
    const high=rng.sample(.156,.474)*(wild?1.057:.851),k=rng.sample(0,TAU);
    const m=rng.pick(grass);
    for(let j=0;j<5;j++){
      const a=k+j*TAU/5,w=rng.sample(.034,.079),
        dx=Math.cos(a),dy=Math.sin(a),b=rng.sample(.105,.383),h=z+high*rng.sample(.51,1.126);
      const tip=protectEdge&&!inside(x+dx*b,y+dy*b,p)?.071:b;
      const tang=v(dx,dy,0),cross=v(-dy*w,dx*w,0),A=v(x,y,z),
        M=v(x,y,z+(h-z)*.71).add(tang.scale(tip*.39)),end=v(x+dx*tip,y+dy*tip,h-.038);
      const base=A.sub(cross.scale(.218)),back=A.add(cross.scale(.226)),
        left=M.sub(cross),right=M.add(cross),centre=M.add(v(0,0,.037));
      const body=j<3?m:rng.pick(grass);
      tri(back,base,left,body);
      tri(back,left,centre,body);
      tri(back,centre,right,m);
      tri(left,end,centre,m);
      tri(centre,end,right,body);
    }
    if(i%7===1){
      const color=rng.pick(flowers);
      const a=v(x,y,z),b=v(x-.027,y+.021,z+high+.109);
      tube(a,b,.007,m,4);
      for(let j=0;j<5;j++){
        const u=k+j*TAU/5;
        const e=v(Math.cos(u),Math.sin(u),.44).scale(.048),r=v(-Math.sin(u),Math.cos(u),0).scale(.019);
        tri(b,b.add(e).sub(r),b.add(e).add(r),color);
      }
    }
  }
}
export function shallowPool(p,level=plaza+.123) {
  const q=ccw(p);
  slab(q,plaza+.021,level-.064,basin,slate,null);
  plate(q,level,water);
  strip(q,.014,-.136,plaza+.007,level+.072,black,slate,null,true);
}
// Hand-shaped sections for the nonfigurative bronze and stone elements.
// Successive profiles carry their own radius, rotation and eccentricity.
export function hull(path,paint,n=16,twist=0) {
  function point(i,k) {
    const [x,y,z,r,t,a=0]=path[i],u=TAU*k/n+twist*i;
    return v(x+r*Math.cos(u)*Math.cos(a)-t*Math.sin(u)*Math.sin(a),
      y+r*Math.cos(u)*Math.sin(a)+t*Math.sin(u)*Math.cos(a),z);
  }
  for(let j=0;j<n;j++){
    const k=j+1;
    for(let i=1;i<path.length;i++) {
      const m=Array.isArray(paint)?paint[(i+j*3)%paint.length]:paint;
      const a=point(i-1,j),b=point(i-1,k),c=point(i,k),d=point(i,j);
      quad(a,b,c,d,m);
    }
    const edge=path.length-1,p=Array.isArray(paint)?paint[0]:paint;
    tri(v(...path[0]),point(0,k),point(0,j),p);
    tri(v(...path[edge]),point(edge,j),point(edge,k),p);
  }
}
