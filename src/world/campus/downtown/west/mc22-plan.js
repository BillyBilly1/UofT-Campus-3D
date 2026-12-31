// 22 McCaul. The ground floor is recessed behind the measured eaves
// and has a drive to the garage and three stepped courts. East is -t.
import {mc22Cut} from './mc22-cut.js';
const n=Math.hypot(1,.0088);
export const mc22Origin=[693.51,-1361.55],mc22Axis=[-.0088/n,1/n];
const [x0,y0]=mc22Origin,[a,b]=mc22Axis;
export const apt22Point=(u,t)=>[x0+a*u-b*t,y0+b*u+a*t];
export const apt22Local=(x,y)=>[a*(x-x0)+b*(y-y0),a*(y-y0)-b*(x-x0)];
const floor=p=>p.map(q=>apt22Point(...q));
const box=(l,t,r,d)=>floor([[l,t],[r,t],[r,d],[l,d]]);
// Offsets based on 2023 ALS, relative level difference between the two
// east faces 1.44m and east bay windows a further .63-.72m beyond them.
export const eastUpper=[[-.411,-.071],[3.206,-.078],[3.936,-.752],[8.748,-.745],[9.587,-.097],
 [16.804,-.087],[17.57,-.755],[21.635,-.737],[22.486,-.103],
 [29.424,-.102],[30.274,-.762],[34.347,-.716],[35.161,-.094],
 [38.951,-.095],[39.641,-.749],[43.22,-.738],[44.082,-.048],[48.029,-.047]];
export const eastLower=[[25.862,-1.581],[29.422,-1.579],[30.296,-2.211],[34.368,-2.192],[35.163,-1.58],
 [38.949,-1.58],[39.654,-2.154],[43.261,-2.132],[44.084,-1.534],[53.651,-1.534],
 [54.242,-2.131],[56.889,-2.129]];
export const highReturn=[[48.029,9.063],[38.933,9.063],[39.014,18.949],[32.822,18.992],
 [32.809,20.079],[25.973,20.09],[25.953,19.023],[6.509,19.072],[6.511,10.653],[-.411,10.867]];
export const northReturn=[[57.641,-1.391],[57.633,.744],[56.927,1.469],[56.922,9.742],
 [57.661,10.342],[57.655,14.793],[56.921,15.333],[56.93,21.794],[57.731,22.531],[57.727,24.74],
 [56.937,25.391],[56.937,31.161],[42.866,31.188],[42.825,21.93],[47.978,21.983],[47.977,9.063]];
export const towerReturn=[[38.933,9.063],[48.029,9.063],[47.978,21.983],[43.112,21.938],[43.11,18.961],[39.014,18.949]];
export const tallRoof=[...eastUpper,...highReturn];
export const wingRoof=[...eastLower,...northReturn,[47.952,-.1],[44.082,-.062],[43.246,-.749],[39.617,-.755],
 [38.923,-.109],[35.185,-.098],[34.37,-.725],[30.28,-.75],[29.424,-.088],[25.862,-.099]];
export const mc22Caps=[floor(tallRoof),floor(wingRoof),floor(towerReturn)];
export const court22=[
 // l, r, platform depth, door recess, stair limits, foot, tread, rise and count
 {l:-.352,r:6.734,t:-4.068,d:.909,a:-.069,b:1.838,toe:-4.717,p:.243,h:.166,n:6},
 {l:13.256,r:25.824,t:-4.021,d:.865,a:18.733,b:21.092,toe:-4.694,p:.284,h:.144,n:5},
 {l:25.864,r:38.971,t:-4.109,d:-.652,a:31.392,b:33.691,toe:-4.479,p:.291,h:.161,n:3},
 {l:38.975,r:45.931,t:-4.128,d:-.633,a:39.044,b:40.599,toe:-4.51,p:.297,h:.129,n:2}
];
export const level22=s=>.215+s.h*s.n;
export const columns22=[[6.604,.081,.438,.694],[13.178,.051,.411,.663],[19.558,.179,.409,.587],[25.828,.232,.522,.738],
 [32.371,-1.199,.478,.66],[38.99,-1.25,.438,.669],[45.594,-1.284,.462,.689]];
// u19.5 and u32.4 are direct approaches. There is no measured post at
// the head of either stair. Two direct returns support 13.18 and 25.83.
export const livingColumns=columns22.filter((_,i)=>i!==2&&i!==4);
export const mc22Walls=[
 floor([[-.389,.903],[25.854,.887],[25.854,-.652],[56.846,-.653],
   [56.872,30.995],[42.978,31.001],[42.934,21.841],[43.169,21.843],[43.158,18.873],
   [32.753,18.89],[32.736,20.022],[26.078,20.018],[26.052,18.939],[6.572,19.021],
   [6.58,10.519],[-.383,10.806]]),
 box(.088,-3.071,1.556,-2.941),
 // Portal just behind the gate curtain, and the thin sides of the drive.
 box(6.826,.754,13.09,.94),box(6.651,-4.141,6.98,.925),box(13.009,-4.103,13.354,.912),
 box(45.926,-3.908,46.014,-.604),
 box(6.629,-4.231,6.947,-4.074),box(13.064,-4.231,13.387,-4.061),
 box(42.996,18.739,43.177,21.955),box(56.84,-.521,56.914,30.967),
 ...court22.slice(1).map(s=>box((s.a+s.b)*.5-.177,s.d-.111,(s.a+s.b)*.5+.172,s.d+.061)),
 ...livingColumns.map(([x,y,w,h])=>box(x-w*.5-.012,y-h*.5-.009,x+w*.5+.012,y+h*.5+.013))
];
for(const s of court22){
  const {a,b,t,l,r,toe,p,n,d}=s;
  if(a-l>.119)mc22Walls.push(box(l,t-.095,a+.046,t+.113));
  if(r-b>.119)mc22Walls.push(box(b-.072,t-.091,r,t+.139));
  for(const x of [a,b])mc22Walls.push(box(x-.047,toe+.001,x+.047,toe+n*p+.13));
  for(const x of [l,r])mc22Walls.push(box(x-.078,t-.089,x+.058,d));
  // A low return of red masonry and planting at the edge of each bay.
  if(r-b>3)mc22Walls.push(box(b+.014,t+.058,r-.026,t+.758));
}
const [x1,y1,x2,y2]=mc22Cut;
export const drive22=(x,y)=>{
  const t=apt22Local(x,y)[1];
  // 22 McCaul drive. Surface is measured only to the jamb. The
  // last 0.5m continues the same fall to the closed door.
  return .215-Math.max(0,Math.min(2.584,t+4.584))*.0335-Math.max(0,t+2)*.0618;
};
export function grade22(x,y){
  if(x<691.97||x>698.825||y< -1362.23||y> -1314.799)return;
  const [u,t]=apt22Local(x,y);
  if(u>6.745&&u<13.221&&t>=-4.58&&t<1.242)return drive22(x,y);
  for(const s of court22){
    if(u<s.l-.002||u>s.r+.002||t>s.d+.031)continue;
    if(u>=s.a&&u<=s.b&&t>s.toe-.512&&t<=s.toe)return .215;
    if(u>=s.a&&u<=s.b&&t>s.toe)return .215+s.h*Math.min(s.n,1+Math.floor((t-s.toe+.002)/s.p));
    if(t>=s.t)return level22(s);
  }
  if(x>=x1&&x<=x2&&y>=y1&&y<=y2)return drive22(x,y);
}
