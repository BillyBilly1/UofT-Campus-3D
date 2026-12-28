// 657 and 659 Spadina share a continuous roof, but the rear wings step
// twice. The 2024 orthophoto distinguishes a board deck in the north,
// an older roof court to the south and an inset above their shared
// entrance. Film 163 at 1641.2 s supplies the north bay and veranda.
import { B,V,M,turn,group,quad,line,red,stroke } from '../../robarts/sussex-detail.js';
import { cut,entry,guard,sign,bed,intake,zinc,iron,downlight } from '../../robarts/huron-detail.js';
import { houseWall as wall,drip,directions,meter,sheet,vent,tar,sideGuard,treads } from './fabric.js';
import { serviceWall,utility,bedroom,rearDoor,slate,grey,white,shade,rain,valleyRoof } from './washington-parts.js';
import { stack } from './washington-roof.js';
import { archRing,boxCooler } from './sussex-leads.js';
import { drive } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
const f=westPorches.spadinaCourts, w=11.745,d=14.303,h=7.913,z=11.328;
const brick=red(0x984a37), dark=red(0x763d30),orange=red(0xaa5136),back=red(0x88483b);
const slatewood=new M(0x433834,0.0218),ash=new M(0x9c8064,0.0218),mortar=new M(0xb49a7d,0.0216);
const blue=new M(0x32434a,0.0218),timber=new M(0xa88560,0.0218),washed=new M(0xc3b8a6,0.0218);
const sill=new M(0x967f6e,0.0214),sheeting=new M(0x767577,0.317),camp=new M(0x683732,0.0218);
function outer(c,a,b,north){
  const lower=cut(c,north?1.873:1.674,1.673,3.896,{trim:slatewood,depth:0.181,split:3.334,
    count:north?2:1,drape:north?'parted':'slat',room:1.86});
  const upper=cut(c,north?1.762:1.721,4.951,6.703,{rise:0.527,arch:orange,trim:blue,
    depth:0.173,count:2,split:5.829,drape:north?'reed':'parted'});
  wall(a,b,0.058,h,north?brick:dark,[lower,upper],north?6591:6571);
  B(a,-0.036,0.064,b,0.118,0.809,sill);
  drip(a,b,0,0.813,0.117,0.151,mortar);
  for(const t of [1.236,1.458,4.322,4.458,7.559])drip(a,b,0,t,0.049,0.078,dark);
  B(c-1.11,-0.028,3.894,c+1.108,0.043,4.138,orange);
  for(let i=0;i<21;i++)B(c-1.094+i*0.107,-0.056,3.904,c-1.079+i*0.107,0.004,4.131,mortar);
  archRing(c,upper.r,upper.z,upper.rise,0.197,orange,mortar,false);
  for(const g of [lower,upper]){
    drip(g.x-g.r-0.112,g.x+g.r+0.115,0,g.low-0.142,0.161,0.068,sill);
    for(const k of directions){
      const x=c+(g.r-0.331)*k;
      B(x-0.027,0.091,g.low,x+0.028,0.192,g.z,slatewood);
    }
  }
  if(north)boxCooler(c,6.267,0.672,0.461);
  for(const [x,k] of [[a,3],[b,1]]){
    turn(x,k===3?1.501:0,k,()=>{
      const lite=cut(0.748,0.601,5.019,6.964,{trim:blue,split:5.973,drape:'reed'});
      wall(0,1.502,0.049,h,dark,[lite],6572+k);
      for(const t of [1.236,1.458,4.322,4.458,7.559])drip(0,1.502,0,t,0.049,0.078,brick);
      drip(0.291,1.194,0,6.968,0.067,0.136,orange);
    });
  }
  B(a,-0.131,h-0.214,b,0.07,h-0.072,slatewood);
  for(let i=0;i<12;i++){
    const u=a+(b-a)*(i+0.5)/12;
    B(u-0.057,-0.156,h-0.302,u+0.053,0.044,h-0.062,slatewood);
  }
}
function porch(){
  const l=4.031,r=8.292,deck=4.539;
  const holes=[];
  for(const [c,p] of [[5.334,slatewood],[6.988,camp]]){
    holes.push(entry(c,1.021,f.top,3.543,{rise:0.263,trim:p,split:3.176,arch:dark,depth:0.194,wood:true}));
    holes.push(entry(c,0.976,deck,6.896,{trim:c<6?blue:white,split:6.648,depth:0.157,wood:true}));
  }
  for(const x of [4.421,7.903])
    holes.push(cut(x,0.414,1.619,3.228,{trim:white,split:2.563,drape:'reed'}));
  wall(l,r,0.075,h,brick,holes,6576);
  for(const x of [5.334,6.988]){
    const s=x<6?'659':'657';
    sign(s,x,0.121,3.284,0.351,0.126,white);
    archRing(x,0.51,3.543,0.263,0.174,orange,mortar,false);
    B(x-0.176,0.096,1.583,x+0.176,0.137,1.652,washed);
    downlight(x,-0.656,4.261,2.129,2.943);
  }
  treads(f,white,shade);
  // The shared post seats on a closed stringer between the stair runs.
  B(6.058,-2.588,0.109,6.26,-1.463,0.347,dark);
  for(const x of [4.226,6.159,8.088]){
    for(const k of directions)stroke(x,-1.427,3.877,x+k*0.32,4.236,0.047,white,0.067);
  }
  B(l,f.front,0.125,r,0.081,f.top-0.091,dark);
  B(l,-1.623,4.258,r,0.082,deck,slatewood);
  drip(l-0.037,r+0.038,-1.619,4.453,0.069,0.086,iron);
  guard(l+0.077,r-0.08,-1.604,deck,0.961,white,0.119);
  for(const x of [l+0.204,6.159,r-0.207]){
    B(x-0.075,-1.501,f.top,x+0.075,-1.345,4.299,white);
    for(const [t,a,b] of [[f.top,0.104,0.394],[4.086,0.101,0.166],[4.214,0.138,0.074]])
      B(x-a,-1.423-a,t,x+a,-1.423+a,t+b,washed);
  }
  guard(l+0.136,5.116,-1.473,f.top,0.818,white,0.102);
  guard(7.206,r-0.12,-1.473,f.top,0.818,white,0.102);
  drive(4.833,-3.943,7.479,-2.388,0.154,1);
  for(const [a,b] of [[0.098,3.836],[8.394,11.521]]){
    bed(a,-2.529,b,-1.666,0.416,0.818,a<1?159:157);
    B(a,-2.669,0.108,b,-2.529,0.458,brick);
    B(a-0.048,-2.694,0.415,b+0.023,-2.502,0.512,mortar);
  }
}
function courses(){
  turn(0,-1.501,0,()=>outer(1.937,0,4.031,true));
  turn(0,-1.501,0,()=>outer(10.082,8.292,w,false));
  porch();
  turn(0,d,3,()=>serviceWall(0,d,h,back,[bedroom(1.872),utility(4.221),bedroom(4.204),
    bedroom(8.423),utility(11.761)],6598,[0.389,13.935]));
  turn(w,0,1,()=>serviceWall(0,d,h,brick,[utility(3.172),bedroom(3.182),utility(11.389),
    bedroom(11.358)],6578,[1.179,13.924]));
}
function roof(){
  const a=1.899,b=9.778,fore=-1.615,cap=2.324;
  // Behind the paired gable brows, side peaks break at the two stack
  // heads. Their ridges meet the upper deck on different alignments.
  sheet(a,b,cap,d,z,tar,1.317,sheeting);
  const front=(x,r,t)=>[x,r,-1.642,z-0.107,cut(x,1.139,h+0.238,9.564,
    {trim:t,split:8.973,count:2,drape:'slat'}),brick,t,null,9.693];
  valleyRoof(0,w,fore,cap,null,h,z,grey,[front(2.059,1.719,slatewood),front(9.996,1.476,blue)],
    6580,slatewood,false,false);
  const side=(x,r)=>[x,r,-0.122,z-0.238,cut(x,1.008,h+0.329,9.671,
    {trim:washed,count:2,split:9.139,drape:'parted'}),shade,slatewood,null,9.772];
  turn(w,0,1,()=>valleyRoof(cap,d,0,w-b,null,h,z,slate,[side(5.987,1.272)],6581,slatewood,false,false));
  turn(0,d,3,()=>valleyRoof(0,d-cap,0,a,null,h,z,slate,[side(d-6.237,1.127)],6585,slatewood,false,false));
  for(const [u,k] of [[0,a],[w,b]]){
    const i=new V(u,fore,h),j=new V(u,cap,h),p=new V(u,cap,z),q=new V(k,cap,z);
    if(!u){quad(j,i,p,p,grey);quad(q,p,j,j,grey);}
    else{quad(i,j,p,p,grey);quad(p,q,j,j,grey);}
    line(u,fore,h,u,cap,z,0.059,iron,5);
  }
  B(0,fore,h-0.093,w,d-0.034,h,slatewood);
  for(const [x,y,t] of [[0.333,3.178,11.65],[11.492,3.773,11.871],[0.293,8.057,11.47]])
    stack(x,y,h-0.128,t,dark,0.461,0.784,mortar);
  turn(w,d,2,()=>{
    const doors=[entry(w-2.992,0.941,6.873,9.047,{trim:slatewood,wood:true,split:8.792}),
      entry(w-7.711,0.991,6.873,9.021,{trim:blue,wood:true,split:8.763})];
    wall(w-b,w-a,6.813,z,back,[...doors,
      bedroom(5.942,0.789,7.416,9.179),bedroom(7.21,0.652,7.517,9.171)],6585);
    for(const x of [w-2.992,w-7.711]){
      B(x-0.625,-0.219,9.135,x+0.625,0.043,9.232,sheeting);
      for(const k of directions)B(x+k*0.512-0.042,-0.05,6.891,x+k*0.512+0.041,0.119,9.127,sill);
    }
    wall(0,w-b,0.051,h,back,[],6587);
    wall(w-a,w,0.051,h,back,[],6588);
    wall(w-b,w-a,0.051,6.815,back,[],6589);
    for(const [x,u] of [[0,w-b],[w,w-a]]){
      const p=new V(Math.min(x,u),0,h),q=new V(Math.max(x,u),0,h),t=new V(u,0,z);
      quad(p,q,t,t,back);stroke(x,-0.053,h,u,z,0.099,rain,0.083);
    }
  });
}
function east(){
  const a=0.821,b=5.181,c=10.429,t=21.697,s=19.879,deck=6.873;
  for(const [l,r,end,mat,door] of [[a,b,t,orange,1.743],[b,c,s,back,1.193]]){
    turn(r,end,2,()=>{
      const v=r-l;
      serviceWall(0,v,deck,mat,[rearDoor(door,0.87),utility(v-0.99),
        bedroom(0.893),bedroom(v-1.158)],6595,[0.279]);
      meter(door+0.611,0,1.639);
    });
    const north=l===a;
    const start=d;
    turn(north?l:r,north?end:start,north?3:1,()=>{
      const length=end-start;
      serviceWall(0,length,deck,mat,[utility(1.364),bedroom(1.389),bedroom(length-1.287)],6597,[2.855]);
    });
    sheet(l,r,d,end,deck,north?timber:grey,north?0.175:0.881,north?ash:rain);
    guard(l,r,end-0.053,deck,0.991,north?slatewood:iron,0.149);
    for(const x of [l+0.047,r-0.047])sideGuard(x,d,end,deck,iron,0.969);
    const x=r-door;
    drive(x-0.774,end,x+0.759,24.089,0.149,1);
  }
  turn(b,s,1,()=>serviceWall(0,t-s,deck,back,[],6599));
  // A round table and two seats can be made out on the light north
  // terrace; the dark south court is occupied by the vent and roof box.
  // Low curb and the cap enclosing the rooftop service lines.
  for(const [x,u,t] of [[a,b,21.697],[b,c,19.879]])B(x,t-0.069,deck,u,t+0.038,deck+0.101,sill);
  for(const x of [5.703,7.581]){
    line(x,14.332,deck+0.487,x,16.689,deck+0.487,0.036,rain,6);
    line(x,16.689,deck+0.487,x,16.689,deck+0.119,0.036,rain,6);
    B(x-0.128,16.577,deck,x+0.116,16.844,deck+0.149,timber);
  }
  const x=2.084,y=16.742;
  line(x,y,deck,x,y,deck+0.737,0.071,iron,7);
  line(x,y,deck+0.719,x,y,deck+0.793,0.529,washed,14);
  for(const k of directions){
    const q=y+k*0.841;
    B(x-0.219,q-0.204,deck+0.409,x+0.219,q+0.216,deck+0.478,slatewood);
    B(x-0.218,q+k*0.19-0.025,deck+0.452,x+0.221,q+k*0.19+0.024,deck+0.891,slatewood);
    for(const s of directions)for(const t of directions)
      B(x+s*0.173-0.022,q+t*0.154-0.023,deck,x+s*0.173+0.024,q+t*0.154+0.026,deck+0.423,iron);
  }
  vent(9.58,16.239,deck,0.463,0.168);
  B(8.237,d+0.219,deck,10.163,16.043,8.229,sheeting);
  turn(9.281,16.046,2,()=>intake(0,0,7.643,1.317,0.673,iron));
}
export function spadinaCourts(){
  group('史巴丹拿道白廊与双露台 · 657 and 659 Spadina courtyard houses');
  turn(f.x,f.y,3,()=>{courses();roof();east();});
}
