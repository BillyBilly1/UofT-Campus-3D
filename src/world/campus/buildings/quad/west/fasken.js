// Fasken Martineau Building, at the foot of the Spadina houses.
// The paired rear ramp is an interpretation of the footprint. The
// clinic confirms its rear entrance but does not publish the section.
import { B,V,M,group,turn,red,quad,line,stroke } from '../../robarts/sussex-detail.js';
import { cut,entry,guard,sign,intake,iron,zinc } from '../../robarts/huron-detail.js';
import { houseWall as wall,directions,segment,drip,sideGuard,vent,sheet,tar,pipe } from './fabric.js';
import { serviceWall,flankGable,valleyRoof,white,grey,rain,slate } from './washington-parts.js';
import { stack,glassCap } from './washington-roof.js';
import { archRing,boxCooler } from './sussex-leads.js';
import { cutLine,f,cornice as h,span as w,brick,orange,black,pink,sandstone,jamb,unit,foot,faskenFront } from './fasken-front.js';
import { legalRamp as ramp } from '../../../../../simulation/campus/quad-west.js';

const back=red(0x8e4b39),tin=new M(0x605d5c,0.31), base=new M(0x98938d,0.0214);
const mortar=new M(0xb3957c,0.0212), slateTrim=new M(0x3a3737,0.0218);
const d=21.121,end=11.033,left=2.635,right=9.524,y0=3.086;
function flank(){
  turn(w,0,1,()=>{
    const a=3.123;
    const windows=[];
    for(const [x,width] of [[4.834,1.842],[8.098,0.712],[9.412,0.726],[10.707,0.703],
      [14.031,1.721],[16.955,0.909],[19.448,0.917]]){
      for(const upper of [false,true])windows.push(unit(x,width,upper));
    }
    wall(a,d,0.063,h,brick,windows,6557);
    for(const p of windows){
      archRing(p.x,p.r,p.z,p.rise,0.169,orange,mortar,false);
      drip(p.x-p.r-0.078,p.x+p.r+0.078,0,p.low-0.134,0.129,0.058,pink);
      if(p.r>0.731)for(const k of directions){
        const x=p.x+k*(p.r-0.319);
        B(x-0.035,0.131,p.low,x+0.036,0.182,p.z,jamb);
      }
    }
    for(const [x,z] of [[4.834,6.62],[14.031,3.464],[16.951,6.567]])boxCooler(x,z,0.611,0.384);
    foot(a,d);
    for(const z of [1.472,4.647,7.674])drip(a,d,0,z,0.041,0.073,orange);
    for(const u of [6.699,12.381,18.157]){
      B(u-0.191,-0.091,0.213,u+0.193,0.057,h,back);
      for(const z of [4.692,7.491])drip(u-0.242,u+0.251,-0.077,z,0.051,0.112,pink);
    }
    for(const q of [3.349,12.633,20.616])pipe(q,0,0.274,h,jamb);
    for(const c of [8.654,14.073,17.327])intake(c,0,0.527,0.846,0.382,iron);
  });
  turn(0,0,0,()=>pipe(9.421,0,0.237,h,jamb));
  turn(0,16.173,3,()=>{
    serviceWall(0,16.173,h,back,[unit(1.561,0.737),unit(1.594,0.752,true),
      unit(5.678,0.822,true),unit(9.247,0.826,true),unit(12.843,0.801)],6560,[0.674,14.63]);
    intake(5.862,0,1.813,0.929,0.536,tin);
  });
  turn(0,16.173,2,()=>wall(-1.417,0,0.044,h,back,[],6552));
  turn(1.417,d,3,()=>serviceWall(0,d-16.173,h,back,[unit(2.347,0.677,true)],6551,[0.494]));
  turn(w,d,2,()=>{
    const leaf=entry(w-3.631,1.463,ramp.top,3.651,{count:2,trim:black,split:3.373,depth:0.139});
    wall(0,w-1.417,0.072,h,back,[leaf,unit(1.411,1.016),unit(3.117,0.927),
      unit(5.486,1.447),unit(7.231,0.837),...[1.416,3.104,5.477,7.263,9.048].map(x=>unit(x,0.899,true))],6558);
    for(const x of [0.486,6.576,10.914])pipe(x,0,0.361,h,tin);
    for(const z of [4.716,7.734])drip(0,w-1.414,0,z,0.093,0.111,orange);
    B(w-4.543,-0.93,3.762,w-2.729,0.104,3.846,tin);
    for(const x of [w-4.406,w-2.855])line(x,-0.816,3.792,x,-0.062,4.373,0.032,zinc);
    B(w-5.143,-0.066,2.535,w-4.582,0.078,2.918,tin);
    sign('655',w-4.869,-0.081,2.668,0.294,0.144,white);
    intake(2.246,0,0.856,0.727,0.414,tin);
  });
}
function rampWalk(){
  const {a,b,v,u,r,top,low}=ramp, mid=(low+top)/2;
  B(a-1.543,v,0.117,a,u,top,base);
  B(b,v,0.117,b+1.531,r,mid,base);
  sideGuard(a-1.478,v,u,top,iron,0.929);
  sideGuard(b+1.463,v,r,mid,iron,0.929);
  guard(a-1.478,a,u,top,0.928,iron);
  for(const y of [v,r])guard(b,b+1.463,y,mid,0.928,iron);
  for(const [l,t,z0,z1] of [[v,u,top,mid],[u,r,low,mid]]){
    const p=new V(a,l,z0),q=new V(b,l,z1),s=new V(0,t-l),dz=new V(0,0,0.122);
    quad(p,q,q.add(s),p.add(s),base);
    quad(p.sub(dz),q.sub(dz),q,p,base);
    quad(q.add(s).sub(dz),p.add(s).sub(dz),p.add(s),q.add(s),base);
    quad(q.sub(dz),p.sub(dz),p.add(s).sub(dz),q.add(s).sub(dz),base);
    for(const y of [l+0.052,t-0.052]){
      for(const rise of [0.093,0.918])line(a,y,z0+rise,b,y,z1+rise,0.032,iron,6);
      for(let j=0;j<=8;j++){
        const x=a+(b-a)*j/8,z=z0+(z1-z0)*j/8;
        B(x-0.026,y-0.026,j%2===0?0.125:z,x+0.026,y+0.026,z+0.941,iron);
      }
    }
  }
  B(a-2.032,u+0.039,0.088,a,r,low,base);
}
function porchPeak(){
  // Only the corner bay turns through 45 degrees. Vertical black
  // backing and paired mullions belong inside the projecting verge.
  const c=12.084,l=-0.211;
  const heel=new V(10.496,1.884,h+0.026);
  for(let i=1;i<cutLine.length;i++){
    const p=new V(...cutLine[i-1],h+0.026),q=new V(...cutLine[i],h+0.026);
    quad(p,q,heel,heel,black);quad(q,p,heel,heel,jamb);
  }
  segment(c-1.323,l-1.323,c+1.323,l+1.323,s=>{
    const r=s*0.5, z=10.938;
    flankGable(0,r,s,h,z,black,jamb,cut(r,1.094,h+0.116,9.844,{trim:black,
      depth:0.125,split:0,count:2,drape:'reed'}),6588);
    for(const k of directions){
      const x=r+k*(r+0.016);
      const u=new V(x,-0.287,h-0.053),p=new V(r,-0.287,z+0.037),v=new V(0,3.546);
      if(k<0)quad(u,p,p.add(v),u.add(v),slate);else quad(p,u,u.add(v),p.add(v),slate);
      const b=u.add(new V(0,0,-0.083)),t=p.add(new V(0,0,-0.083)),cut=new V(0,0.365);
      if(k<0)quad(t,b,b.add(cut),t.add(cut),jamb);else quad(b,t,t.add(cut),b.add(cut),jamb);
      stroke(x,-0.317,h-0.053,r,z,0.181,jamb,0.179);
      stroke(x,-0.355,h+0.043,r,z+0.114,0.047,tin,0.144);
      stroke(x,-0.334,h-0.206,r,z-0.174,0.052,black,0.089);
      const corner=r+k*0.602;
      B(corner-0.044,-0.049,h,corner+0.047,0.065,9.947,pink);
      for(let i=0;i<9;i++){
        const a=x+(r-x)*(0.043+0.109*i),t=h+(z-h)*(0.043+0.109*i);
        B(a-0.044,-0.362,t-0.163,a+0.042,-0.316,t-0.081,slateTrim);
      }
    }
    for(let i=0;i<14;i++){
      const x=i*s/14;
      B(x+0.009,-0.068,h-0.156,x+s/14-0.008,0.067,h+0.066,jamb);
      B(x+0.037,-0.079,h-0.116,x+s/14-0.039,-0.063,h+0.024,black);
    }
    line(r,-0.311,z+0.082,r,3.311,z+0.082,0.057,tin,6);
  });
}
function roof(){
  const fore=-0.196;
  sheet(left,right,y0,d,end,tar,1.457,tin);
  const window=(x,k)=>cut(x,1.492,h+0.268,9.745,{trim:black,depth:0.136,count:2,
    split:9.071,drape:k?'reed':'slat',use:'study',room:1.768});
  // The east and west dormers are set at different depths. The
  // southern roof has an additional pointed light between two sheds.
  const peak=(c,r,y,k)=>[c,r,y,10.946,window(c,k),jamb,black,null,9.813];
  valleyRoof(-0.039,right,fore,y0,null,h,end,slate,
    [peak(1.641,1.653,-0.247,false),peak(5.781,1.347,-0.298,true)],6544,jamb,false,false);
  turn(-0.039,16.172,3,()=>{
    valleyRoof(0,16.172-y0,0,left+0.039,null,h,end,slate,[peak(9.138,1.311,-0.17,false)],6559,jamb,false,false);
  });
  turn(w+0.084,0,1,()=>{
    valleyRoof(y0,d,0,w+0.084-right,null,h,end,slate,[peak(6.688,1.44,-0.131,true),
      peak(11.426,1.567,-0.192,false),peak(15.828,1.127,-0.173,true)],6561,jamb,false,false);
    turn(0,-0.131,0,()=>boxCooler(6.679,8.615,0.631,0.425));
  });
  const p=new V(-0.039,fore,h),q=new V(-0.039,y0,h),t=new V(-0.039,y0,end);
  quad(q,p,t,t,slate);
  quad(q,t,new V(left,y0,end-0.002),new V(left,y0,end-0.002),slate);
  B(-0.023,-0.033,h-0.106,w-0.029,16.169,h-0.047,black);
  const a=new V(right,fore,h),b=new V(w+0.084,y0,h),v=new V(right,y0,end);
  quad(a,b,v,v,slate);line(b.x,b.y,h,v.x,v.y,end,0.062,tin,5);
  const elbow=new V(w+0.084,fore,h);
  quad(a,elbow,b,b,slate);
  // Northern return narrows behind the two-storey service recess.
  const rear=new V(1.417,16.172,h),edge=new V(left,16.172,end);
  quad(rear,edge,new V(left,d,end),new V(1.417,d,h),grey);
  quad(rear,new V(-0.039,16.172,h),edge,edge,slate);
  turn(w,d,2,()=>{
    wall(w-right,w-left,h,end,back,[window(4.959,true),window(7.942,false)],6564);
    for(const [u,x] of [[-0.084,w-right],[w-1.417,w-left]]){
      const p=new V(Math.min(u,x),0,h),t=new V(Math.max(u,x),0,h),q=new V(x,0,end);
      quad(p,t,q,q,back);stroke(u,-0.048,h,x,end,0.158,black,0.14);
    }
  });
  for(const [x,y] of [[4.726,7.337],[4.705,11.614],[6.091,11.627]])
    for(const s of [-0.243,0.231])vent(x+s,y,end,0.389,0.133,rain);
  glassCap(5.464,8.767,1.163,0.938,end);stack(0.604,8.697,h-0.104,11.071,back,0.562,0.749,sandstone);
  porchPeak();
}
export function fasken(){
  group('史巴丹拿道法律援助处 · Fasken Building and Downtown Legal Services');
  turn(f.x,f.y,3,()=>{faskenFront();flank();rampWalk();});
  group('法学院转角坡顶 · Fasken corner gable and roof');
  turn(f.x,f.y,3,roof);
}
