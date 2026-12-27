import {M,V,B,quad,rod,pole,wall,sub,sign,frame,steel,chalk,slate,stone,black,arch,reveal,parapet,
  glazing,shopPane,block,group,grille} from './details.js';
import { railPane } from '../interiors.js';
import { stair } from './stairs.js';
import { ring } from '../../core/geometry.js';
import { X,Y,Z } from '../../../../simulation/campus/coordinates.js';

const buff=new M(0xd6bc8e,0.0215), russet=new M(0xaa4935,0.0215),
  ashlar=new M(0xcbb698,0.0216),white=new M(0xe0dfd5,0.0218),base=new M(0x544841,0.0216),
  slateTile=new M(0x3d3b3c,0.22),paleBrick=new M(0xd7d3bf,0.0215),zinc=new M(0x566466,0.39),
  dark=new M(0x2d3439,0.39),blue=new M(0x253567,0.0219), plinth=new M(0x666362,0.0214);

// The two-colour brick archivolts converge to a point. The infill
// behind them remains buff, with the small red diamonds in the spandrels.
function pointed(f,x,r,z,l,d,mat){
  const peak=f.at(x,z+l,d);
  for(const s of [-1,1]){
    const p=t=>f.at(x+s*r*(1-t*t),z+l*(t*1.63-t*t*0.63),d);
    for(let k=0;k<11;k++){
      const a=p(k/11),b=p((k+1)/11);
      rod(a,b,0.105,mat,6);
      if(k<10)rod(a.add(f.n.scale(0.004)),a.add(f.n.scale(0.115)),0.018,ashlar,5);
    }
    for(let k=0;k<4;k++){
      const a=k/5+0.1,b=(k+1)/5+0.1,u=x+s*r*a;
      const z0=z+l*(0.54-a*0.27);
      quad(f.at(u,z0-0.151,d-0.038),f.at(u-0.077,z0,d-0.038),
        f.at(u,z0+0.151,d-0.038),f.at(u+0.077,z0,d-0.038),russet);
    }
  }
  rod(peak.add(Z.scale(-0.123)),peak.add(Z.scale(0.138)),0.084,mat,7);
}

function stripes(f,h,front){
  const w=f.width;
  for(const [a,b] of [[0.871,0.969],[1.138,1.251],[3.101,3.203],[3.41,3.511],[4.327,4.428],
    [4.544,4.628],[5.127,5.236],[5.413,5.506],[7.018,7.134],[7.291,7.395],[8.792,8.903]]){
    if(a>=h)continue;
    const section=(x,y)=>f.ledge(x,y,a,b,-0.053,0.034,russet);
    if(front&&a>0.83&&(a<3.52||a>5.56&&a<8.16)){
      section(0,a<4?0.49:0.873);
      section(a<4?2.277:1.967,a<4?2.644:3.749);
      section(a<4?5.338:4.887,w);
    }else section(0,w);
  }
  if(h>5.32){
    for(let x=0.026;x<w-0.127;x+=0.247)f.panel(x,x+0.13,4.642,5.139,0.041,russet);
    f.ledge(0,w,4.489,4.569,-0.067,0.069,ashlar);
  }
}

