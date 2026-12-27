// Japan Sushi, 482 Bloor St W. Local +y enters the deep east-facing
// side lights of the tiled passage. Ground floor and oriel from MLS
// C13788538, 6ix Retail 3 March 2025 and the adjacent bicycle shop.
import {B,v,pair,rod,quad,tri,panel,glazing,lead,brass,oak,Y,Z,place,span,emitter} from '../bloor/detail.js';
import {colour,metal,ebony,bone,walnut,maple,lemon,wine,jade,bar,disc,loop,frame} from './shop-millwork.js';
import {typeLine as type} from './shop-type.js';
import {plant,register,bottle} from './shop-room.js';
import {sushiEntry} from '../../../../simulation/campus/sushi-entry.js';

const {left:L,right:R,depth:D,floor:F}=sushiEntry;
const S=1.146,T=2.841,top=3.864;
const blue=colour(0x29344c,.417),navy=colour(0x1e2440,.419),sky=colour(0x425374,.432),
  cedar=colour(0x9c623f,.0218),honey=colour(0xba7d4e,.0218),pine=colour(0xd9a671,.0218),
  pale=colour(0xe6cdaf,.0216),milk=colour(0xf0ede3,.0216),pearl=colour(0xd9d5cf,.434),
  slate=colour(0x474341,.42),clay=colour(0x98543c,.0215),ashlar=colour(0xd2c8b8,.0216),
  ketchup=colour(0xc64739),leaf=colour(0x557448),plum=colour(0x643534,.0218),
  saffron=colour(0xef852b,.0219),cherry=colour(0x7e2828,.0219),coral=colour(0xb8393b),
  oatmeal=colour(0xdabd84,.0219),black=colour(0x242024,.42),print=colour(0x2b2436),
  neon=colour(0xed419a,1.64),lamp=colour(0xffd293,1.71),flash=colour(0xcacdc3,.473),
  room=colour(0x5b4a3b,.37919),office=colour(0x484943,.37916),clear=glazing(-6),
  boards=[honey,cedar,maple,cedar,pine,honey],paint=[colour(0xe7e2d9,.0216),ashlar,pale,milk];

// From the 6ix Retail west view, the third-storey windows of 480 and
// 482 are white, unlike the dark shop windows and iron guard below.
const stone=colour(0xb19a7c,.0216),lintel=colour(0xb89f87,.0216),
  bronze=colour(0x48393a,.411),copper=colour(0x693e32,.417),brick=colour(0x713a31,.0215),
  sand=colour(0xd6bf99,.0216),grey=colour(0x77736e,.414),shade=colour(0xa8a28e,.0219),
  upper=glazing(-7);
