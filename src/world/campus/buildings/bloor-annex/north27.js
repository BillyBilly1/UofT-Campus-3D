// North-east side of the Brunswick crossing. The two different dates of
// the 394 shop surveys and the limits of the photos are in bloor-north27.md.
import {B,v,X,Y,place,span,panel,pair,tri,quad,rod,glazing,zinc,oak,ash,lead,brass,cream,emitter} from '../bloor/detail.js';
import {colour,bar,disc,loop,globe,frame,metal,ebony,bone,walnut,maple,wine,pot,jade,leaf,olive,luminous} from './shop-millwork.js';
import {schedule} from './shop-plans.js';
import {typeLine as type} from './shop-type.js';
import {shell,plant,register,bottle} from './shop-room.js';
import {fan} from './roofscape.js';

const pi=Math.PI;
const pearl=colour(0xd5c8ae,.0216),cast=colour(0xb9a084,.0216),flake=colour(0xc8b69c,.0216),
  sand=colour(0xa88968,.0216),quartz=colour(0x968372,.0216),crema=colour(0xdec49e,.0216),
  sill=colour(0x948276,.0216),block=colour(0x73635b,.0216),soot=colour(0x312c2b,.421),
  oakRed=colour(0x8d4628,.0218),rosewood=colour(0x702f21,.0218),mahogany=colour(0x572f2b,.0218),
  plank=colour(0xa6714b,.0218),lightMaple=colour(0xcdaa7e,.0218),shoe=colour(0x88785e,.412),
  tin=colour(0xb4a990,.447),pale=colour(0xd6d5c8,.433),iron=colour(0x303236,.399),
  vent=colour(0x788180,.454),enamel=colour(0x423f3d,.374),tap=colour(0x79736a,.434),
  curtain=colour(0xc9b697,.0219),lace=colour(0xe5dbc9,.0219),linen=colour(0xd9c9ae,.0219),
  marigold=colour(0xe69732,.0219),peach=colour(0xf07647,1.313),light=colour(0xffdd8b,1.691),
  dish=colour(0xeee9dd,.0216),herb=colour(0x6d8232),chili=colour(0xb9442d),slate=colour(0x454750,.0213),
  brick=colour(0x95503a,.0215),brown=colour(0x744236,.0215),dark=colour(0x613a32,.0215),
  rust=colour(0xa05d41,.0215),amber=colour(0xba7750,.0215),wood=colour(0x724632,.0218),
  plaster=colour(0xdfdad1,.0214),amberGlass=colour(0xa55c24,.369),haze=colour(0x535957,.385),
  blank=colour(0x696765,.37912),room=colour(0x54483b,.37923),studio=colour(0x65706e,.37928),
  glass=glazing(-6),high=glazing(-7);
