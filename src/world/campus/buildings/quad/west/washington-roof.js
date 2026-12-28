// The same kind of clipped cross gable crowns 2–16 Washington. Each
// survey supplies its own hip lines and cuts. The flat centre belongs to
// the roof, not the top of a separate storey. Front and rear dormers
// interrupt both pitches. Cut the outside hips where the ridges meet.
import { B, V, M, X, Y, Z, face, quad, line, turn, stroke } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, sill } from '../../robarts/huron-detail.js';
import { drip, sheet, directions, pale, tar } from './fabric.js';
import { valleyRoof, flankGable, rain, white, shade, cream } from './washington-parts.js';
import { openPot } from '../../flues.js';
const cable = new M(0x494440,0.28), clay = new M(0x9b5945,0.215);

function barge(c,y,r,h,high,m,web) {
  // Broad fascia with two fillets. In the oblique aerial the overhang
  // returns as two horizontal ledges rather than a continuous lintel.
  for (const k of directions) {
    const foot=c+r*k;
    stroke(foot,y-0.047,h-0.049,c,high-0.048,0.177,m,0.139);
    stroke(foot,y-0.128,h-0.017,c,high-0.017,0.061,cream,0.036);
    stroke(foot,y-0.094,h+0.035,c,high+0.034,0.042,zinc,0.078);
    const inner=foot-k*0.543;
    const t=(high-h)*0.543/r;
    const a=new V(inner,y-0.018,h-0.059), b=new V(foot,y-0.018,h-0.059);
    const q=a.add(Z.scale(t));
    if(k>0)quad(a,b,q,q,m);else quad(b,a,q,q,m);
    B(foot-k*0.014,y-0.093,h-0.198,inner-k*0.073,y+0.67,h-0.072,m);
    B(inner-0.051,y-0.057,h-0.477,inner+0.051,y+0.111,h+t-0.038,m);
    for(const z of [h-0.443,h-0.385])B(inner-0.071,y-0.076,z,inner+0.071,y+0.111,z+0.028,m);
    stroke(inner,y-0.071,h-0.297,foot,h-0.105,0.058,m,0.089);
    if (web) {
      const z=high-0.921;
      stroke(c,y-0.041,z,c+k*0.647,z,0.065,m,0.089);
      stroke(c+k*0.116,y-0.041,z,c+k*0.295,high-0.456,0.046,m,0.074);
      stroke(c+k*0.36,y-0.041,z,c+k*0.412,high-0.594,0.041,m,0.073);
    }
  }
  if(web)B(c-0.044,y-0.068,high-1.062,c+0.044,y+0.054,high-0.063,m);
}
export function crossRoof({eave,cap,a,b,west,east,innerW,innerE,fore:defaultFore,front,y0,y1,back,slopes,membrane,
  gables,frontCuts,rearCuts,seed,trim=white,web=true,eastLight,fascia=barge,frontProfile,rearProfile}) {
  const z=eave,t=cap;
  sheet(west,east,y0,y1,t,membrane,1.139,rain);
  for(const v of [y0,y1])line(west,v,t,east,v,t,0.042,rain,7);
  const up=Z.scale(0.082);
  for(const [x,f,g,s,G] of [[west,a,innerW,-1,gables[0]],[east,b,innerE,1,gables[1]]]) {
    const fore=G[4]??defaultFore;
    const q=(a,b,c,d)=>s<0?quad(a,b,c,d,slopes):quad(b,a,d,c,slopes);
    const outside=new V(f,fore,z), apex=new V(x,fore,t);
    const heel=new V(x,y0,t), backHigh=new V(x,y1,t);
    const outsideRear=new V(f,back,z), end=new V(x,back,z);
    if(s>0 && eastLight) {
      const [l,r,u,v,draw]=eastLight;
      const at=(d,y)=>new V(d,y,t-(d-x)*(t-z)/(f-x));
      const a=at(l,u),b=at(r,u),c=at(r,v),d=at(l,v);
      quad(apex,outside,at(f,u),at(x,u),slopes);
      quad(at(x,u),a,d,at(x,v),slopes);
      quad(b,at(f,u),at(f,v),c,slopes);
      quad(at(x,v),at(f,v),outsideRear,backHigh,slopes);
      draw(a,b,c,d);
    } else q(outside,apex,backHigh,outsideRear);
    // Fold the inner pitch into the valley. Reserve a strip of straight
    // roof either side of the central pair of dormers.
    const e=new V(g,fore,z),v=new V(g,front,z),p=new V(g,y0,t);
    q(apex,e,v,heel);
    q(heel,v,p,p);
    q(outsideRear,backHigh,end,end);
    for(const [l,r] of [[outside,apex],[apex,e]]) {
      if(s<0)quad(l.sub(up),r.sub(up),r,l,trim);else quad(r.sub(up),l.sub(up),l,r,trim);
      const d=Y.scale(0.636);
      if(s<0)quad(r.sub(up),l.sub(up),l.add(d).sub(up),r.add(d).sub(up),trim);
      else quad(l.sub(up),r.sub(up),r.add(d).sub(up),l.add(d).sub(up),trim);
    }
    line(x,fore-0.044,t,x,y1,t,0.049,zinc,7);
    line(x,y0,t+0.021,g,front,z+0.021,0.052,zinc,6);
    line(x,y1,t+0.022,f,back,z+0.023,0.048,rain,6);
    for(const u of [f,g]) {
      const d=u===f?back:front;
      B(u-0.067,fore,z-0.159,u+0.066,d,z+0.001,trim);
      line(u,fore,z+0.026,u,d,z+0.026,0.046,rain,6);
    }
    B(f,back-0.536,z-0.132,x,back+0.023,z-0.016,trim);
    const [brick,light,paint,depth] = G;
    turn(0,depth,0,()=>flankGable(Math.min(f,g),x,Math.max(f,g),z,t,brick,paint,light,seed+(s+2)*7));
    const span=Math.min(Math.abs(x-f),Math.abs(x-g));
    fascia(x,fore,span,z,t,paint,web);
    B(f,depth-0.029,z-0.118,g,0.067,z-0.011,trim);
  }
  if(frontProfile)frontProfile(innerW,innerE,front,y0);
  else valleyRoof(innerW,innerE,front,y0,null,z,t,slopes,frontCuts,seed+40,trim,false,false);
  turn(west+east,back,2,()=>{
    if(rearProfile)rearProfile(west,east,0,back-y1);
    else valleyRoof(west,east,0,back-y1,null,z,t,slopes,rearCuts,seed+70,trim,false,false);
  });
}
export function stack(x,y,z,h,m,a,b,lid=sill) {
  const x0=x-a/2,x1=x+a/2,y0=y-b/2,y1=y+b/2;
  B(x0,y0,z,x1,y1,h-0.103,m);
  for(const [v,s] of [[-0.396,0.031],[-0.249,0.061],[-0.174,0.082]])
    B(x0-s,y0-s,h+v,x1+s,y1+s,h+v+0.071,m);
  B(x0-0.107,y0-0.103,h-0.103,x1+0.107,y1+0.103,h,lid);
  for(const k of directions) openPot(x,y+b*0.226*k,h,0.257,0.117,0.121,clay,m);
}
export function glassCap(x,y,w,d,z) {
  const a=x-w/2,b=x+w/2,l=y-d/2,r=y+d/2;
  B(a-0.09,l-0.09,z-0.023,b+0.09,r+0.09,z+0.051,tar);
  B(a-0.057,l-0.051,z+0.043,b+0.057,r+0.061,z+0.18,zinc);
  B(a,l,z+0.186,b,r,z+0.207,shade);
  const p=new V(a,l,z+0.214),u=X.scale(w),v=new V(0,d,0.074);
  face(p,u,v,new M(0x8ba3ad,-7));
  for(const c of [a,x,b])line(c,l,z+0.211,c,r,z+0.292,0.031,iron,5);
  line(a,l,z+0.209,b,l,z+0.209,0.042,iron,5);
  line(a,r,z+0.288,b,r,z+0.288,0.038,iron,5);
}
