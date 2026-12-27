// Diagrammed in docs/bloor-west-profile.md. +Y is into the shop.
import {B,v,Y,place,rod,tri,quad,panel,glazing,brass,oak,zinc,cream,lead,ash} from '../bloor/detail.js';
import {typeLine as type} from './shop-type.js';
import {millwork,colour,metal,ebony,bone,walnut,maple,lemon,wine,jade,luminous,cool,bar,disc,globe,loop,frame,leaf,olive} from './shop-millwork.js';
import {shell,register,counter,bottle,plant} from './shop-room.js';
import {fascia} from './shop-signs.js';
import {dining} from './shop-dining.js';
const white=colour(0xf4f3ef,.39),silver=colour(0xbabbb8,.478),pepper=colour(0x3c2825,.0218),
  honey=colour(0xffce84,1.32),ochre=colour(0xe79c29,.34),rose=colour(0xe39b92),lime=colour(0x9bbc45);

// 366. Shallow inverted chevrons on the suspended mesh ceiling, a yellow
// rear wall and independent stainless-steel rails in front of the prep line.
function famous(p){
  const {a,b,head:h,deep:d}=p;
  fascia(p);
  const sun=colour(0xedb925),steel=colour(0xc6c9c8,.543);
  panel(a+.09,b-.09,d-.015,.19,h,sun);
  B(a+.409,2.42,h-.138,b-.409,4.63,h-.096,lead);
  for(let x=a+.43;x<b-.417;x+=.072)B(x,2.42,h-.153,x+.018,4.63,h-.131,steel);
  for(let j=0;j<3;j++)for(const k of [-1,1]){
    const y=2.601+j*.654;
    rod(v(2.81,y,h-.199),v(2.81+k*2.073,y+.506,h-.199),.023,luminous,5);
  }
  const x0=a+.411,end=b-1.042;
  counter(x0,end,2.161,1.022,steel,silver,'plain');
  register(2.874,2.153,1.022);
  B(x0+.099,3.72,.193,end+.571,4.329,1.128,steel);
  B(x0+.101,3.728,1.128,end+.564,3.78,1.347,lead);
  for(let i=0;i<10;i++){
    const x=x0+.204+i*.496;
    B(x,3.801,1.134,x+.436,4.266,1.154,zinc);
    B(x+.023,3.825,1.155,x+.408,4.239,1.161,[leaf,ochre,rose,cream][i%4]);
  }
  for(const x of [1.056,3.29,5.451])bar(x,3.754,1.156,.554,.016,steel);
  B(.871,3.637,1.707,5.623,4.083,1.746,steel);
  B(3.778,5.386,2.08,b-.146,6.274,2.471,zinc);
  for(let i=0;i<15;i++)B(3.866+.147*i,5.361,2.115,3.963+.147*i,5.392,2.414,metal);
  for(const z of [1.162,1.652]){
    B(.231,5.766,z,3.179,6.411,z+.052,silver);
    for(let i=0;i<14;i++)bottle(.447+i*.183,5.932,z+.052,.261+i%3*.032,[wine,jade,walnut][i%3]);
  }
  for(let j=0;j<3;j++){
    const a=.416+j*1.717;
    B(a,3.208,2.044,a+1.704,3.283,2.643,j===1?sun:ebony);
    type(['BOXES','SIDES','DRINKS'][j],a+.851,3.197,2.548,.5,.089,j===1?metal:bone,1,.008);
    for(let k=0;k<5;k++){
      const x=a+.192+k*.33;
      disc(x,3.196,2.313,.107,[silver,cream,rose][k%3],9);
      disc(x,3.193,2.312,.081,[ochre,olive,walnut,wine][k%4],9);
      panel(x-.118,x+.118,3.192,2.119,2.149,j===1?ebony:cream);
    }
  }
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const x=.869+.202*i,z=1.022+.125*j;
    B(x,2.189,z,x+.169,2.344,z+.119,bone);
    panel(x+.023,x+.151,2.187,z+.024,z+.088,wine);
    B(x-.006,2.174,z+.109,x+.175,2.352,z+.127,ochre);
  }
}

function diningTable(x,y,t,w,stock,stool){
  B(x-w/2,y-.346,.877,x+w/2,y+.346,.941,stock);
  B(x-.203,y-.179,.185,x+.203,y+.179,.226,metal);
  bar(x,y,.222,.658,.048,metal);
  const u=x+t;
  B(u-.224,y-.206,.612,u+.216,y+.206,.662,stool);
  for(const i of [-1,1])for(const j of [-1,1])bar(u+.167*i,y+.142*j,.182,.43,.019,metal);
  B(u+Math.sign(t)*.188-.031,y-.213,.65,u+Math.sign(t)*.188+.031,y+.213,1.047,stool);
  bottle(x,y+.215,.941,.187,walnut);
  bar(x,y-.09,.941,.04,.103,bone,10,.124);
  bar(x,y-.09,.981,.022,.092,ochre,10);
}

