import { rampHeight } from '../../../../../simulation/campus/harbord-west.js';
// Early Learning Centre. The long cedar and glass terrace stands on
// the dark brick ground storey. The taller light wells sit further west.
import { B, M, V, group, turn, red, line, quad } from '../../robarts/sussex-detail.js';
import { wall, cut, entry, sign, guard, iron, downlight, concrete, bed } from '../../robarts/huron-detail.js';
import { sheet, tar, vent, treads, cedar, sideGuard } from './fabric.js';
import { glassCap } from './washington-roof.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
const white=new M(0xe3e4de,0.237), trim=new M(0xbfc4bf,0.34), glass=new M(0xbacdc4,-6),
  timber=new M(0x994327,0.0218), brick=red(0x433b40);
const light=(l,r,b,h,n=1)=>cut((l+r)/2,r-l,b,h,{count:n,trim:white,bar:0.081,
  split:h-b>2.6?h-0.72:0,depth:0.089,room:1.92,tint:glass,sill:false});
function seams(l,r,z,h,y=0){
  for(let x=l;x<r;x+=0.453)B(x,y-0.042,z,x+0.024,y,h,trim);
}
function cap(x,u,y,v,z){
  sheet(x-0.099,u+0.098,y-0.108,v+0.108,z,tar,1.17);
  for(const a of [y-0.107,v])B(x-0.143,a,z-0.162,u+0.151,a+0.11,z+0.098,white);
  for(const a of [x-0.106,u])B(a,y,z-0.159,a+0.109,v,z+0.1,white);
}
export function front(){
  group('格伦莫里斯街7号 · Early Learning Centre / cedar terrace, ramp and entrance');
  turn(261.33,284.51,2,()=>{
    wall(0,20.97,0.074,4.14,brick,[light(2.02,5.78,1.63,2.511,3),light(13.51,16.78,1.66,2.58,3)],701);
    B(-0.13,-1.77,3.876,21.028,0.11,4.156,trim);
    for(let x=0.13;x<21;x+=0.473)B(x,-1.799,3.843,x+0.059,0,4.13,white);
    for(let x=0.45;x<20.91;x+=4.39)downlight(x,-0.71,3.799,3.21,2.61);
    for(let i=0;i<22;i++)B(-0.078,-1.824,4.16+i*0.11,7.395,-1.706,4.257+i*0.11,timber);
    sign('EARLY LEARNING CENTRE',3.65,-1.853,5.27,4.82,0.173,white);
    for(let i=0;i<14;i++){
      const x=7.395+i*0.97;
      const a=new V(x,-1.74,4.16),b=new V(x+0.97,-1.74,4.16),v=new V(0,0,2.38);
      quad(a,b,b.add(v),a.add(v),glass);
      B(x,-1.801,4.13,x+0.047,-1.67,6.59,white);
    }
    for(const z of [4.16,5.19,6.53])B(7.38,-1.78,z,21,-1.642,z+0.057,trim);
    B(0,-1.78,4.14,0.101,7.29,6.54,timber);
    B(0,0.08,4.053,20.96,7.496,4.164,concrete);
    for(const [x,y] of [[2.61,2.59],[9.38,3.45],[13.96,3.98]]){
      B(x,y,4.157,x+2.239,y+0.519,4.586,cedar);
      for(const u of [x+0.172,x+1.865])B(u,y,4.58,u+0.086,y+0.087,5.09,iron);
      B(x,y+0.361,4.724,x+2.239,y+0.445,5.05,cedar);
    }
    // Ramp shares both end levels and its 13.8 m run with collision.
    const slope=x=>rampHeight(261.33-x);
    for(const y of [-1.832,-0.293]){
      for(const dz of [0,0.65,0.972])line(7.17,y,0.17+dz,20.97,y,0.825+dz,0.043,white);
      for(let x=7.17;x<21;x+=1.38)line(x,y,slope(x),x,y,slope(x)+0.969,0.031,trim);
    }
    quad(new V(7.17,-1.91,0.17),new V(20.97,-1.91,0.825),new V(20.97,-0.16,0.825),new V(7.17,-0.16,0.17),concrete);
    for(const y of [-1.91,-0.16])quad(new V(7.17,y,0.151),new V(20.97,y,0.151),new V(20.97,y,0.825),new V(7.17,y,0.17),concrete);
    bed(5.524,-3.824,19.748,-2.264,0.211,0.378,93);
  });
  const f=westPorches.learning;
  turn(f.x,f.y,2,()=>{
    treads(f,trim,concrete);
    B(0,-1.988,0.09,4.86,-0.021,f.top-0.155,concrete);
    wall(0,4.86,0.134,4.126,white,[entry(2.341,2.14,f.top,3.97,{trim:white,count:2,split:3.191}),
      light(0.121,1.157,0.946,3.968),light(3.52,4.729,0.946,3.968)],742);
    B(-0.048,-1.947,4.017,4.91,0.15,4.154,white);
    wall(0,4.86,4.132,8.74,white,[light(1.896,2.75,4.841,8.34)],743,-1.88);
    seams(0.13,1.873,4.14,8.73,-1.88);seams(2.84,4.85,4.14,8.73,-1.88);
    for(const [x,y,d] of [[0,0,3],[4.86,-1.88,1]])turn(x,y,d,()=>wall(0,1.88,4.139,8.74,trim,[light(0.121,1.759,4.29,8.566)],744));
    for(const x of [1.18,3.73])downlight(x,-0.941,4.011);
    B(0.05,-6.427,0.111,4.811,-3.081,0.172,concrete);
  });
  cap(235.49,240.35,279.91,286.39,8.778);
  turn(240.35,279.91,1,()=>wall(0,4.60,4.14,8.74,white,[light(0.11,4.43,4.32,8.48,3)],745));
  turn(245.14,277.14,1,()=>wall(0,2.77,4.16,8.075,white,[light(0.28,2.48,4.37,7.86,2)],746));
  turn(240.35,279.91,2,()=>wall(0,4.86,8.08,8.768,white));
}
export function west(){
  group('早教中心采光井 · Early Learning Centre / clerestories, stair and play courts');
  turn(235.49,284.51,2,()=>{
    wall(0,7.79,0.08,8.08,white,[light(0.1,1.62,0.4,7.94),light(1.82,4.32,0.29,3.95,2),
      light(1.82,3.19,4.17,7.98),light(4.51,7.61,4.84,7.96,2)],751);
    seams(4.513,7.7,0.285,4.82);seams(3.26,4.43,4.19,7.9);
  });
  turn(227.7,284.51,3,()=>{
    wall(0,14.29,0.07,8.08,white,[light(0.16,4,4.886,7.967,2),light(2.83,5.73,0.313,4.668,2),
      light(4.29,9.77,6.67,7.937,4),light(7.35,10.28,0.37,5.613,2),
      entry(12.42,1.44,0.19,2.83,{trim:white}),light(11.09,14.02,3.12,7.87,2)],753);
    seams(0.03,2.802,0.195,4.7);seams(5.8,7.31,0.233,6.57);seams(8.03,10.4,5.68,6.538);
  });
  turn(227.7,270.22,0,()=>{
    wall(0,17.44,0.06,8.08,white,[light(0.19,3.18,1.12,4,2),light(3.46,7.71,0.34,3.95,3),
      light(0.196,4.78,4.239,7.898,3),light(6.12,8.01,4.18,7.912),
      light(11.37,15.83,4.184,7.95,3),entry(12.81,2.64,0.824,3.773,{trim:white,count:2}),light(15.03,17.25,0.91,3.76,2)],757);
    seams(4.952,6,4.201,7.98);seams(8.31,11.14,0.185,7.95);
    treads(westPorches.playground,white,cedar);
    B(11.04,-1.74,0.064,17.31,0,0.671,cedar);
    guard(14.04,17.29,-1.72,0.825,0.971,white);
  });
  turn(245.14,279.91,2,()=>wall(0,4.79,4.16,8.08,white,[light(0.13,4.71,4.28,7.91,3)],761));
  cap(227.7,235.47,270.22,284.51,8.09);
  cap(235.49,245.14,270.22,279.91,8.105);
  // External stair returns at the intermediate landing. Open steel
  // treads allow light to reach the ground-floor windows behind them.
  for(let i=0;i<2;i++){
    turn(i?235.104:230.11,i?267.31:269.99,i?2:0,()=>{
      const z=0.18+3.982*i;
      for(let j=0;j<22;j++){
        const x=j*0.227,h=z+(j+1)*0.181;
        B(x,-1.16,h-0.047,x+0.235,0,h,white);
        for(const y of [-1.132,-0.042])line(x,y,h,x,y,h+1.03,0.017,trim);
      }
      for(const y of [-1.132,-0.042]){
        line(0,y,z+0.041,4.994,y,z+4.023,0.093,trim,5);
        line(-0.12,y,z+1.109,5.03,y,z+5.213,0.036,white);
      }
      B(4.988,-2.763,z+3.83,6.35,0.12,z+3.982,white);
      for(const x of [5.16,6.19])line(x,-1.26,0.151,x,-1.26,z+3.888,0.078,trim);
    });
  }
  // Roof lantern faces north above a planted lower deck.
  turn(239.1,281.04,2,()=>wall(0,7.21,8.074,12.073,white,[light(0.116,2.19,8.28,11.95,2),light(4.31,6.93,8.22,11.95,2)],768));
  turn(231.89,281.04,3,()=>wall(0,7.55,8.074,12.073,white,[light(0.113,7.336,8.21,11.942,5)],769));
  turn(231.89,273.49,0,()=>wall(0,7.21,8.079,12.073,white,[light(2.86,5.957,8.233,11.896,2)],770));
  turn(239.1,273.49,1,()=>wall(0,7.55,8.074,12.073,white,[light(1.1,6.819,9.11,11.594,4)],771));
  cap(231.89,239.1,273.49,281.04,12.095);
  glassCap(233.95,276.75,1.18,3.472,12.09);
  for(const x of [229.01,242.72])vent(x,272.11,8.11,0.661);
  turn(245.14,265.38,0,()=>{
    wall(0,13.33,0.111,4.17,white,[light(0.17,5.764,0.432,3.973,3),light(7.641,13.11,1.114,3.94,4)],777);
    guard(0,13.33,0,4.16,1.376,white,0.119);
  });
  turn(258.47,265.38,1,()=>wall(0,11.76,0.071,4.164,brick,[light(1.1,3.56,1.13,3.26,2),
    light(4.13,5.837,1.663,3.474),entry(9.11,2.61,0.199,3.6,{trim:white,count:2})],778));
  turn(245.14,270.22,3,()=>wall(0,4.84,0.09,4.164,white,[light(0.356,4.61,1.1,3.879,3)],781));
  turn(258.47,277.14,0,()=>wall(0,2.86,0.082,4.16,brick,[light(0.31,2.54,1.01,3.924)],782));
  turn(261.33,277.14,1,()=>wall(0,7.37,0.072,4.166,brick,[light(1.121,5.941,1.481,2.553,3)],783));
  turn(258.47,277.14,2,()=>wall(0,13.33,4.149,8.086,white,[light(1.53,6.764,4.3,7.958,3),
    light(8.118,11.702,4.391,7.871,2)],785));
  turn(245.14,270.22,0,()=>wall(0,13.33,4.15,8.084,white,[light(0.2,3.236,4.299,7.95,2),
    light(4.78,10.88,4.311,7.897,4),light(11.161,13.11,4.319,7.77)],786));
  turn(258.47,270.22,1,()=>wall(0,6.92,4.122,8.081,white,[light(0.26,6.811,4.34,7.908,4)],787));
  cap(245.14,258.47,270.22,277.14,8.102);
  sheet(245.14,258.47,265.38,270.22,4.174,cedar,0.19);
  for(const x of [248.13,254.06]){
    line(x,267.69,4.18,x,267.69,6.71,0.061,trim);
    line(x,267.69,6.3,x,267.69,6.75,1.573,new M(0x485886,0.16),9,0.09);
  }
  for(const x of [245.16,258.42])sideGuard(x,265.38,270.23,4.18,white,1.34);
}
export function learning(){
  front();
  west();
}
