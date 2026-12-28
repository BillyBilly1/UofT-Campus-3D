// North side of Glen Morris. Detached forms and separate flights use
// municipal footprints, 2024 roof outlines and 2023 surface sections.
// The joint red roof is visible from above. Trim, openings and door
// colours of nos. 8 and 10 are inferred where the trees hide the wall.
import {B,M,V,line,turn,group,red,quad} from '../../robarts/sussex-detail.js';
import {iron,downlight,intake} from '../../robarts/huron-detail.js';
import {houseWall as wall,sash,cellar,ashlar,drip,pipe,segment,treads,sideGuard,hip,vent,sheet,tar,meter} from './fabric.js';
import {white,cream,slate,grey,rain,lintel,hung,utility,bedroom,streetWall,serviceWall,
  rearDoor,frontDoor,numbered,bow,bayLights,verandaPier,valleyRoof,flankGable} from './washington-parts.js';
import {stack} from './washington-roof.js';
import {drive} from './washington-lane.js';
import {westPorches,glenPaving,glenBend} from '../../../../../simulation/campus/quad-west.js';
import {glenSixteen} from './glen-sixteen.js';

const redTile=new M(0x95554d,grey.g),edge=new M(0x673e3b,0.244);
const russet=red(0x974831),brown=red(0x865544),light=red(0xceb18c),redSide=red(0x8b503c);
const green=new M(0x264d4b,0.0218),blue=new M(0x324857,0.0218),bronze=new M(0x50423e,0.0218);
const concrete=new M(0xb9afa2,0.0216),lead=new M(0x787d7e,0.293);
function stair(f,m){
  B(f.a,f.front,0.066,f.b,0.028,f.top-0.15,ashlar);
  treads(f,iron,concrete);
  for(const x of [f.a+0.021,f.b-0.021])sideGuard(x,f.front,-0.119,f.top,m,0.888);
  for(const [,x] of f.flights)downlight(x,-0.631,f.top+2.867,2.973,2.091);
}
function flank(x,a,b,h,m,lights,seed,left=false){
  turn(x,left?b:a,left?3:1,()=>serviceWall(0,b-a,h,m,lights,seed,[0.159]));
}
function extension(a,b,start,end,h,m,openings,seed){
  flank(a,start,end,h,m,[utility(1.651,0.754),bedroom(2.341,0.779,4.083,5.659)],seed,true);
  flank(b,start,end,h,m,[utility(2.132),bedroom(1.643,0.797,4.164,5.682)],seed+2);
  turn(b,end,2,()=>serviceWall(0,b-a,h,m,openings,seed+3,[0.171,b-a-0.229]));
}
function doubleHouse(){
  const f=westPorches.glen8,w=10.803,h=6.696;
  group('格伦莫里斯街8及10号 · 8 and 10 Glen Morris / shared red roof and rear wings');
  turn(f.x,f.y,0,()=>{
    const a=frontDoor(4.013,1.031,f.top,green,cream,false);
    const b=frontDoor(5.941,1.149,f.top,bronze,white,false);
    const cab=(x,trim,drape)=>sash(x,1.776,1.346,1.819,2,trim,{drape});
    streetWall(0,5.003,h,brown,[a,cab(1.783,cream,'parted'),bedroom(1.091,0.817),bedroom(2.358,0.812),
      hung(4.019,0.758,4.494,5.953,'slat',cream)],8100);
    streetWall(5.003,w,h,light,[b,cab(8.604,white,'slat'),hung(5.956,0.881,4.462,5.973,'parted'),
      sash(8.621,2.003,4.464,1.575,2,white,{drape:'curtain'})],8110);
    numbered(a,10,-1,1);numbered(b,8,1,1);
    for(const x of [0.203,10.611])pipe(x,0,0.252,h-0.139,rain);
    for(const x of [1.783,8.608])intake(x,0,0.709,0.742,0.328,iron);
    stair(f,iron);
    for(const x of [3.221,4.983,6.739])verandaPier(x,-0.811,f.top,3.782,x<5?cream:white,true);
    B(3.07,-1.091,3.694,6.941,0.037,3.796,cream);
    hip(2.923,7.154,-1.201,0.057,3.864,4.155,3.576,6.634,-0.03,0.039,redTile,edge,edge);
    for(const x of [0.728,1.783,2.836,7.466,8.608,9.745])
      B(x-0.043,-0.117,6.218,x+0.042,0.012,6.512,cream);
    flank(0,0,9.255,h,brown,[cellar(7.745,0.913),utility(5.913),bedroom(5.969),bedroom(2.241)],8120,true);
    flank(w,0,9.255,h,light,[utility(6.771),bedroom(4.562)],8122);
    turn(w,9.255,2,()=>{serviceWall(0,2.068,h,light,[bedroom(1.233)],8123);
      serviceWall(9.24,w,h,brown,[utility(10.03)],8124);});
    extension(1.563,8.735,9.255,16.4,6.116,redSide,[
      rearDoor(1.4),rearDoor(5.725),utility(3.043),utility(4.291),
      bedroom(1.533,0.848,3.969,5.599),bedroom(3.195,1.127,4.149,5.626),bedroom(5.692,0.841,4.138,5.583)
    ],8135);
    turn(9.288,12.803,2,()=>wall(0,0.562,0.07,6.135,light,[],8146));
    flank(9.288,9.254,12.803,6.135,light,[bedroom(1.816,0.906,4.063,5.653)],8147);
    // Broad cross ridge with two valleys at the intersection of
    // the narrower rear roof. The rear membrane lies below the roll.
    const low=(x,y)=>new V(x,y,h),top=(x,y)=>new V(x,y,8.413);
    const l=low(-0.194,-0.209),r=low(10.97,-0.209),p=low(10.97,9.409),q=low(-0.194,9.409);
    const s=top(2.533,5.119),t=top(8.218,5.119),u=top(5.225,5.119);
    const j=low(1.347,9.409),k=low(9.46,9.409),m=low(9.46,12.899),n=low(1.347,12.899);
    const v=top(5.225,12.899);
    for(const panel of [[l,r,t,s],[r,p,t,t],[q,l,s,s],[j,q,s,u],[p,k,u,t],[k,m,v,u],[n,j,u,v],[m,n,v,v]])
      quad(...panel,redTile);
    for(const [a,b] of [[l,s],[r,t],[p,t],[q,s],[s,t],[u,v],[j,u],[k,u]])
      line(a.x,a.y,a.z+0.014,b.x,b.y,b.z+0.014,0.056,edge,6);
    B(l.x,l.y,h-0.116,r.x,p.y,h-0.017,edge);
    B(j.x,j.y-0.023,6.089,m.x,m.y,h-0.028,brown);
    sheet(1.422,8.864,12.887,16.554,6.234,tar,1.456);
    vent(7.672,15.714,6.232,0.47,0.157);
    stack(10.037,6.593,6.571,8.387,redSide,0.421,0.648);
  });
  drive(...glenPaving.ten);
  drive(...glenPaving.eight);
  const [a,b,c,d,r,z]=glenBend;
  segment(a,b,c,d,w=>drive(0,-r,w,r,z,2));
}
function fourteen(){
  const f=westPorches.glen14,w=7.266,h=7.914,cap=11.409;
  group('格伦莫里斯街14号 · 14 Glen Morris / high front gable and east bay');
  turn(f.x,f.y,0,()=>{
    const door=frontDoor(1.214,1.153,f.top,blue,cream,false);
    streetWall(0,2.472,h,russet,[door,hung(1.235,0.921,4.943,6.932,'slat',cream)],14130);
    numbered(door,14,-1,2);
    bow(4.657,4.37,2.739,1.076,h,russet,bayLights(1.673,0.784,1.862,3.866,4.941,6.958,
      ['curtain','parted','reed','parted','slat','parted'],white),14138);
    streetWall(6.842,w,h,russet,[],14141);
    stair(f,white);
    for(const x of [0.298,2.321])verandaPier(x,-1.055,f.top,4.024,white);
    B(0.041,-1.409,3.914,2.516,0.062,4.066,white);
    sheet(0.019,2.55,-1.453,0.072,4.173,slate,0.282,rain);
    drip(3.286,6.026,-1.077,4.326,0.116,0.111,lintel);
    pipe(7.066,0,0.246,h-0.19,rain);
    flank(0,0,10.3,h,redSide,[utility(7.26),bedroom(7.449),utility(3.673)],14155,true);
    flank(w,0,10.3,h,redSide,[cellar(2.011,0.982),utility(5.047),bedroom(4.742),
      bedroom(8.207,0.824,5.223,7.056)],14158);
    turn(w,10.3,2,()=>serviceWall(0,w,h,redSide,[utility(0.897),bedroom(1.079)],14162));
    extension(0,5.283,10.3,16.517,7.212,redSide,[rearDoor(3.973),utility(1.587,1.224),
      bedroom(1.582),bedroom(3.95)],14169);
    // The east bay reaches beyond the front eave. A separate side
    // gable closes both ends under the transverse ridge.
    const lamp=hung(4.66,0.986,8.264,9.846,'parted',cream);
    valleyRoof(-0.124,w+0.127,-0.182,5.816,10.46,h,cap,slate,
      [[4.66,2.206,-1.076,11.299,lamp,russet,cream,false]],14178,white);
    turn(w,0,1,()=>flankGable(-0.182,5.816,10.46,h,cap,redSide,cream,hung(5.816,0.776,8.41,9.883,'slat'),14182));
    turn(0,10.3,3,()=>flankGable(-0.16,4.484,10.482,h,cap,redSide,cream,null,14184));
    sheet(-0.121,5.416,10.302,16.706,7.342,grey,1.311,lead);
    stack(4.194,11.681,7.232,8.457,redSide,0.681,0.785);
    stack(6.671,4.677,9.663,11.872,brown,0.48,0.632);
  });
  drive(...glenPaving.fourteen);
  drive(...glenPaving.alley);
}
function eighteen(){
  const f=westPorches.glen18,w=7.037,h=7.134;
  group('格伦莫里斯街18号 · 18 Glen Morris / duplex and stepped rear kitchens');
  turn(f.x,f.y,0,()=>{
    const a=frontDoor(1.092,1.136,f.top,green,white,false);
    streetWall(0,w,h,brown,[a,bedroom(1.11,0.86,4.611,6.538),
      sash(4.434,2.651,1.376,1.934,3,cream,{drape:'parted'}),
      hung(3.637,0.901,4.679,6.516,'curtain',cream),hung(5.216,0.872,4.679,6.516,'slat',cream)],18100);
    numbered(a,18,1,2);stair(f,iron);
    B(0.107,-1.361,3.716,2.178,0.021,3.839,cream);
    for(const x of [0.256,2.054])line(x,-0.106,3.337,x,-1.204,3.741,0.047,green,4);
    for(const x of [0.163,6.885])pipe(x,0,0.206,h-0.093,lead);
    flank(0,0,12.427,h,brown,[cellar(2.123,1.009),utility(2.046),utility(8.477),bedroom(3.166),
      bedroom(8.465),bedroom(10.743)],18113,true);
    flank(w,0,10.821,h,brown,[utility(2.647),bedroom(2.667),utility(8.954),bedroom(9.314)],18118);
    turn(w,0,1,()=>meter(4.518,0,1.448));
    turn(w,12.427,2,()=>wall(0,w,0.082,h,brown,[],18125));
    // With no front projection, this roof crosses the full width and
    // drops to a narrow return at the rear, beside the white house.
    valleyRoof(-0.111,w+0.096,-0.161,8.303,12.514,h,10.074,grey,[],18128,cream);
    turn(0,12.427,3,()=>flankGable(-0.087,4.124,12.588,h,10.074,brown,cream,
      hung(4.124,0.837,7.474,8.952,'slat'),18131));
    turn(w,0,1,()=>flankGable(-0.161,8.303,12.514,h,10.074,brown,cream,null,18134));
    stack(6.436,5.964,8.722,10.367,brown,0.443,0.693);
    extension(0,5.472,12.427,19.092,6.292,brown,[rearDoor(4.131),utility(1.578),bedroom(3.955,0.832,4.093,5.773),
      bedroom(1.524,0.84,4.077,5.739)],18141);
    B(5.471,10.821,0.076,8.05,16.186,6.412,brown);
    sheet(5.446,8.143,10.809,16.252,6.531,grey,0.686,lead);
    hip(-0.129,5.547,12.371,19.234,6.441,7.742,0.695,4.985,13.362,15.814,grey,slate,lead);
    vent(2.276,14.817,7.742,0.451,0.133);
  });
  drive(...glenPaving.eighteen);
  drive(214.228,302.78,217.293,333.744,0.144,0);
}
export function glen(){
  doubleHouse();
  fourteen();
  glenSixteen();
  eighteen();
}