// 378. The dark vertical screen is a deep ribbed divider with a splayed
// opening at the first booth. The wall lights sit inside the two recesses.
function lovely(p){
  const {b,head:h,deep:d}=p;
  fascia(p);
  const charcoal=colour(0x494846),wood=colour(0x75432d,.0218);
  for(const x of [.127,b-.189]){
    for(let i=0;i<39;i++)B(x,1.651+i*.118,.191,x+.058,1.702+i*.118,h,wood);
  }
  for(let i=0;i<11;i++){
    const x=.174+i*.11;
    B(x,1.863,.197,x+.051,2.014,h,wood);
    B(x,1.845,h-.201-i*i*.006,x+.114,2.012,h-.099,wood);
  }
  for(let j=0;j<3;j++){
    const x=.742+1.212*j;
    diningTable(x,.96,.413,.755,walnut,ebony);
    disc(x,.108,.923,.389,[wine,ochre,wine][j],16,.818);
    disc(x,.103,.924,.284,cream,13,.753);
    for(let k=0;k<6;k++)disc(x+.167*Math.cos(k*2),.097,.925+.105*Math.sin(k*2),.064,[leaf,walnut,ochre][k%3],7);
  }
  B(.205,2.263,.182,.847,5.628,.677,maple);
  B(.218,2.264,.669,.861,5.627,.721,pepper);
  for(let i=0;i<3;i++)diningTable(1.17,2.731+i*1.131,.69,1.06,maple,oak);
  const z=1.136,t=2.066;
  for(let i=0;i<2;i++){
    const u=.346+2.62*i,r=u+2.193;
    B(u,d-.274,.187,r,d-.029,z,charcoal);
    B(u,d-.274,t,r,d-.029,h,charcoal);
    panel(u,r,d-.041,z,t,walnut);
    B(u+.067,d-.206,t-.041,r-.068,d-.168,t,luminous);
    bar(u+1.086,d-.761,h-.31,.316,.016,brass);
    globe(u+1.086,d-.761,h-.331,.16,luminous,7);
  }
  for(const [u,r] of [[.074,.346],[2.539,2.966],[5.159,b-.071]])B(u,d-.275,.19,r,d-.029,h,charcoal);
  rod(v(.491,.379,h-.189),v(.491,5.441,h-.189),.119,silver,12);
}

// Freshii, 382. The framed produce studies on the painted brick wall are
// built from curved cuts, with separately mounted white boxes and labels.
import {freshiiFront,healStore} from './shop-380.js';
function greens(p){
  freshiiFront(p);
  const {a,b,deep:d,head:h}=p;
  const moss=colour(0x457738),beet=colour(0x943f4c),kiwi=colour(0x81a64f);
  B(a+.093,.238,.24,a+.123,4.434,h,white);
  for(let k=0;k<22;k++)B(a+.123,.251,.32+k*.119,a+.128,4.433,.331+k*.119,cream);
  for(let j=0;j<3;j++)for(let i=0;i<(j===2?3:6);i++){
    const y=.621+i*.596,z=2.472-j*.605;
    B(a+.13,y-.247,z-.25,a+.19,y+.247,z+.25,bone);
    const point=(ang,r)=>v(a+.204,y+.172+r*Math.cos(ang),z+r*Math.sin(ang));
    for(let k=0;k<10;k++){
      const t=k*.314+1.571,r=.226-.058*Math.sin(i+j+k*.618);
      const u=point(t,r),v1=point(t+.314,r);
      rod(u,v1,.024,[moss,beet,kiwi,olive,ochre][(i+j)%5],4);
      rod(point(t,.057),point(t,r-.019),.015,[leaf,rose,lemon][(i+j)%3],4);
    }
  }
  B(a+.198,d-.184,.183,b-.208,d-.054,h,moss);
  for(let i=0;i<53;i++){
    const x=a+.261+i*.076;
    B(x,d-.19,.59,x+.045,d-.167,2.724,[moss,leaf,olive][i%3]);
  }
  type('freshii',p.mid,d-.237,1.961,1.887,.529,bone,4,.039);
  counter(a+.492,b-.266,3.861,1.123,walnut,maple);
  register(b-.957,3.946,1.123);
  for(let i=0;i<6;i++){
    const x=a+.828+i*.355;
    B(x-.146,3.896,1.122,x+.147,4.131,1.483,bone);
    disc(x,3.888,1.262,.074,i%2?jade:leaf,10);
    loop(x,3.961,1.483,.067,.012,jade,9,1.496);
  }
  for(let j=0;j<2;j++)diningTable(a+.96,1.103+j*1.311,.656,.977,maple,bone);
  plant(b-1.621,.418,.183,.872,leaf);
}

