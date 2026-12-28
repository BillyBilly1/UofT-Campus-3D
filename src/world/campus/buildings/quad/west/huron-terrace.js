// Huron Street 400. The upper and ground-floor units share a deep
// fanlight, visible in the Huron recording at 538.3 s. The city's 2010
// application 10 226245 BLD describes BOTH rear decks. Their outlines
// survive on opposite sides of the back wing in the leaf-off imagery.
import { B,V,M,X,Y,Z,turn,quad,face,line,stroke,red,arch,chimney } from '../../robarts/sussex-detail.js';
import { cut,entry,sign,brass,zinc,downlight,guard,intake } from '../../robarts/huron-detail.js';
import { houseWall as wall,sash,drip,meter,cellar,wedge,directions,ashlar,sheet,
  vent,grey,tar,cedar,jack,sideGuard } from './fabric.js';
import { hung,utility,serviceWall,flankGable,valleyRoof } from './washington-parts.js';
import { drive, woodFence } from './washington-lane.js';
import { glassCap } from './washington-roof.js';

const plum=red(0x773a31),stone=red(0x793c32),warm=red(0x804132),clay=red(0x924a3d);
const brown=red(0x693932),kitchen=red(0x825042),dark=new M(0x2a282b,0.0218);
const enamel=new M(0x293035,0.294);
const oak=new M(0x74412e,0.0218),wood=new M(0x565659,0.0218),brassDark=new M(0x76563b,0.311);
const pewter=new M(0x8c8075,0.0216),dust=new M(0x69584b,0.0217);
const shade=new M(0xcdc8b8,0.196),steel=new M(0x8c8f93,0.287);
const rim=new M(0xa09a91,0.0214),plank=new M(0x996643,0.0218);
const eave=8.006,crown=11.946;
const ironBar=(x,z,u,h,r=0.011,m=enamel,y=0.09)=>stroke(x,y,z,u,h,2*r,m,0.019);

