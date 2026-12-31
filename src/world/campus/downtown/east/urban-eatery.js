// The leasing plan shows a diagonal line from the south escalators
// to a row of counters, a four-tenant central kiosk and dining rooms
// at the west return and beside F020. Seating, wood soffits and lighting
// refer to the documented installations by HIDI and Gabriel Mackinnon.
// Exact chair and pendant counts since the renovation are unverified.
import {
 M,tri,white,tube,bay,pole,label,light,caseGlass,tablet,bottle,shell,split,steel,iron,blue,teak,elm,brass,
 aluminium,grout,gold,rose,cream as ivoryTable,blonde,butter,cream,opal,coal,vellum,gasket,group,grout as pewterTable,
}from './north-cabinets.js';
import {B,v,emitter,TAU}from './construction.js';
import {foodHall,colonnade,seatLanes,bars,annex,banquettes}from './urban-plan.js';
import {food}from './north-links.js';
import {basement}from './eaton-plan.js';
const linen=new M(0xf0e8e1,.327),alu=new M(0xc4b9a7,.493),clear=new M(0x90826c,.478),
 mahogany=new M(0x6e3f27,.0218),brown=new M(0x79422e,.0218),red=new M(0xa62214,.467),
 chilli=new M(0xb72e18,.453),coir=new M(0xa57145,.0218),chalk=new M(0xebe5de,.0216),
 mustard=new M(0xf1af31,.415),egg=new M(0xd6b46c,.487),dark=new M(0x2c3034,.407),
 lead=new M(0x4b4b46,.452),gilt=new M(0x927f5e,.527),pink=new M(0xc46172,.453),
 steelBar=new M(0x827e75,.522),green=new M(0x16603c,.477),tangerine=new M(0xf79536,.462),
 offWhite=new M(0xdbc9ae,.0214),sky=new M(0x247492,.497),geyan=new M(0xac4c29,.468),
 midnight=new M(0x222730,.368),wine=new M(0x69171e,.468);
