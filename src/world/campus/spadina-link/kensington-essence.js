// 140606, two independent display windows. Interior joinery and unlabelled
// stock are interpretations. Work wholly behind the existing .081 glazing.
import {B,v,pipe,rod,panel,paint,wall,cream,iron,brass,maple,fir,lit} from './detail.js';

function dispenser(x,y,z,h,d,m,pump){
  const neck=z+h-.082;
  pipe(x,y,z,neck,d,m,9);
  rod(v(x,y,neck-.002),v(x,y,neck+.05),d, m,9,d*.43);
  pipe(x,y,neck+.048,z+h,d*.46,brass,8);
  if(pump){
    pipe(x,y,z+h-.003,z+h+.059,.016,iron,6);
    B(x-.079,y-.024,z+h+.052,x+.032,y+.022,z+h+.076,iron);
    B(x-.084,y-.022,z+h+.032,x-.066,y+.019,z+h+.064,iron);
  }
  pipe(x,y,z+.052,neck-.033,d+.002,m===cream?paint.rose:cream,9);
}
function tray(x,y,z,w,n,col){
  B(x,y,z,x+w,y+.297,z+.041,maple);
  for(let i=0;i<n;i++){
    const u=x+.019+i*(w-.039)/n;
    B(u,y+.036,z+.039,u+(w-.039)/n-.009,y+.247,z+.153+(i%3)*.008,i%2?col:cream);
    B(u-.002,y+.031,z+.082,u+(w-.039)/n-.006,y+.035,z+.105,wall.gold);
  }
}
export function naturals(l,r,z,t){
  const w=r-l;
  B(l+.067,.559,z,r-.077,1.014,z+.486,fir);
  B(l+.039,.517,z+.478,r-.058,1.065,z+.536,maple);
  if(w<1.3)return;
  const x=l+w*.312;
  // A tall presentation plinth on the left, a tray of wrapped bars and
  // two pump flasks on the lower right. The gap exposes the back fittings.
  B(l+.162,.564,z+.534,x+.134,.941,z+.836,paint.ivory);
  for(const [u,y,h,a,m]of [[l+.31,.769,.277,.079,paint.rose],[x-.163,.692,.406,.094,paint.spruce],[x+.028,.758,.241,.072,wall.honey]])
    dispenser(u,y,z+.836,h,a,m,u!==x+.028);
  tray(r-.751,.57,z+.536,.611,5,paint.rose);
  for(const [u,a]of [[x+.359,.379],[x+.544,.289]])dispenser(u,.731,z+.536,a,.083,paint.bottle,true);
  for(const u of [l+.122,x+.276,r-.152])B(u-.025,2.179,z,u+.026,2.562,t-.195,brass);
  for(const [a,b,h]of [[l+.084,x+.318,1.279],[x+.242,r-.114,1.529],[l+.084,x+.318,1.914],[x+.242,r-.114,2.074]]){
    B(a,2.126,h-.047,b,2.584,h,maple);
    B(a+.069,2.159,h-.064,b-.071,2.219,h-.044,lit.white);
    if(h<1.4||h>2)tray(a+.109,2.195,h,b-a-.234,h<1.4?5:7,paint.violet);
    else for(const [i,m]of [cream,wall.brown,paint.rose].entries())
      dispenser(a+.153+i*(b-a-.276)/2,2.314,h,.236+.068*((i+(h>1.8?1:0))%3),.076,m,false);
  }
}

export function refill(l,r,z,t){
  const w=r-l,c=l+.58*w;
  B(l+.077,.689,z,r-.092,1.261,1.016,paint.spruce);
  B(l+.052,.658,1.008,r-.073,1.284,1.087,cream);
  if(w<1.3)return;
  // A balance and a tapered pan. Keep a clear line from the window through
  // to the dispensers and their separate taps at the back of the room.
  const q=l+.374;
  B(q-.197,.747,1.087,q+.203,1.125,1.232,iron);
  panel(q-.134,q+.146,.741,1.143,1.212,lit.mint);
  pipe(q,.924,1.228,1.339,.063,brass,8);
  rod(v(q,.924,1.338),v(q,.924,1.443),.119,cream,10,.241);
  pipe(q,.924,1.441,1.449,.218,wall.gold,10);
  for(const [u,h,m]of [[c-.374,.444,wall.honey],[c-.136,.291,paint.bottle],[r-.246,.346,paint.ivory]]){
    pipe(u,.879,1.086,1.087+h,.104,m,10);
    pipe(u,.879,1.083+h,1.105+h,.113,maple,10);
    pipe(u,.879,1.103+h,1.139+h,.034,brass,8);
    panel(u-.061,u+.059,.772,1.184,1.268,cream);
  }
  B(l+.122,2.381,z,r-.114,2.628,2.424,fir);
  B(l+.091,2.021,1.043,r-.074,2.482,1.106,maple);
  for(const [j,m]of [paint.ivory,wall.gold,paint.bottle,wall.ox].entries()){
    const u=l+.328+j*(w-.668)/3,top=[2.117,2.273,2.014,2.194][j];
    pipe(u,2.283,1.534,top,.167,m,10);
    pipe(u,2.283,top-.004,top+.045,.179,cream,10);
    rod(v(u,2.283,1.387),v(u,2.283,1.538),.045,brass,9,.167);
    B(u-.025,2.018,1.358,u+.024,2.324,1.409,iron);
    pipe(u,2.049,1.287,1.366,.028,brass,6);
    panel(u-.08,u+.081,2.111,1.659,1.781,cream);
    if(j===1||j===3)B(u-.141,2.056,1.104,u+.127,2.341,1.142,iron);
  }
  B(l+.096,2.048,2.381,r-.085,2.537,2.442,maple);
  B(l+.153,2.079,2.355,r-.128,2.151,2.385,lit.white);
}