// The central amber medallion and the three smaller oculi to either
// side come from UFH's close-up (HS-banner-window). The long axis and
// the two pairs of rails follow the 538.3-second view at this address.
function leadedFan() {
  const x=4.471,z=3.879;
  const lead=new M(0x433f40,0.346);
  const amethyst=new M(0x866d94,-1.157),sapphire=new M(0x486780,-1.157);
  const celadon=new M(0x648c79,-1.157),clear=new M(0x999fab,-1.157);
  const honey=new M(0xe2bd84,-1.227),rose=new M(0xaa7d70,-1.135);
  const rim=(u,t,r,m,n)=>{
    const point=i=>new V(x+u+r*Math.cos(i*2*Math.PI/n),0.229,z+t+r*Math.sin(i*2*Math.PI/n));
    const c=new V(x+u,0.229,z+t);
    for(let i=0;i<n;i++){
      const a=point(i),b=point(i+1);
      if(m)quad(c,a,b,b,m);
      stroke(a.x,0.144,a.z,b.x,b.z,0.009,lead);
    }
  };
  rim(0,0.309,0.188,honey,28);
  rim(0,0.309,0.219,null,28);
  for(const k of directions) {
    const strip=(...poly)=>{
      let a=poly[0];
      for(const b of poly.slice(1)) {
        stroke(x+k*a[0],0.143,z+a[1],x+k*b[0],z+b[1],0.008,lead);
        a=b;
      }
    };
    const gem=(m,...points)=>{
      strip(...points,points[0]);
      const q=points.map(([u,v])=>new V(x+k*u,0.225,z+v));
      quad(...(k>0?q:q.reverse()),m);
    };
    rim(k*0.329,0.412,0.06,clear,12);
    rim(k*0.559,0.184,0.057,k>0?rose:sapphire,12);
    rim(k*0.917,0.204,0.073,new M(0x574962,-1.117),14);
    // Straight cames around the two inner lights. The lower band
    // alternates a kite, a bullseye and the blue-white rhombus.
    gem(clear,[0.236,0.266],[0.329,0.174],[0.432,0.263],[0.337,0.352]);
    gem(amethyst,[0.412,0.428],[0.485,0.329],[0.579,0.46],[0.497,0.502]);
    gem(celadon,[0.598,0.235],[0.677,0.253],[0.751,0.389],[0.674,0.392]);
    gem(clear,[0.685,0.136],[0.788,0.047],[0.866,0.143],[0.789,0.225]);
    gem(amethyst,[0.789,0.225],[0.866,0.143],[0.875,0.264],[0.773,0.371]);
    gem(k>0?celadon:sapphire,[0.866,0.143],[0.896,0.049],[1.008,0.063],[0.975,0.159]);
    strip([0.127,0.479],[0.159,0.554]);
    strip([0.115,0.122],[0.225,0.057],[0.273,0.057],[0.329,0.174],[0.361,0.049]);
    strip([0.214,0.271],[0.236,0.266],[0.274,0.396],[0.208,0.483],[0.225,0.561]);
    strip([0.329,0.473],[0.336,0.538]);
    strip([0.383,0.436],[0.412,0.428],[0.427,0.511]);
    strip([0.432,0.263],[0.485,0.329],[0.544,0.239]);
    strip([0.44,0.053],[0.506,0.151]);
    strip([0.601,0.14],[0.654,0.044]);
    strip([0.606,0.211],[0.685,0.136]);
    strip([0.677,0.253],[0.789,0.225]);
    strip([0.579,0.46],[0.674,0.392],[0.699,0.452]);
    strip([0.773,0.371],[0.751,0.389]);
    strip([0.91,0.275],[0.906,0.341]);
    strip([1.003,0.266],[0.975,0.241]);
    strip([1.075,0.058],[0.985,0.186]);
    const p=(j,r,h)=>[r*Math.sin(j*Math.PI/36),h*Math.cos(j*Math.PI/36)];
    for(let j=0;j<18;j++){
      strip(p(j,1.105,0.563),p(j+1,1.105,0.563));
      strip(p(j,1.128,0.599),p(j+1,1.128,0.599));
      strip(p(j,1.105,0.563),p(j,1.128,0.599));
      if(j%3===1){
        const v=[p(j,1.105,0.563),p(j+1,1.105,0.563),p(j+1,1.128,0.599),p(j,1.128,0.599)];
        gem(j%2?rose:amethyst,...v);
      }
    }
    for(let i=0;i<8;i++){
      const u=x+k*(0.076+i*0.137);
      B(u-0.005,0.141,z+0.001,u+0.005,0.159,z+0.051,lead);
    }
    // Moulded head blocks above the paired mullions.
    const u=x+0.691*k;
    for(const [t,r,d] of [[3.768,0.071,0.053],[3.823,0.064,0.071],[3.871,0.078,0.092]])
      B(u-r,-d,t,u+r,0.125,t+0.052,dark);
    line(u-0.051,0.018,3.702,u+0.053,0.018,3.702,0.076,dark,8);
    B(u-0.073,-0.035,3.626,u+0.075,0.062,3.666,dark);
  }
  B(3.347,0.132,3.919,5.591,0.164,3.931,lead);
  arch(x,0.061,3.865,1.136,0.616,0.067,0.134,dark,false,26,dark);
  arch(x,0.029,3.865,1.144,0.639,0.025,0.081,wood,false,26);
  B(3.301,0.037,3.836,5.644,0.116,3.881,wood);
  B(3.287,0.016,3.853,5.652,0.092,3.887,dark);
}
function archivolt(x,r,z,h,door) {
  const voussoirs=new M(0x783a31,0.0214);
  arch(x,-0.047,z,r+0.034,h+0.044,0.221,0.072,voussoirs,false,28,voussoirs);
  arch(x,-0.071,z,r+0.212,h+0.224,0.031,0.044,new M(0x65352e,0.0214),false,26);
  arch(x,-0.054,z,r+0.266,h+0.271,0.041,0.085,warm,false,26);
  const n=door?33:39;
  const pt=(j,gap=0)=>new V(x+(r+gap)*Math.cos(Math.PI*j/n),-0.054,z+(h+gap)*Math.sin(Math.PI*j/n));
  for(let i=1;i<n;i++) {
    if(Math.abs(i-n/2)<1.7)continue;
    quad(pt(i,0.053),pt(i,0.208),pt(i+0.058,0.208),pt(i+0.058,0.053),pewter);
  }
  wedge(x,-0.099,z+h-0.039,0.074,0.122,0.336,ashlar,0.152);
  for(const k of directions) {
    const u=x+k*(r+0.118);
    B(u-0.128,-0.065,z-0.114,u+0.128,0.072,z-0.036,brown);
    B(u-0.153,-0.097,z-0.041,u+0.152,0.031,z+0.021,warm);
  }
}
function frontHall() {
  const hall=entry(1.714,1.938,1.078,3.867,{count:2,trim:dark,depth:0.392,split:3.221,
    wood:true,rise:0.744,backed:false});
  const light=cut(4.471,2.425,1.639,3.862,{rise:0.704,trim:dark,split:0,depth:0.192,backed:false});
  wall(0,6.498,-0.101,4.988,stone,[hall,light],4009);
  // Sidelights are narrower than the uninterrupted centre pane.
  for(const k of directions) {
    const x=4.471+k*0.691;
    B(x-0.044,0.067,1.642,x+0.046,0.232,3.867,enamel);
    B(x-0.033,0.027,1.668,x+0.034,0.111,3.836,dark);
    B(x-0.059,0.018,3.753,x+0.062,0.126,3.838,dark);
    const a=k<0?3.285:5.193,b=k<0?3.733:5.637;
    B(a,0.124,2.588,b,0.223,2.653,enamel);
    B(a+0.011,0.304,2.67,b-0.012,0.329,3.796,shade);
    B(a+0.023,0.285,1.704,b-0.034,0.311,2.563,wood);
  }
  B(3.826,0.344,1.665,5.113,0.357,3.764,new M(0xb3b4ac,0.17));
  B(3.822,0.324,1.711,5.116,0.347,1.743,pewter);
  B(3.241,0.111,3.813,5.692,0.231,3.879,enamel);
  B(3.183,-0.149,1.529,5.758,0.211,1.636,pewter);
  B(3.201,-0.136,1.495,5.743,0.026,1.546,brown);
  B(3.17,1.886,1.201,5.831,1.978,4.751,rim);
  B(3.12,0.233,1.183,5.781,1.937,1.275,oak);
  B(3.119,0.212,4.706,5.834,1.954,4.786,shade);
  for(const x of [3.163,5.804])B(x-0.045,0.197,1.204,x+0.048,1.915,4.768,ashlar);
  leadedFan();
  archivolt(1.714,0.969,3.867,0.744,true);
  archivolt(4.471,1.2125,3.862,0.704,false);
  // Enclosed landing with illuminated inner door. Central dark wood
  // column and paired brass letter slots are visible below the transom.
  B(0.655,0.399,0.986,2.835,2.219,1.071,plank);
  B(0.659,2.211,1.063,2.846,2.312,4.853,rim);
  B(0.654,0.414,4.806,2.84,2.267,4.869,shade);
  for(const x of [0.666,2.811])B(x-0.048,0.411,1.054,x+0.053,2.278,4.859,rim);
  for(const [x,m] of [[1.251,oak],[2.143,wood]]) {
    B(x-0.415,2.148,1.058,x+0.434,2.263,3.401,m);
    for(const z of [1.306,2.223])B(x-0.294,2.096,z,x+0.271,2.177,z+0.718,dark);
    B(x-0.165,0.301,1.812,x+0.151,0.349,1.881,brassDark);
    B(x-0.136,0.293,1.829,x+0.126,0.312,1.863,brass);
  }
  B(0.78,0.334,3.799,2.652,0.438,3.881,dark);
  B(0.786,0.309,3.78,2.659,0.429,3.821,enamel);
  B(0.773,0.439,3.241,1.663,0.459,3.78,new M(0xf0ac65,2.534));
  B(1.741,0.589,3.278,2.63,0.613,3.777,wood);
  for(const a of [0.497,1.573,2.633])
    ironBar(1.714,3.871,1.714+0.892*Math.cos(a),3.867+0.676*Math.sin(a),0.017,dark,0.311);
  line(1.732,0.771,4.83,1.732,0.771,4.292,0.018,brassDark,7);
  line(1.732,0.771,4.286,1.732,0.771,4.122,0.114,new M(0xfec56c,2.78),9,0.064);
  downlight(1.694,0.966,4.784,2.998,3.672);
  sign('400',1.251,0.298,3.372,0.372,0.196,enamel);
  for(const [a,b] of [[0,0.742],[2.683,3.251],[5.695,6.493]]) {
    drip(a,b,0,3.703,0.062,0.068,brown);
    drip(a,b,0,3.786,0.052,0.044,plum);
  }
  B(2.723,-0.039,-0.085,6.497,0.147,1.186,pewter);
  B(2.688,-0.091,1.121,6.497,0.148,1.222,rim);
  for(let i=0;i<4;i++)drip(2.738,6.497,0,1.222+i*0.068,0.068,0.052,i%2?brown:stone);
}

