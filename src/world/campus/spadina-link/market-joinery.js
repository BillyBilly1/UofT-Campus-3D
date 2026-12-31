import {showroom} from './kensington-counters.js';
import {leaves,entryPulls} from './market-leaf.js';
import {place} from './detail.js';
// Shop furniture and timber details used in Kensington. All recess dimensions
// measured from the City edge. Interior counter stock is illustrative.
import {B,v,quad,tri,panel,side,under,casing,pipe,rod,tube,paint,wall,cream,iron,
  brass,zinc,ash,limestone,lead,shadow,satin,glass,maple,fir,lit,tar,
  ellipse,ring,line,ledge,arc,glow} from './detail.js';
export * from './detail.js';
export {sash} from './upper.js';

function boxRoom(l,r,y,d,z,t,finish) {
  panel(l,r,d,z,t,finish);
  side(l,y,d,z,t,limestone);
  side(r,y,d,z,t,limestone,true);
  under(l,r,y,d,z,ash);
  under(l,r,y,d,t,cream,true);
}
export function door({a,b,d,no,king=false,plateFace=-.014},t,frame,solid=false,leaf=frame,openRoom=false) {
  const y=d-.082, x=(a+b)/2, h=Math.min(2.413,t-.103);
  if(no==='58'){
    // The central double door looks into the older market arcade.
    // Keep the glazing on the surveyed line; the hallway is visible only.
    boxRoom(a,b,-.002,d+7.53,.11,t,wall.rust);
    for(let i=0;i<4;i++){
      const f=d+.651+i*1.734;
      for(const u of [a+.079,b-.079]){
        B(u-.058,f,.118,u+.053,f+.218,t,paint.bottle);
        B(u-.082,f-.031,2.184,u+.087,f+.238,2.287,brass);
        B(u-.084,f+.363,.164,u+.087,f+1.433,1.046,maple);
        B(u-.113,f+.331,.992,u+.115,f+1.464,1.092,satin);
      }
      B(a+.341,f,2.582,b-.318,f+.219,2.614,lit.white);
      B(a+.016,f,.112,b-.012,f+.039,.124,wall.grey);
    }
    panel(a+.175,b-.179,d+7.497,.382,2.113,paint.bottle);
    line('MARKET',x,d+7.47,1.573,b-a-.534,.226,cream,2);
  }else if(!openRoom)boxRoom(a,b,-.002,d+1.607,.11,t,solid?fir:shadow);
  for(const [l,r] of [[a,a+.046],[b-.053,b]])B(l,-.049,.126,r,d+.046,t,frame);
  B(a,-.059,.118,b,d+.123,.164,limestone);
  for(const z of [.136,h-.064,t-.063])B(a,y,z,b,y+.14,z+.064,frame);
  if(t>h+.064){
    panel(a+.044,b-.048,d,h,t-.06,glass);
    for(const dx of [-.2,.2])B(x+dx-.013,y+.018,h,x+dx+.013,y+.11,t-.039,frame);
  }
  for(const {l,r,edge,mouldings} of leaves(a,b,d,solid)){
    const z=solid?1.246:.342;
    B(l,y,.191,r,y+.068,z,leaf);
    casing(...edge,.234,z-.02,solid?frame:satin,.019);
    for(const u of [l,r-.069])B(u,y,z,u+.069,y+.092,h-.057,leaf);
    panel(l+.065,r-.065,d,z,h-.06,glass);
    casing(l+.052,r-.052,y+.006,z-.002,h-.053,frame,.031);
    if(solid){
      for(const strip of mouldings){
        if(king){
          for(const [z,t] of [[.308,.659],[.696,1.132]])casing(...strip,z,t,frame,.027);
        }else casing(...strip,.346,1.119,frame,.032);
      }
      if(!king)for(const k of [.34,.66])B(l+(r-l)*k-.012,y+.02,z,l+(r-l)*k+.012,d+.026,h-.056,frame);
    } else B(l,y+.004,.944,r,y+.078,.985,frame);
  }
  for(const u of entryPulls(a,b,no)){
    pipe(u,d-.134,.933,1.394,.025,brass,8);
    for(const z of [1.006,1.34])B(u-.017,d-.134,z-.012,u+.017,d+.009,z+.013,brass);
  }
  // Pearl Harbor carries the number on its dark door panel.
  if(no!=='courtyard'&&no!=='EXILE'&&no!=='43B'&&no!=='24'){
    B(x-.216,plateFace,t-.064,x+.216,.062,t+.076,iron);
    line(no,x,plateFace-.006,t+.003,.351,.089,cream,2);
  }
}
// Shop glazing, folding sections, lit case and a room behind each window.
// The outer returns are continuous all the way into the interior reveal.
export function display(l,r,z,t,frame,merch,divs=1,back=2.68,openRoom=false){
  if (r-l<.343){panel(l,r,0,0,t,frame);return}
  const x=(l+r)/2,w=r-l;
  if(merch==='vintage'&&w>1.83){
    // Head of the coffee shop sits below this light, within the fixed panel.
    panel(l,l+.114,0,0,z,frame);
    panel(r-.021,r,0,0,z,frame);
    panel(l+.114,r-.021,0,1.317,z,frame);
  }else panel(l,r,0,0,z,frame);
  if(!openRoom)boxRoom(l,r,-.007,back,z,t,merch==='goods'?fir:shadow);
  panel(l,r,.081,z,t,glass);
  casing(l,r,-.027,z,t,frame,.051);
  B(l,-.087,z-.074,r,.192,z+.022,limestone);
  for(let j=1;j<divs;j++){
    const u=l+j*w/divs;
    B(u-.023,-.027,z,u+.023,.118,t,frame);
  }
  B(l,-.041,t-.421,r,.108,t-.378,frame);
  under(l+.066,r-.066,.474,.565,t-.053,glow,true);
  if(w<.558)return;
  if(typeof merch==='function')return merch(l,r,z,t);
  if(!['bread','cheese','cuts','dress','booth','jars','goods'].includes(merch)){
    showroom(merch,l,r,z,t);
    return;
  }
  if(merch==='bread'||merch==='cheese'||merch==='cuts'){
    B(l+.075,.417,z,r-.082,1.213,z+.487,merch==='cuts'?satin:maple);
    for(let s=0;s<2;s++){
      const h=z+.517+s*.362,n=Math.floor((w-.23)/.341);
      B(l+.046,.422,h-.039,r-.045,1.167,h,merch==='bread'?fir:cream);
      for(let j=0;j<n;j++){
        const a=l+.206+(j+.5)*(w-.42)/n;
        if(merch==='bread'){
          rod(v(a-.025,.498,h+.084),v(a+.047,.966,h+.267),.098,wall.honey,8,.081);
          for(let k=0;k<3;k++)B(a-.057,.553+k*.11,h+.197+k*.041,a+.055,.568+k*.11,h+.207+k*.041,cream);
        }else if(merch==='cheese'){
          pipe(a,.627,h,h+.178,.139,j%2?paint.gold:paint.ivory,10);
          pipe(a,.627,h+.061,h+.117,.142,paint.red,10);
        }else{
          B(a-.144,.447,h,a+.144,.922,h+.041,cream);
          for(let k=0;k<3;k++)B(a-.129,.496+k*.123,h+.039,a+.126,.591+k*.123,h+.117,k===1?paint.rose:wall.ox);
        }
      }
    }
    B(l+.117,.385,z+.45,r-.116,.394,z+.947,glass);
  }else if(merch==='dress'){
    tube(v(l+.03,.551,t-.601),v(r-.03,.551,t-.601),.02,zinc);
    const fabric=[paint.wine,paint.blue,paint.bottle,paint.cream,paint.mango,paint.charcoal];
    for(let j=0;j<Math.floor((w-.231)/.254);j++){
      const a=l+.257+j*.254,b=t-.748,h=j%2?.971:.777;
      pipe(a,.548,b,b+.166,.009,brass,5);
      quad(v(a-.128,.535,b-.085),v(a,.535,b),v(a+.129,.51,b-.085),v(a+.148,.461,b-h),fabric[j%6]);
      B(a-.112,.486,b-h,a+.113,.679,b-.086,fabric[j%6]);
    }
  }else if(merch==='booth'){
    B(l+.092,.761,.201,r-.092,1.279,.803,maple);
    for(let a=l+.26;a<r-.17;a+=.72){
      pipe(a,.611,.121,.571,.046,iron);
      pipe(a,.611,.554,.636,.177,paint.red,10);
      pipe(a,1.174,t-.414,t-.051,.014,lead);
      rod(v(a,1.174,t-.533),v(a,1.174,t-.422),.124,lit.gold,8,.064);
    }
  }else{
    for(let j=0;j<3;j++){
      const h=z+.124+j*.357;
      B(l+.069,.436,h-.042,r-.065,1.021,h,merch==='goods'?maple:zinc);
      for(let a=l+.204;a<r-.136;a+=.237){
        if(merch==='jars'){
          pipe(a,.603,h,h+.204,.095,j===0?paint.gold:j===1?wall.ox:paint.bottle,8);
          pipe(a,.603,h+.203,h+.227,.092,brass,8);
        }else{
          B(a-.089,.571,h,a+.093,.737,h+.232,[paint.bottle,cream,paint.wine][j]);
          panel(a-.082,a+.082,.566,h+.107,h+.166,paint.gold);
        }
      }
    }
  }
}
// Fixed showcases inside otherwise blank passage niches. These use
// the existing recess behind the leaf and never extend into the walk.
function innerCase({a,b,d,no},t){
  const x=(a+b)/2,y=d+1.561;
  if(no==='48'||no==='52'){
    // Narrow return seen through both entry leaves.
    const u=no==='48'?a+.037:b-.193;
    B(u,d+.473,.132,u+.152,y-.031,1.034,maple);
    B(u-.017,d+.449,1.029,u+.17,y-.009,1.084,cream);
    for(const h of [.218,1.611,2.048])B(a+.062,y-.152,h,b-.057,y-.021,h+.046,fir);
    for(const [i,m]of [paint.bottle,wall.gold,paint.rose].entries()){
      pipe(u+.072,d+.61+i*.206,1.083,1.336+i*.052,.064,m,8);
      pipe(u+.072,d+.61+i*.206,1.333+i*.052,1.383+i*.052,.036,brass,7);
    }
  }else if(no==='51'){
    B(a+.026,y-.082,.116,b-.048,y+.016,2.282,wall.ox);
    for(const s of [.179,.572,.975])B(a+.016,d+s,.123,a+.093,d+s+.052,2.121,fir);
    B(a+.074,y-.121,.11,b-.076,y-.043,1.047,paint.maroon);
    B(a+.055,y-.224,1.011,b-.064,y-.024,1.074,maple);
    for(const [u,h,m] of [[x-.214,1.438,paint.bottle],[x+.066,1.219,cream],[x+.244,1.319,wall.rose]]){
      pipe(u,y-.138,1.071,h,.068,m,8);
      pipe(u,y-.138,h-.007,h+.087,.036,brass,7);
    }
    for(const z of [1.551,2.04])B(a+.107,y-.139,z,b-.125,y-.044,z+.039,fir);
  }else if(no==='55'){
    B(a+.054,y-.027,.119,b-.067,y+.041,2.178,wall.brown);
    for(const p of [a+.155,b-.168])B(p-.049,y-.262,.112,p+.053,y-.018,2.021,lead);
    for(const h of [.224,.82,1.231,1.68,2.013]){
      B(a+.131,y-.297,h,b-.149,y+.012,h+.055,maple);
      if(h>2)break;
      for(let i=0;i<2+(h<.5?2:0);i++){
        const u=h>1.45?x+.167:x-.158;
        B(u-.154,y-.275+i*.029,h+.053+.072*i,u+.165,y-.032,h+.12+.072*i,i%2?wall.sand:paint.indigo);
      }
    }
    B(a+.013,d+.215,.297,a+.051,d+1.02,1.992,maple);
    B(a+.047,d+.256,.352,a+.067,d+.984,1.935,zinc);
  }else if(no==='56B'){
    B(a+.043,y-.024,.124,b-.052,y+.042,2.232,maple);
    B(a+.129,y-.041,.214,b-.126,y-.018,2.161,paint.indigo);
    B(a+.161,y-.052,.316,b-.169,y-.036,2.06,zinc);
    B(a+.031,d+.531,.112,a+.202,d+1.381,.722,maple);
    B(a+.026,d+.518,.717,a+.23,d+1.406,.817,paint.violet);
    for(const u of [a+.114,b-.115])pipe(u,y-.093,.338,2.106,.019,lit.gold,6);
  }else if(no==='66'){
    B(a+.053,y-.062,.112,b-.069,y,2.413,fir);
    for(const [i,h] of [.424,.94,1.392,1.981,2.336].entries()){
      B(a+.062,y-.292,h,b-.091,y-.043,h+.066,maple);
      if(i===4)break;
      const x0=x+(i%2?.139:-.123);
      pipe(x0,y-.186,h+.063,h+.227,.092,i%2?wall.rose:paint.spruce,8);
      pipe(x0,y-.186,h+.226,h+.304,.042,brass,7);
      pipe(x0,y-.186,h+.302,h+.332,.057,cream,7);
    }
  }else if(no==='70'){
    B(a+.065,y-.252,.112,b-.059,y+.033,.673,fir);
    B(a+.038,y-.308,.668,b-.024,y+.042,.768,maple);
    for(let j=0;j<6;j++){
      const u=a+.147+.108*j;
      B(u,y-.142-(j%2)*.03,.772,u+.11,y+.026,2.191,j%2?paint.wine:wall.ox);
    }
    rod(v(a+.079,y-.167,2.192),v(b-.072,y-.167,2.192),.017,brass,6);
  }else return;
  B(x-.242,d+.865,t-.22,x+.242,d+.983,t-.143,iron);
  B(x-.214,d+.872,t-.238,x+.223,d+.941,t-.211,lit.gold);
  for(const p of [x-.197,x+.197])pipe(p,d+.912,t-.181,t,.013,zinc,5);
}
export function streetShop(e,finish,frame,goods,t=2.955,z=.528,divs=1,room=null){
  const {l,r,a,b}=e,w=r-l;
  if(e.stairs){
    const [n,rise,run,front]=e.stairs,dz=n*rise;
    place(v(0,0,dz),v(1,0,0),()=>door(e,t-dz,frame));
    for(let i=0;i<n;i++){
      const y=-front-i*run,z=.145+dz-i*rise;
      B(e.x-.644,y,.098,e.x+.644,i?y+run:e.d,z-.038,wall.grey);
      B(e.x-.644,y-.016,z-.038,e.x+.644,i?y+run:e.d,z,limestone);
    }
    for(const u of [e.x-.615,e.x+.615]){
      const y=-front-(n-1)*run;
      for(const d of [0,n-1])pipe(u,-front-d*run,.146+(n-d)*rise,1.02+(n-d)*rise,.023,iron);
      rod(v(u,y,1.02+rise),v(u,-front,1.02+dz),.027,iron);
      rod(v(u,-front,1.02+dz),v(u,0,1.02+dz),.027,iron);
    }
  }else door(e,t,frame,false,frame,!!room);
  if(room)room(e,t,z);
  else if(!e.stairs)innerCase(e,t);
  for(const [p,q] of [[l,a],[b,r]]){
    // At 80 Kensington / 185 Baldwin two displays share a corner
    // post. Keep the Baldwin case behind the jamb of the shallower one.
    const s=e.no==='185'&&p===l?1.337:Math.min((q-p)*.31,.173);
    panel(p,p+s,0,0,t,finish);
    panel(q-s,q,0,0,t,finish);
    display(p+s,q-s,z,t,frame,goods,q-p>2?divs:1,e.no==='80'?1.256:2.68,!!room);
    if(q-p>.41)B(p+.011,-.043,.174,p+.063,.075,t,frame);
  }
}
export function blade(l,r,z,t,skin,script,text,mode=1){
  B(l,-.209,z,r,.047,t,skin);
  casing(l+.027,r-.027,-.22,z+.024,t-.022,script,.014);
  line(text,(l+r)*.5,-.232,(z+t)*.5,r-l-.262,(t-z)*.482,script,mode,.009);
}
export function gable(l,r,z,rise,finish,trim,kind='loft',run=5.2){
  const c=(l+r)*.5;
  const lt=v(l,-.08,z),rt=v(r,-.08,z),tip=v(c,-.08,z+rise);
  tri(lt,rt,tip,finish);
  tri(v(l,run,z),v(c,run,z+rise),v(r,run,z),finish);
  for(const [a,b] of [[lt,tip],[tip,rt]]){
    quad(a,b,v(b.x,run,b.z),v(a.x,run,a.z),tar);
    rod(a,b,.091,trim,5);
    rod(v(a.x,-.111,a.z-.19),v(b.x,-.111,b.z-.19),.042,trim,5);
    for(let y=.222;y<run;y+=.747)
      tube(v(a.x,y,a.z+.021),v(b.x,y,b.z+.021),.017,ash,4);
  }
  if(kind==='loft'){
    const a=c-.328,b=c+.328,h=z+rise*.493;
    boxRoom(a,b,-.427,-.089,z+.071,h,shadow);
    panel(a,b,-.274,z+.071,h,glass);
    casing(a-.04,b+.04,-.352,z+.029,h+.056,trim,.064);
    B(a-.116,-.468,z-.042,b+.116,-.07,z+.079,trim);
    B(a-.066,-.371,h-.052,b+.066,-.082,h+.083,trim);
    for(const x of [a,b])side(x,-.348,-.075,z+.042,h+.055,trim,x===a);
    B(c-.021,-.312,z+.081,c+.021,-.226,h,trim);
  }
  if(kind==='round'){
    ellipse(c,-.089,z+rise*.396,.584,.584,shadow);
    ring(c,-.104,z+rise*.396,.344,.344,trim,.073,18);
  }
}
export function stack(x,y,z,h,m=wall.ox){
  B(x-.341,y-.252,z,x+.343,y+.262,z+h,m);
  for(const p of [h-.293,h-.089])B(x-.412,y-.304,z+p,x+.412,y+.314,z+p+.095,limestone);
  for(const a of [x-.157,x+.157]){
    pipe(a,y,z+h,z+h+.263,.111,wall.warm,8);
    pipe(a,y,z+h+.26,z+h+.272,.092,shadow,8);
  }
}
