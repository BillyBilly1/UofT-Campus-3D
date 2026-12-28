// 33 Sussex Avenue. The 1920s double verandah wraps the surviving 1879
// dormer and its pierced timber head. HPS Figures 11, 14, 17, 21 and 24.
import { B,V,M,X,Y,Z,group,turn,red,quad,line,arch,stroke,face } from '../../robarts/sussex-detail.js';
import { cut,entry,guard,iron,ivory,sill,brass,zinc,downlight,sign,intake } from '../../robarts/huron-detail.js';
import { houseWall as wall,directions,sheet,drip,vent,pipe,sideGuard,cellar,meter,tar } from './fabric.js';
import { black,timber,weathered,chaine,carvedHead,glazing,mansard,cheek,buff,creamBrick } from './sussex-chaine.js';
import { stone,hung,white,cream,slate } from './washington-parts.js';
import { stack,glassCap } from './washington-roof.js';
import { drive } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const f=westPorches.sussex33,back=westPorches.sussex33Kitchen;
const w=6.924,t=2.541,d=15.693,front=2.681,top=9.187,high=8.689,eave=5.186;
const wash=red(0xe2d6b8),chain=red(0xe4d9ba),old=red(0xbea074),brick=red(0x81402e);
const faceWood=new M(0xe2d7bd,0.0218),wood=new M(0xded6c6,0.0218);
const yellow=new M(0xe4b453,0.0218),amber=new M(0xa77939,0.0218),gold=new M(0xf1c65e,0.0218);
const runner=new M(0x705440,0.0217),cedar=new M(0x836345,0.0218),grain=new M(0xa8997c,0.0218);
const sheetMetal=new M(0x666463,0.335),grey=new M(0x75716b,0.0214),felt=new M(0x514e4b,0.0214);
const slateUpper=new M(0x938475,0.18),dark=new M(0x292525,0.183);