function pull(x,y,z,m=tin){
  rod(v(x,y-.124,z),v(x,y-.124,z+.317),.019,m,8);
  for(const h of [z,z+.317]){
    rod(v(x,y-.129,h),v(x,y+.017,h),.018,m,7);
    disc(x,y-.013,h,.034,m,9);
  }
}
function note(x,y,z,w,h,m){
  B(x-w/2,y,z,x+w/2,y+.012,z+h,m);
  for(let j=0;j<6;j++){
    const u=z+h*(.12+.129*j);
    panel(x-w*.391,x+w*(.384-.067*(j%3)),y-.004,u,u+.011,j===5?wine:lead);
  }
}
function entrance(a,b,d,h,m,side,kick=.23,double=false){
  const x=side?a+.141:b-.141;
  B(a,-.018,.114,b,d+.096,.184,tap);
  for(const u of [a,b]){
    // Only the jambs extend down the full depth of the opening. The two
    // meeting stiles of a pair are set at the back, clear of the walk.
    const meeting=double&&u===(side?a:b);
    B(u-.034,meeting?d-.068:.018,.169,u+.034,d+.061,h,m);
  }
  panel(a,b,d,.182,h,glass);
  frame(a,b,d-.072,.182,h,.059,m,.106);
  B(a,d-.074,.175,b,d+.039,kick,m);
  B(a+.003,d-.091,.172,b-.003,d+.027,.207,lead);
  pull(x,d-.043,1.044);
  const end=side?b:a;
  for(const t of [.411,1.984])bar(end,d-.076,t,.123,.013,tin,6);
}
function pendant(x,y,z,m){
  bar(x,y,z+.101,.374,.008,brass,6);
  bar(x,y,z-.051,.172,.064,m,9,.106);
  bar(x,y,z-.074,.027,.071,luminous,8);
}
function soup(x,y,z,c){
  bar(x,y,z,.018,.169,dish,15);
  bar(x,y,z+.016,.056,.106,dish,14,.134);
  bar(x,y,z+.071,.009,.127,c,14);
  for(let j=0;j<6;j++){
    const a=2.399*j;
    bar(x+.076*Math.cos(a),y+.076*Math.sin(a),z+.079,.011,.022,j%2?herb:bone,5);
  }
  for(const u of [x+.186,x+.204])rod(v(u,y-.136,z+.017),v(u+.038,y+.108,z+.019),.005,walnut,4);
}
function chair(x,y,z,m,along=false){
  B(x-.191,y-.194,z,x+.19,y+.189,z+.061,m);
  for(const s of pair)for(const t of pair){
    const a=x+s*.153,b=y+t*.151;
    rod(v(a+.038*s,b+.032*t,.186),v(a,b,z),.021,metal,5);
  }
  if(along)B(x+.164,y-.208,z+.058,x+.216,y+.201,z+.421,m);
  else B(x-.197,y+.167,z+.05,x+.194,y+.214,z+.465,m);
}
function roomFor(a,b,no,h,unit,t,d,s,sign,sash){
  const p=schedule(a,b,unit,no,h);
  Object.assign(p,{sill:s,head:t,d,sash,sign,joinery:false});
  shell(p);
  return p;
}
// 394 #102. The photograph looks south towards the street. The long
// upholstered seat is on the right in that view, i.e. west when entering.
function mountains(x,z,w){
  const l=x-w/2,r=x+w/2,d=-.163,s=z-.296,t=z+.288;
  const sky=colour(0x849eab),ice=colour(0xd1dce0),peak=colour(0x5c6868),pine=colour(0x394644);
  B(l,d,s,r,d+.074,t,walnut);
  panel(l+.029,r-.027,d-.006,s+.031,t-.027,sky);
  const p=(a,b,k=0)=>v(l+w*a,d-.011-.002*k,z+b);
  quad(p(.04,-.252),p(.96,-.252),p(.96,-.018),p(.04,-.097),peak);
  for(const [i,u]of [.217,.656,.422].entries()){
    const h=[.079,.137,.211][i],j=i*3+1;
    tri(p(u-.172,-.101,j),p(u+.231,-.132,j),p(u,h,j),peak);
    tri(p(u-.071,h-.096,j+1),p(u+.109,h-.146,j+1),p(u,h,j+1),ice);
    tri(p(u-.154,-.122,j+2),p(u+.063,-.139,j+2),p(u,h-.047,j+2),lead);
  }
  tri(p(.029,-.246,11),p(.457,-.233,11),p(.034,.067,11),pine);
  tri(p(.558,-.247,11),p(.953,-.251,11),p(.954,.061,11),herb);
  quad(p(.393,-.254,14),p(.561,-.251,14),p(.637,-.126,14),p(.575,-.119,14),ice);
  frame(l+.021,r-.023,d-.046,s+.021,t-.019,.026,cream,.057);
}
function latticeSeats(w){
  const bark=colour(0x533830,.0218);
  B(.089,.578,.197,.789,5.471,.577,walnut);
  B(.116,.554,.536,.792,5.48,.661,bark);
  B(.121,.561,.651,.293,5.49,1.372,bark);
  place(v(.209,.496),Y,()=>{
    B(0,-.052,1.337,5.118,.189,1.912,lightMaple);
    B(.015,-.073,1.377,5.094,.029,1.82,light);
    for(let i=0;i<13;i++){
      const x=.205+i*.393;
      for(let j=0;j<9;j++){
        const p=k=>v(x+.171*Math.cos(k*pi/9),-.102,1.594+.17*Math.sin(k*pi/9));
        rod(p(j),p(j+1),.021,lightMaple,4);
      }
      B(x-.014,-.124,1.352,x+.022,-.064,1.778,maple);
      B(x-.192,-.109,1.329,x-.161,-.052,1.832,walnut);
    }
    B(.008,-.117,1.576,5.095,-.05,1.614,lightMaple);
    B(.007,-.106,1.821,5.102,.131,2.803,plaster);
    for(const u of [.806,2.474,4.163]){
      mountains(u,2.281,1.093);
      B(u+.758,-.304,2.186,u+.941,-.119,2.448,luminous);
      frame(u+.742,u+.953,-.329,2.167,2.496,.022,brown,.065);
      B(u+.733,-.339,2.469,u+.965,-.087,2.532,walnut);
    }
  });
  B(.073,.335,2.785,2.176,5.777,2.992,plaster);
  for(let i=0;i<7;i++)bar(1.063,.571+i*.806,2.762,.029,.055,luminous,9);
  for(const [j,y]of [1.359,2.899,4.415].entries()){
    B(.622,y-.446,.931,1.721,y+.417,.992,lightMaple);
    bar(1.081,y,.177,.759,.083,metal,8);
    bar(1.086,y,.174,.044,.261,metal,8);
    for(const t of pair){
      soup(1.122,y+t*.194,.993,j===1?chili:marigold);
      chair(2.053,y+t*.236,.591,ebony,true);
    }
    bar(.852,y,.994,.132,.058,dish,7,.077);
    for(let k=0;k<5;k++){
      const x=.856+.076*Math.cos(2.512*k),u=y+.064*Math.sin(2.512*k);
      rod(v(.854,y,1.102),v(x,u,1.247),.008,olive,4);
      globe(x,u,1.258,.046,k%2?cream:bone,5,.643);
    }
  }
  B(w-1.958,1.713,.174,w-.257,4.821,1.174,ebony);
  B(w-2.046,1.631,1.134,w-.231,4.883,1.217,lace);
  B(w-2.023,1.684,.266,w-2.005,4.858,1.127,lead);
  for(let i=0;i<5;i++){
    const y=1.962+i*.568;
    bar(w-2.373,y,.176,.695,.046,iron,6);
    bar(w-2.373,y,.869,.068,.178,ebony,10);
    bar(w-2.373,y,.166,.041,.178,iron,10);
    bottle(w-.523,y,1.219,.318,[jade,amberGlass,olive][i%3]);
  }
  register(w-1.571,2.089,1.216);
}
function crystal(x,y){
  bar(x,y,2.839,.173,.117,brass,12);
  bar(x,y,2.791,.057,.188,luminous,14);
  for(let i=0;i<13;i++){
    const a=i*2.399,r=(i%4+1)*.041,z=2.479+.053*(i%4);
    const u=x+Math.cos(a)*r,w=y+Math.sin(a)*r;
    rod(v(u,w,2.809),v(u,w,z),.011,brass,4);
    bar(u,w,z,.13,.026,i%3?luminous:pale,5,.013);
    bar(u,w,z-.053,.062,.009,pale,5,.026);
  }
}
function momoCounter(w){
  // Steamers and crimped momos aligned behind the fixed light. The small
  // dishes, colours and exact stock are inferred from the restaurant.
  B(3.413,.662,.196,w-2.984,1.562,.958,timber);
  B(3.329,.549,.931,w-2.916,1.648,1.031,cream);
  for(let j=0;j<13;j++)B(3.473+j*.125,.633,.231,3.536+j*.125,.682,.931,oak);
  for(const [i,x] of [3.74,4.273,4.821].entries()){
    const layers=[1,3,2][i],y=i===1?1.013:.868;
    for(let j=0;j<layers;j++){
      const z=1.034+j*.118;
      bar(x,y,z,.11,.205,maple,14);
      for(const t of [z+.016,z+.084])bar(x,y,t,.012,.213,walnut,14);
    }
    const h=1.034+layers*.118;
    bar(x,y,h-.009,.009,.191,leaf,14);
    for(let j=0;j<6;j++){
      const u=x+.127*Math.sin(j*pi/3),d=y+.127*Math.cos(j*pi/3);
      globe(u,d,h+.033,.054,cream,7,.745);
      for(let k=-2;k<=2;k++)rod(v(u+k*.013,d-.032,h+.041),v(u+k*.011,d+.019,h+.073-.007*Math.abs(k)),.006,dish,4);
    }
  }
  B(2.761,5.081,.158,w-.197,6.384,1.131,timber);
  B(2.704,5.036,1.122,w-.164,6.402,1.194,cream);
  for(let j=0;j<5;j++)bottle(3.143+j*.283,5.289,1.197,.291,amberGlass);
  B(4.417,5.733,2.015,w-.573,6.096,2.826,metal);
  type('MOMO',5.857,5.704,2.451,1.432,.263,cream,1,.027);
}
const timber=colour(0x704b35,.0218);
function chulo(w,z){
  const a=2.124,b=a-.563,c=a+.563,l=.396,r=w-.402,t=3.021;
  latticeSeats(w);momoCounter(w);
  for(let j=0;j<4;j++)crystal(w*.475,.768+j*1.387);
  for(let j=0;j<7;j++)B(2.202,.243+j*.872,2.99,w-.213,.256+j*.872,3.05,lead);
  for(const [a,b] of [[0,l],[r,w]]){
    B(a,-.043,.114,b,.334,z,cast);
    B(a,-.086,.127,b,.088,.444,sill);
  }
  for(const [x,y,n] of [[l,b,1],[c,r,3]]){
    B(x,.018,.129,y,.25,.677,mahogany);
    B(x-.018,-.072,.607,y+.021,.131,.682,shoe);
    panel(x,y,.077,.681,t,glass);
    frame(x,y,-.016,.661,t,.071,soot,.133);
    for(let j=1;j<n;j++){
      const u=x+(y-x)*j/n;
      B(u-.036,-.029,.681,u+.037,.119,t,iron);
    }
    B(x,-.01,2.366,y,.102,2.431,soot);
    const count=n===3?8:2;
    for(let j=0;j<count;j++){
      const u=x+(y-x)*(j+.5)/count;
      rod(v(u,.216,t),v(u,.216,1.862),.007,brass,4);
      for(let k=0;k<9;k++)bar(u,.216,1.89+k*.118,.043,.026,(k+j)%2?light:marigold,5);
    }
  }
  entrance(b,c,.49,2.441,soot,false,.335);
  panel(b,c,.488,2.441,t,glass);
  frame(b,c,.416,2.424,t,.064,iron,.106);
  B(b,.003,2.959,c,.547,3.071,metal);
  type('394',a,.392,2.739,.553,.197,bone,1,.019);
  noticeStrip(c+.337,.043,1.249);
  B(.006,-.014,t,w-.009,.192,z,flake);
  B(.196,-.224,3.009,w-.202,.128,z+.031,mahogany);
  frame(.239,w-.242,-.277,3.043,z-.011,.036,plank,.072);
  type('The Chulo',w*.484,-.294,3.485,3.864,.492,light,4,.069,rosewood,.027);
  for(const u of [.911,w-1.011]){
    for(let j=0;j<3;j++){
      const r=.094+.066*j;
      rod(v(u-r,-.29,3.316),v(u,-.293,3.316+r),.017,brass,5);
      rod(v(u,-.293,3.316+r),v(u+r,-.293,3.316),.017,brass,5);
    }
  }
  for(const u of [1.442,3.313,5.142,6.807]){
    B(u-.021,-.606,3.872,u+.021,.016,3.914,cast);
    rod(v(u,-.531,3.896),v(u,-.578,3.762),.078,iron,8);
    bar(u,-.573,3.736,.029,.065,luminous,8);
  }
  B(w-.213,-.727,3.013,w-.008,.073,3.778,pearl);
  place(v(w-.115,-.32),Y,()=>{
    for(const s of pair)panel(-.342,.325,.121*s,3.108,3.704,wine);
    type('Chulo',0,-.138,3.419,.549,.162,warmGold,3,.026);
  });
}
const warmGold=colour(0xe6b36b,.432);
function noticeStrip(x,y,z){
  note(x,y,z,.211,.296,lace);
  B(x-.121,y-.018,z+.236,x+.119,y+.037,z+.299,jade);
}
// #101, based on the post-May BIA photograph. The pivot, silver side
// door, patterned blocks and tile steps have separate reveals.
function glassBlocks(a,b,n,h,y=.031){
  const dz=(h-.184)/14;
  B(a,y+.099,.183,b,y+.163,h,haze);
  for(let i=0;i<n;i++){
    const x=a+(b-a)*i/n,r=x+(b-a)/n,u=(x+r)/2;
    for(let j=0;j<14;j++){
      const z=.185+j*dz,t=z+dz,c=(z+t)*.5;
      B(x+.003,y,z+.003,r-.004,y+.084,t-.004,j%3?haze:blank);
      const p=v(u,y-.017,c);
      const q=[v(x+.017,y-.001,z+.014),v(r-.014,y-.001,z+.014),v(r-.014,y-.001,t-.017),v(x+.017,y-.001,t-.017)];
      for(let k=0;k<4;k++)tri(q[k],q[(k+1)%4],p,(k+i+j)%4?haze:tap);
    }
  }
}
// Fork and spoon around two tilted glasses, with a swirl in each bowl.
// Draw it a second time, at a smaller scale, for the two-faced blade.
function toast(x,y,z,k){
  const p=(a,b,d=0)=>v(x+a*k,y-d*k,z+b*k);
  const stroke=(a,b,c,d,m,t=.021)=>rod(p(a,b,.021),p(c,d,.021),t*k,m,5);
  for(let j=0;j<32;j++){
    const a=.712+j*.152,b=a+.152;
    stroke(.475*Math.cos(a),.475*Math.sin(a),.475*Math.cos(b),.475*Math.sin(b),j%6?peach:light,.015);
  }
  for(const s of pair){
    const a=.112*s;
    stroke(.151*s,.021,.203*s,-.228,light,.012);
    stroke(.148*s,-.247,.268*s,-.216,light,.013);
    disc(x+a*k,y-.017*k,z+.109*k,.115*k,light,13,1.216);
    disc(x+a*k,y-.022*k,z+.117*k,.087*k,marigold,11,1.182);
    tri(p(a-.096,.157,.027),p(a+.063,.161,.027),p(.061*s,.313,.028),warmGold);
    stroke(.157*s,.076,.076*s,.248,cream,.015);
    stroke(.056*s,.236,.017*s,.33,light,.013);
  }
  stroke(-.314,.31,-.372,.241,peach,.024);
  for(let i=0;i<3;i++)stroke(-.322+i*.021,.288,-.248+i*.021,.391,peach,.008);
  disc(x+.374*k,y-.013*k,z-.294*k,.054*k,peach,13,1.53);
  stroke(.348,-.241,.298,-.179,peach,.021);
}
function celebSign(w){
  const x=w*.489,l=x-1.609,r=x+1.607,z=3.998;
  B(l,-.238,3.367,r,.038,4.642,iron);
  for(let j=0;j<22;j++){
    const t=3.407+j*.054;
    B(l+.043,-.251,t,r-.044,-.225,t+.053,[oakRed,oakRed,wood,rosewood,oakRed][j%5]);
  }
  frame(l,r,-.272,3.37,4.634,.041,soot,.055);
  toast(l+.616,-.282,z,1.028);
  type('Celeb',x+.589,-.289,z+.132,1.846,.652,peach,4,.037,warmGold,.217,-.046);
  type('THAI KITCHEN & BAR',x+.578,-.286,z-.432,1.805,.112,light,0,.034,carvedGold,0,.145);
  // The blade projects from the return into the narrow side gap.
  const u=w-.072,d=-.648,h=3.747;
  B(u-.063,d-.556,h-.529,u+.064,d+.587,h+.534,iron);
  for(const s of pair)place(v(u,d),Y.scale(s),()=>{
    panel(-.518,.541,-.069,h-.481,h+.488,oakRed);
    toast(0,-.091,h+.073,.756);
    type('THAI KITCHEN & BAR',0,-.108,h-.37,.89,.059,light,1,.017);
  });
  rod(v(u,-1.187,h+.536),v(u,.029,4.874),.009,lead,5);
}
// Lit food pictures next to the door. Each face is a small dish on a
// backing plate with a different rim, vegetables and condiment bowl.
const carvedGold=colour(0xd5a165,.412),coral=colour(0xed5942,1.463),glowBlue=colour(0x858bc9,1.321);
function menuPost(x,y){
  B(x-.059,y-.088,.162,x+.067,y+.071,1.267,iron);
  B(x-.093,y-.077,.173,x+.101,y+.092,.217,metal);
  B(x-.204,y-.126,.873,x+.198,y+.021,2.348,ebony);
  frame(x-.207,x+.201,y-.151,.867,2.359,.019,iron,.053);
  for(let j=0;j<4;j++){
    const t=1.076+j*.354,u=x+(j%2?.039:-.035),a=u+(j%2?-.125:.124);
    disc(u,y-.155,t,.142,[haze,cream,bone,carvedGold][j],14);
    disc(u,y-.159,t,.108,[chili,leaf,marigold,plank][j],12);
    for(let i=0;i<8;i++){
      const k=i*2.521;
      disc(u+.073*Math.cos(k),y-.167,t+.062*Math.sin(k),.026,[greenLeaf,coral,dish,light][(i+j)%4],6,.649);
    }
    disc(a,y-.176,t-.107,.063,bone,10);
    disc(a,y-.18,t-.107,.047,[redSauce,herb,walnut,peach][j],8);
  }
}
const greenLeaf=colour(0x396035),redSauce=colour(0xa13723);
function brassTable(x,y){
  const slab=colour(0x302d2a,.0216);
  B(x-.442,y-.401,.965,x+.45,y+.406,1.013,slab);
  for(const u of [x-.349,x+.339])bar(u,y,.176,.792,.029,brass,7);
  chair(x+.138,y+.607,.624,ebony);
  chair(x+.132,y-.604,.621,metal);
  const a=x-.227,b=y+.041;
  bar(a,b,1.015,.043,.094,brass,11);
  bar(a,b,1.058,.242,.059,brass,11,.034);
  bar(a,b,1.301,.057,.133,luminous,14);
  bar(a,b,1.357,.018,.136,brass,14);
  bar(a,b,1.373,.021,.094,tin,12);
  bar(x-.187,y-.176,1.018,.122,.041,brass,9,.056);
  bar(x-.187,y-.176,1.138,.012,.046,shadowTea,9);
  soup(x+.104,y+.017,1.017,marigold);
}
const shadowTea=colour(0x77553a);
function blossoms(x,y,z){
  bar(x,y,z,.621,.118,amberGlass,11,.093);
  bar(x,y,z+.61,.033,.101,tin,10,.117);
  for(let j=0;j<12;j++){
    const a=2.398*j,h=.698+.149*(j%4),u=.331*Math.cos(a),d=.233*Math.sin(a);
    const base=v(x,y,z+.448),knee=v(x+u*.35,y+d*.338,z+.728),q=v(x+u,y+d,z+.621+h);
    rod(base,knee,.011,olive,4);rod(knee,q,.008,walnut,4);
    for(let i=0;i<4;i++){
      const p=knee.add(q.sub(knee).scale(.17+i*.229));
      const tip=p.add(v((i%2?-.086:.096),.036,.093));
      rod(p,tip,.006,olive,4);
      const m=i>1?j%3?wine:chili:i%2?olive:leaf;
      tri(tip.add(v(-.046,.012,.078)),tip,tip.add(v(.046,.012,.058)),m);
      tri(tip,tip.add(v(-.046,.012,.078)),tip.add(v(.048,.009,.087)),m);
      if(i>1)globe(tip.x,tip.y,tip.z,.039,j%4?wine:chili,5);
    }
  }
}
function thai(w,z){
  const l=.208,a=1.115,b=2.012,c=4.636,r=w-.349,h=3.213,axis=w-1.024;
  for(const [u,t]of [[0,l],[r,w]]){
    B(u,-.079,.138,t,.512,z,cast);
    B(u,-.108,.136,t,.334,.346,sill);
    for(let j=1;j<6;j++)B(u,-.087,.153+j*.615,t,.012,.165+j*.615,sand);
  }
  // Thin side return turns across the recessed upper access door.
  span([l,.025],[a,.617],u=>glassBlocks(0,u,5,h));
  entrance(a,b,.666,2.411,tin,true,.381);
  panel(a,b,.655,2.379,h,glass);
  frame(a,b,.607,2.367,h,.052,shoe,.091);
  B(a,.596,2.681,b,.679,2.728,shoe);
  B(.218,4.533,.157,b,4.698,h,blank);
  B(a+.289,.578,2.476,b-.238,.632,2.657,ebony);
  type('PASS',(a+b)*.5,.551,2.561,.277,.09,cream,1,.018);
  B(a+.021,.011,h-.046,b,.673,h+.029,tin);
  B(a+.034,.491,h-.058,b-.037,.646,h+.032,iron);
  B(b-.119,.053,.146,b+.071,.722,h,metal);
  panel(b,c,.319,.191,h,glass);
  frame(b,c,.201,.184,h,.087,metal,.141);
  B(b+.033,.211,2.354,r,.386,2.423,iron);
  B(b+1.129,.218,.216,b+1.179,.368,h-.101,iron);
  B(c-.129,.173,.182,c+.021,.419,h,metal);
  const u=axis-.516,t=axis+.516;
  entrance(u,t,.396,2.402,iron,false,.272);
  panel(u,t,.389,2.392,h,glass);
  frame(u,t,.298,2.344,h,.049,iron,.123);
  B(t-.018,.149,.166,r,.479,h,iron);
  B(t+.027,.141,1.161,t+.073,.164,1.259,wine);
  B(l,-.044,h,w,.276,4.513,cast);
  B(b-.083,.115,h-.091,r+.026,.381,h+.022,metal);
  B(l-.014,-.104,3.991,w+.008,.279,4.133,flake);
  for(const s of pair)for(let i=0;i<3;i++){
    const x=s<0?.207+i*.38:w-.614-i*.38,k=3.285+i*.266;
    B(x,-.087,k,x+.427,.026,k+.258,sand);
    B(x,-.112,k+.219,x+.432,.092,k+.28,flake);
  }
  B(w-.376,-.197,3.669,w+.016,.155,4.107,quartz);
  celebSign(w);menuPost(4.456,.104);
  const sign=3.014;
  for(const s of pair)rod(v(sign+s*.154,.431,1.833),v(sign,.432,2.047),.005,brass,4);
  type('Open',sign,.409,1.674,.419,.171,coral,4,.014,coral,.137);
  B(sign-.183,.407,1.572,sign+.197,.419,1.589,glowBlue);
  // Bronze lamp and cups on dark tables refer to the indoor photograph.
  blossoms(2.358,.793,.191);
  for(const y of [1.618,3.284,4.876])brassTable(3.493,y);
  for(const x of [2.862,4.287])pendant(x,1.946,2.742,brass);
  B(1.935,.712,.156,2.037,5.111,h,ebony);
  B(.283,.533,.182,.492,4.761,h,studio);
  for(let i=0;i<9;i++)B(.524,1.121+i*.279,.168,1.919,1.405+i*.279,.308+i*.167,oak);
  B(2.061,5.61,.176,w-.148,6.401,1.133,oak);
  B(2.036,5.532,1.065,w-.146,6.42,1.141,metal);
  register(5.426,5.749,1.143);
  for(let i=0;i<9;i++)bottle(2.631+i*.216,5.691,1.144,.331-.057*(i%3),i%3?amberGlass:jade);
  for(const u of [2.843,3.814,4.743]){
    bar(u,4.072,2.551,.65,.011,brass,6);
    globe(u,4.072,2.498,.094,luminous,8,1.571);
  }
  plant(w-.499,2.113,.182,1.128,pot);
}

