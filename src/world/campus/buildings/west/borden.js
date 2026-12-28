// 563 & 487 Spadina Crescent. The brick bridge crossing the loading
// entrance is absent from the city solids. OSM 14748575, 20319813;
// #93 122–163 s, #188 1663–1669 and 1707–1723 s.
import { M,V,B,quad,rod,pole,wall,sub,block,group,arch,reveal,sign,grille,
  parapet,cornice,frame,steel,navy,stone,chalk,glazing,shopPane,place,rail } from './details.js';
import { hedge } from '../design.js';
import { bicycle } from './koffler-house.js';
import { fan } from './energy.js';

const brick=new M(0x794036,0.0215), ox=new M(0x63362e,0.0215), red=new M(0x9a4334,0.0215),
  terra=new M(0x94432f,0.0212), rough=new M(0x776156,0.0212), clay=new M(0x764435,0.0212),
  cap=new M(0x954034,0.387),gloss=new M(0x542f2a,0.0219),groove=new M(0x4c312c,0.0215),
  buff=new M(0xb6a28d,0.0212),cream=new M(0xdbd3c0,0.0218), paint=new M(0x214639,0.0219),
  glass=glazing(shopPane),black=new M(0x292a29,0.263),warm=new M(0xffe7b5,1.94),
  yellow=new M(0xd9a337,0.0219);
const line=()=>wall(211.06,-136.9,198.57,-123.63);
const relief=[0x635047,0x886554,0x786050,0x846657,0x705347].map(c=>new M(c,0.0212));

function stonework(f,a,b,z,h){
  f.panel(a,b,z,h,0,groove);
  const n=Math.max(1,Math.round((h-z)/0.341));
  for(let i=0;i<n;i++){
    const y=z+i*(h-z)/n;
    let x=a,k=0;
    while(x+0.018<b){
      let u=(i*7+13*k+Math.trunc(a*7))%5;
      const t=Math.min(x+(k===0&&i%2?0.425:0.823+0.087*u),b);
      f.ledge(x+0.007,t-0.007,y+0.009,y+(h-z)/n-0.009,-0.011,0.047+0.014*u,relief[Math.abs(u)]);
      x=t;k++;
    }
  }
}
function ac(f,x,z){
  f.ledge(x-0.313,x+0.31,z,z+0.389,-0.137,0.397,cream);
  f.panel(x-0.26,x+0.256,z+0.043,z+0.353,0.402,frame);
  for(let j=0;j<7;j++)f.panel(x-0.257,x+0.253,z+0.058+j*0.041,z+0.073+j*0.041,0.408,steel);
  for(const u of [x-0.235,x+0.235])rod(f.at(u,z-0.192,-0.042),f.at(u,z,0.362),0.023,black,5);
}
function course(f,a,b,lo,h){
  f.panel(a,b,lo,h,0,ox);
  for(let z=lo+0.284;z<h-0.034;z+=0.297)f.panel(a,b,z,z+0.042,0.021,groove);
}

// Each of the three open arches shares one column with the next.
// Keystones alternate slightly in projection around the actual soffit.
function ring(f,x,r,z,k,top,d,outer=terra){
  const n=18;
  const at=(i,t=0,depth=0,up=false)=>f.at(x-(r+t)*Math.cos(i*Math.PI/n),
    up?top:z+(k+t)*Math.sin(i*Math.PI/n),depth);
  for(let i=0;i<n;i++){
    quad(at(i+1),at(i),at(i,0,0,true),at(i+1,0,0,true),brick);
    quad(at(i,0,d),at(i+1,0,d),at(i+1),at(i),ox);
    const out=i%2?0.098:0.134,s=i%2?0.229:0.257;
    quad(at(i,0,out),at(i,s,out),at(i+1,s,out),at(i+1,0,out),i%3?outer:clay);
    quad(at(i,0,out),at(i+1,0,out),at(i+1),at(i),groove);
    quad(at(i,s),at(i+1,s),at(i+1,s,out),at(i,s,out),red);
    if(i%2===0)for(const j of [i,i+1])quad(at(j),at(j,s),at(j,s,out),at(j,0,out),groove);
  }
}
function archWindow(f,x,r,k,unit=false,wide=false,blank=false){
  const lo=1.231,t=3.523,h=5.142;
  ring(f,x,r,t,k,h,-0.268,wide?terra:clay);
  stonework(f,x-r,x+r,0,lo);
  if(blank)f.panel(x-r,x+r,lo,t+k,-0.135,red);
  else{
    const pane=sub(f,x-r,x+r,-0.106);
    reveal(pane,0,r*2,lo,t,{glass,frame:black,depth:2.328,divisions:wide?3:1,transom:wide?0.661:0.54,blind:false});
    f.panel(x-r,x+r,lo+0.055,t-(wide?1.411:1.075),-0.155,frame);
    const P=j=>f.at(x-r*Math.cos(j*Math.PI/18),t+k*Math.sin(j*Math.PI/18),-0.187);
    for(let j=0;j<18;j++){
      const c=f.at(x,t,-0.187);
      quad(c,P(j),P(j+1),c,glass);
      rod(P(j),P(j+1),0.044,black,5);
      if(wide&&j%3===0)rod(c,P(j),0.022,black,5);
    }
    f.ledge(x-r,x+r,t-0.048,t+0.049,-0.282,-0.116,black);
    f.ledge(x-r,x+r,t-0.06,t+k+0.211,-0.657,-0.338,frame);
    if(unit)ac(f,x,t+(wide?0.041:-0.409));
  }
  f.ledge(x-r-0.127,x+r+0.126,lo-0.141,lo+0.019,-0.227,0.149,rough);
}
function base(f,a,b){
  if(b-a<0.01)return;
  stonework(f,a,b,0,1.207);
  course(f,a,b,1.206,5.142);
}
function cornices(f,h,high,rear=false){
  const w=f.width;
  for(const [z,t,d,m] of [[5.112,5.243,0.173,ox],[5.24,5.396,0.28,clay],[5.398,5.47,0.336,rough],
    [h-1.25,h-1.14,0.12,red],[h-1.142,h-0.944,0.184,terra],[h-0.949,h-0.849,0.263,ox]])
    if(!rear||z>6)f.ledge(-0.044,w+0.042,z,t,-0.082,d,m);
  if(high){
    f.ledge(-0.044,w+0.042,h-0.851,h-0.104,-0.159,0.196,cap);
    f.ledge(-0.093,w+0.09,h-0.132,h+0.138,-0.188,0.28,gloss);
    for(let x=0.142;x<w;x+=0.697)f.panel(x,x+0.024,h-0.858,h-0.119,0.208,terra);
  }else cornice(f,h,ox);
}
function balusters(f,a,b){
  const count=Math.round((b-a)/0.294);
  f.ledge(a,b,5.53,5.661,-0.015,0.293,clay);
  f.ledge(a,b,6.337,6.496,-0.011,0.295,clay);
  f.ledge(a,b,6.492,6.568,-0.171,0.345,gloss);
  for(let i=0;i<count;i++){
    const x=a+(b-a)*(i+0.5)/count;
    for(const [z,t,r,p] of [[5.657,5.903,0.079,0.117],[5.901,6.07,0.117,0.067],[6.07,6.355,0.052,0.089]])
      rod(f.at(x,z,0.152),f.at(x,t,0.152),r,terra,6,p);
  }
}

