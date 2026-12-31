// Queen 240 and the junction below the 242 stepped pediment. The
// roof almost touches the second string course of the adjoining shop.
import {B,M,v,beam,pi,Z,X,quad,span,text,fittedDoor,rodZ,rod,frame,panel,slab,tri,div} from './craft.js';
import * as k from './john-queen-kit.js';
import {sideGlazing} from './queen-joinery.js';
import {masonry} from './square-kit.js';
const ink=new M(0x302829,.391),showGlass=new M(0x4d6471,-7.412),pale=new M(0xaeb4b8,.0213),
 red=new M(0x8a3231,.319),orange=new M(0xc47d37,.367),lilac=new M(0xba566e,.306),
 cabbage=new M(0x97a253,.371),lime=new M(0x758f3e,.354),dark=new M(0x323135,.0213);
function bowl(){
 const paints=[k.maroon,k.wood,k.paper,k.pink,k.pink,k.paper,k.aged,lilac,k.green,lime,cabbage,orange,k.brick];
 const x=31.728,z=2.22;
 rod(v(x,.234,z),v(x,.187,z),.796,k.paper,31);
 rod(v(x,.19,z),v(x,.18,z),.74,ink,31);
 for(let j=0;j<7;j++){
   const n=6+j*4,r=.104*j;
   for(let i=0;i<n;i++){
     const t=2*pi*(i+j*.312)/n,u=x+r*Math.cos(t),h=z+r*Math.sin(t);
     const c=paints[(Math.floor(2*t)+j*.58)|0]||k.brick,d=.152+.015*Math.sin(7*t);
     rod(v(u,.182,h),v(u,d,h),.074+.019*Math.cos(31*t+j),c,6,.062+.018*Math.sin(8*t));
   }
 }
 text('BOWLS',x,.163,1.258,1.262,.187,k.frameWhite);
 text('BORING',x,.164,.948,1.159,.141,k.frameWhite);
}
function tenant(){
 k.apron(4);
 k.room(29.243,36.081,.353,7.71,.303,3.345,ink);
 B(29.172,.124,.075,29.295,7.883,4.143,dark);
 B(36.044,.163,.086,36.232,7.925,4.112,pale);
 B(29.205,.124,3.29,36.213,8.43,4.282,dark);
 B(30.665,.146,.049,36.106,7.762,.642,pale);
 B(30.649,.113,.606,36.122,.339,.666,k.silver);
 B(30.69,.188,.663,36.095,.281,.704,k.charcoal);
 for(let i=0;i<4;i++){
  const a=30.683+i*1.341;
  panel(a+.009,a+1.34,.252,.69,3.336,showGlass);
  B(a,.203,.649,a+.014,.268,3.328,k.lead);
 }
 fittedDoor(29.259,30.67,.687,.296,2.983,k.lead,showGlass,true);
 sideGlazing(29.257,30.694,.686,2.964,3.315,k.lead);
 span([30.684,.711],[30.688,.235],w=>sideGlazing(0,w,0,.657,3.321,k.lead));
 B(30.721,.343,.684,32.685,.389,3.302,ink);
 bowl();
 B(29.139,-.109,3.301,36.182,.354,3.396,k.wood);
 for(let i=0;i<5;i++){
  const x=29.19+i*1.399;
  B(x,-.113,3.363,x+1.396,.263,4.229,dark);
 }
 text('NAAN KABOB',33.564,-.143,3.975,4.366,.378,k.light);
 text('MODERN AFGHAN CUISINE',33.593,-.141,3.597,3.995,.139,k.pink);
 for(let x=29.429;x<36;x+=.743){
  B(x,-.073,3.272,x+.115,.101,3.309,k.coal);
  rodZ(x+.064,.011,3.265,3.28,.05,k.glow,9);
 }
 text('240',29.221,.108,2.697,.159,.086,k.paper);
 for(const x of [31.244,34.872]){
  B(x-.265,.128,.31,x+.265,.175,.542,k.charcoal);
  for(const u of [x-.111,x+.121])k.head(u,.213,.425,.077,k.aged);
 }
 for(const x of [33.372,34.01]){
   rodZ(x,.027,.126,.748,.03,k.zincTop,9);
   rod(v(x,.027,.71),v(x+.236,.027,.71),.029,k.lead,9);
   rodZ(x+.234,.027,.363,.742,.043,k.lead,9);
   k.head(x+.235,.067,.479,.117,k.lead);
   rod(v(x+.246,-.038,.652),v(x+.246,-.147,.652),.043,k.zincTop,8);
 }
 // Counter, wall tiles and suspended lights visible through the storefront.
 for(const y of [1.241,2.512,4.631,5.721]){
   B(30.778,y,3.221,35.589,y+.033,3.317,k.light);
   for(const u of [30.123,33.41,35.72])rodZ(u,y,3.268,3.334,.082,k.glow,9);
 }
 for(let x=29.282;x<35.94;x+=.302)B(x,7.523,.762,x+.295,7.647,2.77,x<32?k.cream:k.wood);
 B(31.056,4.772,.279,35.973,5.62,1.258,k.aged);
 B(31.009,4.644,1.232,36,5.703,1.349,k.paper);
 for(let i=0;i<7;i++)B(31.469+i*.59,4.79,1.336,31.92+i*.59,5.31,1.381,k.silver);
 for(const x of [32.946,34.338]){
   B(x,.729,.63,x+.861,1.192,.883,k.wood);
   B(x+.38,.85,.846,x+.473,1.066,1.173,k.coal);
   B(x-.006,.677,1.163,x+.89,1.283,1.222,k.tile);
 }
}
function pitched(){
 const e=29.19,r=36.239;
 B(e,3.092,4.253,r,15.263,9.924,k.umber);
 const rows=[[29.19,.115],[36.181,.108]];
 B(e,.125,4.167,r,3.146,10.102,dark);
 B(e,.058,4.272,r,.142,4.314,k.lead);
 for(let j=0;j<33;j++){
   const z=4.35+j*.169;
   B(e,.084,z,r,.169,z+.152,j%3?dark:k.dark);
 }
 // Main slope, gentler front slope, then a roof hidden by the shop sign.
 for(const [y,z,t,h]of [[.103,10.192,3.135,10.18],[3.135,12.146,7.74,13.09],[7.74,13.09,15.251,9.981]]){
   const a=v(e,y,z),b=v(r,y,z),c=v(r,t,h),d=v(e,t,h);
   quad(a,b,c,d,k.zincTop);
   quad(v(e,y,9.887),a,d,v(e,t,9.887),k.brick);
   quad(b,v(r,y,9.887),v(r,t,9.887),c,k.brick);
   for(let x=e+.029;x<r;x+=.517)beam(v(x,y,z),v(x,t,h),.03,.025,k.lead,X);
 }
 B(e,3.111,10.106,r,3.277,12.156,k.sheet);
 B(e,.027,10.063,r,.385,10.237,k.lead);
 B(e,7.699,13.037,r,7.799,13.124,k.silver);
 B(32.053,12.364,10.643,32.651,12.88,12.521,k.brick);
 B(32.015,12.326,12.486,32.703,12.922,12.596,k.paper);
 const outline=[[28.742,15.231],[36.368,15.232],[36.317,36.323],[35.41,36.346],
   [35.399,36.016],[30.644,35.985],[30.256,36.538],[29.474,36.542],[28.878,35.955]];
 slab(outline,.066,7.309,k.brick,k.sheet);
 B(26.298,21.56,.046,28.792,28.593,6.28,k.aged);
 B(26.267,21.549,6.238,28.773,28.686,6.371,k.zincTop);
 B(29.144,7.577,.043,36.201,15.296,4.362,k.umber);
 k.hvac(33.508,21.109,7.306,1.326,.954,.821);
 span([35.371,36.019],[30.673,35.988],w=>{
  B(.103,-.113,.118,w,-.006,.352,k.tile);
  B(.314,-.098,.317,1.307,.059,2.621,k.dark);
  frame(.305,1.31,-.141,.3,2.663,.052,.071,k.zincTop);
  k.head(1.134,-.072,1.184,.058,k.aged);
  B(.148,-.332,2.639,1.402,.067,2.711,k.lead);
  B(2.394,-.094,1.258,3.64,.067,2.56,k.coal);
  for(let i=0;i<9;i++)B(2.433,-.107,1.286+i*.132,3.594,-.04,1.349+i*.132,k.lead);
  k.service(4.419,-.093,.117,7.389);
 });
}
export function kabob(){
 k.section('240 / dark return, high ridge and stepped rear',()=>{tenant();pitched()});
}

