// 18–32 Edward • Panda. 2559@50H_SOUTH_3#34. The white lattice
// returns around the west wing only. The east wing has ribbon balconies
// facing Edward and a dark staggered glass grid on the Yonge side.
import {M,group,frame,basis,plate,sides,quad,rod,pole,v,two,white,steel,zinc,iron,ink,tile,emitter} from '../geometry.js';
import {ground,frame2,frame3,club,lobby,terrace,sky,crown,plant} from './panda-cut.js';
import {door,light,clear,satin,safety,louvre,fan,led,pipeRoute} from './parts.js';
import {raised} from '../architecture/sign.js';

const aluminium=new M(0xe3e5e1,.376),champagne=new M(0xd6cdc1,.36),panel=new M(0xf0efe6,.32),
  black=new M(0x27292e,.394),charcoal=new M(0x303135,.314),ironblue=new M(0x1a222b,.397),
  tint=new M(0x405f76,-7),blue=new M(0x3d677d,-6),shadow=new M(0x334253,.341),
  sheer=new M(0x7c8894,.274),coal=new M(0x282e39,.21),concrete=new M(0x898681,.0214),
  terrazzo=new M(0xc1b8a7,.0214),brass=new M(0xa58e68,.426),lightbox=new M(0xfffbec,1.27),
  frit=new M(0x899eab,-8),aqua=new M(0x66a8b3,-6),green=new M(0x006347,.318),
  citrus=new M(0xadc94b,.247),red=new M(0xd22236,.381),oak=new M(0x975f3c,.253),
  teak=new M(0xb79168,.271),roofing=new M(0x787976,.21),steelBlue=new M(0x4f6371,.388);
const lower=.204,podium=7.728,cornice=16.515,res=21.484;
const edge=(ring,i)=>frame(ring[i],ring[(i+1)%ring.length]);
const levels=[21.484,24.941,27.891,30.841,33.791,36.741,39.691,42.641,45.891,48.841,
 51.791,54.741,57.691,60.641,63.591,66.541,69.491,72.741,75.691,78.641,81.591,84.541,87.491,90.741,93.683];