function upper(f,h,n,high=true,units=false){
  const w=f.width;

  for(let i=0;i<n;i++){
    const a=w*i/n,b=w*(i+1)/n,x=(a+b)/2, r=Math.min(1.067,(b-a)*0.297);
    const t=(h-1.28-5.278)/2;
    for(let j=0;j<2;j++){
      const z=5.278+t*j,l=z+(high?0.77:0.445),u=z+t-0.278;
      f.panel(a,b,z-0.148,l,0,brick);
      f.panel(a,x-r,l,u,0,brick);
      f.panel(x+r,b,l,u,0,brick);
      reveal(f,x-r,x+r,l,u,{divisions:h>13.5&&h<13.8?3:r>0.803?2:1,frame:gloss,transom:0.637,depth:1.644,glass});
      f.ledge(x-r-0.131,x+r+0.143,l-0.094,l+0.019,-0.194,0.139,rough);
      f.ledge(x-r-0.151,x+r+0.15,u-0.007,u+0.144,-0.187,0.124,terra);
      f.panel(a,b,u,u+0.326,0,brick);
      if(units&&(j===0||i%2===0))ac(f,x+r*0.288,u-0.43);
    }
    if(i>0)f.ledge(a-0.146,a+0.142,5.381,h-1.144,-0.103,0.164,brick);
  }
  f.panel(0,w,h-1.311,h,0,brick);
  cornices(f,h,high);
}
function column(f,x){
  for(const [l,h,r,t,m] of [[1.271,1.546,0.227,0.218,clay],[1.548,1.673,0.213,0.158,rough],
    [1.673,3.351,0.161,0.127,clay],[3.342,3.458,0.197,0.158,rough],[3.453,3.68,0.156,0.236,clay]])
    rod(f.at(x,l,-0.061),f.at(x,h,-0.061),r,m,14,t);
  for(let j=0;j<10;j++){
    const P=(t,r)=>f.at(x+r*Math.cos(j*Math.PI/5),t,-0.062+r*Math.sin(j*Math.PI/5));
    rod(P(3.424,0.142),P(3.642,0.217),0.041,rough,6,0.065);
  }
  f.ledge(x-0.283,x+0.282,3.645,3.771,-0.345,0.233,clay);
}
function board(f,x,d,north){
  const m=new M(0x193052,0.0219);
  for(const a of [x-0.643,x+0.643])rod(f.at(a,0.078,d),f.at(a,1.994,d),0.034,black,6);
  f.ledge(x-0.669,x+0.669,0.472,1.926,d-0.051,d+0.053,m);
  sign(f,north?'563':'487',x+0.379,1.709,0.323,0.153,d+0.065,chalk);
  sign(f,'SPADINA CRESCENT',x,1.551,1.077,0.069,d+0.067,chalk);
  sign(f,(north?'NORTH':'SOUTH')+' BORDEN BUILDING',x,1.197,1.179,0.078,d+0.067,chalk);
  if(north){
    sign(f,'VIA BANCROFT AVENUE',x-0.104,0.607,0.901,0.059,d+0.067,chalk);
    for(const z of [0.544,0.672])f.line(x+0.53,0.613,x+0.443,z,d+0.069,0.021,chalk);
  }
  const p=f.at(x,0,d);
  block(p.x-0.326,p.y-0.334,p.x+0.332,p.y+0.34);
}
function porch(f){
  const m=9.132, span=3.316, a=m-span/2,b=a+span*3;
  base(f,0,0.888);
  for(const x of [2.273,5.616])archWindow(f,x,1.385,0.913,x>5,true);
  base(f,3.658,4.231);
  base(f,7.001,a);
  f.ledge(a,b,0.093,0.78,-2.944,0.272,buff);
  f.ledge(a,b,4.535,5.187,-2.834,-0.061,buff);
  f.ledge(a,a+0.307,0.379,4.671,-2.853,0.041,red);
  f.ledge(b-0.302,b,0.041,4.691,-2.788,0.058,red);
  for(let j=0;j<3;j++){
    const A=a+j*span,x=A+span/2,B=A+span;
    ring(f,x,1.439,3.728,0.811,5.142,-0.406);
    for(const [u,v] of [[A,x-1.439],[x+1.439,B]])f.ledge(u,v,3.699,5.147,-0.381,0.033,brick);
    if(j){
      stonework(f,A,B,0,1.217);
      f.ledge(A,B,1.213,1.704,-0.366,0.093,red);
      f.ledge(A,B,1.697,1.813,-0.417,0.129,rough);
      const mid=sub(f,A,B,-2.609);
      mid.panel(0,span,0.057,1.732,0,red);
      mid.panel(0,0.723,1.728,4.113,0,red);
      mid.panel(span-0.723,span,1.728,4.113,0,red);
      reveal(mid,0.723,span-0.723,1.728,4.113,{divisions:1,glass,frame:gloss,transom:0.543,depth:2.415,blind:false});
      mid.panel(0,span,4.113,4.711,0,red);
      mid.ledge(0.524,span-0.521,1.643,1.791,-0.153,0.271,terra);
      column(f,A);
    }
    f.ledge(x-0.224,x+0.224,4.469,4.583,-1.677,-1.132,black);
    f.ledge(x-0.181,x+0.18,4.432,4.472,-1.623,-1.172,warm);
  }
  base(f,b,f.width);
  const door=sub(f,m-1.189,m+1.189,-2.557);
  for(const j of [-1,1]){
    const x=m+j*1.421;
    f.ledge(x-0.234,x+0.237,0.123,4.716,-2.746,-2.551,red);
    const u=m+j*1.545;
    stonework(f,u-0.225,u+0.225,0.064,1.267);
    f.ledge(u-0.255,u+0.255,1.24,1.341,-0.412,0.31,clay);
    if(j<0)column(f,u);
  }
  reveal(door,0,door.width,0.762,4.071,{divisions:2,frame:paint,depth:3.561,transom:0.716,glass,blind:false,tint:0x54402f});
  door.panel(0,door.width,4.044,4.73,0,red);
  for(const x of [0.563,1.792]){
    door.ledge(x-0.598,x+0.59,0.76,1.563,-0.126,0.075,paint);
    door.ledge(x-0.473,x+0.466,0.891,1.451,0.072,0.11,new M(0x163b30,0.0219));
    door.ledge(x-0.397,x+0.432,0.964,1.389,0.107,0.131,paint);
    for(const a of [x-0.516,x+0.516])door.ledge(a-0.071,a+0.071,1.537,3.172,-0.146,0.057,paint);
    door.ledge(x-0.543,x+0.541,2.959,3.174,-0.16,0.086,paint);
  }
  for(const u of [1.072,1.313])rod(door.at(u,1.577,0.119),door.at(u,2.139,0.119),0.026,steel);
  for(let j=0;j<4;j++){
    const d=2.162-0.366*j,z=0.309+0.157*j;
    f.ledge(m-1.346,m+1.346,0.031,z,0.197,d,buff);
    f.ledge(m-1.346,m+1.346,z-0.033,z+0.004,d,d+0.032,rough);
  }
  f.ledge(m-1.346,m+1.346,0.029,0.78,0,0.757,buff);
  f.ledge(m-1.515,m+1.515,0.038,0.152,2.162,7.822,stone);
  f.ledge(m-1.466,m+1.466,0.146,0.166,4.284,4.844,yellow);
  for(let i=0;i<6;i++)f.ledge(m-1.318,m+1.314,0.163,0.172,4.312+i*0.089,4.339+i*0.089,buff);
  // Low cheek walls and a continuous barrier at the actual door plane.
  for(const s of [-1,1]){
    const x=m+s*1.495;
    f.ledge(x-0.149,x+0.147,0.098,0.875,0.113,2.15,rough);
    f.ledge(x-0.194,x+0.192,0.827,0.955,0.066,2.189,clay);
    for(let i=0;i<5;i++){
      const p=f.at(x,0,0.193+i*0.422);
      block(p.x-0.141,p.y-0.141,p.x+0.141,p.y+0.141);
    }
  }
  for(let j=0;j<=8;j++){
    const p=f.at(m-1.291+j*0.323,0,-2.689);
    block(p.x-0.151,p.y-0.15,p.x+0.15,p.y+0.15);
  }
  board(f,m+3.547,1.34,true);
  upper(f,13.979,6,true);
}

