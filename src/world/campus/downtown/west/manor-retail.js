// Storefronts under the Queen apartments. The jambs, mullions and
// counters have individual positions; the return follows John to the
// service gate. The painted displays are geometric interpretations.
import {M,B,v,X,Y,Z,pi,tau,div,place,span,group,quad,tri,panel,face,rod,rodZ,emitter,beam,
  frame,fittedDoor,rainpipe,text,alloy,ash,zinc,snow,ivory,iron,lead,oak,onyx,walnut} from './craft.js';
import {manorAxis,manorOrigin,opteaqEntrance,steakDoor,pizzaDoor,corner,foldingSigns,
  patioShield,canopyShop,shopBench,noodleBenches} from './manor-plan.js';
import {ground168} from './manor-survey.js';
import {paleLight,shopLight,glassLight,whiteMetal,linen,smoked,puttyMetal,board,
  sideGlazing,utility} from './queen-joinery.js';
import {red,brown,grey,glazing,slate,cool,silver,sand} from './manor-homes.js';
import {inscription} from './letter.js';
import {east252,sidewalk252} from './manor-john.js';
import {sandwich,drinks,slush,arrow,japan} from './manor-signs.js';
import {raised} from './queen-260-signs.js';
import {contour} from './queen-type.js';

const dark=new M(0x1a191e,.0219),black=new M(0x222127,.327),carbon=new M(0x17191e,.386),
  anthracite=new M(0x262529,.0214),brick=new M(0x745242,.0215),rust=new M(0x563d34,.0215),
  toast=new M(0x906743,.0218),maple=new M(0xc79569,.0218),paleOak=new M(0xe7b878,.0218),
  ochre=new M(0xd0ab73,.327),cream=new M(0xd9c5a1,.232),
  gold=new M(0xe4c580,1.419),bright=new M(0xf6eeec,1.532),white=new M(0xe1dedb,.234),
  scarlet=new M(0xc1212a,.266),neon=new M(0xff3344,1.827),purple=new M(0xc14dba,1.663),
  rose=new M(0xd92f85,.219),rouge=new M(0xb22465,.236),blue=new M(0x4786ae,.268),
  green=new M(0x2d7757,.386),lime=new M(0x7abc49,.233),sky=new M(0x82bdd5,.421),
  ruby=new M(0xb22937,.347),wall=new M(0x534642,.37913),wood=new M(0x6c4432,.0218),
  hall=new M(0x928573,.37921),hallGlow=new M(0x957557,.37928),
  glaze=new M(0x426575,-7.47),glass=new M(0x57646b,-8.365),
  polar=new M(0xd3e8e5,.353),floor=new M(0x81766d,.0212),chalk=new M(0xefecea,.225),
  shades=[0x576778,0x423731,0x412d28,0x292726,0x614534,0x353539].map(x=>new M(x,.351));
