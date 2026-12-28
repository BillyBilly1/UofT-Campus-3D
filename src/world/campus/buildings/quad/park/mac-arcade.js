import { M,v,rod,quad,metal,letters,light,aluminium,emitter } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { limestone,pale,flank,joint,cap,satin,deep,bronze,carbon } from './mac-stone.js';

const brass=new M(0xbd8f4e,.47), gold=new M(0xb7833d,.44),
  black=new M(0x211f1c,.42), wood=new M(0x815d43,.0218),cream=new M(0xd2c7b4,.0216),
  lightwell=new M(0x272726,.28),lit=new M(0xffe1a8,1.55),
  room=new M(0x6a6155,.0214),chalk=new M(0xd1c6ae,.0214),
  lino=new M(0x7a736c,.0216), glass=new M(0xbabfb5,-6), sign=new M(0xf6ebd2,.36);
export function pier(f,x,z,h,w=.954,thick=1.081){
  const a=x-w*.5,b=x+w*.5;
  f.ledge(a,b,z-.166,h+.204,-thick,-.019,limestone);
  quad(f.at(a,z,-thick),f.at(b,z,-thick),f.at(b,h,-thick),f.at(a,h,-thick),flank);
  for(const u of [a+.056,b-.056]){
    f.ledge(u-.054,u+.054,z+.108,h,-.037,.031,pale);
    f.panel(u+.054,u+.068,z+.138,h,-.011,joint);
  }
  f.ledge(a-.009,b+.009,z-.083,z+.173,-thick-.012,.016,flank);
  for(const t of [z+.156,z+.742,h-.076]){
    f.panel(a,b,t,t+.012,.014,joint);
    for(const u of [a-.008,b+.008])quad(f.at(u,t,-thick),f.at(u,t,0),f.at(u,t+.012,0),f.at(u,t+.012,-thick),joint);
  }
  for(const d of [-.237,.009-thick]) {
    f.ledge(a-.042,a+.024,z+.132,h,d-.061,d+.029,pale);
    f.ledge(b-.024,b+.042,z+.132,h,d-.061,d+.029,pale);
  }
  const A=f.at(a,0,-thick),C=f.at(b,0,0);
  block(Math.min(A.x,C.x),Math.min(A.y,C.y),Math.max(A.x,C.x),Math.max(A.y,C.y));
}
// The corner coffers are separate quadrangles. One gold frame encloses
// the four pin lights, with a narrow step still visible from the street.
export function coffer(f,a,b,back,h,litWell=true) {
  const center=(a+b)/2;
  const box=(i,j,base,t,m)=>f.ledge(a+i,b-i,h+base,h+t,-back+j,-j,m);
  box(.019,.066,-.019,.071,cream);
  box(.477,.441,-.038,.028,bronze);
  box(.524,.492,-.049,.03,cap);
  box(.899,.94,-.061,.026,litWell?gold:flank);
  box(1.145,1.062,-.079,.021,litWell?brass:cream);
  box(1.289,1.261,-.094,.031,litWell?carbon:joint);
  box(1.467,1.426,-.112,.048,litWell?lightwell:flank);
  if(!litWell)return;
  box(1.62,1.519,-.13,.034,bronze);
  box(1.665,1.555,-.144,-.071,black);
  const r=Math.min((b-a)*.154,(b-a)*.5-1.7);
  for(const x of [center-r,center+r])for(const d of [-back/2-.677,-back/2+.677]){
    rod(f.at(x,h-.141,d),f.at(x,h-.192,d),.104,satin,9);
    rod(f.at(x,h-.193,d),f.at(x,h-.197,d),.079,lit,9);
  }
}
export function glassWall(f,a,b,back,z,h,n=4) {
  const t=-back;
  f.ledge(a,b,z-.119,z+.096,t-3.81,t+.066,lino);
  f.ledge(a,b,h-.122,h+.091,t-3.937,t+.113,cream);
  f.panel(a,b,z,h,t-3.839,room);
  for(const u of [a+.233,b-.233]) {
    f.ledge(u-.082,u+.082,z,h,t-3.897,t-.47,flank);
    f.ledge(u-.058,u+.059,z+.016,h,t-.093,t+.091,black);
  }
  const step=(b-a)/n;
  for(let i=0;i<n;i++){
    const l=a+step*i,r=l+step;
    f.panel(l,r,z+.064,h-.055,t-.046,glass);
    f.ledge(l-.026,l+.029,z+.019,h,t-.156,t+.042,bronze);
    f.ledge(l-.017,l+.022,z+.083,h-.043,t+.041,t+.053,satin);
  }
  for(const y of [z+.071,z+2.381,z+3.318,h-.161]){
    f.ledge(a,b,y,y+.052,t-.116,t+.048,bronze);
    f.panel(a,b,y+.017,y+.029,t+.051,satin);
  }
  f.ledge(a,b,h-.188,h+.042,t-.142,t+.143,carbon);
  for(const i of [.243,.568,.851]){
    const x=a+i*(b-a);
    f.ledge(x-.324,x+.346,h-.258,h-.213,t-3.121,t-3.012,lit);
  }
}
export function lobbySeats(f,x,back,z,h,width=3.44) {
  const d=-back-1.618;
  f.ledge(x-width*.51,x+width*.51,z+.018,z+.373,d-.428,d+.427,cream);
  f.ledge(x-width*.53,x+width*.52,z+.341,z+.389,d-.442,d+.44,wood);
  // A low slatted perimeter bench against a timber screen.
  for(let i=0;i<7;i++){
    const y=d-.369+i*.118;
    f.ledge(x-width*.501,x+width*.502,z+.384,z+.459,y,y+.106,wood);
  }
  for(let i=0;i<5;i++){
    const y=z+.464+i*.101;
    f.ledge(x-width*.489,x+width*.493,y,y+.088,d-.39,d-.328,wood);
  }
  f.ledge(x-width*.419,x+width*.414,z+.683,Math.min(h,z+2.944),d-.881,d-.718,wood);
  for(let i=0;i<12;i++){
    const u=x+(i-5.5)*width*.067;
    f.ledge(u-.043,u+.043,z+.761,z+2.846,d-.767,d-.673,room);
  }
}
export function lobbyWay(f,x,back,z,h,number){
  const d=-back;
  for(const u of [x-1.071,x+1.071]){
    for(const a of [u-.919,u,u+.919])f.ledge(a-.049,a+.047,z+.016,z+2.397,d-.12,d+.148,satin);
    for(const y of [z+.041,z+2.241])f.ledge(u-.948,u+.947,y,y+.151,d-.124,d+.165,bronze);
    for(const y of [z+.809,z+1.366])f.panel(u-.921,u+.926,y,y+.077,d+.029,sign);
    for(const t of [u-.109,u+.133])rod(f.at(t,z+.896,d+.181),f.at(t,z+1.373,d+.181),.021,aluminium,7);
  }
  f.ledge(x-2.11,x+2.11,z+2.379,z+2.729,d-.104,d+.297,deep);
  f.ledge(x-2.14,x+2.143,z+2.738,z+3.267,d-.191,d+.313,carbon);
  if(number)letters(f,number,x,z+2.844,.492,.239,d+.329,sign);
  for(const q of [-1.83,1.834]){
    f.ledge(x+q-.141,x+q+.147,z+2.469,z+2.527,d+.288,d+.324,satin);
    f.ledge(x+q-.082,x+q+.083,z+2.441,z+2.475,d+.32,d+.386,metal);
  }
  f.ledge(x-2.342,x+2.341,z+.003,z+.029,d-2.279,d+.338,lino);
  emitter(f.at(x,Math.min(h-.228,z+3.432),d+.231),4.1,32,0xffe3b9);
}