function reveal(l,r,s,t,bg,drop){
  B(l,.004,s-.045,r,1.435,s+.018,stone);
  B(l,.005,t-.015,r,1.425,t+.03,ashlar);
  for(const x of [l,r])B(x-.016,.003,s,x+.016,1.439,t,bronze);
  panel(l,r,1.433,s,t,bg);
  if(drop){
    const h=t-(t-s)*drop;
    B(l+.081,.304,h,r-.072,.332,t-.06,shade);
    for(let k=h+.068;k<t-.087;k+=.074)panel(l+.082,r-.076,.292,k,k+.009,ashlar);
    B(l+.065,.277,h-.029,r-.062,.322,h+.009,milk);
    rod(v(l+.108,.251,t-.111),v(l+.108,.261,h-.219),.006,ebony,5);
  }else{
    for(const x of [l+.062,r-.359])for(let j=0;j<8;j++){
      const u=x+j*.036,a=j%2?.321:.375,b=j%2?.375:.321;
      quad(v(u,a,s+.079),v(u+.037,b,s+.071),v(u+.037,b,t-.062),v(u,a,t-.062),j%3?milk:ashlar);
    }
  }
}
function sash(l,r,s,t,join,drop){
  reveal(l,r,s,t,drop>.5?room:office,drop);
  frame(l,r,.059,s,t,.068,join,.107);
  panel(l,r,.146,s,t,upper);
  B(l+.053,.037,s+.803,r-.053,.184,s+.852,join);
  B(l+.12,.045,s+.018,r-.11,.111,s+.078,pearl);
}
function upperPair(no,w,mid,h,m){
  const single=no===482,s=mid+.355,t=h-.838;
  panel(0,w,0,mid,s,m);panel(0,w,0,t,h,m);
  const c=w*.496;
  const xs=single?[[c-1.046,c],[c,c+1.046]]:[[w*.286-.511,w*.286+.511],[w*.713-.511,w*.713+.511]];
  let edge=0;
  for(const [i,[l,r]]of xs.entries()){
    panel(edge,l,0,s,t,m);
    sash(l,r,s,t,pearl,single?[.719,.531][i]:[.345,0][i]);
    edge=r;
    if(!single||!i){
      const end=single?xs[1][1]:r;
      B(l-.082,-.084,s-.127,end+.082,.149,s-.056,stone);
      B(l-.095,-.131,s-.067,end+.091,.171,s+.012,lintel);
    }
    for(let j=0;j<10;j++){
      const x=l+(r-l)*j/10;
      B(x,-.033,t,x+(r-l)*.1-.007,.089,t+.184,j%3?brick:m);
    }
    for(const x of [l+.044,r-.076])B(x,-.011,s+.04,x+.036,.078,t-.021,milk);
  }
  panel(edge,w,0,s,t,m);
  B(.013,-.071,h-.364,w-.015,.081,h-.284,brick);
  B(.001,-.113,h-.166,w-.002,.135,h-.073,m);
  B(.002,-.17,h-.087,w-.004,.281,h+.052,lead);
}
function ironGuard(w,z,h,m){
  const mid=6.963,c=w*.502,l=c-1.211,r=c+1.211,s=z+.133,t=mid-.373;
  upperPair(480,w,mid,h,m);
  panel(0,l,0,z,mid,m);panel(r,w,0,z,mid,m);
  panel(l,r,0,z,s,m);panel(l,r,0,t,mid,m);
  reveal(l,r,s,t,office,0);
  panel(l,r,.103,s,t,upper);
  frame(l,r,.012,s,t,.083,slate,.128);
  const u=t-.436;
  B(l,-.007,u-.061,r,.112,u+.04,black);
  B(l,.241,u+.036,r,.278,t-.037,shade);
  B(c-.046,-.011,s,c+.046,.152,u,slate);
  for(const x of [c-.103,c+.085])bar(x,-.03,s+.927,.235,.014,pearl,7);
  B(l-.189,-.109,z+.01,r+.189,.132,s+.044,ashlar);
  B(l-.184,-.247,s-.066,r+.173,.119,s+.028,slate);
  for(let j=0;j<20;j++){
    const x=l-.096+j*(r-l+.192)/19;
    B(x-.014,-.229,s+.016,x+.014,-.193,s+.926,black);
    if(j%4===0)B(x-.021,-.242,s+.742,x+.021,-.181,s+.795,grey);
  }
  for(const x of [l-.108,r+.108]){
    B(x-.025,-.249,s,x+.025,.017,s+.086,black);
    B(x-.027,-.254,s+.913,x+.028,.018,s+.979,metal);
  }
  for(const a of [s+.044,s+.79,s+.936])B(l-.134,-.254,a,r+.134,-.192,a+.04,black);
  B(l-.149,-.265,s+.962,r+.149,-.179,s+.989,grey);
  B(l-.061,-.083,t+.009,r+.095,.062,t+.249,bronze);
  for(let j=0;j<17;j++){
    const x=l-.035+j*.146;
    B(x,-.104,t+.025,x+.127,-.067,t+.244,j%3?bronze:copper);
  }
  // Small whitish box at the west end of the rail.
  B(l-.067,-.424,s+.862,l+.444,-.009,s+1.211,ashlar);
  for(let j=0;j<8;j++)B(l-.014,-.436,s+.903+.033*j,l+.401,-.412,s+.921+.033*j,shade);
  for(let k=0;k<4;k++)B(w-.189,-.071,z+.377+k*1.421,w-.104,.046,z+.451+k*1.421,lead);
  rod(v(w-.144,-.046,z+.103),v(w-.144,-.048,h-.179),.019,grey,6);
}