function thinRail(a,b,y,low,h,pitch) {
  B(a,y-0.043,low+0.117,b,y+0.04,low+0.179,wood);
  B(a,y-0.055,h-0.067,b,y+0.059,h,white);
  B(a-0.02,y-0.067,h,b+0.018,y+0.077,h+0.024,faceWood);
  const n=Math.round((b-a)/pitch);
  for(let j=0;j<n;j++) {
    const x=a+(b-a)*(j+0.5)/n;
    B(x-0.013,y-0.023,low+0.176,x+0.014,y+0.027,h-0.065,wood);
  }
}
function column(x,y,z,h,r) {
  B(x-r,y-r,z,x+r,y+r,h,wood);
  for(const [a,b,k] of [[z,z+0.076,1.223],[z+0.073,z+0.147,1.08],
      [h-0.276,h-0.237,1.172],[h-0.102,h-0.059,1.168],[h-0.062,h+0.002,1.387]])
    B(x-r*k,y-r*k,a,x+r*k,y+r*k,b,faceWood);
  for(const k of directions)
    B(x+k*(r-0.014)-0.009,y-r-0.008,z+0.149,x+k*(r-0.014)+0.011,y-r+0.007,h-0.277,white);
}
function runnerStair(){
  // One handrail. The long centre carpet wraps each nosing and riser,
  // with a half-width turn at the painted landing. Figure 21.
  const [,,width,going]=f.flights[0],x=1.208;
  const a=x-width/2,b=x+width/2;
  const y=f.front,outer=y-(f.count-1)*going;
  B(a-0.094,outer-0.718,0.077,b+0.077,outer+0.081,f.pad,stone);
  B(0.021,y,0.074,2.369,0.081,f.top-0.119,faceWood);
  B(2.343,y+0.557,0.076,6.743,0.147,f.top-0.104,dark);
  B(6.63,y,0.095,6.737,front,f.top-0.119,wood);
  B(2.359,y,0.091,6.728,y+0.061,0.192,wood);
  B(0.034,y-0.039,f.top-0.137,6.812,front,f.top,wood);
  for(let i=1;i<f.count;i++) {
    const z=f.top-i*f.rise,u=y-i*going;
    B(a,u,0.128,b,u+going,z,wood);
    B(a,u-0.027,z-0.041,b,u+0.007,z,faceWood);
    B(x-0.394,u-0.039,z-0.035,x+0.398,u+going,z+0.014,runner);
    B(x-0.393,u-0.014,z-f.rise,x+0.392,u,z-0.014,runner);
  }
  B(x-0.387,y-0.049,f.top-f.rise,x+0.387,0.043,f.top+0.009,runner);
  for(const p of [a,b]){
    line(p,outer-0.093,f.pad+0.102,p,y,f.top-0.017,0.067,faceWood,4);
    line(p,outer-0.067,f.pad+0.189,p,y,f.top+0.057,0.054,faceWood,4);
  }
  const h=f.top+0.863;
  line(a+0.051,outer-0.021,h-(f.count-1)*f.rise,a+0.051,y+0.075,h+0.027,0.043,faceWood,5);
  for(let i=1;i<f.count;i++){
    const z=f.top-i*f.rise,u=y-i*going,lo=z+0.046;
    line(a+0.05,u,lo,a+0.05,u,lo+0.513,0.022,wood,6);
    line(a+0.05,u,lo+0.469,a+0.05,u,lo+0.814,0.034,faceWood,6,0.021);
    for(const v of [0.129,0.361,0.412,0.672])line(a+0.049,u,lo+v,a+0.049,u,lo+v+0.048,0.032,white,5);
  }
  B(a+0.012,outer-0.062,f.pad+0.131,a+0.089,outer+0.071,f.pad+0.916,wood);
  B(a+0.015,outer-0.073,f.pad+0.776,a+0.084,outer-0.062,f.pad+0.878,amber);
  drive(0.51,-8.703,1.875,outer-0.252,0.188,1);
  // Pierced timber lattice in the shadow beneath the right rail.
  const l=2.407,r=6.719,hole=f.top-0.337;
  B(l,y-0.057,0.176,r,y+0.007,0.228,white);
  for(let i=-11;i<53;i++){
    const s=l+0.084*i,u=Math.max(l,s),v=Math.min(r,s+hole);
    if(u>v-0.014)continue;
    stroke(u,y-0.039,0.214+u-s,v,0.214+v-s,0.043,faceWood,0.011);
    stroke(u,y-0.053,0.214+hole-u+s,v,0.214+hole-v+s,0.044,faceWood,0.012);
  }
}
function entrance(){
  const x=1.244,z=f.top+0.028;
  const fan=cut(x,1.137,z,z+2.536,{rise:0.534,trim:faceWood,depth:0.273,split:z+2.484,use:'vestibule'});
  const light=hung(1.267,1.101,5.683,7.548,'parted',wood,{rise:0.136,depth:0.198,split:6.647});
  wall(0,t,0.068,top,wash,[fan,light],3331);
  for(const [a,k] of [[0,1],[t,-1]])chaine(a,0,0.66,8.879,k,chain,0.312);
  // Broad flat coping left after the original tower cap was taken off.
  B(-0.113,-0.121,8.744,t+0.117,3.19,8.863,faceWood);
  B(-0.171,-0.188,8.867,t+0.17,3.217,9.041,wood);
  B(-0.221,-0.242,9.008,t+0.211,3.231,9.082,cream);
  B(-0.247,-0.274,9.082,t+0.244,3.266,9.159,grey);
  sheet(-0.192,t+0.185,-0.218,3.224,9.218,grey,0.846,sheetMetal);
  turn(t,0,1,()=>wall(0,front+0.594,0.086,8.887,wash,[],3332));
  turn(t,3.062,2,()=>wall(0,t,high-0.094,9.056,wash,[],3333));
  carvedHead(light,0,chain,faceWood);
  glazing(light,1,2,5.747,7.392,faceWood);
  glazing(light,2,1,6.669,7.39,wood);
  for(const [a,b,v] of [[0.206,0.401,5.541],[0.327,0.515,5.484],[0.089,0.318,6.167],
     [0.967,1.053,7.954],[1.999,2.211,5.554],[0.567,0.748,5.306]])
    B(a,-0.063,v,b,-0.043,v+0.049,old);
  // Fanlight, transom carving and the original yellow glazed panel door.
  arch(x,-0.039,z+2.536,0.571,0.539,0.176,0.089,chain,false,22,chain);
  arch(x,0.083,z+2.536,0.498,0.487,0.063,0.227,faceWood,false,22,wood);
  for(const k of directions){
    const u=x+k*0.522;
    B(u-0.061,0.094,z,u+0.061,0.229,z+2.547,faceWood);
    B(u-0.029,0.074,z,u+0.03,0.117,z+2.549,wood);
    B(u-0.037,0.016,z+2.312,u+0.043,0.107,z+2.558,chain);
    B(u-0.055,0.137,z,u+0.054,0.209,z+2.217,yellow);
  }
  B(x-0.518,0.134,z+2.269,x+0.518,0.217,z+2.531,faceWood);
  B(x-0.482,0.166,z+2.514,x+0.487,0.196,z+2.843,black);
  sign('33',x,0.146,z+2.623,0.325,0.182,cream);
  for(let j=0;j<19;j++){
    const u=x-0.491+j*0.052;
    stroke(u,0.12,z+2.412,u+0.026,z+2.377,0.011,grain);
    stroke(u+0.026,0.12,z+2.377,u+0.052,z+2.412,0.011,grain);
  }
  B(x-0.527,0.144,z+2.191,x+0.523,0.241,z+2.327,yellow);
  B(x-0.519,0.157,z,x+0.52,0.234,z+1.037,yellow);
  B(x-0.523,0.131,z+1.019,x+0.529,0.271,z+1.061,gold);
  for(const k of directions){
    const u=x+0.239*k;
    B(u-0.21,0.127,z+0.215,u+0.21,0.166,z+0.771,amber);
    B(u-0.197,0.119,z+0.231,u+0.195,0.147,z+0.764,gold);
    B(u-0.162,0.101,z+0.269,u+0.166,0.137,z+0.723,yellow);
    for(const q of directions)for(const v of [0.23,0.751])B(u+q*0.19-0.02,0.095,z+v-0.021,u+q*0.19+0.021,0.124,z+v+0.021,yellow);
  }
  B(x-0.097,0.119,z+0.838,x+0.104,0.161,z+0.913,dark);
  B(x-0.471,0.101,z+0.763,x-0.412,0.141,z+0.985,iron);
  line(x-0.439,0.129,z+0.844,x-0.439,0.024,z+0.844,0.043,black,7);
  line(x-0.442,0.138,z+1.198,x-0.441,0.072,z+1.197,0.026,brass,8);
  B(x+0.493,0.064,z+1.112,x+0.541,0.13,z+1.247,white);
  B(x-0.653,-0.147,f.top-0.066,x+0.657,0.151,z+0.041,faceWood);
  downlight(1.344,-0.622,4.184,3.17,4.39);
}
function twoStorey(){
  const y=f.front,upper=4.637;
  const a=2.361,b=6.638;
  const mid=(a+b)/2;
  // The piers carry the front eave of the setback second-floor gallery.
  for(const x of [0.146,a,b])column(x,y+0.163,f.top-0.087,4.287,0.129);
  for(const x of [a,b])column(x,y+0.164,upper-0.09,7.558,0.124);
  thinRail(a+0.079,b-0.083,y+0.215,f.top,2.058,0.068);
  turn(0.151,y+0.193,1,()=>thinRail(0.079,1.421,0,f.top,2.03,0.066));
  turn(b,y+0.163,1,()=>thinRail(0.107,front-y-0.195,0,f.top,2.068,0.074));
  B(-0.038,y+0.038,4.221,b+0.117,front+0.046,4.557,wood);
  B(-0.133,y-0.01,4.297,b+0.188,front+0.122,4.534,faceWood);
  B(-0.219,y-0.171,4.46,b+0.271,front+0.127,4.551,cream);
  B(-0.256,y-0.254,4.524,b+0.309,front+0.133,4.59,white);
  B(-0.293,y-0.276,4.573,b+0.349,0.12,4.619,sheetMetal);
  drip(-0.021,b+0.141,y,4.204,0.121,0.051,white);
  for(let i=0;i<42;i++) {
    const x=0.126+i*0.154;
    B(x,y-0.151,4.408,x+0.031,y+0.193,4.459,wood);
  }
  B(a-0.064,y-0.011,4.539,b+0.151,front+0.066,upper,grain);
  for(let i=0;i<28;i++){
    const x=a-0.093+0.159*i;
    B(x,y-0.018,upper-0.058,x+0.152,front+0.051,upper+0.02,wood);
  }
  thinRail(a+0.1,b-0.098,y+0.18,upper,5.543,0.065);
  turn(b,y+0.17,1,()=>thinRail(0.031,front-y-0.16,0,upper,5.569,0.07));
  turn(a,y+0.191,1,()=>thinRail(0.091,1.527,0,upper,5.563,0.066));
  // Low opposing roof pitches meet above an exposed ridge beam. The
  // fascia masks both slopes head-on. The rafters are visible from below.
  const low=7.516,rise=0.608;
  const p=front+0.352;
  for(const k of directions){
    const edge=mid+k*(2.393);
    const u=new V(edge,y-0.194,low),v=new V(mid,y-0.194,low+rise),q=Y.scale(p-y+0.194);
    if(k<0)quad(u,v,v.add(q),u.add(q),grey);
    else quad(v,u,u.add(q),v.add(q),grey);
    const shift=Z.scale(-0.088),s=u.add(shift),r=v.add(shift);
    if(k<0)quad(r,s,s.add(q),r.add(q),faceWood);
    else quad(s,r,r.add(q),s.add(q),faceWood);
    if(k<0)face(u,shift,q,sheetMetal);else face(u,q,shift,sheetMetal);
    for(let j=0;j<8;j++) {
      const d=y+0.044+j*0.603;
      stroke(mid,d,low+rise-0.177,edge,low-0.176,0.17,wood,0.119);
    }
    for(let j=0;j<16;j++){
      const a=s.add(r.sub(s).scale((j+0.31)/16)).sub(Z.scale(0.013));
      face(a,Y.scale(q.y),X.scale(0.014),grain);
    }
    B(edge-0.046,y-0.147,low-0.159,edge+0.067,p,low+0.021,faceWood);
  }
  B(mid-0.058,y+0.036,low+rise-0.196,mid+0.067,p,low+rise+0.045,faceWood);
  B(2.127,y-0.062,low-0.219,2.472,0.227,low+0.039,faceWood);
  B(2.067,y-0.163,low-0.073,2.512,0.067,low+0.063,cream);
  B(2.044,y-0.176,low+0.029,2.566,0.077,low+0.091,sheetMetal);
  B(a-0.153,y-0.044,low-0.159,b+0.189,y+0.287,low+rise-0.086,wood);
  B(a-0.194,y-0.102,low-0.024,b+0.225,y+0.266,low+rise-0.067,faceWood);
  B(a-0.287,y-0.165,low+rise-0.182,b+0.303,y+0.313,low+rise+0.014,wood);
  B(a-0.316,y-0.219,low+rise-0.056,b+0.342,y+0.383,low+rise+0.086,cream);
  B(a-0.339,y-0.233,low+rise+0.061,b+0.369,y+0.423,low+rise+0.119,sheetMetal);
  for(const v of [7.635,7.854,7.941])drip(a-0.236,b+0.223,y-0.073,v,0.099,0.039,wood);
  downlight(4.158,1.868,4.185,2.681,2.246);
}
function north(){
  turn(0,front,0,()=>{
    const lights=[3.841,5.607].map(u=>hung(u,1.231,1.388,3.587,'parted',cream,{rise:0.121}));
    wall(t,w,0.079,eave,wash,lights,3348);
    for(const f of lights){
      carvedHead(f,0,wash,faceWood);
      glazing(f,5,3,1.413,3.415,faceWood);
    }
    chaine(w,0,0.119,4.999,-1,chain);
    const light=hung(4.516,1.061,5.161,7.328,'curtain',wood,{rise:0.127,split:6.291,depth:0.207});
    mansard(t,w,eave,high,slate,false,true,[[3.553,5.461]],faceWood);
    cheek(3.553,5.461,-0.164,5.129,high,wash,light,3351,faceWood);
    // Paired rows of undulating slate visible inside the gallery.
    for(const [a,b] of [[2.637,3.556],[5.456,6.563]])for(const h of [6.329,6.609,6.881]){
      const n=Math.round((b-a)/0.179),y=0.063+0.179*(h-6.329);
      for(let i=0;i<n;i++) {
        const x=a+(b-a)*i/n,u=a+(b-a)*(i+1)/n;
        stroke(x,y,h,(x+u)/2,h-0.061,0.03,slateUpper);
        stroke((x+u)/2,y,h-0.061,u,h,0.031,slateUpper);
      }
    }
  });
  pipe(6.716,-1.581,0.252,7.547,faceWood,0.054);
}
function side(){
  turn(0,d,3,()=>{
    const lights=[
      hung(2.733,1.036,5.612,7.58,'slat',wood,{rise:0.096}),
      hung(7.321,1.074,5.612,7.563,'parted',wood,{rise:0.091}),
      hung(10.994,1.041,5.607,7.583,'parted',wood,{rise:0.106}),
      hung(4.508,0.989,1.912,3.766,'reed',wood,{rise:0.114}),
      hung(10.782,1.107,1.942,3.792,'parted',wood,{rise:0.117}),
    ];
    wall(0,d,0.079,8.776,old,[...lights,cellar(4.601,0.894),cellar(10.737,0.843)],3355);
    for(const f of lights)carvedHead(f,0,buff,wood);
    drip(0,d-0.331,0,0.783,0.058,0.126,buff);
    B(-0.038,-0.059,8.658,d-2.513,0.291,8.892,creamBrick);
    B(-0.077,-0.094,8.886,d-2.51,0.318,8.944,sheetMetal);
    B(d-2.975,-0.019,0.734,d-0.142,0.036,8.806,wash);
    B(d-3.139,0.032,8.764,d-0.119,0.236,9.116,wash);
    pipe(0.577,0,0.224,8.818,wood,0.053);
    intake(2.022,0,0.672,0.431,0.223,zinc);
    meter(12.153,0,1.398);
  });
  B(0.007,d-0.621,eave-0.041,0.156,d+0.213,8.739,buff);
  turn(w,front,1,()=>{
    const len=d-front;
    wall(0,len,0.066,eave,old,[hung(2.273,0.858,1.734,3.517,'reed',white),
      hung(6.681,0.919,1.766,3.601,'slat',white),hung(10.059,0.857,1.755,3.559,'curtain',wood),
      cellar(2.228,0.761),cellar(10.012,0.754)],3359);
    mansard(0,len,eave,high,weathered,true,true,[],wood);
    pipe(len-0.209,0,0.221,eave,black,0.046);
  });
}
function south(){
  turn(w,d,2,()=>{
    const door=entry(4.022,1.14,back.top,3.824,{trim:wood,wood:true,split:3.456,depth:0.184});
    wall(0,w,0.079,eave,creamBrick,[
      hung(1.461,1.061,1.976,3.866,'reed',cream),door,
      hung(5.718,1.416,1.821,3.846,'parted',wood,{count:2}),
      cellar(1.484,1.038),cellar(5.711,1.093),
    ],3362);
    const left=hung(1.483,1.004,5.357,7.444,'parted',faceWood,{split:6.37});
    const right=hung(5.257,1.046,5.351,7.463,'slat',faceWood,{split:6.382});
    mansard(0,w,eave,high,slateUpper,true,false,[[0.583,2.379],[4.456,6.144]],wood);
    cheek(0.583,2.379,-0.143,eave,high,creamBrick,left,3363,white);
    cheek(4.456,6.144,-0.153,eave,high,wash,right,3364,white);
    B(-0.079,-0.104,4.689,w,0.065,4.739,faceWood);
    // Narrow boxed exhaust and rainwater return between the upper lights.
    B(2.744,0.176,6.934,3.437,0.639,8.798,grey);
    B(2.672,0.106,8.771,3.49,0.692,8.893,sheetMetal);
    line(3.19,0.241,7.337,3.126,-0.041,6.045,0.064,wood);
    line(3.126,-0.041,6.045,3.539,-0.093,5.411,0.057,wood);
    line(3.539,-0.093,5.411,3.539,-0.201,4.783,0.059,wood);
    line(3.539,-0.201,4.783,3.113,-0.186,4.327,0.056,wood);
    // The shallow black shed roof is visible beyond the slatted fence.
    const y=-1.726,depth=1.726,rise=0.761;
    const a=new V(-0.121,y,3.758),u=X.scale(7.219),v=new V(0,depth,rise);
    face(a,u,v,weathered);
    face(a.sub(Z.scale(0.096)),v,u,dark);
    for(let j=0;j<7;j++)face(a.add(v.scale(j/7)).add(Z.scale(0.011)),u,new V(0,0.021,0.014),dark);
    B(-0.139,y-0.066,3.602,w+0.219,y+0.088,3.788,timber);
    for(const x of [0.124,2.733,4.994,6.751]){
      B(x-0.059,y+0.182,0.186,x+0.061,y+0.336,3.662,cedar);
      line(x,y+0.137,3.683,x,0.021,4.418,0.067,cedar,4);
    }
    B(0.019,back.front,0.053,w-0.161,0.039,back.top-0.091,dark);
    B(0.013,back.front-0.109,back.top-0.091,w-0.113,0.078,back.top,cedar);
    for(const [a,b] of [[0.191,3.356],[4.733,6.734]])guard(a,b,back.front+0.088,back.top,0.896,cedar);
    for(const x of [0.181,6.713])sideGuard(x,back.front,0,back.top,cedar,0.896);
    const [,,width,r]=back.flights[0];
    const x=4.114,l=x-0.5*width,q=x+0.5*width,foot=back.front-r*(back.count-1);
    B(l-0.128,foot-r-0.484,0.068,q+0.111,foot+0.061,back.pad,stone);
    for(let j=1;j<back.count;j++) {
      const y=back.front-r*j,z=back.top-back.rise*j;
      B(l,y,z-0.182,q,y+r,z,cedar);
      B(l-0.035,y-0.036,z-0.058,q+0.028,y+0.024,z,grain);
    }
    for(const u of [l,q]){
      line(u,foot,back.pad+0.031,u,back.front,back.top-0.136,0.068,cedar,4);
      line(u,foot,back.pad+back.rise+0.879,u,back.front,back.top+0.881,0.044,cedar,4);
      for(let i=0;i<back.count;i++) {
        const y=back.front-i*r,z=back.top-back.rise*i;
        B(u-0.039,y-0.04,z-0.107,u+0.035,y+0.038,z+0.886,cedar);
      }
    }
    downlight(4.196,-0.389,3.939,2.44,3.434);
  });
}
function roof(){
  sheet(0.013,w-0.492,front+0.483,d-0.477,high,grey,1.351,sheetMetal);
  B(0.027,front+0.462,high-0.049,0.253,d-0.174,8.831,old);
  B(t-0.077,front+0.051,high-0.068,w-0.209,3.714,high+0.138,felt);
  stack(6.224,6.531,8.476,9.968,brick,0.578,0.951);
  glassCap(1.429,10.212,0.882,1.079,high);
  vent(3.003,13.659,high,0.333,0.094,zinc);
  vent(2.986,4.562,high,0.427,0.111,iron);
}
export function sussexThirtyThree(){
  group('苏塞克斯大街三十三号 · 33 Sussex Avenue');
  turn(f.x,f.y,2,()=>{
    runnerStair();
    entrance();
    twoStorey();
    north();
    side();
    south();
    roof();
  });
}