function upperBay() {
  const pair=sash(1.707,1.563,5.329,2.162,2,dark,{split:6.384,drape:'reed'});
  const trio=sash(4.473,2.412,5.214,2.243,3,dark,{split:6.331,drape:'parted'});
  wall(0,6.499,4.987,eave,plum,[pair,trio],4011);
  B(0.002,-0.202,4.889,6.498,0.181,4.981,dark);
  B(-0.028,-0.271,4.961,6.527,0.158,5.036,enamel);
  for(let i=0;i<51;i++) {
    const u=0.026+i*0.127;
    B(u,-0.231,4.831,u+0.063,-0.056,4.894,dark);
  }
  B(0.524,-0.375,4.938,2.845,0.072,5.047,dark);
  B(0.489,-0.414,5.027,2.889,0.041,5.066,wood);
  for(let i=0;i<17;i++) {
    const u=0.598+i*0.138;
    B(u-0.025,-0.328,5.063,u+0.025,-0.265,6.093,wood);
  }
  for(const x of [0.59,2.816])B(x-0.049,-0.352,5.027,x+0.049,0.034,6.113,dark);
  B(0.523,-0.351,6.078,2.878,-0.243,6.143,dark);
  for(const [x,w] of [[1.709,1.563],[4.475,2.412]]) {
    jack(x,0,7.511,w,plum,null,0.246);
    for(const i of directions) {
      const a=x+i*(w/2+0.021);
      B(a-0.062,-0.083,5.017,a+0.059,0.112,7.627,dark);
      B(a-0.032,-0.116,5.124,a+0.041,-0.057,7.515,wood);
    }
    B(x-w/2-0.027,-0.096,7.474,x+w/2+0.033,0.052,7.568,dark);
  }
  B(3.219,0.465,5.214,4.019,0.492,7.423,new M(0xdf9c64,1.967));
  for(const x of [0.36,2.914,6.184])
    for(let i=0;i<5;i++)B(x-0.07-i*0.021,-0.053-i*0.028,4.552+i*0.069,x+0.067+i*0.019,0.058,4.625+i*0.069,i%2?plum:brown);
  B(0,-0.064,7.876,6.49,0.054,7.942,warm);
  for(let i=0;i<30;i++)B(0.023+i*0.216,-0.078,7.739,0.138+i*0.216,0.074,7.873,brown);
}