function entry([a,b,t],m,has2=false){
  const h=2.579;
  B(a-.013,1.494,.213,a+.036,t+.09,2.846,m);
  B(b-.038,1.481,.211,b+.017,t+.091,2.846,m);
  B(a+.032,1.539,.217,b-.032,t+.123,.239,floor);
  fittedDoor(a+.007,b-.006,t,.224,h,m,glass,has2);
  sideGlazing(a,b,t-.003,h,2.847,m,1,0,glaze);
}
function window(a,b,n,m=dark,base=.642,transom=0,g=glass){
  B(a,1.533,.16,b,1.823,base,m);
  B(a-.013,1.462,base-.056,b+.015,1.767,base+.002,slate);
  sideGlazing(a,b,1.528,base,2.849,black,n,transom,g);
  B(a,1.498,2.78,b,1.735,2.867,m);
}
function interior(a,b,depth,m,eastOpen=false){
  B(a,1.72,.148,b,depth,.225,floor);
  B(a,depth,.167,eastOpen?25.001:b,depth+.129,3.537,m);
  B(a,1.719,.178,a+.087,depth,3.529,m);
  if(!eastOpen)B(b-.082,1.729,.178,b,depth,3.537,m);
  B(a,1.49,2.878,b,eastOpen?3.046:depth,3.518,m);
  if(eastOpen)B(a,3.045,2.875,25.013,depth,3.52,m);
}
function label(a,b,m,street=.993){
  B(a,street,2.71,b,1.618,3.498,m);
  B(a-.012,street-.019,3.469,b+.007,1.331,3.531,black);
  for(let j=0;j<4;j++){
    const x=div(j+.5,4,a,b);
    rodZ(x,.673,3.411,3.511,.111,iron,9);
    rodZ(x,.673,3.397,3.422,.071,paleLight,9);
  }
}
function optical(){
  interior(3.958,15.729,7.319,hall);
  label(3.933,15.783,black);
  for(let [x,d]of [[3.841,.341],[7.593,.394],[12.59,.464],[15.522,.341]]){
    B(x,1.457,.139,x+d,1.833,3.432,brick);
    B(x-.013,1.428,.171,x+d+.018,1.817,.357,black);
  }
  entry(opteaqEntrance,black);
  window(4.154,7.616,2,anthracite,.475);
  window(9.422,12.608,2,black,.415);
  window(13.041,15.531,2,black,.498);
  B(7.542,.882,2.699,12.777,1.046,3.427,toast);
  B(7.624,.844,2.734,12.684,.918,3.392,maple);
  raised('OPTEAQ',9.272,.831,3.058,3.014,.467,gold,.043,carbon);
  text('EYECARE',11.749,.819,3.203,1.504,.197,carbon);
  text('CAFE',11.526,.817,2.941,.997,.208,carbon);
  for(let x of [6.273,9.002,11.338,13.925])shopLight(x,2.126,2.892,1.43,.103);
  B(4.194,1.798,.537,7.452,1.982,2.702,new M(0x827675,.219));
  // Right display, optical frames and shelving. The lightboxes use
  // product drawings only. No portraits or licensed poster imagery.
  B(4.274,1.763,.823,5.186,1.822,2.675,new M(0x4c707e,.232));
  B(5.243,1.768,2.086,7.393,1.82,2.679,new M(0x948270,.237));
  text('OPTEAQ',6.322,1.753,2.398,1.732,.209,carbon);
  for(let [x,y,z,r]of [[5.913,1.742,1.606,.389],[10.351,1.981,2.182,.17],[14.09,1.873,1.954,.268]]){
    for(let k of [-1,1]){
      const a=x+.996*r*k,p=(u,t)=>v(a+r*u,y,z+r*t);
      contour(p,[[-.814,.322],[-.597,.879,.433,.717],[1.017,.596,.836,-.201],
        [.486,-.904,-.393,-.659],[-1.014,-.602,-.814,.322]],r*.116,r*.117,carbon);
    }
    B(x-r*.267,y-.014,z+.098*r,x+r*.228,y+.027,z+.204*r,carbon);
  }
  for(let [a,b,y,n] of [[4.28,7.534,1.97,4],[9.514,12.421,2.693,5],[13.224,15.335,3.81,3]]){
    const h=y<2?.881:1.102;
    B(a,y,.222,b,y+.541,h,dark);
    B(a-.015,y-.056,h-.084,b+.011,y+.577,h+.006,cream);
    for(let i=0;i<(y<2?3:5);i++){
      const t=h+.009+.253*i;
      B(a+.001,y+.07,t,b,y+.44,t+.019,paleOak);
      for(let j=0;j<n;j++){
        const x=div(j+.5,n,a,b),m=shades[(j*17+i*3)%6];
        for(let k of [-1,1]){
          frame(x+.017*k,x+.133*k,y+.105,t+.039,t+.116,.012,.046,m);
        }
        B(x-.053,y+.104,t+.077,x+.053,y+.153,t+.092,m);
      }
    }
    B(a,y-.084,.729,b,y-.052,.749,toast);
    for(let j=0;j<=n;j++){
      const x=div(j,n,a,b);
      B(x-.024,y-.015,.262,x+.024,y+.058,h-.021,maple);
      B(x-.011,y+.32,h,x+.011,y+.366,h+(y<2?.614:1.119),slate);
    }
  }
  B(13.609,1.729,2.25,14.466,1.752,2.591,dark);
  text('OPEN',14.052,1.709,2.427,.724,.183,purple);
  text('OPEN',14.059,1.699,2.418,.724,.183,purple);
  B(7.966,1.707,2.608,9.429,1.873,2.769,black);
  text('256',8.688,1.673,2.686,.319,.102,white);
  B(8.089,3.161,.234,9.49,6.702,.259,dark);
  B(8.044,6.47,.246,9.518,6.689,2.862,dark);
  B(9.211,4.922,.312,9.412,5.071,2.877,walnut);
  B(8.247,5.131,1.231,8.997,5.326,2.242,blue);
  B(8.331,5.081,1.331,8.869,5.166,1.991,slate);
  text('OPTEAQ',8.63,5.061,1.75,.436,.073,white);
  B(8.113,3.463,2.379,9.318,3.581,2.828,carbon);
  B(4.187,1.401,.195,7.614,1.516,.526,brick);
  B(9.411,1.402,.217,12.619,1.541,.51,brick);
  B(13.051,1.441,.181,15.534,1.483,.524,brick);
  B(4.177,1.029,2.98,4.543,1.096,3.284,sand);
  B(4.22,1.011,3.027,4.531,1.074,3.227,paleLight);
  B(4.069,1.367,.498,7.648,1.624,.552,slate);
  B(9.373,1.367,.498,12.667,1.611,.558,slate);
  B(13.062,1.359,.501,15.497,1.598,.563,slate);
  for(let x of [8.622,11.137,14.339]){
    for(let y of [3.211,4.701,6.069])shopLight(x,y,2.877,.771,.102);
  }
  for(let x of [9.938,11.411,14.143]){
    rodZ(x,2.203,.199,.686,.029,black,7);
    rodZ(x,2.203,.645,.712,.258,wood,12);
  }
  emitter(v(10.953,2.547,2.478),3.178,.596,0xfff0d6);
}
const warm=new M(0xe2d6c3,.247);
function bull(x,y,z,w,m){
  const p=(a,b)=>v(x+w*a,y,z+w*b);
  for(let k of [-1,1]){
    contour((a,b)=>p(k*a,b),[[.077,-.51],[.227,-.409],[.252,.119],[.557,.433],[.636,.614],
      [.522,.509,.251,.462],[.109,.509],[.021,.405]],w*.072,.025,m,true);
    quad(p(k*.063,-.391),p(k*.218,-.291),p(k*.208,.27),p(k*.056,.32),m);
    rod(p(k*.123,-.493),p(k*.123,-.493).sub(Y.scale(.019)),.017,m,7);
  }
  contour(p,[[-.198,-.466],[0,-.664,.198,-.466]],w*.065,.023,m);
}
function steak(){
  interior(15.751,20.914,7.523,wall);
  label(15.736,20.882,black);
  B(15.711,.882,2.721,20.826,1.033,3.401,ochre);
  B(15.736,.851,2.743,20.799,.911,3.396,cream);
  text('HOLY COW',18.622,.824,3.199,2.798,.246,carbon);
  text('STEAKHOUSE',18.612,.825,2.932,2.772,.149,carbon);
  bull(16.547,.812,3.066,.403,black);
  entry(steakDoor,black);
  window(17.036,20.674,2,black,.578,0,glaze);
  B(20.612,1.427,.11,20.988,1.901,3.447,rust);
  const x=19.482,z=1.59;
  const ring=[];
  for(let j=0;j<=36;j++){
    const a=tau*j/36;
    ring.push(v(x+.772*Math.cos(a),1.544,z+.772*Math.sin(a)));
  }
  for(let j=0;j<36;j++)beam(ring[j],ring[j+1],.023,.038,ochre,Y);
  bull(x,1.501,z,1.062,white);
  const name='HOLY COW STEAKHOUSE';
  for(let k=0;k<name.length;k++){
    const a=div(k+.5,name.length,-1.571,1.571),u=Math.sin(a),h=Math.cos(a);
    if(name[k]!==' ')inscription(name[k],v(x+.949*u,1.541,z+.949*h),v(h,0,-u),v(u,0,h),.095,.147,white);
  }
  text('OPEN',17.857,1.863,2.286,.662,.151,neon);
  for(let y of [2.812,4.444,6.059]){
    B(16.127,y-.268,.211,19.987,y+.396,.956,wood);
    B(16.093,y-.326,.949,20.033,y+.448,1.034,toast);
    for(let i=0;i<4;i++){
      const x=16.691+i*.949;
      rodZ(x,y-.714,.216,.741,.029,zinc,7);
      rodZ(x,y-.714,.713,.778,.229,ochre,12);
      rodZ(x,y,1.039,1.069,.134,chalk,10);
    }
    for(let x of [16.982,18.229,19.469]){
      rodZ(x,y,2.44,2.977,.013,lead,5);
      rodZ(x,y,2.338,2.466,.146,black,11,.071);
      rodZ(x,y,2.311,2.347,.126,gold,11);
    }
  }
  emitter(v(18.113,2.838,2.273),3.098,.516,0xffc28a);
  for(let j=0;j<30;j++){
    const x=15.831+j*.166,h=3.113+.257*Math.cos(j*.538);
    rod(v(x,.516,3.481),v(x,.477,h),.006,iron,4);
    rodZ(x,.477,h-.028,h+.012,.017,gold,5);
  }
}
function convenience(){
  interior(20.986,29.064,7.531,wall,true);
  label(20.894,29.283,dark);
  B(25.097,1.462,.148,25.478,1.813,2.924,brick);
  window(20.939,25.104,4,black,.565,0,glaze);
  entry(pizzaDoor,black,true);
  window(27.193,29.098,2,black,.591,0,glaze);
  for(let [a,b]of [[21.051,25.047],[27.228,28.794]]){
    B(a,1.756,.313,b,2.238,.928,wood);
    panel(a,b,1.608,.551,.929,polar);
    for(let x=a+.874;x<b-.127;x+=.91)B(x,1.588,.563,x+.017,1.643,1.017,white);
    B(a,1.669,.899,b,2.302,.937,white);
  }
  raised('GARDENVIEW',23.712,.971,3.113,4.972,.496,bright,.068,grey);
  const p=(x,t)=>v(26.571+x,.865,2.673+t);
  contour(p,[[-.379,.003],[-.202,.467,.129,.714],[.159,.735,.122,.618],[-.056,.147,.027,.042],[.095,-.062,.273,-.028]],.074,.086,scarlet,true);
  contour(p,[[-.321,.243],[.323,.244]],.051,.073,scarlet,true);
  text('PIZZA',27.926,.943,3.024,1.755,.336,white);
  for(let x of [25.547,26.36]){
    B(x,1.614,.324,x+.729,1.711,1.327,ruby);
    text('PIZZA',x+.352,1.604,.981,.534,.105,chalk);
    B(x+.009,1.603,.611,x+.639,1.639,.679,white);
  }
  const goods=[blue,scarlet,cream,lime,green,ochre,orange];
  for(let [x,d] of [[21.129,2.813],[23.091,3.498],[26.747,2.814],[21.337,5.643],[23.086,5.439]]){
    B(x,d,.218,x+1.766,d+.664,2.106,slate);
    for(let j=0;j<5;j++){
      const h=.622+j*.321;
      B(x,d-.362,h,x+1.754,d+.062,h+.032,white);
      for(let k=0;k<9;k++){
        const u=x+.059+k*.19;
        B(u,d-.279,h+.033,u+.153,d+.05,h+.227+.051*Math.sin(j*k),goods[(k*3+j*17)%7]);
      }
    }
    shopLight(x+.842,d-.62,2.885,1.412,.106);
  }
  B(24.079,1.363,.887,25.011,1.512,1.364,chalk);
  text('ATM',24.597,1.326,1.141,.657,.221,scarlet);
  B(27.252,1.493,2.281,29.018,1.59,2.488,scarlet);
  for(let u of [27.681,28.571])text('AMICO',u,1.476,2.385,.693,.107,white);
  text('252',26.316,1.67,2.695,.342,.086,chalk);
  for(let x of [25.501,27.153])rodZ(x,1.501,.981,1.492,.026,alloy,8);
  for(let i=0;i<9;i++){
    const x=21.266+i*.262;
    rodZ(x,1.987,.923,1.247,.097,green,9,.129);
    for(let j=0;j<4;j++){
      const a=tau*j/4+i*.4,t=x+.094*Math.cos(a),y=1.983+.094*Math.sin(a),h=1.481+.038*Math.sin(a*5);
      rod(v(x,1.982,1.208),v(t,y,h),.009,green,5);
      rodZ(t,y,h-.039,h+.044,.064,[rose,cream,scarlet,orange][(i+j*7)%4],7,.047);
    }
  }
  B(21.884,1.893,1.873,22.978,1.976,2.31,black);
  text('OPEN',22.429,1.87,2.104,.928,.226,neon);
  B(27.34,2.365,1.097,28.865,2.902,1.56,silver);
  B(27.41,2.344,1.182,28.807,2.44,1.457,black);
  for(let j=0;j<3;j++)rodZ(27.672+j*.466,2.597,1.563,1.604,.169,orange,10);
  emitter(v(23.736,2.487,2.501),3.617,.614,0xfff5e4);
}
const orange=new M(0xe68535,.256);
function street(){
  const [a,b,r,t]=corner;
  B(a,b,.128,r,t,3.412,scarlet);
  B(a-.017,b-.013,.152,r+.017,t+.011,.611,black);
  B(a+.193,b-.026,.583,a+.254,t+.022,3.422,black);
  B(a-.016,b+.293,.563,r+.024,b+.351,3.421,black);
  const [l,s,q,d]=patioShield;
  for(let x of [l+.043,(l+q)/2,q-.067]){
    B(x-.037,s,.217,x+.048,d,1.122,black);
    B(x-.103,s-.047,.215,x+.096,d+.044,.427,carbon);
  }
  for(let j=0;j<4;j++)B(l,s-.029,.454+.173*j,q,d-.032,.582+j*.173,dark);
  const [u,y,k]=canopyShop;
  rodZ(u,y,.216,2.536,.031,grey,8);
  rodZ(u,y,.197,.293,.178,black,12);
  for(let j=0;j<22;j++){
    const p=(i,h,z)=>v(u+h*Math.cos(tau*i/22),y+h*Math.sin(tau*i/22),z);
    const m=j%2?rose:rouge;
    tri(p(0,0,2.548),p(j,k,2.252),p(j+1,k,2.252),m);
    tri(p(0,0,2.533),p(j+1,k,2.244),p(j,k,2.244),rouge);
    quad(p(j,k,2.081),p(j+1,k,2.081),p(j+1,k,2.259),p(j,k,2.259),m);
    rod(p(0,0,2.506),p(j,k,2.236),.009,black,4);
  }
  const [e0,f0,e1,f1]=shopBench;
  for(let x of [e0+.046,(e0+e1)/2,e1-.063])B(x-.04,f0,.211,x+.041,f1,.627,zinc);
  for(let j=0;j<4;j++){
    const y=f0+.009+j*.122;B(e0,y,.577,e1,y+.11,.643,toast);
  }
  for(let [i,[x,t,a,w,d]] of foldingSigns.entries())place(v(x,t,i===7?.215:i===8?.139:.216),v(Math.cos(a),Math.sin(a)),()=>{
    const col=[black,black,wood,white,blue,scarlet,white,carbon,carbon,carbon][i];
    const ink=[white,cream,chalk,ruby,white,chalk,scarlet,ochre,ruby,ruby][i];
    for(let s of [-1,1])for(let k of [-1,1]){
      beam(v(k*(w/2-.032),s*(d/2-.021),0),v(k*(w/2-.032),s*.041,.996),.055,.049,col,X);
    }
    for(let s of [-1,1])place(v(0,0),X.scale(s),()=>{
      const q=(x,h,f=0)=>v(x,-d/2+.017+h*(d/2-.062)-f,h);
      quad(q(-w/2,.111),q(w/2,.111),q(w/2,.953),q(-w/2,.953),col);
      const line=(name,z,width,height)=>text(name,0,q(0,z,.032).y,z,width,height,ink);
      if(i===5){ sandwich(q); return; }
      if(i===6){ drinks(q); return; }
      if(i===4){ slush(q); return; }
      if(i===7){ arrow(q); return; }
      if(i===8||i===9){ japan(q); return; }
      const [lo,hi]=[['BLACK','MARKET'],['OPTEAQ','CAFE'],['HOLY COW','MENU'],['MUSH','DRINKS']][i];
      line(lo,.837,w*.826,.092);line(hi,.717,w*.81,.083);
      for(let j=0;j<6;j++){
        const h=.232+.058*j;
        quad(q(-w*.32,h,.005),q(.151-j*.012,h,.005),q(.151-j*.012,h+.017,.005),q(-w*.32,h+.017,.005),ink);
      }
    });
  });
}
function johnStreet(){
  span(ground168[1],ground168[2],east252);
  sidewalk252(noodleBenches);
  span(ground168[2],ground168[3],w=>B(-.017,0,.08,w+.004,.291,3.719,brick));
  span(ground168[3],ground168[4],w=>{
    B(0,0,.083,1.836,.316,3.637,brown);
    B(2.823,0,.083,w+.002,.316,3.637,brown);
    B(1.807,0,2.482,2.841,.321,3.634,brown);
    B(1.723,.989,.114,2.993,1.239,2.516,smoked);
    B(1.781,.218,.207,1.882,1.142,2.538,sand);
    B(2.788,.201,.198,2.957,1.142,2.551,brown);
    B(1.788,.222,.148,2.881,1.041,.224,slate);
    shopLight(2.352,.518,2.391,.79,.093);
    fittedDoor(1.812,2.832,-.094,.203,2.492,grey,glazing,false);
  });
  span(ground168[4],ground168[5],w=>B(-.013,0,.046,w+.012,.245,3.571,brick));
}
export function retail168(){
  group('Queen W 256 · optical frames and café');
  place(v(...manorOrigin),v(...manorAxis),optical);
  group('Queen W 254 · Holy Cow Steakhouse');
  place(v(...manorOrigin),v(...manorAxis),steak);
  group('Queen W 252 · Gardenview and pizza counter');
  place(v(...manorOrigin),v(...manorAxis),convenience);
  group('Queen and John · awnings, sidewalk boards and John return');
  place(v(...manorOrigin),v(...manorAxis),()=>{street();johnStreet()});
}
