// 38 Sussex. The half-gable to the left sits over a two-storey bay and
// has an open timber screen in front of the upper light. The door on the
// right has its own small gable. HPS Fig.26 and the UFH autumn view.
import { B,V,M,X,Y,Z,group,turn,stroke,red,face,line,quad } from '../../robarts/sussex-detail.js';
import { iron,ivory,zinc,sill,cut,entry,downlight,intake,guard,bed } from '../../robarts/huron-detail.js';
import { houseWall as wall,sash,directions,segment,cellar,pipe,drip,pale,sheet,treads,sideGuard,
  meter,vent,grey,tar } from './fabric.js';
import { frontDoor,numbered,flankGable,valleyRoof,utility,hung,white,cream,stone,
  slate,rearDoor,pediment,serviceWall } from './washington-parts.js';
import { stack } from './washington-roof.js';
import { squareTransom,straight } from './sussex-leads.js';
import { drive,woodFence } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
const brick=red(0x984632),side=red(0x8d4233),old=red(0x84453a),header=red(0x844034);
const pier=red(0x8e3e2a),orange=red(0xb3543a);
const ashlar=new M(0x76615a,0.0216),casing=new M(0xa69a8e,0.0212);
const steel=new M(0x888787,0.308),lacquer=new M(0x2c3036,0.0218),pine=new M(0x8d8176,0.0218);
const felt=new M(0x746e6a,0.0214),stage=new M(0x998375,0.0218);
const rail=new M(0xc2b9a9,0.0218),lintel=new M(0x898177,0.0212);
const plate=7.912,ridge=10.806,c=2.358,right=6.633;
const f=westPorches.sussex38;
function faceBay(a,b,F,lights,k) {
  wall(a,b,0.021,plate,F,lights,3802+k);
  for(const w of lights) {
    if(w.low<1)continue;
    straight(w,header,0.132);
    const r=w.r;
    drip(w.x-r-0.093,w.x+r+0.092,0,w.low-0.119,0.158,0.089,casing);
    if(w.z>5||k) squareTransom(w.x,w.x-r+0.044,w.x+r-0.044,w.z-0.479,0.42,k?3:7,false);
    if(!k&&w.z>5)B(w.x-r,0.092,6.136,w.x+r,0.171,6.194,white);
  }
  // Under the upstairs windows a brick border projects around a panel
  // of upright stretcher bricks that continues over both angled faces.
  const x=(a+b)/2,w=(b-a)*(k?0.397:0.421);
  const l=x-w,r=x+w;
  B(l,-0.049,4.421,r,0.064,4.93,header);
  for(const u of [l,r])B(u-0.061,-0.091,4.416,u+0.061,0.027,4.954,pier);
  drip(l,r,0,4.391,0.101,0.084,pier);drip(l,r,0,4.889,0.092,0.069,pier);
  const n=k?7:12;
  for(let i=0;i<n;i++){
    const v=l+0.069+(r-l-0.123)*i/n;
    B(v,-0.068,4.504,v+(r-l-0.123)/n-0.014,0.008,4.867,i%2?brick:orange);
  }
  if(k)B(a,-0.035,0.065,b,0.027,1.274,ashlar);
  for(const z of [0.34,0.599,0.865,1.131,1.328])
    if(k||z>=1.131)drip(a,b,0,z,0.066,0.028,stone);
  drip(a,b,0,1.372,0.108,0.106,ashlar);
  drip(a,b,0,plate-0.243,0.074,0.126,header);
  drip(a,b,0,plate-0.134,0.184,0.105,lacquer);
}
function front(){
  const l=c-1.13,r=c+1.13;
  faceBay(l,r,brick,[
    cellar(c,1.061,0.431,0.654,2,lacquer),
    cut(c,1.691,1.893,4.11,{depth:0.163,split:3.72,trim:white,drape:'closed'}),
    cut(c,1.538,5.106,7.371,{depth:0.183,split:6.876,trim:white,drape:'parted'}),
  ],0);
  for(const [a,d,b,q,k] of [[0.338,1.206,l,0,-1],[r,0,4.396,1.19,1]]) {
    segment(a,d,b,q,w=>{
      const x=w/2;
      faceBay(0,w,side,[cut(x,0.875,1.904,4.119,{depth:0.167,split:3.618,trim:white,drape:k<0?'reed':'slat'}),
        cut(x,0.891,5.112,7.373,{depth:0.169,split:6.889,trim:white,drape:k<0?'curtain':null})],k);
      B(x-0.446,0.111,6.058,x+0.448,0.212,6.114,white);
      B(x-0.431,0.098,2.731,x+0.434,0.183,2.787,white);
      const u=k>0?0:w;
      B(u-0.031,-0.067,1.492,u+0.079,0.072,plate-0.171,pier);
    });
  }
  wall(0,0.341,0.051,plate,side,[],3808,1.209);
  turn(4.399,1.187,1,()=>wall(0,0.708,0.093,plate,side,[],3809));
  turn(0,f.rear,0,()=>{
    const door=frontDoor(5.483,1.16,f.top,lacquer,lacquer,false);
    wall(4.399,right,0.051,plate,brick,[door,hung(5.447,0.947,5.149,7.269,'reed',cream)],3810);
    numbered(door,38,-1,1);
    B(4.864,-0.038,7.263,6.023,0.057,7.467,header);
    drip(4.851,6.049,0,5.007,0.141,0.086,lintel);
    pediment(5.472,-1.041,4.192,1.941,0.658,1.156,white,lacquer,grey,1);
    B(4.438,-1.073,4.099,6.504,0.057,4.184,lacquer);
    for(const k of directions){
      const x=5.472+k*0.77;
      line(x,-0.033,3.381,x,-0.947,4.117,0.054,white,5);
      B(x-0.054,-0.096,3.361,x+0.056,0.035,4.145,white);
    }
    downlight(5.453,-0.412,4.074,2.377,3.799);
    pipe(6.433,-0.029,0.246,plate,white);
  });
  // Porch edge aligns with the low fence around the masonry basement.
  treads(f,white,pine,false);
  B(f.a,f.front,0.084,f.b,f.rear,f.top-0.116,ashlar);
  for(let i=0;i<11;i++)B(f.a,f.front+0.157*i,f.top-0.006,f.b,f.front+0.157*i+0.147,f.top+0.008,stage);
  for(const x of [4.464,6.471]){
    sideGuard(x,f.front,1.804,f.top,rail);
    B(x-0.073,0.051,f.top-0.065,x+0.073,0.196,f.top+0.937,white);
  }
  for(const [u,v] of [[4.451,4.72],[6.221,6.484]])guard(u,v,f.front,f.top,0.91,rail);
  bed(1.321,-1.366,3.889,-0.524,0.17,1.387,38);
  bed(6.354,-1.406,6.965,-0.746,0.174,1.167,138);
  // The diagonal approach is visible beside the two carts.
  segment(6.939,-8.319,5.433,-2.046,length=>turn(0,0,0,()=>{
    for(let i=0;i<4;i++)B(length*i/4,-0.521,0.077,length*(i+1)/4-0.014,0.526,0.142,ashlar);
  }));
  drive(4.681,-2.264,6.192,-1.523,0.144,1);
}
function roof(){
  const l=-0.188,r=4.751,y=-0.292,back=10.147,end=12.481,join=3.236,large=right+0.077;
  // Close the triangular soffits over the angled parlour windows.
  B(l+0.018,y+0.047,plate-0.126,r-0.015,1.782,plate-0.012,lacquer);
  for(const k of directions){
    const x=c+k*2.019;
    B(x-0.084,-0.114,plate-0.178,x+0.081,1.279,plate-0.09,pine);
    stroke(x,-0.134,plate-0.159,c+k*1.607,plate-0.531,0.079,rail,0.121);
    B(x-0.089,-0.143,plate-0.299,x+0.085,0.161,plate-0.149,rail);
  }
  // Upper opening behind the spindle screen.
  const attic=sash(c,1.302,8.256,1.332,2,white,{drape:'reed'});
  flankGable(l,c,r,plate,ridge,old,white,attic,3820);
  for(const k of directions){
    const x=k<0?l:r;
    stroke(x,y-0.053,plate-0.029,c,ridge-0.042,0.191,rail,0.202);
    stroke(x,y-0.087,plate+0.037,c,ridge+0.018,0.044,steel,0.061);
    stroke(x-k*0.103,y-0.079,plate-0.143,c,ridge-0.17,0.044,cream,0.042);
    const u=c+k*1.355;
    stroke(u,y-0.039,plate+0.352,c+k*0.882,plate+0.906,0.063,rail,0.168);
    B(u-0.039,y-0.056,plate-0.174,u+0.044,0.083,plate+0.928,cream);
    stroke(u-0.211*k,y-0.062,plate+0.056,u,plate-0.62,0.063,rail,0.144);
    B(u-0.321,y,plate-0.123,u+0.327,0.374,plate-0.029,lacquer);
    if(k<0)line(c,y,ridge,c,join,ridge,0.058,zinc,6);
  }
  guard(c-1.318,c+1.318,-0.213,plate+0.024,0.713,rail,0.13);
  B(c-1.411,-0.293,plate+0.706,c+1.414,-0.113,plate+0.8,white);
  B(c-1.467,-0.27,plate-0.071,c+1.452,0.084,plate+0.051,white);
  B(c-0.923,-0.157,9.74,c+0.946,0.084,9.817,white);
  for(let k=-3;k<=3;k++) {
    const x=c+k*0.222;
    B(x-0.034,-0.162,9.813,x+0.034,0.043,ridge-0.148-0.261*Math.abs(k),white);
  }
  // West roof runs into the hip over the kitchen. Fold its dormer back
  // into the pitch so neither the light nor its eave crosses the slate.
  const dorm=back-7.55;
  turn(l,back,3,()=>valleyRoof(0,back-y,0,c-l,null,plate,ridge,slate,[
    [dorm,1.217,-0.047,10.167,hung(dorm,0.745,8.185,9.309,'reed',white),side,rail,null,9.467],
  ],3822,lacquer,true,false));
  const a=new V(c,y,ridge),b=new V(r,y,plate),e=new V(r,1.679,plate),v=new V(c,join,ridge);
  quad(a,b,e,v,slate);quad(v,e,new V(r,join,ridge),new V(r,join,ridge),slate);
  quad(e,new V(large,1.679,plate),new V(large,join,ridge),new V(r,join,ridge),slate);
  B(r-0.073,1.608,plate-0.133,large+0.036,2.091,plate+0.007,white);
  B(4.616,y,plate-0.113,4.823,1.735,plate+0.012,white);
  line(r,1.679,plate+0.016,c,join,ridge+0.017,0.042,zinc,5);
  sheet(c,large,join,back,ridge,felt,1.142,steel);
  line(large,join,ridge+0.039,c,join,ridge+0.039,0.045,zinc,5);
  const A=new V(l,back,plate),B1=new V(l,end,plate),C=new V(c,back,ridge);
  quad(A,C,B1,B1,slate);
  quad(C,new V(large,back,ridge),new V(large,end,plate),B1,grey);
  line(l,end,plate+0.028,c,back,ridge+0.027,0.062,zinc,6);
  B(l,end-0.364,plate-0.149,large,end+0.067,plate+0.011,lacquer);
  stack(0.573,3.391,8.042,10.636,brick,0.587,0.871);
  stack(5.439,10.532,8.575,11.28,old,0.632,0.737);
  vent(5.687,8.677,ridge,0.391,0.122,zinc);
  turn(right,1.847,1,()=>{
    const a=new V(-0.169,0,plate),b=new V(join-1.847,0,ridge),d=new V(back-1.847,0,ridge),u=new V(end-1.847,0,plate);
    quad(a,u,d,b,side);
    stroke(a.x,-0.081,plate-0.056,b.x,ridge-0.048,0.123,slate,0.094);
    stroke(d.x,-0.081,ridge-0.078,u.x,plate-0.028,0.114,slate,0.084);
  });
}
function kitchen(){
  const d=12.433,b=17.115,h=7.391;
  turn(0,d,3,()=>{
    serviceWall(0,d-1.191,plate,old,[
      cellar(1.147,0.844),utility(1.159,0.841,1.758,3.339),
      hung(1.16,0.86,5.213,7.027,'slat'),hung(4.816,0.851,3.299,5.537,'reed'),
      utility(7.214,0.841,1.736,3.503),hung(7.223,0.836,5.241,7.095,'parted'),
      utility(9.789,0.824,1.757,3.607),
    ],3861,[0.236,10.811]);
    B(8.737,-0.088,0.076,9.343,0.083,plate,side);
    meter(5.781,0,1.552);intake(4.084,0,0.658,0.427,0.281);
  });
  turn(right,1.875,1,()=>wall(0,d-1.874,0.073,plate,side,[],3862));
  turn(right,d,2,()=>wall(0,right,h-0.182,plate,old,[],3863));
  turn(-0.098,b,3,()=>{
    serviceWall(0,b-d,h,old,[
      utility(1.197,0.892),hung(1.218,0.889,4.759,6.645,'slat'),
      hung(3.319,0.885,3.151,5.084,'reed'),cellar(3.316,0.828),
    ],3864,[0.261]);
    B(b-d-0.019,-0.043,0.028,b-d+0.032,0.146,plate,old);
    intake(2.639,0,0.828,0.429,0.284,steel);
  });
  turn(right,d,1,()=>wall(0,b-d,0.066,h,old,[],3865));
  turn(right,b,2,()=>{
    const door=rearDoor(1.222,1.079,lacquer,2.573);
    serviceWall(0,right+0.1,h,old,[
      door,hung(1.216,0.992,4.715,6.481,'reed',cream),
      utility(3.271,0.925,1.683,3.421),hung(3.286,0.909,4.813,6.642,'slat'),
      hung(5.391,1.017,1.586,3.319,'parted'),hung(5.392,1.033,4.807,6.661,'parted'),cellar(5.376,1.106),
    ],3867,[0.297,6.495]);
    meter(2.406,0,1.47);
    drip(0,right,0,3.944,0.072,0.093,header);
    B(4.392,-0.148,0.141,6.274,0.037,0.267,ashlar);
  });
  sheet(-0.17,right+0.065,d-0.173,b+0.102,h,felt,1.351,steel);
  for(const x of [-0.097,right]){
    B(x-0.066,d,h-0.109,x+0.066,b+0.147,h+0.194,old);
    B(x-0.094,d,h+0.191,x+0.091,b+0.151,h+0.256,zinc);
  }
  B(-0.137,b-0.074,h-0.046,right,b+0.089,h+0.209,old);
  B(-0.169,b-0.127,h+0.187,right+0.091,b+0.136,h+0.253,steel);
  for(const x of [2.646,4.851,5.533])B(x-0.066,15.766,h,x+0.064,16.391,h+0.281,zinc);
  line(2.716,16.137,h+0.279,5.518,16.137,h+0.279,0.104,steel,8);
  line(2.711,16.137,h+0.279,2.711,15.102,h+0.279,0.104,steel,8);
  vent(0.73,16.346,h,0.627,0.159,zinc);
  vent(3.712,13.364,h,0.381,0.111,steel);
  drive(-0.092,b-0.04,right,b+1.285,0.149,2);
  drive(4.822,b+1.257,6.164,26.379,0.137,1);
  woodFence(-0.296,18.607,4.038,18.607,1.473);
  woodFence(1.952,19.457,1.952,26.249,1.719);
}
export function sussexThirtyEight(){
  group('苏塞克斯大街三十八号 · 38 Sussex Avenue');
  turn(f.x,f.y,0,()=>{
    front();
    roof();
    kitchen();
  });
}
