// John entrance. Corners, canopy depth and the separate covered walk
// follow 2956 and the orthophoto. The interior and fittings behind the
// drip edge are a study pending a clear photograph at pedestrian height.
import {M,B,v,Z,div,quad,span,panel,frame,rod,rodZ,pi,emitter,text,alloy} from './craft.js';
import {aptDoor} from './190-plan.js';
import * as c from './190-kit.js';

const hinges=new M(0xada99d,.576),kick=new M(0x92928c,.539),gold=new M(0xc7ab77,.58),
  sand=new M(0xbda488,.0212),mat=new M(0x383631,.0217),hall=new M(0xccbeae,.37922),
  liner=new M(0x8d7e6c,.0212),smoke=new M(0x536665,-8.328),niche=new M(0x695846,.37925),
  terrazzo=new M(0xb0a695,.0213),diffuse=new M(0xc3d1cc,.27);
const [a,b]=aptDoor;

function letterSlots(){
  // Common mail slots visible behind the double doors. No names,
  // unit numbers or private information on the keyed cabinets.
  B(9.104,3.923,.362,11.737,4.189,2.084,c.oldWood);
  B(9.174,3.866,.716,11.673,3.929,1.848,c.gun);
  for(let i=0;i<7;i++)for(let j=0;j<4;j++){
    const x=9.191+i*.352,y=.732+j*.274;
    B(x,3.848,y,x+.34,3.899,y+.262,j===0&&i===6?c.gun:kick);
    if(j===0&&i===6)continue;
    B(x+.063,3.842,y+.172,x+.308,3.851,y+.196,c.dark);
    rod(v(x+.045,3.854,y+.074),v(x+.045,3.829,y+.074),.014,hinges,8);
  }
}
function doors(){
  const z=.238,h=2.416,y=.742,l=a+.319,r=b-.322,mid=(l+r)/2;
  frame(a,b,y-.023,z,2.796,.066,.152,c.dark);
  for(let x of [l,r]){
    B(x-.038,y-.036,z,x+.037,y+.122,2.801,c.metal);
    B(x-.017,y-.047,z,x+.009,y-.013,2.799,c.high);
  }
  for(const [p,q]of [[a+.06,l-.038],[r+.04,b-.062]]){
    panel(p,q,y+.024,z+.061,h,c.net);
    B(p,y-.028,1.106,q,y+.088,1.175,c.low);
    panel(p,q,y-.013,.369,.412,diffuse);
  }
  for(const [p,q,j] of [[l+.035,mid-.008,1],[mid+.008,r-.034,-1]]){
    frame(p,q,y+.006,z,h,.077,.087,c.metal);
    B(p+.001,y-.019,z+.018,q-.003,y+.093,z+.172,c.high);
    panel(p+.074,q-.076,y+.04,z+.17,h-.069,j>0?c.lobby:smoke);
    B(p+.076,y+.051,1.106,q-.075,y+.112,1.169,c.low);
    const x=j>0?q-.115:p+.116;
    for(let u of [.997,1.374])rod(v(x,y+.036,u),v(x,y-.082,u),.015,hinges,9);
    rodZ(x,y-.077,.928,1.439,.019,hinges,9);
    for(let t of [.406,1.549,2.192]){
      const k=j>0?p+.009:q-.009;
      rodZ(k,y-.009,t,t+.111,.012,kick,8);
    }
    B(p+.193,y+.079,h-.049,q-.174,y+.141,h+.046,kick);
    B(p+.013,y-.016,z+.035,q-.011,y+.006,z+.147,alloy);
  }
  B(a,y-.018,h,b,y+.123,h+.073,c.low);
  panel(a+.041,b-.032,y+.031,h+.074,2.757,c.panes[0]);
  B(a+.052,y-.088,.209,b-.045,y+.092,z,kick);
  B(l-.071,y-.623,.216,r+.071,y-.091,.219,mat);
  for(let i=0;i<9;i++)B(l-.068,y-.581+i*.056,.219,r+.068,y-.574+i*.056,.223,c.gun);
  B(8.652,.695,.814,8.969,.728,1.581,c.iron);
  B(8.678,.681,.845,8.943,.722,1.544,kick);
  panel(8.706,8.916,.677,1.361,1.517,c.dark);
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){
    const x=8.724+i*.067,z=1.092+j*.067;
    B(x-.017,.661,z,x+.029,.683,z+.047,hinges);
  }
  for(let i=0;i<6;i++)panel(8.724,8.894,.667,.889+.022*i,.902+.022*i,c.iron);
  B(11.734,.661,1.151,11.889,.738,1.322,hinges);
  rod(v(11.809,.674,1.235),v(11.809,.644,1.235),.054,alloy,12);
}
function lobby(){
  // A 2.05 m outside passage leads behind the lobby. It has its own
  // wall, tiled soffit and rear access, and remains traversable in game.
  B(8.634,.701,.083,a,1.033,2.887,c.brick);
  B(b,.701,.083,12.135,1.044,2.889,c.brick);
  B(11.976,.001,.082,12.135,.991,2.873,c.row);
  B(8.634,.702,.086,8.914,7.473,2.916,c.brick);
  B(11.85,1.031,.129,12.168,7.467,2.876,hall);
  B(9.013,5.721,.171,12.123,5.973,2.887,hall);
  B(8.784,1.147,.161,9.143,6.134,2.753,sand);
  B(8.873,.728,.159,11.935,5.843,.228,terrazzo);
  B(8.892,.999,2.729,11.916,5.869,2.817,hall);
  for(const t of [1.721,3.593]){
    c.lamp(10.20,t,2.727);c.lamp(10.598,t,2.727);
  }
  doors();letterSlots();
  B(6.243,7.46,.072,8.706,7.741,2.896,c.row);
  frame(6.837,7.931,7.415,.142,2.349,.066,.076,c.low);
  B(6.864,7.432,.184,7.911,7.492,2.316,c.metal);
  B(6.911,7.406,.218,7.857,7.464,.418,hinges);
  B(7.716,7.369,.981,7.761,7.432,1.276,alloy);
  for(let i=0;i<8;i++)panel(7.132,7.655,7.415,1.716+i*.04,1.741+i*.04,c.low);
  for(const t of [1.85,4.283,6.711])c.lamp(7.604,t,2.817);
  for(const t of [1.12,3.94,6.64]){
    const z=2.462;
    B(8.544,t-.16,z-.068,8.679,t+.16,z+.039,c.gun);
    B(8.517,t-.109,z-.119,8.566,t+.109,z-.033,c.led);
  }
  B(8.59,2.012,.144,8.636,6.857,.342,c.tower);
  B(8.611,1.16,2.672,8.692,7.454,2.763,c.trim);
  // Canopy and two deep channel rods. Curb and cap at its edges are
  // also visible from above, independent of the horizontal window band.
  B(6.245,-.941,2.576,12.127,.367,2.797,c.pale);
  B(6.291,-.876,2.556,12.085,.68,2.611,c.ceil);
  for(const x of [6.27,11.793])B(x,-.943,2.574,x+.317,.337,2.839,hinges);
  B(6.238,-.974,2.538,12.136,-.912,2.808,c.low);
  B(6.234,-.985,2.78,12.142,-.883,2.835,c.high);
  for(let i=0;i<21;i++){
    const x=6.365+i*.276;
    B(x-.006,-.897,2.551,x+.006,.373,2.581,liner);
  }
  for(let x of [7.484,9.382,11.292])c.lamp(x,-.412,2.549);
  text('190',10.37,-.987,2.658,.388,.161,c.cream);
  B(8.588,.043,2.827,12.158,7.531,3.126,c.brick);
  B(8.571,.023,2.763,12.154,.396,2.852,c.trim);
  B(11.739,.699,1.548,11.976,.713,1.931,c.low);
  emitter(v(10.06,-.201,2.411),4.976,.439,0xffdfbd);
  emitter(v(7.628,5.617,2.588),3.449,.233,0xffe0b9);
}
export function aptEntry(){
  c.aptGroup('canopy, glazed vestibule and covered return',lobby);
}
