// The 2025 vertical photograph shows the main entrance drive and an
// eight-bay lay-by between two parallel rows of young trees. A second
// diagonal path joins Grosvenor. Keep the centre line to M315 clear.
import {
  M,B,v,Z,rod,segment,letters,aluminium,ash,zinc,light,metal,lamp,emitter,
  charcoal,plate,ring,tri,quad,
} from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { stair, parkStairs } from './entries.js';
import { fit,ringPost } from './manufactured.js';
import { wordmark } from './wch-letters.js';
import { southParked } from '../../assets.js';
import { oval } from '../../../core/shapes.js';
import { white, silver, lining, limestone } from './wch-shell.js';
const cement=new M(0xb9b3ab,.0214),sand=new M(0xccc1ad,.0214),bed=new M(0x635045,.0217),
  pavement=new M(0xa6a39d,.0214),joint=new M(0x918b80,.0214),stone=new M(0xc5bcb3,.0216),
  leaves=new M(0x586b33,.0217),sprig=new M(0x738a46,.0217),
  lawn=new M(0x687b47,.0217),peat=new M(0x584f47,.0217),
  orange=new M(0xab2732,-.12),blue=new M(0x243b6a,-.12),flagWhite=new M(0xe8e6da,-.12),
  paint=new M(0xede8d7,.26),directory=new M(0x1b4960,.43),
  reading=new M(0x64878d,.44),led=new M(0xf4eee1,1.26);
