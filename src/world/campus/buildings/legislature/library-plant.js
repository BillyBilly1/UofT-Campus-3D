// North Wing, low cindery red roof and the narrow copper coping around
// the plant. The north and south glazed covers sit on opposite sides
// of its centre line. Positions traced from Toronto's 2024 orthophoto.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,rod,pole,quad } from '../../core/geometry.js';
import { shadow,brown,lead,cut,iron,copper,sides,elevation } from './stone.js';
const roof=new M(0x8f7067,.0217),chip=new M(0x72514a,.0217),liner=new M(0x847975,.0214),
  light=new M(0xbdb2a4,.0214),zinc=new M(0x949a99,.49),fan=new M(0xc0bdb3,.42),
  glass=new M(0x677f80,.48),vent=new M(0x2d3033,.49),grate=new M(0x47494d,.41);
const floor=19.346;
function screen(len){
  B(0,0,floor-.15,len,.851,23.543,brown);
  B(-.011,-.031,19.261,len+.011,.897,19.721,shadow);
  B(-.027,-.038,23.316,len+.029,.908,23.586,cut);
  B(-.104,-.16,23.552,len+.111,1.018,23.716,lead);
  for(const s of sides){
    const a=.425+.625*s,b=.425+.251*s;
    const A=new V(0,a,23.628),B=new V(0,b,23.942),D=new V(len,0,0);
    quad(...(s<0?[A,A.add(D),B.add(D),B]:[B,B.add(D),A.add(D),A]),copper);
    const n=Math.ceil(len/.517);
    for(let j=0;j<=n;j++){
      const d=D.scale(j/n);
      rod(A.add(d),B.add(d),.025,zinc,4);
    }
  }
  B(-.053,.161,23.62,len+.048,.712,23.967,copper);
  for(let i=.41;i<len-.14;i+=.642)B(i-.017,.142,23.914,i+.017,.733,23.995,zinc);
}
function plant(){
  // The screen sits west of the main stairhead, not astride the
  // geometric axis of the Reading Room.
  const x=-8.946,y=81.791,t=111.949,u=2.317;
  elevation(x,t,3,()=>screen(t-y));
  elevation(u,y,1,()=>screen(t-y));
  elevation(x,y,0,()=>screen(u-x));
  elevation(u,t,2,()=>screen(u-x));
  B(-6.513,84.169,floor-.052,-.039,91.027,20.047,chip);
  B(-6.438,84.337,20.031,-.193,90.848,20.181,zinc);
  B(-6.314,84.454,20.149,-.37,90.716,24.231,liner);
  B(-6.542,84.346,24.139,-.223,90.859,24.457,fan);
  for(const x of [-6.332,-.321]){
    for(let i=0;i<17;i++)B(x-.051,84.649,20.522+.187*i,x+.058,90.459,20.61+.187*i,grate);
    for(let j=0;j<=5;j++)B(x-.073,84.574+j*1.171,20.396,x+.074,84.673+j*1.171,24.097,fan);
  }
  for(const y of [86.084,89.047]){
    const x=-3.372;
    pole(x,y,24.423,24.806,1.445,light,30);
    pole(x,y,24.793,24.819,1.309,vent,30);
    const p=(j,r,z)=>new V(x+Math.cos(j)*r,y+Math.sin(j)*r,z);
    for(let j=0;j<9;j++){
      const a=2*Math.PI*j/9;
      quad(p(a,.162,24.925),p(a+.14,1.297,24.837),p(a+.496,1.237,24.948),p(a+.254,.133,24.937),zinc);
      rod(p(a+.164,.327,24.943),p(a+.274,1.38,24.941),.014,grate,4);
    }
    pole(x,y,24.877,25.034,.289,fan,10);
    for(let i=0;i<20;i++)rod(p(Math.PI*i/10,1.373,24.903),p(Math.PI*(i+1)/10,1.373,24.903),.029,lead,4);
  }
  B(-6.596,104.674,19.344,-.465,107.621,22.661,liner);
  B(-6.803,104.473,22.637,-.204,107.719,22.868,fan);
  for(const x of [-6.254,-4.847,-3.429,-2.021,-.814]){
    B(x-.08,104.57,19.365,x+.081,104.719,22.616,zinc);
  }
  for(const y of [92.968,98.929,101.714,104.176,109.931]){
    for(const x of [-6.511,-.392])B(x-.072,y-.085,floor,x+.071,y+.068,22.093,iron);
    B(-6.556,y-.083,22.04,-.317,y+.071,22.212,lead);
  }
  for(const s of sides){
    const x=-3.389+2.376*s;
    rod(new V(x,91.001,22.327),new V(x,104.664,22.327),.081,zinc,8);
  }
}
function skylight(x,y,w,len){
  B(x,y,19.296,x+w,y+len,20.267,shadow);
  const n=Math.ceil(w/.751),k=Math.ceil(len/.746);
  const p=(i,j,d=0)=>new V(x+i*w/n,y+j*len/k,20.298+1.473*Math.sin(Math.PI*j/k)+d);
  for(let j=0;j<k;j++){
    quad(p(0,j),p(n,j),p(n,j+1),p(0,j+1),glass);
    for(let i=0;i<=n;i++)rod(p(i,j),p(i,j+1),.048,zinc,5);
    rod(p(0,j,.032),p(n,j,.032),.079,lead,6);
    for(const i of [0,n]){
      const a=p(i,j),b=p(i,j+1),c=new V(b.x,b.y,20.246),d=new V(a.x,a.y,20.246);
      quad(...(i?[b,a,d,c]:[a,b,c,d]),grate);
    }
  }
  rod(p(0,k),p(n,k),.086,copper,6);
}
function deck(a,y,b,t,z){
  B(a,y,z-.184,b,t,z,roof);
  for(let i=y+.472;i<t;i+=2.611)B(a+.127,i-.009,z-.024,b-.119,i+.009,z+.008,chip);
}
export function plantDeck(){
  deck(-16.501,74.254,16.049,83.083,floor-.012);
  deck(-19.304,82.986,18.994,108.006,floor);
  deck(-18.717,107.672,18.222,117.985,floor+.015);
  deck(-17.002,117.823,15.994,119.913,floor+.023);
  for(const [x,y,w,h] of [[-13.61,110.957,1.817,2.385],[11.509,110.183,1.756,2.441],
    [8.447,82.337,2.53,2.311],[6.847,87.813,3.418,1.396],[-13.718,83.116,2.511,1.887]]){
    B(x,y,19.237,x+w,y+h,19.634,light);
    B(x+.325,y+.279,19.622,x+w-.322,y+h-.264,19.751,grate);
    for(let i=x+.38;i<x+w-.24;i+=.138)B(i-.021,y+.28,19.734,i+.024,y+h-.263,19.771,zinc);
  }
  for(const [y,l,r] of [[83.272,-16.014,-8.711],[83.418,2.014,9.409],[80.766,-16.113,2.274],[88.367,2.031,8.221],
    [111.26,-12.841,-7.918],[111.439,2.027,12.731]]){
    B(l,y-.299,19.266,r,y+.279,19.422,liner);
  }
  B(2.37,81.129,19.335,2.963,111.721,19.428,liner);
  for(const i of [0,1,2]){
    const x=-15.242+.437*i,y=82.717+.428*i;
    rod(new V(x,80.059,20.1),new V(x,y,20.1),.148,zinc,8);
    rod(new V(x,y,20.1),new V(-8.911,y,20.1),.148,zinc,8);
    pole(x,80.071,19.434,20.202,.135,zinc,8);
  }
  plant();
  skylight(2.796,74.149,6.312,5.742);
  skylight(-7.974,111.73,5.094,6.788);
}