function sides() {
  turn(0,10.567,3,()=>{
    serviceWall(0,10.567,eave,brown,[
      utility(1.472,0.809,1.704,3.261,dark),hung(1.467,0.814,5.001,6.914,'slat',dark),
      utility(3.557,0.763,1.712,3.289,dark),hung(3.557,0.781,5.023,6.912,'curtain',dark),
      hung(6.199,0.872,3.528,5.737,'reed',enamel),cellar(6.197,0.961),
    ],4012,[0.311]);
    meter(7.511,0,1.745);
    intake(8.671,0,0.944,0.63,0.349,steel);
    B(3.94,-0.088,0.043,4.632,0.08,eave,brown);
    drip(0,10.57,0,7.756,0.073,0.112,plum);
  });
  turn(6.493,0,1,()=>{
    serviceWall(0,10.568,eave,stone,[
      cellar(2.422,0.984),hung(2.428,0.97,1.477,3.667,'reed',dark),
      hung(4.66,1.022,5.313,7.148,'slat',dark),hung(6.537,0.877,2.731,4.382,null,dark),
      utility(8.87,0.844,1.711,3.431,dark),hung(8.869,0.836,5.144,7.164,'curtain',dark),
    ],4013,[0.414,10.362]);
    drip(0,10.574,0,7.748,0.074,0.125,plum);
  });
  turn(6.493,10.548,2,()=>{
    serviceWall(0,1.567,eave,plum,[hung(0.823,0.817,1.725,3.551,'reed',dark),
      hung(0.822,0.823,5.094,6.908,'slat',dark)],4020,[0.194]);
  });
}