// East-facing 1878 street wall, based on the University Archives image
// of the preserved house. The white door is at the north (viewer right).
export function historicFront(){
  group('E M Chadwick House / polychrome brick and glazed stoop');
  const f=wall(442.05,-215.91,442.07,-221.71),w=f.width;
  const g=stair(6);
  f.ledge(0,w,-0.107,g,-0.332,0.072,base);
  const left=4.024,right=1.389;
  for(const [a,b] of [[0,0.491],[2.276,2.639],[5.343,w]])f.panel(a,b,g,3.586,0,buff);
  f.panel(2.638,5.344,g,1.187,0,buff);
  reveal(f,2.641,5.343,1.187,3.586,{divisions:3,transom:0.696,frame:white,plane:-0.167,tint:0x685f52});
  for(let i=0;i<=3;i++){
    const u=2.641+i*0.901;
    f.ledge(u-0.064,u+0.064,1.167,3.578,-0.201,0.022,white);
  }
  f.ledge(2.53,5.427,1.061,1.191,-0.21,0.128,ashlar);
  reveal(f,0.491,2.276,g,3.586,{frame:white,plane:-0.119,divisions:1,transom:0.82,
    glass:glazing(shopPane),blind:false,depth:2.75,tint:0x403933});
  for(const s of [-1,1]){
    const u=right+s*0.678;
    f.ledge(u-0.202,u+0.202,g,3.101,-0.139,0.041,white);
    f.ledge(u-0.126,u+0.126,g+0.15,3.052,0.029,0.066,chalk);
  }
  f.ledge(0.93,1.871,g,1.61,-0.073,0.016,white);
  f.ledge(0.93,1.871,2.65,3.098,-0.074,0.026,white);
  f.ledge(1.128,1.653,1.636,2.738,0.022,0.039,dark);
  for(let k=0;k<12;k++){
    const p=t=>f.at(right+0.263*Math.cos(t*Math.PI/12),2.728+0.214*Math.sin(t*Math.PI/12),0.053);
    const c=f.at(right,2.728,0.053);
    quad(c,p(k+1),p(k),p(k),dark);
  }
  rod(f.at(1.797,1.66,0.149),f.at(1.797,1.996,0.149),0.023,frame,6);
  f.panel(0,w,3.585,5.541,0,buff);
  for(const [x,r] of [[right,1.262],[left,1.384]]){
    f.ledge(x-r,x+r,3.561,3.709,-0.137,0.082,ashlar);
    pointed(f,x,r-0.071,3.656,0.805,0.106,ashlar);
  }
  for(const [a,b] of [[0,0.872],[1.973,3.749],[4.882,w]])f.panel(a,b,5.541,7.968,0,buff);
  for(const x of [1.426,4.319]){
    reveal(f,x-0.563,x+0.563,5.541,7.968,{frame:white,transom:0.519,plane:-0.116,sill:false});
    f.ledge(x-0.622,x+0.622,5.473,5.561,-0.171,0.103,ashlar);
    for(const s of [-1,1])f.ledge(x+s*0.534-0.052,x+s*0.534+0.052,5.529,7.964,-0.144,0.063,white);
    pointed(f,x,0.666,7.969,0.441,0.112,russet);
  }
  f.panel(0,w,7.952,9.21,0,buff);
  f.wedge(-0.08,w+0.086,9.193,13.801,0,buff);
  stripes(f,9.21,true);
  f.ledge(0.741,w-0.714,9.122,9.207,0,0.138,russet);
  for(let j=0;j<14;j++)f.ledge(0.856+0.307*j,0.976+0.307*j,8.914,9.149,0,0.083,russet);
  for(const x of [1.64,4.169]){
    f.ledge(x-0.267,x+0.267,9.171,10.411,0.034,0.096,white);
    f.panel(x-0.187,x+0.187,9.232,10.317,0.111,dark);
    f.panel(x-0.171,x+0.171,9.269,10.286,0.122,glazing());
    f.ledge(x-0.23,x+0.23,10.368,10.521,0.034,0.168,russet);
  }
  for(let j=0;j<21;j++){
    const z=10.517+j*0.155;
    const r=Math.max(0.034,(13.853-z)*0.68);
    f.ledge(w/2-r,w/2+r,z,z+0.149,0.02,0.103,white);
  }
  for(const x of [-0.24,w+0.24]){
    rod(f.at(x,8.908,0.19),f.at(w/2,13.951,0.19),0.143,white,6);
    rod(f.at(x,8.908,0.439),f.at(w/2,13.951,0.439),0.09,white,5);
  }
  B(442.05,-221.69,0.131,443.383,-218.145,g,base);
  B(442.04,-221.71,g-0.058,443.443,-218.122,g,stone);
  const edge=wall(443.382,-218.205,443.382,-221.675);
  for(let j=0;j<3;j++)edge.panel(j*1.157,j*1.157+1.143,g+0.031,g+0.984,0,glazing(railPane));
  for(let j=0;j<=3;j++){
    const u=j*1.156;
    rod(edge.at(u,g),edge.at(u,g+0.981),0.026,steel,6);
  }
  rod(edge.at(0,g+0.984),edge.at(edge.width,g+0.984),0.028,steel);
  block(442.096,-221.72,443.464,-218.192);
  block(441.964,-218.156,442.118,-216.299);
  B(441.939,-221.74,0.017,448.77,-215.82,0.16,stone);
}

