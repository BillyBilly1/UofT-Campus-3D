// Westernmost red pair in the campus panorama. The side gables run
// to a long transverse ridge. No flat roof over the third storey.
// The north additions are deep. At no. 20 the rear roof was open and
// partially re-sheeted in the 2024 and 2025 municipal aerials.
import { B, V, M, X, Y, Z, face, quad, line, group, turn, red, concrete, stroke } from '../../robarts/sussex-detail.js';
import { iron, zinc, brass, sill, downlight, intake, guard } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, directions, cellar, meter, drip, pipe, segment, sheet, treads,
  sideGuard, oak, fir, ashlar, tar, vent, jack, hip, triangle, gableRoof } from './fabric.js';
import { cream, white, slate, slateB, shade, umber, stone, rain, redBed, brickSide, hung, bedroom, utility,
  rearDoor, streetWall, serviceWall, frontDoor, numbered, gardenPaths, verandaPier, valleyRoof, flankGable } from './washington-parts.js';
import { stack } from './washington-roof.js';
import { voile, bedroom18, loft18, bedroomWall, roomGable } from './washington-loft.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';
import { roofSlate } from '../../../../../engine/materials/masonry.js';
const face20=red(0xa14c36),face18=red(0xb1593c),field=red(0x8b4938);
const mortar=new M(0xd1bd9e,0.0212),oxide=new M(0x974533,0.0215),linen=new M(0xd3c49f,0.0218);
const buff=new M(0xe5dbc8,0.0218),nut=new M(0x493730,0.0218),spruce=new M(0x45524a,0.0218);
const brassCap=new M(0x797265,0.306), zincCap=new M(0xada9a0,0.306), coal=new M(0x434340,0.214);
const silver=new M(0xa9a6a0,roofSlate), felt=new M(0x59534e,0.0214),pine=new M(0xc49764,0.0218);
const t=7.513, apex=10.891, front=-0.188, ridge=4.429, back=9.468;

