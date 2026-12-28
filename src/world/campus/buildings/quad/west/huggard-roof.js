// Half-round street window, two tall north attic lights and a separate
// dormer. The latter breaks the north slope, just west of the roof light.
import {B,V,M,red,turn,line,stroke,quad,arch} from '../../robarts/sussex-detail.js';
import {cut,zinc,iron} from '../../robarts/huron-detail.js';
import {houseWall as wall,drip,directions} from './fabric.js';
import {valleyRoof,flankGable,white,slateB,slate} from './washington-parts.js';
import {stack} from './washington-roof.js';
import {boxCooler} from './sussex-leads.js';

const shingle=new M(0xb7bbbd,0.0218),flat=new M(0x989da1,0.0218);
const pale=new M(0xd5d5d1,0.0218), paint=new M(0xe5e1db,0.0218);
const brick=red(0x874e3a), smoke=new M(0x525355,0.296);
function crest(x,y,h,peak,r){
  for(const k of directions){
    const u=x+k*r;
    stroke(u,y,h-0.072,x,peak-0.067,0.205,white,0.271);
    stroke(u,y-0.052,h+0.041,x,peak+0.041,0.074,pale,0.337);
    const n=Math.ceil(r/0.149);
    for(let i=1;i<n;i++){
      const t=i/n;
      stroke(u-k*(r*t-0.029),y+0.029,h-0.224+t*(peak-h),u-k*(r*t+0.029),h-0.176+t*(peak-h),0.089,paint,0.223);
    }
  }
}
function cornice(a,b,h,y){
  for(const [z,d,t,m] of [[-0.183,0.087,0.108,pale],[-0.096,0.143,0.079,white],[-0.032,0.181,0.042,pale]])
    drip(a,b,y,h+z,d,t,m);
  const n=Math.ceil((b-a)/0.149);
  for(let i=0;i<n;i++){
    const x=a+(b-a)*(i+0.5)/n;
    B(x-0.036,y-0.132,h-0.248,x+0.038,y+0.017,h-0.112,paint);
  }
}
function scales(x,h,peak,r,holes){
  for(let i=0;i<22;i++){
    const z=h+0.044+i*0.144,half=r*(1-(z+0.32-h)/(peak-h));
    for(let j=-15;j<=15;j++){
      const u=x+(j+0.5*(i%2))*0.213;
      if(Math.abs(u-x)+0.12>half)continue;
      if(holes.some(f=>Math.abs(u-f.x)<f.r+0.198&&z<=f.z+f.rise+0.107))continue;
      const a=new V(u-0.105,-0.017,z+0.134),b=new V(u-0.076,-0.028,z+0.047);
      const c=new V(u+0.079,-0.028,z+0.047),d=new V(u+0.105,-0.017,z+0.134);
      quad(a,b,c,d,(i+j)%3?pale:shingle);
      quad(b,new V(u,-0.031,z+0.027),c,c,pale);
    }
  }
}
function halfMoon(w,h,peak){
  const mid=w/2,sp=h+0.274;
  const moon=cut(mid,2.006,h+0.115,sp,{trim:white,rise:0.929,bar:0.033,room:1.913});
  flankGable(-0.164,mid,w+0.164,h,peak,flat,null,moon,6951);
  scales(mid,h,peak,mid,[moon]);
  for(const k of directions){
    const x=mid+k*0.359;
    B(x-0.039,0.077,sp-0.153,x+0.038,0.173,sp+0.848,paint);
    B(mid+k*0.126-0.013,0.09,sp+0.412,mid+k*0.126+0.014,0.169,sp+0.789,pale);
  }
  for(const z of [sp+0.363,sp+0.704])drip(mid-0.366,mid+0.366,0.094,z,0.029,0.038,white);
  arch(mid,-0.065,sp,1.053,0.963,0.072,0.087,paint,false,16,white);
  crest(mid,-0.293,h,peak,mid+0.189);
  cornice(-0.149,w+0.136,h,0);
  cornice(mid-1.491,mid+1.493,h,-0.563);
  B(mid-1.517,-0.723,h-0.023,mid+1.507,0.15,h+0.054,white);
  boxCooler(mid+0.054,h+0.147,0.496,0.348);
}
function northLights(c,y,h,top,r){
  turn(c,y,0,()=>{
    const lights=directions.map(k=>cut(k*0.777,0.793,h+0.237,h+0.829,
      {trim:pale,rise:0.559,room:1.743,split:0,bar:0.039}));
    const width=1.278,base=top-(top-h)*width/r;
    wall(-width,width,h,base,flat,lights,6961);
    const apex=new V(0,0,top),l=new V(-width,0,base),u=new V(width,0,base);
    quad(new V(-r,0,h),new V(-width,0,h),l,l,flat);
    quad(new V(width,0,h),new V(r,0,h),u,u,flat);
    quad(l,u,apex,apex,flat);
    scales(0,h,top,r,lights);
    crest(0,-0.244,h,top,r);
    cornice(-r,r,h,0);
  });
}
export function huggardRoof(w,h,rear){
  const hipLength=3.268,peak=10.963,mid=w/2,eave=-0.164,xi=rear-12.407,ra=3.312,xd=rear-3.914;
  const d=cut(xd,1.011,h+0.396,h+1.482,{trim:paint,split:h+0.965,count:2,room:1.812});
  turn(0,rear,3,()=>{
    // Leave the north gable bare behind the two arched openings.
    const top=peak-0.137,fore=-0.217;
    valleyRoof(hipLength,xi-ra,eave,mid,null,h,peak,slateB,[],6971,pale,true,false);
    valleyRoof(xi+ra,rear+0.274,eave,mid,null,h,peak,slate,
      [[xd,1.032,-0.223,10.207,d,shingle,white,null,9.311]],6972,white,true,false);
    const hip=new V(xi,eave+(mid-eave)*(top-h)/(peak-h),top);
    const apex=new V(xi,fore-0.222,top);
    for(const k of directions){
      const x=xi+k*ra,side=new V(x,eave,h),p=new V(x,fore-0.222,h);
      const edge=new V(x,mid,peak),c=new V(xi,mid,peak);
      if(k<0){quad(side,p,apex,hip,slate);quad(side,hip,c,edge,slate);}
      else{quad(p,side,hip,apex,slate);quad(hip,side,edge,c,slate);}
      line(side.x,side.y,h,hip.x,hip.y,hip.z,0.052,zinc,6);
    }
    line(xi,fore-0.221,top,xi,hip.y,top,0.052,zinc,7);
    northLights(xi,fore,h,top,ra);
    cornice(0,xi-ra,h,0);
    cornice(xi+ra,rear,h,0);
    const x=rear-7.146;
    for(const [w,t,z,m] of [[0.527,0.7,0.047,iron],[0.432,0.611,0.128,new M(0x8496a1,0.217)]]){
      const a=(u,q)=>new V(x+u,1.435+q,h+(peak-h)*(1.435+q-eave)/(mid-eave)+z);
      quad(a(-w,-t),a(w,-t),a(w,t),a(-w,t),m);
    }
  });
  turn(w,-0.274,1,()=>valleyRoof(0,rear+0.274-hipLength,eave,mid,null,h,peak,slate,[],6974,pale,false,false));
  halfMoon(w,h,peak);
  // The eastern end is hipped. Its westward return meets both
  // long outer pitches at the end of the main ridge.
  const q=rear-hipLength,tip=new V(mid,q,peak);
  const l=new V(eave,rear+0.148,h),r=new V(w-eave,rear+0.148,h);
  quad(tip,r,l,l,slateB);
  quad(new V(eave,q,h),tip,l,l,slateB);
  quad(tip,new V(w-eave,q,h),r,r,slate);
  for(const p of [l,r])line(p.x,p.y,h,mid,q,peak,0.049,zinc,7);
  turn(w,rear,2,()=>cornice(0,w,h,0));
  B(0,0,h-0.127,w,rear,h-0.021,smoke);
  stack(0.566,12.497,8.723,11.352,brick,0.509,0.822,smoke);
  stack(w-0.426,3.22,7.344,10.513,brick,0.403,0.812,smoke);
}
