// Former church on Glen Morris. Bob Krawczyk's frontal and oblique
// winter images show the stepped front parapet, flaked whitewash,
// three dark lancets and the two flights returning to the same door.
import {B,V,M,turn,group,red,quad,arch,line,stroke} from '../../robarts/sussex-detail.js';
import {light,pane,room,surround} from '../../circle-west-masonry.js';
import {cut,entry,sign,downlight,guard,iron,zinc} from '../../robarts/huron-detail.js';
import {houseWall as wall,drip,pipe,directions} from './fabric.js';
import {drive} from './washington-lane.js';
import {westPorches} from '../../../../../simulation/campus/quad-west.js';
import {masseyRoof,apse} from './massey-roof.js';

const f=westPorches.massey;
const lime=red(0xe1d6c1),ivory=red(0xebe2cf),aged=red(0xd3c4ab),loss=red(0x99513d);
const ledge=new M(0xb9ac96,0.0216),buff=new M(0xd3c3a6,0.0212),stone=new M(0xe4d7bb,0.0212);
const black=new M(0x26252a,0.0218),stain=new M(0x506664,-7),grey=new M(0x3c4645,-6);
const dark=new M(0x423127,0.0218),back=new M(0x392c2e,0.0218),oak=new M(0xa78862,0.0218);
const brass=new M(0xaf9260,0.331),blue=new M(0x243143,0.162);
const h=7.421,w=10.166,d=16.827,c=w/2;
function worn(x,y,z,pattern){
  for(const [j,[dx,n]] of pattern.entries()){
    const a=x+dx*0.105,t=z+0.078*j;
    for(let k=0;k<n;k++){
      const b=a+k*0.21;
      B(b,y-0.016,t,b+0.203,y+0.004,t+0.069,k===0&&j%4===0?aged:loss);
    }
  }
}
function lancet(g,seed,front,boarded){
  const {x,r,low,z,rise}=g;
  surround(g,0.121,front?buff:dark,0,0.253);
  pane(g,0.224,front?stain:grey);
  room(g,seed,0.238,2.273,'chapel');
  B(x-r-0.177,-0.137,low-0.131,x+r+0.169,0.053,low,dark);
  for(const k of directions){
    const u=x+k*(r-0.032);
    B(u-0.038,0.157,low,u+0.041,0.238,z,black);
    for(const q of [u,x])B(q-0.047,-0.089,low-0.255,q+0.046,0.062,low-0.126,black);
    if(front){
      const a=x+k*(r+0.177);
      B(a-0.092,-0.099,z-0.083,a+0.093,0.018,z+0.008,stone);
      B(a-0.127,-0.14,z-0.043,a+0.126,0.067,z+0.054,buff);
    }
  }
  arch(x,0.161,z,r-0.058,rise-0.053,0.062,0.066,black,true,16,black);
  if(front)arch(x,-0.083,z,r+0.122,rise+0.122,0.067,0.143,stone,true,16,buff);
  const t=boarded?low+1.042:(z+low)*0.5;
  for(const a of [low,t,z-0.047])B(x-r,0.166,a,x+r,0.234,a+0.042,black);
  if(!front)B(x-0.024,0.168,low,x+0.024,0.226,z,black);
  // The roofed theatre has dark fabric behind the former sanctuary
  // lights. Keep the reveals open and the glazing in front of it.
  const fabric=new M(front?0x233435:0x634e38,0.0218);
  const n=front?11:15;
  for(let i=0;i<n;i++){
    const u=x-r+2*i*r/n,b=x-r+2*(i+1)*r/n;
    const a=new V(u,0.427+0.033*(i%2),low-0.026),q=new V(b,0.427+0.033*((i+1)%2),low-0.026);
    const top=z+rise+0.061;
    quad(a,q,new V(q.x,q.y,top),new V(a.x,a.y,top),fabric);
  }
  if(boarded){
    for(let i=0;i<5;i++){
      const a=x-r+0.061+(2*r-0.122)*i/5;
      B(a,0.182,low,a+(2*r-0.122)/5-0.009,0.201,t,oak);
    }
  }
}
function pilasters(x){
  for(const [z,top,r] of [[0.061,3.455,0.214],[3.491,5.325,0.192],[5.334,7.644,0.146]]){
    B(x-r,-r*1.457,z,x+r,0.029,top,ivory);
    B(x-r-0.018,-r*1.58,top-0.042,x+r+0.019,0.033,top+0.074,buff);
  }
}
// Small leaded panels flanking the steps, distinguishable in the
// winter front view. Pane colours are approximate.
function smallLights(x){
  const ivy=new M(0x51726a,0.168),teal=new M(0x43615d,0.168),amber=new M(0x946746,0.168);
  for(let i=0;i<4;i++){
    const u=x-0.406+i*0.271;
    for(let j=0;j<4;j++){
      const z=3.181+0.244*j,dx=0.11;
      const a=new V(u-dx,0.23,z),b=new V(u,0.23,z-0.11),c=new V(u+dx,0.23,z),d=new V(u,0.23,z+0.11);
      quad(a,b,c,d,i===j?amber:i%2?ivy:teal);
      for(const k of directions){
        stroke(u+k*dx,0.127,z,u,z+0.111,0.014,iron,0.016);
        stroke(u+k*dx,0.127,z,u,z-0.111,0.014,iron,0.016);
      }
    }
  }
}
function proscenium(){
  const door=entry(c,1.813,f.top,4.374,{trim:black,count:2,split:0,room:1.982,depth:0.241,wood:true});
  const left=light(c-2.382,1.122,5.513,6.889,0.937,true);
  const right={...left,x:c+2.382};
  const middle=light(c,1.855,5.518,8.035,1.684,true);
  const painted=g=>cut(g.x,g.r*2,g.low,g.z,{pointed:true,rise:g.rise,empty:true});
  const holes=[door,...[left,middle,right].map(painted)];
  for(const k of directions){
    const x=c+k*2.388;
    smallLights(x);
    holes.push(cut(x,1.087,2.998,4.157,{trim:black,count:2,tint:stain,split:3.694,sill:dark}));
    holes.push(cut(x,1.113,0.349,1.429,{trim:black,split:0,count:2,drape:'reed',tint:grey}));
    B(x-0.701,-0.116,2.857,x+0.697,0.016,2.998,dark);
    for(const a of [x-0.493,x,x+0.494])B(a-0.054,-0.102,2.667,a+0.052,0.039,2.913,black);
    for(let q=0;q<4;q++) {
      const u=x-0.407+q*0.273;
      stroke(u-0.137,0.103,3.706,u,3.941,0.016,iron);
      stroke(u,0.103,3.941,u+0.137,3.706,0.016,iron);
    }
  }
  // Three separate wall bands terminate at the stepped rake. The
  // middle lancet passes right through the eaves into the gable.
  const s=1.428,t=11.337-(11.337-7.974)*s/(w/2);
  wall(0,w,0.053,4.639,lime,holes.filter(g=>!g.empty),4100);
  wall(0,c-s,4.639,7.974,lime,[painted(left)],4111);
  wall(c+s,w,4.639,7.974,lime,[painted(right)],4112);
  wall(c-s,c+s,4.639,t,lime,[painted(middle)],4113);
  for(const [i,g] of [left,middle,right].entries())lancet(g,4130+i,true,i===1);
  for(const k of directions){
    const at=(u,z)=>new V(c+k*u,0,z);
    const a=at(w/2,7.974),b=at(s,7.974),q=at(s,t),r=at(0,11.337);
    if(k<0){quad(a,b,q,q,lime);quad(q,at(0,t),r,r,lime);}
    else{quad(b,a,q,q,lime);quad(at(0,t),q,r,r,lime);}
    for(let j=0;j<3;j++){
      const u=w/2-j*0.757,p=c+k*u,z=7.911+j*0.509;
      B(p-0.139,-0.058,z-0.453,p+0.137,0.251,z+0.229,ivory);
      B(p-0.167,-0.072,z+0.193,p+0.165,0.245,z+0.282,buff);
    }
    stroke(c+k*(w/2),-0.038,7.954,c,11.382,0.141,buff,0.341);
    pilasters(c+k*(w/2-0.047));
  }
  // Short rounded crest projecting above the ridge.
  for(let j=0;j<22;j++){
    const a=c-1.05+2.1*j/22,b=a+2.1/22;
    const z=11.029+0.884*Math.sqrt(1-((a+b-2*c)/2.1)**2);
    B(a,-0.082,10.624,b,0.393,z,lime);
    B(a,-0.104,z-0.053,b,0.407,z+0.01,buff);
  }
  worn(c-0.387,-0.087,11.135,[[1,2],[1,1],[-1,3],[0,4],[1,3],[2,2],[0,4],[1,2]]);
  worn(c-3.051,0,8.198,[[0,2],[1,1],[2,1],[0,2],[1,1],[1,2]]);
  worn(c+3.532,0,7.346,[[0,1],[-1,2],[0,2],[1,1]]);
}
function doors(){
  for(const k of directions){
    const x=c+k*0.439;
    B(x-0.383,0.134,f.top+0.092,x+0.383,0.163,4.299,black);
    for(const z of [2.385,2.918,3.459,3.994]){
      B(x-0.379,0.112,z-0.177,x+0.38,0.177,z+0.206,black);
      B(x-0.324,0.102,z-0.119,x+0.321,0.147,z+0.166,back);
    }
    B(x-0.047,0.094,3.449,x+0.048,0.149,3.503,brass);
    const u=c+k*1.224;
    B(u-0.228,-0.323,f.top,u+0.229,0.086,2.754,buff);
    line(u,-0.166,2.719,u,-0.166,4.496,0.167,stone,12,0.148);
    for(const [z,t,r] of [[2.737,0.079,0.203],[2.813,0.041,0.186],[4.389,0.077,0.194],[4.466,0.081,0.222]])
      line(u,-0.166,z,u,-0.166,z+t,r,buff,10);
    for(const s of directions)line(u+s*0.141,-0.339,4.521,u+s*0.141,-0.421,4.521,0.097,stone,10);
  }
  for(const [z,t,r,d,m] of [[4.536,0.082,1.529,0.391,ledge],[4.616,0.472,1.456,0.362,stone],
    [5.079,0.046,1.554,0.408,ledge],[5.124,0.154,1.664,0.462,buff],[5.271,0.076,1.731,0.518,stone]])
    B(c-r,-d,z,c+r,0.054,z+t,m);
  sign('STUDIO THEATRE',c,-0.383,4.728,2.632,0.207,black);
  downlight(c,-0.236,4.531,3.511,3.283);
  B(c-0.027,0.068,3.281,c+0.03,0.127,3.439,brass);
}
function flights(){
  const {a,b,top,front,rear,count,rise}=f;
  B(a,front,0.059,b,rear,top-0.115,ivory);
  B(a-0.043,front-0.069,top-0.117,b+0.042,rear,top,buff);
  for(const [k,x,width,run] of f.flights){
    const u=k<0?a:b;
    for(let j=1;j<count;j++){
      const p=u+k*j*run,t=top-j*rise;
      B(p,x-width/2,0.06,p-k*run,x+width/2,t,ledge);
      B(p+k*0.021,x-width/2,t-0.052,p-k*run,x+width/2,t,stone);
      B(p,front,0.058,p-k*run,front+0.267,t+0.118,ivory);
      B(p,-0.223,0.081,p-k*run,0,t+0.045,lime);
    }
    stroke(u,front-0.023,top+0.126,u+k*(count-1)*run,f.pad+0.235,0.107,buff,0.342);
    const h=top+0.934;
    for(const y of [x+0.812,front+0.129]){
      line(u,y,h,u+k*(count-1)*run,y,h-(count-1)*rise,0.033,iron,7);
      for(let j=0;j<count;j+=5){
        const p=u+k*j*run,z=top-j*rise;
        B(p-0.024,y-0.026,z,p+0.024,y+0.025,z+0.963,iron);
      }
    }
    const p=u+k*0.077;
    B(p-0.262,front-0.038,top-0.397,p+0.251,front+0.411,top+0.929,lime);
    B(p-0.298,front-0.091,top+0.923,p+0.293,front+0.434,top+1.027,buff);
  }
  for(const z of [top+0.25,top+0.922])line(a,front+0.118,z,b,front+0.118,z,0.032,iron,6);
  for(const x of [a+0.418,c,b-0.418])line(x,front+0.118,top,x,front+0.118,top+0.917,0.027,iron,6);
}
function aisle(seed){
  const lamps=[3.089,6.583,10.101,13.632].map(x=>light(x,1.661,3.308,5.631,0.883,true));
  const lower=lamps.map(t=>cut(t.x,1.698,0.341,1.528,{trim:black,split:0,count:2,tint:grey,drape:'slat'}));
  wall(0,d,0.043,h,lime,[...lamps.map(g=>({...g,empty:true})),...lower],seed);
  for(const [i,g] of lamps.entries()){
    lancet(g,seed+i,false,false);
    for(const dx of [-0.495,0,0.495]){
      B(g.x+dx-0.043,-0.025,1.531,g.x+dx+0.043,0.044,1.734,dark);
    }
  }
  for(const x of [1.186,4.811,8.368,11.819,15.546]){
    B(x-0.201,-0.198,0.074,x+0.217,0.045,h-0.173,ivory);
    B(x-0.229,-0.219,0.058,x+0.241,0.052,0.279,aged);
    B(x-0.218,-0.234,h-0.261,x+0.222,0.038,h-0.139,buff);
  }
  drip(0,d,0,h-0.197,0.167,0.146,dark);
  for(let j=0;j<35;j++){
    const x=0.266+0.479*j;
    B(x-0.046,-0.347,h-0.106,x+0.043,0.089,h+0.012,black);
  }
  for(const x of [0.282,16.658])pipe(x,0,0.116,h,black);
}
function court(){
  // An empty bench, stone blocks and the railing in front of the
  // basement. Keep both approaches to the raised entrance clear.
  const timber=new M(0x403537,0.0218);
  for(const k of directions){
    const x=c+2.284*k;
    B(x-0.298,-3.869,0.101,x+0.306,-3.303,0.602,ledge);
    B(x-0.344,-3.911,0.581,x+0.343,-3.26,0.686,buff);
  }
  for(const x of [c-1.042,c+1.042]){
    B(x-0.027,-3.482,0.153,x+0.029,-3.418,0.582,iron);
    B(x-0.034,-3.49,0.522,x+0.031,-3.017,0.579,iron);
    B(x-0.029,-3.116,0.146,x+0.027,-3.033,1.034,iron);
  }
  for(let j=0;j<6;j++){
    const y=-3.491+j*0.089;
    B(c-1.198,y,0.576,c+1.198,y+0.081,0.619,timber);
    B(c-1.198,-3.109,0.652+j*0.071,c+1.198,-3.068,0.709+j*0.071,timber);
  }
  B(7.936,-5.781,0.141,9.883,-3.671,0.218,ledge);
  B(8.042,-5.711,0.212,9.784,-3.72,0.232,black);
  for(let j=0;j<16;j++){
    const p=-5.672+j*0.127;
    B(8.041,p,0.228,9.786,p+0.028,0.244,zinc);
  }
  guard(7.892,9.921,-5.779,0.156,1.125,iron,0.097);
  guard(7.899,9.924,-3.615,0.156,1.127,iron,0.097);
  for(const x of [7.936,9.884])turn(x,-5.778,1,()=>guard(0,2.206,0,0.156,1.127,iron,0.108));
  turn(0.073,-0.022,0,()=>{
    B(0.155,-0.174,2.631,0.903,-0.057,3.629,black);
    B(0.201,-0.179,2.717,0.861,-0.083,3.591,blue);
    sign('4',0.541,-0.192,3.118,0.178,0.259,buff);
    sign('GLEN MORRIS',0.546,-0.199,2.848,0.594,0.089,stone);
  });
  pipe(w-0.624,0,0.136,5.793,zinc,0.022);
  for(const k of directions){
    const x=c+k*3.589;
    B(x-0.087,-0.127,5.666,x+0.081,0.011,5.952,black);
    line(x,-0.092,5.759,x,-0.871,5.929,0.025,iron,6);
    line(x,-0.746,5.871,x,-0.746,5.972,0.118,black,9,0.056);
    line(x,-0.746,5.87,x,-0.746,5.855,0.084,buff,9);
  }
  B(w-0.746,-0.171,1.52,w-0.498,0.015,1.886,zinc);
  line(w-0.622,-0.172,1.729,w-0.622,-0.224,1.729,0.082,stone,8);
}
export function massey(){
  group('格伦莫里斯街四号剧场 · Luella Massey Studio Theatre');
  turn(f.x,f.y,0,()=>{
    proscenium();
    doors();
    flights();
    court();
    turn(w,0,1,()=>aisle(4113));
    turn(0,d,3,()=>aisle(4123));
    masseyRoof(w,d,h);
    apse(w,d,h,lime);
    drive(w+0.101,-0.414,w+2.179,23.071,0.147,2);
  });
}