function transom(f,a,b,z,t,d=0){
 const n=Math.max(1,Math.round((b-a)/1.493));
 f.wall(a,b,d,z,t,clear);
 for(let i=0;i<=n;i++){
   const x=a+(b-a)*i/n;
   f.box(x-.02,d-.034,z,x+.02,d+.105,t,black);
   if(i%3===0)f.box(x-.037,d+.093,z,x+.037,d+.247,t,coal);
 }
 f.box(a,d-.056,z,b,d+.136,z+.05,black);
}
function retail(f,a,b,z,entry,width){
 const l=entry-width*.5,r=entry+width*.5,t=podium-.143;
 for(const [x,y] of [[a,l],[r,b]])if(y-x>.063){
   transom(f,x,y,z+.128,z+2.609);
   f.box(x,-.046,z-.073,y,.169,z+.149,black);
 }
 for(const x of [l,r])f.box(x-.061,-.106,z-.008,x+.069,.146,z+2.802,black);
 f.box(l,-.106,z+2.554,r,.136,z+2.802,black);
 // Leave a real aperture between the steel jambs.
 door(f,l,r,-.123,z,2.559,black,'push');
 transom(f,a,b,z+2.691,z+4.384);
 transom(f,a,b,z+4.384,t);
 for(const x of [a,b])f.box(x-.072,-.087,z,x+.072,.207,podium-.044,black);
 f.wall(a,b,4.747,z,t,charcoal);
 f.cap(a,b,.016,4.778,z-.007,terrazzo);
 f.cap(b,a,-.119,4.778,t,champagne);
 for(let x=a+.373;x<b-.91;x+=1.967)light(f,x,x+1.409,1.13,t-.084);
}
function number20(f,a,b,c){
 retail(f,a,b,lower,c,2.379);
 for(const s of two)f.box(c+s*1.182-.042,-.168,lower,c+s*1.182+.042,.267,lower+2.597,black);
 // Sliding inner doors, track and brushed return. A second
 // vestibule wall is visible behind and offset from the exterior glass.
 door(f,c-1.277,c+1.277,3.216,lower,2.606,black,'push');
 f.box(c-2.194,-.045,2.811,c+2.194,.134,3.985,charcoal);
 for(const y of [-2.031,-.618]){
   f.box(c-2.421,y-.017,3.261,c+2.421,y+.017,3.349,satin);
   for(const s of [-1,0,1]){
     const x=c+s*2.012;
     f.box(x-.053,-2.076,3.264,x+.053,.127,3.344,steel);
     const p=f.p(x,y,3.202);pole(p.x,p.y,p.z,p.z+.165,.043,satin,10);
   }
 }
 f.box(c-2.464,-2.162,3.211,c+2.462,.06,3.259,aqua);
 f.box(c-2.463,-2.166,3.209,c+2.462,-2.147,3.249,new M(0x87bdc2,.457));
 raised(f,'20',c,-1.832,3.372,.937,.679,white,'bold',.114);
 f.box(c-.798,-1.728,3.262,c+.807,-1.612,3.372,aluminium);
 // The plaque is on its own pane on the right of the entrance, well
 // inside the last mullion of the vestibule, before the retail return.
 const center=(c+1.19+b)*.5;
 f.box(center-.56,.063,.421,center+.56,.144,1.137,ironblue);
 f.box(center-.529,.052,.448,center+.529,.065,1.11,panel);
 raised(f,'20',center,.028,.626,.434,.359,black,'bold',.019);
 raised(f,'EDWARD ST',center,.031,.5,.826,.094,black,'medium',.014);
 for(const sign of two)for(const z of [.496,1.063]){
   rod(f.p(center+sign*.479,.023,z),f.p(center+sign*.479,.112,z),.014,zinc,8);
 }
 // Deep door returns prevent the next shop and its racks from showing
 // through the residential suite. The front glass stays fully clear.
 for(const x of [a,b]){
   f.box(x-.089,.071,lower,x+.089,4.784,podium-.117,charcoal);
   f.box(x-.096,.296,lower+.114,x+.096,4.731,4.012,champagne);
   f.box(x-.104,.271,lower,x+.104,4.769,lower+.134,black);
 }
 f.box(c+1.316,3.218,lower,b-.087,3.359,3.238,champagne);
 f.box(a+.085,3.218,lower,c-1.314,3.359,3.239,teak);
 f.box(a+.09,.077,3.86,b-.089,3.371,4.017,aluminium);
 for(const x of [c-1.615,c+1.592])light(f,x-.432,x+.437,2.591,3.774);
 const intercom=c+1.397;
 f.box(intercom-.098,-.124,1.114,intercom+.098,.022,1.552,steel);
 f.wall(intercom-.067,intercom+.067,-.13,1.314,1.473,ironblue);
 for(let i=0;i<4;i++)for(let j=0;j<3;j++){
   const x=intercom+(j-1)*.039;
   f.box(x-.014,-.135,1.159+i*.034,x+.014,-.122,1.183+i*.034,satin);
 }
 for(const x of [c-2.417,c+2.417]){
   const p=f.p(x,-.177,2.983);pole(p.x,p.y,p.z,p.z+.417,.085,zinc,14);
   pole(p.x,p.y,p.z-.017,p.z,.068,led,14);
 }
 for(let i=0;i<5;i++){
   const x=c-3.92+.248*i;
   f.box(x,1.512,lower,x+.132,3.502,2.347,teak);
 }
 f.box(c-3.721,1.067,lower,c-2.282,2.7,lower+.977,oak);
 f.box(c-3.752,1.037,lower+.971,c-2.247,2.723,lower+1.041,terrazzo);
 emitter(f.p(c,1.839,2.993),4.222,28,0xffead1);
}
function market(f){
 retail(f,0,10.702,lower,8.516,2.33);
 f.box(-.058,-.13,2.818,10.707,.18,3.67,black);
 for(let j=0;j<8;j++)f.box(j*1.321+.063,-.144,2.939,j*1.321+1.364,-.131,3.559,panel);
 for(let j=0;j<7;j++){
   const a=.029+j*1.421;
   f.box(a,-.092,3.651,a+1.411,-.013,6.49,green);
   f.box(a,-.106,3.664,a+1.411,-.091,3.919,citrus);
 }
 raised(f,'T&T',2.894,-.391,4.249,3.67,1.747,lightbox,'serif',.131);
 raised(f,'Supermarket',7.024,-.377,4.47,4.476,1.166,lightbox,'serif',.116,.163);
 for(const x of [1.207,2.341,3.411,4.26,5.213,6.669,8.072,9.03])
  for(const z of [4.746,5.223])f.box(x-.034,-.311,z,x+.034,-.07,z+.04,steel);
 const p=f.p(.147,-.684,2.768);
 f.box(.073,-1.186,2.764,.22,-.075,3.738,green);
 for(const s of two)raised(basis(p.x,p.y,.004*s,-1*s),'T&T',0,-.104,3.088,.811,.396,white,'serif',.021);
 door(f,7.321,9.708,3.376,lower,2.618,black,'push');
 for(const x of [1.138,3.18,5.106]){
   for(let i=0;i<3;i++){
     const h=lower+i*.452;
     f.box(x-.72,.841,h,x+.717,1.633,h+.08,teak);
     f.box(x-.691,.853,h+.071,x+.693,.899,h+.209,oak);
     for(let j=0;j<7;j++){
       const u=x-.56+.19*j;
       const a=f.p(u,1.008,h+.099);
       rod(a,f.p(u,1.008,h+.266),.087,[green,citrus,red][(i+j)%3],7,.061);
     }
   }
   f.box(x-.674,.988,lower+1.124,x+.687,1.034,lower+1.671,green);
   raised(f,'T&T',x,.956,lower+1.224,.816,.329,white,'serif',.018);
   light(f,x-.652,x+.711,1.222,2.904);
 }
 raised(f,'26',8.476,-.171,2.592,.251,.155,white,'bold',.023);
 emitter(f.p(5.311,2.137,3.146),5.494,39,0xfff3de);
}
function saku(f){
 retail(f,10.702,19.806,lower,13.28,2.109);
 f.box(10.818,-.154,2.882,19.632,.233,3.871,oak);
 raised(f,'SAKU',15.092,-.24,3.112,2.635,.524,white);
 raised(f,'22',13.265,-.163,2.596,.257,.155,white,'bold',.018);
 for(let i=0;i<22;i++){
   const x=15.08+i*.2;
   f.box(x,.517,lower,x+.05,.603,lower+3.915,teak);
 }
 for(const x of [15.643,17.324,18.847]){
   f.box(x-.541,1.013,lower+.813,x+.563,1.969,lower+.872,oak);
   for(const p of two)f.box(x+p*.42-.029,1.461,lower,x+p*.42+.031,1.544,lower+.807,ink);
   rod(f.p(x,1.408,2.467),f.p(x,1.408,4.407),.013,ink,6);
   rod(f.p(x,1.408,2.274),f.p(x,1.408,2.683),.224,lightbox,16,.092);
 }
}
function clothing(f){
 const a=28.437,b=f.width;
 retail(f,a,b,lower,38.49,3.129);
 f.box(a+.17,-.236,2.876,b-.181,.23,3.969,black);
 raised(f,'value village',38.113,-.364,3.071,7.947,.721,red,'bold',.108);
 raised(f,'18',38.421,-.157,2.565,.23,.139,white,'bold',.014);
 const bays=[[a+1.822,13,1.351],[a+4.719,11,1.815],[a+6.836,12,1.516],
   [42.287,14,1.472],[44.638,10,1.879],[47.07,13,1.32]];
 for(const [x,count,d] of bays){
   if(Math.abs(x-38.49)<2.73)continue;
   for(const s of two){
     f.box(x+s*.816-.034,d-.031,lower,x+s*.816+.022,d+.035,1.834,satin);
     f.box(x+s*.816-.038,d-.33,lower,x+s*.816+.032,d+.32,lower+.052,steel);
   }
   f.box(x-.854,d-.032,1.831,x+.841,d+.041,1.888,satin);
   for(let j=0;j<count;j++){
     const p=x-.717+j*1.43/(count-1),t=1.683-.072*Math.sin(j*1.65+x);
     const shade=[teak,shadow,sheer,green,champagne,red,steelBlue,charcoal][(j+Math.floor(x))%8];
     const len=.78+.213*Math.sin(1.89*j+d*6.9);
     f.box(p,d-.022,t,p+.018,d+.021,1.847,steel);
     for(const sign of two)rod(f.p(p,d,t),f.p(p,d+sign*.278,t-.113),.019,satin,6);
     f.box(p-.033,d-.25,t-len,p+.035,d+.261,t-.092,shade);
     f.box(p-.046,d-.309,t-.41,p+.041,d-.251,t-.127,shade);
   }
 }
}


