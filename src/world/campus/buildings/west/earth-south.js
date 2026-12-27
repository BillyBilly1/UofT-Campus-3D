// #13 10.5–31 s and #188 1664–66 s. Different axes on the two sides of
// the loading court, with a covered passage by the easternmost opening.
import { M,V,B,quad,rod,pole,wall,sub,block,group,steel,frame,stone,reveal,grille,
  parapet,glazing,shopPane } from './details.js';

import { bicycle } from './koffler-house.js';

import { granite } from '../residence.js';
import { stair } from './stairs.js';
const ash=new M(0xd1c4ab,0.0216), trim=new M(0x9a9588,0.0212), bronze=new M(0x454842,0.348),
  blue=new M(0x294265,0.29), verdigris=new M(0x63837a,0.362), green=new M(0x38544e,0.417),
  rose=new M(0xa98077,0.0216), brick=new M(0x954439,0.0215), white=new M(0xd4d3cd,0.36),
  yellow=new M(0xeebb49,0.212),glass=glazing(shopPane);

function shutter(f,a,b,z,h,m){
  f.ledge(a,b,z,h,-0.411,-0.189,m);
  for(const t of [a,b])f.ledge(t-0.055,t+0.055,z,h,-0.419,0.033,bronze);
  for(let t=z+0.28;t<h;t+=0.241)f.panel(a,b,t,t+0.019,-0.183,steel);
  f.ledge(a,b,z,z+0.149,-0.229,-0.129,frame);
  f.ledge(a,b,h-0.067,h+0.075,-0.431,0.011,trim);
  for(const x of [a+0.466,b-0.466])f.ledge(x-0.107,x+0.106,z+0.933,z+0.968,-0.197,-0.127,bronze);
}

function greenStrip(f,l,h,n=2){
  reveal(f,0,f.width,l,h,{divisions:n,glass,depth:1.957,frame:green,tint:0x335958,blind:false,transom:0.751});
  f.ledge(0,f.width,l-0.142,l+0.032,-0.144,0.102,trim);
  f.ledge(0,f.width,h-0.01,h+0.076,-0.147,0.082,green);
}

// Three relief medallions over the deep screen. The exact metalwork
// between the discs is obscured in the video.
function discs(f,x){
  for(const [u,z,r] of [[x-2.477,9.954,0.573],[x+2.477,9.954,0.573],[x,12.819,0.825]]){
    rod(f.at(u,z,0.039),f.at(u,z,0.341),r,bronze,24);
    rod(f.at(u,z,0.338),f.at(u,z,0.374),r-0.065,steel,24);
    for(let j=-3;j<=3;j++){
      const s=r*j/4;
      f.panel(u+s,u+s+0.027,z-Math.sqrt(r*r-s*s)*0.781,z+Math.sqrt(r*r-s*s)*0.781,0.385,trim);
    }
  }
  for(const t of [-1,1]){
    rod(f.at(x+t*2.397,9.619,0.184),f.at(x,9.428,0.184),0.051,bronze,6);
    rod(f.at(x+t*0.572,9.493,0.196),f.at(x,12.683,0.196),0.048,bronze,6);
  }
}

