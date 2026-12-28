// University of Toronto Northwest Chiller Plant, 50 Sussex Avenue.
// 2011 master plan p.183/189 and the 2026 Board photo, lower right on
// p.29. The street level is recessed below cast concrete, not glazed.
// Only the service door and its canopy interrupt the west wall.
import { B,V,M,X,Y,Z,group,turn,quad,face,line } from '../../robarts/sussex-detail.js';
import { iron,zinc,ivory,downlight,sign,intake } from '../../robarts/huron-detail.js';
import { pipe } from './fabric.js';
import { drive } from './washington-lane.js';
import { boardForm,exposedAggregate } from '../../../../../engine/materials/masonry.js';
import { plantX,plantY,plantW as w,plantD as d,radius as r,top,spring,steps,
  shallow,edge,shade,gold,frame } from './sussex-fans.js';
import { chillerDeck } from './sussex-towers.js';

const concrete=new M(0xa79e91,boardForm),warm=new M(0xb7b0a4,boardForm),recess=new M(0x918d85,boardForm);
const sill=new M(0x837d73,exposedAggregate),light=new M(0xbeb6ab,exposedAggregate);
const plinth=new M(0x736f67,0.0214),lineJoint=new M(0x625f56,0.0214),ochre=new M(0x938473,0.0214);
const rain=new M(0x77705f,0.0216),bleed=new M(0x897f73,0.0216);
const glint=new M(0xc5c4bd,0.339),stand=new M(0x556371,0.267),blue=new M(0x394b61,0.235);
const latch=new M(0x71767a,0.343),dark=new M(0x31383e,0.267),steel=new M(0x7e7c76,0.32);
const grate=new M(0x353937,0.221),deckPaint=new M(0xa39b8e,0.0214);
const base=4.479,ceiling=9.227,back=0.953;
function drainMarks(x,z,length,wide){
  // Run-off starts under the cap joints and ends at unequal heights.
  // Slim long traces appear in the 2026 west elevation.
  for(const [k,t,v] of [[0,1,0.41],[-0.376,0.764,0.24],[0.391,0.269,0.31]]){
    const q=x+k*wide;
    const a=new V(q-v*wide,-0.042,z),b=new V(q+v*wide,-0.042,z);
    const u=new V(q+v*wide*0.41,-0.042,z-length*t*0.823),s=new V(q-v*wide*0.737,-0.042,z-length*t);
    quad(s,u,b,a,v===0.41?bleed:ochre);
  }
}
function concreteBeam(len,n,offset,stains){
  const pitch=len/n;
  B(0,-0.014,base,len,0.374,ceiling,warm);
  for(let i=0;i<n;i++){
    const x=pitch*i,b=x+pitch;
    const m=i===offset?concrete:warm;
    B(x+0.012,-0.032,base+0.109,b-0.012,0.089,ceiling-0.081,m);
    if(i){
      B(x-0.013,-0.028,base+0.126,x+0.012,0.008,ceiling-0.071,lineJoint);
      B(x-0.041,-0.084,ceiling-0.16,x+0.044,0.314,ceiling+0.022,frame);
    }
    for(const u of [x+0.257,b-0.262])for(const z of [base+0.422,base+2.326,ceiling-0.347])
      B(u-0.017,-0.043,z-0.017,u+0.017,-0.03,z+0.018,rain);
  }
  B(0,-0.057,base+0.063,len,0.517,base+0.12,light);
  B(0,-0.082,ceiling-0.093,len,0.547,ceiling+0.023,sill);
  B(0,-0.097,ceiling-0.013,len,0.513,spring-0.016,glint);
  B(0,-0.01,spring-0.039,len,0.526,spring+0.014,frame);
  for(const [x,t,v] of stains)drainMarks(x,ceiling-0.094,t,v);
}
function column(x,depth=back){
  // The knees project below the floor beam, clear of door paths.
  B(x-0.586,0.019,0.066,x+0.583,depth+0.227,base+0.117,concrete);
  B(x-0.606,-0.041,0.062,x+0.61,depth+0.151,0.432,sill);
  for(const u of [x-0.544,x+0.547])B(u-0.013,0.009,0.438,u+0.013,0.136,base,recess);
  B(x-0.571,0.008,2.353,x+0.581,0.093,2.372,rain);
  B(x-0.693,-0.003,base-0.28,x+0.693,depth+0.091,base,concrete);
}
function door(u,v,wid,z,double=false,paint=blue){
  const a=u-wid/2,b=u+wid/2;
  B(a-0.111,v-0.09,0.088,b+0.111,v+0.026,z+0.106,light);
  B(a-0.045,v-0.138,0.187,b+0.047,v-0.066,z+0.05,dark);
  const n=double?2:1;
  for(let i=0;i<n;i++){
    const x=a+i*wid/n,p=x+wid/n;
    B(x+0.011,v-0.15,0.219,p-0.009,v-0.124,z-0.011,paint);
    B(x+0.039,v-0.163,0.234,p-0.028,v-0.138,0.442,steel);
    const t=i?x+0.139:p-0.133;
    B(t-0.046,v-0.177,1.106,t+0.049,v-0.141,1.411,latch);
    line(t,v-0.166,1.181,t,v-0.236,1.181,0.033,iron,7);
    line(t,v-0.236,1.18,t+(i?1:-1)*0.159,v-0.236,1.18,0.024,glint,7);
    for(const q of [0.463,1.491,z-0.334]){
      const p=i?b:a;
      B(p-0.022,v-0.159,q,p+0.023,v-0.08,q+0.117,steel);
    }
  }
  B(a-0.183,v-0.625,0.096,b+0.185,v+0.107,0.207,light);
  B(a-0.206,v-0.331,z+0.23,b+0.214,v+0.027,z+0.302,steel);
  downlight(u,v-0.218,z+0.226,2.55,2.887);
  B(b+0.171,v-0.063,1.098,b+0.306,v+0.012,1.311,dark);
  B(b+0.183,v-0.072,1.139,b+0.292,v-0.052,1.254,steel);
}
function lowSlot(x,u,width,h){
  // A deep black mesh behind the silver louvers. A second angle on the
  // inside keeps the blades readable from the adjoining service lane.
  const z=1.789,b=x+width;
  B(x-0.097,u-0.126,z-0.067,b+0.085,u+0.016,z+h+0.111,frame);
  B(x,u-0.143,z,b,u-0.102,z+h,grate);
  const count=Math.floor(h/0.113);
  for(let j=0;j<count;j++){
    const p=z+j*h/count;
    const a=new V(x,u-0.193,p),dx=X.scale(width);
    face(a,dx,new V(0,0.068,0.071),steel);
    face(a,dx,Z.scale(0.017),glint);
  }
  for(const u0 of [x,x+width/2,b])B(u0-0.022,u-0.208,z,u0+0.027,u-0.138,z+h+0.019,steel);
}
function recessWall(a,b,v){
  B(a,v,0.043,b,v+0.329,base,recess);
  B(a,v-0.054,0.068,b,v+0.047,0.279,plinth);
  B(a,v-0.021,2.273,b,v+0.057,2.294,rain);
  B(a,v-0.096,base-0.213,b,v+0.092,base,lineJoint);
  for(let u=a+1.226;u<b-0.1;u+=1.233)
    B(u-0.008,v-0.009,0.282,u+0.008,v+0.034,base-0.178,bleed);
}
function west(){
  turn(0,d,3,()=>{
    concreteBeam(d,16,6,[[2.517,3.303,0.116],[4.899,1.071,0.097],[7.243,2.431,0.148],
      [12.132,1.296,0.095],[15.06,2.15,0.072],[15.384,1.877,0.062],[19.341,4.289,0.217],
      [24.072,2.917,0.271],[26.552,2.671,0.137],[26.714,1.644,0.076],[28.933,3.931,0.224],
      [31.329,2.317,0.071],[33.694,2.617,0.18],[34.137,2.127,0.111],[36.031,1.966,0.098]]);
    recessWall(0.601,d-0.59,back);
    for(const x of [1.087,9.71,19.238,28.79,37.328])column(x);
    for(const [a,b] of [[1.679,9.131],[10.292,18.649],[19.844,28.181],[29.391,36.759]]){
      B(a,0.165,3.432,b,back+0.2,base,concrete);
      B(a,0.197,3.41,b,0.864,3.467,sill);
      B(a,0.531,3.285,b,0.618,3.39,frame);
    }
    // The blue leaf appears near the left end of the southern recess.
    door(31.141,back,1.117,2.651);
    B(31.927,back-0.116,1.691,32.375,back+0.041,2.007,blue);
    sign('50',32.146,back-0.128,1.763,0.216,0.144,ivory);
    lowSlot(21.063,back,1.753,0.642);
    intake(6.297,back,2.097,0.984,0.394,grate);
    pipe(19.967,back,0.336,3.418,frame);
    B(30.375,-1.246,0.051,31.905,back-0.314,0.164,light);
  });
}
function south(){
  concreteBeam(w,10,2,[[2.448,1.867,0.077],[4.687,2.734,0.148],[9.199,1.866,0.173],
    [13.864,3.959,0.119],[14.088,2.776,0.063],[16.055,1.451,0.078],[18.416,2.674,0.113]]);
  recessWall(0.619,w-0.637,back);
  for(const u of [1.071,7.821,15.349,21.839])column(u);
  B(1.63,0.161,3.475,21.351,0.912,base,concrete);
  B(1.622,0.143,3.424,21.344,0.23,3.479,sill);
  for(const [x,t] of [[8.631,1.274],[10.241,1.279]])lowSlot(x,back,t,0.586);
  const a=17.182;
  B(a,back-0.094,0.321,a+2.853,back+0.048,2.432,concrete);
  for(const u of [a+0.046,a+2.806])B(u-0.039,back-0.117,0.339,u+0.039,back+0.016,2.411,recess);
  B(a+0.861,back-0.121,1.017,a+1.749,back-0.103,1.763,blue);
  B(a+0.907,back-0.129,1.557,a+1.395,back-0.119,1.607,glint);
  for(const z of [1.451,1.381,1.299])B(a+0.924,back-0.131,z,a+1.654,back-0.107,z+0.021,glint);
}
function east(){
  turn(w,0,1,()=>{
    concreteBeam(d,16,11,[[4.789,1.373,0.115],[9.718,2.076,0.093],[19.384,3.641,0.113],
      [21.677,2.391,0.117],[24.014,2.226,0.148],[31.259,2.117,0.091],[36.187,1.418,0.067]]);
    recessWall(0.594,d-0.597,0.703);
    for(const x of [1.087,9.71,19.238,28.79,37.328])column(x,0.701);
    door(26.316,0.703,2.247,2.963,true,stand);
    door(34.503,0.703,1.151,2.658);
    lowSlot(10.931,0.703,3.289,1.809);
    lowSlot(14.661,0.703,3.291,1.806);
    B(2.176,0.51,0.158,8.571,0.834,4.154,dark);
    for(let j=0;j<28;j++){
      const z=0.207+j*0.138;
      B(2.403,0.426,z,8.328,0.521,z+0.123,j%2?steel:latch);
      B(2.398,0.398,z+0.098,8.333,0.452,z+0.125,steel);
    }
    for(const x of [2.276,8.455])B(x-0.113,0.272,0.087,x+0.117,0.61,4.168,frame);
    B(2.186,0.066,4.14,8.621,0.549,4.361,steel);
    downlight(5.306,0.186,4.141,3.479,2.451);
    pipe(20.367,0.699,0.192,base-0.124,zinc);
    for(const x of [21.246,22.073,22.904]){
      B(x-0.361,0.404,0.501,x+0.359,0.711,2.019,frame);
      B(x-0.327,0.382,0.547,x+0.32,0.399,1.989,steel);
      B(x+0.191,0.344,1.172,x+0.251,0.411,1.416,latch);
      line(x,0.486,2.012,x,0.486,4.391,0.034,glint,5);
    }
  });
}
function north(){
  turn(w,d,2,()=>{
    concreteBeam(w,10,6,[[2.328,2.781,0.082],[4.617,2.651,0.078],[11.534,1.972,0.149],
      [13.848,2.094,0.207],[18.371,2.963,0.095]]);
    recessWall(0.593,w-0.602,back);
    for(const u of [1.071,7.821,15.349,21.839])column(u);
    for(const x of [2.272,4.751,8.756,11.666])lowSlot(x,back,2.107,1.416);
    B(1.553,0.246,3.563,21.351,back+0.141,base,warm);
    pipe(16.297,back,0.271,3.479,steel);
    B(18.571,back-0.108,0.262,20.819,back+0.051,2.279,concrete);
    intake(19.73,back-0.111,1.473,1.181,0.51,dark);
  });
}

