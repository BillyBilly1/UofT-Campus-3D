import { M,V,group,block,B,rod,pole,quad,wall,sign,frame,stone,steel,mortar,navy,chalk } from './west/details.js';
import { stair } from './west/stairs.js';
import { readingRoof } from './west/library.js';
import { emitter } from './design.js';

const bronze=new M(0x292625,0.36),grit=new M(0xa59b8d,0.0214),cedar=new M(0x82604b,0.0218);

function threeGlobes(x,y,z){
  const bulb=new M(0xffedcf,1.63);
  B(x-0.45,y-0.427,z-0.093,x+0.45,y+0.427,z+0.852,stone);
  B(x-0.49,y-0.469,z+0.831,x+0.49,y+0.469,z+0.948,grit);
  for(const [l,h,r,b] of [[0.92,1.11,0.275,0.243],[1.09,1.38,0.214,0.096],[1.33,2.516,0.094,0.071],
    [2.478,2.688,0.117,0.187],[2.637,2.984,0.152,0.06]])
    rod(new V(x,y,z+l),new V(x,y,z+h),r,bronze,10,b);
  for(const t of [-1,0,1]){
    const u=x+t*0.312,h=z+(t?2.987:3.271);
    rod(new V(x,y,z+2.531),new V(u,y,h-0.232),0.069,bronze);
    pole(u,y,h-0.267,h-0.123,0.122,bronze,8);
    for(let j=-3;j<3;j++){
      const a=j*Math.PI/6,b=a+Math.PI/6;
      rod(new V(u,y,h+0.191*Math.sin(a)),new V(u,y,h+0.191*Math.sin(b)),
        Math.max(0.002,0.191*Math.cos(a)),bulb,10,Math.max(0.002,0.191*Math.cos(b)));
    }
  }
  emitter(new V(x,y,z+3.14),8.11,5.61,0xffe1b2,2);
  block(x-0.46,y-0.439,x+0.46,y+0.439);
}

function eastStair(){
  const x=442.295,y=-369.11;
  stair(3);
  // The bottom six treads are wider than the flight up to the entrance.
  for(const s of [-1,1]){
    for(let i=0;i<6;i++){
      const d=y-7.028+i*0.342,h=0.174+0.152*(i+1);
      const a=x+3.15*s,b=x+5.62*s;
      B(Math.min(a,b),d,0.071,Math.max(a,b),d+0.342,h,grit);
    }
    const u=x+s*4.243;
    B(u-1.093,y-4.976,0.047,u+1.093,y-3.017,1.086,grit);
    threeGlobes(u,y-4.128,1.086);
    B(x+s*5.426-0.196,y-6.994,0.071,x+s*5.426+0.196,y-3.017,1.087,stone);
  }
  rod(new V(x,y-1.898,3.384),new V(x,y-7.061,1.103),0.035,bronze);
  for(let i=0;i<6;i++){
    const d=y-1.898-i*1.032;
    rod(new V(x,d,2.392-i*0.456),new V(x,d,3.394-i*0.456),0.024,bronze);
  }
  block(x-0.041,y-7.071,x+0.041,y-1.865);
}

function crescentSeat(){
  // #174 75 s. A low arc of timber slats at the west forecourt.
  const point=(i,d,z)=>new V(397.46+Math.cos(1.958+i*0.0982)*d,-376.76+Math.sin(1.958+i*0.0982)*d,z);
  for(let i=0;i<19;i++){
    for(const [u,v,l,h,m] of [[4.15,4.819,0.127,0.537,stone],[4.109,4.34,0.531,0.607,cedar],
      [4.348,4.579,0.531,0.607,cedar],[4.591,4.832,0.531,0.607,cedar]]){
      quad(point(i,u,h),point(i,v,h),point(i+1,v,h),point(i+1,u,h),m);
      quad(point(i,v,l),point(i+1,v,l),point(i+1,v,h),point(i,v,h),m);
      quad(point(i,u,h),point(i+1,u,h),point(i+1,u,l),point(i,u,l),m);
      if(i===0)quad(point(i,u,l),point(i,v,l),point(i,v,h),point(i,u,h),m);
      if(i===18)quad(point(i+1,u,h),point(i+1,v,h),point(i+1,v,l),point(i+1,u,l),m);
    }
    const p=point(i+0.5,4.5,0);
    block(p.x-0.287,p.y-0.298,p.x+0.287,p.y+0.298);
  }
}

