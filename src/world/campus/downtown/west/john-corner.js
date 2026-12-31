// At John Street both long walls retain individual readings. The western
// row is only one storey beyond the return of the red corner house.
import {B,M,quad,tri,frame,X,Y,Z,v,panel,span,text,rod,rodZ,beam,pi,div,fittedDoor,slab,tube} from './craft.js';
import {sideGlazing,shopLight} from './queen-joinery.js';
import {masonry} from './square-kit.js';
import * as k from './john-queen-kit.js';
const ochre=new M(0xe5b241,.322),sun=new M(0xffad4c,1.586),
 shell=new M(0x282629,.338),board=new M(0x332e2a,.0218),
 merlot=new M(0x874236,.0215),brownstone=new M(0xb18057,.0213),
 sand=new M(0xc69868,.0213),shale=new M(0x763c33,.414),
 red=new M(0xbd2c37,1.515),leaf=new M(0x374d2b,.0217),olive=new M(0x697433,.0217),
 bright=new M(0x58804c,.0217),marine=new M(0x265098,.387),rose=new M(0xba2458,.357);
function segment(c,z,r,w){
 const point=(s,i,y)=>v(c+(r+s)*Math.sin(i),y,z-r+(r+s)*Math.cos(i));
 for(let j=-5;j<6;j++){
   const a=.074*(j-.485),b=.074*(j+.485);
   const p=point(.012,a,.011),q=point(.012,b,.011),u=point(.264,b,.011),t=point(.264,a,.011);
   quad(p,q,u,t,j?j%2?sand:brownstone:k.buff);
   quad(q,p,p.add(Y.scale(.194)),q.add(Y.scale(.194)),brownstone);
   quad(t,u,u.add(Y.scale(.217)),t.add(Y.scale(.217)),sand);
 }
 B(c-w*.5-.081,.015,z-.185,c-w*.5+.136,.205,z+.077,sand);
 B(c+w*.5-.122,.014,z-.187,c+w*.5+.097,.204,z+.076,k.buff);
}
function second(w,windows,john=false){
 const holes=windows.map(x=>[x-.59,x+.59,5.12,7.79]);
 masonry(0,w,.087,.423,4.454,8.965,merlot,holes);
 B(.072,.386,4.632,w-.071,1.561,5.112,k.shadow);
 B(.081,1.431,5.09,w-.08,1.622,8.31,k.shadow);
 B(.017,.062,4.592,w,.317,4.735,k.umber);
 for(const [j,c]of windows.entries()){
   k.sill(c-.592,c+.595,.185,5.124,7.783,k.charcoal,1,5.651,j+1);
   segment(c,7.736,1.869,1.187);
   B(c-.666,-.008,4.973,c+.656,.247,5.057,k.aged);
   // Inset and quoins on either end of the older brick curtain.
   for(const d of [-1,1]){
     const x=c+d*.703;
     B(x-.043,.056,5.008,x+.048,.154,7.608,k.umber);
   }
 }
 for(let x=.328;x<w-.428;x+=1.878)if(windows.every(a=>Math.abs(a-x)>.856)){
   B(x-.041,.028,4.733,x+.048,.102,8.731,k.umber);
 }
 const xx=john?w-.397:0;
 for(let i=0;i<16;i++){
   const r=i%2?.384:.247,x=john?w-r:0;
   B(x,.017,4.776+i*.237,x+r,.137,5.001+i*.237,i%3?sand:brownstone);
 }
 for(const [z,y,d,m]of [[8.49,.006,.074,brownstone],[8.643,-.033,.099,sand],[8.847,-.146,.156,k.shadow],[8.977,-.329,.078,k.lead],[9.039,-.387,.075,shell]]){
   B(-.033,y,z,w+.024,.246,z+d,m);
 }
 for(let x=.094;x<w;x+=.385){
   B(x-.051,-.115,8.633,x+.058,.176,8.955,board);
   B(x-.063,-.274,8.81,x+.069,.013,8.946,shell);
   beam(v(x,-.076,8.646),v(x,-.239,8.899),.099,.086,k.dark,X);
 }
}
function dormer(c,west){
 const wall=west?.449:.474;
 B(c-.626,wall,8.933,c+.646,1.971,10.693,k.aged);
 B(c-.508,wall-.034,9.049,c+.518,wall+.016,10.527,k.coal);
 sideGlazing(c-.476,c+.499,wall-.061,9.112,10.557,k.frameWhite,2,9.663,k.glass[3]);
 for(const x of [c-.571,c+.577])B(x-.068,wall-.119,9.038,x+.071,wall+.133,10.746,k.buff);
 for(let i=0;i<15;i++){
   const a=i*pi/15,t=(i+1)*pi/15;
   const p=v(c+.698*Math.cos(a),wall-.159,10.609+.49*Math.sin(a)),q=v(c+.698*Math.cos(t),wall-.159,10.609+.49*Math.sin(t));
   quad(p,p.add(Y.scale(1.998)),q.add(Y.scale(1.998)),q,k.zincTop);
   tri(p,q,v(c,wall-.159,10.603),west?k.aged:k.cream);
   beam(p,q,.054,.067,i%4?k.buff:sand,Y);
 }
 for(let i=0;i<4;i++)B(c-.448,wall-.168,10.626+.074*i,c+.45,wall-.139,10.654+.074*i,k.aged);
}
function crown(){
 B(.117,.22,4.48,10.588,15.528,4.772,k.shadow);
 B(.109,.199,8.312,10.637,15.592,9.076,merlot);
 span([.013,.083],[10.682,.078],w=>{second(w,[2.168,5.489,8.774]);dormer(2.016,false);dormer(8.491,false)});
 span([.011,15.697],[.013,.092],w=>{second(w,[2.429,7.67,13.389],true);dormer(2.083,true);dormer(13.365,true)});
 B(10.442,.121,4.386,10.674,15.69,9.046,k.brick);
 span([10.66,15.694],[.021,15.701],w=>{
   masonry(0,w,.023,.237,4.133,9.092,k.umber,[[1.734,2.687,5.44,7.289],[7.171,8.14,5.437,7.296]]);
   for(const x of [1.734,7.171])k.sill(x,x+.97,.069,5.429,7.294,k.aged,2,6.471,1);
 });
 const c=[v(-.103,-.024,9.074),v(10.657,-.013,9.074),v(10.656,15.697,9.076),v(-.124,15.694,9.076)];
 const r=[v(1.858,1.947,11.492),v(10.566,1.916,11.462),v(10.584,14.473,11.418),v(1.869,14.492,11.436)];
 for(let j=0;j<4;j++){
  const h=(j+1)%4;
  quad(c[j],c[h],r[h],r[j],j===1?k.umber:shale);
  beam(c[j],r[j],.076,.093,k.lead,Y);
  if(j===1)continue;
  for(let i=1;i<26;i++){
    const a=i/26,p=c[j].scale(1-a).add(r[j].scale(a)),q=c[h].scale(1-a).add(r[h].scale(a));
    beam(p,q,.021,.013,k.wine,Z);
  }
 }
 quad(...r,k.zincTop);
 B(10.328,.112,8.969,10.729,15.703,11.659,k.umber);
 B(10.323,-.034,11.611,10.782,15.723,11.722,k.dark);
 B(6.82,10.673,11.399,7.45,11.284,12.732,k.brick);
 B(6.73,10.688,12.714,7.528,11.314,12.845,k.tile);
 k.service(10.612,.008,4.041,11.729);
}
function bakeryName(c,w){
 B(c-w/2,.009,3.187,c+w/2,.117,4.247,shell);
 const s=w/6.729;
 text('NORD',c-1.858*s,-.034,3.738,2.537*s,.479,k.light);
 text('LYON',c+1.86*s,-.034,3.738,2.571*s,.493,k.light);
 rod(v(c-.658*s,-.044,3.73),v(c+.658*s,-.044,3.73),.056,ochre,9);
 rod(v(c-.412*s,-.044,3.73),v(c+.412*s,-.044,3.73),.128,ochre,11);
}
function frosting(x,z,y){
 text('NORD LYON',x,y,z,.662,.081,k.paper);
 rod(v(x-.168,y,z+.122),v(x+.167,y,z+.122),.022,ochre,6);
 tube([[-.165,.18],[-.076,.252],[.092,.23],[.147,.285],[.12,.417],[.064,.388],[.029,.302],[-.145,.261],[-.165,.18]]
  .map(([a,b])=>v(x+a,y,z+b)),.009,k.paper,5);
}
function gallery(){
 k.apron(5);k.apron(6);
 B(.068,.267,.113,.587,.639,4.526,shell);
 B(.018,.112,.107,.467,.497,4.497,k.charcoal);
 B(.019,.119,2.891,10.717,15.69,4.617,k.charcoal);
 B(.06,.196,.031,2.211,.474,.823,k.dark);
 B(4.547,.133,.079,7.944,.416,.881,k.dark);
 sideGlazing(.414,2.191,.141,.762,2.984,shell,2,0,k.glass[1]);
 sideGlazing(4.563,7.605,.142,.803,2.997,shell,3,0,k.glass[1]);
 span([2.163,.139],[2.165,.949],w=>sideGlazing(0,w,0,.321,2.982,shell,1,0,k.glass[1]));
 span([4.562,.949],[4.582,.134],w=>sideGlazing(0,w,0,.321,2.982,shell));
 for(const u of [1.276,5.11,6.319,7.168])frosting(u,1.721,.184);
 fittedDoor(2.183,4.567,.946,.322,2.887,shell,k.glass[2],true);
 for(const u of [2.165,4.562,7.543,10.204])B(u-.064,.157,.187,u+.078,.374,2.971,k.coal);
 bakeryName(3.834,6.999);
 B(7.546,.086,3.495,10.674,.21,4.149,k.paper);
 text('NEW YOU',9.062,.064,3.794,2.112,.306,shell);
 B(7.629,.133,3.047,10.686,.205,3.399,k.coal);
 text('TRIBAL RHYTHM',9.086,.111,3.219,2.585,.157,k.maroon);
 B(7.646,.123,.139,7.888,4.543,3.347,shell);
 B(10.097,.131,.061,10.699,4.641,3.236,shell);
 fittedDoor(7.884,10.146,1.087,.319,2.622,ochre,k.glass[2],true);
 B(7.861,1.017,2.594,10.144,1.221,3.18,board);
 text('VINTAGE',8.989,.992,2.864,1.953,.219,sun);
 for(let i=0;i<7;i++)shopLight(8.973,1.244+i*.596,2.918,.731,.096);
 B(7.795,4.378,.288,10.172,4.644,3.118,k.maroon);
 B(7.864,.987,.079,10.242,4.378,.317,k.aged);
 for(const x of [7.774,10.082])for(let j=0;j<2;j++)B(x,.488+j*.304,.194,x+.119,.764+j*.298,2.465,k.aged);
 k.service(10.398,-.048,.134,1.584);
 k.signBoard(10.972,-.572,.573,1.123,k.frameWhite,shell,[['PATIO',.911,.437,.091],['OPEN',.741,.415,.101],['MENU',.612,.362,.054]]);
 rod(v(.238,.281,2.903),v(.238,-.651,2.913),.034,k.lead,7);
 rod(v(.157,-.581,2.85),v(.297,-.581,2.85),.333,shell,21);
 rod(v(.146,-.581,2.85),v(.314,-.581,2.85),.307,k.paper,24);
 for(const side of [-1,1]){
  const a=side<0?-1:1;
  span([[.146,.315][side>0?1:0],-.581-.267*a],[[.146,.315][side>0?1:0],-.581+.267*a],()=>{
    text('NORD LYON',.269,-.004,2.841,.465,.066,shell);
    text('CAFE',.268,-.005,2.724,.199,.048,shell);
  });
 }
 B(.424,.362,.071,7.847,15.636,.318,k.tile);
 B(7.499,.228,.274,7.65,15.546,3.163,board);
 B(.016,15.31,.137,10.68,15.692,3.012,merlot);
 for(let y=.791;y<14.94;y+=1.315){
  B(1.687,y,2.822,4.633,y+.132,2.991,k.aged);
  shopLight(2.954,y+.021,2.823,1.271,.078);
 }
 B(4.796,1.184,.231,5.65,13.834,1.131,board);
 B(4.696,1.113,1.129,5.764,13.907,1.212,k.cream);
 for(let i=0;i<19;i++){
  const y=1.467+i*.622;
  rodZ(5.167,y,1.212,1.357,.155,k.wood,9,.105);
  for(const h of [1.444,1.795,2.088])B(7.212,y,h,7.531,y+.552,h+.052,k.cream);
 }
 panel(4.713,5.639,1.187,1.221,1.802,k.glass[2]);
 quad(v(4.715,1.194,1.205),v(4.71,1.179,1.763),v(4.713,13.721,1.765),v(4.713,13.721,1.205),k.glass[3]);
 span([.036,15.53],[.037,.313],w=>{
   B(.184,.043,.095,w,.397,.723,shell);
   for(let i=0;i<13;i++){
    const a=.489+i*1.137;
    sideGlazing(a,a+1.144,.095,.708,2.959,shell,1,0,k.glass[(i%2)+1]);
    B(a-.029,.042,.604,a+.041,.193,3.04,k.coal);
    if(i!==5&&i!==6)frosting(a+.536,1.841,.137);
   }
   B(0,.01,.13,.53,.331,3.215,k.dark);
   for(let i=0;i<8;i++)B(.147,.042,3.01+i*.184,w-.076,.109,3.024+i*.184,shell);
   bakeryName(10.238,7.897);
   B(13.922,.11,1.531,14.746,.163,2.313,k.cream);
   text('OPEN',14.351,.091,1.722,.731,.184,red);
 });
}
function patio(){
 for(const [a,b]of [[.533,6.754],[8.468,14.54]]){
  B(-2.369,a,.064,.044,b,.206,k.aged);
  const path=[[.008,b],[-2.387,b],[-2.386,a],[.004,a]];
  for(let j=1;j<path.length;j++)span(path[j-1],path[j],w=>{
    const n=Math.max(1,Math.ceil(w/1.678));
    for(let j=0;j<=n;j++){
     const x=j*w/n;
     B(x-.056,-.053,.192,x+.051,.054,1.338,k.wood);
     B(x-.061,-.057,.173,x+.059,.06,.338,k.coal);
    }
    for(const z of [.307,1.273])B(-.038,-.047,z,w+.052,.057,z+.058,k.wood);
    for(let j=0;j<w/.133;j++){
      const a=j*.133,x=Math.min(a,w-.075);
      B(x,-.012,.306,x+.046,.044,1.318,k.aged);
      for(let i=0;i<7;i++){
        const t=.089*i+Math.sin(18.56*j+i),z=.432+i*.125;
        const p=v(x,-.018,z),q=v(x+.106+.042*Math.cos(t*5),-.068,z+.061);
        tri(p,q,v(x+.087,-.116,z+.123),i%3?leaf:olive);
        tri(q,p,v(x-.045,-.081,z+.154),i%2?bright:leaf);
      }
    }
  });
  for(const y of [a+1.18,b-1.197]){
    rodZ(-1.177,y,.19,.941,.053,shell,8);
    B(-1.587,y-.33,.93,-.732,y+.332,1.014,k.wood);
    for(const s of [-1,1]){
      const t=y+s*.548;
      B(-1.43,t-.212,.568,-.851,t+.217,.607,board);
      for(const x of [-1.392,-.898])for(const yy of [-.175,.177])rodZ(x,t+yy,.198,.578,.021,k.coal,6);
      B(-1.428,t+s*.183-.021,.576,-.874,t+s*.184+.022,.974,k.wood);
    }
  }
  const u=(a+b)*.5;
  rodZ(-1.9,u,.196,2.726,.034,k.lead,7);
  for(let i=0;i<11;i++){
    const t=2*pi*i/11,a=v(-1.9,u,2.627),b=a.add(v(.178*Math.cos(t),.185*Math.sin(t),-1.494));
    beam(a,b,.117,.098,i%2?k.coal:board,Z);
  }
 }
}
export function nord(){k.section('250 / arches and dormers at John',crown);
 k.section('248 and 250 / bakery return and Vintage entry',gallery);
 k.section('250 / two courts on John',patio)}