// Simple projecting cream sills and a darker soldier course. A sheet
// metal band runs below the second floor and returns over the bay.
function redWall(a,b,y,m,openings,key,base=0.062) {
  wall(a,b,base,t,m,openings,key,y);
  bedroomWall(key,b,y,openings);
  for(const f of openings) {
    if(f.door)continue;
    const {x,r,low,z}=f;
    B(x-r-0.098,y-0.139,low-0.149,x+r+0.098,y+0.027,low-0.037,mortar);
    B(x-r-0.071,y-0.148,low-0.055,x+r+0.071,y+0.008,low-0.019,cream);
    jack(x,y,z,r*2,oxide,null,0.216);
    for(const k of directions) {
      const c=x+k*(r-0.011);
      B(c-0.036,y-0.016,low,c+0.036,y+0.096,z,cream);
      B(c-0.045,y-0.026,z-0.103,c+0.046,y+0.038,z,cream);
    }
    if(f.backed===false)voile(f,y);
  }
  drip(a,b,y,4.062,0.074,0.093,m);
  drip(a,b,y,4.155,0.122,0.052,mortar);
  drip(a,b,y,7.187,0.069,0.106,oxide);
  drip(a,b,y,7.29,0.121,0.051,m);
}
function projection20() {
  redWall(0,0.315,0,face20,[],2019);
  segment(0.315,0,1.228,-1.154,w=>redWall(0,w,0,face20,[
    hung(w/2,0.73,1.671,3.602,'slat'),hung(w/2,0.761,4.769,6.864,'parted'),
  ],2021,0.966));
  redWall(1.228,3.164,-1.154,face20,[
    hung(1.728,0.74,1.663,3.621,'slat'),hung(2.667,0.732,1.677,3.613,'slat'),
    hung(1.726,0.728,4.766,6.869,null),hung(2.658,0.729,4.763,6.861,'curtain'),
  ],2024);
  segment(3.164,-1.154,4.097,0,w=>redWall(0,w,0,face20,[
    hung(w/2,0.711,1.649,3.591,'reed'),hung(w/2,0.713,4.762,6.851,'curtain'),
  ],2028));
  segment(0.315,0,1.228,-1.154,w=>wall(0,w,0.073,0.97,stone,[cellar(w/2,0.809)],2029,-0.023));
  B(1.232,-1.184,0.059,3.152,-1.113,0.981,stone);
}
const tied=(x,w)=>hung(x,w,4.563,6.758,null,white,{split:5.662,backed:false,fine:true});
function projection18() {
  segment(7.532,0,8.338,-1.171,w=>redWall(0,w,0,face18,[
    hung(w/2,0.747,1.654,3.603,'reed'),tied(w/2,0.831),
  ],1818));
  redWall(8.338,10.467,-1.171,face18,[
    hung(8.886,0.776,1.64,3.58,'parted'),hung(9.911,0.762,1.64,3.58,'curtain'),
    tied(8.866,0.849),tied(9.934,0.836),
  ],1821);
  segment(10.467,-1.171,11.208,0,w=>redWall(0,w,0,face18,[
    hung(w/2,0.755,1.661,3.558,'parted'),tied(w/2,0.849),
  ],1825,0.956));
  redWall(11.208,11.616,0,face18,[],1827);
  segment(10.467,-1.171,11.208,0,w=>wall(0,w,0.059,0.959,stone,[cellar(w/2,0.815)],1829,-0.018));
  B(8.341,-1.188,0.057,10.45,-1.12,0.958,stone);
}
function centre(f) {
  const a=frontDoor(4.943,1.097,f.top,nut,buff,false);
  const b=frontDoor(6.699,1.118,f.top,linen,cream,false);
  redWall(4.097,5.801,0,face20,[a,hung(4.924,0.981,4.729,6.872,'slat')],2032);
  redWall(5.801,7.532,0,face18,[b,tied(6.723,1.024)],1831);
  numbered(a,20,-1,1);
  numbered(b,18,1,1);
  for(const [door,p] of [[a,buff],[b,cream]]) {
    const x=door.x;
    B(x-0.483,0.047,f.top+0.743,x+0.483,0.127,f.top+0.814,p);
    B(x-0.461,0.057,f.top+1.61,x+0.46,0.118,f.top+1.664,p);
    for(const k of directions) {
      const u=x+k*0.314;
      B(u-0.017,0.041,f.top+0.811,u+0.021,0.119,f.top+2.078,p);
      B(u-0.022,0.056,f.top+2.175,u+0.024,0.127,f.top+2.4,p);
    }
  }
  B(5.733,-0.067,3.764,5.897,0.031,t-0.151,oxide);
  pipe(0.116,0,0.278,t-0.112,rain);
  pipe(11.478,0,0.279,t-0.131,rain);
}
function stairs(f) {
  const h=f.top;
  B(2.398,-3.084,0.058,9.282,-1.184,h-0.132,stone);
  B(3.982,-1.317,0.054,7.668,0.02,h-0.132,stone);
  treads(f,buff,concrete);
  B(2.401,-3.094,h-0.161,4.071,-1.144,h-0.009,umber);
  B(7.536,-3.102,h-0.163,9.292,-1.151,h-0.009,oak);
  for(const x of [2.622,5.806,9.021]) {
    const y=-2.919;
    B(x-0.158,y-0.165,h-0.062,x+0.156,y+0.162,h+0.583,buff);
    B(x-0.184,y-0.187,h+0.57,x+0.184,y+0.181,h+0.641,white);
    verandaPier(x,y,h+0.634,3.822,buff,true);
  }
  for(const [a,b,x] of [[2.646,4.095,2.603],[7.542,9.056,9.074]]) {
    guard(a,b,-2.921,h,0.855,buff,0.131);
    B(a-0.023,-3.026,h+0.837,b+0.027,-2.832,h+0.901,linen);
    sideGuard(x,-2.921,-1.143,h,buff,0.857);
    for(let y=-3.046;y<-1.152;y+=0.149)face(new V(a,y,h-0.004),X.scale(b-a),Y.scale(0.011),nut);
  }
  B(2.312,-3.089,3.791,9.371,-2.733,4.087,spruce);
  drip(2.314,9.385,-3.089,3.804,0.077,0.069,linen);
  drip(2.321,9.393,-3.089,4.015,0.103,0.067,buff);
  B(2.344,-3.093,4.076,9.313,-1.094,4.144,buff);
  hip(2.205,9.514,-3.288,-1.103,4.211,4.398,3.174,8.353,-1.243,-1.154,silver,zincCap,buff,0.127);
  const a=new V(3.148,-1.202,4.402),b=new V(8.359,-1.202,4.402);
  const c=new V(7.539,0.038,4.447),d=new V(4.083,0.038,4.447);
  quad(a,b,c,d,silver);
  const drop=Z.scale(0.264);
  quad(b.sub(drop),a.sub(drop),d.sub(drop),c.sub(drop),buff);
  for(const [p,q] of [[a,d],[b,c]])line(p.x,p.y,p.z,q.x,q.y,q.z,0.034,zincCap,6);
  for(const x of [2.623,5.806,9.017])B(x-0.094,-2.801,3.903,x+0.094,x===5.806?-0.137:-1.149,4.111,linen);
  for(const x of [4.918,6.701])downlight(x,-1.606,4.052,3.256,3.681);
}