export function koffler(){
  group('214 College / Koffler, College forecourt & St George doors');
  readingRoof();
  eastStair();
  // The stair is almost a full storey above the lawn. Keep the collision
  // plane between the stone jambs instead of leaving a gap at the sill
  // where the surface solver switches from the landing back to ground.
  block(441.07,-369.048,443.52,-368.477);
  block(397.97,-368.59,400.34,-368.109);
  block(449.137,-308.38,449.588,-306.04);
  stair(5);
  bookRamp();
  B(397.536,-369.101,0.105,400.796,-368.553,0.294,grit);
  // The right hand return of the St George entry leads down to the north.
  B(449.591,-311.298,0.038,456.83,-301.08,0.157,grit);
  for(let j=0;j<7;j++)B(449.63+j,-311.31,0.148,449.651+j,-301.03,0.163,mortar);
  for(const [x,u] of [[391.662,406.188],[435.69,449.668]]){
    B(x,-383.369,0.041,u,-367.001,0.174,grit);
    for(let i=1;i<8;i++)B(x,-383.374+1.864*i,0.172,u,-383.355+1.864*i,0.179,mortar);
    for(let i=1;i<7;i++)B(x+1.913*i,-383.357,0.166,x+1.913*i+0.024,-369.178,0.181,mortar);
  }
  // No central staircase. The grass and its curb extend across the
  // five metre gap formerly occupied by a fictitious central path.
  B(406.188,-381.88,0.038,435.69,-370.082,0.204,grit);
  B(406.326,-381.738,0.186,435.575,-370.246,0.236,new M(0x607741,0.0217));
  for(let i=0;i<22;i++)B(406.382+1.312*i,-381.89,0.135,406.412+1.312*i,-381.739,0.212,mortar);
  B(405.688,-370.088,0.079,435.78,-366.948,0.161,stone);
  crescentSeat();
  const f=wall(447,-381.39,395,-381.39);
  for(const x of [410.39,433.21]){
    const t=447-x;
    for(const s of [-1,1])pole(x+0.574*s,-381.39,0.221,1.936,0.036,frame,6);
    f.ledge(t-0.663,t+0.663,0.723,1.844,-0.067,0.071,navy);
    f.ledge(t-0.678,t+0.678,1.854,1.94,-0.094,0.093,steel);
    sign(f,'UNIVERSITY OF TORONTO',t,1.491,1.213,0.097,0.082,chalk);
    sign(f,'214 COLLEGE STREET',t,1.123,1.101,0.099,0.083,chalk);
    block(x-0.62,-381.45,x+0.62,-381.31);
  }
  // Cast stone walls separating the accessible walk from the loading lane.
  B(388.23,-372.02,0.037,392.42,-320.73,0.164,grit);
  for(const [x,y,u,v] of [[388.26,-367.44,388.62,-349.16],[388.21,-346.55,388.63,-332.45],
    [391.66,-349.25,392.02,-329.64],[389.01,-328.51,389.43,-320.63]]){
    B(x,y,0.038,u,v,0.72,stone);
    B(x-0.054,y,0.71,u+0.054,v,0.833,grit);
    block(x,y,u,v);
    for(let t=y+1.45;t<v;t+=1.496)B(x-0.057,t,0.202,u+0.057,t+0.013,0.841,mortar);
  }
  for(let t=-370.32;t< -321.2;t+=1.42)B(388.73,t,0.155,391.53,t+0.016,0.173,mortar);
}

function bookRamp(){
  // East facade in EVOQ H-02 and H-03. The rails turn from the upper
  // platform to the north and the path joins the St George walk again.
  const a=449.811,b=451.539,y=-304.883,end=-297.176,lo=0.153,hi=0.773;
  const A=new V(a,y,hi),B0=new V(b,y,hi),C=new V(b,end,lo),D=new V(a,end,lo);
  quad(A,B0,C,D,grit);
  quad(A,D,new V(a,end,0.036),new V(a,y,0.036),stone);
  quad(B0,new V(b,y,0.036),new V(b,end,0.036),C,stone);
  B(a,end,0.046,456.251,end+1.663,lo,grit);
  for(const x of [a,b]){
    for(let j=0;j<=6;j++){
      const z=hi+(lo-hi)*j/6,t=y+(end-y)*j/6;
      rod(new V(x,t,z-0.05),new V(x,t,z+0.944),0.025,bronze,6);
    }
    for(const h of [0.51,0.93])rod(new V(x,y,hi+h),new V(x,end,lo+h),0.033,bronze,7);
    block(x-0.038,y+0.017,x+0.038,end-0.024);
  }
  B(382.754,-367.27,0.041,388.27,-340.05,0.142,grit);
  for(let j=0;j<17;j++){
    const v=-367.2+1.562*j;
    B(382.758,v,0.135,388.26,v+0.017,0.146,mortar);
  }
  B(383.24,-364.46,0.083,383.55,-343.84,0.489,stone);
  block(383.24,-364.46,383.55,-343.84);
  for(const [u,v] of [[385.782,-360.62],[386.057,-349.626],[385.743,-357.24]]){
    B(u-0.638,v-0.638,0.124,u+0.638,v+0.638,0.158,mortar);
  }
}
