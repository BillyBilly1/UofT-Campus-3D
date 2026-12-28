// St Luke parking to the rear of the former bank. The CBRE plan
// marks a return from the lower kitchen block and an outside stair at
// the side. The storeys step down rapidly west of the high mansard.
import { M,B,v,Z,rod,quad,span,panel,plate,group,grille,iron,lead,zinc,ash,cream } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation,exhaust,cooler } from './assembly.js';
import { studio,slats } from './suites.js';
import { steelDoor,services,rainPipe,roofMembrane,lowerSash,hopper,broad,narrow,hood,duct,conduit } from './st-luke-craft.js';
import { thaiRoof,noodleRear,patio } from './thai-site.js';
const brick=new M(0x905139,.0231),brown=new M(0x714330,.0231),creamBrick=new M(0xa8997e,.0231);
const mortar=new M(0x977966,.0216),stone=new M(0x867f70,.0214),concrete=new M(0x9f9b90,.0214);
const blue=new M(0x254c66,.0214),navy=new M(0x193344,.442),tile=new M(0x8e7c6a,.0214);
const tar=new M(0x474240,.0219),sheet=new M(0x5e5451,.0219),roof=new M(0x6d6660,.0219);
const white=new M(0xc4bfb5,.389),tread=new M(0x3e4041,.418),black=new M(0x2c2d2e,.381);
const grilleSteel=new M(0x4f5558,.411),lamp=new M(0xe8ce95,1.326),mat=new M(0x7e7970,.0219);
const steel=new M(0x676667,.428),paint=new M(0xb1a98a,.393);
const low=4.112,upper=11.974;
function apronWall(a,b,z,t,m,lip=.223){
  span(a,b,w=>{
    panel(.001,w-.004,.013,z,t,m);
    B(-.017,-.069,t-.088,w+.025,.156,t+lip,m);
    B(-.039,-.073,t+lip-.022,w+.045,.187,t+lip+.079,zinc);
  });
}
function westEnd(w,fit){
  panel(.001,w-.004,.016,.144,5.091,brick);
  B(-.021,-.061,.152,w+.037,.211,.687,stone);
  B(-.031,-.106,4.672,w+.017,.25,5.256,brown);
  B(-.071,-.161,5.172,w+.052,.291,5.319,zinc);
  for(const x of [.187,w-.217]){
    B(x-.134,-.118,.113,x+.122,.119,4.766,brown);
    B(x-.149,-.148,.161,x+.154,.161,.723,stone);
  }
  steelDoor(w-1.01,1.247,2.482,.224,navy);
  B(w-1.764,-.272,2.608,w-.257,.029,2.716,lead);
  B(w-1.311,-.211,2.536,w-.691,-.034,2.616,lamp);
  B(w-1.604,-.398,2.826,w-.331,.061,2.917,zinc);
  B(w-1.429,-.088,3.149,w-.591,.077,3.483,blue);
  label('496',w-1.021,-.119,3.327,.563,.173,cream);
  grille(.391,2.621,-.092,2.138,3.246,tread);
  B(.347,-.296,3.17,2.685,.093,3.279,lead);
  services(.931,1.253,.39);
  services(1.413,1.254,.387);
  services(1.931,1.261,.406);
  rainPipe(.214,.523,5.196,-.207);
  for(const z of [3.88,4.002]){
    rod(v(.49,-.132,z),v(w-.17,-.136,z),.041,steel,6);
    for(const x of [.536,2.324,w-.378])B(x-.039,-.159,z-.067,x+.041,.031,z+.067,lead);
  }
}
function patioWall(w,fit){
  panel(0,w,.008,.153,low,creamBrick);
  B(-.017,-.064,.135,w+.012,.181,.724,blue);
  B(.016,-.082,low-.182,w+.021,.192,low+.122,stone);
  B(-.049,-.139,low+.087,w+.029,.231,low+.193,lead);
  steelDoor(1.184,1.063,2.457,.219,blue,true);
  B(.471,-.413,2.684,1.884,.091,2.797,lead);
  B(.972,-.313,2.611,1.387,-.137,2.693,lamp);
  B(2.273,-.076,.652,5.731,.14,2.816,blue);
  for(const [l,r]of [[2.401,3.704],[4.061,5.501]]){
    B(l,-.113,.744,r,.137,2.704,brown);
    B(l+.098,-.151,.897,r-.114,.026,2.552,brick);
    grille(l+.199,r-.23,-.184,1.768,2.418,grilleSteel);
    B(l+.149,-.336,2.359,r-.158,.029,2.49,zinc);
  }
  rainPipe(w-.336,.441,low+.113);
  rod(v(2.224,-.158,1.186),v(2.217,-.154,3.403),.044,zinc,5);
  rod(v(2.219,-.155,3.384),v(w-.024,-.153,3.385),.043,zinc,5);
}
function highWall(w,fit){
  // Paired attic windows and the landing to the exposed iron flight.
  const openings=[[1.413,.419],[2.891,.457],[5.251,.616],[8.762,.478],[10.326,.487]];
  let x0=0;
  for(const [x,r]of openings){
    const a=x-r,b=x+r;
    panel(x0,a,.013,low-.119,upper,brick);
    panel(a,b,.013,low-.119,9.709,brick);
    lowerSash(fit,x,2*r,9.703,11.027,r>.49?broad:narrow,stone,x>5?slats:studio);
    panel(a,b,.013,11.023,upper,brick);
    hood(x,r+.058,11.027,.121,brown,.043,.158,8);
    x0=b;
  }
  panel(x0,w,.013,low-.14,upper,brick);
  B(-.031,-.083,8.638,w+.059,.14,8.866,brown);
  B(-.063,-.109,8.813,w+.031,.168,8.926,stone);
  B(-.027,-.084,upper-.524,w+.031,.19,upper+.092,brown);
  B(-.077,-.142,upper-.189,w+.061,.248,upper+.221,brick);
  B(-.134,-.223,upper+.182,w+.097,.331,upper+.312,stone);
  for(const x of [.229,4.144,7.142,w-.187]){
    B(x-.137,-.081,low-.176,x+.134,.187,upper-.614,brown);
    B(x-.163,-.123,8.976,x+.173,.227,9.247,stone);
  }
  steelDoor(8.944,1.183,7.516,5.198,tread,true);
  B(8.108,-.413,7.703,9.782,.138,7.827,grilleSteel);
  B(8.563,-.311,7.598,9.243,-.077,7.716,lamp);
  B(9.822,-.078,5.473,10.823,.081,7.518,creamBrick);
  grille(9.972,10.634,-.111,6.016,7.117,grilleSteel);
  B(4.754,-.081,5.296,6.109,.09,7.612,brown);
  B(4.883,-.118,5.381,5.981,.057,7.456,brick);
  hood(5.476,.639,7.559,.161,brown,.093,.221,11);
  rainPipe(7.496,low+.197,upper+.171,-.204);
  rainPipe(.421,low+.614,upper+.171,-.192);
}
function stair(w){
  // Side elevation on p.2 reveals the black stringer above the hatch.
  const lowT=4.179,highT=9.602,A=8.105,U=4.451,Y=-.341;
  const rail=(x,y,z,u,t,h,r=.024)=>rod(v(x,y,z),v(u,t,h),r,tread,6);
  const run=(x,y,l,r,t,n,h)=>{
    const step=(l-x)/n,dh=(h-t)/n;
    for(let i=0;i<n;i++){
      const u=x+i*step,z=t+(i+1)*dh;
      B(Math.min(u,u+step)-.017,y,z-.048,Math.max(u,u+step)+.008,y+r,z,tread);
      B(Math.min(u,u+step)-.033,y-.026,z-.074,Math.min(u,u+step)+.018,y+r+.021,z,steel);
    }
    for(const a of [y,y+r]){
      rail(x,a,t-.148,l,a,h-.159,.074);
      for(const s of [.616,1.052])rail(x,a,t+s,l,a,h+s,.032);
      for(let j=0;j<=n;j+=2)rail(x+step*j,a,t+j*dh-.139,x+step*j,a,t+j*dh+1.069);
    }
  };
  B(7.979,-2.747,5.099,9.809,.011,5.214,grilleSteel);
  B(3.311,-2.757,7.254,4.618,-.113,7.346,tread);
  B(7.832,-2.763,9.512,9.802,-.013,highT,grilleSteel);
  run(A,-1.306,U,.989,5.202,14,7.343);
  run(U,-2.559,8.089,1.047,7.343,14,highT);
  run(9.738,-2.56,10.991,1.047,5.201,6,lowT+.036);
  for(const [x,y,h]of [[8.093,-1.302,5.158],[9.717,-1.338,5.191],[8.019,-2.673,9.592],[9.739,-2.671,9.623],[3.347,-2.667,7.309],[3.391,-.251,7.338]])
    rail(x,y,x<4?5.014:low,x,y,h+.996,.042);
  for(const h of [5.679,6.223,10.137,10.666]){
    rail(8.107,-2.651,h,9.757,-2.651,h,.034);
    rail(9.764,-2.659,h,9.761,-.037,h,.036);
  }
  for(const h of [7.868,8.393])rail(3.378,-2.711,h,3.378,-.239,h,.032);
  for(const [x,y]of [[8.044,-2.733],[9.706,-2.731],[4.347,-2.671]]){
    B(x-.141,y-.126,low,x+.138,y+.145,low+.139,zinc);
    B(x-.077,y-.07,low+.136,x+.073,y+.092,x>7?9.491:7.311,tread);
  }
}
function kitchenRoof(){
  const [a,b,c,d,e,f]=noodleRear;
  const split=[1536.634,-195.173];
  roofMembrane([a,b,c,d,split],5.024,sheet,zinc);
  roofMembrane([split,d,e,f],low,tar);
  apronWall(a,b,.166,5.026,brick,.212);
  apronWall(c,d,.239,5.047,brown,.173);
  apronWall(d,split,3.82,5.023,brick,.15);
  apronWall(e,f,3.334,low,blue,.221);
  span(b,c,westEnd);
  span(d,e,patioWall);
  elevation(a,f,highWall);
  span(a,f,stair);
  // Three irregular kitchen units and extraction plenum below the iron stair.
  cooler(1529.381,-193.068,5.024,1.246,2.071,.98,2);
  B(1529.431,-194.671,5.021,1530.482,-193.111,5.761,stone);
  grille(1529.531,1530.371,-194.739,5.261,5.597,steel);
  exhaust(1529.969,-194.171,5.736,.307,.319);
  cooler(1531.733,-192.913,5.024,1.066,1.607,.909,1);
  B(1532.019,-194.839,5.027,1533.629,-194.092,5.581,zinc);
  B(1531.947,-194.92,5.531,1533.694,-194.014,5.673,white);
  exhaust(1532.474,-194.514,5.631,.239,.232);
  duct([[1529.843,-194.766],[1531.374,-194.766],[1531.373,-192.241],[1533.772,-192.241]],5.272,.316,.322);
  conduit(1533.751,-192.183,1535.948,-192.071,5.173,.072);
  B(1533.983,-193.784,5.023,1535.934,-190.993,5.433,steel);
  B(1534.147,-193.698,5.349,1535.898,-191.108,5.618,tile);
  B(1534.193,-193.674,5.607,1535.885,-191.19,5.706,roof);
  B(1531.622,-201.476,low,1534.219,-200.741,low+.249,lead);
  B(1531.751,-201.323,low+.231,1534.103,-200.801,low+.327,zinc);
  B(1531.143,-199.463,low,1531.866,-196.934,low+.101,roof);
  for(const z of [4.23,4.288]){
    B(1531.06,-196.821,z,1533.86,-196.707,z+.076,zinc);
    B(1531.5,-199.599,z,1531.593,-195.416,z+.088,zinc);
  }
  for(const y of [-200.823,-196.321])exhaust(1531.694,y,low,.104,.419);
  // North and east abut the rear of the later clinic.
  const [,corner,n,join,k]=thaiRoof;
  span(n,join,w=>{
    panel(.017,w-.013,.021,3.989,12.101,brown);
    B(-.039,-.081,11.451,w+.029,.223,11.78,brick);
    B(-.069,-.088,11.738,w+.051,.247,12.102,brick);
    B(-.098,-.16,12.053,w+.083,.238,12.161,lead);
  });
}
function apron(){
  // The outdoor work surface is a separate parking court. Leave the
  // delivery and escape doors clear. No vehicles inferred from the ortho.
  plate(patio,.219,mat);
  for(const y of [-199.797,-196.755,-193.629]){
    B(1516.599,y,.211,1521.916,y+.076,.243,paint);
    B(1521.848,y-.004,.215,1521.916,y+.614,.244,paint);
  }
  for(const y of [-196.866,-193.765]){
    B(1527.816,y,.211,1528.346,y+.439,.248,iron);
    for(let j=1;j<7;j++)B(1527.822,y+j*.06,.234,1528.336,y+j*.06+.027,.262,lead);
  }
  for(const y of [-200.103,-192.877])B(1522.716,y,.214,1524.047,y+.097,.241,roof);
}
export function thaiYard(){
  group('格罗夫纳街旧银行后梯和西院 · St Luke rear stair and kitchen wing');
  kitchenRoof();
  apron();
}