const z=food,H=basement-.35;
function chair(x,y,k,material,top=.478,wide=.478){
  const h=z+top,b=wide*.47;
  B(x-b,y-b,h-.061,x+b,y+b,h,material);
  const a=x+k*(b-.023),d=top>.69?.406:.382;
  B(a-.018,y-b,h-.024,a+.019,y+b,h+d,material);
  const t=a+k*.017;
  for(const s of [-1,1]){
    const u=x+(b-.059)*s;
    B(u-.014,y-b+.059,z,u+.014,y-b+.089,h-.034,steelBar);
    B(u-.014,y+b-.089,z,u+.014,y+b-.059,h-.044,steelBar);
  }
  if(top>.69)B(x-.161,y-.154,z+.278,x+.158,y+.163,z+.305,steelBar);
  else B(t-.006,y-.115,h+d-.098,t+.007,y+.113,h+d-.059,iron);
}
function table(x,y,b,round=false){
 if(round){
   pole(x,y,z,z+.041,.295,alu,12);
   pole(x,y,z+.02,z+.725,.056,steelBar,7);
   pole(x,y,z+.683,z+.761,.517,linen,17);
   chair(x-.809,y,-1,red,.451,.5);chair(x+.801,y,1,chilli,.453,.5);
   for(const s of [-1,1]){
     const t=y+.796*s;
     B(x-.248,t-.226,z+.403,x+.248,t+.235,z+.472,red);
     B(x-.23,t+.204*s-.019,z+.43,x+.233,t+.204*s+.023,z+.798,chilli);
     for(let j of [-1,1])B(x+j*.148-.014,t-.152,z,x+j*.148+.017,t+.163,z+.448,clear);
   }
   return;
 }
 B(x-.215,y-.314,z,x+.216,y+.313,z+.034,alu);
 B(x-.051,y-.044,z+.026,x+.061,y+.042,z+.734,steelBar);
 B(x-.388,y-.57,z+.694,x+.39,y+.57,z+.761,b===2?blonde:linen);
 const timber=b?iron:coir;
 for(const s of [-1,1]){
   const u=x+.773*s;
   for(const k of [-1,1])chair(u,y+k*.278,s,timber,.466);
 }
}
function furniture(){
 group('Urban Eatery • timber ceiling, brushed column shoes and downlights');
 for(const [u,t]of colonnade){
   pole(u,t,z-.006,H+.017,.375,offWhite,15);
   pole(u,t,z+.001,z+.28,.414,alu,16);
   pole(u,t,z+.264,z+.301,.407,steelBar,16);
   pole(u,t,H-.312,H,.408,iron,15);
 }
 const canopies=[
   [1518.567,-1142.611,1532.989,-1113.464],[1519.422,-1113.212,1532.135,-1108.773],
   [1504.371,-1076.517,1516.721,-1053.451],[1517.516,-1088.819,1522.255,-1054.982],
   [1530.822,-1088.623,1541.26,-1061.341],[1521.882,-1074.241,1530.838,-1055.144],
 ];
 for(const [l,b,r,t]of canopies){
   const n=Math.max(7,Math.round((r-l)/.337));
   B(l,b,H-.162,r,t,H+.012,midnight);
   for(let i=0;i<n;i++){
     const u=l+(r-l)*(i+.409)/n;
     B(u-.041,b,H-.56,u+.065,t,H-.115,i%6?mahogany:teak);
     if(i%4===2){
       for(let j=0;j<Math.floor((t-b)/2.829);j++)light(bay([l,b],[r,b]),u-l+.162,1.263+j*2.832,H-.179,.09,butter);
     }
   }
   for(let j=b+1.871;j<t;j+=3.833){
     B(l,j,H-.359,r,j+.075,H-.217,steel);
   }
   for(let j=b+1.968;j<t;j+=6.568)emitter(v((l+r)/2,j,H-.883),8.194,4.118,0xffdfb8,4);
 }
 for(const [k,lane] of seatLanes.entries()){
   const [x,t,n,w,c]=lane;
   if(!k||k===10||k===14||k===22||k===29)group('Urban Eatery • '+['south trestles','small tables','north banquet rows','oculus benches','by the stairs'][[0,10,14,22,29].indexOf(k)]);
   for(let j=0;j<n;j++)table(x,t+j*w,c);
 }
 group('Urban Eatery • long bars, stools, red dining alcoves');
 for(const [x,t,n]of bars){
    const y=t+(n-1)*.863;
    B(x-.331,t-.394,z+1.023,x+.301,y+.397,z+1.101,linen);
    for(let j=0;j<n;j++){
      const u=t+.863*j;
      if(j%3===0||j===n-1)B(x-.294,u-.041,z,x+.07,u+.037,z+1.047,alu);
      chair(x+.322,u,1,iron,.74,.394);
    }
 }
 for(const [x,t,n]of banquettes)for(let j=0;j<n;j++)table(x,t+j*1.559,1,true);
}
function supperRoom(f,L){
  f.box(.004,.02,z-.011,L-.016,.243,H+.014,red);
  f.box(.087,-.169,z+.041,L-.069,.096,z+.392,dark);
  f.box(.152,-.221,z+.341,L-.21,.01,z+.447,pewterTable);
  f.box(.173,-.109,z+.447,L-.198,.016,z+1.233,iron);
  const count=Math.floor(L/1.015);
  for(let i=0;i<count;i++){
    for(let j=0;j<6;j++){
       const x=(i+.228*(j%2))*L/count,u=Math.min(x+L/count-.008,L);
       const t=z+1.219+j*.513,d=-.005-.019*((i*31+j*83)%5);
       f.box(x,d,t,u,.069,t+.503,(i*2+j)%3===1?chilli:red);
    }
  }
  f.box(.004,-1.539,H-.189,L-.039,-.011,H+.022,clear);
  for(let j=0;j<8;j++){
    const x=(j+.512)*L/8;
    const p=f.p(x,-1.294+.378*(j%2),0),t=H-.826-.528*(j%2);
    pole(p.x,p.y,t+.058,H-.161,.017,iron,7);
    for(const [r,d]of [[.114,-.126],[.217,-.05],[.232,.054],[.171,.136]])
       pole(p.x,p.y,t+d,t+d+.083,r,alu,12);
    pole(p.x,p.y,t-.167,t-.102,.061,butter,9);
  }
}
function menu(f,l,r,t,h,c){
  f.box(l,t,h,r,t+.133,h+.713,coal);
  const w=r-l;
  f.front(l+.041,r-.035,t-.006,h+.03,h+.664,c);
  for(let i=0;i<5;i++)f.front(l+.057,l+w*(.426+.088*Math.cos(i*3)),t-.016,h+.097+i*.084,h+.118+i*.084,cream);
  const p=f.p(l+w*.731,t-.047,h+.344);
  const q=s=>f.p(l+w*.731+Math.min(.204,w*.144)*Math.cos(s),t-.047,h+.344+Math.min(.204,w*.144)*Math.sin(s));
  for(let i=0;i<11;i++)tri(p,q(i*TAU/11),q((i+1)*TAU/11),iColor(c));
  tube(f.p(l+w*.731,t-.046,h+.344),f.p(l+w*.731,t-.019,h+.344),Math.min(.204,w*.144),iColor(c),11);
  f.front(l+.063,l+w*.446,t-.022,h+.521,h+.583,ivoryTable);
}
const iColor=c=>c===cream?rougeFood:c===green?egg:c===sky?pink:mustard;
const rougeFood=new M(0xa5261d,.44);
function counter(f,l,r,base,top,hot){
  f.box(l,.017,z+.007,r,1.024,z+.117,lead);
  f.box(l+.024,.082,z+.103,r-.021,1.029,z+.945,base);
  f.box(l-.018,.015,z+.919,r+.018,1.109,z+1.007,top);
  if(hot){
    const u=l+.274,c=(l+r)*.5;
    const W=(r-l)*.589/countTrays(r-l);
    for(let j=0;j<countTrays(r-l);j++){
      const x=u+j*W;
      f.box(x,.179,z+1.004,x+W-.034,.817,z+1.034,alu);
      f.box(x+.043,.225,z+1.033,x+W-.083,.768,z+1.049,[geyan,green,egg,mahogany][j%4]);
    }
    f.front(u-.058,u+(r-l)*.589,.145,z+1.018,z+1.518,caseGlass);
    f.box(u-.093,.11,z+1.503,u+(r-l)*.589+.061,.737,z+1.573,alu);
    for(const x of [u-.061,u+(r-l)*.589+.024])f.box(x-.013,.106,z+.974,x+.016,.237,z+1.545,steel);
  }else{
    for(const s of [0,1,2]){
      const x=l+.319+.347*s;
      bottle(f,x,.463,z+1.009,.074,.281,[lead,green,cream][s],iron,cream);
    }
  }
  tablet(f,r-.61,.419,z+1.006,.349,.339,iron);
}
const countTrays=L=>Math.max(3,Math.floor(L/.749));
function stall(f,name,C,mode,display=name){
 const L=f.n,h=z+3.01,D=mode===2?1.781:mode===4?1.43:2.318;
 const fascia=mode===1?alu:mode===2?C:mode===3?coal:mode===5?cream:pewterTable;
 group('Urban Eatery • '+name);
 shell(f,z,H,D,mode===1?coal:cream,clear,offWhite,linen);
 f.box(.012,-.095,h,L-.019,.781,H-.062,fascia);
 for(const x of [.164,L-.143]){
   f.box(x-.129,-.016,z+.018,x+.122,.527,h+.203,alu);
   for(const Z of [.316,1.934,2.736])f.box(x-.13,-.023,z+Z,x+.134,.13,z+Z+.03,iron);
 }
 const m=mode===3||mode===2?linen:C;
 if(mode===1){
   f.box(.217,-.169,h+.334,L-.224,.044,h+.974,C);
   label(f,display,L*.501,-.228,h+.667,Math.min(4.879,L*.792),.354,linen,2,.066,steel,0,.018);
 }else if(mode===2){
   label(f,display,L*.468,-.138,h+.627,Math.min(4.234,L*.714),.472,m,1,.063,alu,-.012,.031);
   f.box(.17,-.128,h+.104,L-.176,.191,h+.164,butter);
 }else if(mode===3){
   f.box(.201,-.123,h+.056,.721,.039,H-.114,C);
   label(f,display,L*.548,-.17,h+.686,Math.min(4.651,L*.66),.415,m,2,.094,C,.097,-.008);
 }else{
   if(mode===5)for(let j=0;j<14;j++){
     const x=(j+.233)*L/14;
     f.box(x-.026,-.127,h+.063,x+.021,.09,H-.119,blonde);
   }
   f.box(.178,-.159,h+.244,L-.171,.042,h+1.078,mode===5?linen:coal);
   label(f,display,L*.496,-.217,h+.653,Math.min(4.55,L*.791),.394,mode===5?C:opal,4,.079,gold,.078,.026);
 }
 counter(f,.31,L-.349,mode===3?C:mode===2?mahogany:offWhite,mode===5?alu:cream,[1,2,5].includes(mode));
 const n=Math.max(2,Math.floor((L-.739)/1.159));
 for(let i=0;i<n;i++){
   const x=.403+i*(L-.779)/n,u=.403+(i+1)*(L-.779)/n;
   menu(f,x+.026,u-.027,mode===4?.725:1.189,z+2.159,[0,1,2].includes(i%5)?C:coal);
   tube(f.p(x+.151,1.22,z+2.775),f.p(x+.151,1.22,H-.032),.023,iron,6);
   light(f,x+.421,.289,h-.006,.093,butter);
 }
}
function corridor(f){
  f.box(.006,.014,z-.003,f.n-.008,.215,H+.041,tin);
  const n=Math.ceil(f.n/1.026);
  for(let j=0;j<n;j++){
    const l=j*f.n/n;
    f.box(l+.017,-.029,z,l+f.n/n-.019,.047,z+4.768,j%2?clear:alu);
  }
}
const tin=new M(0x6a7371,.539);