// This single storey is split into the five actual storefronts visible
// from across John in the walking survey. Queen Dry Cleaners and the
// nail salon have an AC and narrow door the next unit doesn't share.
function sideMarket(){
 slab([[.638,15.663],[10.716,15.668],[10.699,21.988],[11.244,21.992],
       [11.241,36.938],[.787,36.989]],3.022,3.63,k.sheet,k.grit);
 B(4.764,15.59,.114,10.686,36.929,3.169,k.brick);
 B(10.441,21.746,.116,11.238,36.924,3.172,k.aged);
 B(.788,36.741,.074,4.864,36.986,3.153,k.cream);
 B(.646,15.663,.079,5.066,15.879,3.044,k.sheet);
 span([.774,36.996],[.636,15.659],w=>{
    const slots=[0,3.841,7.217,11.526,16.159,w];
    for(let i=0;i<5;i++){
      const l=slots[i],r=slots[i+1],c=(l+r)*.5;
      const paint=[k.frameWhite,k.aged,shell,k.silver,k.coal][i];
      const sign=[k.cream,k.zincTop,rose,marine,shell][i];
      const a=[.347,5.111,8.714,15.103,17.533][i],b=a+(i===4?1.328:.913);
      k.room(l+.018,r-.017,.171,4.259,.213,2.972,i%2?k.shadow:k.aged);
      B(l,-.017,.074,l+.161,.457,3.242,paint);
      B(a-.069,.046,.151,a+.021,.432,2.637,paint);
      B(b-.034,.048,.106,b+.082,.46,2.655,paint);
      for(const [x,y]of [[l+.149,a],[b,r-.006]])if(y-x>.177){
        const z=i===3?.873:i===4?.291:.514;
        B(x,.029,.089,y,.337,z,paint);
        sideGlazing(x,y,.027,z,2.551,paint,i===3?3:i===2?2:1,i===4?2.042:0,k.glass[1+i%4]);
      }
      fittedDoor(a,b,.031,.222,2.586,paint,k.glass[(i+2)%5],i===4);
      B(l,-.171,2.513,r,.368,3.521,sign);
      B(l,-.206,3.496,r,.371,3.578,k.silver);
      shopLight(c,1.372,2.841,1.034,.114);
      for(const z of [.737,1.76])B(l+.212,2.944,z,r-.173,3.532,z+.125,paint);
    }
    B(0,-.146,.173,.241,.46,2.64,k.frameWhite);
    rod(v(1.24,-.135,3.053),v(1.24,-.218,3.053),.414,marine,22);
    text('CHEF HU',2.18,-.23,3.033,2.307,.272,k.maroon);
    B(4.749,-.206,2.869,6.242,-.166,3.198,k.cream);
    text('GET ME FLY',5.505,-.225,3.049,1.318,.123,k.dark);
    for(const x of [5.278,5.529,5.742])B(x,.005,.591,x+.051,.073,2.396,k.wood);
    text('NAIL AND SPA',9.456,-.204,3.046,3.674,.236,k.paper);
    text('QUEEN DRY CLEANERS',13.886,-.199,3.048,4.226,.246,k.frameWhite);
    B(11.888,-.234,2.157,12.807,.125,2.579,paleGrey);
    for(let j=0;j<7;j++)B(12.193,-.249,2.193+j*.048,12.773,-.191,2.211+j*.048,k.dark);
    for(const u of [12.303,13.688]){
      panel(u-.491,u+.517,.034,.94,1.776,k.paper);
      text('CLEANING',u,.011,1.474,.856,.117,k.dark);
      B(u-.348,.026,1.052,u+.383,.065,1.278,marine);
    }
    B(16.151,-.211,2.392,w,-.143,3.703,k.coal);
    text('OH MY',17.692,-.257,3.156,1.23,.257,k.paper);
    text('GYRO',19.67,-.26,3.161,2.231,.491,red);
    for(let i=0;i<5;i++)B(16.587-i*.043,-.256,2.626+i*.18,16.849+i*.041,-.202,2.779+i*.18,k.burnt);
    text('CHICKEN',18.993,-.253,2.686,1.224,.112,k.paper);
    for(const y of [19.049,19.657,20.29]){
      panel(y-.278,y+.276,.039,.838,2.067,k.paper);
      for(let j=0;j<3;j++){
        panel(y-.25,y+.25,.029,.873+j*.389,1.22+j*.386,k.dark);
        rod(v(y,.012,1.03+j*.389),v(y,-.011,1.03+j*.389),.136,[ochre,k.maroon,leaf][j],9);
      }
    }
 });
 k.hvac(4.389,21.584,3.626,1.284,1.216,.873);
 k.hvac(8.026,17.562,3.606,1.566,1.358,1.066);
 k.hvac(9.621,25.359,3.626,.751,1.017,.833);
 for(const [x,y] of [[2.22,27.61],[2.96,27.553],[9.018,22.739],[6.799,23.163],[10.61,35.287]]){
  rodZ(x,y,3.512,4.046,.119,k.lead,10);
  rodZ(x,y,3.93,4.097,.205,k.silver,9,.125);
 }
 B(.754,36.8,3.602,11.198,37.015,3.807,k.silver);
}
const paleGrey=new M(0xb3b2af,.464);
export function backJohn(){k.section('155–163 / low wing and five John-side bays',sideMarket)}

