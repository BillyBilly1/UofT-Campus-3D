// The two halves of the gabled house at 375/377 Huron. The former has
// an open upper porch. Its neighbour has a dark glazed upper enclosure.
// 161 at 541.25 s shows the small north balcony and the brown-pink
// gable over a projecting box window with a glazed southern cheek.
import { B,V,M,X,Y,Z,face,quad,line,stroke,turn,red } from '../../robarts/sussex-detail.js';
import { cut,entry,iron,zinc,brass,sign,intake,guard,downlight } from '../../robarts/huron-detail.js';
import { galleryGround } from '../../../../../simulation/campus/quad-west.js';
import { drive, woodFence } from './washington-lane.js';
import { housesPlace, Yew, Hosta, Box, Lily } from '../../../landscape/house-flora.js';
import { houseWall as wall } from './fabric.js';
import { directions,drip,sash,cellar,pipe,meter,ashlar,sideGuard,grey,tar,sheet,vent,jack } from './fabric.js';
import { hung,utility,serviceWall,rearDoor,valleyRoof,flankGable } from './washington-parts.js';
import { stack,glassCap } from './washington-roof.js';

const common=red(0x733e32),ox=red(0x643630),celtic=red(0x844233),side=red(0x814d3c);
const blush=new M(0xac746d,0.0214),navy=new M(0x313f47,0.0218),teal=new M(0x304748,0.0218);
const bistre=new M(0x332726,0.0218),rake=new M(0x352e35,0.0218),paper=new M(0xe0d8cc,0.0218);
const sashWhite=new M(0xede6db,0.0218),lead=new M(0x44424b,0.323);
const shade=new M(0x797066,0.0214),zincWhite=new M(0x969795,0.301),deep=new M(0x20282b,0.0218);
const pine=new M(0x946946,0.0218),fold=new M(0xb9a48c,0.216);
const eave=7.613,ridge=12.62,peak=12.51,front=-2.154,hip=7.079,end=13.913;
const board=(a,b,y,h,l,m)=> {
  B(a,y,l,b,y+0.068,h,m);
  for(let z=l+0.114;z<h;z+=0.146)
    face(new V(a,y-0.019,z),X.scale(b-a),new V(0,0.026,0.088),m);
};

