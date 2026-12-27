// 424 and 430 Bloor W. See docs/bloor-piya.md for current shop images
// and the separate 2018 reference for upper tiers. Local X points east.
import {B,v,place,panel,quad,tri,rod,glazing,brass,cream} from '../bloor/detail.js';
import {colour,frame,bar,disc,loop,globe,metal,ebony,bone,walnut,paints} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {schedule} from './shop-plans.js';
import {shell,counter,register} from './shop-room.js';
import {dining} from './shop-dining.js';
const glass=glazing(-6),satin=colour(0xb6b6ac,.438),ashFrame=colour(0x92938a,.432),slate=colour(0x414048,.0213),
  joint=colour(0x77716e,.0214),grey=colour(0x77736d,.0214),warm=colour(0xffe9b3,1.657),
  ink=colour(0x353336,.43),card=colour(0xe8dfce,.0219),canvas=colour(0xbfa980,.0218),
  oak=colour(0x946042,.0218),wood=colour(0x865138,.0218),
  tea=colour(0x475939,.0218),green=colour(0x516347,.0218),leaf=colour(0x627552,.0218),
  plaster=colour(0x687857,.0214),silk=colour(0xb7ac74,.0218),cocoa=colour(0x644234,.0218),
  blue=colour(0x4e5a70,.0219),lilac=colour(0xd8adce,.0219),turquoise=colour(0x34c7da,.0219),
  pink=colour(0xcf76a5,.0219),yellow=colour(0xf6db6a,.0219),orange=colour(0xce7240,.0219),
  stone=colour(0xb9af9c,.0214),sugar=colour(0xf8f3dc,1.129);