function streetRoof() {
  const x=3.276,peak=11.336,p=4.73,end=10.571,front=0.037;
  const attic=sash(x,1.531,8.417,1.586,2,dark,{drape:'slat',split:9.308});
  valleyRoof(-0.137,6.652,front,p,null,eave,crown,grey,[
    [x,2.718,-0.051,peak,attic,stone,dark,null],
  ],40012,dark);
  for(const k of directions) {
    stroke(x+k*2.719,-0.287,eave+0.072,x,peak+0.094,0.061,zinc,0.151);
    stroke(x+k*2.148,-0.103,eave+0.042,x,peak-0.185,0.082,dark,0.093);
    for(const [d,h] of [[1.73,0.501],[1.354,1.061],[0.956,1.616]])
      B(x+d*k-0.03,-0.102,eave+0.062,x+d*k+0.029,-0.018,eave+h,dark);
  }
  B(0.626,-0.116,eave+0.027,5.933,0.023,eave+0.123,dark);
  B(x-0.043,-0.11,10.103,x+0.043,0.012,peak-0.184,dark);
  for(const [x,side] of [[0,3],[6.493,1]])turn(x,side===3?end:front,side,()=>{
    const dx=side===3?end-p:p-front;
    const light=side===3?hung(dx+0.923,0.817,8.449,10.017,'curtain',dark):
      hung(dx-0.184,1.072,8.536,10.46,'reed',dark);
    flankGable(0,dx,end-front,eave,crown,plum,dark,light,4080+side);
    for(const d of [-0.074,end+0.027]){
      stroke(d,-0.074,eave-0.091,dx,crown-0.079,0.159,dark,0.202);
      stroke(d,-0.139,eave+0.004,dx,crown+0.011,0.049,zinc,0.079);
    }
  });
  // Break the west pitch around the projection at the head of the roof
  // terrace. No slope runs across the terrace door or cheek window.
  const h=10.704,start=p+(crown-h)*(end-p)/(crown-eave);
  const point=(x,y)=>new V(x,y,crown-(y-p)*(crown-eave)/(end-p));
  const patch=(a,b,c,d)=>quad(point(a,c),point(b,c),point(b,d),point(a,d),grey);
  patch(-0.137,6.652,p,start);
  patch(-0.137,0.19,start,end);
  patch(3.507,6.652,start,end);
  for(const v of [0.178,3.518]) {
    const a=point(v,start),b=point(v,end),c=new V(v,end,h);
    if(v>2)quad(a,b,c,c,brown);
    else quad(a,c,b,b,brown);
    line(v,start,h+0.021,v,end,eave+0.038,0.046,zinc);
  }
  turn(3.513,end,2,()=>{
    wall(0,3.338,7.613,10.651,brown,[
      entry(1.053,1.028,7.879,10.241,{wood:true,trim:enamel,split:9.875,depth:0.185}),
      hung(2.539,0.814,8.674,10.193,'slat',dark),
    ],4007);
    B(0.33,-0.367,10.334,1.747,0.049,10.411,steel);
    downlight(1.078,-0.189,10.33,1.943,1.621);
  });
  sheet(0.074,3.641,start-0.069,end+0.091,h,tar,0.614,steel);
  B(0.145,end-0.058,10.611,3.591,end+0.161,10.729,enamel);
  B(3.473,end-0.098,7.5,4.972,end,7.963,kitchen);
  B(3.48,end-0.118,eave-0.191,6.572,end+0.148,eave+0.054,dark);
  line(3.48,end+0.123,eave,6.63,end+0.123,eave,0.067,zinc,6);
  chimney(0.641,6.303,9.027,11.314,plum);
  chimney(5.741,3.129,9.812,11.813,clay);
  glassCap(2.741,7.999,0.631,1.131,h);
}