// 406 has a separate east stair, under the same fascia and common sill.
// The long sign above the window stops at that stair, with a short return.
function priest(p){
  const {head:h,w,b,axis:x,deep:d}=p;
  const yellow=colour(0xffd160,1.372),red=colour(0xda5752,1.353),blue=colour(0x425fc4,1.057);
  const q=b-1.022;
  B(.004,-.164,h,b-.011,.25,p.h,ebony);
  B(.094,-.216,h-.025,q-.04,-.151,p.h-.157,metal);
  B(.011,-.225,p.h-.141,b-.008,.121,p.h-.051,ebony);
  for(let i=0;i<41;i++)B(.031+i*.113,-.208,p.h-.197,.087+i*.113,-.149,p.h-.137,metal);
  for(const [i,t] of ["BURGER’S",'PRIEST'].entries())
    type(t,i?1.107:1.305,-.298,p.h-.387-.398*i,i?1.384:1.819,.326,yellow,0,.077,ochre);
  for(const [i,t] of ['t','h','e'].entries())type(t,.245,-.277,p.h-.309-i*.136,.121,.128,luminous,0,.052);
  for(const [i,t] of ['REDEEMING','THE BURGER','ONE AT A TIME'].entries())
    type(t,x,-.269,p.h-.347-.143*i,.994,i===2?.087:.099,bone,1,.043);
  for(const [u,z,r]of[[2.084,3.072,.202],[x,3.021,.126]]){
    disc(u,-.275,z,r,luminous,16,.524);
    B(u-r-.012,-.292,z-.051,u+r+.012,-.272,z-.006,metal);
  }
  // Frosted transom over a second door and a visible ascending stair.
  B(q,.064,.185,q+.074,4.92,h,ebony);
  B(q,-.107,.182,q+.104,.206,h,silver);
  B(b-.113,-.141,.163,b,.186,h,metal);
  panel(q+.096,b-.111,.108,.201,h,glazing(-8));
  for(const z of [.216,1.097,2.218,h-.061])B(q+.094,.028,z,b-.105,.135,z+.071,silver);
  for(const u of [q+.117,b-.161])B(u,.044,.196,u+.039,.15,2.241,silver);
  for(let i=0;i<12;i++)B(q+.076,.468+i*.251,.184,b-.086,.734+i*.251,.346+i*.169,ash);
  B(q+.113,.006,.976,q+.163,.036,1.371,brass);
  B(.121,-.021,1.142,p.l,.124,1.196,silver);
  B(.226,.041,1.854,1.02,.084,2.751,ebony);
  frame(.242,1.006,.019,1.878,2.733,.015,bone,.025);
  for(const [j,t] of ['OPEN','TAKE OUT','DELIVERY'].entries())type(t,.624,.004,2.492-j*.193,.613,j?.089:.153,bone,0,.014);
  loop(1.722,.059,2.419,.349,.014,blue,22,.531);
  type('OPEN',1.722,.03,2.423,.53,.153,red,0,.022);
  for(const t of [.508,1.842])rod(v(t,.185,2.558),v(t,.185,h),.009,metal,5);
  // The white window bar returns on both sides. The pass is behind it.
  B(.16,.18,1.035,p.l-.091,.571,1.103,white);
  for(const u of [.153,p.l-.501])B(u,.532,1.034,u+.417,1.467,1.103,white);
  for(const u of [.327,p.l-.342])bar(u,1.379,.183,.853,.037,silver);
  counter(.198,2.976,3.47,1.164,white,bone,'panel');
  register(2.372,3.53,1.164);
  for(const u of [.266,1.956])B(u,3.49,1.157,u+.037,3.903,1.641,silver);
  panel(.299,1.961,3.495,1.173,1.635,glazing(-7));
  B(.25,3.419,1.626,2.044,3.968,1.698,white);
  for(let j=0;j<5;j++){
    const u=.462+.319*j;
    bar(u,3.683,1.166,.114,.098,cream,6,.124);
    for(let i=0;i<8;i++)bar(u+.068*Math.cos(i),3.684+.067*Math.sin(i),1.234,.079+.032*(i%3),.011,ochre,4);
  }
  B(.321,d-.679,.186,q-.141,d,1.218,silver);
  for(const z of [1.263,1.769]){
    B(.322,d-.384,z,q-.158,d,z+.034,ebony);
    for(let i=0;i<12;i++)bottle(.485+.248*i,d-.203,z+.034,.196,[wine,ochre,bone][i%3]);
  }
  for(const u of [.713,1.526,2.497])rod(v(u,.338,h-.178),v(u,d-.054,h-.178),.091,metal,10);
  B(.256,-.143,4.199,w-.237,.082,4.329,cream);
  for(const z of [3.929,4.016])B(.012,-.083,z,w-.017,.027,z+.023,metal);
}
function pizza(p){
  const {w,mid,head:h}=p;
  B(0,-.194,h,w,.214,p.h,ebony);
  type('PIZZAIOLO',mid,-.355,3.565,3.528,.399,luminous,0,.159,leaf);
  type("THE PIZZA MAKER’S PIZZA",mid,-.31,3.214,3.604,.14,luminous,0,.114,metal);
  for(let j=0;j<6;j++){
    const x=.358+j*.596;
    B(x,.337,h-.062,x+.091,.421,h,metal);
    rod(v(x+.048,.378,h-.047),v(x+.048,.488,h-.211),.052,white,8,.079);
    globe(x+.048,.492,h-.21,.056,luminous,7,.63);
  }
  rod(v(w-.566,1.324,h-.267),v(w-.566,6.23,h-.267),.178,white,14);
  for(let i=0;i<18;i++)rod(v(w-.566,1.344+i*.28,h-.267),v(w-.566,1.358+i*.28,h-.267),.182,cream,14);
  dining(p);
  place(v(w-.121,1.284),Y.scale(-1),()=>{
    disc(-.574,-.024,1.784,.403,ebony,24);
    for(const [i,t] of ['PIZZA','IOLO'].entries())type(t,-.574,-.033,1.849-i*.155,.506,.129,bone,0,.006);
    for(const [j,t] of ['HAND','MADE','ALL DAY'].entries())type(t,-1.754,-.038,2.21-j*.189,j===2?.817:.563,.14,metal,1,.01);
  });
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){
    const u=.514+j*.417,z=.22+i*.041;
    B(u-.195,2.631,z,u+.195,3.019,z+.039,cream);
    panel(u-.15,u+.147,2.627,z+.011,z+.029,leaf);
  }
}
// From the kitchen looking out, the upholstered banquette is on the right
// and the bar on the left. Reverse that order when viewed from Bloor.
function chulo(p){
  const {a,b,head:s,deep:d}=p;
  fascia(p);
  const petal=colour(0xffd7cf),fern=colour(0x395d46),sage=colour(0x9aa581);
  B(a+.095,1.259,.19,a+.199,d-.013,s,bone);
  B(a+.184,1.34,.182,a+.804,d-.219,.661,pepper);
  B(a+.199,1.34,.574,a+.907,d-.213,.659,walnut);
  B(a+.197,1.34,.636,a+.343,d-.217,1.386,pepper);
  B(a+.224,1.333,1.375,a+.377,d-.22,1.419,honey);
  for(let z of [1.42,1.674,1.911])B(a+.195,1.348,z,a+.309,d-.241,z+.024,maple);
  for(let i=0;i<16;i++){
    const x=a+.277,y=1.383+i*.3;
    B(x-.078,y,1.411,x+.022,y+.022,1.919,maple);
    for(const z of [1.445,1.698])for(let k=0;k<6;k++){
      const pt=t=>v(x,y+.157+.134*Math.cos(t*Math.PI/6),z+.039+.137*Math.sin(t*Math.PI/6));
      rod(pt(k),pt(k+1),.011,oak,4);
    }
  }
  place(v(a+.221,1.557),Y,()=>{
    for(let j=0;j<4;j++){
      const x=.466+1.17*j;
      frame(x-.448,x+.447,-.061,2.086,2.668,.031,ebony,.053);
      panel(x-.422,x+.42,-.016,2.114,2.642,colour(0x94adbb));
      for(let i=0;i<18;i++){
        const u=x-.413+i*.046;
        const z=2.234+.202*Math.abs(Math.sin(.183*j+i*.287))+.051*Math.cos(i*.77+j);
        panel(u,u+.046,-.029,2.117,z,j%2?sage:fern);
        if(z>2.383)panel(u,u+.046,-.038,z-.041,z,bone);
      }
    }
  });
  for(let j=0;j<4;j++){
    const y=1.901+j*1.135;
    diningTable(a+1.35,y,.759,1.152,cream,ebony);
    bar(a+1.038,y+.174,.941,.096,.058,white,7,.045);
    for(let k=0;k<4;k++)globe(a+1.038+.046*Math.sin(k*2),y+.174+.044*Math.cos(k*2),1.063+.033*(k%2),.039,k%2?fern:petal,6);
  }
  const u=a+2.487,t=u+2.152;
  B(u,d-.201,.192,t,d-.111,s-.159,fern);
  for(let j=0;j<17;j++)for(let i=0;i<13;i++){
    const x=u+.089+.161*i+.021*Math.cos(j*1.7+i),z=.632+j*.123+.027*Math.sin(i*5.3+j*.95);
    const c=[rose,petal,white,petal,sage][(i*3+j+j*i)%5];
    disc(x,d-.214-.002*(i%2),z,.108,c,7,.844);
    disc(x+.018,d-.231,z+.014,.041,c===white?rose:cream,6);
  }
  B(u+.424,d-.264,1.701,t-.44,d-.212,2.043,fern);
  type('The Chulo',(u+t)*.5,d-.291,1.864,1.105,.201,luminous,4,.019);
  B(u+.114,d-.944,.404,t-.115,d-.291,.608,jade);
  B(u+.09,d-.47,.542,t-.088,d-.293,.868,jade);
  for(const x of [u+.136,t-.134])B(x-.051,d-.864,.184,x+.051,d-.334,.757,jade);
  counter(b-2.787,b-.246,3.68,1.154,white,cream,'panel');
  register(b-.673,3.764,1.154);
  for(let j=0;j<3;j++){
    const x=b-2.263+j*.754;
    B(x-.306,d-.167,1.558,x+.306,d-.053,2.707,maple);
    for(let i=0;i<10;i++)panel(x-.251,x+.193-.016*(i%4),d-.172,1.643+i*.098,1.67+i*.098,walnut);
  }
  for(let j=0;j<4;j++){
    const y=.772+j*1.563,x=b-2.28;
    bar(x,y,s-.171,.148,.186,metal,12);
    bar(x,y,s-.216,.063,.139,luminous,10);
    for(let i=0;i<13;i++)bar(x+.152*Math.sin(i*.483),y+.151*Math.cos(i*.483),s-.342,.183,.018,i%2?cream:cool,4);
  }
}
function thai(p){
  fascia(p);
  dining(p);
  for(const x of [p.a+.461,p.a+2.136,p.l-.51]){
    B(x-.142,.454,.177,x+.151,.746,1.083,ebony);
    bar(x,.6,1.086,.017,.082,brass,11);
    bar(x,.6,1.099,.249,.013,brass,8);
    bar(x,.6,1.348,.025,.104,luminous,11);
    bar(x,.6,1.373,.096,.109,metal,11,.089);
    bar(x-.143,.522,1.091,.113,.044,brass,9,.051);
  }
}
export function westProfile(p){
  if(p.no===380&&p.name==='HEAL'){
    healStore(p);
    return true;
  }
  if(p.no===334&&p.name==='7-ELEVEN'){
    sevenCorner(p);
    return true;
  }
  if(p.no===372){
    if(p.name==='PALGONG')return true;
    const split=p.a,axis=split*.56;
    Object.assign(p,{a:0,w:p.b,axis,l:axis-.5395,r:axis+.5395,mid:p.b/2});
  }
  const build=p.no===372?dualShop:p.no===374?trainers:p.no===376?stLouis:p.no===386&&p.name==='FRESH'?fresh:p.no===366?famous:p.no===378?lovely:p.no===380&&p.name==='FRESHII'?greens:
    p.no===394?(p.fit==='momo'?chulo:thai):p.no===406?priest:p.no===416?pizza:null;
  if(!build)return false;
  if(p.no===406){
    const end=p.b;
    p.b-=1.022;
    millwork(p);
    p.b=end;
  }else millwork(p);
  shell(p);
  build(p);
  return true;
}