function terminal(f,south){
  const w=f.width;
  for(const t of [w*0.268,w*0.721])archWindow(f,t,0.977,0.868,south);
  base(f,0,w*0.268-0.977);
  base(f,w*0.268+0.977,w*0.721-0.977);
  base(f,w*0.721+0.977,w);
  upper(f,12.07,2,true,true);
  balusters(f,0.048,w-0.048);
  for(const x of [0.144,w-0.144]){
    f.ledge(x-0.236,x+0.233,5.21,12.151,-0.06,0.319,red);
    for(const h of [5.218,5.467,6.517,10.956,11.124,11.919])f.ledge(x-0.319,x+0.325,h,h+0.147,-0.13,0.389,terra);
    rod(f.at(x,5.53,0.304),f.at(x,10.929,0.304),0.194,red,10);
  }
}
function service(f,a,b,lo,hi,m,double=true){
  const w=b-a,x=(a+b)*0.5;
  f.ledge(a-0.091,b+0.096,lo-0.025,hi+0.116,-0.459,0.055,ox);
  f.ledge(a,b,lo,hi,0.035,0.072,black);
  const n=double?2:1;
  for(let i=0;i<n;i++){
    const l=a+w*i/n+0.034,r=a+w*(i+1)/n-0.035,c=(l+r)/2;
    f.ledge(l,r,lo+0.032,hi-0.039,0.067,0.099,m);
    f.panel(c-0.116,c+0.116,hi-0.612,hi-0.331,0.108,black);
    const u=n===1?r-0.105:x+(i?0.147:-0.147);
    f.ledge(u-0.038,u+0.033,lo+0.885,lo+1.248,0.096,0.155,steel);
  }
  f.ledge(x-0.322,x+0.327,hi+0.246,hi+0.476,0,0.322,black);
  f.ledge(x-0.251,x+0.25,hi+0.263,hi+0.417,0.319,0.347,warm);
}