// The terrace is roughly 4.3 m long and 2.85 m across. A dark parapet
// surrounds the rear roof and a second rail protects the raised floor.
function upperDeck() {
  const h=7.639;
  sheet(-0.093,5.042,10.51,16.816,h,tar,1.218,enamel);
  for(const x of [0.019,4.949]) {
    B(x-0.064,10.511,h-0.196,x+0.064,16.788,h+0.143,kitchen);
    B(x-0.091,10.51,h+0.136,x+0.091,16.827,h+0.195,steel);
  }
  B(0,16.613,h-0.109,5.005,16.777,h+0.145,kitchen);
  B(-0.062,16.597,h+0.123,5.046,16.846,h+0.187,zinc);
  const deck=7.878;
  for(const v of [0.361,1.34,2.251,3.007])B(v-0.041,10.582,7.621,v+0.041,15.014,7.834,cedar);
  for(let i=0;i<31;i++)B(0.219,10.536+i*0.144,7.824,3.219,10.673+i*0.144,deck,plank);
  for(const x of [0.296,3.157]) {
    sideGuard(x,10.618,14.965,deck,enamel,1.068);
    B(x-0.051,10.574,deck+1.056,x+0.051,15.021,deck+1.115,oak);
  }
  guard(0.269,3.177,14.976,deck,1.064,enamel,0.119);
  B(0.238,14.933,deck+1.059,3.189,15.026,deck+1.117,oak);
  // Slatted enclosure at west end, away from the door swing.
  for(const v of [0.56,1.284])B(v-0.041,14.221,deck-0.011,v+0.041,14.764,deck+0.45,wood);
  for(let i=0;i<5;i++)B(0.437,14.242+i*0.103,deck+0.443,1.381,14.337+i*0.103,deck+0.487,plank);
  vent(4.146,12.577,h,0.643,0.132,zinc);
  vent(4.414,13.611,h,0.504,0.084,zinc);
  vent(3.443,15.741,h,0.398,0.165,enamel);
}
function kitchenWing() {
  turn(4.929,10.546,1,()=>{
    serviceWall(0,6.167,7.626,kitchen,[
      cellar(1.416,0.949),hung(1.411,1.039,1.462,3.282,'slat',dark),
      hung(1.408,0.881,4.818,6.732,'reed',dark),hung(3.415,0.841,3.016,4.776,null,dark),
      utility(5.112,0.941,1.641,3.486,dark),hung(5.118,0.921,4.844,6.725,'parted',enamel),
    ],4014,[0.209,5.941]);
    intake(4.219,0,0.793,0.628,0.331,zinc);
    meter(2.568,0,1.799);
  });
  turn(0.01,16.713,3,()=>{
    serviceWall(0,6.177,7.577,plum,[
      utility(1.522,0.888,1.639,3.464,enamel),hung(1.521,0.895,4.817,6.875,null,dark),
      utility(3.391,0.773,1.659,3.316,dark),hung(3.396,0.823,4.843,6.798,'slat',dark),
      cellar(5.291,0.864),hung(5.286,0.877,3.104,4.984,'reed',dark),
    ],4015,[0.299]);
    intake(2.642,0,0.616,0.519,0.368,enamel);
    meter(4.423,0,1.638);
  });
  turn(4.931,16.714,2,()=>{
    const door=entry(3.495,1.066,0.806,3.302,{wood:true,trim:enamel,depth:0.167,split:2.965});
    serviceWall(0,4.916,7.527,kitchen,[
      sash(1.37,1.501,1.643,1.753,2,dark,{drape:'parted'}),door,
      hung(1.379,1.105,4.682,6.697,'slat',dark),
      hung(3.556,0.974,4.712,6.738,null,enamel),
    ],4016,[0.193,4.699]);
    meter(0.503,0,1.354);
    for(const x of [0.729,1.969,3.426])B(x-0.047,-0.097,0.058,x+0.047,0.011,0.739,dark);
    drip(0,4.918,0,3.962,0.091,0.087,brown);
    drip(0,4.918,0,4.059,0.074,0.065,stone);
  });
  upperDeck();
}
function porch() {
  const deck=0.806;
  // Rear elevation, local x increases to the south, toward Sussex.
  turn(4.931,16.714,2,()=>{
    for(const x of [0.311,1.47,2.459,3.573,4.62]) {
      B(x-0.076,-2.942,0.227,x+0.076,0,deck-0.064,cedar);
      for(const d of [-2.774,-1.041])B(x-0.083,d-0.082,0.072,x+0.084,d+0.084,deck-0.053,wood);
    }
    for(let i=0;i<20;i++)B(0.147,-2.963+i*0.147,deck-0.066,4.794,-2.825+i*0.147,deck,plank);
    B(0.132,-3.002,0.317,4.821,-2.921,deck-0.013,wood);
    for(const [x,u] of [[0.176,2.813],[4.103,4.798]])guard(x,u,-2.927,deck,0.957,wood,0.122);
    for(const x of [0.211,4.756])sideGuard(x,-2.954,0,deck,wood,0.962);
    for(let i=0;i<4;i++) {
      const d=-4.139+i*0.293;
      const h=0.142+0.166*(i+1);
      B(2.786,d,0.121,4.139,d+0.294,h-0.046,wood);
      B(2.762,d-0.018,h-0.047,4.163,d+0.297,h,plank);
    }
    for(const x of [2.799,4.118]) {
      B(x-0.047,-4.119,0.259,x+0.047,-4.026,1.186,wood);
      B(x-0.046,-3.008,0.241,x+0.051,-2.906,1.776,wood);
      line(x,-4.127,1.174,x,-2.908,1.764,0.042,oak,5);
    }
  });
}
export function terraceStreet() {
  frontHall();
  upperBay();
  sides();
  streetRoof();
  kitchenWing();
  porch();
}

