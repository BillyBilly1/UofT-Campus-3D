// 486 and 494 share a kitchen and the sign design. Their doors, room
// arrangements and the two projecting shop windows differ. The display
// above the north shop was still present in the opening-day exterior.
import { B,M,v,X,Y,Z,tri,quad,rod,panel,span,group,glazing,iron,ash,lead,cream,zinc,oak,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { marugame,twoDoors } from './immix-site.js';
const black=new M(0x252630,.406),post=new M(0x35353e,.428),felt=new M(0x29292c,.0218);
const dark=new M(0x15191f,.421),steel=new M(0x797975,.446),rim=new M(0x464950,.413);
const curtain=new M(0x79654e,.0218),pale=new M(0xb9aca1,.0216),paint=new M(0xd4c9b4,.0214);
const floor=new M(0x9c724f,.0218),cedar=new M(0xbf8759,.0218),table=new M(0xa97446,.0218);
const field=new M(0xb72d26,.412),stamp=new M(0xdc2c2b,1.135),lightbox=new M(0xfff8ee,1.526);
const backlit=new M(0xffebb8,1.351),white=new M(0xf2edd8,.436),chalk=new M(0xd9d3c4,.0214);
const pearl=new M(0xe5ded2,.471),sauce=new M(0x702f27,.434),bamboo=new M(0xd5ab75,.0218);
const clear=glazing(-8),glass=glazing(-7),acrylic=new M(0xadbdbf,-7);
const gold=new M(0xb49058,.45),scarlet=new M(0xa52926,.341),dove=new M(0x858588,.0218);
const mint=new M(0x389789,.417),grass=new M(0x699759,.418),vermillion=new M(0xc55345,.416);
const glyphs=[
  // 丸
  [[1,3,7,3,6,8,7,9,9,9,9,7],[4,1,4,4,3,7,1,9],[2,4,6,8]],
  // 亀
  [[4,0,2,2],[3,1,7,1,6,3],[2,3,8,3,8,7,2,7,2,3],[2,5,8,5],[5,3,5,8,6,9,9,9,9,7]],
  // 製
  [[2,0,1,2],[2,1,5,1],[0,2,6,2],[1,5,1,3,5,3,5,5],[3,0,3,5],[7,1,7,4],[9,0,9,5,8,5],
   [0,6,10,6],[5,5,5,6,3,7,0,8],[3,7,3,9,5,8],[5,6,7,8,10,9],[7,8,9,7]],
  // 麺
  [[0,1,4,1],[1,2,4,2],[0,4,4,4],[2,0,2,4,0,7],[1,5,4,5,3,7,0,9],[1,6,2,8,4,9],
   [5,1,10,1],[8,1,7,3],[5,3,10,3,10,9,5,9,5,3],[7,3,7,9],[8.5,3,8.5,9],[7,5,8.5,5],[7,7,8.5,7]],
];
function glyph(n,x,y,z,s,m){
  for(const line of glyphs[n])for(let i=2;i<line.length;i+=2){
    const p=j=>[x+(line[j]-5)*s,z+(5-line[j+1])*s];
    const [a,b]=p(i-2),[c,d]=p(i),t=Math.hypot(c-a,d-b),r=n<2?.484*s:.319*s;
    const k=(d-b)*r/t,j=(a-c)*r/t;
    quad(v(a+k+j*.5,y,b+j-k*.5),v(c+k-j*.5,y,d+j+k*.5),
      v(c-k-j*.5,y,d-j+k*.5),v(a-k+j*.5,y,b-j-k*.5),m);
  }
}
function marugameSeal(fine){
  B(-.337,-.073,-.326,.328,.051,.334,field);
  B(-.319,-.089,-.318,.316,-.038,.327,stamp);
  if(!fine)return;
  for(let j=0;j<4;j++)glyph(j,j%2?.145:-.147,-.097,j<2?.144:-.148,.0262,lightbox);
}
function sign(fit,c){
  const x=c-2.153,z=3.901;
  fit(marugameSeal,x,-.229,z,1,1,65);
  // Individual channel letters and their shadow lines.
  for(const [d,m]of [[-.237,rim],[-.267,lightbox]]){
    label('MARUGAME UDON',c+.448,d,4.043,4.161,.344,m);
    label('JAPANESE NOODLES',c-.283,d,3.716,2.642,.168,m);
    label('TEMPURA',c+1.952,d,3.716,1.149,.168,m);
  }
  const p=(x,z)=>v(c+x,-.268,3.713+z);
  const path=[[1.291,-.079],[1.178,.016],[1.169,.053],[1.201,.084],[1.25,.064],[1.255,.032],
    [1.164,-.026],[1.17,-.063],[1.197,-.073],[1.242,-.059],[1.294,.011]];
  for(let i=1;i<path.length;i++)rod(p(...path[i-1]),p(...path[i]),.009,lightbox,4);
}
function chevron(x,y,z,w,h,m){
  const a=v(x,y,z),b=v(x+w*.461,y,z+h*.228),c=v(x+w*.461,y,z+h*.791),d=v(x,y,z+h);
  quad(a,b,c,d,m);
  quad(v(x+w,y,z),v(x+w*.526,y,z+h*.228),v(x+w*.526,y,z+h*.791),v(x+w,y,z+h),m);
}
function rent(p,r){
  const c=(p+r)/2;
  B(p+.22,-.567,4.837,r-.237,-.542,11.107,white);
  label('A NEW RENTAL COMMUNITY ON YONGE',c,-.578,10.716,4.619,.159,steel);
  label('NOW',p+1.86,-.583,9.829,2.318,.681,rim);
  label('RENTING',p+2.783,-.583,8.931,4.124,.664,rim);
  label('RENTIMMIX.CA',p+4.936,-.581,8.142,2.427,.226,black);
  label('647.952.0579',p+2.011,-.581,8.145,2.291,.223,black);
  B(p+.752,-.583,6.438,p+.921,-.56,7.468,vermillion);
  for(const x of [p+1.061,p+1.727])for(const h of [6.421,6.975])chevron(x,-.589,h,.586,.513,mint);
  B(p+2.477,-.582,6.43,p+2.649,-.555,7.461,vermillion);
  for(const t of [-1,1]){
    const x=p+3.022;
    const u=v(x+t*.242,-.593,6.429),m=v(x-t*.242,-.593,7.469);
    quad(u.sub(X.scale(.094)),u.add(X.scale(.094)),m.add(X.scale(.094)),m.sub(X.scale(.094)),grass);
  }
  label('QUADREAL',p+2.054,-.589,5.934,1.493,.168,rim);
  // Small apartment interior in the lower right of the printed sign.
  B(p+3.847,-.57,4.837,r-.251,-.541,7.649,paint);
  for(let i=0;i<4;i++){
    const x=p+3.939+.584*i;
    B(x,-.576,5.663,x+.519,-.567,7.499,i===2?pale:pearl);
    B(x,-.58,5.562,x+.037,-.568,7.452,dove);
  }
  B(p+4.199,-.583,5.277,r-.361,-.565,5.704,cream);
  B(p+4.137,-.582,5.016,r-.373,-.561,5.325,ash);
  B(p+4.672,-.587,5.331,r-.882,-.569,5.691,pale);
}
function upper(l,r,north){
  const h=11.453;
  B(l,-.647,4.422,r,.073,4.704,black);
  B(l,-.658,h-.216,r,.117,h,post);
  B(l,-.629,h-.266,r,.112,h-.159,rim);
  for(const [a,b]of [[l,l+.237],[r-.238,r]]){
    B(a,-.644,4.583,b,.206,11.299,post);
    B(a,-.659,4.623,b,-.59,11.31,black);
    for(const z of [6.61,8.269,9.956])B(a-.003,-.674,z,b+.002,-.53,z+.017,rim);
  }
  if(north){
    rent(l,r);
    B(l+.207,-.459,4.676,r-.226,.136,11.294,black);
    return;
  }
  B(l+.028,-.11,4.461,r-.047,6.82,4.671,soffit);
  B(l+.021,-.148,10.969,r-.021,6.884,11.106,paint);
  const columns=[l+.229,l+1.729,l+3.316,l+4.877,r-.248];
  for(let i=1;i<columns.length;i++){
    const a=columns[i-1],b=columns[i];
    panel(a,b,-.447,4.712,11.207,glass);
    B(a-.028,-.493,4.617,a+.021,-.383,11.237,black);
  }
  for(const z of [4.73,8.041,10.876])B(l+.211,-.481,z,r-.228,-.359,z+.068,black);
  B(l+.193,.107,4.679,l+.271,6.409,11.123,curtain);
  B(r-.28,.091,4.673,r-.183,6.387,11.116,wood);
  B(l+.099,6.271,4.461,r-.14,6.426,11.239,paint);
  for(const x of [l+1.236,l+3.184,l+5.417]){
    B(x-.027,.659,10.512,x+.046,.694,11.156,steel);
    B(x-.22,.591,10.478,x+.232,.729,10.599,backlit);
    B(x-.428,3.197,4.662,x+.415,3.753,5.417,cedar);
    B(x-.491,3.038,5.382,x+.458,3.877,5.467,chalk);
    rod(v(x,3.581,5.461),v(x,3.581,5.783),.097,steel,9);
    B(x-.258,3.484,5.738,x+.247,3.556,6.104,rim);
  }
  for(let j=0;j<7;j++){
    const y=.167+j*.817;
    B(l+.204,y,8.124,r-.232,y+.153,8.381,ash);
    B(l+.596,y-.009,8.067,r-1.046,y+.054,8.113,backlit);
  }
  emitter(v(l+2.791,1.644,9.72),4.412,53,0xffc680,2);
}
const wood=new M(0x805034,.0218),soffit=new M(0x6d6b68,.0214);
function entry(a,b,d,id){
  const x=(a+b)*.5,side=id==='486';
  B(a-.061,-.022,.143,a+.043,d+.127,3.319,black);
  B(b-.044,-.026,.141,b+.054,d+.121,3.313,black);
  B(a,-.041,2.343,b,d+.094,2.482,dark);
  B(a,.029,.126,b,d+.396,.246,rim);
  panel(a,b,d,2.473,3.281,side?glass:clear);
  label(id,x,-.053,2.837,.663,.247,lightbox);
  B(a+.051,d-.083,.214,b-.051,d+.04,.352,black);
  B(a+.048,d-.079,2.237,b-.042,d+.041,2.351,black);
  for(const s of [a+.089,b-.101])B(s-.049,d-.079,.231,s+.047,d+.043,2.376,dark);
  if(side){
    B(a+.127,d-.073,.334,b-.135,d+.074,2.261,post);
    B(x-.186,d-.099,1.466,x+.184,d-.059,1.88,chalk);
    label('EXIT',x,d-.11,1.723,.286,.092,dark);
    B(x-.148,d-.106,1.557,x+.144,d-.073,1.599,scarlet);
  }else{
    panel(a+.026,b-.023,d,.301,2.264,clear);
    B(x-.203,d-.132,1.475,x+.206,d-.086,1.917,white);
    label('OPEN',x,d-.142,1.787,.327,.088,scarlet);
    for(let j=0;j<4;j++){
      const t=1.538+j*.047;
      B(x-.136,d-.14,t,x+.133,d-.124,t+.011,black);
    }
  }
  const h=side?a+.168:b-.152;
  rod(v(h,d-.147,.628),v(h,d-.147,1.707),.026,side?rim:steel,7);
  for(const t of [.652,1.683])rod(v(h,d-.137,t),v(h,d+.016,t),.021,steel,6);
}
function shopFront(w,fit){
  const [a,b]=twoDoors.side,[c,d]=twoDoors.restaurant;
  entry(...twoDoors.side,'486');
  entry(...twoDoors.restaurant,'494');
  for(const [l,r,n]of [[.931,a,3],[b,7.744,1],[10.177,c,1],[d,16.992,3]]){
    B(l,.034,.139,r,.234,.438,pale);
    B(l,-.011,.426,r,.123,.481,dark);
    for(let j=0;j<n;j++){
      const x=l+(r-l)*j/n,s=l+(r-l)*(j+1)/n;
      panel(x,s,.046,.481,3.337,clear);
      B(x-.029,-.009,.411,x+.032,.159,3.353,black);
      B(s-.021,.018,.451,s+.039,.137,3.329,post);
    }
  }
  for(const [x,r]of [[0,.929],[7.732,10.191],[16.983,w]]){
    B(x,.013,.132,r,.457,12.441,black);
    const count=x===7.732?3:1;
    for(let i=0;i<count;i++){
      const l=x+(r-x)*i/count,u=x+(r-x)*(i+1)/count;
      B(l+.01,-.064,.148,u-.01,.107,12.413,post);
      for(const z of [.433,1.616,2.811,4.323,5.769,7.192,8.602,10.019,11.444])
        B(l+.004,-.072,z,u-.002,.036,z+.018,rim);
    }
  }
  for(const x of [.472,8.041,9.817,17.433]){
    B(x-.071,-.173,3.327,x+.078,.032,3.518,black);
    rod(v(x,-.169,3.232),v(x,-.169,3.522),.088,dark,11);
    rod(v(x,-.168,3.218),v(x,-.168,3.234),.079,lightbox,10);
    emitter(v(x,-.266,3.047),1.903,7.2,0xffd297,2);
  }
  for(const [l,r,n]of [[.923,7.762,false],[10.171,17.009,true]]){
    B(l,-.146,3.29,r,.251,4.573,dark);
    B(l,-.169,3.319,r,.131,3.389,post);
    for(let j=0;j<6;j++){
      const a=l+(r-l)*j/6;
      B(a,-.161,3.387,a+.02,.061,4.431,rim);
    }
    sign(fit,(l+r)*.5);
    upper(l,r,n);
  }
  B(-.036,-.136,11.442,w+.018,.231,12.409,post);
  B(-.047,-.172,12.398,w+.027,.361,12.475,black);
  for(let i=0;i<13;i++){
    const x=i*w/13;
    B(x,-.16,11.466,x+.022,.019,12.389,black);
  }
}
function benchPair(fine){
  B(-.332,-.394,.712,.332,.389,.777,cedar);
  B(-.087,-.09,.033,.091,.097,.724,black);
  B(-.231,-.259,.001,.233,.257,.042,post);
  for(const y of [-.641,.651]){
    B(-.199,y-.224,.388,.201,y+.226,.477,black);
    B(-.188,y-.212,.334,.191,y+.213,.398,table);
    for(const x of [-.17,.163])for(const s of [-.174,.172])
      B(x-.021,y+s-.022,.001,x+.024,y+s+.021,.366,table);
    if(fine){
      B(-.177,y-.168,.183,.181,y-.123,.211,wood);
      B(-.174,y+.131,.181,.178,y+.175,.209,wood);
      B(-.168,y-.209,.437,.168,y+.206,.489,felt);
    }
  }
  if(fine)for(const x of [-.217,-.116,.018,.133,.233])B(x,-.384,.775,x+.006,.388,.781,table);
}
function ribbon(fine){
  // Continuous sinusoidal diffuser suspended below three oak
  // beams. Geometry doubles as its own luminous diffuser at night.
  const p=i=>v(i,0,.251*Math.cos(i*Math.PI/1.519)-.166*Math.sin(i*Math.PI/1.519));
  const n=fine?61:27;
  for(let j=0;j<n;j++){
    const a=p(8.782*j/n),b=p(8.782*(j+1)/n);
    quad(a.sub(Y.scale(.029)),b.sub(Y.scale(.029)),b.add(Y.scale(.029)),a.add(Y.scale(.029)),lightbox);
    quad(a.sub(Z.scale(.026)),b.sub(Z.scale(.026)),b.add(Z.scale(.026)),a.add(Z.scale(.026)),lightbox);
  }
  if(fine)for(const x of [1.238,4.249,7.301])rod(p(x),v(x,0,.581),.008,steel,5);
}
function station(fine){
  B(-.412,-.262,0,.412,.287,.104,steel);
  B(-.392,-.246,.09,.378,.269,.162,dark);
  B(-.358,-.211,.131,.339,.233,.178,bamboo);
  for(const u of [-.212,0,.197]){
    if(fine)for(const t of [-.104,.11])
      rod(v(u-.059,t,.178),v(u+.057,t,.242),.043,gold,5);
  }
  if(!fine)return;
  for(const x of [-.404,.403])B(x-.012,-.241,.061,x+.012,-.219,.531,metal);
  panel(-.403,.404,-.217,.211,.529,acrylic);
  B(-.411,-.24,.527,.411,-.194,.557,steel);
}
const metal=new M(0xb1b4ae,.477);
function restaurant(w,fit){
  B(.064,.131,.137,w-.081,12.873,.233,floor);
  B(.129,.082,3.281,w-.143,12.926,3.617,black);
  B(.048,.064,.213,.317,12.392,3.418,scarlet);
  B(.186,12.087,.223,w-.119,12.437,3.342,paint);
  B(.295,12.032,2.288,w-.221,12.133,3.269,cedar);
  for(let i=0;i<31;i++){
    const y=.351+i*.377;
    B(.391,y,.227,w-.231,y+.011,.239,table);
  }
  for(const x of [2.169,4.786,8.432,11.843,14.676]){
    B(x-.026,.127,3.119,x+.026,11.919,3.302,post);
    for(let k=0;k<6;k++){
      const y=.612+k*1.735;
      rod(v(x,y,3.229),v(x,y,3.011),.054,black,7);
      rod(v(x,y,3.015),v(x,y,2.995),.044,backlit,7);
    }
  }
  for(const x of [7.64,15.417])B(x,5.027,.19,x+.591,5.681,3.401,post);
  for(const x of [1.137,9.314,15.593])for(const y of [1.138,3.637,6.593]){
    const k=x===1.137?2:3;
    for(let i=0;i<k;i++){
      const u=x+i*.713;
      if(!(u>15&&y>6))fit(benchPair,u,y,.233,1,1,34);
    }
  }
  for(const x of [4.041,4.786,12.886,13.64,14.393])for(const y of [1.289,3.719,6.437])
    fit(benchPair,x,y,.233,1,1,34);
  for(let i=0;i<14;i++)fit(ribbon,3.016,.639+i*.514,2.773,1,1,42);
  for(const x of [4.254,7.264,10.317])B(x-.058,.373,2.936,x+.073,7.614,3.057,cedar);
  // Hot line, noodle warmers and both banks of self-serve trays.
  B(1.143,8.876,.218,15.741,9.766,1.124,table);
  B(1.081,8.754,1.101,15.779,9.819,1.236,paint);
  for(const z of [.338,.561,.842,1.038])B(1.138,8.832,z,15.76,8.899,z+.031,cedar);
  for(const x of [2.061,2.958,3.837,4.789,8.832,9.719,10.608,11.507,12.399,13.312,14.216])
    fit(station,x,9.082,1.224,1,1,31);
  for(const x of [2.49,5.24,8.479,11.729,14.079]){
    rod(v(x,8.79,2.444),v(x,8.79,3.332),.012,black,5);
    B(x-.142,8.681,2.241,x+.137,8.908,2.559,backlit);
    B(x-.151,8.665,2.554,x+.148,8.917,2.587,post);
    B(x-.147,8.668,2.226,x+.149,8.917,2.261,black);
    B(x-1.151,11.607,1.831,x+1.143,11.713,2.416,post);
    B(x-1.097,11.588,1.878,x+1.111,11.721,2.369,white);
    for(let i=0;i<5;i++){
      const z=1.924+.078*i;
      B(x-.371,11.571,z,x+.943,11.6,z+.017,post);
    }
    rod(v(x-.744,11.561,2.123),v(x-.746,11.559,2.123),.167,sauce,15);
    B(x-.709,10.942,.208,x+.724,11.888,1.165,metal);
    B(x-.666,10.906,.353,x+.669,10.959,.986,steel);
    B(x-.211,11.079,1.166,x+.236,11.807,1.741,rim);
  }
  B(.14,5.099,.24,2.483,5.359,3.31,wood);
  B(1.063,5.051,.227,1.592,5.114,3.287,cedar);
  for(let k=0;k<4;k++)glyph(k,1.331,5.02,2.583-.439*k,.037,lightbox);
  B(.122,7.362,.217,1.051,10.958,1.028,table);
  B(.083,7.326,1.021,1.154,10.939,1.107,bamboo);
  for(let j=0;j<4;j++){
    const y=7.938+.668*j;
    rod(v(.819,y,1.099),v(.819,y,1.303),.074,sauce,10);
    rod(v(.819,y,1.261),v(.819,y,1.333),.048,field,9);
  }
  for(const x of [2.872,8.837,14.431]){
    emitter(v(x,2.413,2.593),4.393,29,0xffdfa9,1);
    emitter(v(x,7.297,2.487),3.814,27,0xffc684,1);
  }
}
export function immixUdon(){
  group('丸龟制面两间门面 · Marugame at 486 and 494 Yonge');
  elevation(...marugame,(w,fit)=>{
    restaurant(w,fit);
    shopFront(w,fit);
  });
  span(marugame[1],[1551.32,-221.25],w=>{
    B(0,.081,.261,w,.441,12.449,post);
    for(const z of [.244,3.238,4.5,11.433,12.392])B(0,-.041,z,w,.131,z+.058,rim);
    for(const x of [.091,.658,1.219])B(x,-.062,.239,x+.051,.123,12.397,black);
  });
}