function stairTower(f,x,n=2,folded=false){
  // Each run crosses the previous one in elevation. Offset them so
  // that the landings, floor grilles and lower flight have clear headroom.
  const story=3.595;
  // Under the north landing the ladder is kept raised, clear of
  // the green service pair. The southern yard has a fixed bottom run.
  if(folded){
    for(const d of [1.04,1.99]){
      rod(f.at(x-2.597,3.431,d),f.at(x+3.117,3.431,d),0.082,frame,6);
      rod(f.at(x-2.61,3.4,d),f.at(x-1.977,3.77,d),0.053,black,5);
      rod(f.at(x+2.994,3.404,d),f.at(x+2.666,4.012,d),0.061,black,5);
    }
    for(let j=0;j<21;j++)f.ledge(x-2.569+0.264*j,x-2.444+0.264*j,3.419,3.532,1.041,1.996,black);
  }
  for(let i=folded?1:0;i<=n;i++){
    const z=0.165+i*story;
    if(i){
      f.ledge(x-2.809,x+2.808,z-0.1,z,-0.036,2.059,black);
      for(const end of [-2.698,2.698]){
        const a=f.at(x+end,z-0.121,1.981),b=f.at(x+end,z-1.654,0.01);
        rod(a,b,0.064,frame,6);
        for(const d of [0.079,1.977])rod(f.at(x+end,z,d),f.at(x+end,z+1.087,d),0.029,black,6);
        for(const t of [0.489,1.018])rod(f.at(x+end,z+t,0.094),f.at(x+end,z+t,1.983),0.026,black,5);
      }
      rail(f,x-2.756,x+2.753,z,z,2.042,black,5);
      for(let k=0;k<5;k++){
        const a=x-2.742+k*1.096;
        for(const t of [0,1])rod(f.at(a,z+0.953*t,2.033),f.at(a+1.098,z+0.953*(1-t),2.033),0.021,black,5);
      }
      service(f,x-0.577,x+0.578,z,z+2.539,paint,false);
    }
    if(i===n)break;
    const s=i%2?-1:1,d=i%2?0.933:1.969;
    for(let j=0;j<20;j++){
      const a=x+s*(j-10)*0.236,b=a+s*0.243,t=z+story*(j+1)/20;
      f.ledge(Math.min(a,b),Math.max(a,b),t-0.056,t,d-0.896,d,frame);
      if(j%2===0)rod(f.at(b,t,d),f.at(b,t+0.981,d),0.018,black,5);
    }
    for(const v of [d-0.879,d]){
      for(const t of [-0.021,0.459,1.026])rod(f.at(x-2.362*s,z+t,v),f.at(x+2.362*s,z+story+t,v),t<0?0.074:0.026,black,6);
    }
  }
  if(folded)return;
  const p=f.at(x-2.77,0,0),q=f.at(x+2.77,0,2.067);
  block(p.x,p.y,q.x,q.y);
}
function northBack(f,h){
  // #186 870–880. External fire stair and the dark green pair below it.
  const w=f.width;
  f.panel(0,w,0,3.769,0,red);
  for(const z of [3.769,7.364]){
    f.panel(0,w,z,z+0.613,0,red);
    let a=0;
    for(const x of [2.269,8.921,12.214,15.798]){
      const b=x-0.739,c=x+0.739;
      f.panel(a,b,z+0.613,z+3.092,0,red);
      reveal(f,b,c,z+0.613,z+3.092,{frame:black,transom:0.662,glass});
      f.ledge(b-0.098,c+0.086,z+0.541,z+0.672,-0.173,0.088,rough);
      if((x!==15.798||z<5)&&x!==8.921)ac(f,x,z+2.688);
      a=c;
    }
    f.panel(a,w,z+0.613,z+3.092,0,red);
    f.panel(0,w,z+3.092,z+3.595,0,red);
  }
  f.panel(0,w,10.956,h,0,red);
  cornices(f,h,true,true);
  service(f,4.523,6.497,0.154,2.815,paint);
  f.ledge(9.007,11.342,0.472,2.302,0.041,0.102,black);
  arch(f,10.173,2.302,1.164,0.863,0.302,0.141,ox);
  for(let j=0;j<16;j++){
    const at=i=>f.at(10.173+1.17*Math.cos(i*Math.PI/16),2.302+0.863*Math.sin(i*Math.PI/16),0.104),c=f.at(10.173,2.302,0.104);
    quad(c,at(j+1),at(j),c,black);
  }
  grille(f,9.047,11.286,0.769,2.305,0.117,frame,0.147);
  stairTower(f,5.448,2,true);
  // Shallow walled service well beside the steps. Its edge has
  // horizontal rails and no entry at the arched louvre.
  const edge=sub(f,8.721,16.987);
  edge.ledge(0,8.266,0.081,0.479,1.502,1.797,rough);
  edge.ledge(0,8.266,0.477,0.552,1.449,1.832,stone);
  edge.panel(0,8.266,0.17,0.529,0.027,rough);
  for(const x of [0,8.162])edge.ledge(x,x+0.104,0.083,0.554,0.029,1.79,rough);
  rail(edge,0,8.263,0.535,0.535,1.718,black,8);
  block(209.198,-110.677,217.55,-108.861);
  for(let j=0;j<3;j++)for(const y of [-106.751,-104.952])bicycle(222.568+j*1.196,y,0.153,true);
  for(const y of [-106.751,-104.952])block(222.243,y-0.077,225.287,y+0.062);
  B(198.161,-111.056,0.096,219.875,-105.49,0.177,new M(0x908582,0.0214));
  B(201.264,-110.674,0.174,202.641,-109.718,1.763,paint);
  block(201.264,-110.674,202.641,-109.718);
  for(let i=0;i<3;i++){
    const x=200.761+i*0.719;
    B(x,-109.354,0.265,x+0.577,-108.617,1.221,new M(0x204a80,0.274));
    B(x-0.031,-109.407,1.211,x+0.615,-108.567,1.324,new M(0x254062,0.317));
    for(const u of [x+0.122,x+0.447])pole(u,-109.149,0.172,0.283,0.097,black,6);
  }
  block(200.734,-109.408,202.931,-108.563);
}
function northService(f,i){
  const w=f.width;
  if(i===6){
    f.panel(0,w,0,9,0,red);
    const m=w/2;
    // Only the institutional name and the arched panel are modelled.
    // The original illustrated artwork is not reproduced.
    f.ledge(m-1.159,m+1.159,0.847,3.469,-0.036,0.157,paint);
    for(let j=0;j<20;j++){
      const p=k=>f.at(m-1.162*Math.cos(k*Math.PI/20),3.461+1.114*Math.sin(k*Math.PI/20),0.162),c=f.at(m,3.435,0.162);
      quad(c,p(j),p(j+1),c,navy);
    }
    for(const [s,z] of [['INDIGENOUS STUDENT SERVICES',1.94],['CENTRE FOR INDIGENOUS STUDIES',1.419]])
      sign(f,s,m,z,2.058,0.109,0.17,chalk);
    B(221.84,-107.661,0.062,225.594,-107.412,0.502,rough);
    return;
  }
  if(i!==8){
    f.panel(0,w,0,9,0,red);
    if(i===1&&w>16){
      service(f,2.61,5.1,0.167,3.417,paint);
      for(let k=0;k<5;k++)grille(f,w*0.47+k*1.809,w*0.47+k*1.809+1.663,1.543,3.617,0.033,frame,0.186);
      for(const x of [6.229,12.257,18.413]){
        f.ledge(x,x+5.917,4.445,4.664,-0.32,2.419,steel);
        for(const a of [x,x+5.861])rod(f.at(a,3.24,0.154),f.at(a,4.466,2.165),0.059,black,6);
      }
    }
    return;
  }
  f.panel(0,w,0,5.106,0,red);
  let left=0;
  for(const [x,r] of [[1.82,0.831],[5.725,1.519],[9.142,0.806],[13.441,2.841]]){
    f.panel(left,x-r,5.102,7.593,0,red);
    reveal(f,x-r,x+r,5.102,7.596,{divisions:r>2?5:r>1?2:1,frame:black,transom:0.696,glass});
    f.ledge(x-r,x+r,5.094,5.583,-0.178,0.053,paint);
    ac(f,x+r*0.38,7.131);left=x+r;
  }
  f.panel(left,w,5.104,7.597,0,red);f.panel(0,w,7.594,9,0,red);
  service(f,2.145,4.353,0.573,3.537,paint);
  service(f,9.706,12.049,0.544,3.531,new M(0x317691,0.0219));
  for(const u of [6.737,9.056,12.714])grille(f,u-0.371,u+0.374,2.683,3.462,0.028,steel,0.1);
  f.ledge(0,w,0.012,0.544,-0.359,1.787,rough);
  rail(f,4.662,w-0.058,0.54,0.54,1.697,black,10);
  rail(f,0.043,1.875,0.54,0.54,1.697,black,3);
  for(let j=0;j<3;j++)f.ledge(1.921,4.634,0.038,0.551-0.134*j,1.671,2.056+j*0.347,rough);
  block(225.431,-110.444,243.142,-108.537);
  for(const z of [4.145,8.187,8.766])f.ledge(0,w,z,z+0.143,-0.03,0.109,terra);
}