function filledPorch() {
  // Original painted lower deck and rails are retained. Add the lit
  // cellar, the wood skirt jointing and the sills of the enclosed room.
  wall(2.396,5.985,0.073,0.917,ox,[
    sash(4.646,1.559,0.282,0.548,2,navy,{split:0,depth:0.106,room:0.99}),
  ],3774,-2.178);
  B(3.901,-1.941,0.323,5.391,-1.919,0.799,new M(0xe99b45,2.724));
  for(const [a,b] of [[0.158,2.444],[2.863,3.717],[4.286,6.103]])
    B(a,-2.302,3.877,b,-2.204,3.996,deep);
  for(const [x,v,w] of [[0.311,-2.202,0.192],[2.194,-2.18,0.216],[6.172,-2.184,0.206]]) {
    B(x-w,v-0.214,1.364,x+w,v+0.187,1.465,shade);
    B(x-0.147,v-0.166,1.449,x+0.152,v+0.166,1.569,rake);
    B(x-0.138,v-0.164,3.699,x+0.141,v+0.173,3.919,rake);
    for(const k of directions)stroke(x,-2.234,3.461,x+0.313*k,3.832,0.065,deep,0.113);
  }
  // Doors and the light inside 377. Placed in front of the timber
  // reveal and below the existing glass transom, with the latches clear.
  for(const x of [0.673,1.861])B(x-0.053,-0.041,0.914,x+0.051,0.173,3.448,navy);
  B(0.537,-0.073,3.395,1.997,0.03,3.479,deep);
  B(0.563,-0.113,3.487,1.986,0.06,3.551,rake);
  B(0.836,0.256,2.994,1.706,0.27,3.249,new M(0xd49357,1.779));
  sign('377',1.264,0.107,3.057,0.384,0.131,paper);
  B(2.066,-0.104,2.119,2.504,0.028,2.434,navy);
  B(2.048,-0.124,2.371,2.523,-0.075,2.464,deep);
  B(2.264,-0.11,2.222,2.304,-0.067,2.284,brass);
  B(3.342,-0.098,3.671,5.795,0.043,3.773,deep);
  B(4.412,0.335,3.091,5.56,0.363,3.517,new M(0xc58953,1.747));
  for(const x of [3.372,4.575,5.753])B(x-0.037,0.046,1.559,x+0.042,0.188,3.593,deep);
  for(const [x,w,lit] of [[1.651,2.121,false],[4.788,2.101,true]]) {
    for(const b of [x-w/2,x,x+w/2])B(b-0.046,-2.267,4.661,b+0.047,-1.981,6.761,navy);
    B(x-w/2-0.108,-2.354,4.577,x+w/2+0.119,-2.051,4.694,deep);
    B(x-w/2-0.077,-2.283,6.697,x+w/2+0.096,-2.027,6.811,navy);
    B(x-w/2,-2.25,6.167,x+w/2,-1.991,6.241,deep);
    for(const k of directions) {
      const u=x+k*w/4;
      if(lit&&k<0) {
        B(u-0.451,-1.791,4.757,u+0.446,-1.769,6.113,new M(0xd8995c,2.366));
        B(u-0.482,-2.201,5.346,u+0.487,-2.015,5.395,deep);
      } else {
        for(let i=0;i<7;i++)B(u-0.483,-1.826,5.661+i*0.065,u+0.473,-1.781,5.704+i*0.065,fold);
        B(u+0.426,-1.838,5.103,u+0.434,-1.813,6.132,paper);
      }
      B(u-0.45,-1.811,6.339,u+0.449,-1.763,6.598,shade);
    }
  }
  B(0.061,-2.321,4.078,6.354,-2.187,4.169,deep);
  B(0.062,-2.366,6.873,6.418,-2.198,6.967,deep);
  pipe(0.122,-2.262,0.214,6.991,teal);
}
function whitePorch() {
  wall(6.806,10.311,0.059,0.934,celtic,[
    cellar(7.828,1.036,0.263,0.564,2,rake),cellar(9.283,1.041,0.271,0.551,2,rake),
  ],3753,-2.149);
  // Open upper gallery. The broad painted beam rests on paired slender
  // outer columns in front of the door to the balcony.
  for(const x of [6.601,10.457,12.594]) {
    for(const z of [1.542,3.753,4.091,6.828])
      B(x-0.117,-2.332,z,x+0.129,-2.054,z+0.122,paper);
    B(x-0.147,-2.356,3.827,x+0.153,-2.051,3.895,sashWhite);
    B(x-0.122,-2.35,4.188,x+0.125,-2.081,4.397,paper);
  }
  B(6.457,-2.418,4.003,12.811,-2.205,4.131,paper);
  B(6.426,-2.425,6.859,12.879,-2.198,6.989,paper);
  B(6.459,-2.289,1.761,10.429,-2.12,1.838,sashWhite);
  for(const [x,z] of [[8.258,1.537],[11.447,4.837]]) {
    const top=z>4?6.705:3.581;
    const half=z>4?0.692:1.125;
    jack(x,0,top+0.026,2*half,common,null,0.219);
    B(x-half-0.148,-0.144,z-0.077,x+half+0.132,0.086,z+0.003,sashWhite);
    for(const d of [-half,0,half])B(x+d-0.033,-0.044,z,x+d+0.035,0.189,top,paper);
  }
  B(7.258,0.341,1.599,8.198,0.357,3.539,new M(0xef9550,2.387));
  B(8.323,0.376,1.597,9.292,0.399,3.535,new M(0xd58141,2.108));
  B(8.414,-0.08,6.601,10.037,0.034,6.719,rake);
  B(10.287,-0.112,2.134,10.645,0.062,2.482,teal);
  B(10.271,-0.157,2.38,10.687,0.041,2.497,deep);
  sign('375',11.45,0.114,3.069,0.361,0.144,brass);
  pipe(12.673,-2.269,0.313,7.121,paper);
}
function porchTrim() {
  B(-0.053,-2.389,7.132,12.977,0.214,7.391,deep);
  board(0.011,6.443,-2.417,7.609,7.291,navy);
  board(6.441,12.942,-2.411,7.619,7.291,paper);
  B(-0.077,-2.536,7.526,13.034,0.216,7.632,lead);
  for(const x of [0.017,12.912])B(x-0.055,-2.301,7.197,x+0.059,0,7.517,rake);
}