function service(f,i,brick){
 const u=f.width;
 if(i===4||i===9||i===45||i===58){
   const h=i===4||i===9?4.035:4.7;
   f.wall(0,u,.065,lower,podium,brick);
   const n=Math.round(h/.376);
   for(let j=0;j<n;j++){
     const k=lower+j*h/n;
     f.rail(.072,u-.072,.014,.062,k,k+h/n-.013,j===n-3?blue:steelBlue);
     if(j===n-3)for(let x=.381;x<u-.15;x+=.914)f.box(x,-.024,k,x+.071,.045,k+h/n,satin);
   }
   for(const a of [.08,u-.08]){
     f.box(a-.071,-.143,lower,a+.071,.104,h+.67,ink);
     f.box(a-.09,-.159,.51,a+.091,-.124,1.424,new M(0xedad37,.366));
   }
   f.box(0,-.196,h+.215,u,.07,h+.548,charcoal);
   light(f,u/2-.54,u/2+.54,-.37,h+.592);
 }else if([37,52,65,71].includes(i)){
   if(u<1.4){
     f.box(0,.02,.16,u,.149,podium,brick);
     f.box(.011,-.013,.171,u-.017,.029,2.479,coal);
     f.box(.049,-.084,1.14,.171,-.011,1.188,satin);
   }else{
     door(f,0,u,.024,.188,2.357,ink);
     f.wall(0,u,.048,2.528,podium,brick);
   }
   if(u>.6)light(f,.12,u-.118,-.176,2.717);
 }else if(i>=13&&i<=16||i>=18&&i<=19||i>=82&&i<=88){
   if(u>1.64){
     transom(f,0,u,lower,3.538);transom(f,0,u,3.538,podium-.043);f.wall(0,u,1.373,lower,podium,shadow);
   }else f.wall(0,u,0,.094,podium,black);
 }else{
   f.wall(0,u,0,.055,podium,brick);
   if(u>2.209){
     f.rail(0,u,-.057,.036,.095,.449,concrete);
     f.rail(0,u,-.107,.116,podium-.328,podium,steelBlue);
     for(let a=1.533;a<u-.73;a+=3.77)f.wall(a,a+.019,-.002,.45,podium-.328,black);
     if([25,30,43,56,74].includes(i)){
       louvre(f,.517,Math.min(u-.385,3.686),-.143,3.822,5.914,.137,steelBlue);
       const x=u-.573;
       pipeRoute([f.p(x,-.117,.456),f.p(x,-.117,5.317),f.p(x-.419,-.117,5.941),f.p(x-.419,-.117,podium)],.058,zinc,9);
       for(const h of [.644,2.23,4.297,6.461])f.box(x-(h>6?.524:.104),-.198,h,x+(h>6?-.312:.104),.011,h+.057,steel);
       light(f,u-.96,u-.43,-.313,3.262);
     }
   }
 }
}
function base(brick){
 for(let i=0;i<ground.length;i++){
   const f=edge(ground,i);
   if(i===17){
     market(f);saku(f);number20(f,19.806,28.437,25.275);clothing(f);
     f.box(10.594,.096,lower,10.793,4.748,podium-.1,champagne);
   }else if(i===85||i===15){
     const u=f.width;
     retail(f,0,u,lower,u/2,Math.min(1.743,u-.167));
     if(i===85)raised(f,'9Sips',u/2,-.194,2.968,1.516,.519,white);
     else raised(f,'28',u/2,-.171,2.611,.322,.185,white);
   }else service(f,i,brick);
 }
 plate([ground],lower-.039,concrete);
 // The recessed double loading entrance and actual west door landing.
 const a=frame(ground[1],ground[13]);
 a.box(0,-.131,.078,a.width,4.14,lower-.005,concrete);
 for(const x of [.448,6.666,12.944]){
   a.box(x-.149,-.031,.185,x+.151,1.038,podium,black);
   a.wall(x-.136,x+.136,-.037,lower,2.377,steelBlue);
   a.wall(x-.072,x+.072,-.057,lower+.604,1.401,new M(0xf3bb46,.29));
 }
}
function punched(f,z,t,index,front){
 const u=f.width,depth=front?.211:.049;
 const n=Math.max(1,Math.round(u/(front?1.52:1.35)));
 f.wall(0,u,0,z,t,tint);
 f.wall(0,u,2.553,z,t,shadow);
 f.cap(0,u,0,2.65,z+.159,charcoal);
 f.cap(u,0,0,2.66,t-.247,sheer);
 for(let j=0;j<=n;j++){
   const x=u*j/n;
   f.box(x-.04,-.056,z,x+.04,.243,t,ironblue);
   if(j<n){
     const dx=u/n;
     if(index===1&&j%4>1)f.wall(x+.062,x+dx-.064,.302,z+.371,t-.37,sheer);
     if(j%3===1)light(f,x+.103,x+dx-.09,1.446,t-.347);
     if(j%4===2){
       f.box(x+.045,.746,z+.84,x+dx-.01,1.48,z+.931,champagne);
       f.box(x+.159,1.26,z+.931,x+.783,1.31,z+1.361,ink);
     }
   }
 }
 f.rail(0,u,-.038,.32,z,z+.225,coal);
 f.rail(0,u,-.027,.089,t-.214,t,ironblue);
 for(const x of [0,u])f.box(x-.186,-depth,z,x+.153,.106,t,front?panel:charcoal);
 if(front){
   f.box(-.324,-depth,z-.021,u+.332,.293,z+.354,panel);
   f.box(-.324,-depth,t-.36,u+.332,.312,t+.012,panel);
   for(let x=1.269;x<u;x+=1.766)for(const h of [z,t-.36])f.wall(x,x+.013,-depth-.007,h,h+.345,concrete);
   for(const x of [0,u])for(let h=z+.598;h<t;h+=1.297)f.wall(x-.186,x+.153,-depth-.007,h,h+.019,steel);
   f.rail(0,u,-.073,.19,11.452,11.626,black);
   f.rail(0,u,-.033,.126,12.122,12.184,black);
 }
}
function commercial(brick){
 plate([frame2],podium,concrete,true);
 plate([frame3],cornice,roofing);
 for(let i=0;i<frame2.length;i++){
   const f=edge(frame2,i),u=f.width;
   const front=i===7||i===39||i===47,side=i===22||i===27||i===32;
   if(front||side)punched(f,podium,cornice,i===47?1:2,front);
   else{
     const m=i>=36||i<11?([3,43].includes(i)?brick:panel):brick;
     f.wall(0,u,0,podium,cornice,m);
     if(u>1.501){
       f.box(0,-.071,cornice-.172,u,.137,cornice+.413,charcoal);
       for(let x=.311;x<u-.18;x+=2.038)f.wall(x,x+.019,-.006,podium+.06,cornice-.08,coal);
       if(i===17||i===15){
         for(let x=1.312;x<u-2.69;x+=6.24)louvre(f,x,x+2.334,-.113,12.161,13.762,.122,steelBlue);
       }
     }
   }
 }
 plate([club],res-.142,ironblue);
 for(let i=0;i<club.length;i++){
   const f=edge(club,i);
   if(f.width<1.341)f.wall(0,f.width,0,cornice,res,black);
   else punched(f,cornice,res,i,false);
 }
 // Narrow supports at the four-storey cutback.
 for(const x of [1460.845,1464.572,1468.638,1472.604,1485.294,1491.919,1498.548,1505.379,1512.105,1518.791]){
   pole(x,-894.825+(x-1461)*.0045,cornice-.014,res-.038,.217,x<1474?panel:black,16);
 }
}


