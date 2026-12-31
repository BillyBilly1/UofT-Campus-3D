// Counter equipment is inferred from the merchants' food and drink.
// The fascia, lower glass graphics, door reveals and lights stay in place.
import {B,v,rod,panel,pipe,under,ellipse,paint,lit,wall,iron,lead,satin,cream,
  brass,glass,zinc,maple,fir} from './detail.js';
import {bun,turned,squeeze,jar,bag,lamps} from './baldwin-stock.js';

function pot(x,y,z,r,m){
  turned(x,y,z,r,r,[[0,.64],[.057,.966],[.144,1],[.171,.86,brass],[.19,.92,m]],wall.honey,10);
  for(const d of [-1,1])rod(v(x+r*.863*d,y,z+.114),v(x+r*1.27*d,y,z+.159),.023,brass,6);
  rod(v(x+.051,y,z+.183),v(x-.087,y+.064,z+.414),.014,satin,5);
}
function bowls(x,y,z,n,col){
  for(let j=0;j<n;j++){
    const a=z+j*.057;
    turned(x,y,a,.126,.126,[[0,.41],[.072,.953],[.087,1]],col,9);
  }
}
export function curry(l,r,z,t){
  const c=(l+r)*.5;
  B(l+.037,.571,z,r-.032,1.363,1.237,wall.ox);
  B(l+.02,.54,1.225,r-.029,1.418,1.317,satin);
  // Copper serving pans sit above the poster line. One end of the ledge
  // takes a bread basket, a brass cup and a folded stack of plates.
  for(const [j,m]of [paint.maroon,paint.orange,paint.mango].entries())
    pot(l+.271+j*.481,.801+.048*(j%2),1.317,.167,m);
  const a=r-.431;
  turned(a,.908,1.317,.277,.204,[[0,.877],[.134,1]],maple,10);
  for(const [dx,dy,h]of [[-.11,.02,.137],[.095,-.008,.2],[-.022,-.057,.114]])
    bun(a+dx,.884+dy,1.423,.118,.086,h,paint.gold);
  bowls(r-.191,1.199,1.317,4,cream);
  B(l+.063,1.659,z,r-.044,2.571,1.304,paint.charcoal);
  B(l+.066,1.617,1.279,r-.039,2.604,1.374,brass);
  B(l+.037,2.483,1.361,r-.044,2.571,2.702,wall.brick);
  // Tiled oven mouth and skewers. The neck is open and rimmed with clay.
  const x=l+.534;
  turned(x,1.992,1.374,.393,.334,[[0,.77],[.144,1],[.417,.773],[.501,.565],[.547,.616,paint.black]],wall.sand,12);
  pipe(x,1.992,1.916,1.927,.167,paint.ink,11);
  for(const [dx,h]of [[-.081,2.137],[.016,2.221],[.096,2.184]]){
    rod(v(x+dx,1.99,1.918),v(x+dx*1.81,1.933,h),.012,satin,5);
    rod(v(x+dx*1.81,1.933,h),v(x+dx*2.1,1.907,h+.099),.021,fir,6);
  }
  B(l+.051,1.407,2.376,c+.013,2.596,2.529,lead);
  B(l+.198,1.709,2.528,c-.117,2.382,t,iron);
  under(l+.111,c-.109,1.44,1.512,2.371,lit.gold,true);
  for(const h of [1.774,2.186,2.56]){
    B(c+.107,1.943,h-.044,r-.039,2.493,h,maple);
    if(h>2.5)continue;
    for(let j=0;j<3;j++)jar(c+.284+j*.272,2.101,h,.099,.204+.031*(j%2),j===1?paint.mango:paint.red);
  }
  bowls(c+.351,1.891,1.374,4,paint.ivory);
  bowls(r-.278,2.027,1.374,3,paint.aqua);
}

