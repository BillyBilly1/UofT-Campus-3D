// 335 Yonge. Kiosks face the pedestrian aisle, with an enclosing fruit
// cage at the west gate, strings of bulbs and a separate picnic shelter.
import {v,B,M,X,Y,Z,rod,span,place,group,tri,quad,face,brass,chalk,oak,pewter,lead,lamp,ink,red,clay,cream,wine,ice,stone,iron,concrete,linen,ash,slate,fern,zinc,pair,room,awning,canopy,label,glazing,emitter,pane,plant,crown,perimeter,grille,panel,door,curtain,plate,rail} from '../axis-north/fabric.js';
import {booths,chairs} from './plan.js';
const yellow=new M(0xf8c336,.465),gold=new M(0xf7bb45,1.703),peach=new M(0xe89151,.0212),faint=new M(0xe8eaeb,1.49);
// Kiosk shells are portable. Counter joinery, lighting and display fixtures
// follow the different types of food service. Menu layouts are estimates.
const coffee=new M(0x503025,.38),green=new M(0x6a9639,.0218),orange=new M(0xe34d18,.33),vanilla=new M(0xf6dcad,.0212);
function menu(x,y,z,w,h,m,n,k){
 const c=m===ink||m===coffee||m===wine?chalk:ink;
 B(x,y,z,x+w,y+.087,z+h,lead);
 panel(x+.02,x+w-.02,y-.011,z+.02,z+h-.02,m);
 for(let i=0;i<n;i++){
   const l=z+h-(i+.71)*h/n;
   const accent=[peach,red,green,yellow,brass][(i+k)%5];
   rod(v(x+w*.159,y-.014,l),v(x+w*.159,y-.041,l),Math.min(.089,h/n*.294),accent,9);
   for(let j=0;j<3;j++){
     const t=l+(.79-j)*h/n*.146;
     panel(x+w*.328,x+w*(.627+.068*((i+j)%4)),y-.024,t,t+.016,c);
   }
   panel(x+w*.876,x+w*.945,y-.023,l,l+.032,c);
 }
}
function vat(x,y,z,r,h,m){
 rod(v(x,y,z),v(x,y,z+h),r,m,10,r*1.113);
 rod(v(x,y,z+h),v(x,y,z+h+.018),r*1.184,pewter,12);
}
function stall(w,n,c,i){
 const m=new M(c,.36),front=[charcoal,red,oak,pink,orange,ink,iron,cream,fern,concrete,blue,wine][i],
   counter=[oak,pewter,oak,chalk,steel,steel,zinc,linen,oak,steel,oak,pewter][i],
   board=[ink,wine,coffee,pink,chalk,ink,ink,cream,fern,ink,blue,red][i],
   signage=[faint,gold,vanilla,white,red,yellow,faint,ink,chalk,white,lamp,gold][i],
   height=[3.66,3.911,3.885,3.54,3.881,3.735,3.691,3.92,3.694,3.84,3.771,4.023][i];
 B(0,0,.14,w,4.469,.417,iron);
 for(let a of [0,w-.135])B(a,0,.401,a+.131,4.43,3.026,m);
 B(0,4.29,.401,w,4.46,3.011,concrete);
 B(-.031,-.144,2.984,w+.031,4.468,3.176,zinc);
 B(.129,0,.36,w-.128,.339,1.179,front);
 B(.035,-.337,1.17,w-.032,.47,1.269,counter);
 if([0,3,6,11].includes(i)){
   const step=i===3?.073:i===11?.37:.166;
   for(let k=.241;k<w-.181;k+=step)B(k,-.024,.449,k+step*.35,.017,1.142,i===6?steel:i===11?yellow:front);
 }else if([1,4,9].includes(i)){
   for(let j=0;j<4;j++)for(let k=.17;k<w-.332;k+=.222)B(k,-.022,.455+.164*j,k+.216,.021,.615+.164*j,(j+Math.round(k/.222))%2?front:cream);
 }else{
   for(let j=0;j<6;j++)B(.21,-.026,.444+.114*j,w-.21,.032,.529+.114*j,i===2?oak:i===8?green:m);
 }
 B(.063,-.167,2.543,w-.067,.186,height,m);
 B(.119,-.223,2.916,w-.124,-.13,height-.071,board);
 // The printed fascia sits forward of the retracted hood. The original hood
 // projected far enough to hide the lower half of the letters from the aisle.
 const wide=[2,3,5,11].includes(i), d=wide?.643:.284;
 if(wide){
   B(.089,-d,2.715,w-.091,.083,2.869,counter);
   B(.089,-d-.042,2.546,w-.091,-d+.074,m.col===0x875431?2.781:2.857,m);
   for(let a=.211;a<w-.183;a+=.288)B(a,-d-.062,2.55,a+.078,-d+.055,2.756,i===2?cream:pewter);
 }
 const fy=wide?-.748:-.268;
 if(wide){
   B(.11,fy+.013,2.874,w-.119,-.159,height-.078,board);
   for(let a of [.36,w-.379])rod(v(a,-.11,2.658),v(a,fy+.212,2.97),.023,iron,5);
 }
 const h=i===6?.287:i===11?.367:i===4?.504:i===2?.458:.397;
 label(n,w*.5,fy,(height+2.849-h)/2,w-.361,h,signage,[2,3,7,11].includes(i)?.161:0);
 if(i===2||i===5||i===10)for(let x=.186;x<w-.161;x+=.241)rod(v(x,fy,height-.123),v(x,fy-.057,height-.123),.034,lamp,6);
 const upright=[0,4,5,8,10].includes(i);
 if(upright)menu(.106,-.176,1.292,.796,1.202,board,5,i);
 const count=[2,4,1,2,3,2,4,3,1,3,2,2][i];
 for(let j=0;j<count;j++){
   const x=.16+j*(w-.28)/count;
   const l=1.582+(i%3)*.084;
   menu(x,.98+i%2*.212,l,(w-.33)/count-.05,2.812-l,[board,linen,ink,cream][(j+i)%4],3+(i+j)%4,i+j);
 }
 if([0,6,9].includes(i)){
   B(w-1.921,.174,1.262,w-.276,.89,1.387,iron);
   for(let k=0;k<11;k++)B(w-1.851+.141*k,.118,1.379,w-1.812+.141*k,.907,1.406,lead);
   for(let j=0;j<3;j++)for(let k=0;k<4;k++){
     const x=w-1.571+j*.48;
     rod(v(x,.31,1.41+.063*k),v(x,.31,1.474+.063*k),.164,[peach,wine,green,vanilla][k],12,k===3?.107:.166);
   }
 }else if(i===1||i===7){
   for(let k=0;k<(i===1?4:7);k++){
     const x=.411+k*.434;
     vat(x,.12,1.269,.167,.134,pewter);
     rod(v(x,.12,1.409),v(x,.12,1.444),.161,[green,red,peach,cream][k%4],10);
   }
   if(i===7){
     rod(v(w-.696,.352,1.266),v(w-.696,.352,2.499),.018,zinc,7);
     rod(v(w-.696,.352,1.417),v(w-.696,.352,2.352),.16,coffee,10,.264);
   }
 }else if(i===2){
   for(let j=0;j<3;j++){
     const u=.564+j*.397;
     vat(u,.09,1.269,.131,.246,cream);
     for(let k=0;k<6;k++)rod(v(u+.039*(k-2.5),.091,1.473),v(u+.064*(k-2.5),.131,1.914-.065*(k%3)),.026,peach,8);
   }
   menu(w-1.351,-.096,1.292,1.131,1.181,coffee,4,2);
 }else if(i===3||i===10){
   B(.963,-.167,1.269,w-.241,.63,1.949,glazing(-7));
   B(.928,-.192,1.933,w-.202,.659,1.99,pewter);
   B(.932,-.151,1.597,w-.221,.622,1.624,pewter);
   for(let j=0;j<2;j++)for(let k=0;k<6;k++){
     const u=1.224+.377*k,z=1.279+.357*j;
     rod(v(u,.071,z),v(u,.071,z+.145),.132,[peach,vanilla,pink][(j+k)%3],10);
     rod(v(u,.071,z+.145),v(u,.071,z+.217),.141,chalk,9,.052);
   }
 }else if(i===4){
   B(1.452,.066,1.269,w-.276,.712,1.355,iron);
   for(let k=0;k<8;k++){
     const u=1.669+.263*k;
     rod(v(u,.169,1.419),v(u,.885,1.419),.019,oak,6);
     rod(v(u,.301,1.422),v(u,.719,1.422),.078,k%3?peach:orange,9);
   }
 }else if(i===5||i===8){
   for(let j=0;j<(i===8?2:1);j++){
     B(1.059,.062+j*.211,1.298+j*.126,w-.286,.489+j*.211,1.316+j*.129,oak);
     for(let k=0;k<7;k++)vat(1.241+.355*k,.197+.226*j,1.308+.128*j,.104,.178+.1*(k%3),[orange,green,wine,coffee][(k+j)%4]);
   }
 }else{
   for(let j=0;j<3;j++){
     vat(.353+j*.63,.136,1.273,.263,.229,steel);
     rod(v(.353+j*.63,.136,1.515),v(.353+j*.63,.136,1.561),.28,lead,12,.083);
   }
   menu(w-1.48,-.05,1.293,1.102,1.183,red,5,3);
 }
 if([1,2,3,8,11].includes(i)){
   for(let k=0;k<3;k++){
     const x=w*(k+1)/4,z=2.288+.071*(k%2);
     rod(v(x,.336,z),v(x,.336,3.046),.014,ink,5);
     rod(v(x,.336,z),v(x,.336,z-.156),.053,i===8?green:m,8,.172);
     rod(v(x,.336,z-.156),v(x,.336,z-.222),.102,lamp,7,.037);
   }
 }else B(.21,.371,2.866,w-.212,.485,2.944,i===10?faint:lamp);
 if([0,4,6,9,11].includes(i)){
   const x=i===6?w*.66:w*.53;
   B(x-.55,1.422,3.168,x+.611,2.71,3.52,steel);
   rod(v(x,2.016,3.477),v(x,2.016,4.197),.211,steel,12);
   rod(v(x,2.016,4.124),v(x,2.016,4.32),.344,lead,12,.244);
 }
 emitter(v(w*.5,-.31,2.468),4.42,[23,17,28,21,25,14,19,13,18,24,20,26][i],i===3||i===4||i===10?0xdbefff:0xffd8a3);
}
const charcoal=new M(0x25272c,.41),pink=new M(0xbf7186,.456),blue=new M(0x25547c,.411),white=faint;
const steel=pewter;
export function market(){
 group('335 Yonge • World Food Market');
 for(let j=0;j<18;j++)B(1588.42+j*2.012,-890.58,.135,1590.418+j*2.012,-869.41,.201,j%3?ash:concrete);
 booths.forEach(([x,y,w,n,c],i)=>{
   const a=y>-885;
   place(v(a?x:x+w,a?y-4.47:y,0),X.scale(a?1:-1),()=>stall(w,n,c,i));
 });
 for(let x of [1589.11,1595.37,1602.38,1609.52,1617.66]){
   for(let y of [-876.84,-883.41])rod(v(x,y,.19),v(x,y,5.409),.044,iron,7);
   const pt=j=>v(x,-883.41+j*.3285,4.968-.771*Math.sin(Math.PI*j/20));
   for(let j=0;j<20;j++){
     rod(pt(j),pt(j+1),.014,ink,4);
     if(j%2)rod(pt(j),pt(j).add(v(0,0,-.194)),.051,lamp,7,.083);
   }
 }
 for(const [x,y] of chairs){
   for(let i of pair){
     B(x-1.398,y+i*.744-.162,.65,x+1.398,y+i*.744+.162,.715,oak);
     const u=x+i*1.07;
     B(u-.063,y-.891,.543,u+.063,y+.891,.659,oak);
     B(u-.084,y-.382,.872,u+.084,y+.382,.968,oak);
     for(let j of pair){
       const off=u+j*.058;
       rod(v(off,y+j*.75,.228),v(off,y-j*.255,.892),.073,oak,4);
       B(off-.064,y+j*.75-.069,.199,off+.064,y+j*.75+.069,.244,lead);
       rod(v(u-.161,y+j*.204,.602),v(u+.165,y+j*.204,.602),.026,pewter,8);
     }
     B(x-1.118,y+i*.741-.035,.599,x+1.118,y+i*.741+.035,.654,coffee);
   }
   for(let i=-2;i<3;i++)B(x-1.421,y+i*.162-.077,.962,x+1.421,y+i*.162+.077,1.032,oak);
 }
 for(let k=0;k<4;k++){
   const x=1596.85+k*5.336;
   B(x-.083,-881.74,3.113,x+.083,-877.802,3.256,oak);
   for(let y of [-878.032,-881.518]){
     B(x-.089,y-.098,.186,x+.088,y+.102,3.298,oak);
     rod(v(x,y,3.173),v(x,-879.75,3.618),.076,oak,4);
   }
 }
 B(1596.52,-879.82,3.527,1613.15,-879.675,3.706,coffee);
 for(let s of pair)quad(v(1596.39,-879.75,3.699),v(1613.32,-879.75,3.699),v(1613.32,-879.75+s*2.183,3.191),v(1596.39,-879.75+s*2.183,3.191),oak);
 place(v(1588.78,-875.46,0),Y.scale(-1),()=>{
   for(let x of [.18,7.297])B(x-.068,-.123,.163,x+.148,.196,5.321,ink);
   B(0,-.133,3.601,7.461,.184,5.493,yellow);
   B(.187,-.181,3.963,7.311,.083,5.354,ink);
   label('WORLD FOOD MARKET',3.76,-.198,4.323,6.772,.583,lamp);
   label('335 YONGE ST',3.72,-.192,3.672,4.217,.245,ink);
   for(let x of [-1.33,1.126,3.583,6.036,8.48]){
     rod(v(x,.064,4.926),v(x,.064,6.991),.037,zinc,6);
     B(x,.065,6.176,x+1.055,.094,6.912,x>3?red:fern);
     B(x+.331,.039,6.177,x+.669,.108,6.911,chalk);
   }
 });
 for(let j=0;j<3;j++){
   const z=.428+j*.634;
   B(1590.28,-888.29,z,1593.39,-883.6,z+.108,oak);
   for(let k=0;k<10;k++)for(let l=0;l<4;l++){
     const p=v(1590.52+l*.422,-883.87-.412*k,z+.108);
     rod(p,p.add(v(0,0,.289+(k%2)*.104)),.168,[peach,fern,yellow,lime][(k+j)%4],7,.093);
   }
 }
 place(v(1588.72,-872.1,0),Y.scale(-1),()=>{
   B(0,-.081,.184,4.44,.12,3.138,red);
   B(.135,-.131,.332,4.309,.048,2.993,ink);
   B(1.303,-.202,1.231,3.118,-.129,2.126,oak);
   label('POKE BURGER',2.221,-.239,2.313,3.954,.437,gold);
   for(let j=0;j<3;j++)B(1.326,-.228,1.355+j*.224,3.107,-.162,1.531+j*.224,[peach,fern,yellow][j]);
 });
 for(let i=0;i<35;i++)B(1588.74,-889.26+.16*i,.186,1588.773,-889.234+.16*i,3.264,zinc);
 for(let j=0;j<13;j++)B(1588.738,-889.31,.27+.251*j,1588.778,-883.579,.288+.251*j,zinc);
 for(let i of [1615.31,1621.45])B(i,-887.84,.143,i+.21,-883.61,2.187,oak);
 B(1614.84,-888.45,2.122,1621.88,-883.471,2.31,linen);
 B(1614.98,-884.18,.19,1621.82,-883.55,.931,oak);
}
const lime=new M(0x80a445,.0218);
