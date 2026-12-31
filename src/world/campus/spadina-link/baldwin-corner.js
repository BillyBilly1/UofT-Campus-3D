// 368–370 Spadina. The 2026 block survey shows the paired arches
// bricked in, a white fascia and posters. The older lease does not
// establish a current tenant. Retain the surveyed recesses, mechanisms,
// glass and chambers. The clipped paper layers carry no invented copy.
import {B,v,quad,tri,panel,wall,paint,stone,iron,cream,satin,ellipse} from './detail.js';

function flyer(a,b,y,z,t,variant){
  const palette=[paint.indigo,paint.maroon,paint.scarlet,paint.aqua,paint.black,paint.rose,paint.gold];
  const m=palette[variant%palette.length],f=palette[(variant+4)%palette.length];
  const h=t-z,w=b-a,x=(a+b)/2;
  const corner=b-w*.17;
  panel(a,b,y,z+h*.098,t,cream);
  panel(a,corner,y,z,z+h*.098,cream);
  tri(v(corner,y,z),v(b,y,z+h*.098),v(corner,y,z+h*.098),cream);
  tri(v(corner,y-.0006,z),v(corner,y-.0006,z+h*.098),v(b,y-.012,z+h*.098),stone);
  panel(a+.019,b-.019,y-.001,z+.119*h,t-.021,m);
  if(variant%3===0){
    ellipse(x,y-.003,z+.537*h,w*.7,h*.49,cream,13);
    ellipse(x-.065*w,y-.005,z+.462*h,w*.482,h*.327,f,12);
  }else if(variant%3===1){
    for(let k=0;k<4;k++){
      const p=a+(.11+.195*k)*w;
      panel(p,p+.151*w,y-.004,z+h*.279,t-h*(.186+.093*((variant+k)%4)),k%2?f:cream);
    }
  }else{
    quad(v(a+.093*w,y-.003,z+.161*h),v(b-.081*w,y-.003,z+.327*h),
      v(b-.081*w,y-.003,z+.752*h),v(a+.093*w,y-.003,z+.471*h),f);
    ellipse(x+w*.166,y-.006,z+.676*h,.271*w,.161*h,cream,11);
  }
  for(const k of [0,1,2])
    panel(a+.093*w,b-w*(k===2?.338:.097),y-.007,t-(.089+.038*k)*h,t-(.067+.038*k)*h,cream);
}
function boardedPane(a,b,y,seed){
  const n=Math.round((b-a)/.606), pitch=(b-a)/n;
  B(a,y,.363,b,y+.035,2.401,paint.white);
  for(let j=0;j<n;j++){
    const x=a+pitch*j,m=seed+3*j;
    const top=2.201+.047*(m%3),low=.532+.059*(m%5);
    if(j)panel(x-.006,x+.005,y-.001,.378,2.396,satin);
    if(m%4===0){
      flyer(x+.022,x+pitch-.029,y-.003,low,top,m);
    }else{
      flyer(x+.012,x+pitch-.026,y-.003,low,1.371+.061*(j%2),m);
      flyer(x+.043,x+pitch-.018,y-.009,1.305+.064*(j%2),top,m+1);
      if(m%3===1)flyer(x+.026,x+.59*pitch,y-.021,low-.041,low+.531,m+4);
    }
    for(const z of [.404,2.341])ellipse(x+.043,y-.004,z,.019,.019,iron,6);
  }
}
export function postedFront(q,h,t){
  const a=q.start,b=q.end;
  for(const c of q.cells){
    if(c.depth){
      // Paper on the inside of the recessed, closed leaf. Re-use
      // the door's original depth rather than spanning the threshold.
      const y=c.depth+.044;
      B(c.a+.097,y,.387,c.b-.097,y+.029,2.291,paint.ivory);
      flyer(c.a+.177,c.b-.203,y-.009,.568,1.259,2);
      flyer(c.a+.128,c.b-.201,y-.016,1.218,2.114,5);
    }else boardedPane(c.a+.027,c.b-.024,.044,(q.no==='368'?3:8)+(c===q.cells[0]?1:0));
  }
  if(q.no==='372'){
    // Only the face of the lowered pink display is known. The city
    // roof envelope and Baldwin side glazing are independent.
    const z=t-.362;
    B(a,-.067,h-.161,b,.088,z,paint.rose);
    B(a,.002,z,b,.198,t,stone);
    B(a,-.079,z-.047,b,.094,z+.011,iron);
    B(b-.317,-.085,h-.146,b-.043,.054,z-.047,paint.indigo);
    for(let i=0;i<3;i++){
      const l=a+.085+i*.311;
      panel(l,l+.256,-.073,h-.048,z-.163,paint.white);
      ellipse(l+.13,-.078,h+.19,.175,.244,paint.rose,12);
    }
    for(const c of q.cells)if(!c.depth){
      const y=.008;
      B(c.a+.047,y,1.189,c.b-.048,y+.024,2.293,paint.rose);
      ellipse(c.a+.635,y-.005,1.743,.786,.818,paint.white,17);
      for(let j=0;j<5;j++)panel(c.a+1.16,c.b-.214-j*.066,y-.006,1.981-.121*j,2.018-.121*j,j?paint.white:paint.wine);
    }
    return;
  }
  B(a,-.142,h-.093,b,.023,t,paint.white);
  for(const z of [h-.096,t-.064])B(a,-.176,z,b,.031,z+.051,satin);
  for(let j=1;j<5;j++){
    const x=a+j*(b-a)/5;
    panel(x-.004,x+.005,-.146,h-.036,t-.082,stone);
  }
  for(const x of [a+.108,b-.11]){
    B(x-.093,-.052,.422,x+.093,.089,h,paint.white);
    for(const z of [.74,2.173])ellipse(x,-.054,z,.027,.027,satin,6);
  }
}
export function brickedArches(q,b,t){
  const {start:l,end:r}=q;
  panel(l,r,0,b,t,wall.red);
  for(const k of [.261,.738]){
    const x=l+(r-l)*k,s=b+.336,z=t-1.164;
    const at=(i,depth,extra=0)=>{
      const angle=i*Math.PI/21;
      return v(x+(.704+extra)*Math.cos(angle),depth,z+(.704+extra)*Math.sin(angle));
    };
    B(x-.873,-.128,s-.121,x+.873,.077,s,stone);
    for(const sign of [-1,1])B(x+sign*.776-.083,-.071,s,x+sign*.776+.082,.009,z,wall.ox);
    panel(x-.704,x+.704,-.01,s,z,wall.brown);
    for(let i=0;i<21;i++){
      tri(v(x,-.01,z),at(i,-.01),at(i+1,-.01),wall.brown);
      const m=i%3?wall.ox:wall.rust;
      quad(at(i,-.083),at(i,-.083,.17),at(i+1,-.083,.17),at(i+1,-.083),m);
      quad(at(i,-.01),at(i,-.083),at(i+1,-.083),at(i+1,-.01),wall.clay);
      quad(at(i,-.083,.17),at(i,0,.17),at(i+1,0,.17),at(i+1,-.083,.17),m);
    }
    // Running bonds of the infill clipped to the intrados.
    for(let i=1;s+.097*i<z+.692;i++){
      const h=s+.097*i,dx=Math.sqrt(.704**2-Math.max(0,h-z)**2);
      panel(x-dx,x+dx,-.012,h-.006,h,wall.grey);
      for(let u=x-.696+.119*(i%2);u<x+dx;u+=.242)
        if(u>x-dx)panel(u-.004,u+.004,-.013,h-.096,h-.007,wall.grey);
    }
  }
  B(l,-.113,t-.163,r,.061,t-.083,wall.ox);
  B(l,-.152,t-.088,r,.08,t,stone);
}
