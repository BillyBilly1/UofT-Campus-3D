// Detail parts at the two pairs to the west of the lane. The long
// wooden porch has two separate stair runs, one on each side of a pier.
// Each roof has a different rear dormer and a platform beside its landing.
import { B,M,V,X,Y,Z,face,quad,turn,stroke,red,line } from '../../robarts/sussex-detail.js';
import { ivory,zinc,iron,guard,entry,downlight } from '../../robarts/huron-detail.js';
import { houseWall as wall,drip,sideGuard,directions,sheet,sash } from './fabric.js';
import { white,rain,slate,shade,stone,hung } from './washington-parts.js';
export const oak=new M(0x99704f,0.0218),maple=new M(0xab8861,0.0218);
export const graphite=new M(0x37383b,0.0218),alum=new M(0x948c82,0.287);
const cast=new M(0xbcb5aa,0.0214),steel=new M(0x5c5651,0.351);
export function openSteps(f,paint,finish,h=0.87) {
  const {a,b,front:d,top:t,rise,pad,count}=f;
  B(a,d,0.07,b,0.027,t-0.056,paint);
  const n=Math.round(-d/0.151);
  for(let i=0;i<n;i++)B(a,d-d*i/n,t-0.061,b,d-d*(i+1)/n-0.008,t,finish);
  const x=f.flights[0][1]+0.5*f.flights[0][2],u=f.flights[1][1]-0.5*f.flights[1][2];
  const run=f.flights[0][3];
  B(x+0.052,d-count*run-0.49,0.049,u-0.053,d-(count-1)*run+0.067,pad,cast);
  for(let i=1;i<count;i++){
    const z=t-rise*i;
    B(x,d-i*run,pad-0.021,u,d-(i-1)*run,z-0.047,paint);
    B(x+0.013,d-i*run-0.03,z-0.049,u-0.014,d-(i-1)*run-0.009,z-0.001,finish);
  }
  for(const [,c,w,p] of f.flights){
    const left=c-w/2,right=c+w/2,foot=d-(count-1)*p;
    B(left-0.055,foot-p-0.493,0.049,right+0.054,foot+0.067,pad,cast);
    for(let i=1;i<count;i++){
      const y=d-i*p,z=t-rise*i;
      B(left,y,pad-0.033,right,y+p,z-0.048,paint);
      B(left-0.013,y-0.031,z-0.052,right+0.014,y+p-0.008,z,finish);
    }
    // Only the outer return has a rail. Between the runs the brick pier
    // stops at the head of the stair, leaving an open apron below.
    const u=c<(a+b)/2?left+0.048:right-0.049;
    const v=t+h,low=v-rise*(count-1);
    B(u-0.053,foot-0.037,pad,u+0.056,foot+0.069,low,finish);
    B(u-0.069,foot-0.06,low,u+0.066,foot+0.078,low+0.076,finish);
    line(u,foot-0.068,low-0.047,u,d+0.121,v+0.049,0.056,finish,4);
    for(let j=1;j<(count-1)*2;j++) {
      const z=v-rise*j/2,y=d-p*j/2;
      B(u-0.019,y-0.022,z-h-0.147,u+0.02,y+0.019,z,finish);
    }
    line(u,foot,pad+rise+0.083,u,d,t+0.079,0.036,paint,4);
  }
}
export function boxDormer({a,b,front,ridge,left,right,h,top,base,cap,low,eave,slope,trim,cheek,lights,seed,nose}) {
  const z=y=>h+(top-h)*(y-front)/(ridge-front);
  const point=(x,y)=>new V(x,y,z(y)),u=nose??front;
  const plane=(l,r,d,v)=>quad(point(l,d),point(r,d),point(r,v),point(l,v),slope);
  plane(a,left,front,ridge);plane(right,b,front,ridge);
  if(base>front)plane(left,right,front,base);
  const join=front+(cap-h)*(ridge-front)/(top-h);
  if(join>ridge||join<base||u>base)throw Error('Invalid roof cut');
  if(join<ridge)plane(left,right,join,ridge);
  wall(left,right,low,eave,cheek,lights,seed,u);
  for(const [x,k] of [[left,-1],[right,1]]){
    const p=new V(x,u,low),q=new V(x,u,eave),s=point(x,base),r=point(x,join);
    if(k<0)quad(s,p,q,r,cheek);
    else quad(p,s,r,q,cheek);
    line(x,base,s.z+0.032,x,join,r.z+0.029,0.031,steel,5);
    B(x-0.036,u-0.046,low,x+0.037,u+0.031,eave+0.041,trim);
    for(let t=low+0.119;t<eave;t+=0.169){
      const v=front+(t-h)*(ridge-front)/(top-h);
      if(v>u)line(x+0.014*k,u,t,x+0.014*k,v,t,0.015,trim,4);
    }
  }
  B(left,u-0.049,low-0.086,right,base+0.147,low,trim);
  const p=(x,y)=>new V(x,y,y<join?eave+0.031:cap+0.031);
  quad(p(left-0.069,u-0.142),p(right+0.069,u-0.142),p(right+0.069,join),p(left-0.069,join),steel);
  B(left-0.085,u-0.142,eave-0.117,right+0.084,u+0.131,eave+0.041,trim);
  for(let x=left+0.631;x<right;x+=0.73)line(x,u-0.139,eave+0.039,x,join,cap+0.037,0.019,alum,5);
  for(const [l,r] of [[a,left],[right,b]])B(l,front-0.069,h-0.143,r,front+0.339,h-0.018,trim);
  if(base>front)B(left,front-0.066,h-0.148,right,front+0.306,h-0.017,trim);
  line(a,front,h,b,front,h,0.064,rain,7);
}
export function balcony(a,b,rear,deck,length,finish,m) {
  for(let i=0;i<6;i++){
    const x=a+0.096+i*(b-a-0.19)/5;
    B(x-0.049,rear-0.126,deck-0.222,x+0.044,rear+length,deck-0.048,m);
  }
  const n=Math.max(2,Math.round(length/0.146));
  for(let i=0;i<n;i++)
    B(a,rear+length*i/n,deck-0.054,b,rear+length*(i+1)/n-0.007,deck,finish);
  for(const x of [a+0.029,b-0.029]) {
    sideGuard(x,rear,rear+length,deck,m,1.022);
    B(x-0.066,rear,deck+1.005,x+0.067,rear+length+0.058,deck+1.073,finish);
  }
  B(a-0.042,rear+length-0.057,deck-0.227,b+0.044,rear+length+0.035,deck-0.039,m);
  guard(a,b,rear+length,deck,1.025,m,0.125);
  B(a-0.03,rear+length-0.062,deck+1.011,b+0.033,rear+length+0.062,deck+1.078,finish);
}
