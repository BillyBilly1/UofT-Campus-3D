// Lee's Palace, centre takeout window. Use the signage on the street
// photographed by Zabardast, rather than a second shop for the kitchen
// name still recorded by DineSafe. Keep the two venue entrances intact.
// https://zabardast.ca/wp-content/themes/zabardast/assets/images/locations/location-toronto.webp
import {B,v,Y,place,rod,panel,glazing,emitter,pair,zinc,brass,oak,cream} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {colour,bar,disc,loop,globe,frame,bone,ebony,metal,lemon,leaf} from './shop-millwork.js';
import {bottle,register,plant} from './shop-room.js';

const red=colour(0xe82348,1.234),yellow=colour(0xffde25,1.573),white=colour(0xe7f8ff,1.728);
const cyan=colour(0x45d5ff,1.88),pink=colour(0xff4496,1.847),mustard=colour(0xe7b04b,.0214);
const steel=colour(0xbcbcb9,.469),copper=colour(0xbc7141,.411),saffron=colour(0xee9c2b),clove=colour(0x773819);
function nameplate(x,y,z){
  B(x-.696,y,z-.296,x+.696,y+.127,z+.296,metal);
  panel(x-.671,x+.671,y-.011,z-.271,z+.274,red);
  type('ZABARDAST',x,y-.04,z+.101,1.186,.193,white,1,.029);
  panel(x-.511,x+.507,y-.017,z-.209,z-.016,yellow);
  type('BIRYANIS',x,y-.032,z-.112,.909,.135,ebony,0,.015);
}
function roundSign(){
  const x=9.713,y=-.869,z=3.069;
  B(x-.093,-.199,2.774,x+.091,.064,3.592,ebony);
  for(const h of [z-.174,z+.174]){
    B(x-.033,-.531,h-.025,x+.033,-.173,h+.024,metal);
    for(const d of pair)disc(x+.046*d,-.208,h,.014,zinc,6);
  }
  // Curved top suspension and black folded rim.
  const path=t=>v(x,-.189-.678*t,z+.367+.221*Math.sin(t*Math.PI));
  for(let i=0;i<10;i++)rod(path(i/10),path((i+1)/10),.021,ebony,6);
  rod(v(x-.073,y,z),v(x+.073,y,z),.464,metal,40);
  for(const d of pair)place(v(x+d*.073,y,z),Y.scale(d),()=>{
    disc(0,-.004,0,.441,red,40);
    loop(0,-.011,0,.454,.021,ebony,40);
    panel(-.388,.388,-.015,-.015,.166,yellow);
    type('ZABARDAST',0,-.034,.076,.722,.134,ebony,1,.019);
    type('BIRYANIS',0,-.032,-.149,.637,.098,white,0,.024);
  });
}
function openSign(){
  const x=6.361,y=.473,z=2.352;
  for(const u of [x-.247,x+.247])bar(u,y,z+.146,.575,.006,metal,4);
  // The cool outline wraps around the hot pink tubes inside the centre light.
  for(const d of pair){
    rod(v(x-.243,y,z+d*.146),v(x+.243,y,z+d*.146),.013,cyan,6);
    const at=i=>v(x+d*(.243+.146*Math.sin(Math.PI*i/10)),y,z+.146*Math.cos(Math.PI*i/10));
    for(let i=0;i<10;i++)rod(at(i),at(i+1),.013,cyan,6);
  }
  type('OPEN',x,y-.026,z,.587,.167,pink,1,.014,pink,.148);
}
function handi(x,y,z,covered){
  bar(x,y,z,.039,.209,metal,15);
  bar(x,y,z+.038,.119,.204,copper,15,.243);
  bar(x,y,z+.157,.106,.243,copper,15,.194);
  bar(x,y,z+.256,.024,.223,brass,16);
  for(const d of pair){
    loop(x+d*.229,y-.016,z+.199,.069,.012,brass,11,.571);
    rod(v(x+d*.226,y,z+.208),v(x+d*.265,y,z+.173),.012,steel,6);
  }
  if(covered){
    bar(x,y,z+.278,.057,.214,steel,15,.052);
    bar(x,y,z+.335,.036,.034,ebony,9);
    return;
  }
  globe(x,y,z+.277,.207,saffron,12,.359);
  for(let i=0;i<20;i++){
    const a=i*2.399,d=.038*Math.sqrt(i);
    globe(x+Math.cos(a)*d,y+Math.sin(a)*d,z+.342-d*.198,.026,[clove,bone,lemon,leaf,saffron][i%5],5,.717);
  }
}
function interior(){
  const a=4.21,b=9.738,t=6.372;
  B(a,.061,.104,b,t,.185,cream);
  B(a,.149,3.061,b,t,3.14,bone);
  for(const q of [a,b-.092]){
    B(q,.083,.184,q+.059,t,3.063,mustard);
    B(q-.014,.089,.184,q+.075,t,.264,metal);
    B(q-.019,.104,.872,q+.083,t,.929,oak);
  }
  B(a,t,.182,b,t+.114,3.071,mustard);
  for(let h=.249;h<3;h+=.206)B(a+.071,t-.012,h,b-.099,t,h+.007,cream);
  // Street-facing bar and three pedestal seats behind it.
  B(4.424,.445,1.061,8.279,.944,1.142,oak);
  B(4.413,.408,1.111,8.282,.484,1.148,steel);
  for(const x of [5.068,6.345,7.639]){
    bar(x,1.236,.186,.043,.201,metal,10);
    bar(x,1.236,.219,.629,.044,zinc,7);
    bar(x,1.236,.85,.072,.204,oak,13);
    for(const d of pair)bar(x+.151*d,1.35,.883,.274,.013,metal,5);
    B(x-.168,1.336,1.103,x+.168,1.376,1.219,metal);
  }
  plant(7.946,.642,1.146,.571,ebony);
  // Yellow back wall, collection desk and a brass serving rail.
  B(4.401,3.109,.184,8.891,3.927,1.132,oak);
  B(4.369,3.029,1.119,8.934,3.957,1.198,steel);
  for(let x=4.491;x<8.854;x+=.177)B(x,3.059,.266,x+.045,3.117,1.111,brass);
  register(8.266,3.247,1.198);
  for(let i=0;i<4;i++)handi(4.951+i*.748,3.439,1.198,i===1||i===3);
  panel(4.493,7.796,3.128,1.228,1.695,glazing(-7));
  for(const q of [4.495,7.796])bar(q,3.141,1.197,.531,.023,brass);
  B(4.472,3.122,1.684,7.821,3.174,1.719,brass);
  B(4.471,5.529,.184,8.717,6.271,1.072,metal);
  B(4.428,5.461,1.082,8.781,6.297,1.148,steel);
  for(let j=0;j<8;j++)bottle(7.175+.179*j,5.638,1.148,.235,j%2?clove:saffron);
  for(const t of [1.384,1.584])B(4.493,5.779,t,6.924,6.217,t+.041,steel);
  for(let j=0;j<7;j++)for(let i=0;i<(j%3)+1;i++)bar(4.717+.317*j,5.916,1.633+i*.036,.04,.114,bone,9,.139);
  for(let i=0;i<3;i++){
    const x=5.203+i*1.451;
    B(x-.698,4.973,2.041,x+.696,5.092,2.822,ebony);
    for(const d of pair)bar(x+.377*d,5.046,2.801,.266,.014,metal,5);
    panel(x-.66,x+.657,4.958,2.079,2.789,i===1?red:white);
    type(['BIRYANI','ZABARDAST','CURRY'][i],x,4.946,2.667,.952,.119,i===1?white:ebony,0,0);
    for(let j=0;j<3;j++){
      const u=x+(j-1)*.408;
      disc(u,4.932,2.386,.18,i===1?yellow:clove,14,.79);
      for(let k=0;k<7;k++)disc(u+.086*Math.sin(1.788*k),4.926,2.38+.082*Math.cos(1.788*k),.043,[saffron,bone,leaf,clove][(j+i+k)%4],7);
      panel(u-.124,u+.097,4.917,2.142,2.168,i===1?white:ebony);
    }
  }
  for(const y of [.879,2.773,4.254]){
    B(a+.263,y-.066,2.997,b-.274,y+.066,3.065,zinc);
    B(a+.304,y-.047,2.978,b-.333,y+.047,3.013,white);
  }
  emitter(v(6.56,1.471,2.344),4.277,7.913,0xf1f6ff,2);
}
export function zabardast(){
  interior();
  nameplate(9.029,.059,2.77);
  roundSign();
  openSign();
  B(4.416,.012,3.036,9.78,.227,3.173,metal);
  B(4.375,-.141,1.03,8.365,.407,1.074,steel);
  frame(8.493,9.543,.16,1.372,2.134,.012,metal,.042);
  panel(8.512,9.511,.181,1.396,2.106,bone);
  type('MENU',9.012,.158,2.009,.386,.068,ebony,1,0);
  for(let j=0;j<7;j++){
    const z=1.478+j*.063;
    panel(8.602,9.238-(j%2)*.086,.154,z,z+.013,metal);
    panel(9.298,9.404,.154,z,z+.014,red);
  }
}
