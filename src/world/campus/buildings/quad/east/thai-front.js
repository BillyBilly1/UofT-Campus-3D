// Thai Mart, photographed in October 2025. The south pier, paired
// small east windows and former stone door case are still in place.
// 2026 images put KHEM's counter at the north end next to no. 500.
import { M,B,v,X,Y,Z,rod,quad,tri,plate,face,span,panel,group,glazing,iron,lead,zinc,ash,cream,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { pediment } from './thai-crown.js';
import { thaiBlue as blue,thaiBase as base,thaiEdge as edge,thaiDeep as navy } from './boat-noodles.js';
import { thaiEast,thaiSouth,marketDoor,marketTile,cornerPier } from './thai-site.js';
const glaze=glazing(-8),ink=new M(0x1a2029,.366),black=new M(0x222322,.374),paper=new M(0xe0dfd6,.382);
const sign=new M(0xe6e3da,1.181),warm=new M(0xffdea1,1.27),creamBlue=new M(0x596782,.411);
const paint=new M(0x246582,.0216),stone=new M(0x967f6c,.0216),curb=new M(0xb3aa97,.0216);
const canvas=new M(0x624b3e,.0212),seam=new M(0x735542,.0212),soft=new M(0x947568,.0212);
const bar=new M(0x302623,.0218),burgundy=new M(0x873b32,.339),gold=new M(0xd9a334,.367);
const ivory=new M(0xd5cab5,.347),stainless=new M(0xbeb9b2,.419),tile=new M(0xd8d5c5,.0216);
const ochre=new M(0xbd5638,.0216),orange=new M(0xd36c49,.0216),peel=new M(0x9f432e,.0216);
const lemon=new M(0xe6b641,1.41),pale=new M(0xf4e39e,.398);
function pier(x,w=.416){
  B(x-w/2,-.131,.188,x+w/2,.321,3.956,base);
  B(x-w/2-.042,-.186,3.808,x+w/2+.041,.334,3.947,edge);
  B(x-w/2-.055,-.214,3.911,x+w/2+.052,.361,4.013,paint);
  B(x-w/2-.023,-.173,.162,x+w/2+.031,.346,.449,edge);
  B(x-w/2-.012,-.154,1.212,x+w/2+.011,.196,1.293,navy);
}
function awning(x,w){
  const a=x-w*.5,b=x+w*.5;
  const l=v(a,-.794,3.032),r=v(b,-.794,3.032),h=v(0,.743,.543);
  quad(l,r,r.add(h),l.add(h),canvas);
  quad(l.add(h),r.add(h),r,l,bar);
  B(a,-.815,2.949,b,-.763,3.061,canvas);
  B(a+.014,-.827,2.959,b-.009,-.809,2.98,seam);
  B(a,-.187,3.551,b,-.024,3.618,seam);
  for(const u of [l,r]){
    rod(u,u.add(h),.021,soft,5);
    rod(u,v(u.x,.009,3.046),.016,ink,5);
  }
}
function framedWindow(x,r,z,y,wet,card){
  const a=x-r,b=x+r;
  panel(a,b,.207,z,3.536,glaze);
  B(a-.133,y-.061,z-.101,b+.137,.278,z+.013,edge);
  B(a-.162,y-.12,z-.057,b+.16,.273,z+.019,paint);
  B(a-.108,y-.077,3.499,b+.109,.202,3.677,base);
  B(a-.141,y-.103,3.632,b+.132,.189,3.719,edge);
  for(const u of [a,b]){
    B(u-.079,y-.077,z-.043,u+.071,.246,3.69,blue);
    B(u-.061,.117,z-.003,u+.039,.218,3.601,ink);
    B(u-.019,y-.096,z-.016,u+.031,y+.003,3.617,paint);
  }
  B(a,.101,z,b,.203,z+.087,black);
  B(a,.095,2.867,b,.228,2.943,ink);
  B(a-.033,.114,3.435,b+.058,.224,3.536,black);
  awning(x,r*2+.091);
  if(wet){
    B(a+.136,.227,2.492,b-.126,.363,2.86,black);
    label('OPEN',x,.209,2.673,.613,.119,lemon);
    for(const h of [2.529,2.798])B(a+.187,.213,h,b-.191,.231,h+.018,lemon);
  }
  if(card===1){
    B(a+.081,.177,1.304,a+.489,.217,1.906,ivory);
    B(a+.118,.168,1.624,a+.443,.198,1.866,burgundy);
    B(a+.124,.169,1.419,a+.447,.199,1.534,gold);
  }else if(card===2){
    B(a+.104,.174,1.754,b-.066,.224,2.638,pale);
    label('KATI',x,.154,2.433,.438,.125,burgundy);
    label('ICE CREAM',x,.149,2.223,.771,.112,bar);
    for(const z of [1.823,1.939,2.042])B(a+.193,.146,z,b-.177,.171,z+.038,soft);
  }else if(card===3){
    B(b-.324,.174,1.523,b-.067,.237,2.288,burgundy);
    B(b-.309,.149,1.626,b-.123,.195,1.888,ivory);
    B(a+.062,.167,1.259,a+.467,.222,1.479,ivory);
  }
}
function southFront(w){
  let done=2.817;
  for(const [x,r,z,k]of [[4.519,.536,1.487,2],[7.491,.538,1.492,0],[10.551,.536,1.134,3],[14.092,.596,1.102,1]]){
    panel(done,x-r,.011,.197,4.043,blue);
    panel(x-r,x+r,.012,.196,z,base);
    panel(x-r,x+r,.014,3.519,4.019,blue);
    framedWindow(x,r,z,-.007,false,k);
    done=x+r;
  }
  panel(done,15.738,.013,.118,4.028,blue);
  B(.013,-.112,3.808,w+.049,.312,4.081,blue);
  B(.002,-.193,3.966,w+.071,.342,4.096,edge);
  B(.017,-.253,4.036,w+.072,.379,4.123,paint);
  B(2.813,-.059,1.313,9.754,.149,1.414,edge);
  B(11.379,-.063,1.305,13.37,.108,1.408,edge);
  B(2.77,-.046,.168,15.746,.183,.389,base);
  for(const u of [.216,2.878,6.126,8.911,12.236,15.614])pier(u);
  // Exposed service at the end of the south return and low hose bib
  // under the two broad display openings.
  B(14.976,-.087,.235,15.496,.046,1.292,navy);
  rod(v(15.347,-.139,.243),v(15.347,-.139,.946),.061,zinc,7);
  rod(v(14.906,-.141,.923),v(15.348,-.139,.923),.064,zinc,7);
  rod(v(14.919,-.192,.932),v(14.919,.049,.933),.141,lead,9);
  rod(v(14.922,-.223,.936),v(14.922,-.182,.93),.076,ash,9);
  rod(v(7.124,-.158,.264),v(7.124,-.158,.731),.072,iron,7);
  rod(v(7.04,-.152,.697),v(7.213,-.151,.694),.069,lead,7);
}
function khem(){
  const l=8.062,r=9.916,q=7.851,t=10.181;
  B(q,-.097,.147,t,.288,1.123,ochre);
  B(q,-.051,2.738,t,.347,3.362,ochre);
  B(q,-.114,1.091,l,.296,2.779,orange);
  B(r,-.118,1.028,t,.314,2.792,ochre);
  B(q-.081,-.166,.211,q+.066,.186,3.131,peel);
  B(t-.044,-.167,.189,t+.049,.166,3.147,peel);
  for(const x of [q+.052,t-.039])B(x-.036,-.201,.227,x+.037,-.081,3.216,orange);
  B(l-.013,-.132,1.086,r+.02,.322,1.197,ink);
  B(l-.029,-.144,2.608,r+.044,.326,2.772,ink);
  B(l-.033,-.159,2.625,r+.036,.227,2.701,black);
  for(const x of [l,8.932,r])B(x-.031,-.121,1.172,x+.037,.183,2.666,black);
  B(l-.038,-.336,1.084,8.986,.351,1.268,tile);
  B(l-.051,-.341,1.213,9.013,.327,1.283,whiteSheet);
  panel(8.973,r,.031,1.157,2.674,glaze);
  // A half-open counter, black track on right and side-facing blade.
  B(9.019,.061,2.066,9.807,.153,2.457,ink);
  label('OPEN',9.421,.051,2.283,.573,.149,warm);
  for(const z of [2.121,2.416])B(9.083,.051,z,9.742,.137,z+.023,lemon);
  B(9.383,.002,1.34,9.831,.073,1.938,paper);
  B(9.432,-.007,1.661,9.76,.023,1.879,ochre);
  for(const z of [1.414,1.471,1.531])B(9.461,-.008,z,9.716,.012,z+.011,bar);
  B(8.578,-.394,2.529,9.324,-.052,3.231,sign);
  label('KHEM',8.936,-.418,2.946,.589,.177,black);
  label('THAI PULLED TEA',8.945,-.415,2.695,.633,.051,ink);
  B(10.212,-.413,2.747,10.712,-.071,3.061,sign);
  label('KHEM',10.456,-.432,2.904,.408,.129,black);
  span([10.706,-.408],[10.708,-.079],w=>label('KHEM',w*.5,-.029,2.911,.303,.1,ink));
  for(const [x,z]of [[10.43,2.754],[10.603,3.046]])rod(v(x,-.042,z),v(x,-.296,z),.019,zinc,5);
  // Service room behind the hatch. Sealed glass behind the counter
  // keeps its small interior separate from the store at the street.
  B(7.413,.211,.146,10.699,3.513,.289,tile);
  B(7.434,.106,.313,7.725,3.627,3.947,paper);
  B(10.332,.111,.223,10.64,3.751,3.999,ochre);
  B(7.679,3.514,.219,10.537,3.669,3.958,paper);
  B(7.697,.072,3.312,10.478,3.763,3.413,ivory);
  B(7.819,2.687,.281,10.47,3.434,1.154,stainless);
  B(7.801,2.634,1.118,10.419,3.458,1.241,tile);
  for(const [x,r]of [[8.127,.166],[8.581,.189],[9.296,.246]]){
    rod(v(x,2.98,1.197),v(x,2.98,1.787),r,stainless,12);
    rod(v(x,2.98,1.73),v(x,2.98,1.824),r+.026,ink,11);
    rod(v(x,2.933,1.339),v(x,2.636,1.353),.042,black,7);
    B(x-.114,2.714,1.474,x+.126,2.853,1.647,x>9?gold:ochre);
  }
  B(8.045,.733,.449,9.851,1.112,.992,steel);
  B(8.08,.691,.991,9.822,1.124,1.099,ivory);
  B(8.141,.311,1.184,8.389,.46,1.401,stainless);
  B(8.045,.257,1.369,8.491,.43,1.559,cream);
  panel(l+.031,8.938,.65,1.228,2.662,glaze);
  B(7.972,1.271,3.221,9.991,1.387,3.343,warm);
  emitter(v(8.893,1.771,2.541),3.027,31,0xffdd9b,2);
}
const whiteSheet=new M(0xf0efea,.412),steel=new M(0x8e8982,.414);

function eastFront(w){
  let last=2.59;
  for(const [x,r,k]of [[3.893,.599,1],[5.581,.598,3]]){
    const a=x-r,b=x+r;
    panel(last,a,.009,.147,4.163,blue);
    panel(a,b,.009,.167,1.374,edge);
    panel(a,b,.009,3.527,4.101,blue);
    framedWindow(x,r,1.369,-.006,k===1,k);
    last=b;
  }
  panel(last,7.872,.012,.181,4.094,blue);
  panel(7.871,10.199,.009,3.187,4.071,blue);
  panel(10.171,w,.014,.174,4.081,edge);
  B(-.041,-.119,3.811,w+.052,.201,4.044,blue);
  B(-.083,-.193,3.956,w+.017,.213,4.108,edge);
  B(-.107,-.241,4.031,w+.044,.261,4.121,paint);
  B(2.596,-.056,1.223,7.838,.147,1.298,edge);
  B(2.589,-.056,.118,7.857,.118,.426,base);
  B(10.148,-.057,.115,w,.145,.441,base);
  pier(2.728,.329);pier(6.863,.384);pier(10.492,.337);
  // The original pedimented bank doorcase is filled with Khem's
  // new service counter. The outer blue pilasters survive.
  B(7.52,-.161,.16,7.897,.277,3.146,base);
  B(10.084,-.132,.161,10.349,.281,3.153,base);
  B(7.536,-.167,3.044,10.357,.249,3.287,blue);
  B(7.665,-.184,2.998,10.254,.261,3.106,navy);
  pediment(8.953,1.113,3.263,-.181,.426,blue,paint,navy);
  khem();
}
function logo(x,y,z){
  // The storefront symbol is a woven shopping bag, not a solid crest.
  function stroke(a,b,c,d,r=.008){
    rod(v(x+a,y,z+b),v(x+c,y,z+d),r,ink,5);
  }
  for(let i=0;i<5;i++){
    const h=.061*i;
    stroke(-.136,-.132+h,-.136+h,-.132);
    stroke(.129,-.125+h,.129-h,-.125);
    stroke(-.138,.142-h,-.138+h,.142);
    stroke(.134,.142-h,.134-h,.142);
  }
  for(const s of [-1,1]){
    stroke(s*.137,-.085,s*.145,.116);
    stroke(s*.051,.123,s*.051,.192);
    stroke(s*.051,.192,s*.031,.221);
    stroke(s*.031,.221,0,.231);
  }
  stroke(-.159,.118,.154,.118);
  stroke(-.118,-.119,.119,-.119);
}
function boxSign(a){
  const x=a+.417;
  B(a-.028,-.384,2.859,a+2.793,-.027,3.586,sign);
  B(a-.039,-.412,2.821,a+2.829,-.241,2.881,paper);
  B(a-.057,-.401,3.566,a+2.836,-.146,3.611,stainless);
  label('THAI MART',a+1.668,-.417,3.208,1.805,.247,black);
  logo(x,-.411,3.18);
}
function blade(x){
  B(x-.008,-.411,1.937,x+.513,-.272,2.859,sign);
  B(x-.019,-.429,1.914,x+.536,-.311,1.961,creamBlue);
  B(x-.139,-.361,2.761,x+.474,.056,2.811,lead);
  label('HI HOI TOD',x+.248,-.427,2.693,.471,.062,base);
  label('KATI',x+.25,-.436,2.432,.389,.086,burgundy);
  label('THE GLUAY',x+.251,-.431,2.135,.447,.056,ink);
  for(const [z,m]of [[2.55,burgundy],[2.258,paint],[2.029,gold]])
    B(x+.107,-.428,z,x+.42,-.389,z+.048,m);
}
function corner(){
  const [a,b,c,d]=marketDoor;
  const [p,q,r,s]=cornerPier;
  for(const [l,u]of [[p,q],[q,r],[r,s],[s,p]])span(l,u,w=>{
    B(-.019,.021,.164,w+.024,.199,3.936,edge);
    B(-.029,-.038,.158,w+.044,.153,.471,base);
    B(-.058,-.081,2.689,w+.074,.221,2.898,blue);
  });
  plate(marketTile,.279,curb);
  plate(marketTile,2.91,base,true);
  plate(marketTile,3.951,blue);
  for(const [l,u]of [[a,p],[r,d]])span(l,u,w=>{
    B(-.038,-.03,.121,w+.031,.079,.289,stone);
    B(-.04,-.046,.266,w+.044,.121,.302,curb);
    B(-.052,-.029,2.828,w+.063,.143,4.009,blue);
    B(-.018,-.083,3.556,w+.03,.132,3.743,edge);
    B(.271,-.027,2.83,w-.169,.171,2.893,ash);
  });
  for(const [l,u]of [[a,b],[c,d]])span(l,u,w=>{
    B(-.025,-.041,.213,w+.029,.128,2.941,navy);
    B(.058,-.071,.381,w-.023,.086,2.737,blue);
    for(const x of [.069,w-.067])B(x-.029,-.113,.283,x+.037,.14,2.893,black);
    B(.037,-.097,1.143,w-.081,-.052,2.507,ink);
    for(const x of [.179,w-.237])B(x-.036,-.127,1.263,x+.024,-.088,2.378,navy);
  });
  span(b,c,w=>{
    B(-.041,.014,.197,w+.044,.304,.31,lead);
    for(const x of [.02,w*.529,w-.012]){
      B(x-.05,-.027,.277,x+.044,.116,2.934,ink);
      B(x-.031,-.044,.301,x+.046,.117,2.841,stainless);
    }
    for(const z of [.32,2.467,2.84]){
      B(.001,-.043,z-.049,w-.005,.14,z+.062,stainless);
      B(.021,-.054,z-.051,w-.021,.041,z-.018,ink);
    }
    panel(.031,w*.52,.049,.332,2.851,glaze);
    panel(w*.538,w-.016,.044,.332,2.851,glaze);
    B(.111,-.077,1.322,w*.427,-.007,1.368,ink);
    B(w*.58,-.083,1.324,w-.084,.003,1.376,ink);
    rod(v(w*.44,-.11,.989),v(w*.44,-.11,1.611),.022,zinc,7);
    B(w*.702,-.037,1.556,w*.858,.015,1.783,paper);
    label('496',w*.5,-.066,2.691,.474,.117,cream);
    B(-.219,-.649,2.844,w+.221,.471,3.136,blue);
    rod(v(w*.488,-.381,2.819),v(w*.485,-.382,2.859),.107,sign,10);
  });
  span(...thaiSouth,w=>{
    boxSign(w-2.47);
    blade(w-2.981);
  });
  span(...thaiEast,w=>{
    boxSign(-.351);
    blade(2.579);
  });
}
export function thaiFront(){
  group('泰式杂货店与茶档 · Thai Mart and Khem counter at 496 Yonge');
  span(...thaiSouth,southFront);
  span(...thaiEast,eastFront);
  corner();
}