function suites(f,z,t,m,n,i,level){
 const w=f.width,span=w/n;
 f.wall(0,w,.007,z,t,tint);
 f.wall(-.053,w+.053,2.265,z,t,shadow);
 f.cap(0,w,0,2.34,z+.11,steelBlue);
 f.cap(w,0,0,2.34,t-.211,sheer);
 f.rail(0,w,-.037,.082,z,z+.372,m);
 f.rail(0,w,-.042,.107,t-.153,t,m);
 for(let j=0;j<n;j++){
   const a=span*j,b=a+span;
   f.rail(a-.041,a+.041,-.083,.172,z,t,m);
   if(i===8){
     // Yonge-facing bank, paired and tripled blue lights separated by
     // the opaque bands visible in the oblique elevation.
     if([2,5,6,10,13,15].includes(j)){
       f.rail(a+.001,b-.004,-.035,.066,z+.364,t-.148,j===13?ironblue:black);
     }else if(j%4===1){
       f.rail(a,b,-.021,.161,z+1.149,z+1.198,black);
     }
   }
   const k=(level*7+j*17+i*11)%37;
   if(k<8){
     const h=z+1.162+k*.188;
     f.wall(a+.052,b-.061,.27,h,t-.223,k<2?champagne:sheer);
     f.box(a+.047,.243,h-.026,b-.057,.301,h+.028,steelBlue);
   }
   if(k>32&&span>1.04)f.box(a+.19,1.411,t-.249,b-.18,1.553,t-.211,led);
 }
}
function balcony(f,z,t,n,screen,whiteBar,level){
 const dx=f.width/n;
 const m=whiteBar?panel:charcoal;
 for(let k=0;k<n;k++){
   const a=k*dx,b=a+dx;
   f.wall(a+.019,b-.019,-1.531,z+.143,z+1.148,whiteBar?safety:frit);
   f.wall(b-.019,a+.019,-1.493,z+.143,z+1.148,safety);
   if(screen){
     f.box(a-.117,-1.714,z,a+.117,-1.391,t+.024,panel);
     f.box(a-.043,-1.39,z,a+.043,-.114,t,aluminium);
     if(k===n-1)f.box(b-.123,-1.714,z,b+.109,-1.425,t,panel);
   }else f.rail(a-.021,a+.021,-1.561,-1.483,z+.139,z+1.15,steel);
   if(k&&k%3===0){
     const p=(d,h)=>f.p(a,d,h);
     quad(p(-1.436,z+.21),p(-.046,z+.21),p(-.046,t-.251),p(-1.436,t-.251),frit);
     f.box(a-.025,-1.443,z+.187,a+.025,-1.351,t-.136,m);
   }
   if((level+k)%9===1){
     f.box(a+.267,-1.127,z+.163,a+.541,-.593,z+.651,steelBlue);
     f.box(a+.264,-1.129,z+.631,a+.544,-.586,z+.71,champagne);
   }
 }
 f.box(0,-1.703,z-.073,f.width,-1.467,z+.189,aluminium);
 f.rail(0,f.width,-1.568,-1.499,z+1.131,z+1.179,whiteBar?steel:satin);
}
function tower(){
 const slab=[...terrace.slice(1,17),...terrace.slice(19),terrace[0]];
 for(let j=0;j<levels.length-1;j++){
   const z=levels[j],t=levels[j+1];
   plate([slab],z-.074,j===0?charcoal:panel,true);
   plate([slab],z+.123,concrete);
   sides([slab],z-.074,z+.122,aluminium);
   for(let i=0;i<lobby.length;i++){
     const f=edge(lobby,i),w=f.width,west=[23,24,25].includes(i),open=[1,5,13,21,22,23,24,25].includes(i);
     if(w<1.86||[0,2].includes(i)){
       f.rail(0,w,-.014,.231,z,t,west?panel:charcoal);
       continue;
     }
     const n=i===8?17:Math.max(2,Math.round(w/(west?1.362:1.483)));
     suites(f,z,t,west?aluminium:black,n,i,j);
     if(open)balcony(f,z,t,Math.max(2,Math.round(w/(west?2.634:1.696))),west&&i!==23,west,j);
   }
 }
 plate([slab],levels.at(-1),roofing);
 sides([slab],levels.at(-1)-.13,levels.at(-1)+.232,white);
 for(const [q,z,t] of [[sky,93.683,97.422],[crown,97.422,100.156],[plant,100.156,104.329]]){
   plate([q],z,charcoal,true);plate([q],t,roofing);
   for(let i=0;i<q.length;i++){
     const f=edge(q,i),u=f.width;
     if(q!==plant&&u>2.31)suites(f,z,t,black,Math.max(2,Math.round(u/1.526)),i,26);
     else{
       f.wall(0,u,0,z,t,ironblue);
       if(u>3.1)louvre(f,.239,u-.273,-.123,z+.372,t-.273,.183,steelBlue);
     }
     if(u>.18)f.box(0,-.088,t-.062,u,.199,t+.253,black);
   }
 }
 for(const [x,y] of [[1503.01,-890.18],[1507.54,-890.21],[1513.57,-878.09],[1508.67,-878.42]])fan(x,y,104.33,1.525);
}
export function panda(){
 group('20 Edward • Panda');
 const brick=tile('aging',3.151,0x45474e,.0215);
 base(brick);commercial(brick);tower();
}
