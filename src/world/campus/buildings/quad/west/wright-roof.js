// The asymmetrical front and south gables meet the same upper membrane.
// The lower rear roof is offset east of the party valley and steps down
// once more at the painted extension. See 2024 city orthophoto.
import {B,V,M,quad,line,turn,stroke} from '../../robarts/sussex-detail.js';
import {cut,sign,zinc} from '../../robarts/huron-detail.js';
import {directions,drip,sheet,vent,tar} from './fabric.js';
import {valleyRoof,hung,slate,grey,rain} from './washington-parts.js';
import {stack} from './washington-roof.js';
import {boxCooler} from './sussex-leads.js';

const dark=new M(0x322e31,0.0218),char=new M(0x484345,0.0218);
const tan=new M(0xb7a58f,0.0216),plaster=new M(0xd7d2c7,0.0216);
const tint=new M(0x944644,0.165),red=new M(0x7c4639,0.0216),matte=new M(0x69615b,0.0214);
function rake(x,y,r,h,top,decorated){
  for(const k of directions){
    const u=x+k*r,dz=top-h;
    for(const [z,step,d,w] of [[0,0.143,-0.081,0.202],[0.043,0.042,-0.143,0.098],[-0.112,0.061,-0.121,0.065]]){
      stroke(u,y+d,h+z,x,top+z,step,char,w);
    }
    if(!decorated)continue;
    for(let j=0;j<12;j++){
      const t=(j+0.521)/12,a=u-k*r*t,b=h+dz*t;
      stroke(a-0.053*k,y-0.172,b-0.051,a+0.054*k,b+0.018,0.032,tan,0.029);
    }
    stroke(x+k*1.989,y-0.004,h-0.667,x+k*2.331,h-0.128,0.073,char,0.117);
    B(x+k*1.988-0.049,y-0.059,h-0.713,x+k*1.988+0.05,y+0.156,h+0.047,char);
  }
  if(!decorated)return;
  for(let j=0;j<14;j++){
    const at=i=>[x+0.633*Math.cos(i*Math.PI/14),top-1.068+0.568*Math.sin(i*Math.PI/14)];
    const [a,b]=at(j),[c,d]=at(j+1);
    stroke(a,y+0.012,b,c,d,0.066,tan,0.104);
  }
  line(x,y-0.01,top-0.863,x,y-0.01,top-0.421,0.081,tan,8,0.114);
  line(x,y-0.01,top-0.992,x,y-0.01,top-0.864,0.058,plaster,8,0.119);
}
export function wrightRoof(w,h,paint){
  const cap=11.547,x=5.455,r=2.333,fore=-1.339;
  const light=cut(x,1.119,h+0.232,h+1.72,{trim:dark,count:1,split:h+0.812,room:1.883,use:'study'});
  valleyRoof(0,w,-0.133,3.184,null,h,cap,slate,
    [[x,r,fore,cap-0.068,light,paint,char,null]],7040,dark,false,false);
  rake(x,fore-0.224,r,h,cap-0.066,true);
  turn(0,fore,0,()=>{
    boxCooler(x+0.238,h+0.254,0.489,0.491);
    // The red panel on the upper sash is legible in both 2023 views.
    B(x-0.476,0.207,h+0.881,x+0.479,0.232,h+1.624,tint);
    sign('UNIFOR',x,0.199,h+1.031,0.737,0.138,plaster);
    line(x,0.197,h+1.407,x,0.187,h+1.407,0.117,plaster,13);
    line(x,0.183,h+1.407,x,0.174,h+1.407,0.086,tint,13);
    drip(x-1.051,x+1.051,0,h+0.04,0.049,0.108,plaster);
  });
  const a=1.912,b=w-1.969,e=8.631;
  sheet(a,b,3.184,e,cap,matte,1.161,rain);
  // Fold the north hip into the front slope along a short return.
  turn(0,e,3,()=>valleyRoof(0,e-3.184,0,a,null,h,cap,slate,[],7042,char,false,false));
  turn(w,0,1,()=>{
    const center=7.958,peak=cap-0.483;
    const light=hung(center,1.321,h+0.207,h+1.48,'reed',dark,{count:2});
    valleyRoof(3.184,e+2.117,-0.044,w-b,null,h,cap,slate,
      [[center,2.493,-1.169,peak,light,paint,dark,null]],7046,dark,false,false);
    rake(center,-1.393,2.493,h,peak,false);
  });
  for(const [u,v] of [[0,a],[w,b]]){
    const i=new V(u,-0.133,h),j=new V(u,3.184,h),k=new V(u,3.184,cap),l=new V(v,3.184,cap);
    if(!u){quad(j,i,k,k,slate);quad(l,k,j,j,slate);}
    else{quad(i,j,k,k,slate);quad(k,l,j,j,slate);}
    line(u,-0.133,h,u,3.184,cap,0.057,char,5);
  }
  // Short east return slopes down onto the second roof. The two thin
  // hip cheeks below ensure that light cannot leak under the cap.
  const edge=e+2.117;
  const A=new V(a,e,cap),B1=new V(b,e,cap),C=new V(b,edge,cap),D=new V(0,e,h);
  const E=new V(0,edge,h),F=new V(w,edge,h);
  quad(A,B1,C,E,slate);
  quad(A,E,D,D,paint);
  quad(A,D,E,E,paint);
  quad(E,C,F,F,paint);
  line(a,e,cap,b,e,cap,0.041,rain,5);
  B(0,0,h-0.129,w,16.589,h-0.026,dark);
  // Rear ridge and the small off-centre cap over the south door.
  const rear=16.587,z=10.037,y=9.021;
  const apex=new V(4.042,y,z),p=new V(4.042,rear-1.531,z);
  const left=new V(0,y,h),right=new V(w,y,h);
  const l=new V(0,rear,h),r1=new V(w,rear,h);
  quad(l,left,apex,p,grey);quad(right,r1,p,apex,grey);quad(l,p,r1,r1,grey);
  line(4.042,y,z,4.042,rear-1.531,z,0.057,rain,6);
  for(const u of [l,r1])line(u.x,u.y,h,p.x,p.y,z,0.044,rain,5);
  sheet(6.099,w+0.083,13.473,16.364,h+0.694,tar,0.731,rain);
  B(w-0.103,13.462,h-0.073,w+0.047,16.41,h+0.681,paint);
  B(6.088,13.471,h-0.059,w,13.56,h+0.683,paint);
  B(6.093,16.274,h-0.059,w,16.359,h+0.683,paint);
  vent(7.992,15.373,h+0.693,0.344,0.106);
  stack(0.481,8.221,7.524,10.25,red,0.437,0.826,plaster);
}