// Tall dark glazing projects from the Inti frontage. The side face spans
// both storeys with a narrow floor rail. Recessed returns and room floors
// stop at the inner polygon, clear of the glazing.
function tallBay(w,z,h,m){
  const a=w*.274,b=w*.738,s=z+.234,t=h-.722,mid=6.963,d=.762;
  const pts=[[a,0],[a+.145,-d],[b-.145,-d],[b,0]];
  B(a,.004,s,b,1.607,t,office);
  for(const j of [0,1]){
    const lo=j?mid:s,top=j?t:mid;
    B(a+.104,-d+.083,lo-.057,b-.109,.063,lo+.051,j?slate:stone);
    const x=j?a+.341:b-.828;
    B(x,-.386,lo+.091,x+.475,-.011,lo+.499,walnut);
    if(j)plant(x+.279,-.173,lo+.499,.521,clay);
    else for(let i=0;i<4;i++)B(x+.07+i*.082,-.329,lo+.498,x+.143+i*.082,-.068,lo+.731+.058*(i%3),[cedar,ashlar,sky,shade][i]);
    B(a+.264,-.223,top-(j?.703:.997),b-.256,-.164,top-.069,j?shade:ashlar);
    for(let k=0;k<9;k++){
      const axis=a+.286+k*.245;
      B(axis,-.242,top-(j?.689:.977),axis+.012,-.189,top-.095,j?ashlar:shade);
    }
  }
  for(let i=0;i<3;i++)span(pts[i],pts[i+1],r=>{
    panel(0,r,.044,s,t,upper);
    B(0,-.057,s-.184,r,.067,s+.022,bronze);
    B(0,-.073,s-.211,r,.134,s-.158,ashlar);
    B(-.023,-.066,t-.052,r+.027,.077,t+.059,lead);
    for(const x of [0,r])B(x-.035,-.051,s,x+.035,.082,t,bronze);
    B(0,-.034,mid-.056,r,.092,mid+.051,slate);
    if(i!==1)for(const a of [mid-.543,t-.77])B(0,.029,a,r,.098,a+.036,grey);
  });
  for(const [wz,up]of [[s-.205,false],[t+.054,true]]){
    const p=pts.map(([x,y])=>v(x,y,wz));
    if(!up)p.reverse();
    quad(...p,up?lead:stone);
  }
  panel(a,b,0,t,h,m);panel(a,b,0,z,s,m);
  // Small square west light above the shared line with 480.
  const l=.541,r=1.148,u=z+1.14;
  panel(0,l,0,z,h,m);panel(r,a,0,z,h,m);panel(l,r,0,z,u,m);panel(l,r,0,u+.809,h,m);
  reveal(l,r,u,u+.809,room,.641);
  panel(l,r,.151,u,u+.809,upper);
  frame(l,r,.046,u,u+.809,.049,bronze,.124);
  B(l-.043,-.079,u-.094,r+.047,.151,u,stone);
  B(l-.034,-.081,u+.809,r+.044,.072,u+.958,brick);
  B(.175,-.091,z,.307,.066,h-.427,brick);
  // Slim pale border facing the adjoining dark brickwork.
  const left=b+.277,right=w-.372;
  for(const [lo,hi]of [[z,mid],[mid,h]]){
    const a=lo+.423,t=hi-.735;
    panel(b,left,0,lo,hi,m);panel(right,w,0,lo,hi,m);
    panel(left,right,0,lo,a,m);panel(left,right,0,t,hi,m);
    sash(left,right,a,t,ashlar,hi===h?.318:.784);
    B(left-.091,-.093,a-.11,right+.12,.051,a+.032,sand);
    B(left-.103,-.104,t-.023,right+.081,.043,t+.157,pale);
    for(const x of [left-.062,right+.013])B(x,-.076,a,x+.063,.068,t,lintel);
  }
  // A deep projecting cornice with exposed underside brackets.
  B(.005,-.129,h-.501,w-.005,.121,h-.396,brick);
  for(let j=0;j<11;j++){
    const x=.184+j*(w-.368)/10;
    B(x-.061,-.212,h-.413,x+.061,.052,h-.241,copper);
    B(x-.087,-.344,h-.312,x+.086,.061,h-.191,bronze);
    B(x-.103,-.476,h-.236,x+.102,.049,h-.143,copper);
  }
  B(.013,-.452,h-.194,w-.011,.075,h-.124,bronze);
  B(.005,-.526,h-.132,w-.005,.131,h-.027,copper);
  B(.002,-.561,h-.046,w-.002,.236,h+.048,lead);
}
function artPair(w,z,h,m){
  const split=6.927,l=.908,r=w-.744;
  for(const [i,[a,b]]of [[z,split],[split,h]].entries()){
    const s=a+.385,t=b-.753;
    panel(0,l,0,a,b,m);panel(r,w,0,a,b,m);
    panel(l,r,0,a,s,m);panel(l,r,0,t,b,m);
    B(l-.133,-.139,s-.103,r+.117,.158,s+.028,sand);
    B(l-.101,-.111,t-.009,r+.122,.133,t+.165,sand);
    for(let j=0;j<3;j++){
      const u=l+j*(r-l)/3,v=u+(r-l)/3;
      sash(u,v,s,t,bronze,[[.2,.639,.506],[.692,0,.328]][i][j]);
      B(u-.052,-.071,s,u+.057,.098,t,pale);
      B(u-.091,-.123,t-.104,u+.108,.041,t+.054,sand);
    }
    B(r-.059,-.082,s,r+.072,.08,t,lintel);
    for(const x of [l-.118,r+.085])for(let k=0;k<4;k++){
      const u=s+k*(t-s)/4;
      B(x-.049,-.109,u,x+.052,.045,u+(t-s)/4-.008,ashlar);
    }
  }
  B(.016,-.074,z+.041,.188,.068,h-.542,brick);
  B(.01,-.153,h-.592,w-.014,.167,h-.067,lintel);
  B(.013,-.131,h-.649,w-.013,.089,h-.57,bronze);
  B(.001,-.173,h-.081,w-.001,.17,h+.079,lead);
}
export function sushiUpper(no,w,z,h,m){
  if(no===476)return tallBay(w,z,h,m);
  if(no===474)return artPair(w,z,h,m);
  if(no===480)return ironGuard(w,z,h,m);
  if(no!==482)throw new Error('Unexpected Bloor address '+no);
  upperPair(no,w,6.963,h,m);
  oriel(w,z,6.963,m);
}