function northReturns(f,i,z,h){
  const w=f.width;
  if(i===30){northBack(f,h);return;}
  if(i===7){terminal(f,true);return;}
  if(i>=14&&i<=16)return;
  if(i>=17&&i<=29)return;
  if(i===3||i===10||i===11||i===9||i===12||i===13){
    f.panel(0,w,z,h,0,brick);
    return;
  }
  if(z>2||w<2.438){f.panel(0,w,z,h,0,red);return;}
  const n=Math.floor(w/3.714)||1;
  for(let j=0;j<n;j++){
    const a=w*j/n,b=w*(j+1)/n,x=(a+b)/2,r=Math.min(1.017,(b-a)*0.26);
    base(f,a,x-r);base(f,x+r,b);
    archWindow(f,x,r,0.927,true);
  }
  upper(f,h,n,false);
}

function link(f,front){
  const w=f.width;
  const intervals=[[0,3.148],[w-2.494,w]];
  for(const [l,r] of intervals)course(f,l,r,0,4.82);
  if(front){
    service(f,0.82,2.016,0.157,2.634,paint,false);
    service(f,w-1.721,w-0.588,0.157,2.493,paint,false);
  }
  f.ledge(0,w,4.67,5.056,-0.334,0.161,ox);
  let x=0;
  for(const [c,r] of [[1.864,0.628],[w*0.536,2.126],[w-1.276,0.547]]){
    f.panel(x,c-r,5.043,8.819,0,brick);
    f.panel(c-r,c+r,5.043,5.851,0,brick);
    reveal(f,c-r,c+r,5.851,7.449,{divisions:r>1?3:1,glass,frame:black,transom:0.447});
    f.ledge(c-r,c+r,5.845,6.456,-0.187,0.008,frame);
    f.panel(c-r,c+r,7.449,8.819,0,brick);
    arch(f,c,7.429,r,0.141,0.189,0.081,ox,12);
    x=c+r;
  }
  f.panel(x,w,5.043,8.819,0,brick);
  cornice(f,8.695,paint,0.313);
}
function bridge(){
  // South to north. Short returns close the acute angles between the
  // bridge and the different building axes, without covering the yard.
  const f=wall(222.489,-156.661,215.795,-141.679);
  link(f,true); link(sub(f,f.width,0,-3.713),false);
  const w=f.width;
  for(const [a,b] of [[0,3.156],[w-3.143,w]]){
    f.ledge(a,b,0.018,4.719,-3.719,-0.052,ox);
    const p=f.at(a+0.236,0,-1.555),q=f.at(b-0.256,0,-2.094);
    block(Math.min(p.x,q.x)-1.084,Math.min(p.y,q.y)-1.183,Math.max(p.x,q.x)+1.046,Math.max(p.y,q.y)+1.183);
  }
  for(const x of [2.587,w-2.581]){
    f.ledge(x-0.213,x+0.213,1.982,2.552,0.003,0.054,chalk);
    for(const [text,h] of [['AUTHORIZED',2.431],['PARKING',2.245],['ONLY',2.078]])
      sign(f,text,x,h,Math.min(0.377,text.length*0.051),0.071,0.06,black);
  }
  f.ledge(0,w,4.68,4.843,-3.728,0.027,ox);
  f.ledge(0,w,8.651,8.826,-3.827,0.154,new M(0x72726d,0.27));
  for(let x=3.22;x<w-3.019;x+=0.883)f.ledge(x,x+0.144,4.527,4.733,-3.757,0.146,gloss);
  for(const x of [5.258,11.094])f.ledge(x-0.249,x+0.234,4.553,4.642,-2.419,-1.347,warm);
  for(const x of [0.04,w-0.043]){
    const u=f.at(x,0),v=f.at(x,0,-3.728);
    wall(u.x,u.y,v.x,v.y).ledge(0,3.741,0.051,8.771,-0.112,0.112,brick);
  }
}

