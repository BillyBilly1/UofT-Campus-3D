// May 17 walk, 1401.00 and 1406.27 s, looking across Spadina Avenue.
// Both pairs retain full-height cheek windows and a broad porch gable.
// Adam Wynne’s April 2023 front view resolves the obscured line of
// the 705 gallery. The pale gable farther south belongs to 703.
import {B,M,turn,group,red,stroke} from '../../robarts/sussex-detail.js';
import {guard,downlight,bed,zinc} from '../../robarts/huron-detail.js';
import {treads,hip,triangle,gableRoof,drip,directions,segment,sideGuard,houseWall as wall} from './fabric.js';
import {verandaPier,frontDoor,numbered,hung,white,cream,rain,slate,slateB} from './washington-parts.js';
import {drive,woodFence} from './washington-lane.js';
import {westPorches,utsFence} from '../../../../../simulation/campus/quad-west.js';
import {northRoof,kitchens} from './spadina-north-roof.js';

const mulberry=red(0x713934), claret=red(0x653330), warm=red(0x884338);
const green=new M(0x343c36,0.0218),black=new M(0x302e2c,0.0218),grey=new M(0x87827b,0.0214);
const plank=new M(0x695149,0.0218),timber=new M(0xb17b46,0.0218);
const putty=new M(0xddd3c0,0.0212);