function dormerBox() {
  const centre=6.456;
  wall(4.993,6.462,7.879,9.988,rake,[
    hung(5.742,1.087,8.122,9.777,'slat',deep),
  ],3777,-3.025);
  wall(6.462,7.921,7.879,9.988,bistre,[
    hung(7.171,1.104,8.113,9.772,'parted',paper),
  ],3757,-3.024);
  for(const [x,d,t] of [[4.994,-2.191,3],[7.922,-3.026,1]]) {
    turn(x,d,t,()=>{
      wall(0,0.836,7.889,9.989,rake,[hung(0.419,0.612,8.119,9.728,t===1?'reed':null,t===1?paper:deep)],3778+t);
      drip(0,0.831,0,8.017,0.073,0.063,teal);
    });
  }
  B(4.928,-3.122,7.889,7.989,-2.147,8.113,deep);
  B(4.914,-3.141,7.829,7.996,-2.141,7.917,rake);
  B(4.888,-3.173,9.841,8.017,-2.12,9.962,deep);
  sheet(4.832,8.083,-3.234,-2.098,10.063,tar,0.733,rake);
  drip(4.817,8.101,-3.227,10.014,0.063,0.054,lead);
  for(const d of [-1,1]) {
    B(centre+d*1.388-0.046,-3.11,8.057,centre+d*1.388+0.052,-2.965,9.899,rake);
    stroke(centre+d*3.429,-2.511,eave-0.026,centre,peak-0.147,0.088,bistre,0.117);
    stroke(centre+d*3.444,-2.534,eave+0.028,centre,peak-0.098,0.044,lead,0.116);
  }
  B(6.379,-3.112,7.998,6.529,-2.934,9.884,deep);
  // Narrow upper balcony in front of the north dormer.
  B(0.806,-2.902,7.529,2.753,-2.391,7.763,navy);
  guard(0.861,2.685,-2.843,7.766,0.911,teal,0.104);
  for(const x of [0.857,2.697])sideGuard(x,-2.858,-2.282,7.759,teal,0.928);
  B(0.839,-2.884,8.582,2.716,-2.754,8.711,rake);
}
function gables() {
  valleyRoof(-0.145,13.121,front,hip,null,eave,ridge,grey,[
    [1.738,1.138,-2.211,10.798,hung(1.737,1.273,7.962,9.276,'slat',teal),navy,teal,null,9.462],
    [6.456,3.532,-2.221,peak,cut(6.456,2.872,7.914,9.995,{empty:true}),blush,rake,null],
    [11.531,1.177,-2.206,10.443,hung(11.529,1.27,7.978,9.187,'curtain',paper),celtic,navy,null,9.391],
  ],3759,rake);
  dormerBox();
  for(const [x,z,w,col] of [[1.737,10.799,1.134,navy],[11.535,10.445,1.17,side]]) {
    const h=x<5?9.47:9.393;
    for(const k of directions) {
      stroke(x+k*(w-0.151),-2.368,h+0.008,x,z-0.16,0.071,col,0.095);
      B(x+k*0.322-0.042,-2.341,h,x+k*0.322+0.031,-2.218,h+0.361,col);
    }
    B(x-w,-2.34,h-0.088,x+w,-2.212,h+0.028,rake);
  }
}