// Metalwork along the two railed forecourts. The raised landing of 398
// has its own steel rails and a single door at the wall.
function fence(a,b,y){
  const n=Math.round((b-a)/.138);
  for(const z of [.331,1.087,1.222])B(a,y-.017,z,b,y+.017,z+.03,iron);
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n;
    if(!i||i===n||i===Math.floor(n/2)){
      B(x-.027,y-.027,.175,x+.027,y+.027,1.287,iron);
      B(x-.041,y-.04,1.251,x+.041,y+.04,1.281,tin);
      bar(x,y,1.27,.048,.017,pale,6,.046);
      bar(x,y,1.318,.067,.046,pale,6,.004);
    }else B(x-.009,y-.009,.313,x+.009,y+.009,1.245,iron);
  }
}
function courts(w){
  B(.035,-3.28,.053,w-.057,1.526,.175,sill);
  for(let i=1;i<4;i++)B(.042,-3.285+i*.817,.172,w-.063,-3.276+i*.817,.178,quartz);
  for(const [a,b,west] of [[.074,3.334,true],[5.214,w-.104,false]]){
    fence(a,b,-3.28);
    for(const x of [a,b]){
      place(v(x,-3.28),Y,()=>fence(.058,west===(x===a)?3.232:2.13,0));
      B(x-.048,-3.21,.171,x+.048,-1.133,.22,block);
    }
    B(a+.061,-3.19,.172,b-.066,-.144,.179,cast);
    for(let i=0;i<4;i++)B(a+.212+.736*i,-3.186,.175,a+.221+.736*i,-.15,.181,sill);
  }
  const p=(j,y,r=.376)=>v(.561+r*Math.cos(j*pi/10),y,1.936+.427*Math.sin(j*pi/10));
  for(const y of [-.092,-.621,-1.142]){
    for(let j=0;j<10;j++)rod(p(j,y),p(j+1,y),.014,iron,5);
    for(const x of [.185,.937])bar(x,y,.181,1.759,.013,iron,6);
  }
  for(let i=0;i<=10;i+=2)rod(p(i,-1.146),p(i,-.085),.009,iron,5);
  for(const z of [.461,.633,1.733])for(const x of [.185,.937])rod(v(x,-1.14,z),v(x,-.091,z),.01,iron,5);
  for(let i=0;i<3;i++)for(const x of [.185,.937]){
    const y=-.268-.348*i;
    place(v(x,y),Y,()=>loop(0,0,1.18,.174,.013,iron,14,3.1));
  }
}
// The BIA's April 2024 stage photographs show three details hidden
// on the air survey: raised single door, bay and clipped stone heads.
function stoneHead(a,b,z){
  const mid=(a+b)/2,u=a+.165,r=b-.165;
  for(const [l,t,h,k]of [[a,u,z,z+.119],[u,r,z+.119,z+.119],[r,b,z+.119,z]]){
    const p=v(l,-.074,z-.029),q=v(t,-.074,z-.029),s=v(t,-.074,k+.077),o=v(l,-.074,h+.077);
    quad(p,q,s,o,crema);
    quad(o,s,s.add(Y.scale(.212)),o.add(Y.scale(.212)),cast);
    quad(p,p.add(Y.scale(.212)),q.add(Y.scale(.212)),q,sill);
    for(const [x,top]of [[l,h],[t,k]]){
      const low=v(x,-.074,z-.029),high=v(x,-.074,top+.077),v1=Y.scale(.206);
      quad(low,high,high.add(v1),low.add(v1),cast);
      quad(low,low.add(v1),high.add(v1),high,cast);
    }
  }
}
function bay398(a,b){
  const pts=[[a,0],[a+.416,-.534],[b-.416,-.534],[b,0]];
  for(let k=0;k<3;k++)span(pts[k],pts[k+1],w=>{
    B(0,-.036,.176,w,.451,1.227,brown);
    B(-.037,-.103,1.177,w+.031,.339,1.291,cast);
    B(-.027,-.071,1.259,w+.026,.163,1.424,cream);
    B(0,-.036,3.309,w,.223,3.493,cream);
    B(-.048,-.126,3.462,w+.041,.29,3.571,mahogany);
    for(const t of [0,w])B(t-.044,-.032,1.337,t+.046,.153,3.459,cream);
    for(const t of [1.571,1.792,2.014,2.231,2.462,2.682,2.901,3.117,3.289])
      B(.044,.267,t,w-.044,.302,t+.023,linen);
    frame(0,w,-.013,1.359,3.361,.055,pale,.118);
    panel(.041,w-.043,.084,1.416,3.311,glass);
    B(.047,.019,3.041,w-.04,.139,3.082,cream);
    if(k===1){
      B(w/2-.038,.007,1.406,w/2+.041,.153,3.324,cream);
      B(.134,.124,1.485,.628,.142,2.358,oldPaper);
      for(const z of [1.587,2.211])B(.204,.096,z,.512,.122,z+.014,tin);
    }
  });
  B(a+.014,-.03,3.356,b-.014,.294,3.635,cream);
  B(a+.317,-.54,3.489,b-.312,.267,3.64,oakRed);
  for(let i=0;i<4;i++)B(a+.427+i*.476,-.565,3.462,a+.446+i*.476,.042,3.613,iron);
}
const oldPaper=colour(0xc7c5b9,.0219);
function vestibule(w,z){
  const x=4.274,l=x-.556,r=x+.556,d=.204,t=1.03;
  courts(w);
  B(0,.007,.152,w,.31,1.023,brick);
  for(const [a,b]of [[0,.55],[2.725,l],[r,5.453],[8.203,w]]){
    B(a,0,.164,b,.429,z,brick);
    B(a,-.037,.169,b,.436,.354,block);
    for(let j=0;j<17;j++){
      const s=.432+j*.187;
      B(a+.007,-.018,s,a+.122,.023,s+.071,[rust,brick,brown][j%3]);
      B(b-.097,-.012,s+.076,b-.011,.031,s+.152,[rust,brown,brick][j%3]);
    }
  }
  // The 2025 and 2026 surveys list two vacant units. Keep the sign
  // backboard but leave the former real-estate advertising off it.
  const a=.55,b=2.725;
  B(a,0,.146,b,.44,1.423,brick);
  B(a,0,3.042,b,.415,z,brick);
  B(a-.107,-.121,1.247,b+.093,.289,1.449,cast);
  for(let j=0;j<9;j++)B(a-.093+j*.261,-.139,1.256,a+.152+j*.261,.049,1.323,flake);
  for(let j=0;j<2;j++){
    const u=a+1.0875*j;
    panel(u,u+1.0875,.119,1.442,3.058,glass);
    frame(u,u+1.0875,.016,1.414,3.064,.081,cream,.191);
    B(u+.107,.163,1.658,u+.982,.197,2.851,oldPaper);
    for(const q of [u+.113,u+.887])for(const t of [1.712,2.774])B(q,.142,t,q+.076,.168,t+.031,plaster);
  }
  stoneHead(a-.082,b+.072,3.062);
  B(.364,-.169,3.37,2.993,.067,3.822,vent);
  B(.408,-.199,3.401,2.951,-.152,3.787,enamel);
  for(const q of [.473,2.892])for(const z of [3.446,3.738])disc(q,-.213,z,.027,tin,7);
  B(5.453,0,.145,8.203,.441,1.214,brick);
  B(5.453,0,3.363,8.203,.455,z,brick);
  bay398(5.453,8.203);
  for(const [u,v0]of [[.278,l-.248],[r+.241,w-.255]]){
    B(u,.017,1.002,v0,6.031,1.036,sill);
    B(u,5.879,1.017,v0,6.101,z,room);
    B(u,.117,3.526,v0,5.994,3.579,plaster);
    for(const q of [u,v0])B(q-.025,.256,1.011,q+.021,6.066,z,blank);
    B(u+.163,2.541,1.048,u+.858,2.971,1.768,tap);
    B(u+.134,2.49,1.746,u+.912,3.04,1.8,oldPaper);
    for(let j=0;j<3;j++){
      const p=u+.31+j*.462;
      B(p,5.839,1.304,p+.066,5.887,2.664,vent);
      for(const h of [1.369,1.78,2.131,2.536])B(p,5.716,h,p+.052,5.89,h+.027,tin);
    }
    emitter(v((u+v0)/2,1.662,3.237),2.31,2.25,0xfde5ce,.64);
  }
  // Five rising steps to the vestibule. Keep the inside edges of
  // both rails out of the central route into the raised landing.
  for(let j=0;j<5;j++){
    const y=-2.702+j*.285,h=.175+.171*(j+1);
    B(3.362,y,.173,5.197,y+.296,h,sill);
    B(3.338,y-.018,h-.043,5.215,y+.269,h,flake);
    B(3.353,y-.024,h-.039,5.21,y+.004,h-.026,block);
  }
  B(3.356,-1.277,.168,5.202,.471,t,block);
  B(3.337,-1.281,t-.093,5.21,.398,t,flake);
  for(const u of [3.397,5.155]){
    for(let j=0;j<12;j++){
      const y=-2.58+j*.216,h=Math.min(.855,.085+j*.1296);
      bar(u,y,.208,h+1.01,.014,iron,6);
      if(j%5===0)bar(u,y,.172,h+1.067,.023,lead,7);
    }
    for(const [a,b] of [[-2.632,-1.223],[-1.223,-.027]]){
      const z0=a< -2?1.204:2.006;
      for(const k of [0,-.205])rod(v(u,a,z0+k),v(u,b,2.006+k),k?.013:.023,iron,7);
    }
  }
  B(l,.001,3.195,r,.371,z,brick);
  for(const q of [l,r])B(q-.055,-.065,t,q+.057,.279,3.21,mahogany);
  B(l,-.043,3.122,r,.275,3.236,wood);
  B(l,d-.097,t,r,d+.067,1.751,cream);
  frame(l,r,d-.06,t,3.154,.078,cream,.114);
  panel(l,r,d,1.699,3.157,glass);
  pull(r-.142,.113,1.952,iron);
  B(l+.043,.056,2.031,l+.146,.155,2.273,tin);
  type('398',x,-.117,3.298,.534,.142,pale,1,.023);
  for(const q of [3.523,5.044]){
    B(q-.084,-.097,2.238,q+.084,.069,2.481,metal);
    rod(v(q,-.061,2.411),v(q,-.187,2.411),.024,lead,6);
    globe(q,-.223,2.416,.091,luminous,10);
  }
  note(3.46,-.081,1.384,.217,.291,oldPaper);
  B(3.216,-1.153,3.483,8.584,.114,3.641,mahogany);
  B(3.18,-1.184,3.617,8.633,.104,3.683,cast);
  B(3.188,-1.209,3.68,8.647,.163,3.744,iron);
  for(const u of [3.278,5.353,8.413]){
    B(u-.062,-1.163,3.393,u+.082,.211,3.524,wood);
    rod(v(u,0,3.027),v(u,-.754,3.457),.043,mahogany,5);
    B(u-.082,-.147,3.063,u+.074,.026,3.43,wood);
  }
  B(3.27,-1.111,3.465,8.534,-.037,3.489,plaster);
  emitter(v(x,-.511,3.398),2.18,2.43,0xffe1bb,1.7);
  // A short lighted landing, stair turn, and office directory behind glass.
  B(l-.25,.29,t-.078,r+.247,2.112,t,oak);
  B(l-.25,.313,t,l-.163,5.741,z,plaster);
  B(r+.17,.314,t,r+.256,5.743,z,studio);
  B(l-.224,5.72,t,r+.209,5.787,6.71,room);
  for(let i=0;i<17;i++){
    const y=1.974+i*.218,h=t+.17*(i+1);
    B(l-.08,y,t-.01,r+.087,y+.239,h,walnut);
    B(l-.081,y-.012,h-.025,r+.08,y+.214,h,oak);
  }
  rod(v(l+.026,1.858,1.992),v(l+.026,5.431,4.772),.034,tin,7);
  place(v(r+.147,.532),Y.scale(-1),()=>{
    B(-.847,-.063,1.561,.001,.013,2.489,iron);
    for(let j=0;j<3;j++)B(-.795,-.071,1.683+j*.157,-.053,-.052,1.806+j*.157,tap);
    type('200',-.411,-.091,2.293,.344,.089,cream,1,.012);
    type('Desjardins',-.415,-.091,2.117,.583,.085,cream,2,.012);
  });
}
export function north27Front(no,a,b,z,unit){
  const w=b-a;
  place(v(a,0),X,()=>{
    if(no===398)return vestibule(w,z);
    if(unit.name==='THE CHULO'){
      roomFor(0,w,no,z,unit,3.021,.49,.68,mahogany,soot);
      chulo(w,z);
    }else{
      roomFor(0,w,no,z,unit,3.213,.396,.193,oakRed,metal);
      thai(w,z);
    }
  });
}

