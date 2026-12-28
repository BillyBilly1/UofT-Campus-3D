// The gold porch to 32/34 Sussex stands BETWEEN the canted bays. The
// eastern bay projects further into the garden than its neighbour. The
// paired white dormer has a flat cap, not the gable at 28/30 next door.
import { B,M,V,X,Y,Z,red,face,quad,stroke,line,group,turn,arch } from '../../robarts/sussex-detail.js';
import { cut,ivory,iron,zinc,sill,guard,downlight,intake,entry,bed } from '../../robarts/huron-detail.js';
import { houseWall as wall,drip,directions,pipe,cellar,jack,sideGuard,segment,
  meter,vent,sheet,tar,sash,ashlar } from './fabric.js';
import { hung,utility,serviceWall,frontDoor,numbered,verandaPier,rearDoor,
  white,cream,grey,slate,shade,stone,rain } from './washington-parts.js';
import { maple,oak,graphite,alum,balcony,openSteps,boxDormer } from './sussex-timber.js';
import { crossRoof,glassCap,stack } from './washington-roof.js';
import { drive,woodFence } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const f=westPorches.sussex3234;
const redBrick=red(0xa14630),tomato=red(0xae5035),burnt=red(0x86412d);
const wallSide=red(0x924633),clay=red(0x80443a),kitchen=red(0x904d3e);
const concrete=new M(0xb0a992,0.0214),keystone=new M(0xd9ccb1,0.0212);
const buff=new M(0xbaa672,0.0218),tusk=new M(0xd2bd85,0.0218),lacquer=new M(0x343434,0.0218);
const recess=new M(0x23252a,0.313),nut=new M(0x5f4134,0.0218),lead=new M(0x414045,0.292);
const redBed=new M(0x8c4432,0.0214),membrane=new M(0x746f6a,0.0214);
const eave=7.213,peak=10.432,width=11.345,front=10.042;
function bay(points,courses,seed) {
  for(let i=0;i<3;i++){
    segment(...points[i],...points[i+1],w=>{
      const [a,b,l,u,d1,d2,m]=courses[i];
      const c=w/2;
      const lights=[hung(c,a,1.193,l,d1,white,{split:2.596}),hung(c,b,4.329,u,d2,white,{split:5.731})];
      if(i===1)lights.push(cellar(c,0.828,0.217,0.517,1,lacquer));
      wall(0,w,0.024,eave,m,lights,seed+i);
      for(const g of lights.slice(0,2)) {
        const r=g.r;
        B(c-r-0.084,-0.091,g.low-0.123,c+r+0.063,0.129,g.low,keystone);
        jack(c,0,g.z,2*r,redBed,null,0.211);
        B(c-r-0.052,-0.034,g.z+0.217,c+r+0.064,0.071,g.z+0.264,burnt);
        for(const k of directions){
          const x=c+k*r;
          B(x-0.036,0.067,g.low,x+0.037,0.163,g.z,white);
          B(x-0.047,0.039,g.z-0.077,x+0.047,0.135,g.z-0.021,cream);
        }
      }
      const h=3.682;
      for(const y of [h,h+0.358])drip(0,w,0,y,0.095,0.083,burnt);
      // Brick panels divided by slim vertical keys at both arrises.
      const n=Math.round(w/0.124);
      for(let j=0;j<n;j++){
        const x=w*j/n;
        quad(new V(x+0.006,-0.061,h+0.089),new V(x+w/n-0.004,-0.061,h+0.089),
          new V(x+w/n-0.004,-0.061,h+0.337),new V(x+0.006,-0.061,h+0.337),j%2?redBrick:tomato);
      }
      for(const x of [0,w])B(x-0.037,-0.078,h-0.036,x+0.036,0.026,h+0.472,burnt);
      drip(0,w,0,0.811,0.094,0.071,stone);
      drip(0,w,0,0.884,0.071,0.064,wallSide);
      if(i!==1)B(0,-0.031,0.062,w,0.047,0.803,stone);
      for(const z of [6.992,7.063])drip(0,w,0,z,0.104,0.072,burnt);
    });
  }
}
function street(){
  bay([[0,-0.093],[1.074,-0.976],[2.841,-0.976],[3.88,-0.086]],[
    [0.792,0.794,3.297,6.497,'slat','reed',redBrick],
    [0.873,0.885,3.299,6.51,'parted','parted',tomato],
    [0.776,0.779,3.299,6.52,'curtain','slat',redBrick],
  ],3400);
  bay([[7.519,-0.116],[8.506,-1.657],[10.332,-1.657],[width,-0.128]],[
    [0.831,0.847,3.363,6.526,'parted','slat',redBrick],
    [0.873,0.896,3.372,6.541,'reed','parted',tomato],
    [0.801,0.811,3.331,6.538,'reed','curtain',redBrick],
  ],3200);
  const l=frontDoor(4.943,1.152,f.top,nut,buff,false);
  const r=frontDoor(6.514,1.14,f.top,nut,buff,false);
  wall(3.876,7.527,0.069,eave,redBrick,[
    l,r,hung(4.833,0.872,4.358,6.548,'slat',white),hung(6.574,0.876,4.361,6.551,'curtain',white),
  ],3207);
  turn(3.884,-0.093,1,()=>wall(0,0.132,0.069,eave,redBrick,[],3210));
  turn(7.521,0.021,3,()=>wall(0,0.152,0.069,eave,redBrick,[],3211));
  numbered(l,34,-1,1);numbered(r,32,1,1);
  for(const x of [4.833,6.574]){
    jack(x,0,6.552,0.878,burnt,null,0.198);
    B(x-0.541,-0.117,4.251,x+0.537,0.134,4.358,white);
  }
  B(5.654,-0.074,0.431,5.791,0.014,eave,wallSide);
  drip(3.856,7.574,0,6.971,0.107,0.091,burnt);
  // Low-pitched black porch canopy, six brackets and round buff columns.
  openSteps(f,oak,maple);
  for(const x of [4.019,5.728,7.482]){
    const y=-1.957;
    B(x-0.208,y-0.206,0.122,x+0.216,y+0.207,1.431,redBrick);
    B(x-0.253,y-0.229,1.419,x+0.257,y+0.242,1.563,keystone);
    B(x-0.225,y-0.205,1.548,x+0.235,y+0.223,1.61,wallSide);
    verandaPier(x,y,1.582,3.308,buff,true);
    B(x-0.173,y-0.179,3.244,x+0.18,y+0.191,3.327,tusk);
    for(const k of directions)B(x+k*0.198-0.027,-2.216,3.198,x+k*0.197+0.027,-1.917,3.444,buff);
  }
  B(3.603,-2.314,3.312,7.82,0.021,3.414,buff);
  for(let i=0;i<13;i++){
    const y=-2.211+0.176*i;
    B(3.617,y,3.291,7.784,y+0.032,3.351,tusk);
  }
  for(const [x,a,b] of [[3.178,0.134,3.737],[7.792,-0.564,8.537]]){
    B(x,-2.319,3.321,b,a,3.427,tusk);
    B(x,-2.329,3.412,b,a,3.517,buff);
  }
  B(3.154,-2.391,3.362,8.569,-2.207,3.538,tusk);
  B(3.117,-2.413,3.518,8.607,-2.306,3.599,graphite);
  const corner=(x,y)=>new V(x,y,3.596+(y+2.433)*0.059);
  quad(corner(3.103,-2.433),corner(8.616,-2.433),corner(8.616,0.046),corner(3.103,0.046),lead);
  for(let i=0;i<15;i++) {
    const x=3.117+i*0.391;
    line(x,-2.434,3.603,x,0.052,3.754,0.022,alum,5);
  }
  for(const x of [4.972,6.478]){
    B(x-0.121,-1.221,3.20,x+0.123,-0.971,3.302,lacquer);
    B(x-0.08,-1.179,3.178,x+0.083,-1.003,3.224,new M(0xffcb78,1.871));
    downlight(x,-1.092,3.174,2.308,3.727);
  }
  for(const [x,d] of [[3.688,-0.491],[7.743,-1.036]]){
    sideGuard(x,-2.077,d,f.top,maple,0.872);
    B(x-0.055,-2.1,1.508,x+0.056,d,1.577,oak);
  }
  drive(5.093,-9.492,6.211,-3.214,0.147,1);
  drive(4.099,-3.492,7.124,-2.699,0.141,1);
  drive(7.089,-3.531,12.079,-2.791,0.131,1);
  drive(11.332,-2.792,12.047,9.508,0.132,3);
}
// Pierced gothic verge with a circular fan above the attic sash. Four
// short verticals and two crossing members sit below the eave on each side.
function brace(x,y,r,z,high,m){
  const a=high-1.364;
  for(const k of directions) {
    const u=x+k*r,v=x+k*(r-0.939);
    stroke(u,y-0.071,z-0.044,x,high-0.027,0.169,m,0.156);
    stroke(u,y-0.132,z-0.114,x,high-0.131,0.047,lead,0.082);
    stroke(u,y-0.102,z+0.059,x,high+0.047,0.028,zinc,0.047);
    stroke(u,y-0.186,z-0.061,v,z-0.066,0.109,m,0.067);
    stroke(u,y-0.172,z-0.185,v,z-0.189,0.065,m,0.058);
    stroke(v,y-0.182,z-0.982,v,z+0.931,0.082,m,0.152);
    stroke(u-0.067*k,y-0.184,z-0.171,v,z-0.796,0.076,m,0.113);
    stroke(u-0.508*k,y-0.167,z-0.165,v+0.592*k,z-0.555,0.066,m,0.093);
    for(let j=0;j<6;j++){
      const w=v+k*j*0.136;
      stroke(w,y-0.108,z,w,high-0.116-(high-z)*Math.abs(w-x)/r,0.041,m,0.081);
    }
    stroke(x,y-0.116,a,x+k*0.727,a,0.046,m,0.081);
    for(let j=1;j<5;j++){
      const w=x+k*j*0.143;
      stroke(w,y-0.119,a+0.021,x,a+0.978-j*0.139,0.04,m,0.062);
    }
    B(v-0.074,y-0.158,z-0.948,v+0.073,y+0.052,z-0.889,lead);
  }
  B(x-0.042,y-0.154,a-0.098,x+0.038,y-0.036,high-0.127,m);
  arch(x,y-0.141,a+0.037,0.537,0.509,0.047,0.073,m,false,16,m);
}
function attic(){
  const l=1.958,r=9.416;
  const left=hung(l,0.897,7.566,9.004,'slat',white);
  const right=hung(r,0.893,7.557,9.017,'parted',white);
  crossRoof({
    eave,cap:peak,a:-0.287,b:11.659,west:l,east:r,innerW:4.203,innerE:7.173,
    fore:-1.273,front:-0.314,y0:2.171,y1:6.256,back:10.227,slopes:slate,membrane,
    gables:[[redBrick,left,graphite,-0.976],[tomato,right,graphite,-1.657,-1.994]],
    fascia:brace,trim:graphite,seed:3234,
    frontProfile:(a,b,front,ridge)=>{
      const base=0.046;
      const low=eave+(peak-eave)*(base-front)/(ridge-front);
      boxDormer({a,b,front,ridge,left:4.773,right:6.656,h:eave,top:peak,base,cap:10.205,low,
        eave:9.661,slope:slate,trim:graphite,cheek:white,lights:[
          sash(5.723,1.627,7.796,1.641,2,white,{split:8.641,drape:'slat'}),
        ],seed:3238,nose:-0.124});
    },
    rearProfile:(a,b,front,ridge)=>boxDormer({a,b,front,ridge,left:3.493,right:7.941,h:eave,
      top:peak,base:0,cap:10.143,low:eave,eave:9.953,slope:slate,trim:graphite,cheek:clay,
      lights:[sash(4.737,1.532,7.784,1.621,2,cream,{drape:'slat'}),
        entry(6.981,1.087,7.491,9.688,{split:9.357,trim:nut,wood:true})],seed:3255,nose:-0.096}),
  });
  for(const [x,y] of [[l,-0.976],[r,-1.657]]){
    B(x-0.496,y-0.116,7.434,x+0.487,y+0.144,7.551,keystone);
    for(const k of directions){
      B(x+k*0.891-0.054,y-0.074,eave-0.116,x+k*0.889+0.088,y+0.236,eave+0.109,burnt);
    }
    B(x-2.022,y-0.127,eave-0.114,x+2.049,0.194,eave-0.017,graphite);
  }
  B(4.134,-0.411,eave-0.107,7.175,0.058,eave-0.009,graphite);
  // Corbelled stacks with two open pots, at the rear of each bay.
  stack(0.527,2.365,7.572,10.037,wallSide,0.63,0.776);
  stack(width-0.552,2.322,7.521,10.262,tomato,0.626,0.791);
  vent(4.243,4.288,peak,0.377,0.088,lead);
  vent(7.752,5.121,peak,0.284,0.076,zinc);
}
function returnWalls(){
  turn(0,front,3,()=>{
    serviceWall(0,front+0.101,eave,wallSide,[
      hung(1.172,0.912,1.273,3.161,'slat'),hung(1.172,0.889,4.218,6.151,'reed'),
      hung(3.716,0.813,2.34,4.801,'reed'),cellar(3.711,0.877,0.23,0.519),
      utility(5.76,0.761),hung(5.752,0.752,4.336,6.178,'slat',cream),
      utility(8.939,0.782,1.312,3.191),
    ],3451,[0.193,9.844]);
    B(7.127,-0.104,0.077,7.821,0.052,eave,burnt);
    B(4.856,-0.038,0.101,10.016,0.081,0.713,stone);
    meter(6.714,0,1.435);
    intake(8.268,0,0.817,0.526,0.246);
  });
  turn(width,-0.13,1,()=>{
    serviceWall(0,front+0.129,eave,wallSide,[
      utility(1.342,0.816,1.329,3.171),hung(1.34,0.81,4.268,6.096,'reed'),
      hung(4.851,0.89,2.331,4.711,'slat'),utility(7.181,0.844,1.449,3.214),
      hung(7.177,0.842,4.277,6.131,'slat'),cellar(7.205,0.866,0.289,0.522),
    ],3251,[0.283,9.902]);
    B(2.185,-0.083,0.077,2.844,0.044,eave,redBrick);
    meter(3.397,0,1.33);
    intake(8.311,0,1.542,0.408,0.273);
  });
}
function wing(){
  const a=0.997,b=10.073,d=17.462,h=7.048;
  turn(width,front,2,()=>{
    serviceWall(0,width-b,eave,kitchen,[
      utility(0.697,0.691,1.514,3.296),hung(0.691,0.699,4.276,6.197,'reed')],3255,[0.173]);
    serviceWall(width-a,width,eave,clay,[utility(width-0.538,0.619,1.423,3.307)],3456,[width-0.143]);
    wall(width-b,width-a,h-0.168,eave,kitchen,[],3260);
  });
  turn(a,d,3,()=>{
    serviceWall(0,d-front,h,clay,[
      utility(1.537,0.839,1.416,3.213),hung(1.529,0.844,4.159,6.057,'slat'),
      hung(3.815,0.91,2.263,4.329,'reed'),cellar(3.815,0.933),
      utility(5.926,0.92,1.463,3.073),hung(5.911,0.915,4.171,6.028,'curtain',cream),
    ],3458,[0.173,7.217]);
    intake(2.594,0,1.753,0.531,0.268);
  });
  turn(b,front,1,()=>{
    serviceWall(0,d-front,h,kitchen,[
      utility(1.753,1.047,1.463,3.196),hung(1.742,1.052,4.183,6.214,'slat'),
      utility(3.881,0.818,1.342,3.071),hung(3.873,0.822,4.153,6.193,'parted'),
      hung(5.952,0.864,2.351,4.884,'reed',cream),cellar(5.937,0.887),
    ],3258,[0.217,7.166]);
    intake(4.887,0,1.326,0.536,0.296);
  });
  turn(b,d,2,()=>{
    serviceWall(0,b-a,h,wallSide,[
      utility(1.271,1.166,1.439,3.239),hung(1.267,1.159,4.217,6.261,'slat',cream),
      rearDoor(3.313,0.984,nut,2.578),hung(3.328,0.926,4.103,6.129,'reed'),
      rearDoor(5.626,1.014,lacquer,2.581),hung(5.62,0.931,4.159,6.179,'curtain'),
      sash(7.61,1.446,1.439,1.814,2,white,{drape:'parted'}),hung(7.604,1.032,4.201,6.253,'slat'),
      cellar(1.271,0.967),cellar(7.61,1.109),
    ],3269,[0.216,4.506,b-a-0.246]);
    meter(2.421,0,1.476);meter(6.493,0,1.486);
    drip(0,b-a,0,3.633,0.103,0.083,clay);
  });
  sheet(a-0.094,b+0.104,front-0.037,d+0.127,h,membrane,1.225,lead);
  for(const x of [a,b]){
    B(x-0.066,front,h-0.129,x+0.078,d+0.094,h+0.183,kitchen);
    B(x-0.099,front,h+0.177,x+0.111,d+0.123,h+0.243,alum);
  }
  B(a,d-0.114,h-0.086,b,d+0.083,h+0.187,kitchen);
  B(a-0.053,d-0.147,h+0.167,b+0.044,d+0.117,h+0.226,alum);
  for(const x of [3.363,5.898,7.949])B(x-0.053,10.136,h,x+0.054,12.655,7.366,oak);
  balcony(3.064,8.193,10.326,7.491,2.416,maple,graphite);
  vent(3.137,15.403,h,0.311,0.106,alum);
  glassCap(8.558,11.371,0.667,1.009,h);
  drive(0.998,d-0.138,10.066,d+1.454,0.146,2);
  drive(3.841,d+1.439,5.163,d+5.088,0.141,1);
  drive(6.053,d+1.428,7.423,d+5.143,0.141,1);
  woodFence(5.524,d+0.041,5.524,d+6.617,1.681);
  woodFence(0.146,d+0.023,0.146,d+5.238,1.714);
}
export function sussexBuff(){
  group('苏塞克斯大街三十二与三十四号 · 32 and 34 Sussex Avenue');
  turn(f.x,f.y,0,()=>{
    street();attic();returnWalls();wing();
  });
}
