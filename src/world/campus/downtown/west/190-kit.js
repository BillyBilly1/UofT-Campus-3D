// Red and buff brick, bronze and oxidised teal mullions from the
// 2024 Allied view south across 190 and the John oblique (loft180-3).
// The metal frames are facade geometry, not painted lines on the panes.
import {B,v,M,group,place,panel,span,quad,rod,rodZ,div,beam,pi,alloy,frame} from './craft.js';
import {aptOrigin,aptAxis,aptSill,aptHead,aptFloor} from './190-plan.js';
export const brick=new M(0xab6854,.0215),row=new M(0xa25e47,.0215),
 yellow=new M(0xc1a186,.0215),trim=new M(0x884931,.0215),warm=new M(0xc6845e,.0215),
 joint=new M(0x7e6253,.0212),cut=new M(0x995640,.0212),stretcher=new M(0xb46e56,.0212),
 pale=new M(0xc2b5a7,.0214),dull=new M(0x898580,.0214),tower=new M(0x796f66,.0214);
export const metal=new M(0x477374,.54),high=new M(0x688884,.53),low=new M(0x355354,.43),
 dark=new M(0x253637,.42),verdigris=new M(0x67928f,.497),flashing=new M(0x648580,.41);
export const black=new M(0x2b2828,.37),gun=new M(0x4d4741,.43),wood=new M(0xaa7b56,.0218),
 oldWood=new M(0x845b44,.0218),ceil=new M(0xbeb5a1,.0212),led=new M(0xffeaca,1.67),
 bright=new M(0xf4e8d4,.38),cream=new M(0xe5dcc7,.0213),iron=new M(0x464443,.48);