// 394. Cast ashlar, long runs of narrow aluminium frames. Only the low
// part of the south-east second-storey window is photographed.
function drape(a,b,s,t,m){
  const n=2*Math.ceil((b-a)/.174);
  for(let j=0;j<n;j++){
    const p=(i,top)=>v(a+(b-a)*i/n,.388+(i%2)*.071+.013*Math.sin(i)+(top?.05:0),
      top?t+.01:s+.021+.043*Math.sin(i*2.171));
    quad(p(j,0),p(j+1,0),p(j+1,1),p(j,1),j%2?m:curtain);
  }
}
function ribbon(a,b,s,t,bars,k){
  B(a-.022,-.044,s-.067,b+.023,.357,s+.028,tin);
  B(a-.025,-.061,s-.074,b+.025,.069,s-.044,pale);
  B(a,.224,s-.098,b,.853,s+.013,plaster);
  B(a,.148,t-.012,b,2.371,t+.149,plaster);
  B(a,.18,s-.2,b,2.423,s-.043,sill);
  B(a,2.343,s-.219,b,2.417,t+.052,[room,blank,studio,room][k]);
  for(const u of [a,b-.041])B(u,.253,s,u+.046,2.385,t,quartz);
  const div=[a,...bars,b];
  for(let i=0;i<div.length-1;i++){
    const x=div[i],r=div[i+1],slide=(k%2?i===2||i===5:i===1||i===6)&&r-x<.824;
    const y=slide?.117:.087;
    panel(x,r,y,s,t,high);
    frame(x,r,y-.058,s,t,.023,tin,.071);
    if(slide){
      B(x-.012,.048,s,x+.027,.201,t,pale);
      B(x+.011,.023,s+.382,x+.031,.091,s+.512,metal);
      B(x-.001,.006,s+.372,x+.029,.044,s+.493,tin);
    }
    if((k===3||k===2&&i>1)&&i%3!==2){
      const n=4+(i*7+k)%14;
      for(let j=0;j<n;j++)B(x+.019,.342,t-.084-j*.065,r-.02,.409,t-.042-j*.065,lace);
      B(x+.025,.298,t-.085-n*.065,r-.026,.401,t-.038-n*.065,tap);
    }
  }
  frame(a,b,.012,s,t,.041,pale,.122);
  for(const [i,x] of bars.entries()){
    B(x-.014,.019,s,x+.014,.156,t,i%3===0?pale:tin);
    if(i===2||i===4)B(x-.028,.001,s,x-.013,.114,t,pale);
  }
  if(k===1){
    drape(a+2.477,b-.785,s,t,lace);
    bar(a+2.207,.512,s+.013,.141,.149,cream,10,.164);
    bar(a+2.207,.512,s+.152,.027,.17,sill,10);
    B(a+.579,1.105,s-.018,a+2.298,1.841,s+.098,oak);
    B(a+1.469,1.287,s+.098,a+2.038,1.393,s+.592,metal);
  }else{
    if(k===0){drape(a+.177,a+1.041,s,t,linen);drape(b-.973,b-.197,s,t,lace)}
    if(k===2)drape(a+1.54,a+2.65,s,t,lace);
    B(a+.702,1.117,s-.072,b-.697,1.686,s+.071,walnut);
    for(let j=0;j<2;j++){
      const x=a+1.237+(b-a-2.404)*j;
      B(x-.103,1.354,s+.071,x+.059,1.422,s+.357,tap);
      B(x-.34,1.244,s+.245,x+.307,1.379,s+.681,metal);
      B(x-.32,1.238,s+.268,x+.291,1.249,s+.651,studio);
    }
    if(k!==2)plant(a+(b-a)*.379,.672,s+.017,k?.43:.72,pot);
  }
}
function ashlar(a,b,s,t,m){
  B(a,-.018,s,b,.278,t,m);
  const nx=Math.ceil((b-a)/1.384),nz=Math.ceil((t-s)/.52);
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
    const x=a+(b-a)*i/nx,y=a+(b-a)*(i+1)/nx,z=s+(t-s)*j/nz,h=s+(t-s)*(j+1)/nz;
    B(x+.003,-.034,z+.004,y-.004,.021,h-.004,[m,cast,m,flake,m,m][(i*2+j*5)%6]);
    for(let n=0;n<6;n++){
      const l=x+.029+((i*.571+n*.319+j*.367)%1)*(y-x-.092);
      const r=z+.024+((i*.236+j*.156+n*.61)%1)*(h-z-.052);
      tri(v(l,-.035,r),v(l+.026,-.035,r-.012),v(l+.031,-.035,r+.013),n%2?sand:crema);
    }
  }
}
function sandstone(w,z,h,m){
  const u=w*.57,l=.317,r=w-.374,a=u-.132,b=u+.262;
  ashlar(0,w,z,4.61,m);
  ashlar(0,w,6.57,7.72,m);
  ashlar(0,w,9.68,h,m);
  B(.012,-.091,4.011,u,.211,4.122,flake);
  for(const t of [6.592,9.703,h-.183]){
    B(.011,-.067,t,w-.021,.214,t+.096,flake);
    B(.013,-.089,t+.074,w-.017,.183,t+.119,quartz);
  }
  B(0,-.121,h-.091,w,.289,h+.018,cream);
  B(.006,-.133,h+.018,w-.006,.313,h+.047,tin);
  for(const [j,s]of [4.61,7.72].entries()){
    const t=s+1.96;
    for(const [x,y] of [[0,l],[a,b],[r,w]])ashlar(x,y,s,t,m);
    ribbon(l,a,s,t,[.963,1.507,2.634,3.748,5.464,6.517,7.331],j*2);
    ribbon(b,r,s,t,[275,360,452,775,965,1043].map(p=>u+(p-60)*(w-u)/1130),j*2+1);
  }
}

