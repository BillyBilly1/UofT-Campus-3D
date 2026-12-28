// Queenston-limestone ribs and individually recessed industrial sashes
// shared by the four provincial office buildings. Window counts, courses,
// mechanical-floor positions, podiums and roof outlines belong to the towers.
import { M,quad } from '../../park-east/common.js';
export const limestone=new M(0xb4a99c,.0216), pale=new M(0xc4b9aa,.0216),
  flank=new M(0xa89b8b,.0216),joint=new M(0x726b63,.0216),
  cap=new M(0xd5cdbc,.0216),satin=new M(0x97968e,.47),
  deep=new M(0x454343,.39),nickel=new M(0x696863,.41),
  bronze=new M(0x443d37,.42),carbon=new M(0x282824,.32),
  sky=new M(0xa5bab9,-7),office=new M(0x98b4c1,-7),
  ivory=new M(0xbbbbb0,.37931),backing=new M(0x4b504d,.37926),
  ceiling=new M(0x74756d,.37931),shade=new M(0x646662,.37926),
  white=new M(0xeeebd4,1.354),roof=new M(0xb5ada5,.0219);
const rib=new M(0x80796f,.0216),gasket=new M(0x474745,.36),fin=new M(0x2e3336,.39);
const soffit=(f,a,b,z,d,e,m)=>quad(f.at(a,z,d),f.at(b,z,d),f.at(b,z,e),f.at(a,z,e),m);