function flanks() {
  turn(0,9.253,3,()=>{
    serviceWall(0,9.255,t,field,[
      cellar(1.218,0.819),hung(1.29,0.927,1.762,3.54,'reed'),
      bedroom(1.272,0.903,4.823,6.818),utility(3.501,0.78,1.666,3.522),
      hung(3.537,0.739,4.429,6.237,'slat'),hung(6.534,0.732,2.543,4.392,'reed'),
      utility(7.992,0.89,1.655,3.557),bedroom(7.985,0.857,4.746,6.823),
    ],2041,[0.194]);
    meter(5.326,0,1.426);
    B(4.254,-0.078,0.063,4.663,0.019,t-0.051,redBed);
    drip(0,9.249,0,0.94,0.118,0.074,buff);
    flankGable(9.253-back,9.253-ridge,9.253-front,t,apex,field,buff,hung(5.507,0.871,7.921,9.681,'slat'),2051);
    for(const x of [9.253-back,9.253-front])stroke(x,-0.157,t-0.034,9.253-ridge,apex-0.045,0.151,cream,0.211);
  });
  turn(11.616,0,1,()=>{
    serviceWall(0,9.263,t,brickSide,[
      cellar(1.936,0.855),utility(1.93,0.842,1.635,3.527),hung(3.694,0.664,2.747,4.259,'reed'),
      utility(6.232,0.875,1.676,3.504),hung(6.127,0.763,4.733,6.847,'curtain'),
      bedroom(8.063,0.698,4.891,6.603),utility(8.089,0.78,1.654,3.584),
    ],1844,[9.067]);
    meter(5.187,0,1.666);
    intake(7.113,0,0.621,0.77,0.481,zinc);
    const lit=hung(3.5,0.872,7.948,9.708,null,white,{backed:false,fine:true});
    flankGable(front,ridge,back,t,apex,brickSide,buff,lit,1856);
    voile(lit);
    roomGable(0.119,ridge,9.022,0,7.449,10.692,lit);
    for(const x of [front,back])stroke(x,-0.154,t-0.022,ridge,apex-0.023,0.144,cream,0.219);
  });
  turn(11.616,9.26,2,()=>{
    wall(0,1.291,0.062,t,brickSide,[utility(0.621,0.678,1.645,3.489),bedroom(0.626,0.683,4.768,6.6)],1857);
    wall(1.291,5.814,7.188,t,brickSide);
    wall(5.814,10.319,7.174,t,field);
    wall(10.319,11.616,0.057,t,field,[utility(10.997,0.621),hung(10.982,0.648,4.621,6.724,'reed')],2056);
  });
}
function roofs() {
  const west=sash(2.208,0.956,7.965,1.574,1,cream,{drape:'parted',room:1.416});
  const east=hung(9.414,1.062,7.916,9.571,null,white,{backed:false,fine:true});
  const mid=sash(5.812,1.046,7.869,1.503,2,white,{drape:'slat',room:1.097});
  valleyRoof(-0.166,11.798,front,ridge,null,t,apex,silver,[
    [2.207,2.022,-1.161,10.713,west,face20,buff,null],
    [5.812,1.189,-0.207,10.659,mid,cream,buff,null,9.533],
    [9.405,2.034,-1.172,10.726,east,face18,cream,null],
  ],2062,buff);
  voile(east,-1.172);
  roomGable(7.617,9.405,11.231,-1.172,7.422,10.514,east);
  turn(11.632,back,2,()=>valleyRoof(-0.166,11.798,0,back-ridge,null,t,apex,silver,[
    [5.77,1.467,-0.019,10.734,hung(5.77,0.831,8.499,9.469,'reed'),field,buff,null],
  ],2068,buff,false));
  for (const [x,y] of [[0.277,4.481],[11.37,4.421]])stack(x,y,10.219,11.433,field,0.568,0.726,zincCap);
  // Lined rectangular vents on the back pitch. Each sits directly on
  // the falling line of the back slope, just below the main ridge.
  const y=5.238,z=apex-(y-ridge)*(apex-t)/(back-ridge);
  for(const x of [1.279,2.749,4.313,7.162,8.701,10.133]) {
    B(x-0.109,y-0.098,z-0.089,x+0.11,y+0.123,z+0.163,coal);
    B(x-0.128,y-0.123,z+0.156,x+0.134,y+0.138,z+0.213,zinc);
  }
  B(7.835,3.092,10.051,8.274,3.372,10.223,iron);
  B(7.804,3.053,10.213,8.313,3.409,10.288,zinc);
  bedroom18();
  loft18();
}
function wings() {
  // Separate two-storey rear wings. The western roof was mid-repair
  // in the aerial survey and is modelled at that date, including the
  // dark substrate, exposed joists and unsealed sheets of plywood.
  turn(1.299,17.514,3,()=>{
    serviceWall(0,8.263,7.798,field,[
      utility(1.076,0.751,1.411,3.194),hung(1.071,0.823,4.83,6.816,'slat'),
      rearDoor(3.323,0.943,umber),hung(3.324,0.814,4.85,6.847,'parted'),
      utility(5.964,1.171,1.432,3.238),hung(6.74,0.833,4.936,6.741,'reed'),
    ],2071,[0.193]);
    meter(4.739,0,1.487);
  });
  turn(10.314,9.26,1,()=>{
    serviceWall(0,8.242,7.273,brickSide,[
      hung(1.617,0.793,2.61,4.471,'reed'),bedroom(1.654,0.789,5.126,6.763),
      utility(3.67,0.859,1.503,3.372),bedroom(3.671,0.871,4.651,6.689),
      rearDoor(6.227,0.963,spruce),hung(6.199,0.71,4.519,6.731,'curtain'),
    ],1873,[8.033]);
    meter(5.084,0,1.643);
    intake(7.388,0,0.701,0.679,0.441,zinc);
  });
  turn(10.314,17.506,2,()=>{
    serviceWall(0,4.513,7.272,brickSide,[
      utility(1.145,0.903,1.311,3.094),hung(1.118,0.948,4.62,6.551,'slat'),
      rearDoor(3.232,0.991,nut),bedroom(3.251,0.902,4.661,6.578),
    ],1884,[0.184]);
    serviceWall(4.513,9.016,7.787,field,[
      rearDoor(5.661,0.939,spruce),hung(5.642,0.914,4.746,6.798,'reed'),
      sash(7.701,1.394,1.171,1.961,2,cream,{drape:'parted'}),
      hung(7.74,0.872,4.703,6.864,'curtain'),
    ],2084,[8.854]);
    B(-0.018,-1.268,0.062,4.516,-0.009,0.142,concrete);
    B(4.516,-1.587,0.057,9.038,0.011,0.131,concrete);
  });
  B(0.036,10.051,0.055,1.313,17.556,0.136,concrete);
  B(10.309,11.123,0.057,11.394,18.697,0.142,concrete);
  sheet(5.744,10.421,9.207,17.616,7.385,felt,0.986,zinc);
  B(10.232,9.221,7.246,10.403,17.594,7.579,brickSide);
  B(10.211,9.222,7.576,10.438,17.597,7.632,zincCap);
  vent(8.416,15.917,7.388,0.513,0.166,zinc);
  vent(8.387,14.248,7.387,0.344,0.091,rain);
  B(1.218,9.193,7.651,5.772,17.548,7.832,tar);
  B(1.236,9.251,7.769,1.395,17.592,8.184,field);
  B(1.211,9.234,8.156,1.427,17.634,8.257,zincCap);
  B(5.722,9.274,7.301,5.884,17.621,8.187,field);
  B(5.691,9.239,8.169,5.915,17.641,8.265,zincCap);
  B(1.303,17.372,7.814,5.797,17.617,8.213,field);
  B(1.239,17.34,8.189,5.852,17.647,8.284,zincCap);
  for(const x of [1.484,1.846,3.685,5.624])B(x,9.336,7.821,x+0.083,17.422,7.99,shade);
  for(let i=0;i<20;i++) {
    const y=9.543+i*0.407;
    B(1.437,y,7.866,5.739,y+0.058,8.037,umber);
    B(1.456,y+0.007,8.012,5.633,y+0.057,8.053,oak);
  }
  for(let i=0;i<4;i++) {
    const y=9.416+i*1.954;
    B(3.695,y,8.049,5.618,y+1.946,8.097,pine);
    for(const x of [3.729,5.574])for(const d of [0.037,0.768,1.434,1.884])
      B(x,y+d,8.097,x+0.023,y+d+0.021,8.104,zinc);
  }
  B(1.512,9.367,7.852,1.884,17.312,8.074,shade);
}
export function washingtonEighteen() {
  group('华盛顿大道十八号与二十号 · Washington Ave 18 and 20');
  const f=westPorches.washington1820;
  turn(f.x,f.y,0,()=>{
    projection20();
    centre(f);
    projection18();
    stairs(f);
    flanks();
    roofs();
    wings();
  });
  gardenPaths(washingtonPaths.slice(26,28));
}
