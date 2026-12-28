// The two roof plans diverge behind their clipped hips. Municipal
// leaf-off imagery shows the high ridge continuing on the south side
// of 709 but two low platforms on the 705/707 properties. Door locations
// and kitchen fenestration are inferred from the spaces left in the yard.
import { B,V,M,quad,turn,line,stroke,red } from '../../robarts/sussex-detail.js';
import { entry,guard,downlight,intake,iron,zinc } from '../../robarts/huron-detail.js';
import { sheet,pipe,tar,hip,vent,meter,drip,directions,sideGuard,houseWall as wall,gableRoof } from './fabric.js';
import { hung,flankGable,serviceWall,bedroom,utility,rearDoor,white,cream,grey,rain,slate,slateB } from './washington-parts.js';
import { stack,crossRoof } from './washington-roof.js';
import { drive } from './washington-lane.js';
import { utsWings } from '../../../../../simulation/campus/quad-west.js';

const wine=red(0x713734),redRear=red(0x8c4b39),light=new M(0xd9d0be,0.0214);
const brown=new M(0x403938,0.0218),green=new M(0x343c36,0.0218),greywood=new M(0x585551,0.0218);
const marble=new M(0xc4b89e,0.0216),slat=new M(0xc2bcb5,0.0218),deal=new M(0x977457,0.0218);
const seam=new M(0x534640,0.211),membrane=new M(0x5a5554,0.0214);
const deep=8.867;