function frontBays({north,h,w,front,end,brick,n}) {
  for(const k of directions){
    const x=k<0?1.955:w-1.955;
    const paint=north?cream:white;
    const recess=k<0?front:end;
    const points=[[x-1.955,0],[x-0.837,recess],[x+0.837,recess],[x+1.955,0]];
    // The three distinct sashes follow the angled walls around both
    // storeys. The sill moulding continues around the corners.
    for(let j=0;j<3;j++)segment(...points[j],...points[j+1],span=>{
      const mid=span/2,main=j===1;
      const a=hung(mid,main?1.143:0.829,1.643,3.496,
        main?'parted':'curtain',paint,{split:2.836});
      const b=hung(mid,main?1.121:0.802,4.675,6.518,j===2?'parted':null,paint,{split:5.659});
      wall(0,span,0.057,h,k>0||!north?brick:claret,[a,b],n*10+j+k);
      for(const g of [a,b]){
        const t=g.r+0.084;
        drip(mid-t,mid+t,0,g.low-0.123,0.131,0.087,putty);
        B(mid-t,-0.04,g.z,mid+t,0.079,g.z+0.113,brick);
        for(const s of directions){
          const u=mid+g.r*s;
          B(u-0.036,-0.023,g.low-0.033,u+0.037,0.112,g.z+0.033,paint);
        }
      }
      drip(0,span,0,h-0.15,0.094,0.103,black);
    });
    // A thin soffit beneath the triangular cheek covers the two mitres.
    B(x-1.953,recess,h-0.114,x+1.953,0.111,h-0.034,black);
  }
}
function stairWood(f,c,d,colour) {
  const sides=f.flights;
  const depth=(f.count-1)*sides[0][3];
  for(let i=1;i<f.count;i++){
    const u=f.front-i*sides[0][3],t=f.top-i*f.rise;
    B(c-0.854,u-0.047,t-0.075,c+0.855,u-0.032,t-0.036,colour);
    B(d-0.854,u-0.047,t-0.075,d+0.855,u-0.032,t-0.036,colour);
  }
  for(const x of [c-0.79,(c+d)/2,d+0.789]){
    const h=f.top+0.909;
    turn(x,f.front,1,()=>{
      stroke(-depth,0,h-f.rise*(f.count-1),0,h,0.089,white,0.087);
      stroke(-depth,0,f.pad+f.rise+0.119,0,f.top+0.12,0.067,white,0.062);
      for(let i=0;i<=10;i++){
        const u=-depth*i/10,z=f.top-i/10*f.rise*(f.count-1);
        B(u-0.022,-0.023,z+0.084,u+0.022,0.023,z+0.912,white);
      }
    });
  }
}
function veranda({f,n,north,w,h,brick}) {
  const [left,right]=f.flights,c=left[1],d=right[1],base=f.front;
  const a=frontDoor(c,1.09,f.top,green,cream,false),b=frontDoor(d,1.039,f.top,north?black:timber,cream,!north);
  const upper=(x,s)=>hung(x,0.991,4.686,6.538,s,white,{split:5.811});
  wall(3.91,w-3.91,0.037,h,brick,[a,b,upper(c,'slat'),upper(d,north?'parted':'reed')],n*10+4);
  for(const [door,k] of [[a,-1],[b,1]]){
    numbered(door,k<0?n:n-2,k,1);
    downlight(door.x,-1.657,3.789,2.761,2.547);
  }
  treads(f,white,north?plank:timber);
  stairWood(f,c,d,north?claret:plank);
  const l=f.a,r=f.b,t=f.top;
  B(l,base,0.056,r,0.125,t-0.15,brick);
  B(l-0.039,base-0.037,t-0.153,r+0.044,base+0.062,t-0.101,grey);
  for(let j=1;j<18;j++){
    const y=base+j*0.183;
    B(l,y,t-0.001,r,y+0.009,t+0.004,black);
  }
  const first=0.487,last=w-0.489;
  const u=c-1.133,v=d+1.113;
  for(const x of [first,u,(c+d)/2,v,last]){
    const centre=x===(c+d)/2,half=centre?0.123:0.234;
    B(x-half,base-0.062,0.064,x+half,base+0.399,t+0.86,claret);
    B(x-half-0.036,base-0.091,t+0.813,x+half+0.035,base+0.432,t+0.904,putty);
    verandaPier(x,base+0.159,t+0.89,3.802,white,true);
    for(const k of directions)stroke(x,base+0.16,3.591,x+k*0.233,3.788,0.076,cream,0.103);
  }
  guard(first,u,base+0.161,t,0.849,white,0.132);
  guard(v,last,base+0.161,t,0.85,white,0.132);
  sideGuard(first,base+0.183,-0.577,t,white,0.847);
  sideGuard(last,base+0.183,-0.541,t,white,0.849);
  B(l-0.093,base-0.062,3.769,r+0.159,0.101,3.946,putty);
  drip(l-0.093,r+0.159,base-0.062,3.862,0.073,0.106,white);
  hip(l-0.201,r+0.211,base-0.204,0.047,4.048,4.531,
    l+1.66,r-1.667,-0.414,-0.069,north?slate:slateB,zinc,rain,0.154);
  const mid=(c+d)/2;
  triangle(mid,base-0.242,3.987,2.059,0.682,grey);
  triangle(mid,base-0.26,4.041,1.771,0.529,putty);
  for(let j=0;j<4;j++)drip(mid-1.509+j*0.353,mid+1.509-j*0.353,base-0.261,4.098+j*0.103,0.018,0.013,grey);
  gableRoof(mid,base-0.341,-0.689,4.058,4.703,4.288,slate,cream,0.213);
  // The southern pair has two separate strips of paving. The northern
  // house has one continuous slab across the foot of both flights.
  if(north)drive(c-0.968,-8.816,d+0.934,base-1.621,0.153,1);
  else {
    drive(c-0.71,-8.767,c+0.684,base-1.731,0.152,1);
    drive(d-0.619,-8.613,d+0.69,base-1.738,0.153,2);
    drive(d+0.613,-5.662,11.679,-4.812,0.148,2);
    drive(10.45,-8.619,11.023,-5.641,0.149,1);
  }
  if(north)bed(0.154,-4.883,2.849,-3.717,0.277,0.632,7112);
}
export function spadinaNorth(){
  for(const cfg of [
    {north:true,n:711,f:westPorches.spadina711,w:11.651,h:7.155,cap:10.49,front:-1.384,end:-1.339,brick:mulberry},
    {north:false,n:707,f:westPorches.spadina707,w:11.638,h:7.238,cap:10.636,front:-1.284,end:-1.402,brick:warm},
  ]){
    const {north,f}=cfg;
    group(north?'史巴丹拿道联排白廊 · 709 and 711 Spadina porches':'史巴丹拿道双宅木阶 · 705 and 707 Spadina porches');
    turn(f.x,f.y,3,()=>{frontBays(cfg);veranda(cfg);northRoof(cfg);});
    group(north?'北院学校围墙与灰屋 · 709 and 711 Spadina lane':'后院木平台与双翼 · 705 and 707 Spadina garden');
    turn(f.x,f.y,3,()=>kitchens(cfg));
  }
  woodFence(...utsFence);
  drive(165.345,519.31,190.094,520.073,0.147,3);
}
