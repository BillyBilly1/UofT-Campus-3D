// No. 16. The 2011 C2236697 front view shows a single dark-framed
// ribbon above the white brick, a recessed glazed vestibule and a
// brown coping. The east well follows the later front walkout permit.
import {B,M,turn,group,red,line} from '../../robarts/sussex-detail.js';
import {iron,zinc,guard,entry,downlight,sign,cut} from '../../robarts/huron-detail.js';
import {houseWall as wall,drip,pipe,sheet,vent,treads,tar,sideGuard,meter} from './fabric.js';
import {serviceWall,white,rain,shade,rearDoor,utility,bedroom} from './washington-parts.js';
import {glassCap} from './washington-roof.js';
import {drive,woodFence} from './washington-lane.js';
import {westPorches,glenPaving} from '../../../../../simulation/campus/quad-west.js';

const brick=red(0xf0efeb),wash=new M(0xe1e2df,0.0218),char=new M(0x313132,0.232);
const cap=new M(0x66312e,0.26),sand=new M(0xb8a48b,0.0216),cedar=new M(0x915f41,0.0218);
const fog=new M(0x98bdc0,-7),steel=new M(0x839093,0.312),navy=new M(0x283444,0.179);
const f=westPorches.glen16,w=6.108,d=13.8,h=7.327;
function street(){
  // A slim centre door and two fixed sidelights behind a second
  // line of mullions at the front of the porch.
  const leaf=entry(2.933,1.078,f.top,3.812,{trim:wash,count:1,wood:true,depth:0.202,split:3.428});
  const fixed=x=>cut(x,0.762,1.351,3.823,{trim:char,count:1,tint:fog,split:3.426});
  wall(0,w,0.061,4.918,brick,[fixed(1.914),leaf,fixed(3.951)],16160);
  const panes=[[0.747,0.763],[1.973,1.558],[3.861,2.048],[5.349,0.787]].map(([x,b],j)=>
    cut(x,b,5.137,6.336,{trim:char,count:1,split:0,room:1.855,tint:fog,drape:j===1?'slat':null}));
  wall(0,w,4.918,h,brick,panes,16164);
  B(0.193,-0.093,5.055,5.806,0.036,5.139,char);
  for(const x of [1.161,2.795,4.924])B(x-0.071,-0.042,5.124,x+0.063,0.154,6.433,char);
  B(-0.042,-0.127,6.364,w+0.041,0.173,7.034,cap);
  for(let i=0;i<36;i++)B(i*0.169,-0.149,6.393,i*0.169+0.018,-0.122,7.024,shade);
  B(-0.053,-0.148,7.011,w+0.061,0.181,7.084,char);
  B(-0.01,0.061,7.065,w+0.012,0.209,7.383,cap);
  treads(f,white,sand);
  B(f.a,f.front,0.059,f.b,0,f.top-0.153,brick);
  for(const k of [-1,1]){
    const x=2.933+k*0.834;
    line(x,f.front,f.top+0.492,x,f.front-1.515,f.top+0.492-f.rise*5,0.093,wash,4);
    for(let i=1;i<f.count;i++){
      const y=f.front-i*0.303;
      B(x-0.092,y,0.116,x+0.093,y+0.306,f.top+0.439-i*f.rise,brick);
    }
    const p=k<0?1.466:4.643;
    B(p-0.074,f.front,1.163,p+0.068,f.front+0.121,4.189,char);
    B(p-0.135,f.front-0.037,0.091,p+0.136,0.021,1.357,brick);
    for(let i=0;i<4;i++)B(p-0.036,-0.364-i*0.522,1.231,p+0.038,-0.297-i*0.522,4.137,char);
    B(p-0.016,f.front-0.04,1.26,p+0.011,0,4.089,fog);
    for(const z of [1.267,4.063])B(p-0.102,f.front,z,p+0.103,0,z+0.083,char);
    const u=k<0?2.262:3.646;
    B(u-0.042,f.front,1.242,u+0.043,f.front+0.097,4.085,char);
    B(Math.min(p,u),f.front+0.047,1.291,Math.max(p,u),f.front+0.071,4.066,fog);
    B(Math.min(p,u),f.front-0.027,1.283,Math.max(p,u),f.front+0.112,1.366,char);
  }
  B(1.281,-2.479,4.031,4.738,0.044,4.186,char);
  for(const x of [1.939,4.067])downlight(x,-1.179,4.023,3.281,2.394);
  B(5.161,-0.082,2.262,5.589,0.012,2.583,navy);
  sign('16',5.373,-0.099,2.348,0.227,0.147,white);
  // A guarded basement approach beside the enclosed porch. It is
  // deliberately not a route into the house.
  B(4.819,-2.667,0.093,6.023,-0.086,0.176,char);
  for(let i=0;i<10;i++)B(4.848,-2.641+0.252*i,0.174,5.978,-2.43+0.252*i,0.192,shade);
  sideGuard(5.993,-2.669,0,0.153,iron);
  guard(4.756,6.015,-2.642,0.138,0.928,iron);
}
function sides(){
  turn(w,0,1,()=>{
    // Stacked glass block light to the internal stair.
    wall(0,d,0.073,h,brick,[cut(5.71,1.128,0.713,6.74,{trim:wash,tint:fog,split:0,count:1}),
      utility(10.132),bedroom(10.842)],16167);
    for(let i=0;i<30;i++)B(5.119,0.109,0.781+i*0.199,6.292,0.148,0.796+i*0.199,wash);
    for(let i=1;i<6;i++)B(5.143+i*0.189,0.106,0.742,5.157+i*0.189,0.147,6.734,wash);
    meter(1.136,0,1.612);pipe(13.453,0,0.254,h-0.122,rain);
  });
  turn(0,d,3,()=>wall(0,d,0.079,h,brick,[bedroom(2.67),utility(2.614)],16171));
  turn(w,d,2,()=>{
    serviceWall(0,w,h,brick,[rearDoor(3.01,1.075,char),utility(1.293,1.339),utility(4.837,1.123),
      cut(3.049,4.838,4.749,6.476,{trim:char,count:4,split:0,tint:fog,drape:'parted'})],16174,[0.179]);
  });
  for(let j=0;j<14;j++)B(0.173,d+0.119*j,0.076,w-0.17,d+0.119*j+0.112,0.18,cedar);
  for(const x of [0.244,w-0.238])sideGuard(x,d,d+1.631,0.18,white);
  sheet(-0.047,w+0.056,0.071,d+0.061,h,tar,1.627,shade);
  for(const x of [0.017,w-0.043])B(x-0.06,0.059,h,x+0.07,d+0.061,h+0.117,steel);
  glassCap(1.523,5.564,1.156,1.142,h);
  glassCap(1.532,8.977,1.183,1.242,h);
  glassCap(4.094,5.543,0.761,0.834,h);
  vent(5.529,8.891,h,0.539,0.095,steel);
}
function garage(){
  const a=5.708,b=6.305,z=2.693;
  turn(227.379,333.841,0,()=>{
    serviceWall(0,a,z,wash,[rearDoor(1.157,0.933,navy,2.279),
      cut(3.841,1.937,1.262,2.103,{trim:char,count:3,split:0})],16182,[5.426]);
    for(const x of [0,a])B(x-0.021,0.021,0.066,x+0.062,b,z,wash);
    turn(a,b,2,()=>{
      B(0,0.032,0.121,a,0.128,z,steel);
      for(const x of [0.181,2.865,5.534])B(x-0.156,-0.038,0.074,x+0.162,0.132,z,brick);
      for(const x of [1.529,4.169]){
        for(let j=0;j<5;j++){
          const t=0.153+j*0.447;
          B(x-1.131,-0.003,t,x+1.133,0.091,t+0.436,wash);
          for(const k of [-1,0,1]){
            const u=x+0.709*k;
            B(u-0.319,-0.024,t+0.059,u+0.324,0.019,t+0.379,j===4?char:steel);
            B(u-0.293,-0.026,t+0.084,u+0.299,-0.019,t+0.352,j===4?fog:wash);
          }
        }
      }
      B(0,-0.113,2.388,a,0.066,z,wash);downlight(2.863,-0.176,2.391,2.173,1.491);
    });
    sheet(-0.147,a+0.139,-0.159,b+0.167,z+0.049,tar,1.411,shade);
    drip(-0.135,a+0.14,-0.151,z-0.093,0.068,0.176,char);
  });
  drive(...glenPaving.yard);
  for(const x of [225.741,232.832])woodFence(x,327.376,x,333.592,1.646);
}
export function glenSixteen(){
  group('格伦莫里斯街16号 · 16 Glen Morris / strip window and three roof lights');
  turn(f.x,f.y,0,()=>{street();sides();});
  drive(...glenPaving.walk);
  drive(...glenPaving.sixteen);
  group('格伦莫里斯街16号后院 · Glen Morris back yard and detached garage');
  garage();
}