export function fruit(l,r,z,t){
  const c=(l+r)/2;
  B(l+.027,.261,z,r-.036,.997,1.047,maple);
  B(l+.021,.211,1.033,r-.032,1.104,1.091,paint.aqua);
  // Aguas frescas in wide clear jars with spigots and different fill heights.
  for(const [d,h,m]of [[-.217,.373,paint.maroon],[.217,.465,paint.mango]]){
    const x=c+d;
    turned(x,.593,1.091,.184,.182,[[0,.86],[.045,1],[h,1],[h+.045,.78]],m,10);
    pipe(x,.593,1.094+h,1.582,.187,glass,10);
    pipe(x,.593,1.576,1.617,.176,cream,9);
    pipe(x,.593,1.612,1.656,.051,paint.green,8);
    rod(v(x,.437,1.174),v(x,.31,1.174),.029,satin,6);
    pipe(x,.329,1.111,1.219,.026,iron,6);
  }
  for(const x of [l+.031,r-.042])B(x-.018,1.478,z,x+.018,2.532,2.461,paint.leaf);
  for(const h of [1.353,1.735,2.121,2.426]){
    B(l+.025,1.351,h-.046,r-.044,2.297,h,paint.cream);
    if(h>2.4)break;
    for(let i=0;i<4;i++){
      const x=l+.159+.201*i;
      bun(x,1.535,h,.093,.102,.183,h===1.735?paint.lime:paint.orange);
      if(i===1||i===2)bun(x-.064,1.58,h+.149,.092,.094,.16,paint.mango);
    }
  }
  lamps([c],.537,t,2.144,paint.yellow);
}
export function taqueria(l,r,z,t){
  const c=(l+r)/2;
  B(l+.041,.387,z,r-.042,1.342,1.076,fir);
  B(l+.036,.315,1.037,r-.054,1.399,1.139,satin);
  // Two sizes of inserts share the deep well. Scoop handles lie
  // across the rims. The limes and onion sit in bowls at the end.
  B(l+.064,.413,1.138,l+.998,.903,1.183,iron);
  for(const [x,w,y,h,m] of [[.311,.209,.474,.374,paint.green],[.755,.185,.514,.284,wall.red]]){
    const u=l+x;
    B(u-w,y,1.177,u+w,y+h,1.228,satin);
    B(u-w+.019,y+.019,1.228,u+w-.019,y+h-.019,1.235,m);
    const side=x<.5?-1:1;
    for(const [dx,dy,a]of [[-.48,.38,.049],[.35,.23,.031],[.23,.71,.059],[-.39,.66,.044]])
      bun(u+dx*w,y+dy*h,1.234,.047,.054,a,x<.5?paint.lime:wall.warm);
    const p=v(u-.026*side,y+.193,1.251);
    rod(p,v(u+.13*side,y+h+.033,1.347),.014,satin,5);
    pipe(p.x,p.y,1.233,1.256,.068,satin,9);
  }
  for(const [dx,y,w,h,m]of [[1.207,.637,.167,.147,cream],[1.571,.786,.157,.213,paint.aqua]]){
    const u=l+dx;
    turned(u,y,1.139,w,w,[[0,.463],[.046,.767],[h-.013,.98],[h,1]],m,11);
    pipe(u,y,1.139+h,1.142+h,w*.93,dx<1.5?paint.leaf:cream,10);
    for(const [a,d,s]of [[-.063,-.051,.057],[.069,-.023,.064],[.003,.059,.052],[.01,-.012,.093]])
      bun(u+a,y+d,1.14+h,.048,.049,s,dx<1.5?paint.lime:paint.ivory);
  }
  // Vertical spit beside the salsa station. Distinct overlapping cuts,
  // drip pan, upright heating bars and a slice of pineapple above.
  const x=r-.638;
  B(x-.498,.466,1.139,x+.518,1.324,1.232,satin);
  B(x-.406,1.213,1.232,x+.412,1.327,2.493,iron);
  for(let i=-3;i<4;i++)B(x+i*.106-.029,1.186,1.279,x+i*.106+.031,1.214,2.343,i%2?lit.gold:paint.red);
  B(x-.444,.621,2.391,x+.439,1.352,2.506,satin);
  pipe(x,.837,1.232,1.271,.318,lead,10);
  pipe(x,.837,1.269,2.393,.024,iron);
  for(let j=0;j<12;j++){
    const z=1.337+.069*j,radius=.115+.012*j;
    rod(v(x,.837,z),v(x,.837,z+.074),radius,[wall.ox,wall.honey,wall.warm][j%3],9,radius+.016);
  }
  pipe(x,.837,2.17,2.258,.149,paint.yellow,9);
  for(const [j,m]of [paint.red,paint.green,cream].entries())
    squeeze(l+.164+.131*j,.974,1.139,m);
  B(l+.052,1.881,z,c+.321,2.561,1.262,paint.aqua);
  B(l+.045,1.765,1.247,c+.307,2.604,1.319,cream);
  bowls(c+.027,1.975,1.319,5,paint.yellow);
  for(const [j,col] of [paint.maroon,paint.cream].entries()){
    const p=l+.173+j*.583,base=j?1.972:1.818;
    for(const a of [p+.099,p+.384])pipe(a,1.874,2.536,t,.009,iron,5);
    B(p,1.793,base,p+.484,1.928,2.539,paint.ink);
    ellipse(p+.226,1.784,2.357,.317,.18,col,10);
    for(const [n,w]of (j?[.31,.252]:[.269,.332,.191]).entries())panel(p+.067,p+.067+w,1.782,2.178-.113*n,2.194-.113*n,cream);
  }
}

