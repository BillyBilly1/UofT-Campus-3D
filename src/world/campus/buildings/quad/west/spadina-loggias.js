// T137768, two gables cut into a slate roof. The 2024 winter ortho
// distinguishes the two centre dormers, four chimney heads, side dormers
// and the pair of skylights on a shallower, narrower rear wing.
import { B,V,M,red,quad,turn,line,stroke,arch } from '../../robarts/sussex-detail.js';
import { cut,entry,iron,zinc,guard,intake } from '../../robarts/huron-detail.js';
import { meter,sheet,vent,tar,directions,houseWall as wall,segment } from './fabric.js';
import { white,cream,rain,grey,slateB,slate,serviceWall,utility,bedroom,rearDoor,hung,
  flankGable,valleyRoof } from './washington-parts.js';
import { stack,glassCap } from './washington-roof.js';
import { boxCooler } from './sussex-leads.js';
import { drive } from './washington-lane.js';

const rear=red(0x865041),north=red(0x743f33),south=red(0x914e39),repoint=red(0x8e4837);
const paint=new M(0xcac3ad,0.0218), greywood=new M(0x80796c,0.0218), tin=new M(0x626262,0.312);
const w=12.48, h=8.083, top=11.665, d=13.829, nose=-1.163;
const left=1.739,right=10.741,lo=3.576,hi=w-lo;
function opening(c,a,b){
  // The front of each gable is open. Its upper door is a full depth
  // behind the railing, so the raking soffits can be seen from below.
  turn(0,0.768,0,()=>{
    const door=entry(c,1.012,h,10.14,{depth:0.143,trim:cream,wood:true,split:9.825,grid:2});
    flankGable(a,c,b,h,top,greywood,white,door,c<6?6636:6616);
  });
  B(a,nose+0.111,h-0.131,b,0.818,h,iron);
  for(let j=0;j<12;j++)B(a+0.031,nose+0.124+0.149*j,h,b-0.031,nose+0.254+0.149*j,h+0.024,greywood);
  const railInset=0.639;
  guard(a+railInset,b-railInset,nose+0.141,h+0.012,1.057,white,0.119);
  const y=nose-0.026;
  for(const k of directions){
    const edge=k<0?a:b;
    stroke(edge,y,h-0.069,c,top-0.069,0.156,white,0.179);
    stroke(edge,y-0.024,h-0.012,c,top-0.012,0.046,cream,0.209);
    const x=c+k*0.646, t=top-(top-h)*0.646/(b-c)-0.111;
    B(x-0.046,y+0.09,h,x+0.046,y+0.2,t+0.09,white);
    for(const z of [h+0.071,h+0.281,h+1.047,t-0.31,t-0.195])
      B(x-0.067,y+0.062,z,x+0.067,y+0.222,z+0.064,cream);
    // Pierced fillets, with circular cutouts between two diagonal rails.
    const x0=c+1.091*k,z0=h+1.177;
    const post=c+k*1.193;
    B(post-0.053,y+0.092,h,post+0.053,y+0.194,z0,white);
    stroke(post,y+0.072,h+1.038,x,t-0.362,0.075,white,0.083);
    for(const r of [0.822,0.974]){
      const p=c+k*r;
      B(p-0.022,y+0.079,h+1.05,p+0.022,y+0.166,z0+0.843*(1.1-r),white);
    }
    stroke(x0,y+0.067,z0,x,t-0.231,0.06,cream,0.058);
    for(let j=0;j<5;j++){
      const u=(j+0.4)/5,v=x0+(x-x0)*u,z=z0+(t-0.231-z0)*u;
      arch(v,y+0.058,z,0.039,0.051,0.018,0.038,white,false,7,cream);
      stroke(v-0.051,y+0.053,z,v+0.051,z,0.022,white,0.042);
    }
    for(const offset of [0.221,0.426])stroke(c+k*offset,y+0.068,top-1.421,c+k*offset*0.78,top-0.114-1.56*offset,0.048,white,0.058);
    // Lining follows the pitch on both sides of the little balcony.
    const p=new V(edge,nose,h-0.039),q=new V(c,nose,top-0.039),v=new V(0,1.941);
    if(k<0)quad(q,p,p.add(v),q.add(v),paint);else quad(p,q,q.add(v),p.add(v),paint);
  }
  B(c-0.673,y+0.057,top-1.486,c+0.673,y+0.194,top-1.373,white);
  B(c-0.032,y+0.051,top-1.732,c+0.032,y+0.217,top-0.081,cream);
}
function sideRoof(){
  const inset=1.837;
  // Front gable roofs become the long outside pitches. The two low
  // dormers at the south and the single north dormer interrupt them.
  const dorm=(x,r,seed)=>[x,r,-0.154,11.215,cut(x,0.803,8.412,10.201,
    {trim:cream,split:9.427,drape:seed?'reed':'parted'}),greywood,paint,null,10.413];
  turn(-0.098,d,3,()=>valleyRoof(0,d-nose,0,inset,null,h,top,grey,
    [dorm(d-8.792,0.766,true)],6639,cream,false,false));
  turn(w+0.098,nose,1,()=>valleyRoof(0,d-nose,0,inset,null,h,top,grey,
    [dorm(8.48-nose,0.73,false),dorm(10.214-nose,0.728,true)],6619,cream,false,false));
  const front=-0.287, seam=3.072;
  for(const [c,a,b,k] of [[left,-0.098,lo,-1],[right,hi,w+0.098,1]]){
    const x=k===-1?b:a;
    const p=new V(c,nose,top),q=new V(x,nose,h),r=new V(x,front,h),s=new V(c,seam,top),t=new V(x,seam,top);
    if(k===-1){quad(p,q,r,s,grey);quad(s,r,t,t,grey);}
    else{quad(q,p,s,r,grey);quad(r,s,t,t,grey);}
    line(x,front,h+0.02,c,seam,top+0.026,0.04,rain,7);
    line(c,nose-0.064,top+0.014,c,seam,top+0.014,0.067,zinc,7);
    opening(c,a,b);
  }
  const centre=(x,k)=>[x,0.834,-0.329,11.371,cut(x,1.198,8.45,10.404,
    {trim:white,split:9.416,drape:k?'slat':null,count:2,bar:0.058}),paint,white,null,10.513];
  valleyRoof(lo,hi,front,seam,null,h,top,slateB,[centre(5.15,true),centre(7.33,false)],6628,cream,false,false);
  turn(0,-0.329,0,()=>boxCooler(6.987,8.418,0.501,0.37));
  sheet(left,right,seam,d,top,tar,1.187,tin);
  for(const x of [left,right])line(x,seam,top,x,d,top,0.033,rain,6);
  for(const [x,y,z] of [[0.236,2.889,12.654],[0.244,11.772,12.412],[12.276,2.968,12.564],[12.273,11.371,12.229]]){
    stack(x,y,7.931,z,x<6?north:south,0.447,0.797,greywood);
    for(const k of directions)B(x-0.259,y+0.397*k-0.035,8.039,x+0.259,y+0.397*k+0.038,8.97,tin);
  }
  for(const [x,y,r] of [[6.077,7.394,0.073],[6.488,7.627,0.086],[6.314,8.023,0.076]])vent(x,y,top,0.266,r,tin);
}
function rearRoof(){
  const a=0.106,b=11.799,r=19.448;
  // The rear ridge sits 0.32 m lower. Close the vertical step where
  // the two membranes meet, following the two asymmetrical pitches.
  const end=11.344;
  // The outside pitches stop at the rear wall. A hipped cap here would
  // fill both of its attic windows with a second, coplanar slate sheet.
  sheet(2.164,9.238,d,r,end,tar,1.126,tin);
  for(const [u,x] of [[a,2.164],[b,9.238]]){
    const p=new V(u,d,h),q=new V(x,d,end),v=new V(0,r-d);
    if(u<x)quad(p,q,q.add(v),p.add(v),slate);
    else quad(q,p,p.add(v),q.add(v),slate);
    line(u,d,h,u,r,h,0.059,rain,6);
    line(x,d,end,x,r,end,0.034,tin,5);
  }
  B(a,d,h-0.118,b,r,h,paint);
  turn(w,d+0.008,2,()=>{
    B(w-right,-0.004,h,w-left,0.094,top,tin);
    for(const [x,j] of [[w-right,-1],[w-left,1]]){
      const p=new V(x,0,h),q=new V(x+j*1.837,0,h),t=new V(x,0,top);
      if(j>0)quad(p,q,t,t,grey);else quad(q,p,t,t,grey);
    }
  });
  glassCap(5.318,14.676,0.763,1.243,end);
  glassCap(6.321,14.684,0.781,1.246,end);
  turn(b,r,2,()=>{
    wall(b-9.238,b-2.164,h,end,greywood,[hung(3.826,1.117,8.946,10.372,'slat'),
      hung(7.903,1.396,8.926,10.364,'parted')],6642);
    for(const [x,u] of [[b-9.238,0],[b-2.164,b-a]]){
      const p=new V(Math.min(x,u),0,h),q=new V(Math.max(x,u),0,h),t=new V(x,0,end);
      quad(p,q,t,t,greywood);
      stroke(u,-0.048,h,x,end,0.118,paint,0.082);
    }
    for(const x of [3.826,7.903]){
      const half=x<5?0.598:0.738;
      B(x-half,-0.058,10.351,x+half,0.036,10.439,cream);
      for(const k of directions){
        const u=x+k*half;
        B(u-0.044,-0.052,8.823,u+0.044,0.039,10.418,paint);
      }
    }
    for(let j=0;j<15;j++){
      const z=h+0.179+j*0.198, v=(z-h)/(end-h);
      for(const [a,c] of [[(b-9.238)*v,2.971],[8.697,b-0.106-(2.164-0.106)*v]])
        B(a,-0.019,z,c,0.004,z+0.009,tin);
    }
  });
}
export function spadinaGables(){sideRoof();rearRoof();}
export function spadinaBacks(){
  const a=0.106,b=11.799,r=19.448;
  turn(0,d,3,()=>{
    serviceWall(0,d,h,north,[utility(4.584),bedroom(4.553),bedroom(9.334),
      utility(10.352,0.691,1.314,3.117)],6637,[1.29,13.478]);
    intake(6.854,0,1.067,0.534,0.312,tin);
    meter(1.858,0,1.722);
  });
  turn(w,0,1,()=>{
    serviceWall(0,d,h,south,[utility(5.604,0.798,1.62,3.147),bedroom(5.681),
      bedroom(7.584),utility(10.074)],6617,[0.385,12.774]);
    for(const u of [2.906,11.364])B(u-0.278,-0.054,0.53,u+0.27,0.094,h,repoint);
  });
  segment(a,d+0.217,0,d,s=>wall(0,s,0.07,h,north));
  segment(w,d,b,d+0.217,s=>wall(0,s,0.07,h,south));
  turn(a,r,3,()=>serviceWall(0,r-d-0.209,h,north,[utility(2.515),bedroom(2.461)],6638,[0.397]));
  turn(b,d+0.216,1,()=>serviceWall(0,r-d-0.212,h,south,[utility(1.815),bedroom(1.811)],6618,[4.979]));
  // 661 has a shallow kitchen addition to the east. Keep its roof
  // below the second-storey sills. Yard doors are inferred.
  turn(b,r,2,()=>{
    const span=b-a;
    serviceWall(4.62,span,h,rear,[rearDoor(8.171),utility(6.186),utility(10.111),
      bedroom(6.278),bedroom(8.317),bedroom(10.201)],6633,[5.185,11.296]);
    serviceWall(0,4.62,h,rear,[bedroom(1.01),bedroom(3.554)],6613,[],3.431);
    B(0,0,0.068,0.258,0.153,3.449,rear);
    B(4.416,0,0.068,4.624,0.153,3.449,rear);
    meter(8.992,0,1.531);
    turn(0.241,-1.925,0,()=>{
      serviceWall(0,4.198,3.512,repoint,[rearDoor(1.117),utility(3.04,1.172)],6615,[3.971]);
      turn(0,1.926,3,()=>serviceWall(0,1.926,3.511,rear,[],6612));
      turn(4.198,0,1,()=>serviceWall(0,1.926,3.512,rear,[utility(0.892,0.717,1.588,2.868)],6611));
      sheet(-0.117,4.314,-0.134,1.951,3.558,tin,0.52,rain);
      vent(3.067,1.219,3.551,0.387,0.113,zinc);
    });
  });
  drive(2.882,r,4.413,23.911,0.156,2);
  drive(9.678,21.357,11.225,23.909,0.157,1);
}
