// 39 & 41 Sussex, 2016 HPS Figure 24 and 2024 HPS Figure 29.
// Two three-sided bays of different brickwork, together framing a pair
// of low front doors. The side ridges fold around a rectangular membrane.
import { B,V,M,X,Y,Z,group,turn,face,line,quad,stroke,arch,red } from '../../robarts/sussex-detail.js';
import { cut,entry,sill,iron,zinc,ivory,guard,sign,downlight,intake,brass } from '../../robarts/huron-detail.js';
import { houseWall as wall,directions,segment,drip,pipe,cellar,sheet,vent,meter,tar } from './fabric.js';
import { white,hung,utility,valleyRoof,serviceWall,rain } from './washington-parts.js';
import { archRing,boxCooler } from './sussex-leads.js';
import { stack } from './washington-roof.js';
import { drive,woodFence } from './washington-lane.js';
import { roofSlate } from '../../../../../engine/materials/masonry.js';

const width=11.674,depth=14.018,y=1.354,h=7.292,peak=10.818,ridge=6.161;
const brick=red(0x964a36),east=red(0x854736),washed=red(0x9d3830),west=red(0x8e4836);
const joint=new M(0x623d31,0.208),recess=red(0x673122),wine=red(0x8f372a),rust=red(0xa44831);
const door=new M(0x242023,0.0218),plum=new M(0x442d2d,0.0218),wash=new M(0x563330,0.0218);
const brown=new M(0x7f3930,0.0218),ochre=new M(0x993c29,0.0218),clay=new M(0xbc6750,0.0218);
const metal=new M(0x614441,0.319),edge=new M(0x9c4e3f,0.327),lead=new M(0x605353,0.318);
const ash=new M(0xa79b87,0.0216),slate=new M(0x65544d,roofSlate),membrane=new M(0xc2bbb2,0.0214);
const auburn=new M(0x512f2b,0.0218),grey=new M(0x868582,0.0218),light=new M(0xe8dfcc,0.0218);
const cream=new M(0xd7cdb6,0.0218),olive=new M(0x525744,0.0218),cedar=new M(0x846651,0.0218);
const plateX=2.203,plateEnd=9.468,plateY=10.692;

