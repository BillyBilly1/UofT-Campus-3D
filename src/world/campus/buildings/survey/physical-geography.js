// 45 St George. The fourteen-centimetre eastern jog, projecting west
// entrance block and two recessed corners follow municipal OID 138625.
// The baluster openings are pierced right through the parapet.
import { M, group, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, pole, quad, rod } from '../../core/geometry.js';
import { pg, pgBase, pgTop, pgRise, pgRun } from '../../../../simulation/campus/galbraith.js';
import { place, Dice, emitter } from '../design.js';
import { cityscapeRoof } from '../context.js';
import { wall, cut, entry, sign } from '../robarts/huron-detail.js';
import { panel } from '../circle-west-masonry.js';
import { flue, openPot } from '../flues.js';
import { myhalDock } from './myhal-dock.js';

const brick=new M(0x835246,.0215), mahogany=new M(0x4a3025,.0218);
const shadow=new M(0x57453d,.34), limestone=new M(0xcebfa5,.0212);
const warm=new M(0xb5a78c,.0212), cap=new M(0x57837b,.323), trim=new M(0x706456,.349);
const base=new M(0x8e7962,.0216), iron=new M(0x393831,.31), brass=new M(0xbb9863,.461);
const pale=new M(0xcac5b3,.305), pewter=new M(0x888b88,.419), grille=new M(0x45494a,.191);
const zRoof=14.046,tar=new M(0x554f52,.243);
const v=(x,y,z=0)=>new V(x,y,z);
const ring=[[482.26,-200.37],[483.45,-200.38],[483.45,-198.36],[509.62,-198.45],
  [509.61,-199.68],[509.74,-199.68],[509.2,-216.1],[509.03,-216.1],
  [509.03,-217.76],[483.5,-217.67],[483.5,-215.96],[482.2,-215.95]];