function ivory(f,h){
  const w=f.width;
  f.panel(0,w,0,0.451,0,trim);
  // East stair glazing and the individual office lights beside it.
  for(const [a,b,n] of [[0,3.722,1],[3.722,8.198,2]]){
    for(let j=0;j<4;j++){
      const low=j*4.364,u=j===0?0.667:low+0.837;
      f.panel(a,b,low,u,0,ash);
      for(let k=0;k<n;k++){
        const x=a+(k+0.5)*(b-a)/n,r=n===1?0.872:0.691;
        f.panel(a+k*(b-a)/n,x-r,u,low+3.605,0,ash);
        f.panel(x+r,a+(k+1)*(b-a)/n,u,low+3.605,0,ash);
        greenStrip(sub(f,x-r,x+r),u,low+3.605,1);
      }
      f.panel(a,b,low+3.605,low+4.366,0,ash);
    }
  }
  const bay=sub(f,8.198,10.316);
  for(let j=0;j<4;j++){
    const lo=j*4.212+0.456;
    greenStrip(bay,lo,lo+4.193);
    bay.ledge(0,bay.width,lo+1.99,lo+2.082,-0.158,0.065,steel);
  }
  const x=14.177,a=x-1.579,b=x+1.579;
  f.panel(10.316,a,0,5.208,0,ash);f.panel(b,w,0,5.208,0,ash);
  shutter(f,a,b,0.147,4.147,steel);
  f.panel(a,b,4.13,5.297,0,ash);
  for(const s of [-1,1]){
    f.ledge(x+s*2.771-0.146,x+s*2.771+0.149,3.626,4.085,-0.024,0.264,bronze);
    // Paired curving ribs in front of the roller shutter.
    for(const d of [0.201,0.375]){
      const P=t=>f.at(x+s*(1.739+0.514*Math.sin(t*Math.PI)),0.312+4.009*t,d);
      for(let j=0;j<13;j++)rod(P(j/13),P((j+1)/13),0.121,j%2?bronze:frame,5);
    }
  }
  f.panel(10.316,x-2.718,5.193,9.057,0,ash);
  f.panel(x+2.718,w,5.193,9.057,0,ash);
  grille(f,x-2.718,x+2.718,5.193,8.776,-0.113,steel,0.087);
  f.ledge(x-3.01,x+3.01,8.748,9.117,-0.227,1.143,new M(0x697075,0.424));
  f.panel(10.316,w,9.05,10.683,0,ash);
  for(let j=0;j<2;j++){
    const l=10.683+3.348*j;
    for(const x of [12.138,16.071]){
      f.panel(x-1.863,x-0.863,l,l+2.376,0,ash);
      f.panel(x+0.863,Math.min(w,x+2.332),l,l+2.376,0,ash);
      greenStrip(sub(f,x-0.863,x+0.863),l,l+2.376,1);
    }
    f.panel(10.316,w,l+2.375,l+3.35,0,ash);
  }
  f.panel(0,w,17.282,h,0,ash);
  for(const t of [1.901,4.221,9.489,13.515])f.panel(10.316,w,t,t+0.043,0.011,trim);
  discs(f,x);
  parapet(f,h,ash);
}

function redFront(f,h){
  // An open service passage, a flush steel door and a recessed shutter.
  const w=f.width;
  for(const [a,b] of [[0,1.642],[5.216,7.791],[11.614,12.529],[16.322,w]])f.panel(a,b,0,5.075,0,rose);
  shutter(f,12.529,16.322,0.147,4.585,steel);
  grille(f,12.53,16.32,3.693,4.516,-0.12,frame,0.118);
  f.ledge(7.789,11.626,0.092,4.537,-0.434,-0.213,white);
  f.ledge(7.874,11.556,0.12,0.24,-0.214,-0.143,trim);
  f.ledge(10.89,11.416,2.067,2.219,-0.231,-0.078,frame);
  for(const [a,b] of [[1.642,5.216],[7.791,11.614],[12.529,16.322]]){
    f.ledge(a,b,4.502,5.081,-0.449,0.019,rose);
    f.ledge(a-0.111,b+0.123,4.542,4.691,0,0.107,trim);
    for(const s of [a,b])f.ledge(s-0.057,s+0.057,0,4.565,-0.436,0.047,trim);
  }
  for(let j=0;j<3;j++){
    const low=5.075+4.021*j,a=low+0.484,b=low+3.274;
    f.panel(0,w,low,a,0,brick);
    f.panel(0,3.891,a,b,0,brick);
    f.panel(0,w,b,low+4.026,0,brick);
    for(let k=0;k<5;k++){
      const x=3.891+(w-3.891)*k/5,y=x+2.289;
      greenStrip(sub(f,x,y),a,b,1);
      f.panel(y,3.891+(w-3.891)*(k+1)/5,a,b,0,brick);
      f.ledge(x,y,a,a+0.658,-0.117,0.037,verdigris);
    }
    f.panel(0,w,low+0.248,low+0.298,0.017,rose);
  }
  f.panel(0,w,17.138,h,0,brick);
  parapet(f,h,brick);
}

