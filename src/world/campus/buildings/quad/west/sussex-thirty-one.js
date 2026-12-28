// 31 Sussex Avenue. HPS Figures 9–10, 12–13, 16, 19, 25–27.
// Brick tower, paired French lights and the small iron guard of the
// restored front. The kitchen and terrace open the opposite direction.
import { B,V,M,X,Y,Z,face,quad,arch,turn,stroke,line,group,red } from '../../robarts/sussex-detail.js';
import { cut,entry,guard,downlight,sign,iron,zinc,sill,ivory,brass,intake } from '../../robarts/huron-detail.js';
import { houseWall as wall,drip,sheet,vent,pipe,sideGuard,meter,cellar,treads,directions,tar } from './fabric.js';
import { buff,creamBrick,black,timber,weathered,chaine,carvedHead,cornice,glazing,mansard,cheek } from './sussex-chaine.js';
import { hung,white,rain,stone } from './washington-parts.js';
import { towerRoof } from './sussex-crest.js';
import { stack,glassCap } from './washington-roof.js';
import { drive } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const f=westPorches.sussex31,rear=westPorches.sussex31Kitchen;
const t=2.862,c=t/2,front=2.72,w=7.029,d=14.409;
const eave=5.081,high=8.48;
const brick=red(0xa6462e),redWash=red(0xa35235),honey=red(0xcfaf7c);
const quoin=red(0xe5c694),brown=red(0x6e6156),mortar=new M(0x786553,0.214);
const blackWood=new M(0x282930,0.0218),panel=new M(0x24222a,0.0218),edge=new M(0x44414b,0.342);
const pewter=new M(0x36383e,0.312),lightGrey=new M(0xbbb2a2,0.0214),dark=new M(0x413638,0.0214);
const board=new M(0xaa845d,0.0218),slats=new M(0x77583d,0.0218);
function panels(a,b,z,h) {
  B(a,0.091,z,b,0.125,h,edge);
  B(a+0.023,0.084,z+0.023,b-0.022,0.097,h-0.021,panel);
  B(a+0.048,0.075,z+0.047,b-0.043,0.092,h-0.047,blackWood);
  for(const x of [a+0.023,b-0.023])for(const v of [z+0.023,h-0.023])
    B(x-0.018,0.067,v-0.016,x+0.018,0.094,v+0.019,pewter);
}
// The fanlight is a separate opening over the wood leaf. Keep the
// narrow diamond strip above the panel clear of the actual glass.
function door(){
  const a=c-0.541,b=c+0.539,z=f.top;
  B(a,0.113,z,b,0.184,z+2.294,blackWood);
  panels(a+0.105,c-0.026,z+0.166,z+0.642);
  panels(c+0.025,b-0.104,z+0.167,z+0.642);
  panels(a+0.107,b-0.109,z+0.854,z+1.162);
  panels(a+0.091,b-0.092,z+1.23,z+2.158);
  B(c-0.104,0.079,z+0.753,c+0.104,0.119,z+0.786,edge);
  for(const v of [0.789,1.116])line(a+0.045,0.131,z+v,a+0.045,0.038,z+v,0.029,v>1?zinc:pewter,8);
  for(const v of [2.19,2.255])B(a+0.031,0.071,z+v,b-0.042,0.127,z+v+0.033,edge);
  for(let j=0;j<19;j++){
    const x=a+0.042+j*0.052;
    stroke(x,0.068,z+2.231,x+0.026,z+2.254,0.011,mortar);
    stroke(x+0.026,0.068,z+2.254,x+0.052,z+2.231,0.011,mortar);
  }
  // Concentric joints around the cut-through semicircle.
  const r=0.568,h=z+2.295;
  arch(c,-0.049,h,r,0.558,0.218,0.09,quoin,false,28,honey);
  const at=(i,v)=>new V(c+v*Math.cos(Math.PI*i/23),-0.055,h+(v-0.01)*Math.sin(Math.PI*i/23));
  for(let i=1;i<23;i++)quad(at(i,0.571),at(i,0.788),at(i+0.076,0.788),at(i+0.076,0.571),mortar);
  for(const x of [0.764,2.101]){
    B(x-0.123,-0.048,h-0.148,x+0.123,0.031,h,quoin);
    B(x-0.076,-0.066,h-0.203,x+0.079,0.037,h-0.146,quoin);
  }
  B(2.126,-0.141,1.923,2.525,0.024,2.086,black);
  B(2.082,-0.169,2.054,2.532,-0.109,2.099,pewter);
  sign('31',2.225,-0.039,2.416,0.22,0.162,white);
  B(2.134,-0.151,2.788,2.297,0.039,3.177,pewter);
  downlight(2.212,-0.129,2.794,1.81,2.3);
  B(0.731,-0.156,z-0.068,2.128,0.223,z+0.034,blackWood);
}
function hood(){
  const h=3.677,y=-1.287;
  arch(c,y,h,0.824,0.855,0.059,1.348,pewter,false,26,panel);
  arch(c,y-0.017,h,0.798,0.823,0.033,0.062,black,false,24,pewter);
  for(let j=0;j<13;j++) {
    const a=Math.PI*j/12;
    line(c+0.89*Math.cos(a),y+0.021,h+0.917*Math.sin(a),
      c+0.89*Math.cos(a),0,h+0.917*Math.sin(a),0.013,edge,5);
  }
  for(const k of directions){
    const x=c+1.067*k;
    B(x-0.235,y,h-0.065,x+0.227,0.021,h+0.045,pewter);
    B(x-0.251,y-0.052,h-0.037,x+0.246,0.024,h+0.011,edge);
    B(x-0.043,-0.08,2.242,x+0.043,0.079,h,black);
    B(x-0.068,-0.162,2.197,x+0.068,-0.058,2.351,pewter);
    let v=-0.086,z=2.259;
    for(let j=1;j<=13;j++){
      const a=j*Math.PI/26;
      const u=-0.086-1.088*(1-Math.cos(a)),b=2.261+1.366*Math.sin(a);
      line(x,v,z,x,u,b,0.055,black,4);
      v=u;z=b;
    }
    B(x-0.057,-0.981,h-0.116,x+0.056,0.047,h-0.036,black);
  }
  downlight(c,-0.732,4.423,2.921,2.97);
}
function tower(){
  const frontWindow=hung(c,1.027,5.307,7.364,'parted',blackWood,{rise:0.124,split:6.343,depth:0.179});
  const portal=cut(c,1.134,f.top,3.459,{trim:blackWood,rise:0.556,depth:0.205,split:3.409,use:'vestibule'});
  wall(0,t,0.079,8.965,brick,[portal,frontWindow],3101);
  for(const [x,k] of [[0,1],[t,-1]])chaine(x,0,0.699,8.661,k,quoin,0.323);
  carvedHead(frontWindow,0,quoin,blackWood);
  glazing(frontWindow,1,2,5.343,7.233,blackWood);
  turn(t,0,1,()=>{
    const short=hung(1.371,0.929,2.212,3.419,'slat',blackWood,{split:0,depth:0.234});
    const tall=hung(1.339,1.036,5.308,7.342,'slat',blackWood,{rise:0.126,split:6.343});
    wall(0,front+0.527,0.074,8.957,brick,[short,tall],3102);
    carvedHead(tall,0,quoin,blackWood);
    glazing(tall,1,2,5.357,7.187,blackWood);
    B(short.x-0.602,-0.051,short.z,short.x+0.604,0.189,short.z+0.224,quoin);
    B(0.024,-0.071,0.183,front+0.186,0.078,0.769,creamBrick);
    cornice(0,t,0,8.889,timber,[0.236,2.617]);
  });
  turn(0,t,3,()=>cornice(0,t,0,8.883,timber,[0.241,2.613]));
  turn(t,t,2,()=>{
    wall(0,t,high-0.123,8.956,brick,[],3103);
    cornice(0,t,0,8.884,timber,[0.244,2.606]);
  });
  cornice(0,t,0,8.889,timber,[0.249,2.609]);
  for(const x of [0.758,1.433,2.108])downlight(x,-0.283,8.761,1.717,x===1.433?1.45:0);
  towerRoof();
  door();
  hood();
  treads(f,black,lightGrey);
  B(f.a,f.front,0.078,f.b,0,1.034,brown);
  for(const x of [0.213,2.625]){
    sideGuard(x,f.front,0,f.top,iron,0.611);
    line(x,f.front,f.top+0.603,x,f.front,f.top+0.697,0.038,black,7);
  }
  drive(0.821,-8.577,2.123,-2.96,0.189,2);
}
function french(){
  turn(0,front,0,()=>{
    const glass=[];
    for(const x of [4.204,5.691])glass.push(cut(x,1.126,1.289,4.235,
      {trim:blackWood,rise:0.124,count:2,depth:0.184,split:3.651,drape:'parted'}));
    wall(t,w,0.083,eave,brick,glass,3112);
    for(const f of glass){
      carvedHead(f,0,quoin,blackWood);
      glazing(f,7,4,1.57,3.631,blackWood);
      B(f.x-f.r,0.067,1.256,f.x+f.r,0.162,1.636,blackWood);
      for(const k of directions){
        const x=f.x+k*0.061;
        line(x,0.102,2.123,x,0.102,2.492,0.017,pewter,5);
        B(x-0.018,0.107,2.253,x+0.019,0.166,2.317,edge);
      }
    }
    chaine(w,0,0.723,4.942,-1,quoin);
    B(t+0.021,-0.061,0.148,w-0.014,0.106,0.864,honey);
    B(3.233,-0.976,0.082,6.619,0.037,1.093,brown);
    for(const x of [3.201,6.65])B(x-0.129,-0.989,0.157,x+0.127,0.042,1.123,dark);
    B(3.051,-1.091,1.078,6.829,0.013,1.198,lightGrey);
    guard(3.21,6.682,-0.941,1.187,0.828,black,0.164);
    for(const x of [3.201,6.677])sideGuard(x,-0.932,0,1.184,black,0.831);
    meter(3.361,-0.991,0.647);
    cornice(t+0.021,4.033,0,5.079,timber,[3.301,3.934]);
    cornice(5.922,w-0.106,0,5.076,timber,[6.091,6.751]);
    const attic=hung(4.991,1.072,5.137,7.346,'parted',blackWood,{rise:0.098,split:6.226,depth:0.215});
    mansard(t,w,eave,high,weathered,false,true,[[4.031,5.93]]);
    cheek(4.031,5.93,-0.107,eave,high,redWash,attic,3115);
    glazing(attic,1,2,5.187,7.167,blackWood,-0.107);
    pipe(3.033,0,0.358,4.963,black,0.047);
  });
}
function sides(){
  // A higher party wall on the east side rather than another pitch.
  turn(0,d,3,()=>{
    wall(0,d,0.088,8.665,honey,[
      hung(2.756,1.088,5.329,7.317,'reed',blackWood,{rise:0.091}),
      hung(7.061,1.077,5.351,7.32,'slat',blackWood,{rise:0.082}),
      hung(10.565,1.04,5.375,7.32,'parted',blackWood,{rise:0.11}),
      hung(4.37,1.039,1.655,3.677,'slat',blackWood,{rise:0.079}),
      cellar(4.261,0.814),
    ],3137);
    drip(0,d,0,0.713,0.044,0.089,quoin);
    B(0.012,-0.061,0.091,d-0.074,0.078,0.245,brown);
    B(-0.049,-0.064,8.58,d-t,0.359,8.695,buff);
    B(-0.093,-0.101,8.672,d-t+0.032,0.401,8.745,black);
    B(d-t,-0.022,0.082,d-0.004,0.061,8.813,brick);
    B(d-t-0.034,-0.036,8.623,d-0.019,0.316,8.873,brick);
    pipe(0.423,0,0.249,8.521,iron,0.041);
    intake(8.771,0,1.214,0.431,0.252,black);
  });
  B(0.016,d-0.569,eave-0.1,0.134,d+0.219,8.654,buff);
  turn(w,front,1,()=>{
    const end=d-front;
    const lights=[hung(1.76,0.899,1.784,3.741,'parted',blackWood,{rise:0.099}),
      hung(6.851,0.91,1.768,3.748,'slat',blackWood,{rise:0.099}),
      hung(8.594,0.91,1.784,3.754,'reed',blackWood,{rise:0.099})];
    wall(0,end,0.087,eave,honey,[...lights,cellar(6.902,0.741),cellar(8.541,0.773)],3143);
    for(const f of lights)carvedHead(f,0,buff,blackWood);
    mansard(0,end,eave,high,weathered,true,true);
    B(0,-0.048,0.096,4.93,0.046,0.641,brown);
    pipe(9.811,0,0.214,eave-0.135,pewter);
  });
}
function terrace(){
  turn(w,d,2,()=>{
    const left=entry(1.973,1.289,rear.top,3.65,{trim:blackWood,depth:0.229,rise:0.094,split:0});
    const mid=cut(4.104,1.024,rear.top+0.143,3.661,{trim:blackWood,depth:0.173,split:0,drape:'parted'});
    const right=entry(5.896,0.952,rear.top,3.659,{trim:blackWood,depth:0.156,count:2,split:0});
    wall(0,w,0.092,eave,honey,[left,mid,right],3163);
    carvedHead(left,0,creamBrick,blackWood);
    for(const x of [0.431,3.199,5.104,6.626]){
      B(x-0.042,-0.089,2.789,x+0.044,0.015,2.986,black);
      downlight(x,-0.095,2.748,1.601,x<4?0.984:0);
    }
    for(const x of [4.104,5.896]){
      B(x-0.584,-0.082,3.647,x+0.582,0.066,3.869,buff);
      B(x-0.521,-0.071,3.868,x+0.527,0.037,3.919,quoin);
    }
    // Modern rear extension. The two long windows cut through the
    // mansard foot, with narrow guards in the reveals.
    const apertures=[[0.852,2.69],[4.712,6.414]];
    mansard(0,w,eave,high,weathered,true,false,apertures);
    for(const [a,b] of apertures){
      const x=(a+b)/2;
      const light=hung(x,0.979,5.137,7.405,'parted',blackWood,{split:0,depth:0.158});
      cheek(a,b,-0.156,eave,high,honey,light,3168+Math.floor(x));
      guard(x-0.463,x+0.466,-0.172,5.099,0.832,black,0.171);
    }
    B(-0.021,-0.163,4.524,w+0.084,0.039,4.817,buff);
    line(0.124,-0.179,4.069,2.803,-0.179,4.631,0.064,black);
    line(2.805,-0.179,4.623,2.805,-0.179,8.464,0.061,black);
    line(0.118,-0.178,0.541,0.118,-0.178,4.086,0.057,black);
    for(const z of [1.066,2.773,3.761])B(0.038,-0.17,z,0.204,0.025,z+0.041,zinc);
    treads(rear,slats,board,false);
    const pad=rear.top;
    for(const u of [0.163,2.941,4.177,5.558,6.876])
      B(u-0.081,-1.311,0.081,u+0.076,-1.162,pad-0.05,slats);
    for(const x of [0.266,2.119,3.297,4.147,5.491,6.745])
      B(x-0.049,-1.344,pad-0.036,x+0.049,0.007,pad+0.011,slats);
    for(const x of [0.182,6.858])sideGuard(x,rear.front,0,pad,board,0.968);
    guard(0.171,4.178,-1.31,pad,0.956,board,0.129);
    guard(5.464,6.847,-1.31,pad,0.956,board,0.129);
    for(const [a,b] of [[0.155,4.207],[5.429,6.885]])
      B(a,-1.402,pad+0.949,b,-1.236,pad+1.013,board);
    intake(0.634,0,0.624,0.462,0.287,black);
  });
}
function roof(){
  sheet(0.03,w-0.454,front+0.486,d-0.47,high,dark,1.861,edge);
  B(0.123,2.871,high-0.051,0.308,d-0.019,8.667,creamBrick);
  // The 2024 aerial separates the two north outlets and three rooflights
  // from the older chimney set in the pitch along the west side.
  stack(6.141,6.279,8.169,9.437,redWash,0.592,0.881);
  glassCap(1.792,8.187,0.528,0.584,high);
  glassCap(3.447,8.631,0.518,0.631,high);
  glassCap(4.422,9.904,0.49,0.539,high);
  for(const x of [1.101,5.227])vent(x,12.196,high,0.371,0.171,zinc);
  vent(2.141,11.047,high,0.284,0.104,iron);
  vent(1.944,3.922,high,0.414,0.129,zinc);
}
export function sussexThirtyOne(){
  group('苏塞克斯大街三十一号 · 31 Sussex Avenue');
  turn(f.x,f.y,2,()=>{
    tower();
    french();
    sides();
    terrace();
    roof();
  });
}