function flankWalls() {
  turn(0,end,3,()=>{
    serviceWall(0,end,eave,ox,[
      cellar(2.484,0.811),utility(2.47,0.891,1.429,3.128,navy),
      hung(2.581,1.142,4.759,6.273,'slat',navy),hung(6.843,0.974,3.248,5.015,'reed',paper),
      hung(9.483,0.911,1.672,3.579,'slat',paper),hung(9.483,1.113,4.726,6.304,null,paper),
      utility(12.043,0.672,1.771,3.317,navy),
    ],3770,[0.138,13.773]);
    meter(4.116,0,1.614);
    intake(11.317,0,0.779,0.513,0.454,lead);
    B(6.938,-0.071,0.069,7.387,0.076,7.612,common);
    drip(0,end,0,0.967,0.071,0.092,ashlar);
  });
  turn(12.947,0,1,()=>{
    serviceWall(0,end,eave,side,[
      cellar(2.007,1.081),hung(2.187,0.889,1.444,3.419,'curtain',paper),
      utility(2.228,0.853,4.787,6.375,paper),hung(4.43,0.911,1.672,3.579,'parted',paper),
      hung(4.43,1.113,4.726,6.304,'reed',paper),hung(7.536,1.021,3.486,5.295,null,paper),
      utility(9.411,0.747,1.576,3.374,paper),cellar(11.203,0.964),
      sash(11.214,1.648,1.411,1.932,2,paper,{drape:'slat'}),
      hung(11.334,1.146,4.759,6.273,'curtain',paper),
    ],3751,[0.182,13.793]);
    B(5.873,-0.087,0.047,6.531,0.043,eave,common);
    meter(8.879,0,1.588);
    intake(12.788,0,0.686,0.583,0.339,lead);
    drip(0,end,0,1.097,0.096,0.078,ashlar);
    drip(0,end,0,4.032,0.048,0.072,common);
    drip(0,end,0,7.279,0.104,0.102,paper);
  });
  for(const [x,t,col] of [[0,3,ox],[12.947,1,celtic]])turn(x,t===3?end:front,t,()=>{
    const r=t===3?end-hip:hip-front;
    const light=t===3?hung(r-0.614,0.827,8.28,10.02,'slat',deep)
      :sash(r+0.812,1.57,8.367,1.946,2,paper,{drape:'parted'});
    flankGable(0,r,end-front,eave,ridge,col,t===3?deep:paper,light,3750+t);
    for(const u of [-0.067,end-front+0.109]) {
      stroke(u,-0.09,eave-0.101,r,ridge-0.097,0.137,rake,0.162);
      stroke(u,-0.144,eave+0.017,r,ridge+0.012,0.066,lead,0.071);
    }
    drip(0,end-front,0,eave-0.142,0.124,0.133,t===3?navy:paper);
  });
}
function eastSlope() {
  const z=10.494,breakAt=hip+(end-hip)*(ridge-z)/(ridge-eave);
  const p=(x,y)=>new V(x,y,ridge-(y-hip)*(ridge-eave)/(end-hip));
  const pitch=(a,b,c,d)=>quad(p(a,c),p(b,c),p(b,d),p(a,d),grey);
  const a=1.053,b=7.321,c=12.069;
  pitch(-0.145,13.121,hip,breakAt);
  pitch(-0.145,a,breakAt,end);
  pitch(c,13.121,breakAt,end);
  for(const u of [a,c]) {
    const v=new V(u,end,z);
    if(u===a)quad(p(u,breakAt),v,p(u,end),p(u,end),side);
    else quad(p(u,breakAt),p(u,end),v,v,common);
    line(u,breakAt,z,u,end,eave,0.041,lead,6);
  }
  B(a,end-0.077,7.395,b+0.115,end+0.093,7.948,ox);
  B(a-0.038,end-0.113,7.31,a+0.047,15.162,z,side);
  B(b-0.067,end-0.108,7.31,b+0.061,15.127,z,common);
  sheet(a-0.074,b+0.073,breakAt-0.045,15.211,z,new M(0xafa9a1,0.0214),1.136,zincWhite);
  sheet(b+0.062,c+0.119,breakAt-0.029,end+0.082,z-0.027,tar,0.982,lead);
  for (const [x,d] of [[a,15.21],[b,15.21],[c,end+0.097]])
    B(x-0.079,breakAt-0.016,z-0.044,x+0.069,d,z+0.103,zincWhite);
  // Closely spaced roof vents and the blue-grey rectangular cover are
  // distinct in both municipal photographs. The unit type is inferred.
  glassCap(5.381,9.926,0.973,0.613,z);
  for(const [x,y,r,h] of [[1.813,9.13,0.096,0.599],[2.229,9.383,0.124,0.462],
    [3.289,9.617,0.081,0.539],[3.227,10.456,0.132,0.647],[4.319,10.532,0.081,0.537],
    [9.588,11.624,0.096,0.564]])vent(x,y,z,h,r,zincWhite);
  B(2.459,10.163,z,2.911,11.293,z+0.353,zincWhite);
  B(2.386,10.11,z+0.331,2.978,11.371,z+0.417,shade);
  for(let i=0;i<6;i++)B(2.449,10.288+i*0.146,z+0.113,2.471,10.367+i*0.146,z+0.302,lead);
  turn(b,15.142,2,()=>{
    wall(0,b-a,7.693,10.413,side,[
      hung(1.265,1.072,8.484,9.922,'slat',navy),
      entry(3.149,1.048,7.764,10.017,{trim:navy,split:9.681,wood:true}),
      hung(5.078,0.917,8.459,9.944,null,navy),
    ],37791);
    drip(0,b-a,0,10.289,0.137,0.146,lead);
    downlight(3.141,-0.173,10.344,2.172,1.574);
  });
  turn(c,end,2,()=>{
    wall(0,c-b,7.597,10.402,common,[
      hung(1.051,0.993,8.368,9.732,'reed',paper),
      entry(3.061,1.408,7.677,10.031,{count:2,trim:paper,split:9.618}),
    ],37591);
    drip(0,c-b,0,10.198,0.116,0.148,lead);
    B(2.044,-0.416,10.139,4.041,0.072,10.213,lead);
    downlight(3.077,-0.206,10.128,2.191,1.391);
  });
  stack(7.771,2.039,9.173,12.819,ox,0.676,0.821);
  stack(0.606,11.327,8.342,10.304,celtic,0.654,0.821);
  stack(12.558,11.746,8.106,10.663,celtic,0.726,0.743);
}
function roofWalks() {
  sheet(0.729,6.445,13.847,19.414,7.494,tar,1.001,lead);
  sheet(6.417,12.751,13.848,19.521,7.455,grey,0.903,lead);
  for(const x of [0.881,12.644]) {
    B(x-0.109,13.886,7.322,x+0.109,19.402,7.638,common);
    B(x-0.13,13.884,7.589,x+0.126,19.464,7.681,zinc);
  }
  // Timber upper decks have unequal limits and independent stairwells.
  // The east screens stand back from the edge of the lower kitchen roof.
  for(const [a,b,y,d,h,paint] of [[1.397,7.073,15.118,18.479,7.739,bistre],
    [7.476,11.949,13.904,17.168,7.668,navy]]) {
    for(const x of [a+0.136,(a+b)*0.5,b-0.133])B(x-0.051,y,7.434,x+0.061,d,h-0.061,paint);
    B(a,y,h-0.068,b,d,h,shade);
    const n=Math.round((d-y)/0.131);
    for(let i=0;i<n;i++) {
      const c=y+i*(d-y)/n;
      face(new V(a,c,h+0.006),X.scale(b-a),Y.scale((d-y)/n-0.008),pine);
    }
    guard(a,b,d,h,1.044,paint,0.118);
    for(const x of [a,b])sideGuard(x,y,d,h,paint,1.051);
    B(a-0.074,d-0.044,h+1.037,b+0.069,d+0.057,h+1.123,pine);
  }
  B(1.671,17.103,7.746,2.141,18.129,8.061,shade);
  for(let i=0;i<4;i++)B(1.645+i*0.131,17.066,8.046,1.767+i*0.131,18.162,8.123,pine);
  for(const v of [7.393,10.613])vent(v,18.93,7.452,0.443,0.091,zinc);
}
function backRooms() {
  turn(0.813,19.33,3,()=>{
    serviceWall(0,5.456,7.444,ox,[
      hung(1.142,0.974,1.604,3.458,'slat',navy),hung(1.143,0.896,4.768,6.713,'reed',navy),
      utility(3.447,0.939,1.592,3.467,teal),hung(3.427,0.949,4.831,6.673,null,teal),
    ],37704,[0.196]);
    meter(2.459,0,1.698);
  });
  turn(12.678,13.891,1,()=>{
    serviceWall(0,5.585,7.44,side,[
      cellar(1.693,1.079),sash(1.748,1.433,1.511,1.674,2,paper,{drape:'parted'}),
      hung(1.759,1.127,4.788,6.719,'slat',paper),utility(4.063,0.774,1.684,3.394,paper),
      hung(3.917,0.819,4.812,6.693,'curtain',paper),
    ],37504,[5.297]);
    intake(3.188,0,0.746,0.737,0.343,zinc);
    meter(4.857,0,1.599);
  });
  B(0,13.785,0.073,0.876,13.913,eave,ox);
  B(12.667,13.821,0.073,12.947,13.914,eave,side);
  B(0.811,13.73,7.284,12.693,13.919,7.617,side);
  turn(6.427,19.33,2,()=>{
    serviceWall(0,5.616,7.451,celtic,[
      hung(0.964,1.082,4.532,6.362,'reed',navy),hung(2.936,0.944,4.649,6.426,'curtain',navy),
      rearDoor(4.567,1.073,navy),hung(4.568,0.891,4.623,6.399,null,navy),
      utility(2.933,0.951,1.327,3.128,navy),
    ],37705,[5.339]);
    meter(3.712,0,1.664);
  });
  turn(12.68,19.472,2,()=>{
    serviceWall(0,6.28,7.379,ox,[
      utility(0.837,0.795,1.419,3.066,paper),hung(0.873,0.851,4.582,6.299,'slat',paper),
      rearDoor(2.254,1.035,bistre),hung(2.237,0.864,4.481,6.351,'reed',paper),
      sash(4.72,1.952,4.665,1.534,2,paper,{drape:'parted'}),
    ],37505,[0.191]);
  });
  B(6.337,19.153,3.954,6.471,19.51,7.455,ox);
  turn(4.251,23.039,3,()=>{
    serviceWall(0,3.736,4.234,ox,[hung(1.323,1.315,1.541,3.568,'reed',teal)],37706,[0.182]);
    intake(2.74,0,0.547,0.613,0.371,lead);
  });
  turn(9.513,19.459,1,()=>{
    serviceWall(0,3.579,4.231,celtic,[utility(1.771,0.991,1.604,3.457,paper)],37506,[3.391]);
  });
  turn(9.513,23.04,2,()=>{
    serviceWall(0,5.262,4.229,common,[
      sash(1.449,1.947,1.431,1.817,2,paper,{drape:'parted'}),rearDoor(3.891,1.033,deep),
    ],37707,[0.181,5.055]);
    meter(4.748,0,1.386);
  });
  sheet(4.163,9.603,19.303,23.178,4.277,new M(0x94918a,0.0214),1.21,zincWhite);
  vent(8.116,20.608,4.276,0.513,0.092,zinc);
}
export function galleryPair() {
  filledPorch();
  whitePorch();
  porchTrim();
  gables();
  flankWalls();
  eastSlope();
  roofWalks();
  backRooms();
}

