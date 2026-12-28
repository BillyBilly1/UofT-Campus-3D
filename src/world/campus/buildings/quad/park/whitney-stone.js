// Whitney Block limestone work. Dimensions run from the deepest bronze
// sash through the jamb, stopped drip and raised hood. The masonry rebate
// follows the arch to its spring point, including the glazed fanlight.
import { M, v, B, rod, quad, tri, pair } from '../../park-east/common.js';
import { fit } from './manufactured.js';

export const shell=new M(0xb5aa99,.0216), pilaster=new M(0xbcb2a2,.0216),
  bed=new M(0xa49a8b,.0216),jamb=new M(0x958b7f,.0216),
  edge=new M(0xcfc4af,.0216),cap=new M(0xc6bba7,.0216),
  soot=new M(0x756b5e,.0216),groove=new M(0x554d44,.0216),
  brass=new M(0x594836,.46),black=new M(0x342e2a,.33),
  nickel=new M(0x80776a,.51),zinc=new M(0x878982,.41),
  backing=new M(0x46433e,.37926),lintel=new M(0x817b71,.37931),
  screen=new M(0xc4baa5,.37931),shade=new M(0x817e77,.37926),
  office=new M(0x92a7b7,-7),glass=new M(0x8da4a4,-6),
  lamp=new M(0xffdeb1,1.41),lead=new M(0x59554f,.47);