function turned(x) {
  const shape=[[14.075,.126],[14.167,.125],[14.191,.086],[14.294,.109],[14.356,.121],
    [14.537,.064],[14.777,.042],[14.829,.082],[14.87,.109],[14.916,.11]];
  for(let i=1;i<shape.length;i++) {
    const [z,r]=shape[i-1],[h,t]=shape[i];
    rod(v(x,.143,z),v(x,.143,h),r,i%3?limestone:warm,8,t);
  }
}
function cornice(w,axes,major) {
  const a=-w/2,b=w/2;
  // Ogee, dentils, the deeper modillion shelf and folded copper fascia.
  for(const [z,h,t,m] of [[13.024,.063,.083,warm],[13.087,.059,.128,limestone],[13.145,.154,.098,shadow],
    [13.295,.061,.237,warm],[13.356,.114,.302,limestone],[13.466,.154,.251,shadow],
    [13.616,.091,.619,warm],[13.701,.116,.663,limestone],[13.811,.093,.724,cap],[13.896,.181,.038,warm]]) {
    const d=major?t*.72:0;
    B(a-d,-t,z,b+d,.365,z+h,m);
  }
  for(const [pitch,low,t,r] of [[.177,13.143,.186,.051],[.601,13.441,.55,.097]]) {
    const n=Math.max(1,Math.floor(w/pitch));
    for(let i=0;i<n;i++) {
      const x=a+(i+.5)*w/n;
      B(x-r,-t,low,x+r,-.05,low+.165,limestone);
      if(t>.4)B(x-r-.021,-t-.034,low+.14,x+r+.021,-.142,low+.199,warm);
    }
  }
  let p=a;
  for(const x of axes.filter((_,i)=>i%2===0)) {
    B(p,.0,14.059,x-.972,.29,14.931,brick);
    for(let i=-3;i<=3;i++)turned(x+.271*i);
    for(const s of [-1,1])B(x+s*.964,-.018,14.041,x+s*1.038,.297,14.941,warm);
    p=x+.972;
  }
  B(p,0,14.059,b,.29,14.931,brick);
  B(a-.039,-.053,14.922,b+.039,.334,15.077,cap);
  B(a-.059,-.063,15.068,b+.059,.351,15.11,new M(0x73978a,.306));
  for(let x=a+.748;x<b;x+=.96)B(x-.014,-.069,14.925,x+.009,.36,15.117,trim);
}
function quoins(x,s) {
  for(let j=0;j<31;j++) {
    const z=.762+j*.396;
    B(x,-.074,z,x+(j%2?.384:.599)*s,.064,z+.37,j%5?limestone:warm);
    B(x,-.079,z+.351,x+(j%2?.383:.594)*s,.067,z+.375,warm);
  }
  B(x,-.042,14.035,x+s*.376,.334,14.948,limestone);
}
function conditioner(x,z) {
  B(x-.388,-.548,z,x+.389,.186,z+.436,pewter);
  B(x-.343,-.552,z+.037,x+.346,-.541,z+.398,grille);
  for(let j=0;j<18;j++)B(x-.337+j*.038,-.562,z+.045,x-.321+j*.038,-.544,z+.387,pale);
  for(const s of [-1,1]) {
    const a=x+s*.389;
    B(a,-.397,z+.059,a+.016*s,-.101,z+.366,iron);
    for(let j=0;j<7;j++)B(a,-.398+.043*j,z+.076,a+.022*s,-.379+.043*j,z+.348,grille);
    B(x+s*.292,-.522,z-.046,x+s*.333,.127,z,trim);
    rod(v(x+s*.314,-.468,z-.031),v(x+s*.314,.113,z-.462),.018,iron,5);
  }
}
function trimLight(q) {
  const {x,r,low,z}=q;
  for(const s of [-1,1]) {
    B(x+r*s,-.048,low,x+(r+.152)*s,.073,z+.148,limestone);
    B(x+(r+.025)*s,-.083,low,x+(r+.058)*s,-.043,z+.075,warm);
  }
  B(x-r,-.051,z,x+r,.036,z+.148,limestone);
  B(x-r-.037,-.092,z+.034,x+r+.037,-.027,z+.067,warm);
  B(x-r-.216,-.197,low-.127,x+r+.216,.021,low-.052,limestone);
  for(const s of [-1,1])B(x+s*.195,.159,low+.032,x+s*.195+.021,.193,z-.038,pale);
}
function entrance(x) {
  for(const s of [-1,1]) {
    const u=x+s*1.226;
    B(u-.185,-.242,pgTop,u+.186,.01,4.462,shadow);
    B(u-.151,-.299,pgTop+.312,u+.153,-.128,4.286,mahogany);
    B(u-.224,-.386,pgTop,u+.223,-.116,pgTop+.323,warm);
    B(u-.242,-.372,4.202,u+.242,.029,4.343,limestone);
    for(let k=-2;k<=2;k++)B(u+k*.055,-.324,pgTop+.405,u+k*.055+.022,-.272,4.15,trim);
  }
  B(x-1.532,-.421,4.292,x+1.527,.009,4.565,mahogany);
  B(x-1.628,-.523,4.539,x+1.628,.027,4.666,shadow);
  sign('PHYSICAL GEOGRAPHY',x,-.435,4.354,2.391,.129,brass);
  for(const s of [-1,1]) {
    const p=x+1.659*s;
    quad(v(x,-.44,5.403),v(p,-.44,4.662),v(x,-.44,4.66),v(x,-.44,4.66),mahogany);
    for(const d of [.0,.103]) {
      rod(v(x,-.461,5.386+d),v(p,-.461,4.648+d),.064,d?cap:warm,6);
      rod(v(x,-.147,5.386+d),v(p,-.147,4.648+d),.064,d?cap:warm,6);
    }
    quad(v(x,-.478,5.521),v(p,-.478,4.783),v(p,.074,4.783),v(x,.074,5.521),cap);
  }
  rod(v(x,-.339,4.036),v(x,-.339,4.298),.159,new M(0xffdc9c,1.581),10,.108);
  sign('45',x,-.018,3.582,.37,.194,brass);
  emitter(v(x,-.713,3.92),4.237,6.669,0xffd7a2);
}
function stairs() {
  const run=pgRun;
  B(-2.03,-3.79,.057,2.03,-3.046,pgBase,base);
  for(let j=0;j<6;j++) {
    const y=-3.05+run*j,h=pgBase+(j+1)*pgRise;
    B(-1.76,y,.083,1.76,j===5?.753:y+run,h,base);
    B(-1.77,y-.033,h-.059,1.77,y+run,h+.002,warm);
  }
  for(const s of [-1,1]) {
    const a=1.846*s;
    B(a-.185,-3.047,.039,a+.183,.29,pgTop+.141,brick);
    B(a-.22,-3.107,pgTop+.116,a+.228,.302,pgTop+.231,limestone);
    const x=s*1.644;
    for(const j of [0,2,5]) {
      const y=-2.895+run*j,h=pgBase+(j+1)*pgRise;
      pole(x,y,h,h+.904,.026,iron,8);
      pole(x,y,h,h+.064,.071,shadow,9);
    }
    rod(v(x,-2.895,pgBase+pgRise+.904),v(x,-2.895+5*run,pgTop+.904),.037,iron);
    rod(v(x,-2.895+5*run,pgTop+.904),v(x,-.11,pgTop+.904),.037,iron);
  }
  B(2.211,-.115,1.489,2.943,-.082,1.911,iron);
  sign('45',2.576,-.123,1.583,.367,.218,brass);
}
// The westmost downpipe and the short return towards the steps have
// leaves right up to the corner stones. Keep the basement lights open.
function southwestIvy(id) {
  if(id===8) {
    ivy(-11.82,.178,5.296,.51,1350);
    ivy(-8.477,7.53,5.107,.689,1351);
    ivy(-5.187,.274,9.591,.722,1352);
    for(let j=0;j<16;j++){
      const x=-12.56+j*.546;
      ivy(x,4.969+.162*Math.sin(j*.828),.517+.249*Math.cos(.47*j),.532,1353+j);
      if(j>=3)ivy(x,9.39-.174*Math.cos(j*.422),.513,.445,1370+j);
    }
  } else if(id===9) {
    ivy(.431,.382,5.379,.472,1390);
    ivy(-.373,.116,3.204,.548,1391);
  } else if(id===10)ivy(.367,.251,2.307,.402,1392);
}
function ivy(x,z,h,spread,seed) {
  const die=new Dice(seed);
  let a=x;
  for(let i=0;i<h;i+=.113) {
    const b=x+.113*Math.sin(.953*i)+.083*Math.sin(.6*i);
    if(i>.001)rod(v(a,-.142,z+i-.114),v(b,-.147,z+i),.018,shadow,4);
    const half=spread*(.71+.212*Math.sin(1.734*i)+.19*Math.cos(4.066*i))*(1-.47*i/h);
    for(let k=-half;k<half;k+=.104) {
      const u=b+k+die.sample(-.073,.073),y=die.sample(-.247,-.152),t=z+i+die.sample(-.082,.071);
      const q=die.sample(.059,.151),c=new M(die.pick([0x41522b,0x586628,0x788043,0x3b562e,0x6b7531]),.183);
      const mid=v(u,y-.103,t-.032),tip=v(u+.036,y-.066,t-q);
      quad(v(u,y,t+q),v(u-q,y+.022,t),tip,mid,c);
      quad(v(u,y,t+q),mid,tip,v(u+q,y,t+.027),c);
    }
    a=b;
  }
}
function facade(w,id) {
  const side=id===2||id===8,front=id===11,rear=id===5;
  const axes=side?[-10.23,-6.89,-3.526,0,3.526,6.89,10.23]:front||rear?[-5.465,-2.738,0,2.738,5.465]:[];
  const x0=front?7.44-w/2:0;
  const holes=[];
  for(const [i,a] of axes.entries()) {
    const x=front&&i===2?x0:a;
    if(front&&i===2)holes.push(entry(x,2.065,pgTop,4.277,{count:2,wood:true,depth:.681,trim:mahogany,room:2.47}));
    else if(id===8&&i===5)holes.push(entry(x,1.767,.181,3.269,{count:2,trim:trim,depth:.071}));
    else {
      const lower=cut(x,1.325,1.742,4.607,{count:1,grid:6,depth:.211,trim:pale,sill:warm,fine:true,room:1.922});
      holes.push(lower,cut(x,1.21,.275,1.091,{count:3,grid:2,depth:.142,trim:iron,room:.483,use:'office'}));
      trimLight(lower);
      if((front&&i===1)||id===8&&[1,3,5].includes(i)||rear&&i>0&&i<4)conditioner(x,3.132);
    }
    for(const [l,z,t] of [[6.034,8.874,0],[10.122,12.687,1]]) {
      const q=cut(x,1.31,l,z,{grid:5,depth:.199,trim:pale,sill:warm,room:1.773,fine:true});
      holes.push(q);
      trimLight(q);
      if((id===8&&(t?[1,3,4]:[0,1,3,5]).includes(i))||
        (rear&&(t?[1]:[1,2,3]).includes(i))||(id===2&&i%3===1)||(front&&!t&&i===4))conditioner(x,l+1.46);
    }
  }
  wall(-w/2,w/2,-.165,13.299,brick,holes,138625+id);
  for(const [z,h,d] of [[1.218,1.337,.11],[1.34,1.49,.166],[5.479,5.541,.057],
    [5.539,5.613,.083],[9.827,9.931,.123],[9.934,10.011,.176]]) {
    if((front||id===8)&&z<1.5) {
      const mid=front?x0:6.89;
      for(const s of [-1,1])B(mid+s*1.109,-d,z,s*w/2,.015,h,warm);
    } else B(-w/2,-d,z,w/2,.025,h,warm);
  }
  cornice(w,axes,axes.length>0);
  if(axes.length) {
    quoins(-w/2,1);quoins(w/2,-1);
  }
  if(front)entrance(x0);
  southwestIvy(id);
  if(id===8||id===2||rear) {
    const spans=id===8?[[11.74,13.02,1.027],[8.706,10.846,.743],[4.984,8.73,.94],[1.69,9.397,.743],[-1.749,6.492,.973],[-8.521,7.718,.829]]:rear?[[-7.374,12.71,.921],[-4.082,9.661,.729],[-1.436,6.833,.571]]:[[-11.991,7.423,.841],[5.081,4.266,.51]];
    for(const [j,[x,h,t]] of spans.entries())ivy(x,.117,h,t,id*1409+j);
    if(id===8)for(let j=0;j<26;j++)ivy(-7.527+.73*j,9.042+.211*Math.sin(j),1.49,.578,90+j);
  }
}
function plant() {
  cityscapeRoof(ring.map(([x,y])=>v(x,y)),zRoof,tar);
  for(let i=0;i<21;i++)B(484.06+i*1.19,-217.24,zRoof,484.081+i*1.19,-198.78,zRoof+.019,trim);
  for(const [x,y,a,b] of [[486,-215.991,506,-215.25],[491.29,-215.68,492.04,-202.2],[486.39,-204.03,502.1,-203.08],[496.034,-214.39,496.751,-208.984]]) {
    B(x,y,zRoof,a,b,zRoof+.064,warm);
    for(let t=x+.721;t<a;t+=.733)B(t,y,zRoof+.054,t+.018,b,zRoof+.069,trim);
  }
  for(const [x,y] of [[486,-203.33],[490.14,-202.85],[495.63,-210.088],[500.39,-201.42],[501.98,-206.11],[497.46,-211.01]]) {
    B(x-.79,y-.649,zRoof,x+.78,y+.728,14.314,trim);
    B(x-.681,y-.534,14.303,x+.688,y+.631,15.087,pewter);
    for(let j=0;j<7;j++)B(x-.521,y-.596,14.371+j*.089,x+.528,y-.507,14.404+j*.089,grille);
    flue(x,y,15.06,1.721,.178,{metal:true});
    for(const s of [-1,1])rod(v(x+.133*s,y-.118,16.274),v(x+.986*s,y-.876,zRoof+.042),.012,trim,5);
  }
  for(const [x,y,a,b] of [[488.75,-204.96,496.82,-204.24],[495.92,-209.061,496.8,-204.253],[496.36,-209.09,503.062,-208.392],[502.424,-208.844,503.056,-203.745]]) {
    B(x,y,14.276,a,b,14.766,pale);
    for(let i=x+.25;i<a;i+=1.137)B(i,y-.017,14.241,i+.036,b+.015,14.795,pewter);
    for(const p of [x+.14,a-.14])B(p,y+.179,zRoof,p+.091,y+.402,14.344,trim);
  }
  openPot(506.39,-200.39,14.012,2.289,.405,.481,brick,warm);
}
// Single opal globe on the lawn west of the paved strip. The equator
// sits just below the raised iron band in the Entuitive southwest view.
function globeLamp() {
  const x=478.322,y=-215.834,z=3.693;
  const black=new M(0x242529,.332),opal=new M(0xf6f5e5,1.53);
  B(x-.174,y-.174,.054,x+.174,y+.174,.159,warm);
  pole(x,y,.155,.329,.158,black,16);
  for(const [a,b,r] of [[.307,.826,.117],[.81,.877,.128],[.868,3.038,.091],[3.032,3.112,.112],[3.094,3.372,.121],[3.346,3.417,.149]])
    pole(x,y,a,b,r,black,16);
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4,dx=Math.cos(a),dy=Math.sin(a);
    const at=(r,h)=>v(x+dx*r,y+dy*r,h);
    rod(at(.09,.89),at(.09,3.032),.0127,iron,5);
    rod(at(.113,3.36),at(.238,3.517),.016,black,6);
    rod(at(.238,3.517),at(.31,z+.078),.016,black,6);
  }
  for(let j=0;j<24;j++){
    const pt=(i,r,h)=>v(x+r*Math.cos(i*Math.PI/12),y+r*Math.sin(i*Math.PI/12),z+h);
    for(let k=-6;k<6;k++){
      const pos=(i,l)=>pt(i,.293*Math.cos(l*Math.PI/12),.293*Math.sin(l*Math.PI/12));
      quad(pos(j,k),pos(j+1,k),pos(j+1,k+1),pos(j,k+1),opal);
    }
    for(const h of [.031,.096])rod(pt(j,.312,h),pt(j+1,.312,h),h<.06?.017:.011,black,6);
    if(!(j%2))rod(pt(j,.312,.028),pt(j,.312,.099),.008,black,5);
  }
  emitter(v(x,y,z),6.15,6.72,0xffebbd);
  block(x-.157,y-.157,x+.157,y+.157);
}
export function physicalGeography() {
  group('Physical Geography Building / St George pediment and balustraded parapet');
  for(const [id,[x,y]] of ring.entries()) {
    const [u,t]=ring[(id+1)%ring.length],d=v(x-u,y-t);
    place(v((x+u)/2,(y+t)/2),d.unit(),()=>facade(d.len(),id));
  }
  place(v(pg.x,pg.y),v(pg.c,pg.s),stairs);
  plant();
  globeLamp();
  myhalDock();
}
