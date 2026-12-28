// 29 Sussex Avenue. HPS figures 8, 15, 18 and 20–23. The mint tower has
// lost its mansard. The second-floor bay is above the *right* verandah.
// A new turned rail replaced the painted one after the 2023 repair.
import { B,V,M,X,Y,Z,group,turn,red,stroke,line,quad,face,concrete } from '../../robarts/sussex-detail.js';
import { cut,entry,iron,zinc,sill,ivory,downlight,guard,sign,brass,intake } from '../../robarts/huron-detail.js';
import { houseWall as wall,segment,sash,directions,drip,treads,sideGuard,cellar,
  sheet,vent,pipe,hip,tar } from './fabric.js';
import { cream,hung,white,slate,stone } from './washington-parts.js';
import { chaine,carvedHead,cornice,glazing,weathered,wash,buff,black,timber,
  mansard,cheek } from './sussex-chaine.js';
import { stack } from './washington-roof.js';
import { drive } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const mint=red(0xacc0b2),paint=new M(0xb1c5bc,0.0218),pearl=new M(0xe2decb,0.0218);
const fresh=new M(0xbb8859,0.0218),fir=new M(0x876348,0.0218),blackDoor=new M(0x21201f,0.0218);
const freshWash=red(0xa36040),grout=new M(0xc3a17b,0.0214),joint=red(0x965239);
const stained=new M(0x6a6057,0.0214),metal=new M(0x393739,0.36),lid=new M(0x565359,0.0214);
const f=westPorches.sussex29,w=7.025,d=14.334,t=2.693,front=2.534;
const foot=5.151,high=8.382;
const stair=1.371;

