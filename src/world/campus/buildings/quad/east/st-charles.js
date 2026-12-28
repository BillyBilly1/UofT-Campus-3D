// Fire Hall No.3, later the St Charles Tavern. The 2024–25
// conservation photographs show three oculi at the base, a single
// dormer per pitch, radial yellow headers over the round windows,
// a pale cross-braced belfry and a swept cap above all four dials.
import { B,M,v,X,Y,Z,quad,tri,rod,face,panel,span,group,glazing,iron,lead,zinc,cream,brass,ash,emitter } from '../../axis-north/fabric.js';
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { label } from '../../yonge-mid/finishes.js';
import { elevation,elevations } from './assembly.js';
import { clockBlock,clockEast,twoDoors } from './immix-site.js';
const red=new M(0x883f33,.0231),wall=new M(0x73372f,.0231),tan=new M(0xbc9558,.0231);
const band=new M(0xac804e,.0231),stone=new M(0xc4ac8b,.0216),dry=new M(0xd7c6ac,.0216);
const creamLine=new M(0xe3d0b0,.0216),tail=new M(0x92816a,.0216),plinth=new M(0xae9a7d,.0216);
const black=new M(0x1e1f22,.337),slate=new M(0x3c455b,roofSlate),blue=new M(0x394259,.371);
const clip=new M(0x5b5c5e,.423),tile=new M(0x625042,.0218),gold=new M(0xaa7951,.419);
const warm=new M(0xf6dc9b,1.22),daylight=new M(0xfbedd3,1.33),dial=new M(0xf1eac5,1.234);
const glass=glazing(-8),pearl=new M(0xc5b197,.0218),foil=new M(0xb1a898,.431);
const ark=new M(0x464347,.371),blueGrey=new M(0x657179,.412),lamp=new M(0xe6bc77,1.438);
const painted=new M(0xd5c4a6,.0218),milk=new M(0xdfd5c4,.0218),ink=new M(0x20202c,.323);
const centre=[1550.224,-252.574],dialZ=26.348;
function ring(x,y,z,r,d,k,m,n=18,full=false,offset=0){
  const point=(i,wide,t=0)=>{
    const a=offset+i*((full?Math.PI*2:Math.PI)-2*offset)/n;
    return v(x+Math.cos(a)*wide,y+t,z+Math.sin(a)*wide);
  };
  for(let i=0;i<n;i++){
    const l=point(i,r),u=point(i+1,r),s=point(i,r+d),t=point(i+1,r+d);
    quad(l,s,t,u,m);
    quad(l,u,point(i+1,r,k),point(i,r,k),m);
    quad(s,point(i,r+d,k),point(i+1,r+d,k),t,m);
  }
}
function radialBricks(x,z,r,d,y,fit,w,cap=false){
  const n=19;
  const p=(k,s,t=y)=>{
    const a=k*Math.PI/n,u=Math.min((r+s)*Math.abs(Math.cos(a)),w);
    return v(x+Math.sign(Math.cos(a))*u,t,z+(r+s)*Math.sin(a));
  };
  for(let i=0;i<n;i++){
    const a=i+.04,b=i+.959,shade=cap?tan:stone;
    const l=p(a,0),u=p(b,0),q=p(a,d),k=p(b,d);
    quad(l,q,k,u,shade);
    quad(l,u,p(b,0,.109),p(a,0,.109),shade);
    quad(q,p(a,d,.073),p(b,d,.073),k,shade);
    quad(l,p(a,0,.082),p(a,d,.082),q,shade);
  }
  if(!cap)return;
  // projecting keystone with bevelled centre
  const low=z+r-.063,high=z+r+d+.092;
  const a=v(x-.115,y-.046,low),b=v(x+.105,y-.046,low);
  const s=v(x-.144,y-.046,high),t=v(x+.143,y-.046,high);
  quad(a,b,t,s,dry);
  const p0=v(x,y-.146,low+.109),p1=v(x,y-.118,high-.031);
  tri(a,b,p0,stone);
  quad(a,p0,p1,s,creamLine);
  quad(p0,b,t,p1,plinth);
  tri(p1,t,s,dry);
  const inset=Y.scale(.22);
  quad(s,t,t.add(inset),s.add(inset),creamLine);
  quad(a,s,s.add(inset),a.add(inset),stone);
  quad(t,b,b.add(inset),t.add(inset),plinth);
}
function porthole(fine){
  rod(v(0,.041,0),v(0,-.009,0),.571,tail,24);
  rod(v(0,-.013,0),v(0,-.038,0),.488,daylight,24);
  rod(v(0,-.042,0),v(0,-.046,0),.482,glass,24);
  ring(0,-.079,0,.48,.093,.111,creamLine,22,true);
  if(!fine){
    ring(0,-.108,0,.583,.166,.12,tan,10);
    return;
  }
  ring(0,-.104,0,.482,.047,.093,stone,28,true);
  ring(0,-.133,0,.519,.036,.135,dry,28,true);
  radialBricks(0,0,.566,.248,-.161,null,.761,true);
  for(const x of [-.213,.207])B(x-.031,-.184,.506,x+.034,-.028,.631,band);
  B(-.081,-.174,-.614,.071,.024,-.538,red);
}
function lowerFront(w,fit){
  const c=w/2,[a,b,d]=twoDoors.clock;
  // Black-framed entrance below a separate round-headed sash.
  panel(0,a,.007,.147,8.337,red);
  panel(b,w,.008,.147,8.337,red);
  panel(a,b,.007,2.589,3.362,wall);
  for(const [x,r]of [[0,a],[b,w]]){
    B(x,-.081,.131,r,.214,1.763,tail);
    for(let j=0;j<8;j++){
      const z=.192+.192*j;
      B(x,-.103,z,r,.024,z+.183,stone);
      for(const s of [x+.17+(j%2)*.292,x+.836+(j%2)*.292])
        if(s<r-.031)B(s,-.11,z,s+.009,.024,z+.192,tail);
    }
    B(x,-.123,1.708,r,.129,1.843,dry);
  }
  panel(a,c-.786,.007,3.279,8.372,red);
  panel(c+.786,b,.007,3.279,8.367,red);
  panel(c-.786,c+.786,.007,5.616,8.367,red);
  B(a-.041,-.029,.154,b+.071,3.583,.251,plinth);
  B(a-.048,.067,.246,a+.107,3.479,2.61,stone);
  B(b-.081,.054,.217,b+.093,3.491,2.618,dry);
  B(a,.072,2.489,b,3.391,2.691,dry);
  B(a,3.384,.206,b,3.476,2.624,pearl);
  B(c-.421,3.317,.22,c+.423,3.414,2.236,tile);
  B(c-.249,3.281,1.061,c+.252,3.337,2.138,ark);
  B(a-.067,-.119,2.231,b+.071,.331,2.693,black);
  label('484',c,-.126,2.474,.611,.217,cream);
  for(const x of [a,c,b]){
    B(x-.046,-.019,.217,x+.047,d+.038,2.514,black);
    B(x-.029,-.049,.223,x+.031,.069,2.477,clip);
  }
  B(a-.021,-.032,.207,b+.029,.244,.334,black);
  panel(a+.038,c-.038,d,.337,2.287,glass);
  panel(c+.035,b-.035,d,.337,2.287,glass);
  for(const x of [c-.116,c+.123]){
    rod(v(x,d-.13,.935),v(x,d-.13,1.551),.023,brass,7);
    for(const z of [.957,1.523])rod(v(x,d-.123,z),v(x,d+.011,z),.021,gold,6);
  }
  B(c-.72,1.126,2.428,c+.729,1.24,2.501,warm);
  emitter(v(c,.987,1.973),2.683,19,0xffb668,2);
  B(c-.843,.011,3.284,c+.851,1.239,3.451,stone);
  B(c-.768,.039,5.527,c+.772,1.411,5.637,stone);
  B(c-.869,.079,3.27,c-.686,1.467,5.736,tail);
  B(c+.691,.081,3.271,c+.885,1.444,5.741,plinth);
  panel(c-.76,c+.763,1.231,3.399,5.621,gold);
  panel(c-.752,c+.772,.122,3.434,5.618,glass);
  for(const [r,y,m]of [[.799,-.021,gold],[.769,-.041,glass]]){
    const p=i=>v(c+Math.cos(i*Math.PI/17)*r,y,5.611+Math.sin(i*Math.PI/17)*r);
    for(let i=0;i<17;i++)tri(v(c,y,5.611),p(i),p(i+1),m);
  }
  for(const x of [c-.794,c+.788]){
    B(x-.068,-.086,3.263,x+.072,.23,5.645,dry);
    B(x-.143,-.139,5.389,x+.142,.132,5.671,plinth);
    B(x-.17,-.192,5.588,x+.171,.168,5.701,stone);
    B(x-.169,-.176,3.276,x+.156,.214,3.447,creamLine);
  }
  B(c-.981,-.214,3.209,c+.971,.249,3.369,plinth);
  B(c-1.043,-.257,3.339,c+1.026,.271,3.419,dry);
  ring(c,-.109,5.611,.769,.055,.183,creamLine);
  radialBricks(c,5.611,.811,.243,-.141,fit,1.039,true);
  for(const x of [c-.376,c,c+.379])B(x-.019,-.073,3.378,x+.026,.162,x===c?6.356:6.241,painted);
  for(const h of [4.389,5.522])B(c-.749,-.076,h,c+.74,.161,h+.066,milk);
}
function lower(w,i,fit){
  if(i===1)lowerFront(w,fit);
  else{
    panel(0,w,.021,.149,8.361,wall);
    B(.019,-.047,.108,w-.02,.143,.674,stone);
    for(const z of [2.443,5.511])B(.028,-.021,z,w-.038,.169,z+.129,red);
  }
  B(-.021,-.064,8.04,w+.034,.142,8.419,band);
  B(-.041,-.114,8.303,w+.044,.162,8.434,tan);
  B(-.002,.038,8.432,w+.016,.183,11.013,red);
  for(const u of [w/2-1.447,w/2,w/2+1.447])fit(porthole,u,0,9.497,1,1,79);
  B(-.039,-.061,10.778,w+.042,.212,11.039,wall);
  B(-.106,-.149,10.93,w+.089,.186,11.071,band);
  for(let j=0;j<22;j++){
    const u=(j+.5)*w/22;
    B(u-.06,-.177,10.758,u+.068,.048,10.937,red);
  }
  B(-.134,-.211,11.002,w+.14,.226,11.188,tail);
  B(-.203,-.269,11.139,w+.211,.274,11.248,stone);
  B(-.261,-.342,11.198,w+.247,.276,11.323,slate);
}
function scallop(fine){
  if(!fine){panel(.006,4.47,-.003,-.011,.007,blue);return}
  for(let k=0;k<11;k++){
    const x=k*.407,a=v(x+.008,0,.031),b=v(x+.4,0,.031),m=v(x+.204,-.014,-.046);
    const p=v(x+.211,.019,.121);
    tri(m,b,p,blue);tri(m,p,a,blue);
    quad(a,p,p.add(v(.173,.017,.036)),v(x+.009,.043,.159),slate);
    rod(a,m,.008,black,4);
    rod(m,b,.008,black,4);
  }
}
function insetDormer(u){
  B(u-.641,.077,0.574,u+.632,.627,2.068,stone);
  B(u-.367,.043,0.743,u+.364,.215,2.08,blueGrey);
  rod(v(u,.062,2.074),v(u,.019,2.074),.364,blueGrey,18);
  panel(u-.362,u+.367,.019,0.862,2.131,glass);
  for(const s of [-1,1]){
    const a=u+s*.461;
    B(a-.062,-.039,0.741,a+.066,.291,2.117,dry);
    B(a-.116,-.082,1.803,a+.119,.171,2.06,plinth);
    B(a-.151,-.128,1.977,a+.155,.209,2.119,creamLine);
    B(a-.071,-.073,0.964,a+.067,.103,1.776,pearl);
    B(a-.113,-.127,0.823,a+.112,.211,1.012,dry);
    rod(v(u+s*.303,-.054,1.051),v(u+s*.307,-.055,2.141),.018,white,6);
  }
  rod(v(u,.035,2.051),v(u,.004,2.052),.344,glass,16);
  ring(u,-.026,2.05,.333,.067,.661,painted);
  ring(u,-.084,2.05,.385,.153,.657,stone);
  ring(u,-.163,2.05,.522,.084,.782,creamLine);
  ring(u,-.143,2.05,.599,.083,.748,tail);
  ring(u,-.209,2.05,.64,.061,.884,dry);
  B(u-.024,-.081,0.758,u+.021,.122,2.417,milk);
  B(u-.331,-.062,1.656,u+.334,.141,1.719,milk);
  B(u-.697,-.207,0.769,u+.717,.391,0.919,tail);
  B(u-.762,-.27,0.892,u+.754,.502,0.983,creamLine);
  B(u-.627,-.146,0.651,u+.618,.481,0.816,stone);
  for(const s of [-1,1]){
    quad(v(u,-.091,0.379),v(u+s*.596,-.138,0.61),v(u+s*.596,.433,0.653),v(u,.45,0.37),plinth);
    rod(v(u,-.111,0.392),v(u+s*.63,-.141,0.641),.049,stone,5);
  }
  tri(v(u,-.114,0.352),v(u+.599,-.141,0.683),v(u-.598,-.141,0.678),dry);
  B(u-.149,-.212,2.596,u+.152,.298,2.966,stone);
  B(u-.186,-.263,2.817,u+.188,.27,2.991,creamLine);
  rod(v(u,-.014,2.983),v(u,-.019,3.147),.119,plinth,9,.081);
  rod(v(u,-.015,3.101),v(u,-.013,3.222),.108,dry,9,.041);
}
const white=new M(0xe1dac8,.46);
function skirt(w,i,fit){
  const u=w/2;
  const corner=(s,z,d)=>v(u+s*(u-d),d,z);
  for(const [z,t,d,k]of [[11.296,11.972,-.317,.033],[11.972,18.361,.033,.931]]){
    quad(corner(-1,z,d),corner(1,z,d),corner(1,t,k),corner(-1,t,k),slate);
    for(const s of [-1,1])rod(corner(s,z,d-.038),corner(s,t,k-.036),.051,gold,6);
    for(let m=0;m<6;m++){
      const h=z+(t-z)*(m+.5)/6;
      const depth=d+(k-d)*(m+.5)/6;
      rod(corner(-1,h,depth-.018),corner(1,h,depth-.018),.013,blue,4);
    }
  }
  for(let m=0;m<24;m++){
    const z=12.011+m*.257,d=.031+(z-11.972)*.14056;
    const width=w-d*2;
    if(m<5||m===10||m===16||m>20)fit(scallop,d,d-.027,z,width/4.477,1,39);
  }
  // The little ventilator projects from the slate, not the wall line.
  fit(dormer,u,0,13,1,1,76);
}
function dormer(fine){
  if(fine)insetDormer(0);
  else{
    B(-.511,.112,0.731,.514,.664,2.12,stone);
    panel(-.334,.334,.038,0.984,2.176,blueGrey);
    B(-.621,-.097,0.721,.633,.74,0.926,creamLine);
    ring(0,-.103,2.059,.321,.253,.747,dry,9);
  }
}
function lantern(w,i,fit){
  const x=w/2;
  B(.049,.052,18.243,w-.034,.32,21.262,stone);
  B(-.163,-.242,18.178,w+.163,.382,18.432,tail);
  B(-.217,-.284,18.319,w+.208,.429,18.503,creamLine);
  B(-.071,-.097,18.49,w+.078,.242,19.153,plinth);
  for(let j=0;j<4;j++){
    const u=(j+.5)*w/4;
    B(u-.274,-.124,18.579,u+.267,.041,19.058,blueGrey);
    for(const s of [-1,1])rod(v(u-.253,-.164,18.819-s*.19),v(u+.257,-.165,18.819+s*.19),.044,dry,4);
    B(u-.317,-.171,18.537,u-.262,.027,19.107,dry);
  }
  B(-.143,-.208,19.083,w+.143,.217,19.264,stone);
  B(-.186,-.244,19.181,w+.196,.239,19.321,creamLine);
  B(x-.392,-.064,19.418,x+.391,.171,20.216,ark);
  rod(v(x,-.023,20.141),v(x,-.083,20.142),.361,blueGrey,18);
  ring(x,-.186,20.139,.341,.117,.279,dry);
  ring(x,-.249,20.132,.455,.089,.327,tail);
  B(x-.033,-.203,19.461,x+.036,.138,20.464,milk);
  B(x-.313,-.168,19.892,x+.327,.127,19.941,milk);
  for(const u of [x-.449,x+.441])B(u-.071,-.159,19.347,u+.059,.163,20.147,stone);
  B(x-.137,-.263,20.557,x+.139,.039,20.943,dry);
  for(const z of [19.411,19.811,20.202,20.58])for(const [a,b]of [[.023,x-.485],[x+.491,w-.013]])
    B(a,-.027,z,b,.172,z+.023,tail);
  B(-.106,-.166,20.801,w+.111,.303,20.963,tail);
  B(-.172,-.233,20.927,w+.174,.28,21.082,dry);
  B(-.239,-.32,21.011,w+.244,.309,21.164,stone);
  panel(.021,w-.012,.072,21.059,23.889,ark);
  for(const x0 of [.124,x,w-.116])B(x0-.128,-.209,21.057,x0+.117,.147,23.943,painted);
  for(const z of [21.163,22.484,23.865])B(-.037,-.203,z-.103,w+.038,.23,z+.113,dry);
  for(const s of [-1,1]){
    rod(v(x+s*(x-.188),-.135,21.271),v(x-s*(x-.171),-.134,23.776),.112,milk,4);
    rod(v(x+s*(x-.187),-.24,21.278),v(x-s*(x-.174),-.241,23.778),.031,white,4);
  }
  B(-.113,-.168,23.762,w+.11,.241,24.008,tail);
  B(-.172,-.251,23.949,w+.169,.379,24.119,creamLine);
  B(-.074,-.041,24.098,w+.087,.217,24.374,plinth);
  B(-.141,-.117,24.309,w+.137,.254,24.453,painted);
  fit(clockFace,x,0,dialZ,1,1,103);
}

