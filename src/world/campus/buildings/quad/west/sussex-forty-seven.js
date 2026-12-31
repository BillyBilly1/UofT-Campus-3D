// 47 Sussex, behind 673 Spadina. The old municipal box is only 5.13 m.
// DSM 2015 at the roof is 6.1 m, DSM 2019 and 2023 measure 10.2 m.
// The two city applications on the rear lot (14 234227, 15 102911)
// describe the garage/balcony and the additional storey separately.
// Fenestration away from the HPS oblique is inferred from the returns.
import { B,V,M,X,Y,Z,group,turn,quad,stroke,face,line,red } from '../../robarts/sussex-detail.js';
import { cut,entry,iron,zinc,sill,ivory,downlight,guard,sign,brass,intake } from '../../robarts/huron-detail.js';
import { houseWall as wall,drip,sheet,vent,pipe,sideGuard,meter,tar,directions } from './fabric.js';
import { hung,rain } from './washington-parts.js';
import { glassCap } from './washington-roof.js';
import { drive,woodFence } from './washington-lane.js';
const stucco=new M(0xc5c1b9,0.0214),stone=new M(0x9f988e,0.0216),parge=new M(0xd4d1c8,0.0214);
const concrete=new M(0xa19a93,0.0214),grey=new M(0x737679,0.0213);
const aluminum=new M(0x3b3c3e,0.325),black=new M(0x252930,0.271),sheetMetal=new M(0x808082,0.318);
const oak=new M(0x74533b,0.0218),deck=new M(0x937a61,0.0218),weathered=new M(0x776555,0.0218);
const dark=new M(0x2c3034,0.0218),bronze=new M(0x73604d,0.344),joint=new M(0x675f56,0.204);
const w=7.428,d=6.964,h=10.194,cutLine=6.602;