function oriel(w,z,h,m){
  const x=w*.496,a=x-1.421,b=x+1.421,depth=.548,s=z+.527,t=h-.366;
  panel(0,a,0,z,h,m);panel(b,w,0,z,h,m);panel(a,b,0,t,h,m);
  B(.005,-.128,z-.021,w-.005,.091,z+.104,blue);
  B(.011,-.158,z+.092,w-.008,.144,z+.133,sky);
  B(a,.001,z,b,1.573,s,walnut);
  B(a,1.514,s,b,1.609,t,office);
  for(const side of [a,b-.028])B(side,.008,s,side+.028,1.576,t,slate);
  B(a,-.006,t,b,1.533,t+.07,ashlar);
  for(const side of pair){
    const l=side<0?a+.011:b-.761;
    for(let j=0;j<12;j++){
      const u=l+.061*j,d=.266+.063*(j%2),r=.329-.063*(j%2);
      quad(v(u,d,s+.048),v(u+.062,r,s+.052),v(u+.062,r,t),v(u,d,t),j%2?ashlar:milk);
    }
    const u=side<0?x-.969:x+.019,r=u+.95,c=side<0?t-.546:t-.873;
    B(u,.185,c,r,.211,t,ashlar);
    B(u-.009,.177,c-.023,r+.009,.206,c+.012,pearl);
    for(let k=c+.036;k<t;k+=.079)panel(u,r,.161,k,k+.007,milk);
    rod(v(r-.078,.119,c-.179),v(r-.078,.119,t-.083),.006,slate,4);
  }
  B(x-.687,.307,s+.036,x+.672,.728,s+.14,walnut);
  plant(x+.304,.522,s+.14,.373,cedar);
  const outline=[[a,0],[a+.461,-depth],[b-.461,-depth],[b,0]];
  for(let k=0;k<3;k++)span(outline[k],outline[k+1],d=>{
    B(0,-.012,z+.076,d,.072,s,blue);
    B(0,-.04,z+.096,d,.092,z+.126,navy);
    const flutes=Math.ceil(d/.113);
    for(let i=0;i<flutes;i++){
      const u=d*i/flutes;
      B(u+.004,-.023,z+.138,u+d/flutes-.006,.034,s-.046,[blue,sky,blue,navy][(i+k)%4]);
    }
    B(-.036,-.073,s-.052,d+.033,.098,s+.039,navy);
    B(-.035,-.079,t-.059,d+.035,.096,t+.09,bronze);
    B(-.064,-.163,t+.032,d+.063,.092,t+.106,copper);
    B(-.069,-.182,t+.102,d+.067,.114,t+.147,bronze);
    for(let u=.054;u<d;u+=.12)B(u-.022,-.141,t-.029,u+.021,.044,t+.048,walnut);
    for(const u of [0,d])B(u-.046,-.057,s,u+.046,.08,t,black);
    const n=k===1?2:1;
    for(let i=0;i<n;i++){
      const l=d*i/n,r=d*(i+1)/n;
      panel(l,r,.045,s,t,glazing(-7));
      frame(l,r,-.027,s,t,.046,slate,.084);
      if(k===1)B(l,-.031,s+.066,r,.087,s+.097,bronze);
    }
  });
  const a1=v(a,0,z+.084),b1=v(b,0,z+.084),a2=v(a+.461,-depth,z+.084),b2=v(b-.461,-depth,z+.084);
  quad(a1,b1,b2,a2,navy);
  const lift=Z.scale(t-z);
  quad(a1.add(lift),a2.add(lift),b2.add(lift),b1.add(lift),lead);
  for(let j=0;j<5;j++){
    const x=w-.417-j*.131;
    B(x-.112,-.054,h-.587+j*.117,x+.11,.049,h-.519+j*.117,brick);
  }
}

