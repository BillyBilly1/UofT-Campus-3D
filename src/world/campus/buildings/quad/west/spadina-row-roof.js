// Winter orthophoto 2024. A single gable at the centre of 695–697,
// two outer gables at 691–693. The footprint of the darker rear
// membrane is narrower than the front of either pair.
import {B,V,M,turn,red,quad,line} from '../../robarts/sussex-detail.js';
import {cut,zinc,iron,downlight} from '../../robarts/huron-detail.js';
import {houseWall as wall,drip,pipe,sheet,vent,tar,meter,directions} from './fabric.js';
import {hung,utility,bedroom,rearDoor,valleyRoof,white,cream,grey,slate,slateB,rain} from './washington-parts.js';
import {stack,glassCap} from './washington-roof.js';
import {drive} from './washington-lane.js';
import {spadinaRowEnds as ends} from '../../../../../simulation/campus/quad-west.js';

const side=red(0x824632),yellow=red(0xb29670),wine=red(0x713b33),refaced=red(0x984f41);
const black=new M(0x312e31,0.0218),casing=new M(0xd1cbc1,0.0218);
const paint=new M(0xb0a99d,0.0212),felt=new M(0x514c4e,0.231);

function returnWall(w,length,h,north){
  turn(0,length,3,()=>wall(0,length,0.051,h,wine,[],north?6985:6936));
  turn(w,0,1,()=>{
    const lights=[];
    if(!north)for(const x of [4.125,7.556,10.267,14.603,17.348,19.047]){
      if(x!==4.125&&x!==14.603)lights.push(utility(x,0.922,1.428,3.378));
      lights.push(bedroom(x,0.853,4.576,6.313,cream));
    }
    wall(0,length,0.057,h,side,lights,6912);
    if(!north){
      for(const x of [2.967,12.411,19.972])pipe(x,0,0.161,h,black);
      for(const z of [1.219,4.378,h-0.173])drip(0,length,0,z,0.085,0.143,wine);
      for(const x of [10.581,10.979])meter(x,0,0.354);
    }
  });
}
export function rowBack(north,w,h){
  const n=north?0:2,d=ends[n],r=ends[n+1];
  const cap=north?10.118:9.963;
  returnWall(w,Math.max(d,r),h,north);
  for(const i of [n,n+1]){
    const a=i===n?0:w/2,b=i===n?w/2:w,door=[3.907,7.744,1.793,10.11][i];
    const mid=(a+b)/2,q=door>mid?-1:1;
    const g=ends[i],m=[yellow,wine,refaced,side][i];
    turn(0,g,2,()=>{
      const x=-door,t=x-q*2.248;
      const lights=[rearDoor(x,1.097,black),utility(t,1.021,1.353,3.159),
        bedroom(x,0.842,4.41,6.227),bedroom(t,0.931,4.456,6.31)];
      if(i!==2)lights.push(hung(-mid,1.214,h+0.247,cap-0.412,'reed',cream,{count:2}));
      wall(-b,-a,0.061,cap,m,lights,6978+i);
      drive(x-0.622,-3.911,x+0.628,0.021,0.144,1);
      B(x-0.623,-0.492,0.071,x+0.642,0.082,0.211,paint);
      B(x-0.718,-0.841,2.71,x+0.703,0.072,2.814,black);
      downlight(x,-0.434,2.697,1.531,1.537);
      for(const k of directions)line(x+k*0.608,-0.088,2.262,x+k*0.608,-0.78,2.72,0.023,iron,6);
      pipe(-mid-2.457,0,0.101,cap,black);
      drip(-b,-a,0,cap-0.136,0.089,0.127,black);
      for(const light of lights){
        const s=light.x-light.r-0.033;
        B(s,-0.028,light.z+0.012,light.x+light.r+0.033,0.085,light.z+0.148,side);
      }
    });
  }
  B(w/2-0.053,Math.min(d,r),0.044,w/2+0.051,Math.max(d,r),cap,side);
}
function outer(x,y,far,h,top,crest,mat,offset){
  const u=new V(x,y,h),v=new V(x,crest,top),p=new V(x,crest,h);
  const q=new V(x,far,top),s=new V(x,far,h);
  if(offset>0){quad(v,u,p,p,mat);quad(q,v,p,s,mat);}
  else{quad(u,v,p,p,mat);quad(v,q,s,p,mat);}
  line(x,y,h,x,crest,top,0.047,rain,5);
  line(x,crest,top,x,far,top,0.052,rain,5);
}
export function rowRoof(north,w,h){
  const n=north?0:2,top=north?10.427:10.519,f=north?-0.178:-0.161;
  const crest=north?3.067:2.806,cap=north?10.118:9.963;
  const peaks=north?[
    [w/2,2.916,-0.419,top,cut(w/2,1.564,h+0.172,h+1.466,
      {trim:cream,count:2,split:h+0.904,room:1.936}),wine,casing,null]
  ]:[1.981,w-1.979].map((x,i)=>[
    x,1.973,i?-0.687:-0.584,top-0.036,
    cut(x,1.017,h+0.194,h+1.762,{trim:white,count:1,split:h+0.985,room:1.436}),
    i?wine:refaced,casing,null]);
  valleyRoof(0,w,f,crest,null,h,top,north?slate:grey,peaks,north?6971:6931,casing,false,false);
  B(0,0,h-0.086,w,crest+0.183,h-0.021,black);
  const flatA=north?12.071:12.018,ramp=flatA+2.363;
  for(const [x,k,d] of [[0,-1,ends[n]],[w,1,ends[n+1]]]){
    outer(x,f,flatA,h,top,crest,north?wine:side,k);
    const a=new V(x,flatA,h),b=new V(x,flatA,top),c=new V(x,ramp,cap),v=new V(x,ramp,h);
    if(k<0)quad(b,c,v,a,side);else quad(c,b,a,v,side);
    B(x-0.046,ramp,h-0.063,x+0.049,d,cap,side);
  }
  if(north)sheet(0,w,crest,flatA,top,felt,1.084,zinc);
  else {
    sheet(0,w/2,crest,flatA,top,tar,1.439,rain);
    sheet(w/2,w,crest,flatA,top,felt,1.288,zinc);
  }
  quad(new V(0,flatA,top),new V(w,flatA,top),new V(w,ramp,cap),new V(0,ramp,cap),grey);
  for(const j of [0,1]){
    const a=j*w/2,b=a+w/2,back=ends[n+j];
    sheet(a,b,ramp,back,cap,j?felt:tar,1.349,zinc);
    if(!north&&!j){
      for(const y of [14.987,19.183])glassCap(1.79,y,0.743,0.619,cap);
    }else if(north&&j)glassCap(9.169,16.903,0.824,1.354,cap);
    vent((a+b)/2,ramp+0.51,cap,0.263,0.084);
  }
  if(!north){
    glassCap(2.149,7.043,0.754,0.843,top);
    glassCap(w/2+0.343,11.656,0.621,0.514,top);
  }
  for(const [x,y] of north?[[w/2,3.442],[0.378,11.247],[w-0.375,11.219]]:
    [[0.426,3.251],[w/2,3.268],[w-0.36,11.014],[0.383,11.294]])
    stack(x,y,top-1.472,top+0.802,x<w/2?side:wine,0.477,0.786,paint);
}