function apron(x,z,w,n,paint){
  const a=x-w/2;
  B(a,-0.017,z-0.479,a+w,0.039,z-0.104,recess);
  for(let i=0;i<n;++i){
    const u=a+i*w/n;
    B(u+0.013,-0.041,z-0.466,u+w/n-0.024,-0.004,z-0.099,paint);
  }
  B(a-0.034,-0.067,z-0.135,a+w+0.036,0.032,z-0.086,paint);
}
function reveal(f,paint){
  archRing(f.x,f.r,f.z,f.rise,0.132,paint,joint,null);
  B(f.x-f.r-0.078,-0.124,f.low-0.107,f.x+f.r+0.074,0.084,f.low-0.029,auburn);
  for(const k of directions){
    const x=f.x+k*(f.r-0.015);
    B(x-0.019,0.076,f.low,x+0.027,0.194,f.z+0.014,paint===wine?brown:plum);
  }
}
function bay(a,b,c,d,w,seed,m,trim,drapes,unit=false){
  segment(a,b,c,d,len=>{
    const x=len/2,mid=w>0.9,redder=m===washed;
    const p=redder?wine:brick,s=redder?4.104:4.129;
    const lower=hung(x,w,0.791,2.967,drapes[0],trim,{depth:0.192,rise:0.129,sill:auburn,split:1.945});
    const upper=hung(x,w+0.018,s,6.337,drapes[1],trim,{depth:0.177,rise:0.121,sill:auburn,split:5.289});
    wall(0,len,0.073,h,m,[lower,upper],seed);
    B(0,-0.028,0.069,len,0.063,0.418,redder?ash:east);
    drip(0,len,0,0.431,0.044,0.066,p);
    apron(x,s,w+0.122,mid?10:7,p);
    reveal(lower,p);reveal(upper,p);
    if(unit)boxCooler(x,s+0.039,0.537,0.323);
  });
}
function fronts(){
  // The small air-conditioner is on the return that faces 37.
  bay(0,0.823,1.014,0,0.734,3901,brick,plum,['parted','slat'],true);
  bay(1.014,0,3.394,0,1.162,3902,brick,door,['slat','parted']);
  bay(3.394,0,4.312,0.798,0.728,3903,brick,plum,['parted','curtain']);
  bay(7.342,0.939,8.342,0.112,0.756,4101,washed,door,['slat','reed']);
  bay(8.342,0.112,10.602,0.112,1.117,4102,washed,door,['reed','curtain']);
  bay(10.602,0.112,width,0.911,0.725,4103,washed,door,['parted','closed']);
  turn(4.312,0.797,1,()=>wall(0,y-0.797,0.056,h,brick,[],3904));
  turn(7.342,y,3,()=>wall(0,y-0.938,0.062,h,washed,[],4104));
  for(const [x,v,m] of [[1.014,0,brick],[3.394,0,brick],[8.342,0.112,washed],[10.602,0.112,washed]]){
    B(x-0.017,v-0.044,0.415,x+0.027,v+0.076,h,m);
  }
}
function awning(x,label,awning,wood) {
  const a=x-0.648,b=x+0.648,z=2.51,u=-1.419;
  arch(x,u,z,0.689,0.601,0.046,1.47,awning,false,25,wood);
  arch(x,u-0.032,z,0.666,0.573,0.053,0.106,edge,false,24,wood);
  // Scalloped metal hem above the open fanlight.
  const hem=(j,r)=>new V(x+(0.659-r)*Math.cos(Math.PI*j/18),u-0.021,z+(0.564-r)*Math.sin(Math.PI*j/18));
  for(let j=0;j<18;j++){
    const a=hem(j,0.01),b=hem(j+1,0.01),c=hem(j+0.5,0.073);
    quad(a,b,c,c,edge);
    if(j%3===0) {
      const v=hem(j,-0.086);
      line(v.x,u-0.021,v.z,v.x,-0.014,v.z,0.013,edge,5);
    }
  }
  for(const p of [a-0.041,b+0.041]){
    B(p-0.051,u,z-0.041,p+0.047,0.021,z+0.032,awning);
    B(p-0.037,-0.067,z-0.747,p+0.044,0.035,z,metal);
    line(p,-0.048,z-0.547,p,-1.116,z-0.038,0.019,metal,6);
    line(p,-0.047,z-0.367,p,-0.546,z-0.04,0.016,awning,6);
    line(p,-1.368,z-0.021,p,-1.368,z-0.139,0.042,wood,6,0.014);
  }
  // Deep casing, two leaves, tall flat panels and a separate fanlight.
  for(const p of [a,b]) {
    B(p-0.042,0.063,0.247,p+0.045,0.189,z,plum);
    B(p-0.048,-0.013,0.213,p+0.061,0.079,0.417,door);
  }
  B(a+0.034,0.069,z-0.182,b-0.041,0.171,z,door);
  sign(label,x,0.034,z-0.157,0.229,0.148,light);
  for(const k of directions) {
    const p=x+k*0.329;
    B(p-0.234,0.159,1.082,p+0.227,0.189,1.194,wood);
    for(const z of [1.112,2.229])B(p-0.233,0.134,z,p+0.229,0.162,z+0.044,plum);
    B(p-0.179,0.064,0.421,p+0.182,0.238,0.949,door);
    B(p-0.137,0.048,0.467,p+0.139,0.073,0.906,plum);
  }
  B(x-0.083,0.092,0.274,x+0.068,0.167,2.288,door);
  downlight(x,-0.672,3.076,1.889,2.866);
}
function entries(){
  turn(0,y,0,()=>{
    const d1=entry(5.086,1.283,0.247,2.506,{rise:0.475,trim:door,depth:0.238,count:2,wood:true,split:2.36});
    const d2=entry(6.587,1.291,0.247,2.512,{rise:0.461,trim:door,depth:0.229,count:2,wood:true,split:2.37});
    const p=hung(5.056,0.858,4.159,6.224,'reed',plum,{rise:0.143,sill:plum});
    const q=hung(6.643,0.833,4.137,6.291,'parted',door,{rise:0.141,sill:brown});
    wall(4.312,5.84,0.074,h,brick,[p,d1],3906);
    wall(5.84,7.342,0.063,h,washed,[q,d2],4106);
    reveal(p,brick);reveal(q,wine);
    B(5.767,-0.054,0.073,5.901,0.014,3.011,rust);
    B(4.318,-1.445,0.076,7.34,0.124,0.247,ash);
    awning(5.086,'39',metal,plum);
    awning(6.587,'41',lead,brown);
  });
  drive(4.21,-1.442,7.63,0.068,0.194,1);
  drive(5.173,-6.751,6.596,-1.373,0.187,1);
}
function sides(){
  turn(0,depth,3,()=>{
    const len=depth-0.823;
    serviceWall(0,len,h,east,[utility(2.341,0.941),cellar(2.355,0.786),hung(2.392,0.952,4.231,6.074,'slat',plum),
      hung(6.428,0.788,1.772,3.221,'reed',door),hung(6.351,0.823,4.383,6.114,'parted',plum)],3913,[0.161]);
    pipe(len-0.241,0,0.163,h,metal);
    meter(5.343,0,1.269);
    line(4.196,-0.103,0.495,9.562,-0.103,0.476,0.033,metal);
    intake(8.854,0,1.191,0.491,0.253,lead);
  });
  turn(width,0.911,1,()=>{
    const len=depth-0.911;
    serviceWall(0,len,h,west,[hung(4.166,0.81,4.152,6.34,'slat',plum),
      hung(9.593,0.987,0.938,2.946,'curtain',wash),hung(9.601,0.994,4.13,6.296,'reed',grey),
      utility(11.579,0.723,1.46,2.948,grey),hung(11.587,0.717,4.426,6.226,'parted',grey)],
      4113,[0.151,len-0.229]);
    B(-0.036,-0.041,0.421,0.798,0.027,h-0.194,washed);
    B(0.772,-0.064,0.221,0.833,0.076,h-0.163,washed);
    intake(3.191,0,1.66,0.642,0.367,lead);
    meter(5.195,0,1.143);
    line(0.951,-0.12,3.317,6.969,-0.12,3.426,0.027,metal);
    for(const q of [0.941,2.967,4.836,6.945])B(q,-0.087,3.274,q+0.046,-0.008,3.489,lead);
  });
}
// A high king post, a pierced timber tie and diagonal braces. The deep
// brackets between the bargeboard feet and the projecting bay are visible
// in both photographs. The sashes remain visible behind the tracery.
function rake(x,v,half,finish,band){
  const top=peak-0.147;
  for(const k of directions){
    const end=x+k*half;
    stroke(end,v-0.091,h-0.134,x,top,0.184,finish,0.181);
    stroke(end,v-0.118,h-0.065,x,top+0.074,0.037,clay,0.061);
    stroke(end,v-0.107,h-0.15,x,top-0.023,0.028,band,0.034);
    stroke(end-k*0.17,v-0.062,h+0.103,end-k*0.755,h+0.08,0.073,band,0.111);
    stroke(end-k*0.26,v-0.042,h+0.063,end-k*0.757,h-0.418,0.059,finish,0.095);
    stroke(end-k*0.26,v-0.048,h-0.353,end-k*0.724,h+0.057,0.046,finish,0.094);
    for(let j=0;j<=5;j++){
      const t=0.247+j*0.093,u=end-k*t;
      const rise=(peak-h)*t/half-0.181;
      B(u-0.026,v-0.011,h+0.085,u+0.026,v+0.046,h+rise,band);
    }
    const p=end-k*0.737;
    B(p-0.063,v-0.055,h-0.437,p+0.061,v+0.086,h+1.036,finish);
    for(const z of [h-0.439,h-0.34,h+0.038,h+0.161])line(p,v+0.021,z,p,v+0.021,z+0.082,0.092,band,6);
    line(p,v+0.021,h-0.441,p,v+0.021,h-0.63,0.064,finish,6,0.009);
    stroke(end,v-0.039,h-0.101,p,h+0.034,0.067,band,0.11);
    const shoulder=x+k*0.683;
    stroke(shoulder,v-0.079,9.647,x,10.039,0.071,finish,0.126);
    stroke(shoulder,v-0.073,9.65,x+k*0.223,10.28,0.043,band,0.117);
  }
  B(x-0.777,v-0.073,9.564,x+0.789,v+0.065,9.653,finish);
  B(x-0.826,v-0.032,9.377,x+0.817,v+0.051,9.408,band);
  for(let i=-7;i<=7;++i){
    const u=x+0.101*i;
    line(u,v,9.406,u,v,9.579,0.015,clay,5);
    line(u,v,9.456,u,v,9.519,0.029,finish,7);
  }
  B(x-0.049,v-0.089,9.471,x+0.056,v+0.067,10.903,band);
  line(x,v-0.008,10.861,x,v-0.008,11.069,0.081,finish,8,0.039);
  line(x,v-0.011,11.069,x,v-0.011,11.198,0.049,finish,8,0.009);
}
function gables(){
  const left=hung(plateX,0.796,7.691,8.788,'parted',plum,{rise:0.416,sill:auburn,fine:true});
  const right=hung(plateEnd,0.769,7.697,8.778,'slat',door,{rise:0.393,sill:brown,fine:true});
  const mid=hung(5.818,0.835,7.63,8.776,'curtain',auburn,{rise:0.115,sill:plum});
  valleyRoof(-0.148,11.823,1.321,ridge,null,h,peak,slate,[
    [plateX,2.351,0,peak,left,brick,null,null],
    [5.818,1.216,1.177,9.98,mid,west,plum,null,9.146],
    [plateEnd,2.355,0.112,peak,right,washed,null,null],
  ],3983,plum,false,false,true);
  for(const [f,y,m] of [[left,0,brick],[right,0.112,wine]])turn(0,y,0,()=>{
    reveal(f,m);
    const x=f.x,z=f.z+0.068;
    for(const u of [-1,1]) stroke(x,0.121,z-0.023,x+u*0.247,z+0.192,0.019,plum,0.011);
    line(x,0.107,z,x,0.097,z,0.064,auburn,8);
    line(x,0.096,z,x,0.089,z,0.033,brass,8);
  });
  rake(plateX,-0.269,2.351,brown,ochre);
  rake(plateEnd,-0.156,2.355,ochre,brown);
  for(const [a,b,v,u] of [[0,1.014,0.823,0],[3.394,4.312,0.798,0],[7.342,8.342,0.939,0.112],[10.602,width,0.911,0.112]]){
    B(a-0.042,u-0.122,h-0.161,b+0.033,v+0.03,h-0.051,brown);
    B(a-0.036,u-0.119,h-0.093,b+0.031,u-0.052,h+0.011,metal);
  }
  for(const k of directions)stroke(5.818+1.203*k,0.843,9.117,5.818,9.958,0.087,ochre,0.122);
}
// The east and west dormers interrupt both hips. Fit the two valleys
// independently, with the outer corner meeting the rear slope.
function hipEnd(left){
  const a=left?-0.148:11.823,d=left?2.351:-2.355;
  const b=left?11.197:10.586,c=b-1.036,e=b+1.036;
  const t=left?9.527:9.391;
  const n=(t-h)/(peak-h);
  const low=u=>new V(a,u,h),up=u=>new V(a+d,u,peak);
  const p=new V(a+n*d,b,t),j=new V(a+(left?-0.079:0.079),b,t);
  const roof=(u,v,w,s)=>left?quad(u,v,w,s,slate):quad(v,u,s,w,slate);
  roof(low(c),low(1.321),up(ridge),p);
  roof(p,up(ridge),up(plateY),up(plateY));
  roof(low(14.133),low(e),p,up(plateY));
  roof(j,low(c),p,p);roof(low(e),j,p,p);
  for(const u of [c,e])line(a,u,h,a+d*n,b,t,0.032,lead,5);
  line(j.x,j.y,t,p.x,p.y,t,0.044,lead,5);
  for(const [min,max] of [[1.323,c],[e,14.125]]){
    B(a-0.041,min,h-0.151,a+0.046,max,h-0.057,metal);
    B(a-0.163,min,h-0.102,a+0.154,max,h,lead);
  }
  turn(a,b,left?3:1,()=>{
    const paint=left?east:west;
    const u=0.43,z=t-(t-h)*u/1.036;
    wall(-u,u,h,z,paint,[hung(0,0.649,h+0.217,z-0.103,left?'slat':'parted',wash,{split:h+0.699})],left?3991:4191);
    for(const k of directions){
      const p=new V(k*1.036,0,h),q=new V(k*u,0,h),r=new V(k*u,0,z);
      if(k<0)quad(p,q,r,r,paint);else quad(q,p,r,r,paint);
      stroke(k*1.036,-0.112,h,0,t,0.142,brown,0.156);
    }
    B(-1.052,-0.063,h-0.097,1.042,0.296,h+0.029,metal);
    const tip=new V(0,0,t);
    quad(new V(-u,0,z),new V(u,0,z),tip,tip,paint);
  });
}
function roof(){
  gables();hipEnd(true);hipEnd(false);
  // Light-coloured cap and separate rear box, aligned to the 2024 ortho.
  sheet(plateX,plateEnd,ridge,plateY,peak,membrane,1.168,rain);
  for(const x of [plateX,plateEnd])line(x,ridge,peak,x,plateY,peak,0.041,rain,6);
  for(const v of [ridge,plateY])line(plateX,v,peak,plateEnd,v,peak,0.043,rain,6);
  const a=7.216,b=8.899,v=14.133;
  const low=x=>new V(x,v,h),high=x=>new V(x,plateY,peak);
  quad(low(a),low(-0.148),high(plateX),high(a),slate);
  quad(low(11.823),low(b),high(b),high(plateEnd),slate);
  const top=10.227,d=plateY+(v-plateY)*(peak-top)/(peak-h);
  const p=new V(a,d,top),q=new V(b,d,top);
  quad(q,p,high(a),high(b),slate);
  quad(new V(a,v,top),low(a),p,p,east);
  quad(low(b),new V(b,v,top),q,q,east);
  sheet(a-0.049,b+0.043,d-0.012,v+0.132,top+0.013,membrane,0.896,rain);
  turn(b,v,2,()=>{
    const w=b-a;
    wall(0,w,h,top-0.027,west,[hung(w/2,0.992,7.732,9.612,'reed',grey,{count:2})],4192);
    B(-0.058,-0.135,top-0.169,w+0.054,0.127,top,rain);
  });
  for(const [x,u] of [[-0.097,a],[b,11.799]]){
    B(x,v-0.362,h-0.146,u,v+0.037,h-0.001,wash);
    B(x,v-0.045,h-0.093,u,v+0.081,h+0.041,lead);
  }
  stack(11.089,6.037,7.766,10.687,east,0.609,0.924,ash);
}
function kitchens(){
  const a=1.357,b=10.117,len=6.632,wallH=7.064,rear=depth+len;
  turn(width,depth,2,()=>{
    wall(0,width-b,0.069,h,west,[utility(0.775,0.712),hung(0.764,0.727,4.277,6.044,'slat',wash)],4117);
    wall(width-a,width,0.078,h,east,[utility(width-0.671,0.732),hung(width-0.682,0.717,4.177,6.049,'parted',grey)],3917);
    wall(width-b,width-a,wallH-0.123,h,east,[],3977);
    pipe(0.186,0,0.224,h,lead);
    pipe(width-0.158,0,0.204,h,metal);
  });
  turn(a,rear,3,()=>{
    serviceWall(0,len,wallH,west,[utility(1.826,1.038),cellar(1.829,0.934),
      hung(1.822,1.029,4.268,6.232,'reed',light),hung(4.438,0.947,4.252,6.163,'curtain',cream),
      utility(4.431,0.941,1.577,3.221,white)],3918,[0.227]);
    intake(3.736,0,1.201,0.402,0.193,metal);
  });
  turn(b,depth,1,()=>{
    serviceWall(0,len,wallH,east,[utility(1.611,0.942),utility(4.674,0.916),cellar(4.663,0.829),
      hung(1.674,0.935,4.252,6.151,'reed',grey),hung(4.661,0.91,4.267,6.129,'parted',light)],4118,[0.273]);
    meter(2.901,0,1.304);
    intake(5.694,0,0.98,0.412,0.287,lead);
  });
  turn(b,rear,2,()=>{
    const t=4.315;
    const d1=entry(1.936,1.052,0.228,2.574,{wood:true,trim:olive,split:2.242});
    const d2=entry(7.128,1.037,0.237,2.545,{wood:true,trim:cedar,split:2.226});
    serviceWall(0,t,wallH,east,[d1,utility(3.353,1.056,1.421,3.191),cellar(3.379,0.968),
      hung(1.249,1.103,4.204,6.208,'curtain',white),hung(3.424,0.935,4.218,6.159,'slat',white)],4119,[0.131]);
    serviceWall(t,b-a,wallH,west,[d2,utility(5.404,1.117,1.261,3.135,grey),cellar(5.426,0.913),
      hung(5.438,1.103,4.219,6.198,'slat',cream),hung(7.416,0.982,4.19,6.198,'parted',grey)],3919,[8.576]);
    B(t-0.114,-0.088,0.094,t+0.114,0.037,wallH-0.135,west);
    B(6.519,-1.181,2.741,8.409,0.157,2.875,cedar);
    for(const u of [6.681,8.237])line(u,-1.072,2.728,u,-0.042,1.924,0.028,metal);
    drive(-1.291,-2.974,2.583,-0.118,0.181,1);
    drive(6.402,-4.651,7.851,-0.179,0.193,2);
    woodFence(4.404,-4.537,4.404,-0.126,1.561);
    woodFence(0.026,-4.61,0.026,-3.023,1.483);
  });
  sheet(a-0.114,b+0.137,depth-0.027,rear+0.119,7.167,membrane,1.233,rain);
  B(a-0.131,rear+0.052,7.031,b+0.148,rear+0.145,7.206,lead);
  for(const [x,y] of [[4.027,16.145],[7.967,16.343],[7.917,18.055]])
    vent(x,y,7.156,0.254,0.067,lead);
  B(7.574,14.09,7.155,8.846,14.972,7.524,metal);
  for(let j=0;j<5;j++)B(7.633,14.957,7.219+0.054*j,8.784,15.005,7.246+0.054*j,zinc);
}
function frontBeds(){
  // Short pipes on the west divide, the exposed drain and the edge of
  // the planting in Figure 24. Keep the divide away from the steps.
  B(7.417,-2.774,0.109,11.012,-0.339,0.181,new M(0x5a4938,0.0216));
  for(const [x,r,v] of [[7.437,0.178,-2.784],[7.813,0.201,-2.752],[8.206,0.186,-2.691],
      [8.583,0.196,-2.738],[8.961,0.174,-2.721],[9.313,0.182,-2.747],[9.669,0.18,-2.762],
      [10.048,0.2,-2.754],[10.467,0.226,-2.715],[10.867,0.168,-2.701]])
    line(x,v,0.118,x,v,0.198+r*0.511,r,ash,6,r*0.887);
  for(const x of [10.135,10.437])line(x,-2.079,0.175,x,-2.079,0.415,0.019,lead,6);
  line(10.135,-2.079,0.415,10.437,-2.079,0.415,0.022,rain,6);
  B(10.207,-2.138,0.377,10.339,-2.023,0.459,brass);
  for(const u of [7.567,8.054,8.513,9.251,9.753])line(u,-2.186,0.168,u,-2.186,0.186,0.295,east,7);
}
export function sussexThirtyNine(){
  group('苏塞克斯大街三十九与四十一号 · 39 and 41 Sussex Avenue');
  turn(229.334,375.401,2,()=>{
    fronts();entries();sides();
    roof();kitchens();frontBeds();
  });
}