function roundCorners() {
  // Four quarter-turns return the open sections around the cast edge.
  // Keep the slits aligned with the repeated high resolution blades.
  const s=(top-spring)/steps;
  for(const [x,y,start] of [[r,r,Math.PI],[w-r,r,1.5*Math.PI],[w-r,d-r,0],[r,d-r,Math.PI/2]]){
    const p=(t,R,z)=>new V(x+Math.cos(t)*R,y+Math.sin(t)*R,z);
    B(x-0.071,y-0.073,spring-0.069,x+0.067,y+0.074,top,frame);
    for(let i=0;i<5;i++){
      const a=start+i*Math.PI/10,b=start+(i+1)*Math.PI/10;
      for(let j=0;j<steps;++j){
        const z=spring+(j+0.187)*s,h=spring+(j+0.931)*s;
        const l=p(a,r-0.002,z),u=p(b,r-0.002,z),c=p(b,r-0.156,h),d=p(a,r-0.156,h);
        const lower=Z.scale(-0.026);
        quad(l,u,c,d,shallow);
        quad(l.add(lower),u.add(lower),u,l,edge);
        quad(d.add(lower),c.add(lower),u.add(lower),l.add(lower),shade);
        const v=Z.scale(-s*0.559);
        quad(d.add(v),c.add(v),c,d,shade);
        quad(d,c,c.add(v),d.add(v),frame);
      }
      quad(p(a,r-0.068,top-0.058),p(b,r-0.068,top-0.058),p(b,r-0.068,top+0.012),p(a,r-0.068,top+0.012),edge);
      quad(p(a,r-0.068,top+0.012),p(b,r-0.068,top+0.012),p(b,0.041,top+0.012),p(a,0.041,top+0.012),gold);
    }
  }
}
function basePlate() {
  B(0.046,0.052,0.009,w-0.041,d-0.062,0.151,sill);
  for(const x of [0,w-0.718])for(const y of [0,d-0.912])
    B(x,y,0.067,x+0.718,y+0.912,base,concrete);
  B(0.017,0.027,base-0.028,w-0.015,d-0.022,ceiling-0.011,concrete);
  B(0.044,0.053,ceiling-0.027,w-0.042,d-0.041,9.38,deckPaint);
  for(const y of [4.773,9.541,14.326,19.195,23.976,28.718,33.543])
    face(new V(0.41,y,9.388),X.scale(w-0.821),Y.scale(0.035),rain);
  for(const x of [0.657,4.479,18.908,w-0.665])
    face(new V(x,0.416,9.389),X.scale(0.041),Y.scale(d-0.837),rain);
  for(const x of [1.213,w-1.256])for(const y of [1.263,17.207,d-1.197]){
    B(x-0.162,y-0.158,9.378,x+0.162,y+0.158,9.414,dark);
    for(let i=-2;i<=2;i++)B(x-0.153,y+i*0.061-0.013,9.405,x+0.153,y+i*0.061+0.012,9.446,steel);
  }
  roundCorners();
}
export function sussexCondenser(){
  group('西北冷站与苏塞克斯巷 · Northwest Chiller Plant on Sussex Avenue');
  turn(plantX,plantY,0,()=>{
    basePlate();
    west(); south(); north(); east();
  });
  drive(177.758,410.423,180.571,411.966,0.144,1);
  drive(180.119,404.224,181.667,410.438,0.117,3);
  drive(180.087,411.945,181.663,426.363,0.117,3);
  drive(204.216,428.879,206.065,431.498,0.161,1);
  drive(204.248,437.606,206.065,439.136,0.161,1);
  drive(204.316,406.194,205.911,412.339,0.158,2);
  group('西北冷站塔架和检修层 · Northwest Chiller Plant towers and access platforms');
  chillerDeck();
}