import {retail} from './shop-displays.js';

// A continuous three-storey buff brick front. All three tenants line up
// under the original full-height brown brick divisions and white casements.
function walmerTrim(w){
  const burnt=colour(0x433331,.0215),buff=colour(0xa6926b,.0215);
  for(const x of [.063,w-.063]){
    B(x-.063,-.087,3.839,x+.063,.011,10.32,burnt);
    for(let j=0;j<25;j++)B(x-.059,-.093,3.855+j*.253,x+.061,-.085,4.088+j*.253,pepper);
  }
  for(let j=0;j<2;j++){
    const t=3.864+j*3.248;
    B(.021,-.076,t+.244,w-.021,.012,t+.326,burnt);
    for(let i=0;i<3;i++){
      const x=(i+.5)*w/3,l=x-w*.122,r=x+w*.122;
      B(l-.055,-.159,t+.489,r+.055,.096,t+.586,buff);
      for(const k of [-1,0,1])B(x+k*w*.057-.015,.024,t+2.184,x+k*w*.057+.015,.155,t+2.592,white);
      B(l,.016,t+2.164,r,.136,t+2.205,white);
      for(let k=0;k<15;k++){
        const u=l+.244*w*k/15;
        B(u,-.04,t+2.625,u+w*.0153,-.026,t+2.803,k%3?buff:pepper);
      }
    }
  }
}
// One shop entrance serves both signs. The window to the right is continuous.
function dualShop(p){
  const {a,b,w,h,head}=p,split=w*.343;
  walmerTrim(w);
  B(a,-.198,head,split,.17,h,ebony);
  B(split,-.192,head,b,.17,h,wine);
  type('PALGONG TEA',split*.561,-.246,3.478,split*.771,.225,bone,1,.051);
  for(const z of [3.401,3.594])loop(.207,-.253,z,.101,.019,bone);
  type('BUBBLE TEA  COFFEE',split*.53,-.239,3.217,1.83,.086,bone,1,.043);
  type('KENZO',split+(b-split)*.524,-.279,3.449,2.941,.487,luminous,0,.092);
  for(let j=0;j<3;j++)B(split+.171,-.238,3.227+j*.112,split+.474,-.19,3.287+j*.112,bone);
  B(.055,-.119,.186,.465,.159,head,cream);
  for(let j=0;j<19;j++)B(.055,-.121,.226+j*.145,.466,-.118,.239+j*.145,zinc);
  B(.103,-.161,1.251,.418,-.119,1.542,lead);
  for(let i=0;i<3;i++)B(.166,-.175,1.294+i*.082,.382,-.157,1.315+i*.082,bone);
  dining(p);
  // Insert a second colour-coded drinks area behind the noodle window.
  counter(.198,1.959,3.328,1.113,white,cream,'tile');
  register(.741,3.412,1.113);
  for(let i=0;i<5;i++){
    const x=1.231+.127*i;
    bar(x,3.512,1.114,.201,.049,bone,9,.064);
    bar(x,3.512,1.314,.021,.071,ebony,9);
    bar(x,3.512,1.334,.085,.009,wine,5);
  }
  for(let i=0;i<3;i++){
    const x=p.r+.328+i*.216,z=.934;
    B(x-.091,.026,z-.194,x+.091,.041,z+.174,[cream,ochre,white][i]);
    B(x-.103,.022,z+.148,x+.103,.056,z+.182,ebony);
    disc(x,.018,z,.064,wine,11);
  }
  for(let i=0;i<3;i++){
    const x=b-.896-i*.932;
    B(x-.438,.021,.668,x+.438,.049,1.484,ebony);
    for(const [r,m]of[[.373,bone],[.306,ochre],[.257,maple]])disc(x,.015+r*.011,1.064,r,m,17,.877);
    for(let k=0;k<8;k++)disc(x+.201*Math.cos(k*.796),.009,1.064+.149*Math.sin(k*.796),.064,[leaf,cream,walnut][k%3],8);
  }
  for(const [x,rows] of [[b-1.071,3],[b-2.295,2]]){
    panel(x-.531,x+.531,.043,1.541,1.562+rows*.373,bone);
    for(let i=0;i<rows;i++)for(let j=0;j<3;j++){
      const u=x+(j-1)*.34,z=1.729+i*.373;
      disc(u,.036,z,.134,[pepper,olive,ochre][(i+j)%3],11,.661);
      panel(u-.116,u+.108,.034,z-.134,z-.104,wine);
    }
  }
}
function trainers(p){
  const {w,l,r}=p;
  walmerTrim(w); fascia(p); retail(p);
  for(const [u,end] of [[.162,l],[r,w-.162]]){
    const x=(u+end)/2;
    frame(x-.219,x+.219,-.115,.273,.465,.016,metal);
    for(let j=0;j<5;j++)B(x-.198,-.109,.291+j*.032,x+.198,-.089,.307+j*.032,ebony);
    type('Est 1975',x,.084,1.391,.677,.124,bone,4,.007);
    for(let j=0;j<6;j++){
      const t=u+.191+j*(end-u-.413)/5;
      B(t-.152,.18,.677,t+.154,.418,.843,[wine,metal,oak][j%3]);
      B(t-.157,.165,.812,t+.161,.437,.859,[wine,ebony,maple][j%3]);
      panel(t-.063,t+.067,.178,.728,.794,bone);
    }
  }
  B(l+.094,p.d-.048,2.361,r-.095,p.d-.026,2.936,white);
  for(const x of [l+.094,r-.283])B(x,p.d-.051,2.361,x+.188,p.d-.047,2.936,wine);
  for(const k of [-1,0,1])rod(v(p.axis,p.d-.085,2.532),v(p.axis+k*.125,p.d-.085,2.793-Math.abs(k)*.107),.037,wine,5);
}
function stLouis(p){
  const {w,l,r,h,head}=p;
  walmerTrim(w); dining(p);
  B(.004,-.132,head,w-.004,.118,h,metal);
  B(.037,-.158,head+.033,w-.037,-.125,head+.07,wine);
  type('St. Louis',w*.477,-.251,3.514,2.59,.406,wine,4,.092,bone,.167);
  type('BAR AND GRILL',w*.48,-.186,3.171,1.634,.123,luminous,1,.039);
  for(const [a,b]of [[l-.09,l+.038],[r-.026,w-.027]])B(a,-.142,.17,b,.216,head,wine);
  for(const x of [l+.054,r-.07])B(x-.031,.031,.164,x+.031,p.d-.018,head,wine);
  B(l,.012,head-.062,r,p.d,head,wine);
  B(.01,-.127,.181,l,-.032,.464,wine);
  const end=l-.047;
  for(let i=0;i<4;i++){
    const x=.134+(end-.134)*i/3;
    B(x-.047,-.1,.434,x+.047,.151,head,white);
    for(let j=0;j<6;j++)B(x-.041,-.112,.681+j*.368,x+.041,-.097,.786+j*.368,zinc);
  }
  for(let i=0;i<6;i++){
    const z=.447+i*.496;
    B(.11,-.115,z,end+.034,.132,z+.075,white);
    B(.148,-.119,z+.012,end+.005,-.112,z+.022,zinc);
  }
  for(let j=0;j<3;j++)for(let i=0;i<8;i++)B(.194+i*.534,5.97,.447+j*.346,.69+i*.534,6.011,.714+j*.346,walnut);
  for(let i=0;i<3;i++){
    const x=1.11+i*1.283;
    rod(v(x,.386,head-.129),v(x,5.372,head-.129),.022,ebony,5);
    bar(x,.612,head-.373,.266,.018,ebony);
    bar(x,.612,head-.454,.132,.097,metal,8,.052);
    bar(x,.612,head-.461,.01,.079,luminous);
  }
}
function fresh(p){
  const {a,b,head,h}=p;
  dining(p);
  B(a,-.22,head,b,.104,h,ebony);
  B(b-.183,-.139,.18,b,.112,head,ebony);
  type('fresh',b-2.396,-.31,3.494,1.886,.487,luminous,4,.094);
  type('kitchen + juice bar',a+1.722,-.271,3.461,2.698,.172,leaf,1,.054);
  loop(b-.611,-.281,3.473,.328,.027,bone);
  type('f',b-.604,-.303,3.485,.191,.51,bone,4,.031,bone,.21);
  for(const [u,t]of [[a+.123,p.l],[p.r,b-.148]]){
    for(const z of [2.194,2.811])B(u,.006,z,t,.117,z+.034,ebony);
    const n=t===p.l?2:6;
    for(let i=1;i<n;i++)B(u+(t-u)*i/n-.019,.007,2.217,u+(t-u)*i/n+.019,.092,head,ebony);
  }
  const x=b-2.18,blue=colour(0x173c80);
  B(x-.655,-.228,4.177,x+.655,-.109,6.027,blue);
  frame(x-.655,x+.655,-.256,4.177,6.027,.023,white);
  for(const k of [-1,1]){
    loop(x+k*.124,-.268,5.377,.101,.032,lemon,11);
    rod(v(x+k*.081,-.276,5.452),v(x-k*.181,-.276,5.932),.032,lemon,6);
  }
  type('ALEX',x,-.294,5.079,.834,.238,lemon,0,.066);
  type('CUTS',x,-.294,4.761,.906,.261,lemon,0,.066);
  type('HAIRCUTS',x,-.279,4.396,1.007,.137,white,1,.041);
  const mast=b-1.463;
  bar(mast,-1.079,.165,2.703,.033,oak,9);
  bar(mast,-1.079,.165,.153,.186,ebony,10);
  const pt=(i,r,z)=>v(mast+r*Math.sin(i*Math.PI/4),-1.079+r*Math.cos(i*Math.PI/4),z);
  for(let i=0;i<8;i++){
    const a=pt(i,1.012,2.315),c=pt(i+1,1.012,2.315);
    const top=pt(i,0,2.83),lining=pt(i,0,2.789);
    tri(top,a,c,i%2?jade:colour(0x205b45));
    tri(lining,c,a,jade);
    quad(a,c,pt(i+1,1.012,2.197),pt(i,1.012,2.197),jade);
    rod(a,lining,.013,metal,5);
    rod(pt(i,.578,2.517),pt(0,0,2.257),.012,ebony,5);
  }
  for(const u of [b-3.214,b-.207]){
    for(let j=0;j<4;j++)B(u-.055,-1.627,.201+j*.164,u+.048,-.064,.348+j*.164,maple);
    for(const y of [-.255,-1.506])B(u-.077,y,.171,u+.069,y+.131,.896,oak);
  }
  B(b-3.113,-.681,.491,b-2.336,-.149,.57,oak);
  for(const u of [b-3.027,b-2.422])B(u,-.641,.141,u+.067,-.199,.521,ebony);
  place(v(0,-.811),v(1,0),()=>{
    for(let j=0;j<4;j++)B(b-3.276,-1.155,.203+j*.164,b-.13,-.76,.35+j*.164,maple);
    for(const x of [b-3.274,b-1.772,b-.214])B(x,-1.161,.176,x+.081,-.753,.943,oak);
    B(b-3.272,-1.153,.864,b-.139,-.756,.903,pepper);
    for(let i=0;i<20;i++)for(let j=0;j<2;j++){
      const x=b-.342-i*.144,y=-.846-j*.177,z=1.027+Math.cos(i*3.34+j)*.101;
      rod(v(x,y,.874),v(x+.062*Math.sin(i),y,z),.083,j?leaf:olive,6,.135);
      globe(x+.038*Math.cos(i),y,z,.117,[leaf,olive,jade][(i+j)%3],5);
    }
  });
}