function fascia(w){
  B(.009,-.192,T,w-.008,.237,top,saffron);
  frame(.009,w-.008,-.223,T,top,.023,flash,.05);
  B(.004,-.279,top-.032,w-.004,.189,top+.049,navy);
  for(let i=0;i<10;i++)B(.089+i*.468,-.287,top-.032,.117+i*.468,-.257,top+.044,slate);
  const x=w*.566;
  type('Japan Sushi',x,-.219,T+.621,w*.793,.482,bone,4,.021,bone,.169);
  type('Japan Sushi',x,-.232,T+.622,w*.785,.454,print,4,.011,print,.169);
  type('416-531-5426',w-1.087,-.237,T+.193,1.747,.163,bone,1,.018,bone,.142);
  // Pick up the chopsticks and the red end of the maki in the 482 sign.
  const u=.404;
  disc(u,-.215,T+.407,.249,blue,20,.463);
  for(let i=0;i<9;i++){
    const a=Math.PI*i/8,b=Math.PI*(i+1)/8;
    const p=(t,h)=>v(u+Math.cos(t)*.237,-.244,h+T-.087*Math.sin(t));
    quad(p(b,.227),p(a,.227),p(a,.428),p(b,.428),i%2?navy:blue);
  }
  disc(u,-.253,T+.425,.239,black,24,.445);
  disc(u,-.258,T+.426,.187,bone,22,.435);
  disc(u,-.264,T+.426,.108,ketchup,16,.499);
  for(const [d,z]of [[.321,.899],[.418,.795]])
    rod(v(.238,-.268,T+.459),v(.238+d,-.272,T+z),.018,wine,6,.025);
  const n=29;
  for(let i=0;i<n;i++){
    const a=.23+i*(R-.23)/n,b=.23+(i+1)*(R-.23)/n,cloth=i%2?bone:coral;
    quad(v(a,-.209,T-.131),v(b,-.209,T-.131),v(b,-.043,T+.008),v(a,-.043,T+.008),cloth);
    B(a,-.209,T-.214,b,-.188,T-.129,cloth);
    B(a,-.216,T-.215,b,-.206,T-.199,i%2?ashlar:wine);
  }
  B(.231,-.222,T-.134,L+.052,-.198,T-.103,flash);
}
function menu(x,y,z,width,height){
  const l=x-width*.5,r=x+width*.5;
  B(l,y,z,r,y+.016,z+height,milk);
  for(let i=0;i<3;i++)for(let j=0;j<5;j++){
    const a=l+width*(i+.5)/3,h=z+height*(.866-.188*j),r=width*.093;
    disc(a,y-.006,h,r,walnut,8,.531);
    disc(a,y-.009,h,r*.77,bone,8,.47);
    disc(a,y-.012,h,r*.592,[ketchup,leaf,saffron,wine][(i+j*2)%4],8,.413);
    for(const f of [-.093,-.074])panel(a-r,a+r,y-.009,h+height*f,h+height*f+.006,black);
  }
}