// Projecting rough limestone sills, recessed sashes and offices at 398.
function upperSash(a,b,s,t,n,k){
  B(a-.073,-.087,s-.163,b+.067,.324,s+.019,cast);
  for(let i=0;i<5;i++){
    const x=a-.021+i*(b-a)/5;
    B(x,-.096,s-.157,x+(b-a)/5-.012,.055,s-.113+(i%3)*.019,quartz);
  }
  const h=s+(t-s)*.574;
  for(let i=0;i<n;i++){
    const x=a+(b-a)*i/n,r=x+(b-a)/n;
    frame(x,r,.065,s,t,.056,wood,.084);
    panel(x,r,.152,s,t,high);
    frame(x+.043,r-.044,.096,s+.058,h,.038,cream,.092);
    frame(x+.042,r-.042,.116,h,t-.053,.033,cream,.081);
    B(x+.046,.081,h-.027,r-.041,.191,h+.034,tap);
    const z=t-.16-((k+i*2)%6)*.223;
    B(x+.064,.312,z,r-.071,.365,t-.077,linen);
    B(x+.058,.283,z-.031,r-.059,.386,z+.007,wood);
    rod(v(r-.109,.292,z+.023),v(r-.109,.297,z-.206),.006,tin,5);
  }
  B(a,.219,s-.116,b,1.264,s+.013,sill);
  B(a,.185,t-.009,b,1.318,t+.086,plaster);
  for(const x of [a,b-.017])B(x,.179,s,x+.018,1.304,t,plaster);
  B(a,1.253,s,b,1.335,t,k%2?room:studio);
  if(k===2||k===3||k===4||k===7)plant(a+(k===7?.442:.302),.55,s+.023,k===4?.394:.52,k===3?tin:pot);
  else if(k===6||k===8){
    const x=(a+b)/2;
    B(x-.106,.531,s+.023,x+.106,.644,s+.318,lead);
    B(x-.292,.422,s+.256,x+.266,.513,s+.627,metal);
    B(x-.078,.414,s+.336,x+.107,.424,s+.363,tin);
  }
  else for(let j=0;j<4;j++){
    const x=a+.115+j*.073;
    B(x,.502,s+.018,x+.064,.762,s+.307+(j%3)*.034,[jade,wood,wine,metal][j]);
    panel(x+.009,x+.055,.499,s+.118,s+.166,cream);
  }
  const p=Math.ceil((b-a+.213)/.116);
  for(let i=0;i<p;i++){
    const x=a-.108+i*(b-a+.213)/p;
    B(x,-.025,t+.002,x+(b-a+.213)/p-.008,.041,t+.208,[dark,brown,brick,rust][i%4]);
  }
}
function office(w,z,h,m){
  const t=6.59;
  B(0,0,t,w,.229,h,m);
  let left=0;
  for(const [a,b,s,n,k] of [[.502,2.559,4.59,2,1],[3.79,4.862,5.719,1,0],[5.894,6.837,4.577,1,3],[7.379,8.251,4.572,1,4]]){
    B(left,0,z,a,.244,t,m);
    B(a,0,z,b,.224,s,m);
    upperSash(a,b,s,t,n,k);
    stoneHead(a-.073,b+.068,t);
    left=b;
  }
  B(left,0,z,w,.244,t,m);
  for(const u of [.309,8.611]){
    B(u-.05,-.124,3.72,u+.051,.039,h-.243,iron);
    for(let i=0;i<4;i++)B(u-.073,-.142,4.118+i*.91,u+.064,.031,4.146+i*.91,tap);
    rod(v(u,-.071,h-.366),v(u,-.368,h-.199),.052,iron,7);
  }
  B(-.031,-.441,h-.217,w+.03,.046,h-.121,brown);
  rod(v(-.022,-.417,h-.169),v(w+.066,-.417,h-.169),.076,iron,9);
  for(let i=0;i<23;i++)B(.155+i*.392,-.389,h-.263,.221+i*.392,.014,h-.178,wood);
  for(const [a,b] of [[.085,3.367],[5.173,w-.091]])B(a,.207,3.814,b,6.731,3.949,sill);
  B(3.365,.221,3.814,5.177,2.823,3.949,oak);
  B(3.243,7.51,3.818,5.316,8.67,3.949,plaster);
  B(0,-.098,h-.313,w,.293,h-.198,dark);
  for(let i=0;i<27;i++)B(.109+i*.324,-.131,h-.214,.261+i*.324,.071,h-.116,brown);
  B(0,-.172,h-.136,w,.326,h-.041,wood);
}
export function north27Upper(no,w,z,h,m){
  if(no===394)sandstone(w,z,h,m);
  else office(w,z,h,m);
}
function airConditioner(x,z){
  for(const s of pair){
    const a=x+s*.349;
    B(a-.029,-.696,z-.059,a+.029,.04,z,tin);
    B(a-.021,-.055,z-.283,a+.021,.031,z+.281,metal);
    rod(v(a,-.565,z-.056),v(a,-.058,z-.253),.017,tin,5);
  }
  B(x-.467,-.616,z,x+.459,-.203,z+.685,pearl);
  B(x-.479,-.627,z+.659,x+.472,-.184,z+.709,pale);
  disc(x-.085,-.618,z+.351,.283,iron,17);
  loop(x-.085,-.631,z+.351,.291,.021,tin,17);
  for(let j=-4;j<=4;j++){
    const u=z+.351+j*.057,t=Math.sqrt(.078-j*j*.057*.057);
    B(x-.085-t,-.641,u-.009,x-.085+t,-.605,u+.009,pale);
  }
  B(x+.279,-.626,z+.146,x+.398,-.601,z+.519,cream);
  for(const h of [z+.131,z+.299]){
    rod(v(x+.437,-.403,h),v(x+.615,-.364,h-.087),.023,tin,7);
    rod(v(x+.615,-.364,h-.087),v(x+.654,.021,h+.004),.025,tin,7);
  }
}
function sideEntry(x){
  B(x-.652,.006,.146,x+.652,.474,.612,block);
  B(x-.651,.046,.594,x+.651,.183,1.67,wood);
  B(x-.651,.046,2.592,x+.651,.219,2.899,wood);
  for(const u of [x-.651,x+.333])B(u,.043,1.669,u+.318,.207,2.593,wood);
  B(x-.027,.031,1.669,x+.027,.183,2.613,wood);
  B(x-.651,1.123,.596,x+.651,1.219,2.891,blank);
  B(x-.643,.134,1.592,x+.642,1.134,1.671,walnut);
  for(const u of [x-.658,x+.573])B(u,.136,1.652,u+.084,1.161,2.813,quartz);
  frame(x-.516,x+.516,.017,.632,2.792,.076,oak,.155);
  for(const s of pair){
    const u=x+s*.176;
    frame(u-.154,u+.153,.009,.754,1.531,.03,walnut);
    panel(u-.154,u+.153,.057,1.67,2.592,glass);
    frame(u-.165,u+.169,.012,1.641,2.633,.042,walnut,.091);
  }
  pull(x+.325,.02,1.474);
  for(let j=0;j<3;j++){
    const y=-.881+j*.293,t=.246+.166*j;
    B(x-.646,y,.062,x+.647,y+.297,t,sill);
    B(x-.639,y-.019,t-.041,x+.653,y+.299,t,quartz);
  }
  for(const u of [x-.691,x+.691]){
    for(let j=0;j<4;j++)bar(u,-.864+j*.279,.134+j*.134,.914,.016,iron,6);
    rod(v(u,-.926,.995),v(u,-.033,1.441),.026,metal,7);
    B(u-.062,-1.039,2.82,u+.061,.087,2.967,wood);
    for(let j=0;j<10;j++){
      const a=-1.023+j*.104,b=a+.104,t=2.837+j*.314;
      B(u-.047,a,2.729+.079*Math.cos(t),u+.043,b,2.861,walnut);
    }
    B(u-.083,-.124,.404,u+.082,.088,2.891,wood);
  }
  B(x-.868,-1.107,2.971,x+.866,.204,3.093,wood);
  B(x-.887,-1.132,3.088,x+.885,.182,3.127,lead);
  B(x-.741,-1.037,2.896,x+.741,.104,2.983,pearl);
}
export function north27West(d,h,m){
  const x=d-7.53,l=x-.652,r=x+.652;
  B(0,.003,.089,l,.231,2.104,m);
  B(r,.003,.089,d,.231,2.104,m);
  B(0,.003,2.104,l,.231,3.16,m);
  B(l,.003,2.899,r,.231,3.16,m);
  let a=r;
  for(const u of [d-5.012,d-2.105]){
    const l=u-.348,r=u+.348;
    B(a,.003,2.104,l,.231,3.16,m);
    B(l,.003,3.069,r,.231,3.16,m);
    B(l-.087,-.094,1.973,r+.089,.278,2.106,cast);
    B(l-.041,-.112,1.946,r+.067,.223,2.013,quartz);
    frame(l,r,.077,2.104,3.069,.076,wood,.126);
    panel(l,r,.146,2.104,3.069,glass);
    B(l,.407,2.086,r,.421,3.09,studio);
    B(l+.036,.114,2.635,r-.031,.194,2.688,lead);
    a=r;
  }
  B(a,.003,2.104,d,.231,3.16,m);
  B(0,.002,3.16,d,.238,4.723,m);
  B(0,.002,6.494,d,.238,h,m);
  a=0;
  for(const [i,u] of [2.167,4.988,8.01,d-4.621,d-2.233].entries()){
    const l=u-.433,r=u+.433;
    B(a,.002,4.723,l,.237,6.494,m);
    upperSash(l,r,4.723,6.494,1,4+i);
    a=r;
  }
  B(a,.002,4.723,d,.238,6.494,m);
  for(let j=0;j<89;j++){
    const x=d-.197-(j%2)*.11,z=.131+j*.081;
    B(x,-.009,z,d,.062,z+.073,[brick,rust,brown,brick,amber][j%5]);
    if(j%3===1)B(x-.223,-.006,z,x-.01,.061,z+.072,rust);
  }
  sideEntry(x);
  airConditioner(x+.211,3.492);
  bar(x+1.163,-.079,.204,6.984,.047,wood,8);
  for(const h of [.433,2.262,3.802,5.416,6.909])B(x+1.098,-.148,h,x+1.221,.033,h+.048,lead);
  B(x+1.012,-.217,4.004,x+1.358,.019,4.621,walnut);
  for(const u of [d-3.01,d-3.513]){
    bar(u,-.282,.08,.708,.033,vent,8);
    rod(v(u,-.282,.779),v(u,-.042,.823),.036,tap,8);
  }
  B(d-3.573,-.332,.42,d-2.946,-.119,.697,vent);
  bar(d-3.255,-.224,.669,.174,.13,lead,8);
  B(0,-.127,h-.179,d,.299,h-.042,wood);
}