// 185 Baldwin is one long frontage with two dining sections, a grill,
// a takeout pass and the drinks bay. Fit each opening to its own sill.
function dog(x,y,z){
  B(x-.219,y-.143,z,x+.218,y+.139,z+.026,paint.red);
  for(const d of [-1,1])bun(x,y+.059*d,z+.026,.178,.068,.097,paint.gold);
  rod(v(x-.194,y,z+.119),v(x+.187,y,z+.119),.041,wall.red,9);
  for(let j=0;j<7;j++){
    const u=x-.148+j*.043,s=j%2?-1:1;
    rod(v(u,y+s*.027,z+.156),v(u+.043,y-s*.027,z+.156),.008,paint.yellow,5);
  }
}
function drink(x,y,z,m){
  turned(x,y,z,.084,.084,[[0,.83],[.176,1,cream],[.205,1],[.212,1.072,cream],[.234,1.04]],m,8);
  rod(v(x,y,z+.23),v(x+.054,y,z+.361),.008,paint.red,5);
}
function napkins(x,y,z){
  B(x-.091,y-.083,z,x+.094,y+.081,z+.226,satin);
  B(x-.067,y-.09,z+.051,x+.068,y-.078,z+.16,iron);
  B(x-.051,y-.118,z+.094,x+.047,y-.08,z+.146,cream);
}
function booths(l,r,z){
  B(l+.061,1.377,z,r-.054,2.434,1.039,paint.maroon);
  B(l+.064,1.972,1.021,r-.074,2.321,1.694,paint.red);
  for(let x=l+.209;x<r-.09;x+=.236)B(x-.028,1.948,1.039,x+.015,1.98,1.671,wall.ox);
  B(l+.046,1.921,1.658,r-.051,2.374,1.721,wall.sand);
}
export function woofTable(l,r,z,t){
  booths(l,r,z);
  const c=(l+r)*.5;
  B(c-.087,.763,z,c+.085,1.08,1.228,iron);
  B(l+.182,.369,1.191,r-.205,1.448,1.269,paint.ivory);
  dog(c-.353,.733,1.269);
  drink(c+.097,.624,1.269,paint.red);
  napkins(r-.476,1.053,1.269);
  lamps([c-.244],.91,t,2.022,paint.red);
}
export function woofBar(l,r,z,t){
  booths(l,r,z);
  for(const [i,d]of [.853,2.416].entries()){
    const x=l+d;
    pipe(x,.834,z,1.212,.057,iron,8);
    B(x-.603,.356,1.162,x+.604,1.284,1.239,maple);
    B(x-.614,.34,1.171,x+.613,.38,1.224,satin);
    if(i)dog(x-.228,.721,1.239);
    else napkins(x+.31,.627,1.239);
    drink(x-.173,1.097,1.239,i?paint.blue:paint.red);
    squeeze(x+.344,1.038,1.239,i?paint.yellow:paint.red);
    lamps([x],1.118,t,i?2.067:1.967,paint.yellow);
  }
}
export function woofGrill(l,r,z,t){
  const c=(l+r)*.5,w=r-l;
  B(l+.077,.481,z,r-.096,1.553,.984,paint.red);
  B(l+.042,.374,.957,r-.054,1.624,1.058,satin);
  B(c-1.04,.513,1.058,c+.098,1.447,1.147,iron);
  for(let j=0;j<8;j++){
    const x=c-.956+j*.137;
    rod(v(x,.584,1.163),v(x,1.346,1.163),.048,satin,8);
    if(j===4||j===6)continue;
    rod(v(x+.061,.638,1.241),v(x+.061,1.061,1.241),.047,j<3?wall.red:wall.honey,8);
  }
  for(const [j,m]of [paint.red,paint.mango,cream].entries())squeeze(c+.384+j*.136,.989,1.058,m);
  for(const [x,y]of [[c-1.641,.813],[c+1.458,.728]])dog(x,y,1.058);
  // Hood with baffle filters over the grill. Leave space behind each
  // window poster for the stock shelf and paper trays.
  B(c-1.175,1.028,2.061,c+.279,2.471,2.311,iron);
  B(c-.913,1.386,2.311,c+.027,2.427,t,lead);
  for(let x=c-1.112;x<c+.212;x+=.127)B(x-.034,1.012,2.112,x+.028,1.041,2.267,satin);
  under(c-1.082,c+.176,1.122,1.173,2.059,lit.white,true);
  for(const [p,q]of [[l+.162,c-1.261],[c+.432,r-.132]]){
    B(p,1.912,z,q,2.578,1.288,lead);
    for(const a of [p+.043,q-.056])B(a-.021,2.145,1.242,a+.023,2.537,2.381,zinc);
    for(const h of [1.313,1.734,2.227]){
      B(p,1.817,h-.043,q,2.608,h,satin);
      for(let i=0;i<(q-p-.093)/.339-1;i++){
        const x=p+.188+i*.338;
        if(h===1.734)bag(x,1.961,h,.23,.33,wall.sand,paint.red);
        else bowls(x,2.033,h,h===1.313?4:2,cream);
      }
    }
  }
  lamps([l+w*.261,c+.938],.671,t,2.342,paint.red);
}
export function woofPass(l,r,z,t){
  const c=(l+r)*.5;
  B(l+.074,.613,z,r-.112,1.413,1.216,paint.ink);
  B(l+.046,.511,1.163,r-.076,1.566,1.273,wall.sand);
  for(const x of [l+.099,r-.131])B(x-.025,1.281,1.271,x+.024,1.379,2.144,iron);
  B(l+.074,.819,2.077,r-.11,1.387,2.169,satin);
  under(l+.112,r-.124,.837,1.066,2.071,lit.gold,true);
  // Window D. Prepared order with toppings, stacks of service cups,
  // paper bags and a till facing back into the room.
  dog(l+.402,.779,1.273);
  drink(l+.769,.91,1.273,paint.red);
  for(const [j,m] of [paint.red,paint.yellow,paint.cream].entries())squeeze(c-.271+.137*j,.754,1.273,m);
  for(const [i,x]of [c+.307,c+.649,r-.369].entries())bag(x,.925+.134*(i%2),1.273,.251,i===1?.423:.356,wall.sand,paint.red);
  B(l+.14,1.976,z,r-.131,2.499,1.453,wall.ox);
  B(l+.102,1.903,1.424,r-.098,2.6,1.512,cream);
  B(l+.348,2.156,1.512,l+.432,2.24,1.831,iron);
  B(l+.164,2.09,1.741,l+.733,2.264,2.022,paint.black);
  for(let i=0;i<4;i++)bowls(c-.388+i*.331,2.136,1.512,3+i%2,cream);
  B(l+.078,2.373,2.321,r-.095,2.62,2.388,paint.red);
  for(const x of [l+.17,r-.268])B(x,2.327,1.461,x+.058,2.551,2.385,paint.red);
}
function can(x,y,z,m){
  turned(x,y,z,.057,.057,[[0,.88],[.012,1],[.127,1,cream],[.181,1],[.204,1,satin],[.222,.92,satin]],m,7);
}
export function woofDrinks(l,r,z,t){
  const k=l+2.102;
  B(l+.077,.728,z,k,1.47,2.327,paint.ink);
  for(const [i,h]of [.686,1.044,1.362,1.694,2.063].entries()){
    B(l+.106,.44,h-.043,k-.018,.944,h,zinc);
    if(i===4)break;
    for(let j=0;j<12;j++){
      const x=l+.225+.155*j;
      if(j===9||j+i===4||i===3&&j>7)continue;
      const col=[paint.red,paint.bottle,paint.blue,paint.orange,paint.yellow][(i+Math.floor(j/4))%5];
      can(x,.616,h,col);
    }
  }
  for(const x of [l+.094,l+1.092,k-.028])B(x-.029,.389,z,x+.029,.856,2.283,paint.black);
  panel(l+.105,k-.042,.41,.611,2.118,glass);
  B(l+.086,.411,2.093,k-.015,.836,2.313,paint.red);
  under(l+.133,k-.062,.47,.577,2.09,lit.white,true);
  B(k+.092,.443,z,r-.129,1.291,1.089,fir);
  B(k+.064,.379,1.021,r-.057,1.411,1.143,maple);
  napkins(k+.346,.688,1.143);
  for(const [i,m]of [paint.yellow,paint.red].entries())squeeze(k+.637+i*.163,.779,1.143,m);
  for(let j=0;j<6;j++)pipe(r-.326,.872,1.143+.058*j,1.351+.058*j,.087,cream,7);
  lamps([r-.853],.827,t,2.147,paint.red);
  booths(k+.088,r-.071,z);
}