export function ribs(f,n,z,h) {
  for(let i=0;i<=n;i++){
    const x=f.width*i/n;
    const a=Math.max(0,x-.203),b=Math.min(f.width,x+.203);
    f.ledge(a,b,z,h,-.021,.056,limestone);
    if(i>0)f.panel(a+.012,a+.031,z,h,.063,joint);
    if(i<n)f.panel(b-.031,b-.012,z,h,.063,joint);
    if(i>0&&i<n)f.panel(x-.017,x+.017,z,h,.065,rib);
  }
}
// Four punched slots per structural bay. Keep the gap wider at each
// limestone pier. The room behind the glass continues across all four.
function slots(f,n,fn) {
  const bay=f.width/n;
  for(let k=0;k<n;k++){
    const a=k*bay,b=a+bay;
    const w=(bay-.49)/4;
    for(let j=0;j<4;j++){
      const c=a+.245+(j+.5)*w;
      fn(c-w*.409,c+w*.409,c,j+4*k);
    }
  }
}
function side(f,u,z,t,d,e,m){
  quad(f.at(u,z,d),f.at(u,z,e),f.at(u,t,e),f.at(u,t,d),m);
}
function granite(f,n,z,h,lo,hi,base,fn){
  f.panel(0,f.width,z,lo,.004,base);
  f.panel(0,f.width,hi,h,.004,base);
  f.panel(0,f.width,h-.019,h,.012,rib);
  let start=0;
  slots(f,n,(l,r,x,i)=>{
    f.panel(start,l,lo,hi,.004,base);
    start=r;
    side(f,l,lo,hi,-.396,.004,flank);
    side(f,r,lo,hi,.004,-.396,flank);
    soffit(f,l,r,lo,-.396,.004,flank);
    soffit(f,l,r,hi,.004,-.396,joint);
    // Sheet sill, continuous drip and two recessed bronze uprights.
    quad(f.at(l-.026,lo+.049,-.297),f.at(r+.026,lo+.049,-.297),
      f.at(r+.026,lo+.002,.063),f.at(l-.026,lo+.002,.063),satin);
    f.panel(l-.027,r+.027,lo-.051,lo+.004,.062,nickel);
    f.panel(l,l+.057,lo,hi,-.203,bronze);
    f.panel(r-.057,r,lo,hi,-.203,bronze);
    f.panel(l+.056,r-.054,hi-.079,hi,-.191,gasket);
    f.panel(l+.053,r-.051,lo+.054,lo+.117,-.198,deep);
    fn(l,r,x,i);
  });
  f.panel(start,f.width,lo,hi,.004,base);
}
export function sashCourse(f,n,z,h,roller,lights=[],lower=.897,upper=.644,glass=sky,base=limestone) {
  const lo=z+lower,hi=h-upper;
  // Continue the return around each right angle, without taking the
  // final partition through the first piece of the adjacent curtain.
  f.panel(2.016,f.width-2.016,lo-.213,hi+.331,-2.089,backing);
  quad(f.at(2.028,lo-.014,-2.11),f.at(f.width-2.028,lo-.014,-2.11),
    f.at(f.width-.351,lo-.014,-.382),f.at(.351,lo-.014,-.382),shade);
  quad(f.at(.351,hi+.023,-.373),f.at(f.width-.351,hi+.023,-.373),
    f.at(f.width-2.028,hi+.023,-2.11),f.at(2.028,hi+.023,-2.11),ceiling);
  for(let i=1;i<n;i++)side(f,i*f.width/n,lo-.09,hi+.19,-2.104,-.318,shade);
  granite(f,n,z,h,lo,hi,base,(l,r,x,i)=>{
    f.panel(l,r,lo+.042,hi,-.249,glass);
    const b=roller?.(i)||0;
    if(b>.009) {
      const bottom=hi-.047-(hi-lo-.148)*b;
      f.panel(l+.007,r-.009,bottom,hi,-.412,ivory);
      f.panel(l+.007,r-.009,bottom-.036,bottom,-.397,nickel);
    }
    if(i>0 && i<4*n-1 && lights.includes(Math.floor(i/4))){
      f.panel(l+.019,r-.022,lo+.101,hi-.078,-2.008,ceiling);
      f.panel(l+.172,r-.147,hi-.409,hi-.319,-1.717,white);
      f.panel(l+.091,r-.109,lo+.17,lo+.299,-1.33,bronze);
    }
  });
}
export function doubleCrown(f,n,z,h){
  const lo=z+.712,hi=h-1.064,mid=(lo+hi)/2;
  f.panel(1.723,f.width-1.723,lo-.745,hi+.911,-1.774,shade);
  granite(f,n,z,h,lo,hi,limestone,(l,r)=>{
    f.panel(l,r,lo,lo+.391,-.239,carbon);
    f.panel(l,r,hi-.354,hi,-.239,carbon);
    for(const [a,b] of [[lo+.337,mid-.642],[mid+.658,hi-.32]]) {
      f.panel(l,r,a,b,-.263,office);
      f.panel(l,r,b-.077,b,-.205,gasket);
      f.panel(l,r,a,a+.06,-.205,nickel);
      if(l>1.58)side(f,l,a,b,-1.797,-.365,shade);
      if(r<f.width-1.58)side(f,r,a,b,-.357,-1.784,shade);
      soffit(f,l,r,a,-1.796,-.289,deep);
      soffit(f,l,r,b,-.289,-1.796,ceiling);
    }
    f.panel(l,r,mid-.658,mid+.668,-.246,deep);
    f.panel(l+.03,r-.03,mid-.612,mid+.603,-.221,fin);
  });
}
export function exhaust(f,n,z,h,step=.17){
  const lo=z+.415,hi=h-.472;
  granite(f,n,z,h,lo,hi,pale,(l,r)=>{
    f.panel(l,r,lo,hi,-.389,carbon);
    for(let y=lo+.073;y<hi-.064;y+=step){
      quad(f.at(r,y,-.177),f.at(l,y,-.177),f.at(l,y+.057,-.306),f.at(r,y+.057,-.306),fin);
      f.panel(l,r,y-.034,y,-.17,deep);
    }
  });
}
export function parapet(f,h){
  f.ledge(-.009,f.width+.007,h-.238,h+.091,-.387,.063,flank);
  f.ledge(-.03,f.width+.019,h+.078,h+.148,-.419,.078,satin);
  for(let x=.39;x<f.width-.12;x+=3.121)f.ledge(x,x+.031,h+.074,h+.161,-.429,.082,nickel);
}
