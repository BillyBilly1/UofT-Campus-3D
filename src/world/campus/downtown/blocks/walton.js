// Lower north elevation after the lane clearance, 2020. The two rows of
// close-up castings survive behind the shallow face-mounted safety plates.
// Stations derived from the rib interval and the door recess, not geotags.
import { quad,rod,M,zinc,iron,ink,white,steel } from '../geometry.js';
import { raised } from '../architecture/sign.js';
import { carved,disk } from '../architecture/tracery.js';
import { light,wire,ceramic,satin } from './parts.js';
import { entry } from './plant-plan.js';
const green=new M(0x10382f,.352),recess=new M(0x202c28,.36),blue=new M(0x204378,.32),
  orange=new M(0xe96a18,.302),ocean=new M(0x0b3c78,.328),
  red=new M(0xa02619,.346),caution=new M(0xc8ad5f,.19),notice=new M(0xd9cfb7,.132),
  emerald=new M(0x197663,.29), putty=new M(0xa99989,.0214),
  tan=new M(0xab9e8d,.0214),groove=new M(0x93816f,.0214),
  shadow=new M(0x79695c,.0214),mortar=new M(0x887463,.0214),
  stripe=new M(0xb1a08e,.0214),fitting=new M(0x917755,.282);
const U=i=>.668+i*.01321,Z=i=>.193+(809-i)*.01321;
export function enwave(f,x,d,z,w) {
  const q=w/403;
  for(const [dy,t] of [[.036,ceramic],[0,null]]){
    raised(f,'en',x+59*q,d+dy,z-dy,121*q,55*q,t||orange,'black',dy?.117:.034,.168);
    raised(f,'wave',x+262*q,d+dy,z-dy,269*q,55*q,t||ocean,'black',dy?.117:.034,.154);
  }
  // Each ribbon has its own bowed edge and tapers to a fine point.
  for(const [s0,s1,peak,bow] of [[99,328,128,20],[146,342,109,16]]){
    const curve=(a,b,c,e,t)=>{
      const g=1-t;
      return g**3*a+3*g*g*t*b+3*g*t*t*c+t**3*e;
    };
    const path=[];
    for(let j=0;j<=28;j++){
      const t=j/28;
      path.push([x+q*curve(s0,s0+92,s1-7,s1,t),z+q*curve(25,92,peak+48,68,t)]);
    }
    for(let j=27;j>0;j--){
      const t=j/28;
      path.push([x+q*curve(s0,s0+96,s1-21,s1,t),z+q*curve(25,82,peak+48-bow,68,t)]);
    }
    carved(f,path,d-.024,d+.085,ceramic);
    carved(f,path.map(([a,b])=>[a,b+.018]),d-.032,d-.022,ocean);
  }
}
function waltonNumber(f,x,y,z,width,height) {
  f.rail(x-width*.5,x+width*.5,y,y+.026,z,z+height,blue);
  raised(f,'95',x-width*.244,y-.008,z+height*.463,width*.28,height*.317,ceramic,'serif',.007);
  raised(f,'Walton St.',x,y-.008,z+height*.203,width*.802,height*.145,ceramic,'serif',.007);
}
function service(f) {
  const [l,r,back]=entry;
  const soffit=Z(596),middle=U(191);
  f.box(l-.047,-.043,.077,l,back+.07,soffit,groove);
  f.box(r,-.043,.077,r+.047,back+.07,soffit,putty);
  f.box(l,-.052,soffit,r,back+.064,soffit+.051,shadow);
  f.cap(l,r,-.058,back+.038,.227,satin);
  f.wall(l,r,back+.038,.099,soffit,recess);
  for(const [a,b] of [[l,middle-.416],[middle-.416,middle+.426],[middle+.426,r]]){
    f.box(a+.011,back,.175,b-.011,back+.03,soffit-.053,green);
    for(const z of [.607,1.497,2.572]){
      const u=a<middle-.6?b-.029:a+.018;
      rod(f.p(u,back-.017,z),f.p(u,back-.017,z+.122),.014,recess,7);
    }
  }
  for(const a of [middle-.426,middle+.41])f.rail(a-.021,a+.021,back-.027,back+.011,.213,soffit-.027,recess);
  waltonNumber(f,middle,back-.056,Z(659),1.147,.727);
  waltonNumber(f,r-.393,back-.041,Z(799),.784,.693);
  f.rail(U(135),U(155),back-.033,back+.006,Z(720),Z(697),blue);
  f.wall(U(138),U(152),back-.039,Z(716),Z(701),ceramic);
  for(let k=0;k<3;k++){
    const z=Z(683+14*k);
    carved(f,disk(middle,z,.091,16),back-.043,back-.023,ceramic);
    carved(f,disk(middle,z,.073,16),back-.051,back-.042,k===0?red:ink);
    if(k<2)rod(f.p(middle-.065,back-.067,z+.029),f.p(middle+.065,back-.067,z-.043),.016,white,6);
    else rod(f.p(middle,back-.077,z-.061),f.p(middle,back-.077,z+.048),.015,satin,6);
  }
  for(const a of [U(143),U(217)]){
    f.box(a-.028,back-.068,1.046,a+.028,back+.003,1.17,fitting);
    rod(f.p(a,back-.071,1.132),f.p(a+.083,back-.075,1.132),.016,green,6);
  }
  // Shallow fixture in the deep east jamb. Two curved conduit runs are
  // visible above the blue street plate.
  const conduits=[
    [[24,623],[24,573],[26,569],[310,569],[317,571],[321,578],[321,613],[325,618],[337,620]],
    [[2,539],[2,557],[4,564],[13,569]],
    [[2,516],[256,516],[261,517],[266,521],[268,527],[268,547]]
  ];
  for(const path of conduits)for(let k=1;k<path.length;k++){
    const p=i=>f.p(U(path[i][0]),-.112,Z(path[i][1]));
    rod(p(k-1),p(k),.014,wire,7);
  }
  for(const [u,z] of [[20,572],[269,539],[323,587],[3,515],[16,565],[27,608]])
    f.box(U(u)-.03,-.138,Z(z)-.025,U(u)+.03,-.063,Z(z)+.024,satin);
  rod(f.p(U(11),-.062,Z(496)),f.p(U(11),-.218,Z(494)),.034,steel,7);
  rod(f.p(U(11),-.219,Z(499)),f.p(U(11),-.22,Z(488)),.084,white,10);
  rod(f.p(U(11),-.221,Z(500)),f.p(U(11),-.221,Z(495)),.057,ink,10);
}
function equipment(f){
  for(const px of [211,868,1519]){
    const x=U(px),h=Z(445);
    f.box(x-.175,-.214,h-.092,x+.175,-.043,h+.109,iron);
    f.wall(x-.141,x+.141,-.218,h-.067,h+.048,ceramic);
    f.box(x-.192,-.264,h+.056,x+.192,-.104,h+.093,wire);
    light(f,x-.172,x+.172,-.183,h-.103);
  }
  for(const [u,y] of [[702,311],[1307,275],[503,343]]){
    const p=d=>f.p(U(u),d,Z(y));
    rod(p(-.009),p(-.147),.026,fitting,7);
    rod(p(-.146),p(-.177),.043,iron,9);
  }
  const mark=(p,z,r,d,m)=>carved(f,disk(U(p),Z(z),r,20),d,d+.032,m);
  mark(1032,566,.11,-.136,steel);
  mark(1032,566,.085,-.169,red);
  mark(1032,566,.055,-.194,iron);
  mark(1032,566,.019,-.213,red);
  for(const x of [U(1106),U(1218)]){
    f.box(x-.188,-.114,Z(755),x+.188,.008,Z(732),groove);
    f.box(x-.177,-.129,Z(751),x+.177,-.113,Z(735),green);
    for(const a of [x-.084,x+.084]){
      rod(f.p(a,-.119,Z(743)),f.p(a,-.152,Z(743)),.061,ink,12);
      rod(f.p(a,-.149,Z(743)),f.p(a,-.175,Z(743)),.042,fitting,10);
      for(const d of [-1,1])f.wall(a+d*.018-.005,a+d*.018+.005,-.178,Z(745),Z(742),ink);
    }
  }
  for(const x of [U(981),U(996)])f.rail(x-.083,x+.083,-.122,-.029,Z(718),Z(709),steel);
  for(const x of [U(989),U(1027)])rod(f.p(x,-.113,Z(775)),f.p(x,-.183,Z(772)),.046,iron,10);
}
function notices(f) {
  for(const x of [358,524,683,844,975,1168,1327,1489,1648]){
    const u=U(x);
    f.rail(u-.141,u+.141,-.101,-.023,Z(696),Z(664),ceramic);
    f.wall(u-.132,u+.132,-.106,Z(694),Z(665),emerald);
    f.wall(u-.124,u+.124,-.109,Z(693),Z(666),white);
    for(const [word,width,y] of [['RESERVED',.23,675],['FOR',.089,682],['EMPLOYEES',.229,690]]){
      raised(f,word,u,-.113,Z(y),width,.057,emerald,'bold',.003);
    }
    for(const y of [666,693])rod(f.p(u,-.108,Z(y)),f.p(u,-.121,Z(y)),.006,iron,6);
  }
  for(const [px,small] of [[20,true],[442,false],[1007,false],[1039,true]]){
    const u=U(px),w=small?.144:.212;
    f.rail(u-w,u+w,-.109,-.051,Z(small?691:697),Z(654),px===20?caution:notice);
    const h=Z(665);
    f.wall(u-w+.015,u+w-.015,-.115,h,h+.114,px===1039?ink:red);
    raised(f,px===1039?'NOTICE':'PRIVATE',u,-.121,h+.027,w*1.68,.067,white,'bold',.005);
    for(let i=0;i<6;i++){
      const delta=w*(i===4?.54:i===1?.77:.88);
      f.wall(u-delta,u+delta,-.114,h-.043-i*.046,h-.031-i*.046,px===1039?ink:red);
    }
    if(!small)raised(f,'ONLY',u,-.118,h-.352,.192,.06,red,'bold',.004);
  }
}
export function waltonFace(f,t,edge) {
  const [l,r]=entry,w=f.width;
  const bands=[.189,Z(620),Z(433),Z(248),Z(20),14.11,t];
  f.wall(0,l,.006,.031,Z(596),groove);
  f.wall(r,w,.006,.031,Z(596),groove);
  f.wall(0,w,.006,Z(596),t,groove);
  for(let i=0;i<bands.length-1;i++){
    const z=bands[i],top=bands[i+1];
    const band=(a,b,z0)=>{
      f.rail(a,b,-.032,.007,z0,top-.013,putty);
      const pitch=w/171;
      for(let j=Math.floor(a/pitch);j<171&&j*pitch<b;j++){
        const left=Math.max(a,j*pitch+.008),right=Math.min(b,j*pitch+pitch-.012);
        if(right-left<.027)continue;
        const p=left+.014,q=right-.014,A=z0+.024,B=top-.017;
        f.wall(p,q,-.073,A,B,j%13===2?stripe:j%9===3?putty:tan);
        quad(f.p(left,-.032,z0),f.p(p,-.073,A),f.p(p,-.073,B),f.p(left,-.032,top-.013),putty);
        quad(f.p(q,-.073,A),f.p(right,-.032,z0),f.p(right,-.032,top-.013),f.p(q,-.073,B),groove);
        quad(f.p(left,-.032,z0),f.p(right,-.032,z0),f.p(q,-.073,A),f.p(p,-.073,A),mortar);
        quad(f.p(p,-.073,B),f.p(q,-.073,B),f.p(right,-.032,top-.013),f.p(left,-.032,top-.013),groove);
      }
    };
    if(z<Z(596)){
      band(0,l,z);band(r,w,z);
      if(top>Z(596))band(l,r,Z(596)+.014);
    }else band(0,w,z);
  }
  f.box(-.063,-.146,t-.361,w+.061,.235,t+.238,putty);
  f.box(-.091,-.174,t+.233,w+.091,.26,t+.321,edge);
  service(f);
  equipment(f);
  notices(f);
  enwave(f,U(159),-.224,Z(401),5.324);
}