export function houseWall(f,i,z,h){
  if(i===1)return;
  const w=f.width;
  if(i>=9&&i<=13){
    f.panel(0,w,0,0.971,0,base);
    reveal(f,0,w,0.97,3.34,{frame:white,divisions:w>1.28?2:1});
    f.ledge(0,w,3.33,4.37,-0.191,0.052,ashlar);
    f.panel(0,w,4.35,h,0,buff);
    return;
  }
  if(w<2.2||z>3.11)f.panel(0,w,z,h,0,buff);
  else{
    const n=Math.max(1,Math.round(w/3.59));
    f.panel(0,w,z,0.96,0,base);
    for(const l of [0.956,5.531]){
      const b=l+2.51;
      for(let j=0;j<n;j++){
        const a=j*w/n,r=(j+1)*w/n,x=(a+r)/2;
        f.panel(a,x-0.613,l,b,0,buff);
        f.panel(x+0.613,r,l,b,0,buff);
        reveal(f,x-0.613,x+0.613,l,b,{frame:white,transom:0.55});
        f.ledge(x-0.658,x+0.658,b,b+0.164,0,0.13,russet);
      }
      f.panel(0,w,b,l<3?5.531:h,0,buff);
    }
  }
  if(w>1){
    f.ledge(0,w,h-0.234,h+0.063,-0.115,0.179,white);
    for(const l of [4.544,5.084,8.644])f.ledge(0,w,l,l+0.132,-0.02,0.044,russet);
  }
}

export function houseRoof(){
  const e=9.174;
  const a=new V(423.238,-215.876,e),b=new V(442.442,-215.781,e),
    c=new V(442.442,-221.934,e),d=new V(440.713,-224.676,e),
    f=new V(423.208,-226.839,e),g=new V(430.62,-226.839,e);
  const j=new V(442.442,-218.846,13.951),k=new V(426.491,-218.903,13.951),
    l=new V(426.491,-226.87,13.771);
  quad(a,k,j,b,slateTile);
  quad(k,g,d,j,slateTile);
  quad(j,d,c,c,slateTile);
  quad(a,f,l,k,slateTile);
  quad(k,l,g,g,slateTile);
  quad(f,g,l,l,buff);
  rod(k,j,0.085,black);rod(k,l,0.083,black);
  for(const [x,y,h] of [[438.56,-224.607,12.214],[431.947,-224.538,11.933]]){
    const p=new V(x-1.253,y,e),q=new V(x+1.253,y,e),
      t=new V(x,y,h),back=new V(x,-220.912,h);
    quad(p,t,back,new V(x-1.253,-220.91,e),slateTile);
    quad(t,q,new V(x+1.253,-220.91,e),back,slateTile);
    quad(p,q,t,t,buff);
    const south=wall(x+1.25,y,x-1.25,y);
    south.panel(0.814,1.688,e+0.14,e+1.618,-0.016,white);
    south.panel(0.871,1.619,e+0.191,e+1.548,0.019,frame);
    south.panel(1.214,1.274,e+0.191,e+1.548,0.029,white);
  }
  for(const [x,y,h] of [[424.238,-222.542,13.04],[434.6,-223.854,12.126]]){
    B(x-0.39,y-0.28,9.18,x+0.39,y+0.28,h,buff);
    B(x-0.463,y-0.341,h-0.293,x+0.463,y+0.341,h-0.136,russet);
    pole(x,y,h-0.025,h+0.276,0.153,frame,8);
  }
}