function clockFace(fine){
  B(-1.406,-.037,-1.971,1.406,.242,1.137,stone);
  B(-1.474,-.123,-1.907,1.469,.21,-1.677,plinth);
  B(-1.482,-.153,-1.77,1.484,.211,-1.658,dry);
  const q=(i,r,y=-.244)=>v(Math.sin(i*Math.PI/30)*r,y,Math.cos(i*Math.PI/30)*r);
  rod(v(0,-.026,0),v(0,-.129,0),1.229,ink,36);
  rod(v(0,-.13,0),v(0,-.155,0),1.154,dial,36);
  ring(0,-.211,0,1.181,.066,.166,black,36,true);
  if(fine){
    ring(0,-.239,0,1.233,.042,.153,creamLine,40,true);
    ring(0,-.161,0,1.274,.063,.141,tail,40,true);
    ring(0,-.209,0,.818,.289,.051,ink,42,true);
    ring(0,-.221,0,1.097,.038,.071,black,36,true);
    const numeral=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];
    for(const [j,s]of numeral.entries()){
      const i=j*5;
      for(let k=0;k<s.length;k++){
        const centre=i+(k+.5-s.length*.5)*.743;
        const line=(a,b)=>rod(q(centre+a,.875,-.231),q(centre+b,1.081,-.231),.019,dial,4);
        if(s[k]==='I')line(0,0);
        if(s[k]==='X'){line(-.362,.321);line(.356,-.327)}
        if(s[k]==='V'){line(0,.329);line(0,-.334)}
      }
    }
    for(const s of [-1,1]){
      rod(v(s*1.219,-.053,-1.319),v(s*1.221,-.166,-1.321),.086,gold,9);
      B(s*1.328-.073,-.172,-1.664,s*1.329+.069,.116,1.033,stone);
    }
  }
  for(let j=0;j<60;j++){
    const t=j%5===0;
    rod(q(j,1.177),q(j,t?1.077:1.13),t?.018:.011,ink,4);
  }
  for(const [i,r]of [[10,.988],[36,.634]]){
    rod(q(i,0,-.297),q(i,r,-.297),.039,ink,6);
    quad(q(i,r,-.312),q(i-1.639,r*.727,-.31),q(i,r*.51,-.315),q(i+1.681,r*.732,-.309),ink);
    rod(q(i+30,.193,-.299),q(i,0,-.298),.036,ink,5);
  }
  rod(v(0,-.298,0),v(0,-.376,0),.11,gold,12);
  for(const [y,r,d,m]of [[-.209,1.817,.086,tail],[-.255,1.903,.087,stone],[-.319,1.99,.09,dry],[-.249,2.08,.064,blue]]){
    ring(0,y,-.412,r,d,.506,m,21,false,.742);
  }
  for(let i=0;i<19;i++){
    const p=j=>v(1.421*(j/9.5-1),.009,Math.sqrt(1.886**2-(1.421*(j/9.5-1))**2)-.412);
    quad(v(p(i).x,.009,.582),v(p(i+1).x,.009,.582),p(i+1),p(i),plinth);
    quad(p(i),p(i+1),p(i+1).add(Y.scale(.515)),p(i).add(Y.scale(.515)),blue);
  }
}
function spire(w){
  const u=w*.5;
  const a=v(-.154,-.176,27.396),b=v(w+.146,-.176,27.396),p=v(u,u,29.231);
  tri(a,b,p,blue);
  rod(a,p,.048,brass,6);
  rod(b,p,.047,brass,6);
  for(const t of [.2,.42,.62,.77]){
    const x=-.153*(1-t)+u*t,y=-.176*(1-t)+t*u,z=27.396+t*(29.231-27.396);
    rod(v(x,y-.029,z),v(w-x,y-.029,z),.023,clip,6);
  }
}
export function stCharles(){
  group('圣查尔斯旧消防钟楼 · Fire Hall no 3');
  elevations(clockBlock,lower);
  elevations(clockBlock,skirt);
  const [x,y]=centre;
  const crown=[[1548.813,-253.996],[1551.636,-253.961],[1551.605,-251.141],[1548.791,-251.163]];
  elevations(crown,lantern);
  elevations(crown,spire);
  B(x-.131,y-.141,29.114,x+.117,y+.136,29.364,brass);
  rod(v(x,y,29.263),v(x,y,34.069),.047,zinc,8,.034);
  rod(v(x,y,34.021),v(x,y,34.181),.077,brass,10);
}
