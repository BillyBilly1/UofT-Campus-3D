// The two asymmetric entrance ranges retain the regular parcel extents.
import {B,v,X,Y,Z,quad,tri,face,panel,rod,glazing,cream,lead,brass,zinc,ash,oak,pair} from '../bloor/detail.js';
import {Wall} from '../design.js';
import {colour,metal,bone,ebony,lemon,bar,frame,loop,disc,luminous,wine} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {lamp} from './shop-room.js';
const navy=colour(0x23466b,.44),honey=colour(0xe2b561,.0219),rose=colour(0xb88167,.0216);
const f=new Wall(0,1);
export function bistro(p){
  const {a,b,w,h}=p;
  const x=a+1.036,m=a+w*.557;
  p.sash=navy;p.sign=navy;p.shell=navy;p.joinery=true;
  p.axis=x;p.sill=.391;p.head=3.292;
  for(const u of [a+.146,a+1.778]){
    bar(u,-.069,.223,2.987,.138,rose,14,.164);
    for(const [z,r]of [[.182,.218],[.257,.184],[3.049,.19],[3.137,.218]])
      bar(u,-.069,z,.089,r,rose,12);
  }
  B(a+.181,-.007,.145,a+1.683,1.44,.248,ash);
  B(a+.22,.712,.212,a+1.633,.887,3.342,navy);
  for(const u of [x-.325,x+.222]){
    B(u-.182,.698,.934,u+.181,.72,2.479,metal);
    disc(u,.69,2.462,.187,brass,16);
    frame(u-.186,u+.186,.663,.916,2.44,.039,brass);
    panel(u-.145,u+.145,.657,.969,2.436,glazing(-7));
    rod(v(u+.116,.576,.929),v(u+.116,.576,1.513),.015,zinc);
    for(const z of [1.001,1.474])rod(v(u+.116,.576,z),v(u+.116,.687,z),.014,zinc);
  }
  B(a+.016,.141,2.763,a+1.824,.876,3.61,navy);
  B(a+.157,-.482,2.786,a+1.429,-.386,3.27,bone);
  type('future',a+.811,-.514,3.024,.862,.229,navy,5,.033);
  for(const [u,t]of [[a+1.972,m-.213],[m+.219,b-.235]]){
    B(u,-.04,.147,t,.273,.392,lead);
    f.glass(u,t,.147,.381,2.43,3,.051,0x1c3854);
    f.glass(u,t,.19,2.49,3.322,2,.041,0x192938);
    for(const z of [1.031,1.72])B(u,-.018,z,t,.166,z+.054,navy);
    for(const q of [u,t-.086])B(q,-.116,.193,q+.091,.29,3.342,honey);
    B(u,-.144,2.357,t,.299,2.531,honey);
    B(u,-.18,.926,t,.13,.986,navy);
    for(let q=u+.098;q<t-.021;q+=.197)bar(q,-.191,.196,.731,.012,ebony,5);
    B(u,-.207,.283,t,-.188,.313,ebony);
    B(u,-.208,.876,t,-.164,.905,ebony);
  }
  B(m-.22,-.121,.181,m+.218,.427,h,navy);
  for(let z=.31;z<3.39;z+=.119)B(m-.21,-.132,z,m+.213,-.091,z+.011,lead);
  for(const u of [a+1.864,b-.196])B(u,-.12,.173,u+.189,.169,3.383,navy);
  B(a,-.248,3.292,b,.44,h,navy);
  for(const z of [3.303,3.716,3.799])B(a,-.338,z,b,.379,z+.071,navy);
  B(a+2.846,.034,2.553,m-.41,.127,3.261,ebony);
  type('future',a+4.122,-.024,2.942,1.552,.411,colour(0x6e8aab),5,.07,navy,.036);
  type('bistro',a+5.415,-.014,2.795,.899,.229,bone,2,.056);
  for(let i=0;i<13;i++)disc(a+3.021+i*.219,-.028,3.191,.012,luminous,7);
  p.windows=[[m+.219,b-.235,3],[a+1.972,m-.213,3]];
}
export function danceEntrance(p,start,end){
  const {a,b,h}=p;
  const raisin=colour(0x342732,.36),facade=colour(0xa8caca,.0215);
  // Narrow passage under an overhanging room. The paving inside
  // the opening stops at the rear service enclosure.
  B(start,-.059,.143,a,4.011,.183,ash);
  B(start+.084,-.107,.187,start+.396,.282,2.96,navy);
  B(start+.042,-.135,.136,start+.446,.326,.29,ebony);
  B(start,-.044,2.893,a+.025,4.039,3.033,lead);
  B(a-.061,-.022,.166,a+.038,4.039,3.801,facade);
  B(start,3.941,.158,a,4.049,3.056,metal);
  for(const y of [.586,2.541])bar(start+.915,y,2.867,.026,.09,luminous,9);
  // The door to the studio is recessed separately at the west end.
  const u=b+.637,t=end-.441;
  B(b+.019,.173,.091,end,2.143,.191,ash);
  B(b,-.014,.185,b+.173,1.884,h,cream);
  B(t,-.069,.11,end,1.972,h,cream);
  B(b+.171,.926,.175,t,1.041,2.994,lead);
  B(u,.799,.189,t-.046,.941,2.707,raisin);
  frame(u-.033,t-.024,.747,.176,2.754,.041,metal);
  B(u+.049,.676,1.053,u+.098,.801,1.109,zinc);
  disc(u+.074,.67,1.187,.026,brass,8);
  f.glass(b+.178,u,.799,.195,2.73,1,.04,0x4a4645);
  for(let j=0;j<3;j++){
    const z=1.202+j*.268;
    panel(b+.234,u-.037,.706,z,z+.171,j===1?wine:cream);
    for(let i=0;i<3;i++)panel(b+.263,u-.089,.701,z+.031+i*.042,z+.042+i*.042,lead);
  }
  B(b+.158,.09,2.758,t+.021,1.016,3.008,ebony);
  bar(u+.105,.447,2.715,.058,.078,luminous);
  B(start,-.278,2.877,end,.435,h,navy);
  B(start,-.304,2.889,end,.323,2.958,zinc);
  B(start,-.31,3.742,end,.254,h,facade);
  type('COMMON SORT',(start+b)/2,-.345,3.374,(b-start)*.849,.391,bone,1,.067,metal,0,.066);
  B(b,-.342,2.893,end,.103,3.836,bone);
  B(b+.039,-.365,2.934,end-.04,.092,3.389,colour(0xbf1838));
  B(b+.041,-.365,3.432,end-.04,.086,3.793,navy);
  type('dance annex',(b+end)/2,-.401,3.169,(end-b)*.767,.263,bone,5,.038,metal);
  type('527',(b+end)/2,-.397,3.613,.589,.218,bone,2,.033);
  type('527',end-.227,-.121,2.541,.31,.149,metal,3,.052);
}
// 495 has a folded display return, 497 a grille to the upper floor and
// 499 two shallow shop windows flanking neighbouring entrance recesses.
export function block497(p){
  const {a,b,w,no,r,l,d,head:h,name}=p;
  if(no===495){
    const u=l-.476;
    const t=v(u,.077,.922),q=v(l-.014,d-.143,.922);
    quad(t,q,q.add(Z.scale(1.826)),t.add(Z.scale(1.826)),glazing(-7));
    for(const z of [.019,.862,1.777])rod(t.add(Z.scale(z)),q.add(Z.scale(z)),.032,zinc,5);
    for(let x=a+.248;x<l-.118;x+=.104)B(x,-.071,.239,x+.027,.024,.847,p.sash);
    for(let j=0;j<2;j++){
      const x=a+(l-a)*(j+.5)/2;
      B(x-.354,.291,1.151,x+.339,.299,1.575,bone);
      disc(x,.281,1.377,.143,oliveStock,8,.72);
      disc(x-.041,.274,1.337,.086,honey,7,.68);
      for(let i=0;i<3;i++)panel(x+.146,x+.266,.269,1.346+i*.056,1.369+i*.056,metal);
    }
  }else if(name==='420 ZONE'){
    const u=a+.172,vv=l-.071;
    B(u,.334,.674,vv,.662,1.058,ebony);
    for(let j=0;j<3;j++){
      const z=1.09+j*.342;
      B(u,.267,z,vv,.627,z+.035,zinc);
      for(let k=0;k<9;k++){
        const t=u+(k+.5)*(vv-u)/9;
        const m=[honey,leafStock,rose,navy,wine][(k+j)%5];
        bar(t,.394,z+.035,.129,.044,m,7);
        bar(t,.394,z+.164,.121,.017,lead,6);
        bar(t,.394,z+.279,.023,.021,m,6);
      }
    }
    for(let i=0;i<7;i++)loop(u+.129+i*.204,-.102,.441,.083,.021,i%2?oliveStock:leafStock,12,1.299);
    disc(l-.351,.077,1.374,.213,metal,17);
    type('OPEN',l-.351,.051,1.378,.334,.089,bone,1,.026);
  }else if(name==='RELOCATION'){
    B(r+.062,.361,.711,b-.163,.487,.767,walnutStock);
    for(let i=0;i<4;i++)B(r+.172,.306,.768+i*.062,b-.242,.516,.821+i*.062,[navy,bone,wine,honey][i]);
  }
}
const leafStock=colour(0x4b9c67),oliveStock=colour(0x80a546),walnutStock=colour(0x65523e);
export function blaze(p){
  const {a,b,w,head:h,l,r,d}=p;
  const lime=colour(0xa1c531,1.187),panelM=colour(0x50382d),gate=b-1.253;
  p.joinery=false;p.sash=panelM;p.sign=panelM;p.shell=metal;
  B(a,-.079,h,b,.593,p.h,panelM);
  B(a+.017,-.151,p.h-.059,b-.017,.163,p.h,metal);
  for(const [i,t]of ['CANNABIS','DISPENSARY'].entries())type(t,a+1.593,-.23,h+.715-.416*i,2.606,.34,lime,0,.159,metal);
  type('BLAZE',a+3.954,-.189,h+.626,1.076,.301,bone,0,.111,metal,.142);
  type('DISTRICT',a+3.973,-.189,h+.358,1.103,.176,cream,1,.111,metal,.143);
  B(a+.063,.113,.156,r+.067,.789,.196,ash);
  f.doors((l+r)/2,d,.195,r-l-.095,2.363,0x382816,1);
  B(l-.045,d-.08,2.603,r+.042,d+.152,h,ebony);
  type('497',p.axis,d-.115,2.739,.326,.152,bone,1,.037);
  for(const u of [a,gate-.136,b-.171]){
    B(u,-.096,.14,u+.169,.52,h,cream);
    for(let i=0;i<31;i++)B(u,-.107,.206+i*.086,u+.173,-.09,.211+i*.086,lead);
  }
  B(a+.156,.043,.147,l,.848,h,panelM);
  B(r-.023,.034,.139,gate-.113,.481,h,panelM);
  const c=[colour(0x607b32),leafStock,rose,lime,honey,colour(0x793661),cream,ebony];
  // Original colour study. No illustration, figure or tracing from the
  // previous tenant is used on either leaf.
  for(const [start,end,y]of [[r,gate-.124,.024],[l+.061,r-.063,d-.091]]){
    const width=end-start;
    for(let j=0;j<13;j++){
      const rate=(j*7%13)/13,x=start+width*(.117+.711*rate),z=.516+(j%5)*.445;
      const rad=Math.min((x-start)*.84,(end-x)*.92,.35+.061*(j%4));
      const p=i=>v(x+rad*Math.cos(i*1.0472),y-.002*j,z+.41*Math.sin(i*1.0472));
      for(let k=0;k<6;k++)tri(v(x,y-.002*j,z),p(k),p(k+1),c[(j+Math.floor(k/3))%8]);
      loop(x,y-.026-.004*j,z,rad*.773,.026,c[(j+4)%8],13,.882);
    }
  }
  const left=gate+.027,right=b-.182;
  B(left,.821,.143,right,.956,h,metal);
  for(const u of [left,right-.034])B(u,.048,.172,u+.032,.83,h,zinc);
  const gatePitch=(right-left)/5,step=(h-.172)/5;
  for(let j=0;j<5;j++)for(let k=0;k<5;k++){
    const u=left+j*gatePitch,z=.172+k*step;
    for(const t of [0,1])rod(v(u+t*gatePitch,.038-.009*t,z),v(u+(1-t)*gatePitch,.038-.009*t,z+step),.011,bone,4);
    disc(u+.486*gatePitch,.013,z+step*.486,.016,lead,5);
  }
  for(const x of [a+1.225,a+3.211]){
    rod(v(x,-.106,h-.058),v(x,-.489,h-.06),.024,ebony,5);
    bar(x,-.465,h-.193,.129,.112,ebony,8,.051);bar(x,-.465,h-.214,.019,.096,luminous,8);
  }
}
