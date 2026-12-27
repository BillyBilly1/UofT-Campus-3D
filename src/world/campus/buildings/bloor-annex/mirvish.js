// At the southwest corner of Bathurst the 2025 municipal outline still
// reports the base. Take the 26/25 and 26/24 setbacks from OSM parts
// 1099471438-40 and 1099472426-34, not the old Honest Ed's roof.
import { B,X,Y,Z,v,place,group,quad,tri,face,rod,panel,glazing,cream,zinc,ash,lead,brass,charcoal,oak,curtain,pair,door,emitter } from '../bloor/detail.js';
import { mat,title,ink,white,lit,roundel,wine,room,shopfront } from './counter.js';
import {typeLine} from './shop-type.js';
import {lamp,register,plant,counter} from './shop-room.js';
import {metal,maple,disc,frame} from './shop-millwork.js';
import { upper,crest } from './masonry.js';
const concrete=mat(0xdad5c8,.0214),bronze=mat(0x66594a,.42),navy=mat(0x343f4c,.39),
  stone=mat(0xa6a297,.0214),slate=mat(0x5a6469,.39),clay=mat(0x874434,.0215);
const shadow=[0x394249,0x41484b,0x4a4d4c,0x575459,0x544946,0x665847].map((c,i)=>mat(c,.37913+.000048*i));
function towerFront(w,z,n,m,style){
  const count=Math.max(1,Math.round(w/(style==='screen'?2.21:3.25))),dx=w/count;
  const step=3.13,hi=z+step*n;
  for(let i=0;i<n;i++){
    const lo=z+step*i,sill=lo+(style==='white'?.581:.31),head=lo+step-.13;
    B(0,-.124,lo,w,.49,sill,m);
    B(0,.004,head,w,.36,lo+step,zinc);
    face(v(0,.081,sill),X.scale(w),Y.scale(1.31),ash);
    face(v(0,.081,head),Y.scale(1.31),X.scale(w),lead);
    panel(0,w,.137,sill,head,glazing(-7));
    for(let j=0;j<count;j++){
      const a=dx*j,b=dx*(j+1),k=(i*13+17*j+i*j)%47;
      panel(a,b,1.369,sill,head,shadow[k%6]);
      B(a+dx*.484,.026,sill,a+dx*.503,.162,head,navy);
      if(k%5===1)panel(a,b,.641,head-.37-(k%4)*.32,head,stone);
      if(style==='white'&&j%3===1&&i%3!==1)B(a+.17,-.043,sill,a+dx*.43,.281,head,m);
      if(style==='screen')B(a,-.313,lo,a+.162,.19,lo+step,m);
    }
    if(style==='balcony'){
      B(-.047,-1.307,lo,w+.057,.195,lo+.154,concrete);
      panel(-.047,w+.046,-1.262,lo+.154,lo+1.243,glazing(-8));
      B(-.067,-1.324,lo+1.227,w+.068,-1.217,lo+1.273,navy);
      for(let j=0;j<=count;j++)B(j*dx-.012,-1.297,lo+.154,j*dx+.012,-1.223,lo+1.227,navy);
    }
    if(style==='white')B(0,-.193,sill-.107,w,.073,sill+.016,concrete);
  }
  const thickness=style==='white'?.23:style==='screen'?.053:.134;
  for(let j=0;j<=count;j++){
    const x=j*dx;
    B(x-thickness,style==='screen'?-.477:-.18,z,x+thickness,.28,hi,m);
  }
}
function tower(x,y,u,t,z,n,m,sides){
  const p=[[x,y],[u,y],[u,t],[x,t]],h=z+n*3.13;
  for(let j=0;j<4;j++){
    const a=v(...p[j]),d=v(...p[(j+1)%4]).sub(a);
    if(!sides[j])continue;
    place(a,d.unit(),()=>towerFront(d.len(),z,n,m,sides[j]));
  }
  B(x-.08,y-.08,h-.15,u+.08,t+.08,h+.137,m);
  B(x+.291,y+.316,h+.136,u-.299,t-.321,h+.176,lead);
  const a=x+(u-x)*.29,b=u-(u-x)*.221;
  B(a,y+2.84,h+.166,b,t-3.19,h+2.395,m);
  for(let j=0;j<10;j++)B(a+.21,t-3.197,h+.371+j*.19,b-.18,t-3.132,h+.466+j*.19,navy);
  B(a-.08,y+2.76,h+2.391,b+.081,t-3.09,h+2.534,zinc);
}
function low(x,y,w,d,h,n,m,street,kind,flags){
  place(v(x,y),X.scale(-1),()=>{
    const base=4.17;
    shopfront(.057,w-.057,{name:street,colour:street==='BMO'?0x165e9c:0x393d42,accent:0xf4f1e6,door:.46,detail:street?'bank':'',kind},street==='BMO'?575:flags,base);
    upper(w,n<=4?'ssd':'ddd',base,h,n-1,m,'=',flags);
    for(const x of [.056,w-.189])B(x,.054,.11,x+.136,d,h,m);
    B(.013,d-.129,.111,w-.013,d,h,m);
    B(0,.039,h-.094,w,d,h,ash);
    crest(w,h,m,'#');
  });
}
export function mirvish(){
  group('Bloor Annex / 567-571 Mirvish Village · Bathurst');
  // Glazed two-level corner on large pale structural columns.
  place(v(-511.471,615.874),X.scale(-1),()=>{
    curtain(0,21.47,.117,.175,8.621,9,2,[1,2,5],6.86);
    for(let j=0;j<=5;j++)B(j*4.28-.23,-.519,.161,j*4.28+.231,.446,8.782,concrete);
    B(.24,-.577,3.061,21.274,-.464,3.827,navy);
    typeLine('567',3.117,-.642,3.411,1.35,.452,lit,1,.068,bronze);
    // The corner remains unnamed, with the leasing lobby set back behind
    // the structural line. Double-height mullions have individual anchors.
    for(let j=0;j<=5;j++){
      const cx=j*4.28;
      B(cx-.255,-.547,.145,cx+.255,.51,.386,stone);
      for(let z=.46;z<8.54;z+=.794)B(cx-.226,-.534,z,cx+.228,-.509,z+.016,ash);
      for(let z of [.574,2.733,4.679,7.807])for(let k of pair)disc(cx+.137*k,-.556,z,.019,lead,7);
    }
    counter(8.05,10.754,2.229,1.216,bronze,cream,'slat');register(9.094,2.431,1.217);
    for(const cx of [1.361,7.771,15.483,20.565])plant(cx,1.298,.305,1.764,stone);
    for(const cx of [3.218,5.611,9.632,14.669,16.413,19.873])lamp(cx,1.367,4.014,.843,'orb',brass);
    for(let j=0;j<3;j++){
      const a=15.276+1.712*j;
      B(a-.665,1.442,.286,a+.67,2.513,.516,bronze);
      B(a-.666,1.409,.517,a+.659,2.533,.732,cream);
      B(a-.645,2.353,.72,a+.66,2.54,1.274,maple);
      frame(a-.481,a+.478,2.867,1.556,2.788,.029,bronze);
      panel(a-.459,a+.456,2.913,1.581,2.762,cream);
      for(let k=0;k<6;k++)panel(a-.311,a+.24-.042*(k%3),2.891,1.867+.121*k,1.928+.121*k,k%2===0?metal:clay);
    }
    for(let j=0;j<6;j++){
      const a=1.43+j*3.397;
      B(a-.477,1.654,4.521,a+.46,2.21,5.138,maple);
      plant(a,1.914,5.139,1.124,clay);
      lamp(a,1.82,8.276,1.471,'orb',brass);
    }
    typeLine('MIRVISH VILLAGE',13.44,-.634,3.417,6.24,.398,lit,2,.058,bronze,0,.121);
  });
  place(v(-511.453,596.11),Y,()=>curtain(0,19.74,0,.174,8.621,8,2,[1,6],4.61));
  place(v(-509.42,558.93),Y,()=>{
    shopfront(.021,22.09,{name:'LCBO',colour:0x254a39,accent:0xf3e5cd,kind:'market',detail:'canopy',door:.59},770,4.054);
    shopfront(22.11,36.99,{name:'780',colour:0x2f3936,accent:0xf3e5cd,kind:'lobby',detail:'canopy',door:.432},780,4.054);
    curtain(0,37.18,.114,4.071,8.64,15,1,[],3.84);
    for(let j=0;j<9;j++)B(j*4.534-.136,-.368,.142,j*4.534+.136,.723,8.644,bronze);
  });
  B(-543.79,559.17,8.531,-509.32,596.157,8.73,stone);
  B(-543.75,559.14,.115,-516.17,596.147,8.533,clay);
  B(-516.19,559.11,.111,-509.41,559.34,8.592,clay);
  B(-511.46,596.047,.126,-509.41,596.24,8.644,stone);
  B(-543.74,596.04,.11,-512.03,608.81,8.61,slate);
  low(-532.935,617.731,10.81,9.29,17.97,5,clay,'','gallery',569);
  B(-543.75,596.05,8.71,-541.44,608.51,17.97,clay);
  tower(-532.886,596.05,-511.47,615.851,8.61,24,concrete,['balcony','white','white',null]);
  tower(-541.468,596.08,-532.941,615.838,8.604,23,navy,['screen',null,'screen','balcony']);
  tower(-541.387,562.7,-513.01,595.701,8.73,6,bronze,['screen','balcony','white','balcony']);
  group('Bloor Annex / 573-581 Mirvish Village · Markham');
  low(-550.63,618.125,8.733,7,17.07,5,clay,'','gallery',573);
  low(-559.426,618.165,7.485,6.98,14.22,4,stone,'','lobby',573);
  low(-566.98,618.209,8.959,7.04,23.97,7,navy,'','gallery',575);
  low(-575.972,618.241,12.36,7.083,14.27,4,clay,'BMO','bank',575);
  // 5.755 m clear from the centre of glass to the retained backing.
  // End return stays south of the last bay and closes the exposed corner.
  B(-582.85,558.366,.11,-550.77,611.193,8.63,clay);
  B(-588.41,558.366,.11,-582.851,559.109,8.63,clay);
  B(-588.43,558.44,8.58,-550.74,611.215,8.73,stone);
  place(v(-588.49,611.12),Y.scale(-1),markhamFront);
  tower(-586.475,583.552,-575.977,616.585,14.28,20,concrete,['white',null,'white','screen']);
  tower(-575.99,594.863,-566.812,616.53,23.98,19,navy,['balcony','balcony','screen',null]);
  tower(-566.81,593.22,-550.67,611.2,8.74,6,slate,['white','screen','balcony','white']);
  B(-584.24,583.569,8.696,-576.018,611.2,14.281,navy);
  B(-575.975,594.852,8.688,-566.812,611.2,23.992,navy);
  tower(-586.11,559.43,-553.11,583.187,8.738,5,stone,['screen','white','balcony','white']);
}
// Looking east from Markham, u runs south along the existing glass line and
// positive depth runs east. March 2026 leasing plans, Building 2, pp. 5–6:
// bank return / service / 625 lobby / food hall, office above the north end.
// Bay divisions, furnishings and fit-out stage are estimates. The shell at
// depth 5.64 m closes the model without obstructing a street-facing pane.
const frontage=51.99, pitch=frontage/19, back=5.64, mullion=mat(0x354046,.435),
  putty=mat(0xd4c9b6,.0214), basalt=mat(0x555453,.0214), bankBlue=mat(0x075391,.318),
  brassTrim=mat(0xb89262,.452), terracotta=mat(0x9a4c36,.0215),
  redTile=mat(0xb65d42,.0215), glassBlue=mat(0xadd1da,-6), willow=mat(0x426043,.26);
