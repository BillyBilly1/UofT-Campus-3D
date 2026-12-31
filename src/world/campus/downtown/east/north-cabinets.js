// Small fixtures for the north leased units. The leasing plans identify
// occupants and lengths. Product assortments and partitions are illustrative
// wherever there is no dated close-up. No people, ads or imported store art.
import {
  M,span,type,bay,tube,pole,quad,tri,TAU,group,between,
  steel,brass,aluminium,white,gasket,led,nickel,teak,elm,grout
}from './construction.js';
export {M,span,type,bay,tube,pole,quad,tri,TAU,group,between,steel,brass,aluminium,white,gasket,led,nickel,teak,elm,grout};
export const vellum=new M(0xd9cdb3,.0215),cream=new M(0xece0ce,.0217),
  butter=new M(0xffd498,1.254),opal=new M(0xfff4d4,1.089),
  gold=new M(0xb88c51,.493),rose=new M(0xe4a3a0,.429),
  iron=new M(0x383939,.372),blue=new M(0x29425b,.381),coal=new M(0x26282c,.0216),
  oxblood=new M(0x63232e,.453),indigo=new M(0x416080,.438),
  blonde=new M(0xc89a61,.0218),pine=new M(0x345549,.476),
  fog=new M(0xb1b9b6,.462),rouge=new M(0xba4042,.468),
  frontLight=new M(0xc4c6c7,-8.169),caseGlass=new M(0xa8b9b5,-8.452);

export function label(f,text,x,t,z,w,h,m=opal,font=1,depth=.041,edge=steel,slant=0,space=0){
  const a=f.p(0,0,0),b=f.p(f.n,0,0);
  span([a.x,a.y],[b.x,b.y],()=>type(text,x,t,z,w,h,m,font,depth,edge,slant,space));
}
export function light(f,x,t,z,r,m=opal){
  const p=f.p(x,t,z);
  pole(p.x,p.y,z-.021,z+.041,r+.024,iron,10);
  pole(p.x,p.y,z-.035,z-.015,r,m,10);
}
// Storefront chord from the shopper's left to their right. Indexing follows
// the source unit list. Frontage setbacks are separate from wall setbacks.
export function split(a,b,widths){
  let t=0,total=widths.reduce((x,y)=>x+y,0);
  return widths.map(w=>{
    const l=between(a,b,t/total);
    t+=w;
    return bay(between(a,b,t/total),l);
  });
}
export function shell(f,z,h,d,back,wall,floor,ceiling=cream){
  const n=f.n;
  f.box(0,.045,z+.002,n,d-.015,z+.023,floor);
  f.front(.001,n-.001,d-.018,z-.006,h+.016,back);
  f.jamb(0,.003,d,z-.018,h+.014,wall);
  f.jamb(n,d,.002,z-.018,h+.014,wall);
  f.bed(0,n,d-.007,.016,h-.051,ceiling);
  f.box(.079,d-.128,z+.006,n-.087,d-.013,z+.129,wall);
}
export function entry(f,z,h,c,width,t,frame,material=frontLight){
  const l=c-width*.5,r=c+width*.5,W=.035;
  f.box(l-W,t-.042,z-.007,l+W,t+.127,h,frame);
  f.box(r-W,t-.042,z-.007,r+W,t+.127,h,frame);
  for(const [a,b]of [[l,c],[c,r]]){
    f.front(a+.021,b-.019,t+.015,z+.071,h-.017,material);
    f.box(a+.018,t-.022,z+.014,b-.016,t+.065,z+.104,frame);
    f.box(a+.006,t-.026,h-.122,b-.012,t+.069,h-.009,frame);
  }
  f.box(c-.025,t-.032,z+.021,c+.026,t+.047,h-.002,frame);
  for(const k of [-1,1]){
    const x=c+k*.162;
    for(const Z of [z+.745,z+1.537])tube(f.p(x,t-.113,Z),f.p(x,t+.029,Z),.018,frame,6);
    tube(f.p(x,t-.11,z+.664),f.p(x,t-.11,z+1.616),.023,frame,7);
  }
}
export function casefront(f,l,r,t,z,h,n,frame=iron,material=frontLight){
  const w=(r-l)/n;
  f.box(l,t-.022,z-.007,r,t+.102,z+.125,frame);
  for(let i=0;i<n;i++){
    const x=l+i*w;
    f.box(x-.009,t-.019,z+.115,x+.027,t+.073,h+.009,frame);
    f.front(x+.019,x+w-.005,t+.013,z+.111,h-.029,material);
  }
  f.box(r-.022,t-.036,z+.118,r+.002,t+.071,h+.006,frame);
  f.box(l,t-.026,h-.081,r,t+.086,h+.002,frame);
}
// A trainer has a broad rounded toe, recessed instep, tongue and heel.
// Product widths stay independent of the length of the display board.
export function shoe(f,x,t,z,w,c,trim,style=0){
  const heel=style===1?.51:style===2?.66:.425, toe=style===2?.231:.155;
  const outline=[[-.51,.081],[-.46,toe],[-.21,toe+.043],[.092,heel*.88],
    [.24,heel-.069],[.432,heel],[.47,.221],[.461,.077]];
  const p=(i,k)=>f.p(x+w*outline[i][0],t+k*w*(i===0||i===7?.108:.163),z+w*outline[i][1]);
  for(const k of [-1,1]){
    const q=f.p(x,t+k*w*.188,z+w*.164);
    for(let i=0;i<8;i++){
      const j=(i+1)%8;
      if(k<0)tri(q,p(j,k),p(i,k),i===4?trim:c);
      else tri(q,p(i,k),p(j,k),c);
      if(k<0)quad(p(i,-1),p(j,-1),p(j,1),p(i,1),i===3?trim:c);
    }
  }
  f.box(x-w*.511,t-w*.153,z,x+w*.475,t+w*.156,z+w*.093,trim);
  if(style!==2)for(let i=0;i<3;i++){
    const s=(i-1)*.061;
    tube(f.p(x+w*(s-.066),t-w*.14,z+w*(.319+s*.65)),
      f.p(x+w*(s-.046),t+w*.08,z+w*(.329+s*.65)),.006,trim,5);
  }
}
export function bottle(f,x,t,z,r,H,m,cap=iron,band=cream){
  const p=f.p(x,t,z);
  pole(p.x,p.y,z,z+H*.817,r,m,8);
  pole(p.x,p.y,z+H*.788,z+H*.862,r*.667,m,7);
  pole(p.x,p.y,z+H*.847,z+H,r*.544,cap,8);
  pole(p.x,p.y,z+H*.207,z+H*.612,r+.0018,band,8);
}
export function tablet(f,x,t,z,w,h,color){
  f.box(x-w*.53,t-.066,z,x+w*.531,t+.129,z+.047,aluminium);
  f.box(x-w*.48,t-.018,z+.021,x+w*.48,t+.031,z+h,iron);
  f.front(x-w*.43,x+w*.43,t-.022,z+.069,z+h-.037,color);
  f.front(x-w*.351,x+w*.203,t-.025,z+h*.675,z+h*.752,white);
  f.front(x-w*.342,x-w*.19,t-.026,z+h*.343,z+h*.573,opal);
}