export const panes=[0x92a5a5,0x93a2af,0x79989b,0x849c9d,0x90a8b0].map(color=>new M(color,-7.361));
export const net=new M(0x9dada9,-8.36),lobby=new M(0x819f9c,-8.322);
const undrawn=new M(0x3e3332,.37921),warmRoom=new M(0xab9274,.37923);
const curtains=[0xc6baaa,0xcfcdc1,0x8d8b88,0xc7bba7,0xad9d93].map(col=>new M(col,.0212));
const yellowRow=[0xb49c87,0xd1b7a2,0xac896d,0xd4b798,0xc7a58b,0x9b755a].map(col=>new M(col,.0212));
const clay=[0xb26e54,0xa75d48,0xb97764,0xa26047,0xae6d57,0x975641,0xb16e52].map(col=>new M(col,.0212));
export function aptGroup(title,draw){
  group('190 John · '+title);place(v(...aptOrigin),v(...aptAxis),draw);
}
export function pier(a,b,z,h,m=brick,t=0,d=.264){
  if(b-a<.002||h-z<.002)return;
  // Adjacent storeys meet along floor plates. Keep the window reveals,
  // omit the pair of opposite horizontal skins at a shared floor line.
  if(!aptFloor.includes(h)&&!aptFloor.includes(z))return B(a,t,z,b,t+d,h,m);
  const p=v(a,t,z),q=v(b,t,z),r=v(b,t+d,z),s=v(a,t+d,z);
  const i=v(a,t,h),j=v(b,t,h),k=v(b,t+d,h),l=v(a,t+d,h);
  quad(p,q,j,i,m);quad(q,r,k,j,m);quad(r,s,l,k,m);quad(s,p,i,l,m);
  if(!aptFloor.includes(h))quad(i,j,k,l,m);
  if(!aptFloor.includes(z))quad(s,r,q,p,m);
}
export function soldiers(a,b,z,h,y=0,m=clay){
  if(b<=a||h<=z)return;
  B(a,y+.003,z,b,y+.118,h,joint);
  const n=Math.max(1,Math.round((b-a)/.074));
  for(let i=0;i<n;i++){
    const l=div(i,n,a,b),r=div(i+1,n,a,b);
    panel(l+.0026,r-.0026,y-.021,z+.003,h-.006,m[(i*5+(i>>1))%m.length]);
    if(i%3===1)panel(l+.005,r-.009,y-.022,z+.01,z+.015,m[(i*9+1)%m.length]);
  }
  B(a,y-.018,z-.006,b,y+.127,z+.003,cut);
}
export function brickCourse(a,b,z,h,m=yellowRow,y=0){
  const n=Math.max(1,Math.round((h-z)/.071)),pitch=.213;
  for(let i=0;i<n;i++){
    const H=div(i,n,z,h),hi=div(i+1,n,z,h);
    let j=0;
    for(let x=a-(i%2)*pitch*.5;x<b;x+=pitch){
      const l=Math.max(a,x),r=Math.min(b,x+pitch);
      if(r-l>.012)panel(l+.003,r-.003,y-.006-.002*((i+j)%3),H+.004,hi-.003,m[(i*3+j*5+(i%2)*2)%m.length]);
      j++;
    }
  }
}
export function steppedArch(x,z,r=.76,h=.23,y=-.041){
  // The red band follows a semicircular relieving arch in a blind buff
  // panel. The upper window sash itself has a straight lintel.
  const n=27;
  for(let i=0;i<n;i++){
    const a=pi*(i+.018)/n,b=pi*(i+.962)/n;
    const p=(q,d,t)=>v(x+Math.cos(q)*d,t,z+Math.sin(q)*d);
    const A=p(a,r,y),B=p(b,r,y),C=p(b,r+h,y),D=p(a,r+h,y);
    quad(A,D,C,B,clay[(i*3)%7]);
    quad(B,p(b,r,.008),p(a,r,.008),A,cut);
    quad(C,p(b,r+h,.008),p(a,r+h,.008),D,stretcher);
  }
}
export function butt(l,r,z,h,k=0){
  pier(l,r,z,h,yellow,-.015);
  brickCourse(l,r,z,h,yellowRow,-.016);
}
function veil(a,b,x,z,h,m,folds){
  if(b-a<.089)return;
  const dx=(b-a)/folds;
  for(let i=0;i<folds;i++){
    const f=i%2?.043:0;
    quad(v(a+i*dx,x+f,z),v(a+(i+1)*dx,x+.043-f,z),v(a+(i+1)*dx,x+.043-f,h),v(a+i*dx,x+f,h),m);
  }
}
function room(a,b,z,h,id,k,p){
  const glass=panes[(id+k)%5],warm=(k*53+id*41)%19<6;
  const d=1.15+.071*((id*11+k*5)%6),m=warm?warmRoom:undrawn;
  panel(a,b,d,z-.15,h+.091,m);
  B(a-.007,p+.031,z-.119,a+.02,d+.013,h+.096,m);
  B(b-.023,p+.028,z-.117,b+.012,d+.017,h+.093,m);
  B(a,p+.087,z-.071,b,d+.14,z+.009,tower);
  B(a,p+.073,h-.004,b,d+.073,h+.061,ceil);
  if(warm) {
    const x=(a+b)*.5;
    B(x-.267,p+.536,h-.084,x+.256,p+.662,h-.028,led);
  }
  const ix=5*id+3*k;
  if(k===0&&id===15){
    B(a+.123,d-.42,z+.007,b-.391,d-.073,z+.668,wood);
    B(a+.099,d-.431,z+.667,b-.378,d-.056,z+.705,pale);
    for(let j=0;j<3;j++){
      const u=a+.158+j*(b-a-.589)/3;
      B(u,d-.438,z+.132,u+(b-a-.626)/3,d-.409,z+.638,oldWood);
      B(u+.045,d-.466,z+.483,u+.069,d-.42,z+.591,gun);
    }
    const s=a+.574;
    rodZ(s,d-.252,z+.7,z+.908,.111,cream,9,.081);
    for(let j=0;j<7;j++)rod(v(s,d-.252,z+.881),v(s+Math.sin(1.79*j)*.207,d-.255+.114*Math.cos(1.79*j),z+1.173-.022*j),.018,low,5,.005);
  }else if(k===0&&id===10){
    B(a+.267,d-.457,z,b-.186,d-.112,z+.24,wood);
    B(a+.269,d-.469,z+.215,b-.189,d-.101,z+.39,cream);
    B(a+.266,d-.201,z+.343,b-.185,d-.091,z+.618,pale);
    B(b-.549,d-.41,z+.373,b-.219,d-.19,z+.541,high);
  }else if(ix%6<3&&b-a>1.483){
    const x0=a+.193,x1=Math.min(b-.187,a+1.071);
    B(x0,d-.381,z,x1,d-.072,z+.467,oldWood);
    B(x0-.016,d-.408,z+.459,x1+.013,d-.06,z+.494,pale);
    if(ix%2===0){
      rodZ(x0+.241,d-.244,z+.482,z+.876,.018,gun);
      rodZ(x0+.241,d-.244,z+.731,z+.972,.112,warm?led:cream,8,.078);
    }
  }
  const m0=curtains[(id+k*7)%5];
  const left=[.04,.174,.382,.491,.292,.154,.451,.138,.019,.359,.207][ix%11];
  const right=[.121,.413,.198,.247,.059,.473,.374,.168,.301][ix%9];
  const end=b-a,rise=.208+(h-z-.208)*[.41,.993,.246,.99,.972,.93,.382,.991][ix%8];
  const q=p+.251+(ix%3)*.068;
  if(k===0&&id%4===0){
    for(let i=0;i<15;i++)panel(a+.024,b-.024,q+(i%2)*.003,h-div(i+1,15,0,rise)+.008,h-div(i,15,0,rise),m0);
  }else{
    veil(a+.027,a+left*end,q,h-rise,h,m0,Math.max(3,Math.floor(left*end*7)));
    veil(b-right*end,b-.023,q+.051,z+.016,h,m0,Math.max(3,Math.floor(right*end*7)));
  }
  return glass;
}
export function ribbon(a,b,k,units,id,deep=.096,post=0,fix=0,topSkin=true){
  // Horizontally grouped sash units. Each T has a transom, fixed pane
  // above, left/right sliding rails and a recessed insect screen below.
  const z=aptSill[k]+fix,h=aptHead[k]+fix,y=deep;
  const upper=h-(k===0?.52:.564);
  const inner=room(a,b,z,h,id,k,y);
  frame(a,b,y-.025,z,h,.044,.137,dark);
  B(a-.021,-.047,z-.069,b+.022,y+.154,z+.02,low);
  B(a-.017,-.052,z-.013,b+.013,.01,z+.028,high);
  B(a-.007,.018,h-.037,b+.003,y+.103,h+.019,dark);
  const nm=units.length,usable=b-a-.088-post;
  let from=a+.044;
  for(let j=0;j<nm;j++){
    const u=units[j],to=from+usable*u;
    const fixed=(id+j*7+3*k)%13===3;
    const open=k>0&&(id+9*j+2*k)%17===0;
    const left=from+.017,right=to-.017;
    const mid=(from+to)/2+((j+k)%2?.019:-.016);
    if(j)B(from-.028,y-.019,z+.021,from+.024,y+.104,h-.033,metal);
    panel(from,to,y+.041,upper,h-.013,inner);
    B(from-.008,y-.009,upper-.025,to+.003,y+.108,upper+.026,metal);
    panel(from+.017,to-.016,y-.012,upper+.011,upper+.023,high);
    if(!fixed){
      panel(left,mid,y+.038,z+.02,upper-.011,open?net:panes[(k+j+id)%5]);
      const off=open?(to-mid)*.38:0;
      panel(mid-off,right-off,y+.076,z+.026,upper-.017,panes[(k+j+id+1)%5]);
      B(mid-.014,y+.001,z+.026,mid+.017,y+.052,upper-.009,metal);
      B(mid-off-.023,y+.061,z+.036,mid-off+.017,y+.098,upper-.005,metal);
      B(to-.058-off,y+.026,z+.039,to-.022-off,y+.108,upper-.008,high);
      B(left,y+.004,z+.023,right,y+.106,z+.067,metal);
    }else panel(left,right,y+.06,z+.028,upper,inner);
    if(j===Math.floor(nm/2)-1&&post){
      B(to-.014,y-.008,z+.025,to+post+.019,y+.124,h-.027,metal);
      panel(to+.019,to+post-.024,y-.013,z+.071,h-.073,high);
      from=to+post;
    }else from=to;
  }
  if(topSkin){
    soldiers(a-.056,b+.038,h+.008,h+.172,.003);
    B(a-.019,-.027,h+.004,b+.029,.147,h+.022,dark);
  }
}
export function rail(a,b,z,h=1.069,n=0,m=dark){
  span(a,b,w=>{
    const k=n||Math.max(1,Math.round(w/1.297));
    for(const y of [z+.101,z+h-.029])B(-.012,-.029,y-.02,w+.01,.027,y+.017,m);
    for(let i=0;i<=k;i++){
      const x=div(i,k,0,w);
      B(x-.021,-.023,z-.029,x+.021,.021,z+h,m);
      B(x-.057,-.047,z-.019,x+.056,.043,z+.026,gun);
    }
    const step=w/Math.max(2,Math.ceil(w/.121));
    for(let x=step;x<w-.033;x+=step)B(x-.009,-.009,z+.108,x+.009,.009,z+h-.022,m);
  });
}
export function lamp(x,y,z){
  B(x-.203,y-.103,z-.059,x+.201,y+.102,z+.005,gun);
  B(x-.178,y-.086,z-.079,x+.176,y+.08,z-.056,led);
}
