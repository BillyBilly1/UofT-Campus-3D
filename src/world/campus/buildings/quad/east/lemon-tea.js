// 514 Yonge, MLS C12906962 plates 1–6, March 2026. This is a former
// tea shop offered for lease. The chrome stools, suspended menus, bench
// seat, topiary niches and the milk-tea counter remain set back behind
// the glass. 516 has no confirmed replacement sign.
import { B,M,X,Y,Z,v,rod,face,quad,panel,group,span,lead,iron,ash,
  glazing,place,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { cashier } from './bay-interiors.js';
import { lemonEnds,lemonPorch,lemonThroat } from './lemon-site.js';
const ink=new M(0x22222a,.335),cocoa=new M(0x483e40,.363),pale=new M(0xd1cbc0,.0216);
const chrome=new M(0xb8b5ab,.46),sand=new M(0xaa9e8e,.0214),grey=new M(0x887e7d,.0214);
const oiled=new M(0x9f956e,.451),tile=new M(0x837a73,.0216),filter=new M(0xede9d8,.35);
const lime=new M(0x99b327,.353),fennel=new M(0x778b29,.0212),mask=new M(0xd2ef25,.346);
const yellow=new M(0xf4cb2e,.349),rose=new M(0xe16d9e,.332);
const sage=new M(0xb7cd5e,.42),pine=new M(0x274525,.0212),fern=new M(0x547524,.0212);
const glass=glazing(-8),screen=new M(0xd1ccb9,.389);
const chromeDark=new M(0x52514d,.405),linen=new M(0xb1ad9a,.0212);
function wordmark(x,y,z,unit){
  // Twin rounded loops on the black monogram.
  const at=(a,b)=>v(x+a*unit,y-.027,z+b*unit);
  const ring=(a,b)=>v(x+unit*.917*Math.cos(a*Math.PI/12),y+b,z+unit*.823*Math.sin(a*Math.PI/12));
  rod(v(x,y+.024,z),v(x,y-.013,z),unit*.814,ink,14);
  for(let i=0;i<24;i++)rod(ring(i,-.015),ring(i+1,-.015),unit*.043,ink,5);
  const path=[[-.847,.052],[-.52,.052],[-.52,.411],[-.327,.538],[-.18,.49],
    [-.169,-.111],[-.309,-.291],[-.464,-.244],[-.52,.051],[-.081,.056],
    [.06,.169],[.061,.405],[.213,.499],[.364,.429],[.356,-.092],
    [.244,-.234],[.089,-.187],[.057,.161],[.416,.096],[.715,.101]];
  for(let i=1;i<path.length;i++)rod(at(...path[i-1]),at(...path[i]),unit*.06,filter,6);
}
function metalSeat(x,y,a){
  place(v(x,y,.216),v(Math.cos(a),Math.sin(a)),()=>{
    B(-.177,-.173,.428,.181,.178,.469,screen);
    for(const dx of [-.181,.181]){
      rod(v(dx,-.254,.019),v(dx,.217,.45),.016,chrome,5);
      rod(v(dx,.241,.02),v(dx,-.178,.451),.016,chrome,5);
      rod(v(dx,.217,.44),v(dx,.263,.763),.015,chrome,5);
      for(const dy of [-.254,.244])rod(v(dx,dy,.014),v(dx,dy,.045),.023,ink,5);
    }
    rod(v(-.193,.26,.763),v(.197,.261,.763),.016,chrome,5);
    B(-.185,.248,.599,.182,.27,.739,screen);
  });
}
function niches(x,y,w){
  const r=w*.5,z=1.845;
  // Three recessed round-topped green walls facing the till.
  const p=j=>v(x,y+r*Math.cos(j*Math.PI/13),z+r*Math.sin(j*Math.PI/13));
  face(v(x,y-r,.417),Y.scale(w),Z.scale(z-.417),pine);
  for(let i=0;i<13;i++)quad(v(x,y,z),p(i),p(i+1),p(i+1),pine);
  for(let j=0;j<6;j++){
    const u=(j+.5)*w/6-r,t=z+Math.sqrt(r*r-u*u),l=y+u;
    const h=(t-.479)/9;
    for(let i=0;i<9;i++){
      const a=.448+i*h,dx=(i+j)%2===0?.079:.137;
      quad(v(x,l-.091,a+.037),v(x+dx,l+.028,a-.024),v(x+.045,l+.098,a+h*.616),
        v(x+.081,l-.024,a+h),i%3===0?fern:pine);
    }
  }
  for(const y0 of [y-r,y+r])B(x-.004,y0-.032,.419,x+.088,y0+.024,z,filter);
  for(let i=0;i<13;i++)rod(p(i),p(i+1),.032,filter,5);
  B(x-.01,y-r-.073,.323,x+.118,y+r+.067,.421,sage);
}
function counter(){
  B(.096,9.282,.112,3.926,16.217,.219,grey);
  B(.027,9.244,3.141,3.989,16.214,3.267,sand);
  B(.051,9.21,.204,.174,16.338,3.234,pale);
  B(3.812,9.164,.204,3.953,16.338,3.234,pale);
  for(const y of [10.023,11.364,12.722])niches(.179,y,1.068);
  B(1.856,9.659,.212,3.837,10.187,1.238,filter);
  B(1.704,9.57,1.163,3.866,10.213,1.273,pale);
  B(1.765,10.176,.202,2.317,14.839,1.144,filter);
  B(1.686,10.172,1.139,2.385,14.88,1.242,pale);
  wordmark(2.607,9.603,.782,.324);
  cashier(2.933,9.817,1.273);
  for(const y of [10.625,11.29,12.063]){
    B(2.971,y,.221,3.767,y+.59,1.299,chrome);
    B(3.048,y+.04,1.262,3.69,y+.548,1.429,ink);
    rod(v(3.313,y+.261,1.413),v(3.313,y+.26,1.816),.194,chrome,8);
    rod(v(3.311,y+.258,1.783),v(3.311,y+.258,1.842),.213,ink,8);
  }
  B(.122,16.12,.196,3.903,16.276,3.211,lime);
  B(.213,15.923,1.103,2.283,16.136,2.749,mask);
  wordmark(1.272,15.906,2.251,.351);
  label('MADE IN',1.284,15.895,1.562,1.199,.209,ink);
  label('GUANGZHOU',1.27,15.891,1.267,1.574,.161,ink);
}
function campaign(x,y,sign){
  place(v(x,y),Y.scale(sign),()=>{
    B(-1.085,-.061,1.195,1.086,.028,2.442,tile);
    for(const u of [-1.064,1.061])B(u-.026,-.084,1.201,u+.027,-.027,2.445,mask);
    for(const t of [1.225,2.411])B(-1.074,-.085,t-.031,1.07,-.042,t+.031,mask);
    for(const u of [-.509,.508]){
      B(u-.36,-.097,1.304,u+.34,-.066,2.308,u<0?rose:yellow);
      wordmark(u,-.107,1.948,.258);
      label('TANING',u,-.125,1.383,.589,.105,ink);
    }
  });
}
function seating(){
  B(.077,.119,.095,3.979,9.452,.217,tile);
  B(.114,.048,3.08,3.963,9.42,3.207,grey);
  B(.032,.083,.214,.177,9.423,3.165,grey);
  B(.044,1.196,.447,.681,6.193,.672,fennel);
  B(.172,1.184,.629,.291,6.198,1.073,fennel);
  B(.184,1.135,.227,.638,6.247,.465,chromeDark);
  B(3.813,2.124,.167,4.021,9.414,3.164,grey);
  B(3.774,2.071,.219,3.861,9.405,.304,lime);
  B(.162,6.186,.226,.244,9.19,.339,lime);
  campaign(.187,3.69,1);campaign(3.809,3.951,-1);
  for(const [y,a] of [[1.642,-1.467],[3.384,-1.721],[5.212,-1.599]]){
    rod(v(.984,y,.22),v(.984,y,.276),.281,chrome,12);
    rod(v(.984,y,.24),v(.984,y,.961),.033,chrome,8);
    rod(v(.984,y,.936),v(.984,y,.979),.368,oiled,16);
    metalSeat(1.664,y+.074,a);
  }
  // Hexagonal lamp installation above the side table and pink recess.
  for(const [i,j]of [[0,1],[1,0],[1,2],[2,1],[2,3],[3,2],[4,3],[3,4],[4,1],[5,2]]){
    const y=6.29+i*.234,z=1.651+j*.131;
    rod(v(.174,y,z),v(.253,y,z),.151,filter,6);
  }
  B(.176,6.223,.817,.877,7.521,.886,pale);
  B(.324,6.347,.238,.743,7.481,.848,screen);
  B(.182,7.832,.211,1.894,9.312,3.136,lime);
  B(.346,7.668,1.128,1.731,7.822,2.473,ink);
  label('TANING',1.014,7.648,1.656,1.241,.257,rose);
  for(const x of [.379,3.456]){
    B(x-.046,.961,2.983,x+.065,9.232,3.14,lead);
    for(const y of [1.452,2.74,4.19,5.65,7.43,8.615]){
      rod(v(x,y,2.893),v(x,y,3.071),.082,chromeDark,6);
      rod(v(x,y,2.872),v(x,y,2.903),.072,screen,6);
    }
  }
  counter();
}
function door(x,y,d,stile,colour,tag){
  place(v(x,y),d,()=>{
    const w=.936;
    B(-.018,-.038,.205,w+.023,.082,.353,stile);
    B(-.009,-.04,2.303,w+.052,.087,2.412,stile);
    for(const u of [0,w])B(u-.043,-.031,.217,u+.043,.066,2.79,stile);
    panel(.017,w-.019,.023,.324,2.384,glass);
    panel(.027,w-.024,.029,2.422,2.742,glass);
    B(.001,.017,2.747,w,.079,2.791,colour);
    for(const t of [.897,1.431])rod(v(.743,.002,t),v(.743,-.17,t),.024,stile,5);
    rod(v(.743,-.161,.898),v(.743,-.161,1.425),.027,chrome,6);
    if(tag)label(tag,w*.485,-.07,2.474,.539,.159,colour);
  });
}
function upstairs(l,r,d){
  B(l,d+.051,.107,r,d+4.24,.298,cocoa);
  B(l,d+4.057,.163,r,d+4.256,2.823,grey);
  for(const x of [l,r-.042])B(x,d-.015,.236,x+.085,d+4.21,2.934,sand);
  for(let i=0;i<10;i++){
    const y=d+.586+i*.286;
    B(l+.024,y,.216,r-.013,y+.298,.377+i*.172,lead);
    B(l+.046,y-.013,.337+i*.172,r-.023,y+.188,.379+i*.172,chrome);
  }
  door(l+.095,d+.022,X,cocoa,filter,'516');
  B(l,d-.005,.236,l+.087,d+.243,2.814,ink);
  B(l+1.074,d-.007,.246,r,d+.122,2.823,ink);
  B(l+.056,d-.043,.793,l+.182,d+.003,1.418,ink);
  for(let j=0;j<5;j++)B(l+.082,d-.055,.851+j*.107,l+.156,d-.043,.881+j*.107,chrome);
}
function vacant(w){
  B(4.977,.021,.105,w,7.438,.237,ash);
  B(4.915,1.813,.27,5.11,7.428,3.066,grey);
  B(w-.151,.119,.264,w,7.439,3.076,linen);
  B(4.818,7.302,.213,w,7.515,3.064,sand);
  B(4.937,.173,2.891,w,7.413,3.157,grey);
  // Shelving and track lights remain in the other room. No tenant
  // could be confirmed from the public records for the north shop.
  for(const x of [5.481,6.984,8.365])B(x-.024,6.82,.246,x+.028,6.974,2.655,ink);
  for(const h of [.296,.842,1.438,2.023,2.64])B(5.436,6.611,h,8.421,7.199,h+.044,lead);
  for(const x of [6.212,8.019]){
    B(x-.062,.411,2.839,x+.061,6.787,2.956,screen);
    for(const y of [.873,2.113,3.225,4.881])B(x-.09,y,2.698,x+.092,y+.124,2.876,chrome);
  }
  B(6.061,.439,.23,8.467,1.312,.966,grey);
  B(6.062,.388,.945,8.519,1.334,1.044,tile);
  for(const x of [6.148,7.797,8.443])B(x-.025,.643,1.014,x+.027,.896,1.598,chromeDark);
  B(6.087,.444,1.603,8.46,.961,1.663,sand);
}
function shopFront(w){
  const [l,r,d]=lemonPorch,[a,b,h]=lemonThroat;
  seating();vacant(w);
  B(l,-.036,.083,r,2.037,.226,grey);
  B(l,-.044,.222,r,.052,.255,lead);
  B(.017,-.033,2.756,w-.007,.268,4.409,cocoa);
  B(l,-.017,2.739,r,2.173,2.992,grey);
  for(const x of [.014,l-.112,r,w-.304])B(x,-.057,.163,x+(x===.014||x===w-.304?.269:.133),.268,2.922,cocoa);
  B(.192,-.074,.217,l-.061,.259,.361,lime);
  B(.243,.02,2.393,l-.116,.287,2.748,lime);
  B(.241,-.027,.281,.336,.261,2.764,lime);
  B(l-.192,-.024,.318,l-.081,.189,2.754,lime);
  panel(.279,l-.111,.119,.359,2.437,glass);
  B(r+.028,-.024,.221,w-.186,.189,.553,cocoa);
  B(r+.092,-.001,2.375,w-.203,.298,2.826,cocoa);
  panel(r+.099,w-.245,.134,.54,2.431,glass);
  for(let j=0;j<11;j++)B(r+.136,.082,2.413+j*.037,w-.285,.156,2.433+j*.037,lead);
  for(const x of [l,r]){
    B(x-.063,.041,.22,x+.066,.441,2.805,cocoa);
    B(x-.056,d-.151,.187,x+.06,d+.071,2.838,ink);
    B(x-.064,.221,2.714,x+.067,d,2.873,cocoa);
  }
  door(l,.347,Y,ink,lime,'514');
  door(r,d-.223,Y.scale(-1),ink,filter,'');
  for(const q of [l,r]){
    const u=q===l?a:b;
    quad(v(q,d,.221),v(u,h,.221),v(u,h,2.829),v(q,d,2.826),cocoa);
  }
  upstairs(a,b,h);
  // The two glass shop doors flank a central door to the residential units.
  for(const x of [l,r]){
    B(x-.05,.294,.208,x+.058,.411,2.776,ink);
    B(x-.049,1.254,.22,x+.049,d+.021,2.781,cocoa);
  }
  B(.025,-.195,3.189,4.189,.147,4.369,lime);
  B(.08,-.211,3.231,4.134,-.161,4.326,mask);
  wordmark(.719,-.224,3.774,.473);
  label('TANING',2.631,-.232,3.606,2.407,.417,ink);
  B(4.193,-.171,3.185,w-.056,.141,4.381,sand);
  B(4.219,-.187,3.251,w-.104,-.137,4.299,cocoa);
  for(const x of [4.593,6.562,8.42])for(const z of [3.407,4.119])rod(v(x,-.211,z),v(x,-.151,z),.037,chrome,6);
  // Temporary leasing card visible through the original glass.
  B(1.891,.078,.759,2.528,.109,1.219,filter);
  B(1.891,.064,1.079,2.528,.087,1.227,ink);
  label('FOR LEASE',2.213,.044,1.107,.566,.095,filter);
  for(let j=0;j<4;j++)B(1.994,.062,.817+j*.059,2.429,.072,.838+j*.059,iron);
  B(.574,-.087,2.922,.789,-.037,3.117,ink);
  for(const x of [2.186,4.117,6.61])rod(v(x,.61,2.72),v(x,.607,2.756),.094,screen,8);
  emitter(v(4.227,1.186,2.554),3.462,13,0xfde1b3,2);
}
export function lemonTea(){
  group('央街柠檬茶店旧址及共用门廊 · Former Taning shop and 516 Yonge passage');
  span(...lemonEnds,shopFront);
}