export function southScience(f,id,i,z,h){
  if(id===138842){
    if(i===1){ivory(f,h);return;}
    f.panel(0,f.width,z,h,0,ash);
    if(i===2){
      for(const t of [1.877,9.368,9.671,13.662])f.panel(0,f.width,t,t+0.058,0.013,trim);
      for(const t of [11.25,15.626]){
        rod(f.at(1.687,t,0.016),f.at(1.687,t,0.073),0.759,trim,24);
        rod(f.at(1.687,t,0.068),f.at(1.687,t,0.087),0.643,green,24);
        rod(f.at(1.687,t,0.087),f.at(1.687,t,0.089),0.605,t>12?new M(0xa9cfbd,0.313):frame,24);
      }
    }
    return;
  }
  if(i===26){redFront(f,h);return;}
  const w=f.width;
  f.panel(0,w,4.517,h,0,brick);
  f.ledge(0,w,4.379,5.119,-0.211,0.048,rose);
  for(const t of [5.333,9.354,13.375])f.panel(0,w,t,t+0.053,0.015,rose);
  f.ledge(w-1.709,w,0,4.428,-1.669,0.01,rose);
  f.ledge(0,w,4.375,4.527,-5.38,0,rose);
}

export function loading(){
  group('Ursula Franklin / Earth Sciences goods passage and shutters');
  B(287.293,-179.17,0.013,287.624,-170.119,4.47,rose);
  B(287.432,-170.518,0.042,292.793,-170.212,4.456,rose);
  block(287.27,-179.089,287.611,-170.097);
  block(287.43,-170.52,292.754,-170.208);
  B(254.68,-184.274,0.011,292.891,-179.09,0.174,trim);
  B(287.557,-179.121,0.024,295.127,-169.53,0.173,trim);
  B(292.811,-184.278,0.068,297.031,-173.549,0.176,stone);
  for(const x of [258.067,261.657,276.108,280.57]){
    pole(x,-180.235,0.151,1.243,0.081,yellow,8);
    block(x-0.084,-180.332,x+0.084,-180.142);
  }
  for(const x of [281.776,284.387,287.736]){
    B(x,-179.757,0.171,x+0.342,-179.071,0.835,frame);
    B(x-0.057,-179.811,0.794,x+0.407,-179.125,0.911,trim);
    block(x,-179.767,x+0.338,-179.142);
  }

  B(286.097,-180.276,0.151,286.956,-179.485,1.253,blue);
  B(286.055,-180.292,1.25,286.979,-179.453,1.365,frame);
  block(286.067,-180.307,286.975,-179.45);
  for(let i=0;i<4;i++)bicycle(288.229,-177.831+i*1.38,0.17,true);
  block(287.904,-177.948,288.578,-173.488);
  for(const y of [-171.706,-177.21]){
    B(288.197,y,4.227,290.285,y+0.288,4.412,frame);
    B(288.265,y+0.025,4.201,290.212,y+0.251,4.231,new M(0xfff0d6,1.441));
  }
  for(const [x,y,r] of [[256.116,-180.883,0.839],[257.168,-181.019,0.493],[262.62,-180.596,0.718]]){
    granite(new V(x,y,0.147),new V(r,r*0.638,r*0.723),0x8f6c53,9);
    block(x-r*0.731,y-0.44*r,x+0.698*r,y+0.424*r);
  }
  const h=stair(16);
  B(292.627,-176.391,0.147,294.699,-173.749,h,stone);
  // The narrow walkway falls back towards the court on the north.
  const ramp=(x,y,u,v,wide)=>{
    const f=wall(x,y,u,v),n=f.width;
    const A=f.at(0,h,0),C=f.at(n,0.179,0),D=f.at(n,0.179,wide),E=f.at(0,h,wide);
    quad(A,C,D,E,stone);
    quad(A,f.at(0,0),f.at(n,0),C,trim);
    quad(E,D,f.at(n,0,wide),f.at(0,0,wide),trim);
  };
  ramp(294.691,-173.749,294.691,-169.215,2.062);
  ramp(294.697,-176.362,301.802,-176.362,2.61);
  for(const x of [292.657,294.665]){
    rod(new V(x,-173.824,h+0.89),new V(x,-169.353,1.111),0.036,frame);
    for(let j=0;j<=3;j++)pole(x,-173.83+1.471*j,h-0.269*j-0.07,h+0.893-0.267*j,0.027,frame,6);
    block(x-0.04,-173.872,x+0.04,-169.38);
  }
}
