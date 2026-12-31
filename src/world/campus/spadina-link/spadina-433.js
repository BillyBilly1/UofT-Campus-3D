// CBRE 433 Spadina brochure pp 1–3, commercial unit 1,468 ft².
// The corner display, pivot leaf, pair of upper-floor entrances, neutral
// lightbox and white retail joinery are visible in the leasing photos.
// Depth of the clear passage and unphotographed upper landings estimated.
import {B,M,wall,paint,stone,ink,iron,cream,brass,lead,glass,satin,ash,glow,
  panel,side,under,casing,stile,rail,ellipse,pipe,line,rod,v,pull} from './detail.js';
const slate=new M(0x343435,.0214),skin=new M(0x434446,.29),fog=new M(0xbbc6c4,-7);
const paving=new M(0xaba390,.0214);
function plate(a,b,l,t,m){
  B(a,-.016,l,b,.112,t,m);
  B(a+.008,-.021,l+.013,b-.007,.011,t-.009,slate);
}
export function darkDoor({a,b,depth:d},h,k){
  const l=a+.044,r=b-.046,x=(a+b)*.5;
  B(a,-.037,.117,b,d+.161,.198,stone);
  for(const u of [a,b]){
    side(u,0,d+.187,.18,h,ink,u===b);
    stile(u-.023,-.023,.182,u+.025,d+.047,h,iron);
  }
  under(a,b,0,d+.131,h-.007,slate,true);
  // A narrow landing is seen through each of the three separated lites.
  panel(a,b,1.693,.184,h,ash);
  for(let n=0;n<5;n++){
    const y=k===441?1.041+n*.126:.59+n*.208;
    B(l,y,.164,r,y+(k===441?.133:.215),.288+n*.182,lead);
    rail(l,y-.012,.266+n*.182,r,y+(k===441?.127:.19),.293+n*.182,satin);
  }
  for(const p of [l,r])side(p,d,1.701,.171,h,wall.ink,p===r);
  B(l,d,.189,l+.139,d+.084,2.186,slate);
  B(r-.139,d,.189,r,d+.084,2.186,slate);
  let z=.191;
  for(const [j,c] of [.601,1.139,1.641].entries()){
    const u=x-(j===1?.14:.132),w=2*(x-u);
    B(l+.139,d,z,r-.139,d+.092,c-.133,slate);
    for(const [a,b] of [[l+.139,u],[u+w,r-.139]])if(b>a)B(a,d,c-.133,b,d+.092,c+.133,slate);
    panel(u,u+w,d+.042,c-.133,c+.133,glass);
    casing(u-.017,u+w+.017,d-.004,c-.149,c+.15,skin,.019);
    if(k===2&&j===2){
      panel(u+.035,u+w-.032,d+.013,c-.104,c+.113,cream);
      for(let n=0;n<4;n++)panel(u+.059,u+w-.061,d+.011,c+.057-n*.03,c+.065-n*.03,iron);
    }
    z=c+.133;
  }
  B(l+.139,d,z,r-.139,d+.083,2.185,slate);
  rail(l,d-.023,2.173,r,d+.087,2.249,ink);
  panel(l,r,d+.039,2.237,h,fog);
  under(l,r,d+.031,1.697,h-.016,slate,true);
  under(l,r,d+.031,1.697,2.247,skin);
  for(const z of [2.47,2.636])B(l+.022,1.102,z,r-.022,1.139,z+.064,lead);
  for(const t of [2.322,2.405,2.717])rail(l,.349,t,r,.424,t+.031,satin);
  B(x-.134,d-.018,.833,x+.133,d+.012,.914,lead);
  panel(x-.11,x+.112,d-.022,.851,.891,ink);
  for(const t of [1.046,1.174]){
    ellipse(a+.131,d-.007,t,.07,.069,satin,10);
    ellipse(a+.131,d-.011,t,.022,.031,ink,6);
  }
  rod(v(a+.13,d-.075,1.043),v(a+.248,d-.075,1.043),.017,satin,7);
  rod(v(a+.13,d-.075,1.043),v(a+.13,d+.01,1.043),.024,satin,7);
  if(k===441)line('441',x,d-.012,1.401,.178,.065,cream,2,.004);
  if(k===1)line('433',x,d-.008,1.414,.187,.062,brass,1,.004);
}
function shopRoom(a,b,h){
  const red=new M(0xb83323,.29),tile=new M(0xb7a89b,.0214);
  const d=8.424;
  under(a,b,.115,d,.171,tile);
  for(let y=.649;y<d;y+=.593)under(a,b,y,y+.009,.174,lead);
  for(let x=a+.593;x<b;x+=.593)under(x,x+.008,.173,d,.175,lead);
  under(a,b,.029,d,h,cream,true);
  panel(a,b,d,.163,h,paint.ivory);
  side(a,.109,d,.162,h,wall.rust);
  side(b,.097,d,.165,h,cream,true);
  for(const z of [.183,h-.094]){
    B(a,.106,z,a+.061,d,z+.084,cream);
    B(b-.073,.107,z,b,d,z+.082,cream);
  }
  for(const [y,t] of [[2.041,3.934],[4.163,5.673]]){
    for(const x of [a+.115,b-.117]){
      B(x-.107,y,.207,x+.092,t,.734,paint.ivory);
      for(const z of [.738,1.082,1.463,1.787,2.103,2.379]){
        B(x-.094,y,z,x+.096,t,z+.042,cream);
        for(const k of [y,t-.033,(y+t)*.5])B(x-.094,k,z,x+.093,k+.032,z+.248,satin);
      }
      B(x-.094,y,2.423,x+.096,t,2.528,lead);
    }
  }
  for(const k of [6.19,6.302]){
    B(a,k,.168,a+.181,k+.105,h,red);
    B(b-.218,k,.166,b,k+.104,h,red);
    B(a+.181,k,h-.251,b-.217,k+.105,h,red);
  }
  for(let j=0;j<4;j++){
    const y=1.938+j*1.575,x=(a+b)*.5;
    rail(x-.028,y,h-.05,x+.027,y+.899,h,lead);
    for(const t of [y+.096,y+.778])pipe(x,t,h-.149,h-.041,.046,glow,7);
  }
  B(a+.062,5.312,.168,a+1.181,5.672,1.113,paint.white);
  B(a+.048,5.209,1.111,a+1.21,5.683,1.161,satin);
}
export function formerShop(q,high){
  const {start:a,end:b,cells:[bay,door,jamb,left,div,right]}=q;
  const h=3.056,d=door.depth,s=door.a,t=door.b;
  shopRoom(a,t,h);
  plate(a,bay.a,.104,h,iron);
  plate(jamb.a,jamb.b,.115,h,ink);
  plate(div.a,div.b,.114,h,ink);
  plate(right.b,b,.105,h,ink);
  for(const p of [div,jamb]){
    rail(p.a,-.032,2.163,p.b,.016,2.175,iron);
    rail(p.a,-.052,.156,p.b,.021,.205,lead);
  }
  // The vertical film stops below the clear overlight. Leave the corner
  // return in glass so the shop can still be seen from the recess.
  B(bay.a,-.061,.126,s,.124,.427,slate);
  B(s-.084,.016,.133,s,d,.424,slate);
  for(const u of [bay.a,s])stile(u-.023,-.021,.184,u+.026,.085,h,ink);
  panel(bay.a,s,.041,.421,2.317,fog);
  panel(bay.a,s,.041,2.318,h,glass);
  side(s,.028,d,.422,2.339,fog);
  side(s,.028,d,2.34,h,glass);
  for(const y of [.031,d*.744,d])B(s-.026,y-.023,.426,s+.027,y+.031,h,ink);
  for(const z of [.402,2.312,h-.067]){
    rail(bay.a,-.032,z,s+.027,.087,z+.048,iron);
    B(s-.024,.052,z,s+.026,d,z+.048,iron);
  }
  for(let u=bay.a+.092;u<s-.038;u+=.077)panel(u,u+.026,.186,2.365,h,paint.gray);
  B(s,-.046,.101,t,d+.184,.184,paving);
  B(s,d-.085,.163,t,d+.083,.221,satin);
  side(t,.004,d+.097,.187,h,slate,true);
  under(s,t,0,d+.146,h-.043,ink,true);
  pipe((s+t)/2,d*.449,h-.062,h-.027,.07,glow);
  for(const u of [s+.036,t-.03])stile(u-.023,d-.044,.19,u+.026,d+.067,h,iron);
  for(const z of [.191,2.317,h-.092])rail(s,d-.038,z,t,d+.057,z+.079,iron);
  panel(s+.045,t-.046,d,.22,2.322,glass);
  panel(s+.047,t-.041,d,2.389,h-.077,glass);
  under(s+.035,t-.035,d-.027,d+.659,h-.072,iron,true);
  side(t-.042,d-.015,d+.661,2.337,h-.074,iron,true);
  panel(s+.079,t-.084,d+.027,.438,1.963,fog);
  pull(s+.132,d-.034,.936,satin,.412);
  for(const z of [.497,1.982])B(t-.092,d-.048,z,t-.013,d+.044,z+.139,lead);
  darkDoor(left,h,1);
  darkDoor(right,h,2);
  B(a,-.094,h,b,.077,high,slate);
  const end=b-1.252;
  panel(a+.063,end,-.101,h+.094,high-.128,skin);
  casing(a+.286,end-.274,-.107,h+.192,high-.218,paint.charcoal,.014);
  for(const x of [a+.286,end-.286])for(const z of [h+.202,high-.234])ellipse(x,-.113,z,.025,.025,satin,7);
  for(const x of [s-.354,div.a-.34,b-.41]){
    B(x-.059,-.16,h+.089,x+.063,-.081,h+.225,satin);
    rod(v(x,-.146,h+.216),v(x,-.191,h+.31),.011,iron,6);
  }
  rail(a,-.175,high-.093,b,.041,high,ink);
  rail(a,-.212,high-.042,b,.061,high+.029,lead);
}