export function terraceGround() {
  // Front pavers. The timber edge stops beside the stairs rather than
  // crossing the foot of the walk. Two empty cycle stands hold the row
  // of parked bicycles in the original 538-second Huron frame.
  B(-1.39,-4.416,0.08,6.428,-0.062,0.174,new M(0x998077,0.0213));
  const grout=new M(0x74665c,0.0214);
  for(let i=0;i<34;i++) {
    const u=-1.364+i*0.229;
    face(new V(u,-4.397,0.178),X.scale(0.009),Y.scale(4.294),grout);
    for(let j=0;j<10;j++) {
      const v=-4.221+j*0.411+(i%2)*0.207;
      face(new V(u,v,0.178),X.scale(0.225),Y.scale(0.01),grout);
    }
  }
  for(const [a,b] of [[-1.305,0.779],[2.665,6.382]])B(a,-4.463,0.124,b,-4.353,0.221,wood);
  B(2.653,-5.181,0.061,6.414,-4.319,0.137,dust);
  for(const x of [3.769,5.532]) {
    line(x,-4.755,0.136,x,-4.755,1.076,0.033,steel,8);
    for(let i=0;i<14;i++) {
      const p=j=>[x+0.227*Math.cos(j*Math.PI/7),-4.761,0.734+0.227*Math.sin(j*Math.PI/7)];
      line(...p(i),...p(i+1),0.019,steel,5);
    }
  }
  // The alley-facing terrace steps are independent of the parking apron
  // (partly shaded by the adjacent yard's mature tree in summer).
  B(0.041,16.681,0.059,4.879,19.774,0.125,dust);
  drive(0.026,19.71,4.445,33.083,0.142,0);
  drive(4.454,19.68,7.218,19.871,0.133,0);
  drive(4.907,10.526,7.289,19.747,0.136,3);
  drive(6.502,0.276,7.211,10.701,0.117,3);
  woodFence(-0.009,17.381,-0.009,24.714,1.694);
  B(-0.074,16.791,0.06,0.177,19.718,0.126,dust);
  B(3.602,17.171,0.802,4.511,17.833,0.882,oak);
  B(3.602,17.224,0.882,4.511,17.821,1.128,cedar);
  for(let i=0;i<7;i++)B(3.612+i*0.129,17.159,1.123,3.729+i*0.129,17.889,1.166,plank);
}