const panePlane=-.115, floor=.213, officeFloor=4.365;
function framedBay(a,b,z,h,mat,glass=glazing()){
  panel(a+.035,b-.035,panePlane,z+.04,h-.056,glass);
  B(a,-.186,z,b,.068,z+.074,mat);
  B(a,-.173,h-.086,b,.095,h,mat);
  for(const x of [a+.116,b-.117])for(const t of [z+.159,h-.236]){
    B(x-.046,-.168,t,x+.045,-.083,t+.043,zinc);
    B(x-.02,-.183,t+.012,x+.02,-.151,t+.032,lead);
  }
}
function glazedDoor(a,b,h,m){
  const c=(a+b)/2,y=.512,w=b-a-.338;
  for(const x of [a+.086,b-.086]){
    B(x-.093,-.161,floor,x+.093,.618,h,m);
    B(x-.043,-.18,.319,x+.043,-.127,h-.077,zinc);
    for(const z of [.411,1.603,h-.421])B(x-.052,.359,z,x+.052,.544,z+.117,brass);
  }
  B(a,-.182,h-.146,b,.692,h,m);
  B(a+.178,-.083,.186,b-.172,.618,.231,zinc);
  B(a+.237,.742,.214,b-.239,1.584,.23,lead);
  for(let i=0;i<8;i++)B(a+.264,.764+.096*i,.229,b-.271,.781+.096*i,.234,ash);
  door(c,y,floor+.016,w,h-.373,m);
  for(const s of pair) {
    B(c+s*.338-.187,.42,h-.268,c+s*.338+.187,.577,h-.186,metal);
    B(c+s*.178-.027,.297,1.041,c+s*.178+.028,.336,1.906,zinc);
  }
  for(let j=0;j<3;j++)panel(c+.411,c+.717,.449,1.312+j*.068,1.342+j*.068,white);
  B(b-.192,-.211,1.168,b-.04,-.133,1.468,ink);
  B(b-.173,-.223,1.364,b-.064,-.204,1.405,lit);
}
function markhamFront(){
  const bank=4*pitch,lobby=6*pitch,voidStart=10*pitch;
  // The north rooms have a second slab. The south side leaves the floor
  // open above the food hall, so the canopy and upper trusses can be seen.
  B(-.069,-.147,.108,frontage+.02,back,floor,basalt);
  B(-.061,-.158,4.129,voidStart,back,officeFloor,concrete);
  B(-.057,-.148,8.183,frontage+.031,back,8.552,concrete);
  B(-.077,-.238,8.172,frontage+.057,.419,8.618,metal);
  B(-.079,-.287,8.549,frontage+.046,.413,8.694,putty);
  B(-.075,-.13,floor,0,back,8.355,concrete);
  B(frontage,-.161,floor,frontage+.097,back,8.323,slate);
  for(const x of [bank,lobby]){
    B(x-.086,-.029,floor,x+.083,back,4.129,concrete);
    B(x-.038,-.16,.233,x+.039,.021,4.212,zinc);
  }
  for(const z of [.318,4.451])B(.053,5.438,z,voidStart,5.62,z+.087,bronze);
  B(.045,5.552,.221,voidStart,5.638,8.178,stone);
  B(voidStart-.039,.93,officeFloor,voidStart+.061,back,8.206,basalt);
  for(let j=0;j<19;j++){
    const a=pitch*j,b=a+pitch;
    // The new 625 address is a closed double leaf in the fifth return
    // storefront. The BMO and two hall door axes remain at 2, 11 and 16.
    if([2,5,11,16].includes(j)) {
      glazedDoor(a,b,3.062,j===5?bronze:mullion);
      framedBay(a,b,3.06,4.161,mullion);
    }else if(j===4){
      const c=a+1.033;
      B(a,-.131,floor,c,.297,4.162,slate);
      for(let k=0;k<17;k++)B(a+.093,-.168,.467+k*.191,c-.085,-.097,.54+k*.191,lead);
      framedBay(c,b,floor,4.16,bronze);
      B(c-.062,-.186,floor,c+.049,.231,4.159,metal);
    }else framedBay(a,b,floor,4.16,mullion);
    framedBay(a,b,j<10?officeFloor:4.16,8.202,mullion,j<10?glazing(-7):glassBlue);
    if(j<10){
      B(a,-.282,4.119,b,.211,4.428,putty);
      B(a,-.303,4.171,b,.231,4.23,slate);
    }
    if(j<6){
      B(a,-.255,.192,a+.133,.227,8.319,putty);
      B(a+.126,-.264,.338,a+.156,.037,8.175,lead);
      B(a,-.264,3.721,b,.089,3.853,bronze);
    }
  }
  for(let i=0;i<=19;i++){
    const x=i*pitch,wide=i===6||i===10||i===19;
    B(x-.048,-.215,.177,x+.048,.119,8.321,mullion);
    B(x-.018,-.237,.372,x+.018,-.184,8.158,zinc);
    for(const z of [.286,3.991,7.843])B(x-.073,-.259,z,x+.078,-.186,z+.105,metal);
    if(wide)B(x-.126,-.187,.219,x+.131,.396,8.318,bronze);
    if(i%3===1&&i>5) {
      B(x-.107,.764,.213,x+.114,.998,8.236,concrete);
      B(x-.139,.748,.204,x+.156,1.04,.482,ash);
    }
  }
  for(let j=0;j<6;j++){
    const x=j*pitch;
    for(const z of [4.632,6.391,8.057])B(x+.143,-.229,z,x+pitch-.042,.111,z+.075,metal);
    B(x+pitch*.49,-.204,officeFloor,x+pitch*.51,.218,8.21,metal);
  }
  bankReturn();
  markhamLobby(bank,lobby);
  office(voidStart);
  kitchen(lobby);
  markhamUpper();
}
function bankReturn(){
  // 575 Bloor's return is glazed, with low acoustic panels behind
  // the counter and wood-faced consultation bays close to the glass.
  const w=4*pitch;
  B(.14,.394,3.471,w-.094,5.563,3.604,white);
  B(.097,.37,3.454,w-.074,.489,3.521,bronze);
  B(.264,.511,3.391,w-.261,.596,3.482,lit);
  for(let j=0;j<3;j++){
    const x=.531+1.589*j;
    B(x,4.953,.231,x+.129,5.51,3.479,oak);
    B(x+.14,5.05,.237,x+1.559,5.489,3.473,bankBlue);
  }
  B(.611,4.824,2.969,5.159,5.278,3.116,lit);
  typeLine('BMO',2.51,4.897,2.242,1.936,.612,white,1,.04,zinc);
  disc(4.017,4.858,2.236,.404,wine,20);
  for(const s of pair){
    rod(v(4.017,4.818,2.122),v(4.017+s*.197,4.818,2.362),.032,white,6);
    rod(v(4.017+s*.197,4.818,2.362),v(4.017+s*.273,4.818,2.201),.032,white,6);
  }
  counter(.651,5.037,3.27,1.172,maple,white,'panel');
  B(.713,3.226,.428,4.963,3.279,.488,lit);
  for(const x of [1.483,3.812]) {
    register(x,3.444,1.173);
    B(x-.261,3.767,1.199,x+.258,3.818,1.73,glazing(-8));
    B(x+.436,3.381,1.188,x+.481,3.768,1.57,zinc);
  }
  for(const x of [1.583,3.776]){
    B(x-.634,.943,.224,x+.644,1.671,.491,oak);
    B(x-.668,.911,.472,x+.658,1.683,.647,navy);
    B(x-.674,1.538,.633,x+.661,1.691,1.201,navy);
    for(const s of pair)B(x+s*.61-.066,.946,.626,x+s*.61+.072,1.527,.913,navy);
    lamp(x,1.414,3.465,.866,'orb',brass);
  }
  plant(5.024,1.16,floor,1.659,white);
  const a=8.275,b=10.733;
  for(const x of [a,b]){
    B(x-.056,1.936,floor,x+.057,5.334,3.201,bronze);
    B(x-.026,1.887,.353,x+.026,1.98,2.997,zinc);
  }
  B(a,1.93,3.17,b,5.43,3.32,maple);
  B(a+.211,1.977,3.102,b-.214,2.077,3.193,lit);
  panel(a,b,1.952,.265,3.177,glazing(-8));
  for(let j=0;j<5;j++)panel(a+.094,b-.093,1.916,1.073+j*.095,1.122+j*.095,cream);
  counter(a+.233,b-.187,3.669,1.029,navy,putty,'plain');
  register(9.28,3.788,1.033);
  B(8.637,2.59,.307,9.286,3.076,.727,navy);
  for(const x of [2.814,6.843,9.712])emitter(v(x,2.003,2.882),5.418,44,0xffe2c0,2);
}
function markhamLobby(a,b){
  const c=pitch*5.5;
  B(a-.036,-1.147,3.169,b+.086,.317,3.551,metal);
  B(a+.138,-1.091,3.132,b-.139,-1.006,3.206,lit);
  typeLine('625',c,-1.193,3.37,1.139,.252,lit,1,.029,bronze);
  for(const x of [a+.25,b-.221])rod(v(x,-.071,3.951),v(x,-1.017,3.536),.021,zinc,5);
  B(a+1.166,1.167,.216,a+2.457,2.868,1.232,bronze);
  B(a+1.099,1.118,1.23,a+2.513,2.925,1.301,putty);
  for(let k=0;k<9;k++)B(a+1.227+k*.136,1.118,.321,a+1.284+k*.136,1.211,1.192,maple);
  register(a+1.823,1.679,1.304);
  for(let i=0;i<7;i++){
    const x=a+.211+i*.367;
    for(let j=0;j<5;j++){
      const z=.798+j*.372;
      B(x,4.718,z,x+.344,5.168,z+.352,slate);
      B(x+.031,4.677,z+.04,x+.308,4.77,z+.308,bronze);
      B(x+.064,4.65,z+.217,x+.279,4.702,z+.26,cream);
      disc(x+.218,4.617,z+.124,.028,brass,7);
    }
  }
  for(const t of pair){
    const u=c+t*.539;
    B(u-.522,5.159,.224,u+.522,5.498,3.204,zinc);
    B(u-.492,5.107,.286,u+.494,5.172,3.121,slate);
  }
  B(c-1.129,5.021,3.21,c+1.14,5.459,3.389,lit);
  for(let j=0;j<5;j++){
    const y=1.009+j*.86;
    B(a+.157,y,3.701,b-.159,y+.157,3.829,maple);
    B(a+.283,y-.026,3.659,b-.274,y+.061,3.726,lit);
  }
  plant(a+.424,3.366,.221,1.477,basalt);
  emitter(v(c,2.496,2.951),5.316,66,0xffdeac,2);
}
function office(end){
  // The second-floor north office was offered for lease. No tenant
  // signage. Interior service tracks and a few staging tables show scale.
  for(const y of [1.425,3.84]) {
    B(.187,y,7.627,end-.17,y+.227,7.793,metal);
    for(let x=.498;x<end-2.621;x+=3.619)B(x,y+.046,7.566,x+2.476,y+.128,7.642,lit);
  }
  for(let i=0;i<10;i++){
    const x=(i+.5)*pitch;
    B(x-1.296,5.213,4.372,x+1.309,5.507,7.923,i===2||i===3||i===7?maple:concrete);
    B(x-1.277,5.153,4.623,x+1.217,5.263,4.771,basalt);
    B(x-1.272,5.126,7.097,x+1.284,5.33,7.216,metal);
    if(i===1||i===3||i===8) {
      B(x-1.193,.298,7.79,x+1.194,.551,7.896,ash);
      panel(x-1.177,x+1.173,.429,i===1?6.811:7.166,7.833,cream);
      B(x-1.177,.417,i===1?6.785:7.141,x+1.173,.458,i===1?6.812:7.171,zinc);
    }
    if(i===0||i===5||i===7){
      plant(x,2.091,officeFloor,1.337,stone);
      continue;
    }
    if(i===2||i===6||i===9){
      B(x-.959,2.056,5.15,x+.968,3.083,5.237,maple);
      for(const s of pair){
        B(x+s*.816-.027,2.127,4.364,x+s*.816+.027,3.016,5.166,metal);
        const a=x+s*.499;
        B(a-.242,3.385,4.767,a+.242,3.903,4.848,slate);
        B(a-.244,3.803,4.841,a+.244,3.934,5.427,slate);
        rod(v(a,3.616,4.372),v(a,3.616,4.772),.043,metal,6);
      }
      B(x-.428,2.433,5.239,x+.452,2.901,5.289,cream);
      B(x-.307,2.477,5.288,x+.351,2.816,5.316,stone);
      lamp(x,2.604,7.64,1.59,'box',brass);
    }
    if(i===1||i===4||i===8) emitter(v(x,2.463,6.769),6.315,42,0xffedd5,2);
  }
}
function markhamUpper(){
  // White two-bay precast frame above the north storefront, visible
  // from the park. Place the opaque block behind the inset windows.
  const d=2.005,w=27.551;
  B(.023,d,8.711,w,d+.47,9.063,putty);
  B(.023,d,11.172,w,d+.47,11.653,putty);
  B(.023,d,13.826,w,d+.47,14.281,putty);
  for(let j=0;j<9;j++){
    const a=w*j/9,b=w*(j+1)/9;
    for(let k=0;k<2;k++){
      const z=k?11.65:9.056,h=k?13.834:11.179;
      panel(a+.141,b-.136,d+.181,z,h,glazing(-7));
      panel(a+.139,b-.135,d+1.384,z,h,shadow[(j+2*k)%6]);
      B(a+.149,d+.126,z,b-.14,d+1.438,z+.08,zinc);
      B(a+.148,d+.137,h-.09,b-.146,d+1.441,h,lead);
      B(a+.164,d+.114,h-.431,b-.166,d+.191,h-.37,metal);
      B(a+.631,d+.117,z,a+.686,d+.209,h-.382,metal);
      if(j%3===k)B(a+.703,d+.557,h-.926,b-.174,d+.581,h-.125,ash);
    }
    B(a-.124,d-.087,8.756,a+.131,d+1.473,14.281,concrete);
    B(a+.141,d-.031,8.753,a+.219,d+.38,14.279,bronze);
  }
  B(w-.139,d-.059,8.755,w+.009,d+1.472,14.281,concrete);
  for(const u of [.013,w-.024])B(u,d+.024,8.714,u+.029,d+2.478,14.275,putty);
}
// The Kitchen's food counters are estimates from the brochure rendering.
// Unoccupied tables, a closed serving hatch and stacks of fixtures avoid
// implying that the venue had already opened on the project's base date.
function kitchen(start){
  const hall=10*pitch, end=frontage-.172;
  const ceramic=mat(0xe0d9c9,.274),golden=mat(0xfbd687,1.53),verdigris=mat(0x75805a,.31);
  for(let j=0;j<4;j++){
    const y=.88+j*1.188;
    B(start+.193,y,.214,end-.087,y+.022,.218,ash);
  }
  for(let x=start+.847;x<end-.313;x+=1.236)B(x,.143,.214,x+.024,5.56,.217,ash);
  for(const [a,b]of [[start+.183,27.212],[27.588,32.472],[42.515,end]]){
    B(a,5.437,.244,b,5.622,a===start+.183?4.115:8.167,basalt);
    for(let i=0;i<3;i++){
      const z=.561+i*.902;
      B(a+.163,5.159,z,b-.16,5.473,z+.109,metal);
      B(a+.182,5.107,z+.082,b-.185,5.221,z+.127,bronze);
    }
  }
  // Shuttered north vendor and a separate tiled counter under the office.
  B(16.704,4.836,.232,21.619,5.513,3.853,terracotta);
  B(16.966,4.693,.928,21.347,5.009,3.219,slate);
  for(let i=0;i<17;i++){
    const z=1.108+i*.117;
    B(17.048,4.631,z,21.286,4.771,z+.036,ash);
  }
  B(16.864,4.419,3.138,21.478,5.089,3.462,metal);
  B(17.047,4.38,3.097,21.278,4.576,3.171,lit);
  counter(16.887,21.397,3.914,1.107,redTile,ceramic,'tile');
  counter(22.004,26.974,3.731,1.172,oak,cream,'slat');
  B(22.143,4.883,1.736,26.838,5.326,3.477,bronze);
  for(let i=0;i<3;i++){
    const x=22.272+i*1.528;
    B(x,4.816,1.855,x+1.406,4.892,3.34,ink);
    for(let j=0;j<7;j++){
      const z=2.03+j*.163;
      panel(x+.108,x+1.17-(j%3)*.099,4.784,z,z+.028,j%3===0?golden:putty);
    }
  }
  for(const x of [22.736,23.207,23.655]){
    rod(v(x,3.956,1.179),v(x,3.956,1.69),.149,zinc,9);
    rod(v(x,3.956,1.69),v(x,3.956,1.754),.163,metal,9,.079);
  }
  for(const x of [18.247,20.413,22.016,24.061,26.265]){
    lamp(x,3.291,4.103,1.361,'orb',bronze);
    B(x-.606,2.259,3.842,x+.604,2.417,3.994,lit);
  }
  for(const x of [17.355,19.346,21.279,25.896]){
    const u=x+.073;
    B(u-.277,1.156,.612,u+.276,1.713,.687,maple);
    B(u-.263,1.653,.671,u+.267,1.728,1.207,bronze);
    for(const s of pair)B(u+s*.216-.023,1.231,.222,u+s*.216+.021,1.634,.627,metal);
  }
  B(16.943,.549,1.031,26.874,1.166,1.13,maple);
  for(const x of [17.174,20.141,23.827,26.633])B(x-.034,.665,.217,x+.034,1.084,1.034,metal);
  // Dark aluminium and white steel repeat the actual double-height screen.
  // Tension rods and standing seams form an open roof behind the main panes.
  for(let j=0;j<5;j++){
    const y=.628+j*1.117;
    B(hall+.063,y,7.697,end,y+.087,8.181,putty);
    B(hall+.064,y-.041,7.642,end,y+.143,7.712,white);
    if(j===0||j===3)
      for(let u=hall+.367;u<end-2.931;u+=3.89)B(u,y-.039,7.556,u+2.673,y+.089,7.641,lit);
  }
  for(let j=10;j<19;j+=2){
    const x=j*pitch;
    B(x-.106,.261,.211,x+.109,.593,7.871,white);
    B(x-.163,.229,.227,x+.151,.708,.374,zinc);
    B(x-.133,.163,7.129,x+.128,5.491,7.288,white);
    B(x-.116,.197,7.914,x+.108,5.522,8.068,white);
    for(let k=0;k<8;k++){
      const p=i=>v(x,.329+i*.633,i%2?7.984:7.221);
      rod(p(k),p(k+1),.048,white,5);
    }
    for(const z of [2.889,5.176,6.893]) {
      B(x-.148,.203,z,x+.151,.614,z+.104,lead);
      for(const s of pair)disc(x+s*.081,.174,z+.052,.024,bronze,7);
    }
  }
  // Shallow, folded underside of the roof, suspended bars and discreet
  // torchiere lights. There is no intermediate office slab above the tables.
  for(const x of [29.432,33.479,37.531,41.592,45.838,49.313]){
    for(const y of [1.197,3.412]){
      for(const s of pair)rod(v(x+s*1.27,y,6.21),v(x+s*1.27,y,8.186),.015,zinc,5);
      B(x-1.449,y-.067,6.207,x+1.444,y+.061,6.311,metal);
      B(x-1.337,y-.058,6.151,x+1.329,y+.057,6.217,lit);
    }
    emitter(v(x,2.124,5.68),6.294,55,0xffebd1,2);
  }
  // Red ceramic block with rounded west corners, green upper edge and a
  // deep display recess. The curved faces are tessellated across both axes.
  const a=32.701,b=42.182,y=3.859,r=.816;
  B(a,y+r,.212,b,5.565,5.24,terracotta);
  B(a+r,y,.212,b-r,y+r,5.241,terracotta);
  for(const s of pair){
    const cx=s<0?a+r:b-r;
    const arc=(j,z,d=0)=>{
      const t=j*Math.PI/24;
      return v(cx+s*(r+d)*Math.sin(t),y+r-(r+d)*Math.cos(t),z);
    };
    for(let j=0;j<12;j++){
      const pts=[arc(j,.221),arc(j+1,.221),arc(j+1,5.238),arc(j,5.238)];
      quad(...(s<0?pts.reverse():pts),j%3===1?redTile:terracotta);
      rod(arc(j,.228,.007),arc(j,5.236,.007),.012,bronze,4);
      for(let i=0;i<9;i++)rod(arc(j,.523+i*.546,.009),arc(j+1,.523+i*.546,.009),.008,bronze,4);
    }
    B(cx-.187,y+.156,5.19,cx+.187,y+.713,5.566,clay);
  }
  for(let j=0;j<42;j++){
    const x=a+r+j*(b-a-r*2)/42;
    B(x+.007,y-.033,.251,x+.174,y+.038,5.203,j%5?terracotta:redTile);
  }
  for(let j=0;j<9;j++){
    const z=.531+j*.546;
    B(a+r-.011,y-.041,z,b-r+.011,y+.011,z+.014,bronze);
  }
  B(a+r-.028,y-.066,5.175,b-r+.019,5.452,5.352,bronze);
  for(let j=0;j<22;j++){
    const x=a+r+.168+j*.35;
    const u=x+.093*Math.sin(1.21*j);
    const z=4.911-.449*(.5+.5*Math.sin(.839*j));
    rod(v(x,y+.22,5.377),v(u,y-.17,z),.055,willow,6,.025);
    for(let k=0;k<5;k++){
      const center=v(x+(u-x)*k/5,y-.047-.024*k,5.332-(5.331-z)*k/5);
      const dx=.128*(k%2?-1:1);
      const pts=[center,center.add(v(dx*.788,-.046,-.027)),center.add(v(dx,-.066,-.197)),center.add(v(dx*.239,-.089,-.146))];
      quad(...pts,k%2?willow:verdigris);quad(...pts.reverse(),willow);
    }
  }
  for(const x of [34.266,36.18,38.882,40.462])plant(x,4.289,5.354,1.073,terracotta);
  typeLine('THE KITCHEN',37.46,3.712,3.211,5.773,.607,lit,1,.089,bronze,0,.119);
  // Short stepped seating along the southern return. Landings stop clear
  // of the closed entrance. Use a separate, continuous rail over the steps.
  for(let j=0;j<5;j++){
    const x=46.667+.887*j,h=.547+j*.337;
    B(x,3.176,.219,x+.877,5.381,h,bronze);
    B(x-.019,3.113,h-.051,x+.894,5.462,h+.061,maple);
    B(x+.063,3.081,h-.061,x+.843,3.166,h-.014,golden);
    if(j%2===0)rod(v(x+.448,3.177,h+.029),v(x+.448,3.177,h+1.123),.027,zinc,6);
  }
  rod(v(47.081,3.177,1.664),v(50.668,3.177,3.018),.036,metal,7);
  // Edge of the stage gallery. Its guard and rigging sit behind the seating,
  // well away from the frontage and the bank's separate office.
  B(42.081,3.673,4.632,51.948,5.631,4.837,putty);
  B(42.07,3.647,4.656,51.963,3.781,4.729,bronze);
  panel(42.099,51.878,3.788,4.841,5.943,glazing(-8));
  for(let j=0;j<8;j++)B(42.186+j*1.374,3.739,4.837,42.237+j*1.374,3.857,5.946,metal);
  B(42.172,3.723,5.889,51.876,3.906,5.958,zinc);
  // Distinct long and round communal tables. None crosses the door bays.
  for(const [x,n]of [[29.232,2],[34.629,3],[39.369,3],[43.016,2],[48.772,2]]){
    const w=n*.904,y=n===3?1.901:1.593;
    if(n===3){
      B(x-w*.5,y-.577,1.028,x+w*.5,y+.562,1.116,maple);
      for(const s of pair){
        B(x+s*w*.37-.031,y-.452,.222,x+s*w*.37+.032,y+.452,1.03,metal);
        B(x+s*w*.372-.162,y-.427,.219,x+s*w*.372+.161,y+.419,.271,metal);
      }
    }else{
      rod(v(x,y,.221),v(x,y,1.029),.077,metal,9);
      rod(v(x,y,.222),v(x,y,.277),.333,metal,11);
      rod(v(x,y,1.028),v(x,y,1.111),.681,maple,16);
    }
    for(let i=0;i<n;i++)for(const s of pair){
      const u=x+(i-(n-1)*.5)*.744,d=y+.814*s;
      B(u-.256,d-.22,.634,u+.256,d+.222,.705,maple);
      for(const t of pair){
        const p=u+.211*t;
        rod(v(p,d-.183,.219),v(p,d-.183,.644),.019,metal,5);
        rod(v(p,d+.204,.219),v(p,d+.204,.644),.019,metal,5);
        rod(v(p,d+s*.214,.645),v(p,d+s*.301,1.117),.021,metal,5);
      }
      B(u-.233,d+s*.294-.032,.921,u+.235,d+s*.294+.034,1.111,ceramic);
    }
    if(n===3)plant(x,y,1.118,.438,ceramic);
    for(const t of pair){
      const u=x+w*.182*t;
      B(u-.137,y-.127,1.117,u+.144,y+.103,1.136,cream);
      B(u-.111,y-.103,1.137,u+.098,y-.086,1.141,bronze);
    }
    emitter(v(x,y,3.348),4.839,51,0xffdfb7,2);
  }
  for(const x of [17.737,23.991,31.463,37.498,45.263])emitter(v(x,3.039,3.284),5.397,47,0xffd694,2);
  for(const x of [29.885,40.137,46.903,51.331])plant(x,.561,.218,1.226,basalt);
}