function sport(f,side){
 const L=f.n;
 group('Urban Eatery • SC001 '+(side?'entrance':'Sport Chek'));
 shell(f,z,H,3.93,coal,iron,vellum,cream);
 f.box(.004,-.029,z+3.383,L-.007,.689,H-.027,iron);
 if(!side)label(f,'SPORT CHEK',L*.615,-.115,z+4.113,6.407,.695,opal,2,.097,white,.034,-.031);
 else{
    f.box(.01,-.109,z+3.359,L-.021,.035,z+3.607,chilli);
    label(f,'SPORT CHEK',L*.5,-.114,z+4.059,L*.674,.545,opal,2,.102,white,.034,-.031);
 }
 const n=Math.ceil(L/1.891);
 for(let j=0;j<n;j++){
   const x=L*j/n,t=L*(j+1)/n;
   f.box(x-.041,-.037,z,x+.027,.231,z+3.457,iron);
   f.front(x+.019,t-.038,.081,z+.175,z+3.396,caseGlass);
   if(side&&j>0&&j<n-1){
     f.box(x+.046,.029,z+.075,t-.014,.092,z+.142,alu);
     f.box(x+.051,-.042,z+1.121,t-.083,.078,z+1.174,alu);
   }else{
     f.box(x+.05,.613,z+.014,t-.07,1.663,z+.528,j%5?gasket:chilli);
     if(j%3===2){
       for(const k of [0,1,2]){
         const p=f.p(x+.367+.514*k,.938,z);
         for(let m=0;m<4;m++)pole(p.x,p.y,z+.558+.078*m,z+.626+.078*m,.181,[mustard,chilli,green,alu][(j+k)%4],9);
       }
     }else{
       for(const k of [0,1]){
         const p=f.p(x+.516+k*.701,1.114,z),s=k?.093:-.132;
         const u=x+.516+k*.701;
         tube(f.p(u,.923,z+.531),f.p(u+s,1.332,z+2.041),.059,alu,7);
         tube(f.p(u+s-.133,1.236,z+2.027),f.p(u+s+.174,1.236,z+2.027),.029,j%2?mustard:iron,6);
         f.box(u-.192,1.206,z+.506,u+.173,1.441,z+.677,j%3?red:blue);
       }
     }
   }
   light(f,x+(t-x)/2,.492,z+3.381,.117);
 }
}
function McDonalds(f){
 const L=f.n;
 group('Urban Eatery • J002 McDonald’s');
 shell(f,z,H,4.31,iron,coal,cream,linen);
 f.box(.006,-.05,z+3.154,L-.012,.973,H,mahogany);
 for(let j=0;j<38;j++){
    const x=L*(j+.472)/38;
    f.box(x-.057,-.14,z+3.234,x+.066,.019,H-.077,coir);
 }
 f.box(L*.683,-.171,z+3.168,L*.82,-.122,H-.083,red);
 label(f,'McDonald’s',L*.437,-.21,z+4.013,L*.354,.575,opal,2,.088,alu,0,-.037);
 // Both halves of the small gold arch are a continuous metal profile.
 const w=L*.066;
 for(let j=0;j<2;j++){
    const a=(j+.505)*w+L*.687;
    const p=q=>f.p(a+w*.436*Math.cos(q),-.295,z+3.484+.995*Math.sin(q));
    for(let i=0;i<14;i++)tube(p(i*Math.PI/14),p((i+1)*Math.PI/14),.067,mustard,8);
 }
 counter(f,.371,L*.621,mahogany,linen,false);
 for(let i=0;i<6;i++){
   const l=.369+i*(L-1.06)/6,r=.369+(i+1)*(L-1.06)/6;
   menu(f,l,r-.018,1.137,z+2.369,i%2?iron:chilli);
   tube(f.p(l+.461,1.175,z+3.058),f.p(l+.461,1.175,z+3.749),.018,iron,6);
 }
 for(let i=0;i<3;i++){
    const x=L*.721+i*.969;
    f.box(x-.087,.401,z+.008,x+.071,.539,z+1.091,iron);
    f.box(x-.336,.319,z+.783,x+.317,.548,z+1.956,linen);
    f.front(x-.286,x+.272,.307,z+.951,z+1.911,red);
    f.front(x-.239,x+.232,.301,z+1.446,z+1.846,cream);
 }
}
function island(){
 const [l,b,r,t]=annex[0],cx=(l+r)*.5,cy=(b+t)*.5;
 group('Urban Eatery • central shared four-kitchen counter');
 B(l+.072,b+.024,z,r-.069,t-.024,H-.827,coal);
 B(l-.077,b-.113,H-1.203,r+.079,t+.111,H-1.013,linen);
 B(l-.061,b-.079,H-1.009,r+.069,t+.073,H-.834,clear);
 for(const [a,c,name,m]of [
    [[l,b],[l,cy],'SANSOTEI RAMEN',red],[[l,cy],[l,t],'SUSHI-Q',sky],
    [[r,t],[r,cy],'OSMOW’S',green],[[r,cy],[r,b],'CRÊPE DÉLICIOUS',geyan]]){
   const f=bay(c,a),L=f.n;
   f.box(.144,.021,z,L-.129,1.262,H-1.107,m);
   f.box(.16,-.052,z+2.578,L-.134,.249,H-1.225,iron);
   label(f,name,.51*L,-.129,z+3.226,Math.min(4.104,L*.683),.442,opal,2,.114,alu);
   for(let j=0;j<4;j++)menu(f,.166+j*(L-.322)/4,.114+(j+1)*(L-.322)/4,-.107,z+1.663,m);
   f.box(.191,-.169,z+.887,L-.178,.267,z+.943,vellum);
 }
 for(const [l,b,r,t]of [c0,c1]){
   B(l,b,z,r,t,z+.777,coir);
   B(l-.017,b-.058,z+.731,r+.013,t+.061,z+.834,linen);
   for(let j=0;j<20;j++){
      const y=b+(j+.526)*(t-b)/20;
      B(l+.033,y-.021,z+.012,l+.084,y+.014,z+.734,brown);
   }
 }
}
const c0=[1517.167,-1106.711,1518.16,-1092.113],c1=[1534.461,-1106.628,1535.294,-1091.933];
function feature(){
 group('Urban Eatery • recessed entry relief and halo');
 const l=1511.81,r=1516.286,b=-1107.8,t=-1103.731,u=1515.864;
 B(l,b,z,r,t,H-.008,alu);
 for(let j=0;j<8;j++)for(let k=0;k<8;k++){
   const x=r+.026+.04*((7*j+3*k)%4),y=t-(k+1)*.483;
   B(r-.067,y,z+.226+j*.529,x,y+.476,z+.74+j*.529,(j+k)%3?chilli:red);
 }
 const f=bay([r,b],[r,t]);
 f.box(.201,-.173,z+1.802,3.86,.106,z+3.207,chilli);
 label(f,'urban eatery',2.084,-.229,z+2.742,3.273,.469,linen,2,.069,alu,0,-.029);
 label(f,'TORONTO EATON CENTRE',2.221,-.223,z+2.131,2.224,.149,opal,1,.063,alu,0,.009);
 for(const [z0,z1,r,m]of [[H-.327,H-.032,2.58,butter],[H-.59,H-.239,2.344,offWhite],[H-.626,H-.556,2.131,chilli],
    [H-.657,H-.58,1.984,cream]])pole(u,-1105.842,z0,z1,r,m,36);
 emitter(v(u,-1105.841,H-.693),6.634,2.939,0xffaf6b,4);
}
export function serviceCourt(j,a,b){
 const f=bay(b,a);
 function order(v){
   const fs=split(a,b,v.map(e=>e[0]));
   v.forEach(([,name,m,k,display],n)=>stall(fs[n],name,m,k,display));
 }
 if(j===3||j===4||j===5)sport(f,j!==3);
 else if(j===7||j===21){group('Urban Eatery • red panel recess '+j);supperRoom(f,f.n)}
 else if(j===9)order([[17,'F020 Sbarro',green,1,'sbarro'],[28,'F021 Szechuan Express',wine,3,'SZECHUAN EXPRESS'],[20,'F022 Heal Wellness',sky,5,'HEAL']]);
 else if(j===10)stall(f,'J003A Chick-fil-A',red,2,'Chick-fil-A');
 else if(j===15)stall(f,'F015 Shanghai 360',wine,4,'SHANGHAI 360');
 else if(j===16)stall(f,'F015 Ruby Thai Kitchen',chilli,3,'RUBY THAI');
 else if(j===17)order([[20,'F014 A&W',tangerine,3,'A&W'],[20,'F013 Tim Hortons',red,2,'Tim Hortons'],
   [17,'F012 Subway',green,1,'SUBWAY'],[18,'F011 New York Fries',iron,5,'NEW YORK FRIES']]);
 else if(j===18)order([[25,'F010 Amaya',tangerine,4,'AMAYA'],[23,'F009 Villa Madina',green,5,'VILLA MADINA'],[22,'F008 Poulet Rouge',rubyFlame,2,'POULET ROUGE']]);
 else if(j===20){
   const [a0,a1,a2]=split(a,b,[20,19,20]);
   stall(a0,'F007 KFC',red,1,'KFC');stall(a1,'F006 Bourbon St. Grill',wine,2,'BOURBON ST. GRILL');corridor(a2);
 }else if(j===23)order([[30,'F004 Jimmy the Greek',sky,1,'JIMMY THE GREEK'],[19,'F003 Koryo',red,3,'KORYO'],[28,'F002 Thai Express',green,2,'THAI EXPRESS']]);
 else if(j===26)McDonalds(f);
 else if(j===27)stall(f,'F001A Gong Cha',wine,4,'Gong cha');
 else corridor(f);
 return true;
}
const rubyFlame=new M(0xbc2b21,.499);
export function urbanEatery(){
  furniture();island();feature();
}