export function galleryYard() {
  for (const p of galleryGround) drive(...p);
  // The long yard north of the houses along Sussex is not part of this
  // enclosure. Terminate the two short fences at the camera-visible gates.
  woodFence(331.314,431.109,352.608,431.109,1.576);
  woodFence(352.609,431.109,357.651,431.109,1.681);
  woodFence(357.651,431.113,357.651,434.034,1.694);
  woodFence(357.65,435.842,357.65,438.495,1.694);
  B(352.296,431.216,0.055,357.603,432.39,0.127,new M(0x5e4838,0.0217));
  B(353.916,432.342,0.051,357.618,432.733,0.125,common);
  for(const [x,y,plant,a,w,h] of [
    [353.276,431.757,Yew,0.727,1.218,1.031],
    [354.879,431.803,Hosta,2.415,0.963,1.096],
    [355.864,431.719,Lily,1.775,0.824,0.983],
    [356.772,431.761,Box,0.246,0.973,1.217],
    [354.628,432.375,Lily,1.363,0.668,0.896],
    [356.239,432.394,Hosta,0.671,0.761,0.913],
  ])housesPlace(plant,new V(x,y,0.114),a,w,h);
  // Low stone planting bed against the white-columned veranda.
  B(328.753,435.27,0.074,330.426,435.339,0.264,ashlar);
  B(328.739,435.269,0.066,328.819,443.252,0.285,ashlar);
  B(328.752,443.194,0.074,330.459,443.247,0.269,ashlar);
}