const details=[];
export function beginWhitney(){details.length=0;}
export function whitneyOrders(){for(const a of details)fit(...a);details.length=0;}
export function ornament(piece,f,x,z,d,w,h,reach=59){
  details.push([piece,f.at(x,z,d),Math.atan2(f.u.y,f.u.x),w,h,reach]);
}
function bud(fine) {
  const n=fine?6:4;
  rod(v(0,-.069,0),v(0,.112,0),.371,bed,n,.211);
  if(!fine)return;
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3;
    const p=(r,d,t)=>v(Math.cos(a+t)*r,d,Math.sin(a+t)*r);
    const l=p(.272,.057,-.493),r=p(.272,.057,.493),end=p(.469,.146,0),k=p(.232,.234,0);
    tri(l,k,end,edge);tri(end,k,r,cap);
    tri(l,r,k,shell);tri(r,l,p(.156,-.043,0),jamb);
  }
  rod(v(0,.032,0),v(0,.279,0),.123,pilaster,6,.067);
}
// A carved circular quatrefoil with an undercut at the four cusps.
function foil(fine){
  const n=fine?24:12;
  const path=(i,r,h=0)=>{
    const a=2*Math.PI*i/n;
    const b=r*(.812+.188*Math.cos(a*4));
    return v(b*Math.cos(a),h,b*Math.sin(a));
  };
  for(let i=0;i<n;i++){
    const a=path(i,.349,.103),b=path(i+1,.349,.103);
    const edgeAt=(t,r,d)=>v(r*Math.cos(t*Math.PI*2/n),d,r*Math.sin(t*Math.PI*2/n));
    quad(edgeAt(i,.487,.052),a,b,edgeAt(i+1,.487,.052),cap);
    if(fine){
      quad(a,path(i,.302,.014),path(i+1,.302,.014),b,jamb);
      tri(path(i,.323,.008),v(0,.027,0),path(i+1,.323,.008),soot);
      quad(edgeAt(i,.515,.122),edgeAt(i,.452,.128),edgeAt(i+1,.452,.128),edgeAt(i+1,.515,.122),edge);
    }else tri(a,v(0,.011,0),b,soot);
  }
  if(fine){
    for(let i=0;i<4;i++){
      const p=(r,t,d)=>v(r*Math.cos(i*Math.PI*.5+t),d,r*Math.sin(i*Math.PI*.5+t));
      tri(p(.334,-.309,.089),p(.119,-.032,.109),p(.334,.309,.089),pilaster);
    }
    rod(v(0,.028,0),v(0,.094,0),.056,bed,6,.047);
  }
}
export function florets(f,a,b,z,d,n,size,petals=false){
  for(let j=0;j<n;j++)ornament(petals?bud:foil,f,a+(j+.5)*(b-a)/n,z,d,size,size,petals?43:69);
}
export function band(f,a,b,z,d,width=.23,back=-.047){
  f.ledge(a,b,z-width*.56,z+width*.251,back,d,pilaster);
  f.ledge(a-.027,b+.027,z-width*.112,z+width*.369,d-.029,d+.059,cap);
  f.ledge(a-.014,b+.016,z+width*.365,z+width*.501,d-.066,d+.084,edge);
  f.panel(a,b,z-width*.398,z-width*.316,d+.008,soot);
}
export function jambFace(f,u,lo,hi,d,e,m){
  quad(f.at(u,lo,d),f.at(u,lo,e),f.at(u,hi,e),f.at(u,hi,d),m);
}
export function bedFace(f,l,r,z,d,e,m){
  quad(f.at(l,z,d),f.at(r,z,d),f.at(r,z,e),f.at(l,z,e),m);
}
// Each profile is swept around two circular-looking arcs. The vertical
// tangent at the spring turns into a point of variable angle at the crown.
export const crown=(t,rise,shape=.247)=>rise*Math.sqrt(Math.max(0,(1-Math.abs(t))*(1+Math.abs(t)*shape)));
function sweep(f,x,z,r,rise,shape,n,sections,capZ){
  const point=(t,[offset,d])=>f.at(x+t*(r+offset),z+crown(t,rise+offset,shape),d);
  const phase=i=>Math.sign(i)*(1-(1-Math.abs(i)/n)**2);
  const last=sections.at(-1);
  for(let i=-n;i<n;i++){
    const l=phase(i),u=phase(i+1);
    let a=point(l,sections[0]),b=point(u,sections[0]);
    for(let j=1;j<sections.length;j++){
      const c=point(l,sections[j]),d=point(u,sections[j]);
      quad(b,a,c,d,sections[j][2]);a=c;b=d;
    }
    if(capZ>z+rise+last[0])quad(b,a,f.at(aX(l),capZ,last[1]),f.at(aX(u),capZ,last[1]),shell);
  }
  function aX(t){return x+t*(r+last[0]);}
}
export function hood(f,x,z,r,rise,d=.089,w=.117,shape=.267,n=4){
  sweep(f,x,z,r,rise,shape,n,[[0,d-.183],[0,d,jamb],[w*.486,d+.048,cap],
    [w,d-.012,edge],[w,d-.177,bed]]);
}
// The horizontal member at the spring is inside the sash. Upper glazing
// terminates at the curved frame, with an opaque room well behind it.
export function lancet(f,x,r,lo,z,rise,top,opts={}){
  const {d=0,sill=true,divider=0,pane=office,shape=.267,light=false,
    cover=0,plane=-.269,depth=1.709,skin=shell,trim=.091}=opts;
  const a=x-r,b=x+r,back=d-depth,j=d+plane;
  const ap=r+trim+.093;
  if(rise){
    const n=opts.n||5;
    const sections=[[0,j-.022],[0,j+.051,black],[.042,j+.064,brass],
      [.042,d-.061,jamb],[.091,d-.015,cap],[trim+.091,d,skin]];
    sweep(f,x,z,r,rise,shape,n,sections,top);
    const t=i=>Math.sign(i)*(1-(1-Math.abs(i)/n)**2);
    for(let i=-n;i<n;i++){
      const l=t(i),u=t(i+1);
      const at=(t,q,k)=>f.at(x+t*r,z+crown(t,rise,shape)*q,k);
      const l0=at(l,0,j),u0=at(u,0,j),l1=at(l,1,j),u1=at(u,1,j);
      if(i===-n)tri(u0,l0,u1,pane);
      else if(i===n-1)tri(u0,l0,l1,pane);
      else quad(u0,l0,l1,u1,pane);
      quad(l1,u1,at(u,1,back),at(l,1,back),shade);
    }
    f.panel(a,b,z-.035,z+.046,j+.021,black);
  }else{
    if(top>z)f.panel(x-ap,x+ap,z,top,d,skin);
    bedFace(f,a,b,z,d,back,jamb);
    f.panel(a,b,z-.072,z,j+.028,brass);
  }
  f.panel(x-ap,a,lo,z,d,skin);
  f.panel(b,x+ap,lo,z,d,skin);
  jambFace(f,a,lo,z,back,d,jamb);
  jambFace(f,b,lo,z,d,back,bed);
  f.panel(a,b,lo,z+rise+.028,back,light?lintel:backing);
  f.panel(a,b,lo,z,j,pane);
  f.panel(a,a+.061,lo,z,j+.037,black);
  f.panel(b-.061,b,lo,z,j+.037,black);
  f.panel(a,b,lo,lo+.079,j+.041,brass);
  if(divider){
    const k=lo+(z-lo)*divider;
    f.panel(a,b,k-.046,k+.044,j+.051,black);
    f.panel(a,b,k-.032,k-.011,j+.058,nickel);
  }
  if(cover){
    const h=z-(z-lo-.11)*cover;
    f.panel(a+.014,b-.012,h,z,j-.136,screen);
    f.panel(a+.014,b-.012,h-.043,h,j-.123,nickel);
  }
  if(light){
    f.ledge(a+.094,b-.095,z-.241,z-.175,back+.35,back+.516,lamp);
    f.panel(a+.103,b-.091,lo+.514,lo+.584,back+.695,brass);
  }
  bedFace(f,a,b,lo,back,d,bed);
  if(sill){
    f.ledge(a-.08,b+.081,lo-.153,lo-.037,d-.048,d+.052,bed);
    f.ledge(a-.088,b+.087,lo-.077,lo+.023,j-.014,d+.111,cap);
  }
}
// Three profile changes can be read on the door jambs even at foot level.
export function orders(f,x,z,r,rise,profile,shape=.309,n=10){
  sweep(f,x,z,r,rise,shape,n,profile);
}
export function mould(f,x,z,r,rise,d,w,n=5) {
  const t=w*.245;
  orders(f,x,z,r,rise,[[0,d-.09],[0,d,jamb],[t,d+.048,cap],[t*2,d+.053,edge],
    [t*2.05,d-.024,bed],[t*2.9,d-.024,groove],[t*3.25,d+.039,shell],[w,d+.061,edge],[w,d-.048,bed]],.27,n);
}
export function shaft(f,x,z,h,half,d){
  f.ledge(x-half,x+half,z,h,-.047,d,bed);
  f.ledge(x-half*.846,x+half*.846,z+.044,h-.084,d-.02,d+.069,pilaster);
  for(const s of pair){
    const u=x+s*half*.818;
    f.panel(u-.023,u+.021,z+.163,h-.129,d+.073,jamb);
  }
  for(let t=z+.507;t<h-.157;t+=.598)f.panel(x-half*.84,x+half*.84,t,t+.014,d+.077,jamb);
  band(f,x-half-.043,x+half+.04,h-.149,d+.119,.188);
}
