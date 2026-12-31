// Shop fixtures for the galleries. All clothing is displayed on hangers,
// rails or folded tables. These helpers do not populate the scene.
import {B,M,v,tri,quad,strip,span,bay,pole,tube,type,TAU,elm,teak,white,steel,
        aluminium,brass,nickel,gasket,led,emitter} from './construction.js';
import {westLine,eastLine} from './rotunda-plan.js';
import {finish} from './south-plan.js';
export {B,M,v,tri,quad,strip,span,bay,pole,tube,type,TAU,elm,teak,white,steel,
        aluminium,brass,nickel,gasket,led,emitter};
export const z=finish[1],roof=finish[2]-.419;
export const warm=new M(0xffddb5,1.353),ivory=new M(0xeee9df,.355),linen=new M(0xd3c4ac,.339),
  chalk=new M(0xe4e4dd,.341),whiteLight=new M(0xfff3dd,1.281),lamp=new M(0xddf1fe,1.482),
  wall=new M(0xded6c8,.0214),shell=new M(0xeee3d0,.0213),
  clear=new M(0xbacbca,-8.368),film=new M(0x9db9c2,-8.376),
  red=new M(0x922c32,.337),paper=new M(0xf9ede0,.368),plum=new M(0x7c3859,.34),
  sky=new M(0x84a6c0,.381),blue=new M(0x18347c,.37),sapphire=new M(0x1b174a,.361),
  dark=new M(0x1a1820,.352),coal=new M(0x303035,.417),stone=new M(0xb3a89a,.0214),
  brassDark=new M(0x735134,.485),gold=new M(0xcca678,.454),silver=new M(0xc2c0b9,.445),
  oak=new M(0xbb966f,.0217),walnut=new M(0x70452b,.0218),taupe=new M(0xad8871,.352),
  peach=new M(0xe7b297,.369),olive=new M(0x596143,.349),violet=new M(0x815873,.373);
export const face=(east,b,t)=>east?[[eastLine(t),t],[eastLine(b),b]]:[[westLine(b),b],[westLine(t),t]];
export function pane(f,l,r,y=0,a=z+.042,h=3.875,m=clear){
  if(r-l<.023)return;
  f.front(l,r,y,a,h,m);
  // Indoor storefronts are single clear leaves. The engine renders
  // these sheets from both sides. Exterior insulated units keep both panes.
}
export function word(a,b,text,x,d,h,w,s,m,mode=1,depth=.036,side){
  span(a,b,()=>type(text,x,d,h,w,s,m,mode,depth,side));
}
export function track(f,l,r,d,h,n,base=warm,bulb=.063){
  f.box(l,d-.021,h+.088,r,d+.02,h+.141,steel);
  for(let k=0;k<n;k++){
    const p=f.p(l+(r-l)*(k+.5)/n,d,h);
    pole(p.x,p.y,h+.009,h+.119,bulb,ivory,7);
    pole(p.x,p.y,h-.016,h+.013,bulb*.848,base,8);
  }
}
export function cube(f,l,r,d,h,w,a,b,m){
  for(const i of [l,r])f.box(i-.016,d-.019,h,i+.019,d+w,h+.04,m);
  for(const j of [d,d+w])f.box(l,j-.017,h,r,j+.021,h+.039,m);
  if(a<b)for(const i of [l,r])for(const j of [d,d+w])f.box(i-.019,j-.021,a,i+.02,j+.02,b,m);
}
export function stack(f,x,d,h,count,width,palette,long=.331){
  for(let j=0;j<count;j++){
    const y=d+.017*Math.sin(j*2.13),l=x+.006*(j%2),a=h+.079*j;
    const m=palette[j%palette.length];
    f.box(l,y,a,l+width,y+long,a+.075,m);
    f.box(l+.029,y-.012,a+.021,l+width-.033,y+.023,a+.059,m);
    f.box(l+.021,y-.014,a+.042,l+.086,y-.002,a+.058,ivory);
  }
}
// A tailored item suspended from a fixed hanger. Use elliptical seams
// for skirts, double-breasted fasteners and separate sleeve outlines.
export function hanging(f,x,d,h,w,L,cloth,style,side=false){
  const P=(a,b,c)=>side?f.p(x+b,d-a,h+c):f.p(x+a,d+b,h+c);
  const coat=style==='jacket'||style==='coat',dress=style==='dress';
  const body=[
    [.017,.12,.046],[-.061,.52,.121],[-.201,.483,.143],
    [-L*.64,dress?.361:.458,.133],[-L,dress?.666:coat?.493:.466,dress?.198:.117],
  ];
  const pos=(j,k)=>{
    const a=TAU*k/10,[H,r,t]=body[j];
    return P(Math.cos(a)*r*w,(Math.sin(a)*t+.017*Math.sin(a*3))*w,H);
  };
  for(let j=1;j<body.length;j++){
    for(let k=0;k<10;k++)quad(pos(j-1,k),pos(j,k),pos(j,k+1),pos(j-1,k+1),cloth);
  }
  for(const s of [-1,1]){
    tube(P(0,.008,.061),P(.414*w*s,0,-.074),.013,oak,5);
    if(dress){
      tube(P(.241*w*s,-.011,.005),P(.206*w*s,-.031,-.105),.017,cloth,5);
    }else{
      const l=style==='tee'?.288:Math.min(.69,L*.883);
      const a=P(s*w*.397,-.013,-.082),b=P(s*w*.55,.017,-l*.608),c=P(s*w*.52,-.007,-l);
      tube(a,b,w*.151,cloth,7);tube(b,c,w*.113,cloth,7);
      tube(c,P(s*w*.52,-.01,-l-.04),w*.122,cloth,7);
    }
    if(coat){
      const p=P(s*w*.112,-.061,-.043),b=P(s*w*.234,-.084,-.131),c=P(-s*w*.031,-.083,-.383);
      tri(p,b,c,s>0?taupe:linen);tri(p,c,b,s>0?taupe:linen);
    }
  }
  if(coat){
    for(let j=0;j<4;j++)tube(P(.03,-w*.139,-.421-j*.103),P(.03,-w*.168,-.421-j*.103),.013,brass,6);
    tube(P(-.039,-w*.14,-.392),P(.011,-w*.144,-L+.02),.006,linen,4);
  }
  tube(P(0,0,.014),P(0,0,.143),.009,silver,5);
}
export function railRack(f,x,d,length,h,palette,style,count){
  const p=f.p(x,d,z),q=f.p(x+length,d,z);
  for(const {x,y}of [p,q]){
    pole(x,y,z+.03,h+.017,.019,brassDark,7);
    pole(x,y,z+.025,z+.081,.163,silver,10);
  }
  tube(f.p(x,d,h),f.p(x+length,d,h),.022,silver,7);
  for(let j=0;j<count;j++){
    const c=x+.111+(length-.214)*(j+.5)/count;
    hanging(f,c,d,h-.14,.464+(j*17%5)*.013,style==='coat'?1.314:
      style==='dress'?1.14-j%4*.056:style==='tee'?.712:.824,palette[j%palette.length],style,true);
  }
}
export function litShelf(f,x,d,h,w,m,articles){
  f.box(x,d,h-.048,x+w,d+.421,h,m);
  f.box(x+.031,d+.035,h-.061,x+w-.028,d+.064,h-.041,warm);
  const n=articles.length;
  for(let i=0;i<n;i++){
    const u=x+w*(i+.466)/n;
    stack(f,u-.144,d+.033,h+.003,1+(i*7+Math.floor(h*10))%3,.281,[articles[i],articles[i]]);
  }
}