// Front and west wall of the recessed doorway. Four panes face Bloor and
// three turn the corner towards the tiled passage. The right end of the
// side window is the black transom marked JAPAN SUSHI 482.
function glassWall(a,b,n,front){
  const dx=(b-a)/n;
  B(a,.033,.106,b,.147,S,cedar);
  for(let i=0;i<6;i++){
    const z=.176+.15*i;
    B(a,-.018,z,b,.069,z+.145,boards[front?i:5-i]);
  }
  if(front)for(const x of [a+.046,a+.312,a+.618,b-.918,b-.714,b-.465,b-.265,b-.055]){
    B(x-.026,-.075,.21,x+.027,-.005,S-.081,cedar);
    B(x-.038,-.094,S-.136,x+.039,-.059,S-.091,honey);
    for(const z of [.31,.974])rod(v(x,-.083,z),v(x,-.068,z),.009,brass,5);
  }
  B(a-.018,-.058,S-.069,b+.023,.185,S+.013,bone);
  B(a,-.017,T-.162,b,.158,T,clay);
  panel(a,b,.048,S,T-.133,clear);
  for(let j=0;j<=n;j++){
    const x=a+j*dx;
    B(x-.024,-.023,S,x+.024,.107,T-.078,pearl);
    B(x-.012,-.033,S,x+.012,-.013,T-.166,bone);
  }
  B(a,-.039,T-.168,b,.129,T-.116,bone);
  for(const z of [S+.01,S+.035,T-.199])B(a,.004,z,b,.061,z+.016,flash);
  if(front){
    const x=b-dx*.5;
    menu(x,.08,S+.063,dx-.096,.87);
    B(x-.266,.077,2.085,x+.271,.097,2.347,lemon);
    type('10',x-.148,.064,2.265,.104,.081,wine,1,.009,print,.15);
    rod(v(x-.089,.061,2.222),v(x-.016,.061,2.311),.006,wine,5);
    loop(x-.074,.061,2.289,.014,.005,wine,9);
    loop(x-.028,.061,2.239,.014,.005,wine,9);
    type('OFF',x+.111,.064,2.265,.192,.081,wine,1,.009,print,.15);
    type('CASH',x,.062,2.148,.214,.053,wine,1,.007);
    const c=b-dx*1.454;
    B(c-.332,.109,2.231,c+.332,.131,2.607,black);
    loop(c,.084,2.411,.328,.014,neon,28,.462);
    type('OPEN',c,.075,2.419,.509,.147,neon,1,.012,print,.137);
    for(const u of [c-.303,c+.303])rod(v(u,.107,2.609),v(u,.115,2.806),.008,black,4);
  }else menu(b-dx*.507,.079,S+.096,dx-.137,.927);
}
function gate(x,side){
  for(let j=0;j<7;j++){
    const u=x+.021*j*side;
    B(u-.009,-.057,.192,u+.009,.033,T-.15,pearl);
    B(u-.006,-.065,.208,u+.004,-.053,T-.167,flash);
    for(const z of [.397,1.137,1.886])B(u-.012,-.073,z,u+.014,.036,z+.017,steelGrey);
  }
  B(x-.017,-.116,.492,x+.019,.044,.591,brass);
  bar(x,-.114,.576,.059,.015,slate);
}
const steelGrey=colour(0x777878,.433);
function stonePassage(w){
  // Raised sill and grouted square pavers, then dark mat under the closed door.
  B(L-.029,0,.134,R+.033,D+.145,F-.009,ashlar);
  for(let j=0;j<6;j++)for(let i=0;i<3;i++){
    const x=L+i*(R-L)/3,d=D*j/6;
    B(x+.005,d+.005,F-.024,x+(R-L)/3-.005,d+D/6-.004,F,paint[(i+j*2)%4]);
  }
  for(let j=0;j<3;j++)B(L+.003+j*.39,-.024,.174,L+.387+j*.39,.029,F-.003,pale);
  B(L+.009,.083,F,R-.009,.639,F+.008,slate);
  for(let i=0;i<16;i++)B(L+.058+i*.067,.094,F+.006,L+.067+i*.067,.626,F+.011,black);
  B(R,0,.119,w,D+.066,T,ashlar);
  for(let k=0;k<15;k++){
    const z=.17+k*.177;
    B(R-.017,-.022,z,w-.018,.022,z+.165,paint[k%2?0:3]);
    for(let j=0;j<6;j++){
      const s=(j-(k%2)*.5)*.543,e=s+.535;
      if(s<D-.038)B(R-.021-(j%2)*.004,Math.max(.004,s),z,R+.027,Math.min(e,D),z+.164,paint[(j+k)%4===1?1:3]);
    }
  }
  B(L-.066,0,T-.051,R+.074,D,T+.079,cedar);
  for(let j=0;j<8;j++){
    const x=L+j*(R-L)/8;
    B(x,.006,T-.07,x+(R-L)/8-.006,D,T-.033,j%2?pine:honey);
  }
  for(let i=0;i<8;i++){
    const y=.177+i*.312;
    bar(L+.073,y,T-.203,.114,.016,black,6);
    bar(L+.073,y,T-.228,.069,.027,lamp,7,.021);
  }
  // Shop plaque fixed to the white return.
  place(v(R-.043,1.79),Y.scale(-1),()=>{
    B(-.246,-.025,1.563,.248,.043,1.872,pearl);
    type('Sushi',0,-.044,1.715,.407,.106,print,4,.014,print,.102);
    for(const x of [-.208,.211])for(const z of [1.594,1.832])rod(v(x,-.035,z),v(x,-.022,z),.012,slate,6);
  });
  const a=L+.122,b=R-.048;
  B(L-.103,D-.072,F,a,D+.076,T,black);
  B(b,D-.072,F,R+.069,D+.076,T,black);
  for(const z of [F,2.453,T-.149])B(a,D-.061,z,b,D+.054,z+.074,black);
  panel(a,b,D,F,T,clear);
  frame(a,b,D-.043,F+.059,2.453,.064,slate,.093);
  B(L-.063,D-.086,1.71,a-.018,D-.073,1.958,bone);
  for(const [i,t]of ['JAPAN','SUSHI','482'].entries())type(t,L+.018,D-.095,1.906-.073*i,.139,.043,print,1,.008);
  for(const z of [1.285,1.669])rod(v(a+.101,D-.016,z),v(a+.101,D-.152,z),.019,flash,7);
  bar(a+.101,D-.152,1.255,.446,.021,flash,9);
  B(b-.364,D-.091,2.355,b-.052,D+.019,2.429,steelGrey);
  rod(v(b-.276,D-.108,2.391),v(b-.443,D-.06,2.511),.014,slate,6);
  const mid=(a+b)/2;
  type('JAPAN SUSHI',mid,D-.081,1.506,.646,.047,bone,1,.008);
  // Interior vestibule. Floral screening below the sidelights.
  place(v(L-.039,D),Y,()=>{
    panel(0,1.183,.032,F,T,clear);
    for(const x of [0,1.18])B(x-.022,-.036,F,x+.024,.061,T,slate);
    B(0,-.031,2.424,1.194,.048,2.477,slate);
    for(let j=0;j<5;j++)for(let k=0;k<7;k++){
      const x=k*.168,z=F+.161*j;
      panel(x,x+.165,.019,z,z+.159,[jade,leaf,pale,sky,honey][(j+k*3)%5]);
      if((k+j)%3===1){
        for(let a=0;a<5;a++)
          disc(x+.08+.032*Math.cos(a*1.257),.013,z+.073+.032*Math.sin(a*1.257),.026,bone,6);
        disc(x+.08,.011,z+.073,.017,saffron,6);
      }
    }
  });
  B(R-.296,D+.153,1.072,R,D+1.189,1.153,maple);
  for(let i=0;i<3;i++)plant(R-.182,D+.319+i*.319,1.153,.318+i*.064,[wine,clay,jade][i]);
}
function streetBoard(c,light){
  const m=light?pine:lemon,field=light?ochre:felt,d=light?-.437:-.379;
  B(c-.264,d,.286,c+.266,d+.042,1.195,field);
  for(const x of [c-.282,c+.284]){
    B(x-.022,d-.016,.18,x+.023,d+.059,1.226,m);
    rod(v(x,d+.044,1.196),v(x,d+.267,.179),.021,m,5);
    B(x-.031,d-.083,.175,x+.036,d+.296,.205,m);
  }
  for(const z of [.293,1.166])B(c-.284,d-.029,z,c+.29,d+.051,z+.05,m);
  type(light?'MENU':'Lunch Bento',c,d-.025,1.083,.451,.068,light?print:bone,1,.008);
  for(let i=0;i<5;i++){
    const z=.401+i*.139;
    panel(c-.204,c+.207,d-.009,z,z+.009,light?print:chalk);
    const m=light?slate:[chalk,lemon,bone][i%3];
    for(let j=0;j<3;j++){
      const x=c-.198+.071*j;
      panel(x,x+.053,d-.011,z+.056,z+.071+j*.002,m);
    }
    panel(c+.134,c+.192,d-.013,z+.064,z+.087,m);
  }
}
const ochre=colour(0xdd9d35),felt=colour(0x384b42),chalk=colour(0xdad5c7);