// The modern wing wraps three sides of the house. Its north projecting
// glass room and the slot above are independent of the high corner strip.
function study(f,a,b,lo,hi,d,n){
  const back=new M(0x3c5158,0.25);
  const edge=sub(f,a,b,d);
  edge.panel(0,b-a,lo,hi,-d-2.23,back);
  for(const x of [a,b]){
    const p=x===a?new (f.constructor)(f.at(a,0),f.at(a,0,d)):
      new (f.constructor)(f.at(b,0,d),f.at(b,0));
    p.panel(0,d,lo,hi,0,glazing(railPane));
    p.ledge(0,0.069,lo,hi,-0.041,0.038,zinc);
    p.ledge(d-0.07,d,lo,hi,-0.041,0.038,zinc);
  }
  for(const z of [lo,(lo+hi)/2,hi]){
    f.ledge(a,b,z-0.166,z,-2.234,d-0.067,steel);
    f.ledge(a,b,z-0.147,z-0.046,d-0.067,d+0.049,zinc);
    if(z>lo)f.ledge(a+0.24,b-0.24,z-0.23,z-0.16,-0.6,-0.46,new M(0xffe9ca,1.38));
  }
  for(let j=0;j<=n;j++){
    const x=a+j*(b-a)/n;
    f.ledge(x-0.028,x+0.028,lo,hi,d-0.115,d+0.033,zinc);
    if(j<n)f.panel(x,x+(b-a)/n,lo,hi,d,glazing());
  }
  for(const z of [lo+0.88,(lo+hi)/2+0.88,hi-0.56])f.ledge(a,b,z,z+0.046,d-0.18,d+0.044,steel);
}
export function northWing(f,i,z,h){
  const w=f.width;
  parapet(f,h,chalk,0.032);
  if(i===32&&w>6){
    f.panel(0,w,0,0.341,0,plinth);
    f.panel(0,2.849,0.341,1.189,0,paleBrick);
    f.panel(0,0.376,1.189,2.131,0,paleBrick);
    reveal(f,0.376,2.673,1.189,2.131,{divisions:2,frame:dark});
    f.panel(2.673,2.849,1.189,2.131,0,paleBrick);
    f.panel(0,2.849,2.131,3.491,0,paleBrick);
    reveal(f,2.849,5.081,0.341,3.491,{frame:dark,transom:0.59,divisions:2,plane:-0.367});
    f.panel(5.081,w,0.341,3.491,0,paleBrick);
    f.ledge(0,w,3.491,5.096,-0.214,0.528,paleBrick);
    f.ledge(0,3.087,5.096,8.096,-0.21,0.528,paleBrick);
    reveal(f,3.087,w,5.096,8.096,{divisions:2,frame:dark,plane:-0.165});
    f.ledge(0,w,8.096,11.891,-0.247,0.528,paleBrick);
    f.ledge(0.371,2.964,5.301,8.148,0.475,0.595,blue);
    sign(f,'ENGINEERING',1.669,6.244,2.31,0.286,0.605,white);
    sign(f,'UNIVERSITY OF TORONTO',1.669,7.625,2.169,0.105,0.605,white);
    for(const lo of [11.891,15.973]){
      reveal(f,0,w,lo,lo+3.818,{frame:zinc,divisions:4,transom:0.787,plane:0.174,depth:3.11});
      f.ledge(0,w,lo+3.811,lo+4.087,-0.32,0.462,steel);
    }
    f.panel(0,w,20.034,h,0,paleBrick);
    for(const x of [0.064,3.159,w-0.046])f.ledge(x-0.048,x+0.048,11.861,h,-0.104,0.579,zinc);
  }else if(i===27&&w>12){
    f.panel(0,w,z,0.475,0,plinth);
    const a=w-7.083,b=w-1.642;
    f.panel(0,a,0.475,11.914,0,paleBrick);
    f.panel(b,w,0.475,11.914,0,paleBrick);
    reveal(f,a,b,0.475,3.614,{frame:dark,divisions:4});
    f.panel(a,b,3.614,4.095,0,paleBrick);
    study(f,a,b,4.095,11.914,1.265,3);
    f.panel(0,w,11.91,15.622,0,paleBrick);
    f.panel(0,1.033,15.622,17.338,0,paleBrick);
    f.panel(w-1.11,w,15.622,17.338,0,paleBrick);
    reveal(f,1.033,w-1.11,15.622,17.338,{divisions:7,plane:-0.316,frame:dark,transom:0.77});
    f.panel(0,w,17.338,h,0,paleBrick);
    f.ledge(1.01,w-1.097,17.339,17.454,-0.243,0.182,steel);
  }else if(i===40||i===0||i>=28&&i<=30||i===19){
    if(z<0.41)f.panel(0,w,z,0.417,0,plinth);
    for(let j=0;j<5;j++){
      const a=0.41+j*3.98,b=a+3.806;
      if(z>=b)continue;
      reveal(f,0,w,Math.max(a,z),b,{divisions:Math.max(1,Math.round(w/1.416)),transom:0.745,
        frame:zinc,plane:-0.11,depth:j===0?3.24:1.78,glass:glazing(j?undefined:shopPane)});
      f.ledge(0,w,b,b+0.18,-0.21,0.16,steel);
    }
    f.panel(0,w,20.291,h,0,paleBrick);
    for(let x=0.037;x<w;x+=w/Math.max(1,Math.round(w/3.18)))f.ledge(x-0.054,x+0.054,z,h,-0.154,0.286,zinc);
    if(i===40&&z<1){
      for(const x of [2.12,8.259,13.847]){
        const p=f.at(x,0,1.267);
        pole(p.x,p.y,0.046,4.459,0.208,plinth,14);
      }
      f.ledge(0,w,4.176,4.47,-0.262,1.722,zinc);
    }
  }else if((i===16||i===35||i===36||i===12)&&w>3.29){
    let last=z;
    for(let j=0;j<5;j++){
      const a=1.244+j*3.911,b=a+(i===16?1.48:2.69);
      if(b<z)continue;
      if(a>last)f.panel(0,w,last,a,0,paleBrick);
      for(const [x,y] of [[0,0.954],[w-0.972,w]])f.panel(x,y,Math.max(a,z),b,0,paleBrick);
      reveal(f,0.954,w-0.972,Math.max(a,z),b,{divisions:Math.ceil((w-2)/1.48),frame:zinc});
      last=b;
    }
    f.panel(0,w,last,h,0,paleBrick);
    if(i===16&&z<1)grille(f,1.01,5.33,3.07,4.13,0.066,zinc);
  }else f.panel(0,w,z,h,0,paleBrick);
}

export function northCourt(){
  group('Bahen Centre / north approach and terrace');
  B(418.31,-206.09,0.022,448.69,-197.85,0.157,stone);
  B(441.13,-234.614,0.03,449.21,-205.61,0.151,stone);
  for(let x=420.43;x<448.21;x+=2.513)B(x,-205.69,0.15,x+0.018,-197.886,0.16,plinth);
  for(let i=0;i<14;i++){
    const x=433.632+i*1.016;
    pole(x,-198.816,0.144,1.056,0.039,steel,7);
    ring(new V(x,-198.816,0.653),Y,Z,0.321,0.026,steel,14);
  }
  for(const x of [439.79,446.22])pole(x,-204.81,0.146,0.971,0.114,plinth,12);
  for(const [x,y] of [[419.15,-206.94],[427.49,-212.11],[436.76,-209.06],[429.768,-242.52]]){
    B(x-0.451,y-0.383,20.357,x+0.451,y+0.383,20.829,steel);
    B(x-0.31,y-0.279,20.827,x+0.31,y+0.279,20.84,dark);
  }
}