function kerria(fine) {
  oval(v(.008,.007,.304),v(.404,.384,.354),leaves,fine?8:5,fine?5:3,.817);
  if(!fine)return;
  for(const [x,y,h] of [[-.203,-.183,.383],[.146,-.224,.327],[.207,.188,.407],[-.132,.177,.395],[.031,-.071,.501]]) {
    rod(v(.004,.009,.048),v(x,y,h),.022,bed,5);
    oval(v(x,y,h),v(.206,.225,.162),sprig,7,4,.789);
  }
}
function hoop(fine) {
  const at=i=>v(.245*Math.cos(i),0,.489+.245*Math.sin(i));
  const k=fine?10:5;
  for(let i=0;i<k;i++)rod(at(i*Math.PI/k),at((i+1)*Math.PI/k),.029,zinc,fine?6:4);
  for(const x of [-.245,.245]) {
    rod(v(x,0,0),v(x,0,.493),.029,zinc,fine?6:4);
    if(fine)rod(v(x,0,.002),v(x,0,.035),.079,zinc,6);
  }
}
function bench(fine) {
  B(-1.133,-.271,.371,1.156,.242,.447,metal);
  for(const x of [-.881,.873]) {
    B(x-.054,-.103,.039,x+.057,.064,.389,zinc);
    B(x-.063,-.214,.026,x+.073,.21,.077,zinc);
    rod(v(x,.11,.304),v(x,.35,.947),.044,zinc,5);
    if(fine) {
      rod(v(x,-.207,.421),v(x,-.262,.686),.024,metal,6);
      rod(v(x,-.262,.686),v(x,.278,.68),.026,metal,6);
    }
  }
  if(fine) {
    for(let j=0;j<7;j++){
      B(-1.13,-.264+j*.074,.447,1.153,-.212+j*.074,.473,zinc);
      B(-1.123,.216+j*.019,.521+j*.062,1.145,.24+j*.019,.556+j*.062,zinc);
    }
  }else B(-1.123,.228,.524,1.145,.302,.933,zinc);
}
function planter(x,y) {
  rod(v(x,y,.168),v(x,y,.571),.32,charcoal,10,.416);
  rod(v(x,y,.566),v(x,y,.607),.429,zinc,10);
  rod(v(x,y,.607),v(x,y,.619),.387,bed,10);
  block(x-.322,y-.324,x+.321,y+.327);
}
function wayfinding(x,y,h,lit=true) {
  const p=v(x,y,.15);
  rod(p,v(x,y,h),.094,zinc,8,.064);
  rod(p,v(x,y,.433),.128,metal,8);
  for(const sign of [-1,1]) {
    B(x-.193,y+.261*sign-.221,h-.092,x+.197,y+.261*sign+.221,h+.072,metal);
    B(x-.134,y+.261*sign-.187,h-.138,x+.138,y+.261*sign+.189,h-.092,lamp);
  }
  if(lit)emitter(v(x,y,h-.216),7.132,14,0xffdfbd);
  block(x-.128,y-.127,x+.127,y+.128);
}
function flags() {
  const x=1190.207;
  for(const y of [-255.157,-257.882,-260.606]) {
    rod(v(x,y,.14),v(x,y,9.496),.084,silver,8,.055);
    rod(v(x,y,.17),v(x,y,.403),.145,zinc,9);
    block(x-.122,y-.123,x+.122,y+.123);
    rod(v(x,y,9.495),v(x,y,9.573),.071,silver,8,.045);
    const cloth=(i,j)=>{
      const u=i/12,t=j/6;
      return v(x-1.591*u,y+u*(.374+.214*Math.sin(10.409*u+t)),8.553+t*.854-u*.413+.066*u*Math.sin(8.37*u+t));
    };
    const stripes=[0x73488e,0x3c6799,0x539750,0xe6c13b,0xd57939,0xb42741].map(c=>new M(c,-.12));
    for(let i=0;i<12;i++)for(let j=0;j<6;j++) {
      const union=j>=3&&i<6;
      const cross=j===4||i===2||i===3;
      const flag=y===-257.882?(i<3||i>=9?orange:flagWhite):union?(cross?flagWhite:blue):orange;
      quad(cloth(i,j),cloth(i,j+1),cloth(i+1,j+1),cloth(i+1,j),y<-260?stripes[j]:flag);
    }
    if(y===-257.882) {
      const leaf=[[0,2.57],[.581,1.43],[1.179,1.767],[.867,.578],[1.714,1.109],[1.911,.532],[2.389,.655],
        [2.239,.144],[2.449,.012],[1.261,-.927],[1.446,-1.314],[.106,-1.221],[.136,-2.314]];
      for(const s of [-1,1]) {
        const pt=([u,w])=>cloth(6+u*s,3+w).add(v(0,-.018,0));
        for(let i=1;i<leaf.length;i++)tri(pt([0,0]),pt(leaf[i-1]),pt(leaf[i]),orange);
      }
    }
  }
}
function gardenWalk() {
  // Four rectangular beds open up into the recessed waiting plaza.
  for(const [x,y,u,t] of [[1162.736,-307.322,1184.822,-301.19],
    [1162.671,-300.448,1192.077,-293.844],[1162.632,-292.827,1184.549,-285.615],
    [1162.543,-284.808,1184.534,-277.601],[1162.61,-276.722,1184.516,-271.511]]) {
    B(x,y,.129,u,t,.194,peat);
    B(x+.347,y+.296,.193,u-.33,t-.282,.212,lawn);
    B(u-.216,y,.173,u,t,.275,cement);
  }
  B(1161.571,-271.423,.112,1185.173,-255.085,.158,pavement);
  for(let j=0;j<10;j++) {
    const y=-270.442+j*1.502;
    B(1161.67,y,.159,1185.006,y+.017,.166,joint);
  }
  for(const y of [-267.252,-258.617]) {
    for(const x of [1164.322,1175.124,1183.166]) {
      rod(v(x,y,.151),v(x,y,.175),.881,bed,12);
      ring(v(x,y,.177),v(1,0),v(0,1),.874,.037,metal,16);
    }
    for(const x of [1169.831,1179.247]) {
      for(const u of [x-1.135,x+1.127])
        B(u-.045,y-.278,.147,u+.042,y+.263,.184,zinc);
      block(x-1.139,y-.294,x+1.155,y+.283);
    }
  }
  B(1161.596,-254.969,.105,1212.303,-247.425,.179,sand);
  B(1177.631,-247.398,.113,1209.878,-225.783,.145,lawn);
  const walk=[[1184.673,-224.888],[1188.844,-224.888],[1219.01,-251.554],[1213.335,-251.698]];
  plate(walk,.19,sand);
  B(1196.469,-248.109,.165,1208.951,-246.187,.23,bed);
  B(1166.199,-245.527,.145,1178.575,-223.789,.214,slip);
  B(1166.394,-244.717,.222,1172.966,-238.538,.329,aluminium);
  for(let j=0;j<15;j++)B(1166.67+j*.415,-244.457,.313,1166.87+j*.415,-238.742,.383,metal);
  for(const [x,y] of [[1185.826,-258.069],[1185.841,-266.58],[1178.017,-296.463],[1201.263,-274.315],
    [1197.418,-266.214],[1204.81,-251.908],[1175.964,-251.673]])
    wayfinding(x,y,5.117);
  flags();
}
const slip=new M(0xb9ad9b,.0214);
function arrivalLane() {
  B(1184.711,-287.922,.107,1213.206,-254.728,.157,pavement);
  B(1192.392,-305.473,.138,1205.994,-283.362,.171,cement);
  B(1185.265,-284.985,.154,1194.026,-255.311,.168,cement);
  B(1194.073,-284.956,.145,1200.078,-255.274,.176,pavement);
  B(1200.044,-285.069,.144,1210.828,-255.19,.172,cement);
  B(1206.189,-278.859,.118,1222.748,-271.893,.188,stone);
  B(1206.181,-305.881,.158,1222.713,-278.842,.179,stone);
  for(const y of [-298.357,-291.861,-284.816,-277.54,-270.186,-263.013,-255.777])
    B(1191.98,y,.174,1206.079,y+.026,.185,joint);
  // The unobstructed hatched aisle is left of the patient drop-off.
  for(let j=0;j<7;j++) {
    const x=1187.065+j*.907;
    const f=segment([x,-262.929],[x-1.37,-259.819]);
    f.ledge(0,f.width,.162,.178,-.034,.031,paint);
  }
  const aisles=[-284.78,-282.037,-279.298,-276.56,-273.817,-271.076,-268.329,-265.586,-262.846,-259.716,-256.458];
  for(const y of aisles)B(1185.417,y,.166,1193.978,y+.069,.181,paint);
  B(1185.377,-284.92,.157,1185.455,-256.453,.186,paint);
  B(1193.856,-284.885,.164,1193.931,-256.427,.194,paint);
  for(const [y,colour,sign] of [[-283.405,0xe3e1dc,0],[-280.664,0xdee2dc,1],[-277.927,0x24252b,0],
    [-275.172,0x3d3938,0],[-269.683,0xb0a9a0,0],[-266.947,0x24252b,1],
    [-264.195,0x32323a,1],[-258.054,0x30425d,0]]) {
    southParked(v(1189.531,y,.179),sign?Math.PI:0,colour);
    block(1187.286,y-.936,1191.772,y+.938);
  }
  B(1184.466,-285.338,.126,1191.71,-284.918,.834,limestone);
  B(1184.447,-285.395,.828,1191.754,-284.869,.909,silver);
  const face=segment([1191.739,-285.391],[1184.486,-285.391]);
  wordmark(face,"WOMEN'S",3.627,.982,6.957,1.032,-.111,led,.194);
  for(let j=0;j<6;j++) {
    const x=1185.107+j*1.176;
    B(x-.041,-285.254,.82,x+.051,-285.121,1.12,zinc);
  }
  block(1184.447,-285.396,1191.749,-284.861);
  emitter(v(1188.398,-285.744,.486),4.75,9,0xffe4b1);
  for(const [x,y] of [[1202.772,-272.661],[1202.776,-274.272],[1202.78,-275.876],
    [1201.353,-282.612],[1202.779,-282.644],[1204.218,-282.666],
    [1219.094,-274.348],[1219.109,-277.792]])planter(x,y);
  for(const [x,y] of [[1200.616,-256.362],[1204.431,-256.328],[1205.914,-273.115],
    [1205.899,-276.274],[1212.04,-298.93],[1217.267,-301.226]]) {
    rod(v(x,y,.162),v(x,y,1.182),.087,aluminium,7);
    block(x-.087,y-.087,x+.087,y+.087);
  }
}
function southWalk() {
  B(1219.584,-307.712,.138,1253.466,-299.94,.189,cement);
  B(1219.637,-305.308,.109,1222.732,-283.877,.201,stone);
  B(1229.393,-306.707,.183,1252.711,-304.933,.239,bed);
  for(const y of [-306.749,-305.014])
    B(1229.344,y,.197,1252.844,y+.137,.281,limestone);
  stair(parkStairs.wchTerrace,cement,stone);
  for(const y of [-304.284,-300.199]) {
    const a=v(1247.962,y,1.203),b=v(1252.007,y,2.386);
    rod(a,b,.036,aluminium,6);
    if(y< -302)rod(b,v(1253.886,y,2.386),.036,aluminium,6);
    for(const dx of [0,1.393,2.787,4.051]) {
      const p=v(a.x+dx,y,a.z+.293*dx);
      rod(p,p.add(Z.scale(-.961)),.032,zinc,6);
    }
  }
  // Separate the open glass guard from the raised medical-office floor.
  B(1251.912,-304.299,1.295,1253.754,-304.266,2.359,clearGuard);
  B(1253.833,-304.297,1.297,1253.866,-299.946,2.368,clearGuard);
  rod(v(1253.857,-304.338,2.383),v(1253.857,-299.94,2.383),.036,aluminium,6);
  for(const x of [1224.156,1228.696,1234.586,1244.454,1252.632])
    wayfinding(x,-307.61,4.212,false);
  // Impark meter in the Grenville planting strip.
  const x=1247.943,y=-307.341;
  B(x-.21,y-.167,.18,x+.21,y+.184,1.829,charcoal);
  B(x-.249,y-.189,1.801,x+.249,y+.228,1.919,zinc);
  B(x-.131,y-.179,.945,x+.138,y-.129,1.342,reading);
  B(x-.137,y-.178,.363,x+.137,y-.158,.733,paint);
  const f=segment([x+.182,y-.169],[x-.183,y-.169]);
  letters(f,'P',.181,1.476,.248,.224,.022,paint);
  block(x-.207,y-.171,x+.208,y+.191);
}
const clearGuard=new M(0x779998,-6);
export function hospitalSite() {
  gardenWalk();arrivalLane();southWalk();
}
export function hospitalFittings() {
  for(const y of [-267.252,-258.617])for(const x of [1169.831,1179.247])
    fit(bench,v(x,y,.166),y>-260?0:Math.PI,1,1,46);
  for(let j=0;j<13;j++)fit(hoop,v(1223.642+j*.918,-301.163,.181),0,1,1,32);
  for(let j=0;j<11;j++)fit(hoop,v(1225.619+1.098*j,-224.517,.164),Math.PI*.5,1,1,34);
  for(let j=0;j<7;j++)fit(ringPost,v(1197.108+j*1.877,-247.288,.231),0,.917,.953,29);
  for(const [x,y] of [[1202.772,-272.661],[1202.776,-274.272],[1202.78,-275.876],
    [1201.353,-282.612],[1202.779,-282.644],[1204.218,-282.666],
    [1219.094,-274.348],[1219.109,-277.792]])fit(kerria,v(x,y,.607),0,.916,1.319,43);
  for(let i=0;i<26;i++)
    fit(kerria,v(1229.958+i*.886,-305.858,.236),0,.781,.717,25);
  for(const y of [-304.193,-296.483,-289.282,-281.369,-274.146])
    for(let j=0;j<18;j++)fit(kerria,v(1163.424+j*1.198,y-2.03,.197),0,1.103,.917,32);
}