// The northern face on the new drive has a tall attic window above
// a single upper sash. It projects past the outside slope of the hip.
function driveGable(h,cap,brick) {
  const x=4.423,r=2.528,top=cap-0.323;
  turn(0,-0.049,0,()=>flankGable(x-r,x,x+r,h,top,brick,cream,
    hung(x,0.736,h+0.272,h+1.696,'parted',white),7114));
  const a=new V(x-r,-0.148,h+0.028),b=new V(x+r,-0.148,h+0.028);
  const c=new V(x,-0.148,top+0.036),d=new V(x,1.937,top+0.036);
  const e=new V(x-r,0.02,h+0.028),f=new V(x+r,0.02,h+0.028);
  quad(a,c,d,e,slate);
  quad(c,b,f,d,slate);
  for(const t of [a,b]){
    stroke(t.x,-0.199,h-0.054,x,top,0.148,white,0.131);
    line(t.x,0,h,x,1.926,top+0.034,0.05,rain,7);
  }
  line(x,-0.204,top+0.072,x,1.943,top+0.072,0.047,zinc,7);
}
export function northRoof({north,h,w,cap,brick,n,front,end}){
  const paint=north?cream:white,high=north?slate:grey,mid=w/2;
  const a=1.955,b=w-a;
  const long=(x,p)=>hung(x,0.938,h+0.251,h+1.677,'slat',p,{split:h+1.165});
  const dormer=hung(mid,1.233,h+0.179,h+1.747,north?'parted':'reed',paint,{count:2});
  crossRoof({eave:h,cap,a:-0.057,b:w+0.057,west:a,east:b,innerW:3.967,innerE:w-3.967,
    fore:front-0.216,front:-0.198,y0:3.947,y1:6.63,back:deep+0.131,slopes:high,
    membrane,seed:10*n,trim:paint,web:false,
    gables:[[brick,long(a,white),paint,front],[brick,long(b,white),paint,end,end-0.235]],
    frontCuts:[[mid,1.072,-0.281,cap-0.147,dormer,slat,paint,null,h+1.983]],rearCuts:[]});
  for(const [x,y,trim] of [[a,front,paint],[b,end,paint]]){
    for(const k of directions) {
      const u=x+k*0.541;
      B(u-0.036,y-0.063,h+0.149,u+0.038,y+0.042,h+1.79,trim);
      stroke(x,y-0.045,h+1.931,x+k*0.373,h+1.769,0.079,trim,0.072);
    }
  }
  for(let j=0;j<13;j++)for(const k of directions){
    const u=mid+k*1.613;
    B(u-0.024,-0.336,h+j*0.144,u+0.025,0.063,h+j*0.144+0.031,cream);
  }
  turn(0,deep,3,()=>{
    const openings=north?[bedroom(4.423,0.85,4.491,6.379),utility(7.646,0.763)]:
      [bedroom(2.363),utility(3.664),bedroom(7.069)];
    serviceWall(0,deep,h,brick,openings,n*10+24,[0.311,deep-0.16]);
    if(north)driveGable(h,cap,wine);
  });
  turn(w,0,1,()=>serviceWall(0,deep,h,brick,
    [utility(2.384),bedroom(2.407),utility(6.244),bedroom(7.361)],n*10+31,[0.357,deep-0.314]));
  turn(w,deep,2,()=>{
    // Rear wall pockets line up with the matching light wells.
    const l=north?1.021:0.97,r=north?0.9:1.327;
    wall(0,l,0.062,h,redRear,[],n*10+21);
    wall(w-r,w,0.062,h,redRear,[],n*10+22);
    const z=north?6.795:6.912;
    const opening=entry(w-3.11,0.916,z,z+2.201,{wood:true,split:z+1.93,trim:green});
    wall(w-5.72,w-1.943,z,9.92,redRear,[opening,bedroom(w-4.535,0.871,z+0.5,z+1.933)],n*10+22);
    // Close the two small triangular returns where the pitch rises
    // above the exposed brick. Keep attic doors clear of the low roof.
    for(const x of [0,w]){
      const c=x===0?1.951:w-1.951;
      const i=new V(Math.min(x,c),0,h),j=new V(Math.max(x,c),0,h);
      quad(i,j,new V(c,0,cap),new V(c,0,cap),redRear);
    }
    wall(1.95,w-5.72,h,cap,redRear,[],n*10+26);
    wall(w-5.72,w-1.943,9.92,cap,redRear,[],n*10+28);
  });
  stack(north?0.496:0.649,7.4,h,10.417,redRear,0.419,0.742,marble);
  stack(w-0.441,north?7.562:7.851,h,10.317,wine,0.381,0.709,marble);
  if(!north)stack(5.827,9.239,6.954,9.981,brick,0.437,0.634,marble);
}
function terrace(l,r,b,z,north){
  // A separate board surface inset from the parapet on the 707 side.
  const x=l+0.315,u=r-0.245,a=deep+0.014,v=b-0.348;
  sheet(l-0.067,r+0.049,deep-0.103,b+0.071,z-0.049,membrane,1.16,tar);
  const w=u-x,count=Math.ceil(w/0.165);
  for(let j=0;j<count;j++)
    B(x+w*j/count,a,z-0.054,x+w*(j+1)/count-0.009,v,z,north?greywood:deal);
  for(const s of [x,u])sideGuard(s,a+0.139,v,z,iron,1.038);
  guard(x,u,v,z,1.038,iron,0.131);
  B(x+0.831,a-0.061,z,u-1.274,a+0.401,z+0.048,slat);
  if(!north){
    // The 2015 view has a circular shadow on the rear boards. Furniture
    // type is an estimate; no occupant or personal effects are modelled.
    const X=(x+u)/2,Y=(a+v)/2;
    line(X,Y,z,X,Y,z+0.741,0.049,iron,8);
    line(X,Y,z+0.739,X,Y,z+0.798,0.562,greywood,16);
    for(let i=0;i<3;i++){
      const c=X+Math.cos(i*2.094)*0.347,d=Y+Math.sin(i*2.094)*0.347;
      line(c,d,z,c,d,z+0.743,0.027,iron,6);
    }
  }
}
export function kitchens({n,north,w,h}) {
  const cuts=utsWings[north?0:1];
  for(const [i,[a,b,d,c]] of cuts.entries()){
    const inside=i===0,mat=inside?north?slat:redRear:north?wine:light;
    const roof=inside?(north?6.795:6.912):(north?7.811:7.154);
    const width=b-a,depth=d-deep;
    turn(b,d,2,()=>{
      const q=b-c;
      serviceWall(0,width,roof,mat,[rearDoor(q,0.964,inside?green:brown),utility(q-1.361),
        utility(q+1.392),bedroom(q-1.055),bedroom(q+1.053)],n*10+i,[0.16,width-0.196]);
      meter(q-0.841,0,1.516);
      if(!inside&&north)
        flankGable(0,width/2,width,roof,9.546,mat,puttyDark,hung(width/2,0.7,roof+0.17,roof+1.01,'parted'),7096);
      if(!inside&&!north)intake(0.968,0,3.196,0.741,0.356,greywood);
    });
    if(inside){
      turn(a,d,3,()=>{
        serviceWall(0,depth,roof,mat,[utility(2.252),utility(3.524),bedroom(2.299),
          bedroom(3.534),utility(6.008),bedroom(6.217)],n*10+11,[0.341]);
        if(north)for(let j=0;j<44;j++) {
          const z=0.087+j*0.148;
          if(z<1.208||z>3.061&&z<4.289||z>6.233)drip(0,depth,0,z,0.014,0.017,greywood);
        }
      });
      terrace(a,b,d,roof,north);
    }else{
      turn(b,deep,1,()=>serviceWall(0,depth,roof,mat,[utility(2.607),bedroom(2.618),
        utility(5.819),bedroom(5.841)],n*10+15,[0.212,depth-0.232]));
      turn(a,d,3,()=>{
        wall(0,depth,0.055,
          roof,mat,[],n*10+17);
      });
      if(north)gableRoof((a+b)/2,deep-0.077,d+0.164,roof,9.546,width+0.153,slateB,brown,0.229);
      else {
        sheet(a,b,deep,d,roof,membrane,1.338,seam);
        vent(a+0.791,deep+2.79,roof,0.422);
        vent(b-0.611,d-1.428,roof,0.398);
      }
    }
    drive(c-0.584,d,c+0.584,21.642,0.146,1);
  }
}
const puttyDark=new M(0xc2b8a9,0.0216);
