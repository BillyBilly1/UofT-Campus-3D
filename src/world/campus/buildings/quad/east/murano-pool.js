// The glazed swimming hall occupies the EAST side of the roof.
// 2025 orthophoto, 2023 HRDEM and the two published pool views show
// a skylight, a downstand above the chaise bay, a high air line and a
// glazed sunken court. The orange surface turns behind the skylight.
import { B,M,v,X,Y,Z,rod,span,panel,quad,face,plate,rect,group,emitter,ash,lead,iron,zinc,cream } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { glassLine,steel,pearl,stone,silver,white,black,dark,glass,shadow,lit } from './murano-skin.js';
const chalk=new M(0xdfdac9,.0214),coping=new M(0xcac4b6,.0216),tile=new M(0xe7e2d6,.413);
const poolBlue=new M(0x75c3cb,.406),water=new M(0x56b4c6,-11.5),edge=new M(0x3d3935,.433);
const wall=new M(0x474e53,.0216),beam=new M(0x939c9b,.457),tint=new M(0xa9cac9,-8);
const cement=new M(0xada797,.0214),felt=new M(0x746e66,.0219),duct=new M(0x919b9d,.459);
const terracotta=new M(0x9e5943,.0217),mat=new M(0xae8360,.0218),wood=new M(0x8a613a,.0218);
const loop=new M(0xba4833,.411),chair=new M(0x78928b,.422),seam=new M(0x728080,.413);
const leaf=new M(0x6a793b,.417),fern=new M(0x72874e,.418),green=new M(0x3e6147,.418);
const soil=new M(0x51483a,.0217),lawn=new M(0x748048,.0217),plinth=new M(0x8e8276,.0216);
const a=1379.639,b=1385.668,s=-274.437,n=-255.997,floor=6.018;
const coverWest=1378.703,coverEast=1386.889,coverS=-276.881,coverN=-254.085;
const low=12.013,high=13.108,walk=12.199;
const shade=new M(0x495454,.43),tileJoint=new M(0xa29580,.437),chrome=new M(0xc6d0d0,.471);
const greenGlass=new M(0x84a8ad,-8),slate=new M(0x736b5d,.0214),vapor=new M(0xe8e9dc,.413);
function steps(){
  // Narrow returning rails on the pool access ladders.
  for(const [x,y,side]of [[a,s+2.317,-1],[b,n-2.037,1]]){
    for(const t of [y-.328,y+.324]){
      const path=[[x+.316*side,floor],[x+.316*side,floor+.407],[x+.296*side,floor+.58],
        [x+.178*side,floor+.674],[x-.037*side,floor+.694],[x-.216*side,floor+.589],
        [x-.25*side,floor+.233],[x-.25*side,floor-.849]];
      for(let j=1;j<path.length;j++)rod(v(path[j-1][0],t,path[j-1][1]),v(path[j][0],t,path[j][1]),.028,chrome,8);
    }
    for(const z of [floor-.282,floor-.593,floor-.841]){
      B(x-side*.251-.118,y-.319,z,x-side*.251+.11,y+.319,z+.036,silver);
    }
  }
}
function basin(){
  const z=floor-1.288;
  B(a-.053,s-.075,z-.131,b+.077,n+.078,z,poolBlue);
  for(const [x,y,u,t]of [[1378.21,coverS-.293,a,coverN+.393],[b,coverS-.291,1391.255,coverN+.392],
    [a,coverS-.298,b,s],[a,n,b,coverN+.385]])B(x,y,z-.016,u,t,floor,white);
  for(const [x,y,u,t]of [[a-.153,s-.16,a,n+.151],[b,s-.166,b+.151,n+.142],
    [a,s-.155,b,s],[a,n,b,n+.166]])B(x,y,floor-.048,u,t,floor+.014,edge);
  B(a,s,z,a+.011,n,floor-.053,poolBlue);
  B(b-.011,s,z,b,n,floor-.043,poolBlue);
  plate(rect(a+.007,s+.004,b-.006,n-.007),floor-.124,water);
  for(let j=1;j<24;j++){
    const x=a+(b-a)*j/24;
    B(x,s,z-.012,x+.012,n,z+.009,tint);
  }
  for(const y of [s+4.421,n-4.631])B((a+b)/2-.092,y-.11,z-.009,(a+b)/2+.092,y+.11,z+.018,shadow);
  for(const x of [1380.897,1383.941]){
    span([x-.984,s-.151],[x+.983,s-.151],()=>{
      // Fine mosaic depth strip at the ends.
      for(let i=0;i<6;i++)B(.237+i*.264,0,floor+.007,.409+i*.264,.127,floor+.02,tile);
    });
  }
  for(const y of [s-1.136,n+.843]){
    for(let k=0;k<15;k++){
      const t=y+.046*k;
      B(1378.713,t,floor-.006,1390.748,t+.044,floor+.016,k===5||k===11?mat:wood);
    }
  }
  for(const x of [1378.883,1386.111,1387.371,1388.575,1389.812,1390.973]){
    B(x,coverS-.054,floor-.006,x+.014,coverN+.011,floor+.009,tileJoint);
  }
  steps();
}
function recliner(fine){
  B(-.45,-.847,.341,.45,.671,.446,chair);
  B(-.418,-.808,.106,.427,-.771,.341,dark);
  B(-.414,.588,.114,.427,.627,.346,dark);
  quad(v(-.448,.609,.454),v(.449,.609,.454),v(.449,1.017,1.11),v(-.448,1.017,1.11),chair);
  if(!fine)return;
  for(const x of [-.427,.427]){
    rod(v(x,-.832,.41),v(x,.734,.411),.027,chrome,7);
    rod(v(x,.617,.391),v(x,1.039,1.13),.028,silver,8);
    rod(v(x,-.744,.057),v(x,-.77,.424),.033,beam,8);
    rod(v(x,.619,.079),v(x,.599,.408),.034,beam,8);
  }
  for(let i=0;i<8;i++)B(-.41,-.732+i*.151,.449,.412,-.714+i*.151,.462,green);
}
function hall(){
  B(1386.691,coverS,9.983,1391.136,coverN,10.363,white);
  B(1386.691,coverS,9.579,1387.339,coverN,11.723,chalk);
  B(1390.889,coverS,9.882,1391.271,coverN,11.627,wall);
  for(const [y,t]of [[coverS,-274.141],[-267.426,-265.748],[-260.013,-258.768],[-255.013,coverN]])
    B(1378.377,y,floor,1378.905,t,low,wall);
  B(1378.377,coverS,9.751,1378.907,coverN,low,wall);
  B(1378.316,-267.443,6.017,1378.621,-258.881,8.151,cement);
  // Open towards the sunken courtyard between the two solid returns.
  for(const [x,u]of [[-274.141,-267.426],[-265.748,-260.013],[-258.768,-255.013]]){
    span([1378.956,x],[1378.956,u],w=>{
      if(x!==-265.748)B(0,1.317,floor+.077,w,1.459,9.781,dark);
      for(const a of [.063,w-.069])B(a-.056,.031,floor,a+.07,.531,9.834,steel);
      B(0,.043,floor+.008,w,.495,floor+.093,white);
      glassLine(.097,w-.094,3,floor+.103,9.701,.203,steel);
      for(const a of [w*.333,w*.666])B(a-.031,.056,floor+.109,a+.028,.217,9.692,steel);
      for(const h of [floor+.421,8.991])B(.126,.116,h,w-.144,.283,h+.059,pearl);
      B(.083,.241,9.661,w-.1,.428,9.812,pearl);
    });
  }
  for(const y of [coverS,coverN]){
    B(1378.357,y-.037,floor,1391.219,y+.111,11.907,white);
    B(1378.676,y-.113,floor+.04,1386.782,y+.173,9.978,shadow);
    for(const x of [1379.139,1380.513,1381.907,1383.327,1384.727,1386.073]){
      B(x-.531,y-.152,floor+.237,x+.536,y+.216,9.529,greenGlass);
      B(x-.557,y-.192,floor+.124,x-.491,y+.239,9.734,steel);
    }
    B(1378.749,y-.123,9.95,1386.669,y+.182,10.421,stone);
  }
  for(const y of [-275.983,-270.978,-265.974,-260.962,-255.943]){
    B(1386.893,y-.166,floor,1387.239,y+.168,11.724,white);
    B(1386.981,y-.261,9.643,1387.166,y+.277,9.684,lit);
    B(1378.886,y-.221,10.944,1379.153,y+.196,11.158,white);
    B(1378.947,y-.177,10.988,1379.175,y+.162,11.119,lit);
  }
  elevation([1390.251,coverS],[1390.251,coverN],(w,fit)=>{
    for(const y of [2.337,3.487,7.346,8.487,12.34,13.482,17.355,18.489])fit(recliner,y,.76,floor,1,1,39);
  });
  rod(v(1379.627,coverS,10.417),v(1379.615,coverN,10.417),.279,duct,14);
  rod(v(1379.627,coverS+.471,10.422),v(1386.997,coverS+.471,10.421),.271,duct,12);
  for(let j=1;j<15;j++){
    const y=coverS+1.492*j;
    rod(v(1379.623,y,10.418),v(1379.623,y+.054,10.418),.29,silver,13);
    B(1379.613,y+.01,10.616,1379.641,y+.045,12.148,beam);
  }
  for(const y of [-273.839,-261.992]){
    B(1378.93,y-.037,7.591,1379.098,y+.047,8.042,silver);
    for(let i=0;i<18;i++){
      const p=j=>v(1379.137,y+.371*Math.cos(j*Math.PI/9),7.48+.371*Math.sin(j*Math.PI/9));
      rod(p(i),p(i+1),.064,i===3||i===11?cream:loop,7);
    }
  }
  for(const y of [-273.229,-268.817,-264.627,-260.638,-256.513]){
    B(1387.883,y-.119,9.854,1388.19,y+.164,9.987,pearl);
    B(1387.922,y-.093,9.837,1388.143,y+.137,9.867,lit);
  }
  for(const y of [-272.081,-261.672])emitter(v(1381.617,y,9.93),7.412,37,0xdff5ff,2);
}
function roofGlass(){
  // The low edge is at the planted terrace, high edge above the
  // chaise gallery. Principal steel ribs sit below the glazing grid.
  const w=coverEast-coverWest,h=coverN-coverS;
  const z=x=>low+(high-low)*(x-coverWest)/w;
  for(let i=0;i<8;i++){
    const x=coverWest+w*i/8,u=coverWest+w*(i+1)/8;
    for(let j=0;j<18;j++){
      const y=coverS+h*j/18,t=coverS+h*(j+1)/18;
      quad(v(x,y,z(x)),v(u,y,z(u)),v(u,t,z(u)),v(x,t,z(x)),tint);
    }
  }
  for(let i=0;i<=8;i++){
    const x=coverWest+w*i/8;
    B(x-.034,coverS,z(x)-.082,x+.034,coverN,z(x)+.059,beam);
    B(x-.082,coverS,z(x)-.149,x+.078,coverN,z(x)-.083,steel);
  }
  for(let j=0;j<=18;j++){
    const y=coverS+h*j/18;
    rod(v(coverWest,y,low+.028),v(coverEast,y,high+.026),.049,pearl,6);
    if(j%3!==0)continue;
    rod(v(coverWest,y,low-.188),v(coverEast,y,high-.188),.142,steel,4);
    rod(v(coverWest,y,low-.342),v(coverEast,y,high-.346),.079,silver,4);
    B(1386.744,y-.074,11.684,1386.941,y+.067,high+.034,pearl);
  }
  for(const y of [coverS,coverN]){
    quad(v(coverWest,y,11.829),v(coverEast,y,11.829),v(coverEast,y,high),v(coverWest,y,low),greenGlass);
  }
  face(v(coverEast,coverS,11.646),Y.scale(h),Z.scale(high-11.646),tint);
  B(coverEast-.117,coverS,high-.113,coverEast+.137,coverN,high+.048,silver);
  B(coverWest-.128,coverS,low-.141,coverWest+.143,coverN,low+.04,silver);
}
function covered(path,z,m){
  for(const [x,y,u,t]of path){
    B(x,y,z-.216,u,t,z,m);
    B(x,y,z-.231,u,t,z-.203,cement);
  }
}
function roofDeck(){
  const q=12.197;
  covered([[1365.916,-277.276,1373.217,-250.589],[1373.217,-277.299,1378.816,-267.433],
    [1373.217,-258.924,1378.789,-250.592],[1378.779,-254.182,1390.201,-250.625],
    [1386.873,-277.38,1390.16,-254.097],[1378.795,-277.322,1386.892,-276.835]],q,lawn);
  covered([[1389.919,-277.633,1391.247,-250.711],[1364.336,-277.721,1366.118,-250.519]],11.661,felt);
  // The red-orange perimeter track of the aerial has a square north end.
  for(const [x,y,u,t]of [[1367.623,-276.046,1369.172,-252.114],[1369.15,-253.701,1388.661,-252.108],
    [1387.177,-275.668,1388.667,-253.683],[1369.143,-276.034,1378.111,-274.523]]){
    B(x,y,q-.018,u,t,q+.038,terracotta);
  }
  B(1373.224,-267.471,7.858,1378.763,-258.927,8.138,cement);
  for(const [a,b]of [[[1373.164,-267.478],[1373.164,-258.879]],
    [[1373.164,-258.879],[1378.732,-258.879]],[[1378.743,-267.478],[1373.159,-267.478]]]){
    span(a,b,w=>{
      B(0,.209,8.071,w,.348,q-.079,plinth);
      glassLine(0,w,4,8.306,11.921,.011,steel,greenGlass);
      B(0,-.081,q-.186,w,.268,q+.113,stone);
      glassLine(0,w,5,q+.088,q+1.127,.068,steel,tint);
    });
  }
  for(const [x,y,w,d]of [[1373.875,-266.421,1.683,4.893],[1376.657,-260.748,1.387,1.404]]){
    B(x,y,8.129,x+w,y+d,8.639,stone);
    B(x+.092,y+.084,8.609,x+w-.084,y+d-.104,8.681,soil);
  }
  for(const [a,b]of [[[1365.99,-250.379],[1366.208,-277.43]],[[1390.038,-277.355],[1389.775,-250.537]]]){
    span(a,b,w=>{
      B(0,-.149,11.534,w,.145,q+.132,plinth);
      glassLine(0,w,17,q+.12,q+1.236,.067,steel,tint);
    });
  }
  for(const [x,y,u,t]of [[1366.341,-276.211,1367.366,-251.413],[1367.399,-252.051,1388.918,-251.035],
    [1388.932,-276.261,1389.903,-251.331],[1369.32,-274.13,1373.003,-253.904]])
    B(x,y,q+.007,u,t,q+.112,soil);
  for(const x of [1370.044,1372.537]){
    B(x,-273.764,q+.097,x+.031,-254.216,q+.202,cement);
    B(x+.034,-273.703,q+.091,x+.253,-254.304,q+.162,slate);
  }
  B(1379.143,-253.987,q-.013,1380.05,-250.409,q+.066,stone);
  for(const x of [1370.789,1371.54,1372.211]){
    B(x,-273.713,q+.105,x+.277,-254.309,q+.228,leaf);
  }
}
function crown(fine){
  rod(v(0,0,.031),v(0,0,1.797),.069,wood,7,.039);
  for(const [x,y,z]of [[-.607,-.228,1.811],[.42,-.406,1.87],[.006,.627,2.176],[.081,.128,2.613]]){
    rod(v(x*.19,y*.21,1.112),v(x,y,z+.063),.029,wood,6,.013);
    rod(v(x,y,z-.481),v(x,y,z+.189),.128,green,7,.689);
    rod(v(x,y,z+.181),v(x,y,z+.804),.683,fern,7,.071);
    if(!fine)continue;
    for(const [u,t]of [[-.547,.061],[.381,-.328],[.298,.29]]){
      rod(v(x,y,z),v(x+u,y+t,z+.234),.164,green,6,.329);
      rod(v(x+u,y+t,z+.222),v(x+u,y+t,z+.691),.331,leaf,6,.024);
    }
  }
}
function planting(){
  elevation([1364,-278],[1392,-278],(w,fit)=>{
    for(const [x,y,s]of [[1371.515,-271.014,1.17],[1371.478,-267.553,.927],[1371.468,-264.476,.957],
      [1371.494,-261.443,.9],[1371.522,-258.467,.742],[1389.427,-273.116,1.224],[1389.429,-269.83,1.338],
      [1389.422,-266.123,1.369],[1389.424,-262.452,.94],[1389.436,-258.669,.782]])
      fit(crown,x-1364,y+278,walk+.115,s,s,46);
    fit(crown,10.698,13.522,8.649,.951,1.167,46);
    fit(crown,10.781,15.691,8.641,.753,.821,46);
  });
  for(let i=0;i<25;i++){
    const x=1367.921+i*.827;
    rod(v(x,-251.523,walk+.077),v(x,-251.523,walk+.621),.429,green,7,.54);
    rod(v(x,-251.524,walk+.611),v(x,-251.525,walk+.84),.543,leaf,7,.114);
  }
}
export function muranoPool(){
  group('穆拉诺天窗泳池与跑道 · Murano glazed pool and track');
  basin();
  hall();
  roofGlass();
  roofDeck();
  planting();
}
