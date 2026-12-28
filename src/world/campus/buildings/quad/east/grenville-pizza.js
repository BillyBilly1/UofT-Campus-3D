// 478 beside the clay-brick shop at 480. The older narrow restaurant
// has a full glass front, charcoal cabinet, a separate projecting
// black nameplate and individual metal chairs at the low counter.
import { B,M,v,X,Y,Z,face,quad,tri,rod,span,panel,group,glazing,emitter,ash,zinc,cream,iron,lead,oak } from '../../axis-north/fabric.js';
import { label } from '../../yonge-mid/finishes.js';
import { mounted } from './grenville-letters.js';
import { elevation } from './assembly.js';
import { pizza,leases } from './grenville-site.js';
const red=new M(0xd42c38,1.215),blue=new M(0x1d5a84,.403),pale=new M(0xc3beb4,.421);
const luminous=new M(0xf6faf7,1.472),warm=new M(0xffdfae,1.362),steel=new M(0xa3a59d,.461);
const black=new M(0x242529,.441),post=new M(0x39393d,.451),coat=new M(0x434344,.424);
const stone=new M(0xb6a28c,.0216),tile=new M(0x786b61,.0216),wood=new M(0xae8556,.0218);
const board=new M(0xb99267,.0218),wall=new M(0xa77f58,.0218),slate=new M(0x37383a,.0219);
const glass=glazing(-8),white=new M(0xd7cdbb,.421),pearl=new M(0xceb1a0,.0214);
const sauce=new M(0x9b4239,.409),gold=new M(0xf2b65e,.466);
function lozenge(x,y,z,k){
  const loc=(u,r,d)=>v(x+k*(u*.741-r*.672),y+d,z+k*(u*.672+r*.741));
  for(const [a,b,h,d,m]of [[-.621,.623,.329,0,white],[-.592,-.016,.286,-.026,blue],[.016,.592,.286,-.026,red]]){
    const p=loc(a,-h,d),q=loc(b,-h,d),r=loc(b,h,d),t=loc(a,h,d);
    quad(p,q,r,t,m);
    for(const [p0,p1]of [[p,q],[q,r],[r,t],[t,p]])quad(p0,p0.add(Y.scale(.063)),p1.add(Y.scale(.063)),p1,post);
  }
  for(const [u,r]of [[-.437,-.121],[-.174,.127],[.311,0]])
    rod(loc(u,r,-.026),loc(u,r,-.052),.091*k,luminous,11);
}
function seat(fine){
  B(-.202,-.201,.431,.21,.197,.494,post);
  for(const x of [-.176,.18]){
    for(const y of [-.147,.127])rod(v(x*1.061,y*1.162,.016),v(x,y,.468),.017,steel,5);
    rod(v(x,.149,.391),v(x,.219,.861),.019,steel,6);
  }
  B(-.179,.139,.676,.182,.204,.86,pale);
  if(fine){
    for(const y of [-.172,.142])rod(v(-.171,y,.189),v(.174,y,.189),.012,steel,6);
    for(let j=0;j<5;j++)B(-.125,.128,.696+j*.029,.122,.163,.712+j*.029,post);
  }
}
function oven(){
  B(.145,10.364,.218,2.093,12.129,2.294,steel);
  for(let j=0;j<3;j++){
    const z=.417+j*.612;
    B(.243,10.253,z,2.016,10.461,z+.474,pale);
    B(.302,10.231,z+.041,1.736,10.361,z+.307,black);
    B(.341,10.211,z+.081,1.697,10.266,z+.272,slate);
    B(.247,10.146,z+.359,1.712,10.367,z+.393,post);
    for(const x of [1.825,1.921])rod(v(x,10.221,z+.23),v(x,10.166,z+.23),.042,red,8);
  }
  B(.117,10.157,2.379,2.18,12.141,2.742,post);
  for(let j=0;j<10;j++){
    const x=.232+.184*j;
    B(x,10.138,2.427,x+.084,10.171,2.684,steel);
  }
  B(.863,11.109,2.684,1.378,11.919,3.489,steel);
}
function casework(w){
  B(2.364,7.026,.231,w-.073,8.279,1.101,blue);
  B(2.286,6.886,1.052,w-.023,8.384,1.202,pale);
  B(2.343,6.987,.227,w-.078,7.051,.388,post);
  for(const x of [2.842,4.719]){
    B(x,7.631,1.194,x+.416,8.09,1.423,post);
    B(x-.076,7.557,1.381,x+.612,7.714,1.796,black);
    B(x-.034,7.541,1.429,x+.56,7.577,1.759,blue);
    lozenge(x+.308,7.524,1.592,.227);
  }
  for(const a of [2.543,3.637,4.742]){
    B(a,10.187,.182,a+1.027,11.718,2.717,post);
    B(a+.054,10.156,.223,a+.983,10.258,2.657,steel);
    B(a+.093,10.074,.98,a+.139,10.267,1.871,black);
    B(a+.082,10.124,2.361,a+.941,10.251,2.624,blue);
  }
  for(const [j,title]of ['PIZZA','SIDES','DRINKS'].entries()){
    const x=2.471+j*1.117;
    rod(v(x+.566,8.257,2.847),v(x+.566,8.257,3.438),.018,black,5);
    B(x,8.177,2.212,x+1.042,8.284,2.991,black);
    B(x+.046,8.147,2.261,x+.998,8.231,2.948,white);
    B(x+.059,8.117,2.743,x+.986,8.202,2.931,j===1?sauce:blue);
    label(title,x+.526,8.096,2.781,.697,.11,luminous);
    for(let i=0;i<5;i++){
      const z=2.315+i*.076;
      B(x+.177,8.129,z,x+.584,8.179,z+.025,coat);
      B(x+.68,8.122,z,x+.924,8.179,z+.026,sauce);
    }
  }
  B(.247,3.418,.227,.912,7.976,1.042,white);
  for(let j=0;j<6;j++){
    const z=1.036+j*.108;
    B(.261,3.679,z,1.114,4.533,z+.097,pearl);
    B(.298,3.662,z+.047,1.119,3.779,z+.081,j%2?red:blue);
  }
  B(.221,5.136,1.229,.322,7.944,2.964,blue);
}
function takeout(w,fit){
  const [l,r,d]=leases.domino;
  B(.047,.028,.138,w-.022,12.647,.224,tile);
  B(.059,.038,3.221,w,12.497,3.416,black);
  B(.024,.081,.124,.139,12.63,4.853,slate);
  B(w-.229,.043,.13,w-.044,12.692,4.757,wall);
  B(.122,12.183,.188,w,12.599,3.346,pale);
  for(let k=0;k<12;k++){
    const y=.396+k*.856;
    B(w-.278,y,.631,w-.21,y+.021,2.895,oak);
    B(.127,y,.215,w-.223,y+.012,.231,pale);
    if(k<7){
      B(w-.266,y,1.298,w-.211,y+.773,1.566,black);
      B(w-.273,y+.041,1.347,w-.241,y+.659,1.459,metal);
    }
  }
  for(const x of [.807,2.151,3.368,4.691,5.271])for(let j=0;j<5;j++){
    const y=.671+j*1.694;
    rod(v(x,y,3.123),v(x,y,3.241),.069,post,9);
    rod(v(x,y,3.107),v(x,y,3.134),.057,luminous,9);
  }
  for(const y of [.844,3.711,7.939])emitter(v(3.226,y,2.814),3.877,37,0xffdbad,2);
  casework(w);oven();
  B(1.903,.274,.908,w-.238,.891,.992,wood);
  B(1.938,.467,.233,1.993,.81,.953,post);
  B(w-.432,.454,.212,w-.29,.79,.932,post);
  for(const x of [2.397,3.38,4.367,5.29])fit(seat,x,1.106,.221,1,1,41);
  for(const x of [.119,l,r,2.524,3.711,4.731,w-.139]){
    B(x-.036,-.036,.233,x+.038,.157,3.29,coat);
    B(x-.019,-.042,.266,x+.017,.098,3.317,black);
  }
  B(-.026,-.049,.157,.219,.22,4.943,post);
  B(w-.144,-.066,.147,w+.041,.226,5.071,black);
  B(.116,.011,.243,l,.126,3.21,post);
  B(r,.025,.122,w-.122,.246,.541,post);
  B(r,-.019,.458,w-.117,.131,.546,black);
  for(const [x,a]of [[r,2.512],[2.544,3.707],[3.729,4.731],[4.757,w-.14]]){
    panel(x,a,.044,.54,3.289,glass);
  }
  B(l,.036,.191,r,d+.141,.227,post);
  for(const x of [l,r])B(x-.037,.023,.214,x+.04,d+.069,2.446,coat);
  B(l,-.023,2.339,r,d+.162,2.47,black);
  B(l,d-.067,.211,r,d+.046,.352,post);
  panel(l,r,d,.281,2.398,glass);
  panel(l,r,.079,2.444,3.277,glass);
  label('478',(l+r)/2,.046,2.681,.452,.182,luminous);
  rod(v(r-.143,d-.168,.781),v(r-.143,d-.17,1.531),.022,steel,7);
  for(const z of [.817,1.509])rod(v(r-.144,d-.136,z),v(r-.144,d+.023,z),.019,zinc,6);
  B(.824,d-.097,1.448,1.239,d+.029,1.901,blue);
  label('OPEN',1.018,d-.102,1.673,.336,.093,luminous);
  B(2.726,.199,1.746,3.486,.237,2.125,black);
  label('OPEN',3.109,.178,1.831,.511,.171,red);
  B(1.861,.113,1.238,2.298,.158,2.417,blue);
  lozenge(2.076,.081,2.123,.306);
  for(const h of [1.412,1.496,1.596])B(1.926,.089,h,2.21,.146,h+.023,luminous);
  B(3.881,.154,1.208,4.523,.29,1.954,pale);
  rod(v(4.201,.119,1.562),v(4.201,.088,1.56),.244,gold,16);
  for(let j=0;j<7;j++){
    const q=j*Math.PI/3.5;
    rod(v(4.201+.147*Math.sin(q),.086,1.56+.147*Math.cos(q)),
      v(4.201+.147*Math.sin(q),.069,1.56+.147*Math.cos(q)),.041,sauce,8);
  }
  B(-.008,-.107,3.239,w+.007,.438,5.018,coat);
  B(-.028,-.203,4.927,w+.034,.433,5.074,black);
  B(-.019,-.178,3.28,w+.043,.211,3.394,post);
  for(const x of [.293,2.094,4.002,w-.136])B(x,-.114,3.358,x+.019,.019,4.992,steel);
  B(.473,-.212,3.594,w-.406,-.019,4.647,black);
  lozenge(1.091,-.233,4.119,.849);
  mounted("Domino's",3.579,-.279,3.892,3.411,.553,luminous,.151,.462,.078,coat);
}
const metal=new M(0x67635b,.442);
export function grenvillePizza(){
  group('达美乐窄铺和外卖柜台 · Domino’s at 478 Yonge');
  elevation(...pizza,takeout);
}