export function juxtaCoffee(no,w,z,unit){
  if(no===424)coffee(w,z,unit);
  else gifts(w,z,unit);
  easel(no===424,w);
}
function easel(cafe,w){
  const paint=cafe?ink:yellow;
  place(v(cafe?w-.617:1.118,-.539),cafe?v(.991,-.133):v(.818,.575),()=>{
    frame(-.318,.318,-.192,.257,1.147,.035,paint,.085);
    B(-.289,-.174,.283,.289,-.122,1.117,cafe?green:slate);
    for(const x of [-.293,.293]){
      B(x-.016,-.189,.157,x+.016,-.109,.378,paint);
      rod(v(x,-.134,1.099),v(x,.232,.157),.023,paint,6);
      rod(v(x,-.123,.429),v(x,.124,.429),.009,satin,6);
      disc(x,-.197,1.092,.012,satin,9);
    }
    if(cafe){
      type('CỘNG',0,-.187,.966,.406,.116,bone,1,.008);
      for(const [z,t,m]of [[.408,.488,bone],[.488,.694,walnut],[.694,.753,cream]])
        quad(v(-.098,-.182,z),v(.098,-.182,z),v(.119,-.182,t),v(-.119,-.182,t),m);
      panel(-.129,.129,-.188,.739,.761,satin);
      for(let i=0;i<6;i++)disc(-.074+(i%3)*.071,-.193,.576+Math.floor(i/3)*.052,.026,oak,6);
      rod(v(.064,-.193,.731),v(.104,-.193,.883),.009,bone,6);
    }else{
      type('jux.ta.pose',0,-.187,.937,.421,.095,bone,1,.008);
      for(const [u,z,m]of [[-.147,.791,pink],[.151,.481,turquoise],[-.071,.467,lilac]]){
        loop(u,-.185,z,.061,.009,m,14);
        disc(u,-.186,z,.017,yellow,7);
      }
      type('cards & gifts',0,-.188,.633,.391,.064,cream,1,.008);
    }
  });
}
// Hand-written Vietnamese transom. Build the diacritic marks separately
// from the bundled Latin contours where the shop lettering lacks a glyph.
function transom(x,y,z){
  const lines=[['O',-.502,.074],['DAY',-.351,.226],['CO',-.138,.143],['BÁN',.068,.223],['CÀ',.283,.14],['PHÊ',.479,.185]];
  for(const [word,dx,w]of lines)type(word,x+dx,y,z,w,.117,bone,1,.009);
  const stroke=(a,b,c,d)=>rod(v(x+a,y-.006,z+b),v(x+c,y-.006,z+d),.005,bone,5);
  stroke(-.483,.039,-.451,.076);stroke(-.451,.076,-.453,.095);
  stroke(-.521,.075,-.482,.074);stroke(-.482,.074,-.508,.094);
  stroke(-.472,0,-.432,0);stroke(-.373,.071,-.349,.097);stroke(-.349,.097,-.334,.071);
  stroke(-.102,.068,-.076,.096);
}
function coffeeDoor(){
  B(.128,-.058,.153,2.718,1.2,.192,stone);
  for(const [a,b]of [[.241,1.26],[1.446,2.526]]){
    B(a,-.028,.193,b,.922,.208,ink);
    for(let i=0;i<14;i++){
      const y=.021+.062*i;
      B(a+.037,y,.207,b-.034,y+.029,.211,slate);
    }
  }
  B(.012,-.047,.133,.232,1.234,2.937,green);
  // The VnEconomy oblique shows glazing around the corner to the right
  // of the green door. Its reveal faces west inside the sheltered porch.
  B(2.422,-.047,.133,2.749,.155,2.937,green);
  B(2.422,1.066,.133,2.683,1.234,2.937,green);
  B(2.425,.138,.146,2.65,1.151,.936,green);
  B(2.399,.117,.914,2.678,1.112,.968,leaf);
  B(2.417,.139,2.756,2.719,1.144,2.952,green);
  place(v(2.421,1.073),v(0,-1),()=>{
    frame(.006,.928,-.012,.95,2.811,.056,tea,.123);
    frame(.043,.879,.02,.983,2.764,.027,leaf,.132);
    panel(.043,.889,.079,.978,2.759,glass);
    B(.087,.04,1.189,.278,.074,1.466,bone);
    panel(.103,.259,.037,1.338,1.447,green);
    B(.335,.04,1.162,.548,.07,1.498,card);
    loop(.442,.031,1.344,.069,.016,orange,12);
    for(let i=0;i<3;i++)panel(.364,.516,.034,1.201+i*.021,1.208+i*.021,metal);
  });
  for(const x of [.039,.151]){
    const h=x>.1?.822:.674;
    bar(x,-.115,.149,h,.014,tin,7);
    rod(v(x,-.115,h+.148),v(x,.026,h+.148),.015,tin,7);
    for(const z of [.429,h+.067])bar(x,-.115,z,.043,.024,brass,7);
    B(x-.023,-.129,.587,x+.022,-.051,.622,tin);
  }
  B(.228,.242,.942,.329,.637,1.251,ink);
  B(.236,.211,1.212,.343,.674,1.266,metal);
  B(.228,.935,.178,.329,1.144,2.891,cocoa);
  B(.311,1.802,.178,1.31,1.918,2.891,walnut);
  B(.324,.898,.182,1.29,.999,1.206,walnut);
  B(.324,.903,2.473,1.29,1.217,2.891,walnut);
  B(.391,.959,1.186,.434,1.814,2.588,cocoa);
  B(1.206,.959,1.186,1.276,1.814,2.588,cocoa);
  frame(.329,1.297,.891,.198,2.588,.067,oak,.135);
  panel(.421,1.209,.955,1.229,2.469,glass);
  B(.408,1.272,1.229,1.211,1.301,1.411,cocoa);
  for(let i=0;i<7;i++){
    const x=.39+i*.123;
    B(x,.874,.299,x+.12,.928,1.168,[wood,cocoa,oak][i%3]);
    B(x+.037,.87,.41+i*.062,x+.043,.878,.658+i*.072,walnut);
  }
  B(.33,.852,.247,1.296,.911,.339,metal);
  B(.411,.857,1.089,1.2,.917,1.187,oak);
  disc(1.164,.834,1.19,.047,brass,13);
  B(.563,.831,1.095,.985,.86,1.164,tin);
  B(.586,.824,1.123,.969,.834,1.145,ink);
  B(.557,.81,1.152,.996,.842,1.171,satin);
  for(const x of [.644,.967])bar(x,.693,2.615,.074,.047,warm,9);
  const a=1.347,b=2.445;
  B(1.257,.833,.168,a,1.226,2.901,tea);
  B(a,1.091,.186,1.588,1.201,.738,green);
  frame(a,1.591,1.061,.727,2.489,.037,green,.101);
  panel(a+.027,1.573,1.13,.743,2.481,glass);
  frame(1.578,2.422,1.072,.193,2.472,.101,tea,.153);
  panel(1.658,2.351,1.13,.272,2.417,glass);
  B(1.671,1.088,.254,2.343,1.122,.416,tea);
  B(1.562,1.031,1.071,1.656,1.08,1.151,green);
  rod(v(1.606,1.045,1.097),v(1.59,.965,1.178),.023,tin,6,.046);
  B(a,1.017,2.449,b,1.21,2.687,wood);
  B(a,1.057,2.684,b,1.204,2.958,ink);
  transom(1.902,.996,2.547);
  B(2.432,-.097,1.492,2.711,-.04,2.183,wood);
  B(2.448,-.108,1.516,2.688,-.081,1.909,stone);
  type('424',2.567,-.117,2.039,.206,.087,bone,1,.014);
  for(let i=0;i<8;i++)panel(2.476,2.655-.033*(i%3),-.114,1.567+i*.039,1.578+i*.039,wood);
  B(.217,-.054,2.882,2.485,1.334,2.966,liner);
  for(const x of [.713,1.848]){
    bar(x,.329,2.845,.047,.092,ebony,12);
    bar(x,.329,2.838,.018,.067,warm,12);
  }
}
const tin=colour(0x808169,.422),liner=colour(0xbfa889,.45);
function coffee(w,z,unit){
  const room=schedule(0,w,unit,424,z);
  Object.assign(room,{sign:green,sash:leaf,windows:[[2.761,4.907]],head:2.907});
  shell(room);
  dining(room);
  coffeeDoor();
  const a=2.742,b=w-.218;
  B(a,-.046,.123,b,.274,.884,plaster);
  B(b,-.059,.141,w,.276,2.951,green);
  for(let j=0;j<9;j++){
    const u=.153+j*.081;
    panel(a,b,-.05,u,u+.006,green);
    for(let x=a+.111*(j%2);x+.03<b;x+=.219)panel(x,x+.006,-.053,u+.006,u+.079,green);
  }
  B(a-.083,-.118,.856,b+.055,.292,.927,leaf);
  B(a-.027,-.091,.927,b+.022,.282,.965,green);
  for(let i=0;i<4;i++){
    const l=a+(b-a)*i/4,r=a+(b-a)*(i+1)/4,x=(l+r)/2;
    frame(l,r,-.051,.957,2.924,.046,green,.203);
    frame(l+.035,r-.036,-.033,.984,2.89,.019,leaf);
    panel(l+.047,r-.047,.073,.994,2.891,glass);
    const low=2.086+[.042,.001,.103,.037][i];
    B(l+.034,.21,low,r-.04,.236,2.898,silk);
    for(let k=0;low+k*.026<2.882;k++)panel(l+.034,r-.033,.206,low+k*.026,low+k*.026+.007,wood);
    B(l+.049,.188,low-.034,r-.044,.257,low+.016,walnut);
    B(x-.014,.195,low,x+.014,.22,2.874,oak);
    bar(r-.096,.213,low-.383,.432,.005,bone,4);
    bar(r-.096,.213,low-.409,.051,.012,wood,6);
    disc(l+.019,-.058,1.73,.027,brass,9);
  }
  // Small metal phin brewers and a dark condensed-milk layer at the
  // window rail. The exact table service is an inferred retail detail.
  B(a+.026,.304,.963,b-.033,.593,1.032,walnut);
  for(let i=0;i<3;i++){
    const x=a+.298+.538*i;
    bar(x,.448,1.033,.011,.119,card,10);
    bar(x,.448,1.046,.038,.052,cream,12);
    bar(x,.448,1.081,.092,.052,walnut,12,.061);
    bar(x,.448,1.044,.129,.057,glass,12,.065);
    bar(x,.448,1.177,.015,.088,satin,11);
    bar(x,.448,1.192,.072,.062,tin,10,.067);
    bar(x,.448,1.261,.009,.073,satin,10);
    bar(x,.448,1.27,.016,.015,metal,7);
    rod(v(x+.051,.45,1.218),v(x+.094,.45,1.222),.008,satin,6);
  }
  B(.004,-.037,2.911,w,.257,z,green);
  for(let j=0;j<4;j++){
    const t=2.952+j*(z-2.991)/4;
    B(.226,-.123,t,w-.21,.029,t+(z-2.991)/4-.008,j%2?oak:wood);
    for(let i=0;i<7;i++){
      const x=.317+.584*i+.046*(j%2);
      panel(x,x+.296,-.125,t+.087,t+.092,cocoa);
    }
  }
  frame(.152,w-.133,-.169,2.907,z,.046,cocoa,.174);
  type('CỘNG',1.373,-.224,3.401,1.911,.594,sugar,1,.096,satin,0,.008);
  type('CÀPHÊ',3.148,-.217,3.347,1.338,.368,sugar,1,.089,satin);
  type('424 BLOOR',4.276,-.193,3.134,1.036,.139,bone,1,.051);
}
function pairOfChevrons(x,s){
  const backing=(u,z)=>v(x+s*u,-.18,3.374+z);
  for(const j of [-1,1]){
    const p=backing(.004,0),q=backing(.004,j*.384);
    const r=backing(.782,j*.384),t=backing(.405,0);
    if(j*s===1)quad(p,t,r,q,ink);else quad(p,q,r,t,ink);
  }
  const point=(u,z)=>v(x+s*u,-.186,3.374+z);
  for(const [i,m]of [lilac,turquoise].entries()){
    const u=i*.193;
    const wall=(a,b)=>point(u+a,b);
    const a=wall(.016,0),b=wall(.384,.372),c=wall(.551,.372),d=wall(.185,0),e=wall(.551,-.372),f=wall(.384,-.372);
    if(s===1){quad(a,d,c,b,m);quad(a,f,e,d,m);}
    else{quad(a,b,c,d,m);quad(a,d,e,f,m);}
  }
  const up=[point(.027,.024),point(.369,.371),point(.027,.371)];
  const low=[point(.027,-.024),point(.027,-.371),point(.369,-.371)];
  for(const [a,b,c]of [up,low])if(s===1)tri(a,b,c,yellow);else tri(a,c,b,yellow);
}
function gifts(w,z,unit){
  const x=unit.door*w,l=x-.478,r=x+.478,end=3.865;
  const room=schedule(0,end,{...unit,door:x/end},430,z);
  Object.assign(room,{head:2.964,d:.633,sash:satin,sign:metal});
  shell(room);
  B(.018,-.039,.156,.147,.159,z,slate);
  B(0,-.021,.14,1.199,.416,.624,slate);
  for(const y of [.178,.427,.616])panel(.013,1.214,-.031,y,y+.009,joint);
  for(const u of [.387,.821])panel(u,u+.008,-.034,.158,.625,joint);
  const a=1.211;
  frame(.115,a,-.024,.617,3.036,.043,ashFrame,.102);
  panel(.148,a-.027,.052,.638,3.012,glass);
  quad(v(a,.042,.628),v(a,.257,.628),v(a,.257,3.035),v(a,.042,3.035),glass);
  frame(a,l,.187,.178,2.999,.056,satin,.11);
  panel(a+.042,l-.045,.247,.221,2.975,glass);
  B(a,.194,2.199,l,.286,2.251,satin);
  quad(v(l,.224,.213),v(l,.673,.213),v(l,.673,2.974),v(l,.224,2.974),glass);
  for(const t of [.197,2.216,2.94])B(l-.017,.241,t,l+.023,.681,t+.052,satin);
  frame(l,r,.566,.171,2.988,.06,satin,.116);
  panel(l+.033,r-.041,.633,.208,2.955,glass);
  B(l,.557,.202,r,.653,.329,satin);
  for(const [j,c] of [blue,lilac,card,orange].entries()){
    const a=l+.104+j*.121;
    B(a,.603,.388,a+.106,.627,.469,c);
    panel(a+.015,a+.085,.601,.437,.449,bone);
    panel(a+.017,a+.059,.599,.409,.417,j%2?yellow:turquoise);
  }
  loop(r-.208,.593,.551,.093,.012,turquoise,12,1.24);
  rod(v(r-.279,.59,.609),v(r-.326,.59,.724),.009,turquoise,5);
  rod(v(r-.326,.59,.724),v(r-.206,.59,.664),.009,turquoise,5);
  for(const u of [r-.274,r-.158])rod(v(u,.59,.464),v(u,.59,.394),.011,turquoise,5);
  B(l,.556,2.246,r,.672,2.322,satin);
  bar(r-.107,.512,1.011,.34,.019,satin,8);
  for(const h of [1.053,1.341])rod(v(r-.107,.512,h),v(r-.107,.634,h),.017,metal,7);
  type('430',x,.599,2.711,.285,.116,bone,1,.012);
  for(const [u,h,m]of [[x-.087,1.431,yellow],[x+.182,1.543,bone]]){
    B(u-.099,.608,h,u+.102,.624,h+.238,m);
    for(let j=1;j<6;j++)panel(u-.067,u+.068-(j%2)*.021,.603,h+.031*j,h+.031*j+.009,metal);
  }
  B(a,-.027,.129,w,.731,.186,stone);
  for(const u of [r,w-.091])B(u,-.032,.149,u+.094,.735,3.06,slate);
  const x2=w-.491;
  B(r+.093,-.014,.178,x2-.422,.651,2.993,slate);
  B(r+.134,-.046,.18,r+.159,.401,2.951,joint);
  B(r+.161,.536,.177,w,.731,.198,grey);
  B(r,.477,2.937,w,.732,3.053,slate);
  frame(x2-.438,x2+.438,.539,.161,2.943,.047,ink,.131);
  B(x2-.402,.61,.189,x2+.409,.732,2.402,grey);
  B(x2-.418,.596,2.381,x2+.407,.669,2.941,ebony);
  type('428',x2,.562,2.605,.284,.108,joint,1,.024);
  B(x2-.141,.578,1.626,x2+.138,.613,1.859,ebony);
  frame(x2-.156,x2+.153,.566,1.609,1.875,.022,satin,.041);
  for(let i=0;i<9;i++)B(x2-.133+i*.032,.57,1.623,x2-.13+i*.032,.578,1.86,joint);
  B(x2-.121,.574,.787,x2+.205,.616,.864,satin);
  disc(x2-.26,.564,1.083,.047,metal,11);
  B(0,-.048,2.942,w,.498,z,slate);
  for(let i=0;i<11;i++)panel(i*w/11,i*w/11+.011,-.051,2.961,z,joint);
  B(.832,-.142,2.937,w-.039,.128,3.817,ink);
  B(.889,-.174,2.974,w-.088,-.116,3.774,sugar);
  pairOfChevrons(.893,1);pairOfChevrons(w-.094,-1);
  // Two raised middle dots separate the syllables in the wordmark.
  type('jux',2.092,-.209,3.429,.657,.314,ink,1,.034);
  type('ta',2.771,-.209,3.466,.407,.251,ink,1,.034);
  type('pose',3.638,-.209,3.396,.993,.302,ink,1,.034);
  for(const q of [2.491,3.053])rod(v(q,-.211,3.437),v(q,-.173,3.437),.038,ink,12);
  type('cards & gifts',3.532,-.197,3.171,1.144,.127,ink,1,.016);
  giftsInterior(a,l,end);
}
// Tiny stuffed animals are original merchandise. Sewn eyes and muzzle,
// ears and paired feet are separate surfaces in the west display.
function toy(x,y,z,r,m,rabbit){
  const head=z+r*1.923;
  globe(x,y,z+r*.948,r,m,8,1.073);
  globe(x,y-.018,head,r*.871,m,8,.847);
  globe(x,y-.799*r,head-r*.109,r*.419,card,7,.637);
  globe(x,y-1.187*r,head-r*.048,r*.102,ink,6,.708);
  for(const s of [-1,1]){
    globe(x+s*r*.527,y-r*.266,head+r*.589,r*(rabbit?.229:.316),m,6,rabbit?2.942:1.076);
    globe(x+s*r*.527,y-r*.463,head+r*.628,r*.156,pink,6,rabbit?2.169:.879);
    globe(x+s*r*.286,y-r*.924,head+r*.147,r*.073,ink,5);
    globe(x+s*r*.589,y-r*.387,z+r*.286,r*.344,m,6,.798);
    globe(x+s*r*.884,y-r*.321,z+r*1.164,r*.312,m,6,1.247);
  }
}
function tote(x,y,h,w,m,accent){
  // Different drops, piping, a front pocket, short handles and hook.
  const z=1.921-h,a=x-w/2,b=x+w/2;
  B(a+.012,y,z,b-.012,y+.086,1.921,m);
  B(a+.026,y-.011,z+.118,b-.031,y+.018,z+.318,accent);
  for(const u of [a+.012,b-.012]){
    rod(v(u,y,z+.014),v(u,y,1.921),.012,card,6);
    rod(v(u,y,z+.014),v(u,y+.063,z+.038),.012,m,5);
  }
  for(const d of [y,y+.072]){
    const curve=j=>v(x+.071*Math.cos(j*Math.PI/9),d,1.909+.134*Math.sin(j*Math.PI/9));
    for(let j=0;j<9;j++)rod(curve(j),curve(j+1),.009,card,5);
  }
  rod(v(x,y+.04,2.016),v(x,y+.04,2.129),.008,satin,5);
  disc(x,y-.014,z+.21,.054,card,9);
  tri(v(x-.028,y-.019,z+.193),v(x+.028,y-.019,z+.193),v(x,y-.019,z+.241),m);
}
function giftsInterior(a,l,end){
  B(.121,.133,.186,a-.01,1.117,.654,walnut);
  B(.122,.091,.617,a-.014,1.122,.673,satin);
  for(const [j,m] of [lilac,bone,orange,blue,cream].entries()){
    toy(.242+j*.201,.223,.677,.084+(j%3)*.007,m,j%2===0);
    toy(.229+j*.202,.435,.706,.101,paints[j],false);
  }
  for(const [i,t] of [.974,1.24,1.512].entries()){
    const x=.321+i*.213;
    B(x,.605,.678,x+.35,.949,t,card);
    toy(x+.188,.816,t,.147,[blue,card,canvas][i],i!==2);
  }
  for(const u of [.254,.741,1.048]){
    bar(u,.478,1.716,1.202,.005,metal,4);
    for(let i=0;i<4;i++)disc(u+.01*Math.sin(i),.478,1.697+.049*i,.038,i%2?bone:satin,8);
  }
  const s=a+.085,r=l-.082;
  B(s,.431,.194,r,1.137,.25,oak);
  for(const x of [s+.022,r-.024])bar(x,.84,.243,1.936,.019,metal,8);
  rod(v(s,.84,2.148),v(r,.84,2.148),.021,satin,9);
  for(let i=0;i<6;i++){
    const x=s+.143+i*.222,y=.831-i*.061;
    tote(x,y,.551+.033*(i%4),.249,[card,orange,jade,blue,card,canvas][i],paints[(i+3)%12]);
    rod(v(x,y+.04,2.109),v(x,.861,2.149),.009,satin,5);
  }
  for(let i=0;i<4;i++){
    const x=s+.023+i*.352,m=paints[(i*3+1)%12];
    B(x,.411,.246,x+.33,.799,.617,m);
    for(let k=0;k<3;k++)for(let j=0;j<2;j++){
      disc(x+.062+k*.107,.406,.353+j*.159,.037,j%2?card:yellow,8);
      rod(v(x+.063+k*.107,.397,.374+j*.159),v(x+.079+k*.107,.397,.421+j*.159),.008,leaf,4);
    }
    B(x-.006,.404,.617,x+.337,.807,.656,card);
    for(let j=0;j<3;j++){
      const q=x+.054+j*.104;
      rod(v(q,.558,.714),v(q,1.051,.714),.052,bone,10);
      disc(q,.554,.714,.021,liner,9);
    }
  }
  // Card pockets stepped below one another on the rear wall.
  B(.176,6.161,.18,end-.139,6.381,2.677,walnut);
  for(let j=0;j<6;j++){
    const z=.683+j*.311,d=5.83+j*.04;
    B(.204,d,z,end-.164,6.204,z+.049,ashFrame);
    for(let i=0;i<16;i++){
      const x=.226+i*.214;
      B(x,d+.013,z+.05,x+.179,d+.071,z+.301,paints[(i*11+j*3)%12]);
      panel(x+.014,x+.146,d+.009,z+.087,z+.099,bone);
      if((i+j)%2)disc(x+.092,d+.004,z+.195,.052,bone,8);
      else tri(v(x+.034,d+.003,z+.139),v(x+.14,d+.003,z+.139),v(x+.084,d+.003,z+.252),yellow);
    }
    B(.218,d-.004,z+.131,end-.173,d+.008,z+.144,brass);
  }
  counter(.275,2.416,4.317,1.157,walnut,stone,'panel');register(1.764,4.49,1.167);
  // Small translucent globes on the dark track in the official photo.
  for(const y of [.629,2.139]){
    B(.171,y-.018,2.821,end-.133,y+.019,2.867,metal);
    for(let j=0;j<6;j++){
      const x=.354+j*.58;
      bar(x,y,2.707,.136,.012,ashFrame,6);
      globe(x,y,2.682,.039,warm,7,1.178);
    }
  }
}
const jade=colour(0x2d7669,.0219);