function casement(f,opening,trim=aluminum){
  const a=f.x-f.r,b=f.x+f.r;
  // Recessed dark returns and a separate sloped metal stool. The
  // lower rail of each operable panel is forward of the fixed glass.
  for(const u of [a,b])B(u-0.035,-0.028,f.low,u+0.044,f.depth+0.018,f.z+0.047,trim);
  B(a-0.023,-0.047,f.z-0.038,b+0.039,f.depth+0.016,f.z+0.063,trim);
  B(a-0.07,-0.094,f.low-0.065,b+0.065,f.depth+0.019,f.low+0.015,trim);
  B(a-0.057,-0.099,f.low-0.092,b+0.061,-0.065,f.low-0.058,black);
  if(opening){
    const u=opening===1?a:b-0.538;
    B(u+0.033,0.048,f.low+0.604,u+0.509,0.121,f.low+0.637,trim);
    B(u+0.401,0.037,f.low+0.158,u+0.428,0.113,f.low+0.314,sheetMetal);
  }
}
function north(){
  const door=entry(6.134,1.142,0.242,2.767,{wood:true,trim:dark,depth:0.274,split:2.388});
  const ground=hung(2.136,2.167,0.684,2.822,'reed',black,{depth:0.203,split:2.164,count:3,sill:false});
  const lowerL=hung(1.698,1.229,3.941,5.968,'parted',black,{depth:0.213,split:0,count:2});
  const lowerR=hung(5.096,1.246,3.927,5.966,'slat',black,{depth:0.214,split:0,count:2});
  wall(0,w,0.076,cutLine,stucco,[ground,door,lowerL,lowerR],4701);
  const bedroom=hung(1.671,1.255,7.388,9.372,'parted',aluminum,{depth:0.215,split:0,count:2});
  const stair=hung(5.1,1.186,7.392,9.373,'curtain',aluminum,{depth:0.221,split:0,count:2});
  wall(0,w,cutLine,h,parge,[bedroom,stair],4702);
  for(const [f,k] of [[ground,0],[lowerL,1],[lowerR,2],[bedroom,1],[stair,2]])casement(f,k);
  B(0,-0.027,0.081,5.471,0.076,0.426,stone);
  B(6.827,-0.037,0.082,w,0.075,0.426,stone);
  for(const z of [3.277,cutLine])drip(0,w,0,z,0.029,0.027,stone);
  for(const x of [5.506,6.757])B(x-0.071,-0.049,0.178,x+0.072,0.243,2.813,aluminum);
  B(5.412,-0.071,2.774,6.879,0.188,2.875,black);
  B(5.696,0.231,1.107,6.272,0.28,2.334,oak);
  for(let j=0;j<11;j++){
    const u=5.709+j*0.05;
    B(u,0.202,1.103,u+0.038,0.238,2.341,j%3?oak:weathered);
  }
  B(5.38,-0.44,0.083,6.901,0.115,0.242,concrete);
  B(5.255,-0.972,2.909,7.018,0.041,3.017,aluminum);
  B(5.236,-1.023,2.993,7.044,-0.947,3.059,sheetMetal);
  for(const x of [5.432,6.939])line(x,-0.793,2.978,x,-0.044,3.266,0.013,sheetMetal,6);
  downlight(6.114,-0.427,2.913,2.632,2.994);
  sign('47',5.098,-0.054,1.824,0.275,0.186,black);
  B(4.826,-0.159,1.267,5.31,-0.02,1.559,aluminum);
  B(4.809,-0.184,1.543,5.335,-0.016,1.597,black);
  B(4.866,-0.168,1.409,5.265,-0.156,1.466,bronze);
}
function east(){
  // The pale return carries exterior condenser units. Concentrate
  // service openings by the rear corner under the two larger windows.
  turn(0,d,3,()=>{
    const a=hung(1.327,0.877,1.447,2.81,'slat',aluminum,{depth:0.207,split:2.319});
    const b=hung(1.317,0.88,4.628,5.946,'reed',aluminum,{depth:0.205,split:5.481});
    const c=hung(1.324,0.883,8.055,9.349,'reed',aluminum,{depth:0.212,split:8.893});
    wall(0,d,0.076,cutLine,stucco,[a,b],4703);
    wall(0,d,cutLine,h,parge,[c],4704);
    for(const f of [a,b,c])casement(f,0);
    B(0,-0.034,0.072,d,0.069,0.394,stone);
    drip(0,d,0,cutLine,0.033,0.026,stone);
    meter(5.814,0,1.261);
    intake(4.263,0,1.575,0.479,0.288,sheetMetal);
    pipe(0.206,0,0.243,h-0.108,aluminum);
    for(const [p,z] of [[2.776,0.209],[3.761,0.207],[2.778,3.541]]){
      B(p-0.461,-0.662,z-0.032,p+0.467,-0.029,z+0.061,aluminum);
      B(p-0.401,-0.524,z+0.052,p+0.409,-0.084,z+0.716,rain);
      intake(p,-0.534,z+0.388,0.676,0.514,zinc);
      for(const u of [p-0.318,p+0.32])
        line(u,-0.423,z-0.035,u,-0.017,z-0.165,0.021,sheetMetal,6);
    }
    for(const u of [2.134,2.231])line(u,-0.057,0.197,u,-0.057,8.289,0.021,rain,6);
    line(2.119,-0.071,3.759,2.756,-0.371,3.776,0.026,aluminum,6);
  });
}
function rear(){
  turn(w,d,2,()=>{
    const a=hung(4.953,1.962,0.905,2.784,'slat',black,{depth:0.202,count:3,split:2.235});
    const b=hung(5.475,1.457,4.093,5.965,'curtain',aluminum,{depth:0.218,count:2,split:0});
    const c=hung(5.466,1.467,7.404,9.371,'parted',aluminum,{depth:0.221,count:2,split:0});
    const small=hung(1.366,0.947,4.887,5.935,'reed',aluminum,{depth:0.219,split:5.379});
    const patio=entry(1.283,1.036,0.212,2.524,{wood:true,trim:oak,depth:0.205,split:2.122});
    wall(0,w,0.077,cutLine,stucco,[a,b,small,patio],4705);
    wall(0,w,cutLine,h,parge,[c],4706);
    for(const [f,k] of [[a,0],[b,2],[c,1],[small,0]])casement(f,k);
    B(0.676,-0.456,0.073,1.923,0.05,0.212,stone);
    B(0.519,-0.754,2.697,2.043,0.047,2.807,sheetMetal);
    downlight(1.284,-0.379,2.7,2.155,1.638);
    B(2.026,-0.031,0.082,w,0.061,0.396,stone);
    drip(0,w,0,cutLine,0.031,0.024,concrete);
    pipe(0.154,0,0.239,h,aluminum);
    intake(2.964,0,1.763,0.473,0.287,zinc);
  });
}
function terrace(){
  const end=11.662,v=0.142,u=6.314,z=3.389;
  turn(w,0,1,()=>{
    const sliding=entry(2.392,2.941,z,5.941,{count:3,depth:0.22,trim:aluminum,split:5.417});
    const high=hung(2.328,2.263,7.476,9.354,'parted',aluminum,{count:3,split:0,depth:0.208});
    const stair=hung(5.341,0.75,4.532,5.897,'reed',black,{split:0,depth:0.216});
    wall(0,d,0.073,cutLine,stucco,[sliding,stair],4707);
    wall(0,d,cutLine,h,parge,[high],4708);
    casement(high,2);casement(stair,0);
    drip(0,d,0,cutLine,0.028,0.026,stone);
    for(const x of [0.568,4.209]) {
      B(x-0.074,-0.09,z+1.901,x+0.075,0.018,z+2.181,black);
      downlight(x,-0.08,z+1.91,1.977,0.926);
    }
  });
  B(w-0.021,v,0.061,end,u,z-0.201,concrete);
  B(w,v-0.012,0.078,end,u,0.302,stone);
  B(w-0.016,v-0.081,z-0.221,end+0.076,u+0.063,z-0.057,aluminum);
  const len=end-w;
  for(let j=0;j<33;j++){
    const a=w+j*len/33;
    B(a,v-0.025,z-0.064,a+len/33-0.007,u+0.043,z,deck);
  }
  guard(w+0.031,end-0.021,v,z,1.068,black,0.121);
  guard(w+0.037,end-0.02,u,z,1.074,black,0.123);
  sideGuard(end-0.028,v,u,z,black,1.073);
  B(end-0.488,u-0.914,z,end-0.112,u-0.214,z+0.42,weathered);
  B(end-0.446,u-0.875,z+0.407,end-0.14,u-0.271,z+0.438,joint);
  for(const a of [w+0.361,end-0.379])B(a-0.074,v-0.176,0.111,a+0.072,v+0.022,2.871,parge);
  const a=w+0.471,b=end-0.479;
  B(a-0.034,v-0.033,0.161,b+0.037,v+0.048,2.742,black);
  for(let j=0;j<6;j++){
    const q=0.194+j*0.415;
    B(a,v-0.067,q,b,v+0.013,q+0.388,grey);
    for(let i=0;i<4;i++){
      const x=a+0.074+(b-a-0.103)*i/4;
      B(x,v-0.086,q+0.057,x+0.697,v-0.037,q+0.325,sheetMetal);
      if(j===4)B(x+0.047,v-0.096,q+0.089,x+0.649,v-0.083,q+0.292,black);
    }
  }
  B(a-0.146,v-0.15,2.741,b+0.135,v+0.045,2.824,aluminum);
  downlight(9.555,v-0.118,3.141,2.801,2.511);
  pipe(end-0.149,v,0.224,z-0.176,aluminum);
  turn(end,u,2,()=>{
    B(0.014,-0.051,0.143,len-0.01,0.039,0.492,stone);
    intake(2.594,-0.034,1.75,0.723,0.382,sheetMetal);
    B(0.629,-0.082,0.095,0.785,0.023,3.248,weathered);
  });
}
function lid(){
  sheet(-0.037,w+0.059,-0.052,d+0.057,h,grey,1.297,sheetMetal);
  for(const v of [0,d]) {
    B(-0.046,v-0.042,h-0.103,w+0.056,v+0.041,h+0.163,aluminum);
    B(-0.078,v-0.065,h+0.151,w+0.088,v+0.069,h+0.184,rain);
  }
  for(const x of [0,w]){
    B(x-0.048,0,h-0.109,x+0.047,d,h+0.168,aluminum);
    B(x-0.064,-0.081,h+0.159,x+0.071,d+0.082,h+0.197,rain);
  }
  glassCap(6.563,5.693,0.741,1.368,h+0.021);
  vent(1.611,5.604,h+0.003,0.348,0.074,zinc);
}
export function sussexFortySeven(){
  group('苏塞克斯大街四十七号与露台车库 · 47 Sussex Avenue and garage terrace');
  turn(196.741,376.611,2,()=>{
    north();east();rear();terrace();lid();
    drive(7.352,-5.409,11.742,0.145,0.183,1);
    drive(5.438,-5.416,6.817,0.042,0.187,2);
    drive(-1.292,-0.602,0.047,7.641,0.181,3);
    // Leave the existing 522 mm radius tree well at (185.752,368.273) open.
    drive(-1.269,6.974,11.655,8.214,0.183,1,[10.453,11.525,7.802]);
    drive(11.674,-5.376,13.341,8.137,0.185,3);
    woodFence(-1.107,8.681,9.963,8.681,1.728);
    woodFence(11.677,6.427,11.677,8.694,1.49);
  });
}