function bakeryRoof(){
  const metal=new M(0xb96850,0.341), zinc=new M(0x6f7674,0.431);
  for(const y of [-126.43,-119.778]){
    for(const s of [-1,1]){
      const p=(x,r)=>new V(x,y+s*r,10.419-0.414*r);
      const [a,b]=s<0?[243.011,218.189]:[218.189,243.011];
      quad(p(a,0),p(b,0),p(b,3.32),p(a,3.32),metal);
      rod(p(a,3.32),p(b,3.32),0.057,zinc,6);
      for(let x=218.28;x<243;x+=0.881)rod(p(x,0.08),p(x,3.32),0.036,terra,4);
      for(const x of [218.196,242.984]){
        const u=p(x,0),v=p(x,3.326),w=new V(x,y,9.01);
        if((x<230)===(s>0))quad(u,v,w,w,brick);
        else quad(v,u,w,w,brick);
      }
    }
    B(218.09,y-0.107,10.365,243.114,y+0.103,10.499,cap);
  }
  B(218.179,-122.851,9.011,218.798,-114.242,10.416,zinc);
  B(224.215,-121.557,9.829,225.583,-115.184,10.996,stone);
  B(224.091,-121.648,10.892,225.674,-115.051,11.116,zinc);
  for(const x of [213.593,214.926,216.199])fan(x,-115.785,12.086,0.567);
}