function bare(x,y,z,n,m,join) {
  // Short runs of exposed brick visible in figures 15, 18 and 21.
  for(let i=0;i<n;i++) {
    const u=x+0.206*i;
    B(u,y-0.017,z,u+0.2,y+0.011,z+0.077,m);
    if(join)B(u+0.016,y-0.021,z-0.012,u+0.201,y+0.008,z,join);
  }
}
function tower(){
  const door=entry(stair,1.051,f.top,3.402,{trim:blackDoor,split:3.153,depth:0.218,wood:true});
  const upper=hung(1.359,1.062,5.641,7.431,'parted',pearl,{rise:0.119,arch:mint,split:6.561,depth:0.201});
  wall(0,t,0.079,8.976,mint,[door,upper],2901);
  turn(t,0,1,()=>wall(0,front+0.559,0.078,8.976,mint,[],2902));
  chaine(0,0,0.826,8.69,1,mint);
  chaine(t,0,0.826,8.69,-1,mint);
  carvedHead(upper,0,mint,pearl);
  glazing(upper,3,5,6.57,7.285,pearl);
  glazing(upper,1,2,5.693,6.555,pearl);
  for(const [x,z,n] of [[0.219,5.477,5],[0.514,5.398,3],[1.111,5.403,5],
      [1.711,5.321,2],[0.439,5.227,2],[0.661,5.147,1],[2.149,5.488,2],
      [2.077,5.806,2],[2.241,5.889,1],[0.317,6.122,1]])bare(x,0,z,n,joint,grout);
  bare(-0.027,-0.061,5.241,1,wash);
  bare(2.459,-0.056,5.804,1,wash);
  bare(2.419,-0.056,4.565,1,freshWash);
  B(0.129,-0.077,2.247,0.498,-0.024,2.486,iron);
  sign('29',0.312,-0.083,2.283,0.281,0.157,white);
  // Plain black leaf with two visible mail plates under the dark transom.
  B(0.901,0.107,f.top+0.056,1.84,0.133,3.17,blackDoor);
  for(const x of [1.213,1.59]){
    B(x-0.104,0.079,2.287,x+0.103,0.115,2.376,ivory);
    B(x-0.076,0.072,2.339,x+0.071,0.081,2.349,zinc);
    B(x-0.141,0.096,1.285,x+0.141,0.119,1.936,blackDoor);
  }
  line(1.792,0.116,2.027,1.792,0.013,2.027,0.048,brass,8);
  B(-0.085,-0.067,0.119,0.781,0.024,f.top-0.119,stained);
  B(1.939,-0.071,0.119,t+0.017,0.037,f.top-0.119,stained);
  cornice(0,t,0,8.912,timber,[0.248,2.437]);
  turn(0,2.803,3,()=>cornice(0,2.803,0,8.909,timber,[2.552]));
  turn(t,0,1,()=>cornice(0,2.803,0,8.908,timber,[0.241]));
  turn(t,2.803,2,()=>cornice(0,t,0,8.911,timber,[0.249]));
  B(0.135,2.781,high-0.046,t-0.03,2.866,8.886,mint);
  sheet(-0.287,t+0.285,-0.316,3.055,9.004,lid,0.789,metal);
  for(const [x,n] of [[0.127,2],[1.727,2]])bare(x,-0.37,8.823,n,fir);
}
function porch(){
  treads(f,iron,stained);
  for(const x of [0.171,2.486]){
    B(x-0.157,-0.99,0.093,x+0.158,-0.573,f.top,stained);
    B(x-0.186,-1.037,f.top-0.093,x+0.186,-0.537,f.top+0.045,sill);
    line(x,-0.771,f.top,x,-0.771,3.552,0.103,pearl,10,0.084);
    for(const [z,r] of [[f.top+0.044,0.147],[1.197,0.122],[3.409,0.113],[3.481,0.137]])
      line(x,-0.771,z,x,-0.771,z+0.053,r,cream,10);
    B(x-0.096,-0.101,2.719,x+0.094,0.018,3.428,pearl);
    line(x,-0.124,2.822,x,-0.433,3.343,0.089,pearl,7);
    line(x,-0.419,3.306,x,-0.829,3.487,0.085,pearl,7);
  }
  for(const x of [0.698,2.045])sideGuard(x,-0.907,0,f.top,iron,0.841);
  B(-0.189,-1.271,3.503,2.875,0.208,3.673,pearl);
  B(-0.245,-1.361,3.612,2.962,0.252,3.712,blackDoor);
  hip(-0.263,2.988,-1.399,0.084,3.697,4.667,0.682,2.123,-0.306,0.042,weathered,metal,metal,0.172);
  downlight(1.376,-0.676,3.494,2.64,3.2);
  drive(0.701,-8.568,2.076,-2.277,0.188,1);
  // The projecting platform is on open joists. The dark undercroft and
  // diagonally pierced lattice are both visible at street height.
  B(2.711,-0.471,f.top-0.151,w,front,f.top,fir);
  for(const x of [2.81,4.845,6.832]){
    B(x-0.069,-0.284,0.098,x+0.071,-0.144,0.932,timber);
    B(x-0.055,-0.296,0.784,x+0.057,2.493,0.878,fir);
  }
  for(let i=0;i<23;i++) {
    const y=-0.47+0.131*i;
    B(2.709,y,f.top,w,y+0.123,f.top+0.022,fresh);
  }
  for(const x of [3.069,6.644]){
    line(x,-0.251,1.038,x,-0.251,3.512,0.136,white,11,0.112);
    for(const [z,r] of [[1.027,0.166],[1.104,0.148],[3.374,0.143],[3.462,0.174]])
      line(x,-0.251,z,x,-0.251,z+0.081,r,pearl,9);
    B(x-0.181,-0.419,3.523,x+0.183,-0.074,3.639,cream);
    const k=x<4 ? 1 : -1;
    const a=x+k*1.068;
    B(Math.min(x,a),-0.296,0.786,Math.max(x,a),-0.222,0.869,timber);
    B(Math.min(x,a),-0.296,0.131,Math.max(x,a),-0.222,0.191,timber);
    B(a-0.034,-0.301,0.136,a+0.029,-0.236,0.79,timber);
    B(x-0.036,-0.301,0.136,x+0.036,-0.236,0.79,timber);
    for(let i=-3;i<=6;i++) {
      const u=0.049+i*0.164;
      const l=Math.max(0,u),r=Math.min(1.068,u+0.531);
      stroke(x+k*l,-0.282,0.178+(l-u)*1.167,x+k*r,0.178+(r-u)*1.167,0.039,timber,0.032);
      stroke(x+k*l,-0.316,0.798-(l-u)*1.167,x+k*r,0.798-(r-u)*1.167,0.039,timber,0.032);
    }
  }
  B(3.123,-0.322,1.219,6.563,-0.191,1.339,fresh);
  B(3.123,-0.337,1.997,6.563,-0.167,2.068,fresh);
  for(let j=0;j<19;j++) {
    const u=3.206+j*0.183;
    B(u-0.052,-0.306,1.302,u+0.051,-0.202,1.473,fresh);
    B(u-0.044,-0.305,1.814,u+0.048,-0.206,2.016,fresh);
    line(u,-0.254,1.465,u,-0.254,1.598,0.063,fresh,6,0.032);
    line(u,-0.254,1.596,u,-0.254,1.783,0.032,fresh,6,0.051);
    line(u,-0.254,1.782,u,-0.254,1.829,0.062,fresh,6);
  }
  sideGuard(6.682,-0.255,front,1.025,fresh,0.963);
  B(t-0.041,-0.491,3.567,w+0.117,front,3.869,cream);
  B(t+0.137,-0.513,3.556,t+0.261,front,3.803,pearl);
  for(const x of [4.025,5.019,6.009])B(x,-0.423,3.515,x+0.114,front,3.571,pearl);
  for(const [a,b,c] of [[0.041,0.687,3.347],[0.073,0.529,3.262],[0.262,0.524,3.171],
      [0.176,0.618,3.083],[0.089,0.397,2.997],[0.073,0.353,2.914],[0.003,0.174,2.827]])
    B(t+0.002,front-b,c,t+0.021,front-a,c+0.078,joint);
  B(t-0.051,-0.539,3.821,w+0.161,front,3.917,pearl);
  for(let i=0;i<32;i++)B(2.763+0.143*i,-0.589,3.748,2.824+0.143*i,-0.454,3.85,pearl);
  B(3.021,-0.508,3.626,3.932,-0.493,3.674,fir);
  B(3.643,-0.508,3.678,4.201,-0.491,3.735,fir);
  hip(t-0.084,w+0.249,-0.681,front+0.069,3.973,4.307,t+0.49,w-0.49,0.147,front-0.328,slate,metal,metal,0.18);
  B(t-0.091,-0.713,3.903,w+0.248,0.075,3.976,metal);
  downlight(4.493,1.32,3.557,3.31,3.21);
}
function upperBay(){
  // The two angled lights project across the gap in the north slate.
  const p=[[3.558,front-0.231],[3.558,1.717],[4.254,1.003],[5.439,1.003],[6.141,1.744],[6.141,front-0.231]];
  const cold=new M(0x8a9e91,0.0218);
  for(let j=1;j<p.length;j++)segment(...p[j-1],...p[j],s=>{
    const isWindow=j!==1&&j!==5;
    const light=hung(s/2,s-0.243,5.183,7.299,j===3?'slat':'parted',cream,{split:6.248,depth:0.096,room:1.107});
    wall(0,s,4.294,7.654,paint,isWindow?[light]:[],2930+j);
    if(isWindow){
      glazing(light,3,5,6.268,7.294,pearl);
      glazing(light,1,2,5.246,6.26,pearl);
      B(0.054,-0.083,4.432,s-0.041,0.012,4.957,cold);
      B(0.126,-0.099,4.511,s-0.113,-0.071,4.889,paint);
      B(0.043,-0.039,5.054,s-0.052,0.143,5.193,pearl);
    }
    for(const x of [0.017,s-0.017])B(x-0.049,-0.074,4.364,x+0.043,0.098,7.591,paint);
    B(-0.065,-0.137,7.469,s+0.073,0.013,7.629,cold);
    B(-0.112,-0.179,7.601,s+0.116,0.116,7.763,metal);
    B(-0.084,-0.151,4.301,s+0.087,0.118,4.398,paint);
  });
  const low=p.map(([x,y])=>new V(x,y,7.753));
  const a=new V(3.561,front+0.499,high),b=new V(6.14,front+0.499,high);
  const c=new V(4.819,2.504,8.077);
  for(let i=0;i<low.length-1;i++)quad(low[i],low[i+1],c,c,metal);
  quad(low[0],c,a,a,metal);quad(c,low[5],b,b,metal);quad(a,c,b,b,metal);
  for(const u of [3.559,6.141]){
    const z=5.13;
    const outer=new V(u,2.254,z);
    const q=new V(u,front+0.528,high),v=new V(u,1.706,7.77);
    if(u<4)quad(outer,v,q,q,paint);else quad(outer,q,v,v,paint);
  }
}
function northWing(){
  turn(0,front,0,()=>{
    const lights=[4.101,5.614].map(v=>hung(v,1.157,1.237,3.466,'reed',cream,{split:2.85}));
    wall(t,w,0.092,foot,mint,lights,2917);
    for(const light of lights)glazing(light,2,3,2.846,3.449,pearl);
    for(const [z,n] of [[2.709,2],[2.794,3],[2.876,4],[2.958,4],[3.044,3],
        [3.122,3],[3.204,4],[3.287,3],[3.376,2],[3.469,1]])bare(t+0.041,0,z,n,joint);
    chaine(w,0,1.053,3.684,-1,buff);
    cornice(t+0.101,w-0.129,0,foot+0.002,timber,[3.063,6.657]);
    mansard(t,w,foot,high,weathered,false,true,[[3.558,6.141]]);
  });
  upperBay();
  pipe(2.812,-0.358,0.241,3.957,black,0.061);
}
function returns(){
  // Solid, stepped parapet facing the lane. Peeling red wash reveals the
  // yellow brick only in the protected returns near grade.
  turn(0,d,3,()=>{
    wall(0,d-0.039,0.077,8.592,wash,[
      hung(4.337,1.059,5.416,7.327,'curtain',pearl,{rise:0.084}),
      hung(8.679,1.088,5.465,7.253,'reed',pearl,{rise:0.106}),
      hung(11.153,1.074,5.362,7.396,'slat',pearl,{rise:0.096}),
      utilityDoor(),
    ],2950);
    drip(0,d-0.063,0,0.614,0.042,0.103,joint);
    B(-0.075,-0.078,8.543,d-1.404,0.263,8.673,freshWash);
    B(-0.091,-0.094,8.644,d-1.386,0.281,8.724,metal);
    for(const a of [4.337,8.679,11.153])B(a-0.628,-0.106,5.263,a+0.627,0.154,5.392,grout);
    for(const [u,z,n] of [[0.406,0.777,6],[6.726,1.149,3],[6.824,1.231,2],[9.211,2.326,2],
      [11.722,2.857,3],[11.784,2.941,5],[11.933,3.031,4],[12.76,3.119,2],
      [10.928,0.773,5],[10.802,0.692,7]])bare(u,0,z,n,buff);
    pipe(0.288,0,0.306,8.587,metal,0.054);
    line(0.282,-0.149,1.118,12.23,-0.149,1.149,0.023,black,5);
    intake(2.686,0,1.142,0.335,0.203);
    B(d-1.009,-0.018,0.682,d-0.029,0.017,8.624,mint);
    B(d-2.061,-0.021,8.562,d-0.052,0.203,8.907,mint);
    B(0.005,-0.039,0.144,d-0.437,0.091,0.629,stained);
  });
  B(0.011,d-0.637,foot-0.041,0.141,d+0.214,8.597,wash);
  turn(w,front,1,()=>{
    const len=d-front;
    wall(0,len,0.079,foot,buff,[
      hung(2.244,0.874,1.814,3.471,'curtain',pearl),
      hung(6.991,0.899,1.712,3.461,'reed',pearl),
      cellar(2.264,0.776),cellar(7.021,0.749),
    ],2951);
    mansard(0,len,foot,high,weathered,true,true);
    pipe(len-0.347,0,0.213,foot,iron);
  });
}
function utilityDoor(){
  // High utility cupboard in the otherwise walled lower side, figure 20.
  return cut(11.215,1.091,2.361,3.243,{trim:pearl,drape:'closed',split:0,depth:0.172});
}
function south(){
  turn(w,d,2,()=>{
    const first=hung(1.761,1.833,1.367,3.929,'parted',pearl,{split:3.374,count:2});
    const centre=hung(4.018,1.198,2.082,3.937,'slat',white,{split:3.362});
    const top=entry(5.871,1.087,1.367,3.847,{wood:true,split:3.539,trim:white});
    wall(0,3.119,0.072,foot,wash,[first],2961);
    wall(3.119,6.658,0.081,1.301,joint,[],2962);
    wall(3.119,6.658,1.301,4.125,red(0xdbd7c9),[centre,top],2963);
    wall(3.119,6.658,4.125,foot,wash,[],2964);
    wall(6.658,w,0.072,foot,wash,[],2965);
    for(const [a,b] of [[0.729,2.781],[3.174,6.534]]){
      B(a,-0.063,1.251,b,0.061,1.376,sill);
      B(a,-0.052,3.931,b,0.047,4.091,grout);
    }
    glazing(first,5,8,1.413,3.351,white);
    glazing(first,1,8,3.372,3.918,white);
    glazing(centre,1,4,3.381,3.912,white);
    glazing(top,2,2,2.879,3.511,white);
    B(5.382,0.047,1.454,6.357,0.102,2.878,white);
    B(5.518,0.029,1.607,6.219,0.063,2.716,cream);
    B(3.837,0.114,2.08,4.194,0.177,3.569,stained);
    stroke(3.491,0.098,3.116,4.589,2.715,0.059,fir,0.065);
    for(const [u,q] of [[1.736,1.172],[4.022,0.998]]){
      B(u-q*0.5,-0.084,0.165,u+q*0.5,0.047,1.016,u<3?timber:pearl);
      B(u-q*0.5-0.051,-0.106,1.016,u+q*0.5+0.072,0.018,1.145,stained);
      for(let j=0;j<6;j++)B(u-q*0.454+j*q*0.157,-0.103,0.189,u-q*0.333+j*q*0.157,-0.051,0.94,u<3?fir:white);
    }
    for(const [x,z,n] of [[0.785,4.423,5],[1.729,4.329,9],[2.986,4.245,7],[3.26,4.158,5],
        [3.214,1.182,3],[5.326,4.386,3],[0.186,1.141,4]])bare(x,0,z,n,joint,grout);
    const a=hung(1.698,1.044,5.32,7.436,'parted',pearl,{grid:2});
    const b=hung(5.635,1.081,5.206,7.41,'closed',cream,{split:0});
    mansard(0,w,foot,high,weathered,true,false,[[0.934,2.5],[4.876,6.449]]);
    cheek(0.934,2.5,-0.126,foot,high,freshWash,a,2982);
    cheek(4.876,6.449,-0.126,foot,high,wash,b,2983);
    B(5.123,0.015,5.24,5.58,0.061,7.39,stained);
    B(5.584,0.014,5.23,6.153,0.042,7.409,stained);
    B(2.763,0.313,6.723,3.382,0.391,8.299,metal);
    for(let i=0;i<13;i++)B(2.746,0.291,6.757+0.108*i,3.406,0.358,6.791+0.108*i,zinc);
    pipe(6.597,0,0.324,8.262,metal,0.048);
    line(6.613,-0.092,4.327,5.299,-0.092,4.492,0.019,metal);
  });
}
function roof(){
  sheet(0.027,w-0.463,front+0.501,d-0.488,high,lid,1.202,metal);
  B(0.094,front+0.402,high-0.063,4.583,8.179,high+0.037,stained);
  B(0.327,8.142,high-0.039,w-0.511,8.249,high+0.079,black);
  B(0.071,front+0.394,high,0.313,d-0.103,8.573,wash);
  stack(5.923,6.758,8.206,9.317,wash,0.497,0.833,stained);
  vent(4.244,7.872,high+0.037,0.473,0.121,zinc);
  vent(4.951,11.913,high,0.307,0.087,metal);
}
export function sussexTwentyNine(){
  group('苏塞克斯大街二十九号 · 29 Sussex Avenue');
  turn(f.x,f.y,2,()=>{
    tower();
    porch();
    northWing();
    returns();
    south();
    roof();
  });
}