import {sevenCut} from './corner-rooms.js';
// Bloor at Spadina. Preserve the square upper floors and the two original
// steel supports. Only the angled storefront and the posts block this cut.
function sevenCorner(p){
  const {a,b,head:h}=p;
  const end=b-sevenCut,length=Math.SQRT2*sevenCut,x=length*.5;
  const entry={...p,a:0,b:length,axis:x,w:length,l:x-.987,r:x+.987,mid:x};
  place(v(end,0),v(Math.SQRT1_2,Math.SQRT1_2),()=>{
    millwork(entry);
    B(x-.012,p.d-.018,.203,x+.012,p.d+.024,2.373,metal);
  });
  for(const key of ['sign','sash','sashTint','shell','letter','joinery'])p[key]=entry[key];
  p.windows=[[a+.248,end-.187,8]];
  p.axis=b-sevenCut/2-p.d*Math.SQRT1_2;
  p.l=p.axis-.987;p.r=p.axis+.987;
  shell(p);
  fascia(p);
  retail(p);
  B(a,-.045,.156,end,.233,p.sill,lead);
  B(a,-.077,p.sill-.065,end,.252,p.sill+.016,zinc);
  for(let j=0;j<8;j++){
    const l=a+.156+(end-a-.302)*j/8,r=l+(end-a-.302)/8;
    panel(l,r,.081,p.sill,h,glazing(-7));
    B(l-.029,-.032,p.sill,l+.023,.169,h,metal);
    B(l,-.026,h-.43,r,.174,h-.383,metal);
  }
  for(const u of [a,end-.162])B(u,-.041,.166,u+.168,.212,h,metal);
  for(const [u,y] of [[b-1.984,.119],[b-.134,1.973]]){
    B(u-.134,y-.132,.173,u+.134,y+.132,h,ebony);
    B(u-.144,y-.142,.154,u+.144,y+.144,.333,metal);
    B(u-.157,y-.154,h-.144,u+.157,y+.154,h+.016,metal);
    for(const z of [.262,h-.069])for(const k of [-1,1])disc(u+k*.086,y-.158,z,.012,zinc,7);
  }
  B(end-.114,-.068,h-.025,b+.041,sevenCut+.11,h+.086,metal);
  B(b-.294,-.076,h+.009,b+.059,sevenCut+.131,3.751,bone);
  for(const x of [b-1.558,b-.722])bar(x,.723,h-.056,.033,.104,luminous,10);
  counter(b-4.486,b-2.236,4.457,1.134,metal,bone,'panel');
  register(b-2.759,4.512,1.134);
}