function south(f,i,z,h){
  const w=f.width;
  if(i===9){
    const x=w/2;
    // Infilled head, not a glazed window. The lowered entry is visible
    // beneath it, behind a return guard incorporating the basement rail.
    archWindow(f,x,1.285,1.113,false,false,true);
    base(f,0,x-1.285);base(f,x+1.285,w);
    for(const t of [5.14,9.012]){
      const a=t+0.628,b=t+3.353;
      f.panel(0,w,t,a,0,brick);f.panel(0,w,b,t+3.879,0,brick);
      f.panel(0,x-1.384,a,b,0,brick);f.panel(x+1.384,w,a,b,0,brick);
      reveal(f,x-1.384,x+1.384,a,b,{divisions:3,frame:rough,transom:0.187,depth:2.193});
      for(const j of [-1.416,-0.46,0.46,1.416])f.ledge(x+j-0.092,x+j+0.093,a,b,-0.16,0.139,rough);
      for(const l of [a-0.145,b-0.028])f.ledge(x-1.528,x+1.528,l,l+0.163,-0.209,0.194,terra);
    }
    f.panel(0,w,12.756,h,0,brick);
    f.ledge(x-1.451,x+1.456,0.044,1.198,0.111,0.174,black);
    for(const s of [x-1.364,x-0.724])f.ledge(s,s+0.598,0.063,1.067,0.175,0.203,paint);
    f.ledge(x-1.496,x+1.591,0.062,0.188,0.058,1.679,new M(0x292422,0.0214));
    for(let j=0;j<4;j++)f.ledge(x+0.391+j*0.309,x+0.689+j*0.309,0.144,0.198+0.013*j,0.218,1.663,rough);
    rail(f,x-1.593,x+1.627,0.147,0.147,1.696,black,5);
    f.ledge(x-1.059,x-0.736,1.583,1.77,0.051,0.299,warm);
    f.ledge(x-1.887,x-1.527,1.679,2.052,0.031,0.111,chalk);
    block(233.189,-183.432,236.389,-181.611);
    cornices(f,h,true);return;
  }
  if(i===7){
    const a=1.375,b=6.19;
    course(f,0,w,0,5.165);
    f.ledge(a,b,1.741,4.388,0.004,0.076,red);
    for(const x of [a,b]){
      f.ledge(x-0.553,x+0.509,0,h,-0.351,0.424,brick);
      f.ledge(x-0.45,x+0.41,1.514,4.745,0.431,0.473,ox);
    }
    for(const x of [2.003,4.604]){
      f.ledge(x-0.479,x+0.478,0.108,0.873,0.014,0.094,rough);
      grille(f,x-0.395,x+0.397,0.161,0.767,0.107,frame,0.14);
    }
    for(const y of [5.162,9.13]){
      const l=y+0.464,t=y+3.242;
      f.panel(0,w,y,l,0,brick);f.panel(0,w,t,y+3.989,0,brick);
      f.panel(0,a,l,t,0,brick);f.panel(b,w,l,t,0,brick);
      reveal(f,a,b,l,t,{divisions:7,transom:0.737,depth:1.968,blind:false,glass,frame:black});
      f.ledge(a,b,l-0.173,l+0.066,-0.164,0.149,rough);
      for(let k=1;k<4;k++)f.panel(a,b,l+k*0.681,l+k*0.681+0.036,-0.019,frame);
    }
    f.panel(0,w,13.086,h,0,brick);
    f.ledge(5.816,6.628,1.783,3.027,0.467,0.529,chalk);
    sign(f,'NO',6.223,2.441,0.263,0.103,0.536,black);
    sign(f,'DUMPING',6.223,2.271,0.646,0.106,0.538,black);
    f.ledge(5.856,6.592,2.766,2.911,0.529,0.543,red);
    cornices(f,h,true);return;
  }
  if(i===17||i===19||i===15){
    const n=i===17?3:1;
    for(let j=0;j<n;j++){
      const a=w*j/n,b=w*(j+1)/n,c=(a+b)/2,r=i===17?1.141:1.055;
      base(f,a,c-r);base(f,c+r,b);
      archWindow(f,c,r,0.962,i===19||j===1);
    }
    upper(f,h,n,true,i!==15);
    if(i===19)board(f,w-1.099,1.621,false);
    for(const x of [0.137,w-0.141])f.ledge(x-0.168,x+0.163,0.074,h,-0.038,0.206,ox);
    return;
  }
  if(i===5||i===6){
    const n=i===5?4:5;
    f.panel(0,w,0,4.232,0,ox);
    for(let j=0;j<n;j++){
      const x=w*(j+0.5)/n;
      if(i===5&&j<2){
        f.ledge(x-1.864,x+1.864,0.091,3.86,0.011,0.105,frame);
        grille(f,x-1.714,x+1.714,0.173,3.717,0.136,steel,0.217);
        f.ledge(x-1.951,x+1.946,3.999,4.133,-0.103,1.11,rough);
      }else grille(f,x-1.097,x+1.097,1.688,3.331,0.108,frame,0.182);
      for(const l of [4.228,8.383]){
        const a=x-1.392,b=x+1.392;
        f.panel(x-w/(2*n),x+w/(2*n),l,l+1.087,0,brick);
        f.panel(x-w/(2*n),a,l+1.087,l+3.639,0,brick);
        f.panel(b,x+w/(2*n),l+1.087,l+3.639,0,brick);
        reveal(f,a,b,l+1.087,l+3.639,{divisions:i===5?3:4,transom:0.612,depth:1.619,frame:black});
        f.panel(x-w/(2*n),x+w/(2*n),l+3.639,l+4.158,0,brick);
      }
    }
    if(i===5)stairTower(f,3.372,2);
    f.panel(0,w,12.532,h,0,brick);
    cornice(f,h,gloss);return;
  }
  f.panel(0,w,z,h,0,brick);
  if(z<1&&w>0.348){
    course(f,0,w,0,5.092);
    cornices(f,h,true);
  }
}

