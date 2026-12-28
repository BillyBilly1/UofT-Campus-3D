// Thai Mart posting of the check-pattern aisle, freezer and
// long centre gondola. Goods are made as small shelf sections. The
// wire packet rails, cans and bottles switch to closed cases at distance.
import { B,M,v,X,Y,Z,span,panel,place,rod,face,glazing,group,zinc,iron,cream,ash,lead,emitter } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation } from './assembly.js';
import { cashier } from './bay-interiors.js';
import { thaiEast } from './thai-site.js';
const tile=new M(0xd1cbbb,.0216),blueTile=new M(0x606867,.0216),warmTile=new M(0xb7ac96,.0216);
const white=new M(0xe1ded3,.0212),black=new M(0x212525,.332),cool=new M(0x8e9a9b,.0214);
const chrome=new M(0x9a9e9b,.413),stainless=new M(0xc3c0b7,.448),warm=new M(0xffe5a9,1.214);
const daylight=new M(0xe3f2f6,1.24),paper=new M(0xd8c3a1,.328),ochre=new M(0xca8730,.315);
const wrap=new M(0xa03d31,.361),green=new M(0x637536,.371),sea=new M(0x217184,.382);
const bag=new M(0xd66c31,.371),yellow=new M(0xeaab37,.357),blue=new M(0x224a70,.384);
const brown=new M(0x86492f,.342),rose=new M(0xad3961,.391),plastic=new M(0x342f2c,.411);
const oak=new M(0x986a4c,.0218),mat=new M(0x36393b,.0212),glaze=glazing(-8);
function tray(fine){
  B(-.043,-.484,0,.048,.487,.379,paper);
  B(-.153,-.469,.06,.159,.469,.101,white);
  if(!fine){
    B(-.174,-.433,.087,.176,-.006,.301,wrap);
    B(-.147,.036,.081,.161,.446,.28,yellow);
    return;
  }
  for(const x of [-.166,.166]){
    B(x-.023,-.476,.057,x+.021,.472,.126,white);
    B(x-.029,-.409,.069,x+.028,-.234,.118,ochre);
    B(x-.027,.144,.068,x+.027,.333,.117,ochre);
  }
  for(const [a,b,h,m]of [[-.438,-.249,.31,wrap],[-.229,-.071,.346,brown],[-.051,.107,.291,yellow],
    [.121,.287,.333,green],[.301,.436,.329,bag]]){
    B(-.14,a,.099,.141,b,h,m);
    B(-.156,a+.019,.164,.155,b-.021,h-.061,paper);
    B(-.151,a-.004,h-.019,.15,b+.011,h+.026,m);
  }
}
function drinks(fine){
  B(-.433,-.123,-.021,.44,.153,.066,white);
  if(!fine){
    B(-.398,-.066,.064,.397,.131,.27,sea);
    return;
  }
  for(const [i,m]of [wrap,blue,blue,green,brown,yellow,rose].entries()){
    const x=-.344+i*.111;
    rod(v(x,.029,.056),v(x,.026,.219),.046,m,7);
    rod(v(x,.029,.204),v(x,.029,.261),.048,m,7,.021);
    rod(v(x,.029,.25),v(x,.029,.299),.023,white,6);
    B(x-.024,-.021,.11,x+.027,.006,.16,paper);
  }
}
function workLine(x,y,w){
  B(x,y,.287,x+.93,y+w,1.297,warmTile);
  B(x-.03,y-.033,1.246,x+.951,y+w+.022,1.367,white);
  for(let j=0;j<4;j++){
    const d=y+(j+.5)*w/4;
    B(x-.019,d-.038,.327,x+.031,d+.016,1.219,tile);
    B(x+.093,d-.22,1.338,x+.673,d+.082,1.424,chrome);
    B(x+.107,d-.191,1.42,x+.642,d+.044,1.451,brown);
    B(x+.129,d-.077,1.433,x+.53,d+.062,1.479,ochre);
  }
  for(const u of [x+.064,x+.751]){
    for(const d of [y+.076,y+w-.066])B(u,d,1.361,u+.039,d+.067,2.114,stainless);
  }
  B(x+.043,y-.057,2.049,x+.946,y+w+.056,2.156,chrome);
  B(x+.105,y+.081,2.023,x+.769,y+w-.106,2.059,warm);
  face(v(x+.073,y+.107,1.368),Y.scale(w-.189),Z.scale(.733),glaze);
}
function market(w,fit){
  B(2.54,.159,.121,7.687,15.531,.261,tile);
  B(.139,2.54,.122,2.623,15.539,.252,tile);
  B(7.439,3.529,.133,10.412,12.127,.254,cool);
  B(.237,15.417,.216,7.633,15.749,4.185,warmTile);
  B(.206,3.15,4.191,7.622,15.632,4.353,cool);
  B(2.491,.179,4.152,7.688,3.414,4.361,cool);
  B(7.361,3.482,.207,7.61,15.647,4.247,white);
  B(10.257,2.961,.179,10.671,12.294,4.262,warmTile);
  B(7.436,12.046,.241,10.592,12.419,4.187,white);
  B(6.326,11.991,.238,7.66,15.421,4.216,warmTile);
  B(3.451,12.381,.266,5.251,13.013,3.417,blue);
  for(const x of [3.673,4.721])B(x,12.344,.313,x+.237,12.552,3.114,oak);
  B(3.87,12.322,1.872,4.769,12.384,2.132,warm);
  label('EXIT',4.326,12.315,2.021,.624,.138,green);
  B(1.781,2.803,.258,3.87,3.613,.297,mat);
  for(const x of [2.418,2.915,5.064,5.526]){
    for(let j=0;j<16;j++){
      const y=3.796+j*.551;
      B(x,y,.244,x+.218,y+.313,.273,blueTile);
    }
  }
  B(3.298,4.242,.255,4.338,10.723,.776,chrome);
  B(3.176,4.147,.596,4.472,10.792,.809,white);
  for(const y of [4.758,5.743,6.722,7.702,8.679,9.657])
    for(const z of [.788,1.148,1.514])fit(tray,3.829,y,z,1.024,1,35);
  for(const x of [3.422,4.147]){
    for(const y of [4.382,6.557,8.124,10.729])B(x,y,.72,x+.033,y+.038,1.816,chrome);
  }
  for(const z of [.391,.758,1.18,1.621])fit(drinks,3.882,4.087,z,1.18,1,39);
  for(const [a,b]of [[3.349,4.292],[4.619,5.596]])B(a,3.74,.313,b,3.989,.653,black);
  for(let i=1;i<=6;i++)B(4.638,3.712,.348+i*.07,5.167,3.987,.379+i*.07,plastic);
  B(.537,5.571,.279,1.323,7.154,2.613,black);
  B(.6,8.761,.266,1.36,9.874,2.533,black);
  B(.644,11.843,.265,1.381,13.191,2.56,black);
  for(const [l,r]of [[5.719,7.066],[8.839,9.784],[11.971,13.073]]){
    B(1.233,l,.677,1.412,r,2.393,cool);
    for(const z of [.799,1.235,1.714,2.057]){
      B(1.367,l,z,1.531,r,z+.062,stainless);
      B(1.359,l+.044,z+.045,1.494,r-.109,z+.267,z>1.52?white:sea);
      B(1.481,l+.023,z+.137,1.536,r-.017,z+.192,daylight);
    }
    face(v(1.554,l,.469),Y.scale(r-l),Z.scale(1.953),glaze);
  }
  workLine(6.174,5.343,3.125);
  workLine(6.181,9.01,2.426);
  B(5.691,2.081,.216,7.334,3.107,1.267,oak);
  B(5.65,2.027,1.216,7.353,3.258,1.34,white);
  cashier(6.646,2.571,1.334);
  B(5.726,4.721,2.321,7.276,5.039,3.186,paper);
  label('HI HOI TOD',6.482,4.685,2.942,1.311,.16,brown);
  label('THE GLUAY',6.471,4.679,2.643,1.203,.128,green);
  for(const x of [1.542,3.883,6.198]){
    B(x-.04,3.438,3.981,x+.052,13.716,4.079,black);
    for(const y of [3.984,5.343,6.86,8.581,10.238,11.74]){
      rod(v(x,y,3.88),v(x,y,4.148),.017,black,6);
      rod(v(x,y,3.772),v(x,y,3.899),.073,white,8);
      rod(v(x,y,3.753),v(x,y,3.781),.056,daylight,8);
    }
  }
  for(const y of [2.046,5.332,9.698,13.728])B(2.493,y,4.031,7.516,y+.224,4.227,white);
  for(const [x,y]of [[3.414,1.587],[2.419,5.671],[6.084,6.227],[3.812,10.921]])
    emitter(v(x,y,3.242),4.969,43,0xfff0d9,2);
}
export function thaiMart(){
  group('泰式杂货店陈列与冷柜 · Thai Mart display aisle and cold cases');
  elevation(...thaiEast,market);
}