// Booths, tile grid and the painted koi strip are visible from the street.
// Restaurant depth and the layout behind the dining area are estimates.
function table(x,y,dx,dy,front){
  const t=F+.759;
  B(x-dx,y-dy,t-.079,x+dx,y+dy,t,plum);
  B(x-dx+.019,y-dy+.017,t-.013,x+dx-.017,y+dy-.016,t+.004,walnut);
  bar(x,y,F,.69,.05,black,8);
  B(x-.221,y-.126,F,x+.217,y+.126,F+.032,metal);
  if(front)for(const side of pair){
    const a=x+side*dx*.51;
    B(a-.141,y-.203,t+.004,a+.141,y+.201,t+.025,black);
    B(a-.114,y-.183,t+.025,a+.114,y+.177,t+.028,ashlar);
    for(let j=0;j<5;j++)B(a-.093,y-.113+j*.053,t+.028,a+.092-.023*(j%3),y-.108+j*.053,t+.03,print);
  }
}
function chair(x,y,s){
  for(const i of pair)for(const j of pair){
    const a=x+.19*i,b=y+.181*j;
    B(a-.021,b-.023,F,a+.021,b+.022,F+.462,walnut);
  }
  B(x-.213,y-.223,F+.404,x+.218,y+.224,F+.492,black);
  const b=y+s*.191;
  for(const i of [-.191,-.097,0,.097,.191])B(x+i-.018,b-.022,F+.467,x+i+.018,b+.021,F+.964,walnut);
  B(x-.221,b-.034,F+.89,x+.219,b+.034,F+.972,walnut);
}
function bench(x,y,side,deep){
  const r=deep?.567:.442;
  B(x-r,y-.222,F,x+r,y+.222,F+.461,honey);
  B(x-r+.018,y-.212,F+.456,x+r-.018,y+.219,F+.517,deep?blue:black);
  for(let i=0;i<6;i++){
    const b=y+.217*side;
    B(x-r,b-.037,F+.428+i*.125,x+r,b+.037,F+.547+i*.125,boards[i===3?2:4]);
  }
}
function koi(x,z){
  const y=-.021;
  for(let j=0;j<16;j++){
    const a=j*Math.PI/8,b=(j+1)*Math.PI/8;
    tri(v(x,y,z),v(x+.706*Math.cos(a),y,z+.236*Math.sin(a)),
      v(x+.706*Math.cos(b),y,z+.236*Math.sin(b)),j%5<2?creamFish:milk);
  }
  for(const d of pair){
    tri(v(x-.521,y-.004,z),v(x-1.048,y-.004,z+.297*d),v(x-.812,y-.004,z),creamFish);
    tri(v(x+.221,y-.006,z+d*.168),v(x-.194,y-.006,z+.391*d),v(x-.068,y-.006,z+.127*d),creamFish);
  }
  for(let j=0;j<7;j++)for(let k=0;k<4;k++){
    const u=x-.428+j*.092+(k%2)*.047,vv=z-.116+k*.074;
    loop(u,y-.013,vv,.042,.007,cherry,9,1.121);
  }
  disc(x+.562,y-.015,z+.05,.038,black,11);
  disc(x+.571,y-.019,z+.056,.016,bone,8);
  for(const i of [1.188,1.304]){
    rod(v(x+i,y,z-.392),v(x+i-.124,y,z+.52),.013,black,5);
    for(let j=0;j<5;j++){
      const u=x+i-j*.023,t=z-.322+j*.189;
      for(const d of pair)tri(v(u,y,t),v(u+d*.131,y,t+.144),v(u+d*.053,y,t+.117),black);
    }
  }
}
const creamFish=colour(0xc39170,.0219);
function diningRoom(w){
  const end=10.83;
  B(.009,.003,.092,L-.012,D+.024,F,oak);
  B(.01,D,.093,w-.018,end,F,oak);
  B(.008,.031,F,.082,end,T,room);
  B(R+.001,D,F,w-.012,end,T,room);
  B(.009,.017,T,w-.019,end,top-.064,ashlar);
  B(.008,end-.021,F,w-.008,end+.042,T,room);
  for(let i=0;i<20;i++){
    const x=.092+i*.214;
    B(x,x+.19>L?D+.018:.021,F-.001,x+.206,end,F+.006,i%4===1?pine:maple);
  }
  for(let i=0;i<17;i++){
    const u=.104+i*.63;
    B(.024,u,T-.022,w-.027,u+.014,T,flash);
  }
  for(let i=0;i<7;i++){
    const u=.339+i*.658;
    B(u,u>L?D:.022,T-.024,u+.013,end,T,pearl);
  }
  for(const [x,y]of [[.897,.967],[2.424,1.221],[2.572,3.74],[1.046,4.31],[3.816,5.164],[.973,7.063],[3.873,7.812],[2.514,9.181]]){
    bar(x,y,T-.365,.365,.011,slate,5);
    bar(x,y,T-.395,.033,.063,black,8,.031);
    bar(x,y,T-.467,.076,.042,lamp,8,.061);
  }
  // Window tables flank a clear passage, just inside the menu and neon.
  for(const x of [.698,2.579]){
    table(x,.799,.448,.341,true);
    for(const dx of [-.223,.223])chair(x+dx,1.405,1);
  }
  for(const y of [2.307,4.217,6.127]){
    table(.661,y,.526,.302,false);
    chair(1.431,y,1);
    B(.149,y+.774,F,1.226,y+.839,F+1.092,walnut);
    B(.174,y+.749,F+.238,1.205,y+.773,F+1.046,oatmeal);
    for(let i=0;i<7;i++)for(let j=0;j<4;j++){
      loop(.241+i*.147,.742,F+.341+j*.184,.04,.011,cedar,7);
    }
  }
  B(R-.082,3.864,F+.092,R+.021,9.452,F+1.273,pine);
  place(v(R-.097,9.446),Y.scale(-1),()=>{
    panel(0,5.517,0,F+1.232,T,coral);
    for(const x of [1.227,3.987])koi(x,F+1.875);
    B(0,-.023,F+1.203,5.512,.012,F+1.273,honey);
  });
  for(const y of [4.946,6.989,9.023]){
    table(R-.73,y,.583,.323,false);
    for(const side of pair)bench(R-.714,y+side*.663,side,true);
  }
  for(const y of [1.067,3.469,5.772]){
    place(v(.113,y),Y,()=>{
      B(-.811,-.051,1.463,.813,.051,2.392,walnut);
      panel(-.731,.73,-.066,1.524,2.335,sky);
      for(let j=0;j<7;j++)disc(-.576+j*.186,-.077,1.874+.192*Math.sin(j*.89),.169,[ashlar,honey,blue][j%3],9,.751);
    });
  }
  B(.138,8.341,F,1.773,9.171,1.302,honey);
  B(.119,8.282,1.292,1.868,9.189,1.381,bone);
  register(1.036,8.674,1.382);
  for(let j=0;j<3;j++){
    const z=1.218+j*.377;
    B(.104,end-.432,z,2.113,end-.034,z+.054,maple);
    for(let i=0;i<8;i++)bottle(.245+i*.225,end-.241,z+.054,.219+(i%3)*.029,[jade,sky,walnut][i%3]);
  }
  emitter(v(1.623,.934,2.481),3.336,4.9,0xffd69d,2);
  emitter(v(2.834,5.111,2.514),4.732,4.37,0xffd9a4,2);
}

export function sushiFront(w,z){
  if(Math.abs(z-top)>.001||Math.abs(w-4.758)>.03)throw new Error('Check Japan Sushi storefront dimensions');
  fascia(w);
  diningRoom(w);
  B(0,.003,.106,.242,D+.171,T,ashlar);
  for(let j=0;j<15;j++)B(.008,-.027,.176+j*.177,.229,.009,.338+j*.177,j%2?milk:ashlar);
  glassWall(.235,L-.024,4,true);
  place(v(L,.015),Y,()=>glassWall(.001,D-.089,3,false));
  B(L-.076,-.026,.165,L+.029,.081,T-.133,cedar);
  gate(.053,1);gate(w-.077,-1);
  stonePassage(w);
  streetBoard(.663,false);streetBoard(2.953,true);
  for(const [x,h]of [[.025,.653],[.218,.467]]){
    bar(x,-.152,.174,h,.035,steelGrey,8);
    rod(v(x,-.149,h+.158),v(x,.037,h+.159),.033,steelGrey,7);
  }
  rod(v(.097,-.291,.634),v(.097,-.124,.634),.131,steelGrey,12);
  disc(.097,-.294,.634,.097,pearl,14);
  loop(.097,-.302,.634,.077,.011,metal,12);
}