// City orthophotos, 2012–25. 398 has a transverse roof meeting the
// rear longitudinal ridge. A low white strip marks the cowl on the
// south slope. Its section and all slopes are inferred, not surveyed.
const roofSlate=colour(0x57585e,.0213),tar=colour(0x3a383a,.0213),felt=colour(0x757576,.0213);
function slope(a,b,c,d,count,m){
  const p=(a,b,t)=>a.add(b.sub(a).scale(t));
  if(c===d)tri(a,b,c,m);
  else quad(a,b,c,d,m);
  for(let j=1;j<count;j++){
    const u=j/count,l=p(a,d,u),r=p(b,c,u);
    const dy=v(0,0,.009);
    rod(l.add(dy),r.add(dy),.009,j%4?lead:felt,4);
  }
}
function hips(w,d,h,m){
  const t=h+2.241,e=d-2.447,s=5.483,c=w*.501,l=-.127,r=w+.118,f=-.151;
  B(.001,.001,h-.169,w,d,h,roofSlate);
  const a=v(l,f,h),b=v(r,f,h),ls=v(l,s,t),rs=v(r,s,t),
    west=v(l,s+3.964,h),east=v(r,s+3.964,h),peak=v(c,s+.521,t-.294),rear=v(c,e,t-.294);
  slope(a,b,rs,ls,28,roofSlate);
  slope(ls,peak,west,west,14,tar);
  slope(peak,rs,east,east,14,slate);
  tri(ls,rs,peak,roofSlate);
  slope(v(l,e,h),west,peak,rear,21,slate);
  slope(east,v(r,e,h),rear,peak,21,roofSlate);
  tri(v(r,e,h),v(l,e,h),rear,brick);
  for(const [u,p,q,k] of [[l,ls,west,a],[r,rs,east,b]]){
    if(u===l)tri(k,p,q,m);else tri(k,q,p,m);
    for(const pt of [q,k]){
      rod(pt,p,.062,wood,5);
      rod(pt.add(v(0,0,.073)),p.add(v(0,0,.073)),.049,tin,6);
    }
    rod(q,peak,.033,lead,6);
    rod(v(u,e,h),rear,.042,lead,6);
    B(u-.018,e-.033,h-.07,u+.015,e+.042,h+.052,wood);
  }
  rod(ls,rs,.069,lead,7);
  rod(peak,rear,.071,lead,7);
  B(l,-.187,h-.144,r,.041,h-.012,wood);
  B(l,-.199,h-.024,r,.057,h+.046,zinc);
  B(.061,e,h-.016,w-.062,d,h+.022,tar);
  for(const x of [.336,w-.408])B(x,e,h,x+.076,d,h+.114,lead);
  B(.315,d-.084,h,w-.314,d,h+.14,metal);
  // Shallow roof vent with louvers; no invented attic glazing.
  const x=4.274,y=1.759,p=x-1.295,q=x+1.295,z=h+(t-h)*(y-f)/(s-f),u=z+.682;
  B(p,y,z-.114,q,y+.166,u,wood);
  for(let j=0;j<7;j++)B(p+.128,y-.034,z+.068+j*.081,q-.134,y+.026,z+.114+j*.081,lead);
  tri(v(p,y,z),v(p,y,u),v(p,y+1.903,u+.068),roofSlate);
  tri(v(q,y,z),v(q,y+1.903,u+.068),v(q,y,u),roofSlate);
  const front=v(p-.107,y-.088,u),back=v(p-.107,y+1.971,u+.104),span=v(q-p+.213,0,0);
  quad(front,front.add(span),back.add(span),back,roofSlate);
  B(p-.127,y-.142,u-.137,q+.121,y+.115,u+.041,pearl);
  for(let j=0;j<5;j++)B(p-.119+j*.621,y-.037,z-.038,p-.066+j*.621,y+.074,u-.062,cream);
  B(.441,3.447,h,.978,3.988,h+2.416,brick);
  B(.388,3.399,h+2.396,1.032,4.036,h+2.501,pearl);
  bar(.701,3.758,h+2.484,.162,.149,ash,8);
  for(const [x,y]of [[1.026,13.151],[7.681,10.721],[5.111,10.287],[3.771,8.929]]){
    const a=y>e?h:h+(t-h-.294)*(1-Math.abs(x-c)/(c-l));
    bar(x,y,a-.162,.458,.091,zinc,8);
    bar(x,y,a+.296,.128,.156,lead,8,.096);
  }
}
function serviceBox(x,y,h,r){
  B(x-r-.021,y-r-.037,h,x+r+.024,y+r+.051,h+.097,tar);
  B(x-r,y-r,h+.081,x+r,y+r,h+.126+r,tin);
  B(x-r-.017,y-r-.018,h+.113+r,x+r+.018,y+r+.023,h+.177+r,pale);
  fan(x,y,h+.177+r,r*.749);
  for(let j=0;j<4;j++)B(x-r*.861,y-r-.024,h+.133+j*r*.209,x+r*.919,y-r+.017,h+.158+j*r*.209,lead);
}
function membrane(w,d,h,m){
  B(0,.007,h-.168,w,d,h,quartz);
  for(const x of [.013,w-.148]){
    B(x,.204,h-.052,x+.137,d,h+.227,m);
    B(x-.013,.21,h+.213,x+.153,d,h+.265,pale);
  }
  B(.103,.032,h-.031,w-.079,.233,h+.057,pale);
  B(.119,d-.224,h-.039,w-.107,d,h+.235,cast);
  B(.087,d-.256,h+.216,w-.086,d,h+.283,pale);
  for(let j=0;j<11;j++){
    const x=1.138+j*1.219;
    B(x,.232,h-.024,x+.022,d-.246,h+.006,sill);
  }
  for(const [x,y]of [[3.409,21.921],[5.796,21.912],[9.831,21.974],[12.979,21.867],[5.834,18.976],[5.859,15.471],[8.642,3.923],[12.615,8.038],[4.817,8.087]]){
    const l=x-.614,r=x+.614,s=y-.572,t=y+.577;
    B(l,s,h,r,t,h+.203,pearl);B(l+.06,s+.054,h+.191,r-.064,t-.051,h+.236,lead);
    for(const p of pair){
      const a=v(l+.073,y,h+.477),b=v(l+.073,y+p*.483,h+.228),dx=v(1.082,0,0);
      quad(a,b,b.add(dx),a.add(dx),high);
      for(let j=0;j<4;j++)rod(a.add(dx.scale(j/3)),b.add(dx.scale(j/3)),.018,pale,4);
    }
    rod(v(l+.061,y,h+.487),v(r-.061,y,h+.487),.033,tin,4);
  }
  for(const [x,y,k]of [[6.636,10.625,.344],[6.665,11.594,.398],[8.154,13.409,.391],
      [8.098,14.338,.351],[8.151,15.201,.348],[12.149,11.092,.417],[12.157,12.377,.422]]){
    serviceBox(x,y,h,k);
  }
  for(const [x,y]of [[1.02,16.302],[1.016,21.924],[12.932,19.916],[10.281,17.436],[7.783,16.139]]){
    bar(x,y,h,.451,.116,tap,8);
    bar(x,y,h+.427,.169,.261,zinc,10,.118);
  }
  // Square curb and offset dogleg observed on the light membrane.
  B(4.644,3.012,h,7.376,5.812,h+.123,tar);
  B(4.747,3.089,h+.114,7.271,5.717,h+.187,sill);
  for(const x of [4.644,7.279])B(x,3.024,h+.104,x+.097,5.782,h+.473,tin);
  B(4.644,5.709,h+.103,7.367,5.818,h+.474,metal);
  B(4.646,3.017,h+.109,7.362,3.112,h+.254,pale);
  B(.114,22.467,h,w-.114,d-.242,h+.071,tar);
  for(const [a,b]of [[[4.375,18.054],[6.539,20.391]],[[6.539,20.391],[6.539,23.987]],
        [[6.539,23.987],[2.831,23.987]],[[2.831,23.987],[2.831,25.811]]]){
    span(a,b,k=>{
      B(-.213,-.297,h+.086,k+.213,.297,h+.756,vent);
      for(let i=0;i<k;i+=.781)B(i,-.317,h+.081,i+.047,.317,h+.777,lead);
    });
  }
  B(2.322,25.282,h,3.424,26.371,h+.866,brown);
  B(2.266,25.227,h+.845,3.51,26.426,h+.94,pearl);
  for(const x of [2.611,3.142])bar(x,25.841,h+.913,.256,.177,tin,9);
}
export function north27Roof(no,w,d,h,m){
  if(no===394)membrane(w,d,h,m);
  else hips(w,d,h,m);
}