export function bordenWall(f,id,i,z,h){
  if(id===138334){
    if(i!==1)f.panel(0,f.width,z,h,0,ox);
  }else if(id===138333)northReturns(f,i,z,h);
  else if(id===138856)northService(f,i);
  else if(id===137751)south(f,i,z,h);
  else {
    f.panel(0,f.width,z,h,0,brick);
    for(const x of [0.048,0.367])f.ledge(0,f.width,h-x-0.091,h-x+0.045,-0.046,0.159,rough);
    if(i===2)grille(f,0.461,f.width-0.492,h-1.081,h-0.587,0.036,frame,0.097);
  }
}
export function borden(){
  group('North Borden / green doors, transom, stone capitals and service return');
  porch(line());
  terminal(wall(197.666,-123.851,192.129,-118.176),false);
  const angle=wall(192.131,-118.174,200.541,-110.627);
  terminal(angle,false);
  const corner=wall(192.141,-118.176,192.921,-117.586);
  corner.ledge(-0.251,1.377,3.036,3.288,0.077,0.178,chalk);
  sign(corner,'BANCROFT AVE',0.568,3.142,1.414,0.113,0.189,black);
  hedge(new V(192.217,-119.471,0.152),new V(196.104,-123.628,0.156),0.774,0.832,0x4e6327,8);
  bakeryRoof();
  group('South Borden / raised link and Ursula Franklin service yard');
  bridge();
  for(const [x,y] of [[232.724,-142.864],[241.489,-142.859],[244.773,-151.301],[236.353,-152.949]])delivery(x,y);
  B(221.128,-155.598,0.034,249.872,-139.227,0.171,new M(0x928b83,0.0213));
  B(211.747,-151.387,0.081,221.221,-142.833,0.168,new M(0x8e8880,0.0213));
  B(249.063,-183.987,0.082,255.939,-143.186,0.172,new M(0x999086,0.0213));
  B(239.062,-184.107,0.047,252.317,-180.86,0.174,stone);
  for(let j=0;j<8;j++){
    const x=239.899+1.636*j;
    rod(new V(x,-182.24,0.147),new V(x,-182.24,0.77),0.369,rough,4,0.22);
    block(x-0.227,-182.489,x+0.229,-182.03);
  }
  const railFace=wall(233.033,-183.122,226.312,-183.122);
  rail(railFace,0,6.717,0.019,0.014,0,black,4);
  block(226.348,-183.146,233.04,-183.091);

  hedge(new V(221.942,-158.79,0.15),new V(225.788,-177.482,0.15),1.083,0.913,0x4d632d,42);
  for(const x of [230.582,242.684])fan(x,-176.168,13.628,0.601);
  B(230.102,-176.961,13.613,233.931,-175.179,14.622,steel);
  B(232.126,-163.648,13.618,234.923,-160.891,14.517,stone);
  B(234.859,-162.181,15.163,239.859,-158.907,15.271,rough);
  for(const j of [0,1])B(236.111+j*1.36,-159.663,13.636,236.949+j*1.36,-155.612,14.111,steel);
}

// Unmarked parked service trucks under the paired loading canopies.
// The number of parked vehicles varies by survey date.
function delivery(x,y){
  const body=new M(0xdcdcd7,0.322), rubber=new M(0x232321,0.037), signal=new M(0xb2502b,0.326);
  place(new V(x,y,0.166),new V(1,0,0),()=>{
    B(-3.225,-0.83,0.361,3.27,0.837,0.648,frame);
    B(-0.921,-1.093,0.732,3.327,1.103,3.134,body);
    B(-3.344,-1.017,0.624,-1.047,1.013,1.457,body);
    B(-2.773,-1.013,1.458,-1.092,1.007,2.343,body);
    B(-3.456,-1.038,0.471,-3.334,1.036,0.715,black);
    B(-3.369,-0.728,0.787,-3.346,0.725,1.284,frame);
    for(let j=0;j<5;j++)B(-3.384,-0.69,0.817+0.097*j,-3.364,0.69,0.844+0.097*j,steel);
    B(-2.772,-1.036,2.309,-1.03,1.03,2.379,body);
    const front=wall(-2.781,-0.978,-2.781,0.978);
    front.ledge(0,1.956,1.458,2.25,-0.053,0.044,frame);
    front.panel(0.067,1.899,1.532,2.184,0.055,glazing(-9));
    for(const s of [-1,1]){
      const A=(x,z,d)=>new V(x,d*s,z);
      for(const t of [-2.428,2.161]){
        rod(A(t,0.412,0.78),A(t,0.412,1.083),0.413,rubber,16);
        rod(A(t,0.412,1.071),A(t,0.412,1.102),0.262,steel,12);
        rod(A(t,0.412,1.097),A(t,0.412,1.136),0.134,frame,9);
      }
      B(-2.664,s*1.002,1.498,-1.32,s*1.04,2.203,frame);
      B(-2.641,s*1.042,1.54,-1.371,s*1.05,2.164,glazing(-9));
      B(-1.549,s*1.001,1.257,-1.246,s*1.064,1.309,black);
      B(-3.411,s*0.732,0.932,-3.331,s*0.967,1.124,chalk);
      B(-3.38,s*0.723,0.801,-3.327,s*0.972,0.922,signal);
      B(-0.996,s*1.067,0.645,3.342,s*1.114,0.762,steel);
      B(-0.947,s*1.067,3.103,3.356,s*1.114,3.191,steel);
      for(let j=0;j<6;j++)B(-0.872+j*0.824,s*1.084,0.724,-0.842+j*0.824,s*1.115,3.103,steel);
      rod(A(-2.59,1.628,0.976),A(-2.723,1.804,1.288),0.03,frame,5);
      B(-2.767,s*1.16,1.791,-2.68,s*1.366,2.042,black);
      B(3.33,s*0.71,0.782,3.381,s*0.998,1.054,signal);
      B(3.332,s*0.139,0.859,3.369,s*0.171,3.142,frame);
    }
  });
  block(x-3.451,y-1.101,x+3.379,y+1.117);
}
