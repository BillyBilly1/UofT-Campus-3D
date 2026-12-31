// L2. 184 at 24:20–24:50, the James and Yonge cross-aisle and
// the opposing curved openings. The photograph dates before the
// Victoria's Secret reopening. Display stock is interpretive.
import {v,B,M,quad,tri,strip,bay,span,pole,tube,type,TAU,
  steel,brass,elm,teak,white,aluminium,nickel,gasket,led,emitter,
  z,roof,warm,ivory,linen,chalk,whiteLight,lamp,wall,shell,
  clear,film,red,paper,plum,sky,blue,sapphire,dark,coal,stone,
  brassDark,gold,silver,oak,walnut,taupe,peach,olive,violet,
  face,pane,word,track,cube,stack,hanging,railRack,litShelf} from './display.js';
import {westDoor,cross} from './south-plan.js';
import {westLine,eastLine,westStart,eastStart} from './rotunda-plan.js';
import {jamesWalk,lowCourt} from './patio-grade.js';
import {group,plate,slab,ccw,curtain,between,near} from './construction.js';
const b=cross[1];
const iron=new M(0x646468,.417),porcelain=new M(0xebe8e3,.349);
const wax=new M(0xe7d8c7,.0213),matte=new M(0xf2ebdf,.386),
  alabaster=new M(0xf1ede5,.411),resin=new M(0x8b6952,.0218),
  cocoa=new M(0x814e3e,.022),blush=new M(0xe4a4aa,.432),
  indigo=new M(0x292638,.379),ice=new M(0xf0c1fc,1.416),
  sheen=new M(0xa17762,.508),crystal=new M(0xe9c1ab,.497),
  cold=new M(0xd9d6ea,.546),opal=new M(0xddd0bc,.474),
  wine=new M(0xa12e54,.387),pink=new M(0xec3a83,1.182);
function yoga(){
  const x0=1491.184,x1=1501.517,x2=1505.677,x3=1511.451,x4=1515.409;
  const lower=x=>x<=1508.82?jamesWalk(x):z;
  // Matte wall west of the first display, then window, recessed
  // luminous letters and a cantilever around the open corner.
  B(westDoor+.014,b-.083,lowCourt-.059,x0+.017,b+.148,9.789,ivory);
  for(let k=0;k<18;k++){
    const t=x0+(x1-x0)*k/18,r=x0+(x1-x0)*(k+1)/18;
    B(t,b-.5,lower(t)-.09,r,b+.112,4.206,ivory);
    B(t,b+.106,lower(t),r,b+.156,lower(r)+.053,stone);
  }
  B(x0-.117,b-.415,4.169,1508.83,b+.177,8.451,wall);
  B(x1,b-.963,3.744,x4,b+.196,4.618,matte);
  B(x1,b-.692,3.703,1508.696,b+.239,3.79,alabaster);
  B(1490.531,b-.412,4.286,1509.241,b+.068,4.462,steel);
  const depth=4.221;
  const glassWall=bay([x2,b],[x1,b]),g=glassWall;
  // Individual changing tableaus and timber jambs, seen from the
  // directory. There are no visitors or character proxies.
  g.box(0,.031,lower(x1)-.063,g.n,depth,z+.081,oak);
  for(let j=0;j<9;j++){
    const l=g.n*j/9,r=g.n*(j+1)/9;
    g.box(l,-.027,lower(x2-r),r,.161,z+.111,stone);
  }
  g.box(0,depth-.193,z+.071,g.n,depth,3.832,linen);
  for(const l of [0,g.n-.12])g.box(l,-.022,lower(x1),l+.121,depth,3.84,oak);
  g.box(.021,.115,3.629,g.n-.037,depth,3.77,linen);
  for(let k=0;k<33;k++){
    const l=k*g.n/33;
    g.box(l,depth-.244,z+.133,l+.072,depth-.177,3.712,k%3===1?resin:oak);
  }
  for(let k=0;k<3;k++){
    const l=g.n*k/3,r=g.n*(k+1)/3;
    pane(g,l+.012,r-.019,.037,z+.098,3.657);
    g.box(l-.013,.021,z+.104,l+.014,.076,3.701,silver);
    const u=l+.698;
    g.box(u-.529,1.037,z+.124,u+.558,1.676,z+.237,chalk);
    g.box(u-.49,1.059,z+.233,u+.532,1.615,z+.292,oak);
    hanging(g,u,1.414,2.621,.536,k===2?1.179:.84,[taupe,chalk,linen][k],k===2?'dress':'jacket');
    tube(g.p(u,1.414,2.753),g.p(u,1.415,3.675),.007,steel,5);
    for(let j=0;j<3;j++){
      const x=u-.28+.281*j;
      const d=g.p(x,1.221,z+.29);
      pole(d.x,d.y,z+.286,z+.38+.017*j,.114,j===1?linen:taupe,10);
      pole(d.x,d.y,z+.373+.017*j,z+.397+.017*j,.117,j===1?taupe:ivory,11);
    }
  }
  track(g,.191,g.n-.172,.718,3.502,6);
  railRack(g,.153,3.076,g.n-.277,2.478,[gold,linen,ivory,sky,peach,peach],'dress',9);
  const darkGap=new M(0x494544,.348);
  // A raised cast wordmark and its own offset shadow.
  span([x3,b],[x2,b],w=>{
    B(0,.043,.154,w,2.157,4.209,ivory);
    B(.01,-.044,z,w,.151,z+.057,stone);
    B(.013,-.006,3.687,w,.299,3.776,matte);
    type('alo',w*.484,.006,2.282,2.087,1.129,darkGap,1,.06);
    type('alo',w*.49,-.118,2.333,2.076,1.128,alabaster,1,.125,silver);
  });
  // The store wraps to the west side of the long north-south aisle.
  const right=westLine(westStart);
  const polygon=[[x3,b],[x4,b]];
  for(let k=1;k<=15;k++){
    const a=TAU*k/60;
    polygon.push([x4+(right-x4)*Math.sin(a),westStart+(b-westStart)*Math.cos(a)]);
  }
  const westCorner=ccw([...polygon,[x3,westStart]]);
  // White curved beam trims the flared shop opening toward the lift.
  strip(polygon,.077,-.163,3.757,4.172,stone,ivory,matte);
  strip(polygon,.113,-.171,4.16,4.268,iron,silver,ivory);
  strip(polygon,.124,-.099,4.267,4.886,stone,matte,ivory);
  strip(polygon,.14,-.168,4.846,4.948,porcelain,silver,ivory);
  slab(westCorner,3.721,4.542,stone,ivory,linen);
  slab(westCorner,z-.021,z+.037,walnut,walnut,chalk);
  strip(polygon,.052,-.021,z+.038,z+.058,stone);
  for(let k=0;k<polygon.length-1;k++){
    const [x,y]=polygon[k];
    if(k%3===2)pole(x-.281,y-.297,3.682,3.733,.053,warm,9);
  }
  const edge=-1321.418;
  B(1508.113,edge,z-.074,x3,b-.078,3.816,linen);
  B(x3,edge,z+.026,x3+.148,b-.085,3.669,oak);
  B(x3,edge,z-.159,right,westStart+.034,z+.042,oak);
  B(x3,westStart-.057,z-.124,x3+.361,b-.024,3.702,ivory);
  B(x3,edge,3.694,right-.064,westStart+.012,4.324,linen);
  B(x3,edge,4.309,right+.08,westStart+.012,4.647,matte);
  for(let k=0;k<7;k++){
    const y=-1308.936-k*1.796;
    B(x3+.144,y,z+.086,x3+.231,y+.043,3.623,k%2===0?walnut:stone);
    B(x3+.213,y,3.367,x3+.365,y+1.634,3.512,oak);
    B(x3+.35,y,3.343,x3+.378,y+1.622,3.378,warm);
  }
  const f=bay(...face(false,edge,westStart));
  f.box(0,-.04,3.677,f.n,.277,4.641,ivory);
  f.box(0,.071,3.641,f.n,.305,3.722,oak);
  f.box(0,0,z+.001,f.n,.23,z+.064,stone);
  f.box(0,0,z+.019,.127,5.462,4.54,wall);
  f.box(.115,0,z+.029,1.978,2.899,3.75,matte);
  word(...face(false,edge,westStart),'alo',1.021,-.103,2.561,1.231,.694,alabaster,1,.086,silver);
  for(const l of [2.066,4.431,6.796]){
    pane(f,l,l+2.347,.059,z+.049,3.715);
    f.box(l-.019,.023,z+.036,l+.016,.084,3.757,brassDark);
  }
  for(const l of [4.258,8.759]){
    f.box(l-1.341,.422,z+.047,l+1.331,1.33,z+.253,oak);
    for(let j=0;j<5;j++)stack(f,l-1.149+j*.451,.557,z+.251,1+j%4,.342,[dustBlue,roseGold,ivory,sky],.472);
  }
  const back=bay([x3+.296,edge],[x3+.296,westStart]);
  for(let j=0;j<3;j++){
    railRack(back,.521+4.078*j,-.641,3.17,2.139,j===0?[ivory,ivory,sky]:j===1?[olive,taupe,linen]:[peach,gold],'jacket',8);
  }
  track(f,1.774,f.n-.314,.957,3.573,11);
  track(f,.417,f.n-.248,3.367,3.557,8);
  emitter(v(1514.467,-1310.168,3.424),6.68,4.341,0xffdab5,4);
}
const dustBlue=new M(0x9bb6c6,.335),roseGold=new M(0xd7ac9b,.473);
function mount(f,l,d,h,m,n){
  const P=(x,y,z)=>f.p(l+x,d+y,h+z);
  // Velvet ring mounts, jewellery cards and raised curved supports.
  if(n%4===0){
    f.box(l-.093,d-.057,h,l+.093,d+.068,h+.032,indigo);
    f.box(l-.051,d-.013,h+.031,l+.051,d+.027,h+.169,m);
    for(const k of [-1,1])tube(P(k*.027,-.012,.093),P(k*.027,-.025,.133),.009,gold,6);
  }else if(n%4===1){
    const a=P(0,0,0);
    pole(a.x,a.y,a.z,a.z+.05,.099,alabaster,10);
    for(let i=0;i<10;i++){
      const p=u=>P(.051*Math.cos(u*TAU/10),-.011,.085+.051*Math.sin(u*TAU/10));
      tube(p(i),p(i+1),.009,m,5);
    }
    tube(P(0,-.023,.143),P(0,-.057,.145),.022,ice,6);
  }else{
    const r=.113;
    for(let j=0;j<8;j++){
      const a=TAU*j/8,t=a+TAU/8;
      const p=(u,y=.0)=>P(Math.cos(u)*(r-y*.27),Math.sin(u)*(r-y*.27)*.67,y);
      quad(p(a),p(t),p(t,.198),p(a,.198),m);
    }
    for(const k of [-1,1])tube(P(k*.084,-.029,.169),P(0,-.078,.081),.006,brass,5);
    tube(P(0,-.083,.076),P(0,-.086,.051),.013,whiteLight,6);
  }
}
function counter(f,l,r,d,h,p){
  f.box(l+.047,d+.039,z+.013,r-.039,d+.657,h-.176,wall);
  f.box(l,d,h-.185,r,d+.681,h-.063,gold);
  f.box(l+.013,d+.012,h-.08,r-.011,d+.666,h,shell);
  f.box(l+.046,d+.031,h,r-.033,d+.667,h+.031,p%2?opal:blush);
  cube(f,l,r,d,h+.386,.683,h,h+.412,brass);
  pane(f,l,r,d+.012,h,h+.396);
  f.bed(l,r,d+.016,d+.683,h+.41,film);
  const N=Math.max(3,Math.floor((r-l)/.392));
  for(let j=0;j<N;j++){
    const x=l+(r-l)*(j+.5)/N,t=h+.031+(j*7%3)*.023;
    f.box(x-.124,d+.226,h+.031,x+.121,d+.481,t+.013,ivory);
    mount(f,x,d+.339,t+.018,[indigo,gold,ivory,brassDark,peach][(j+p)%5],j+p);
  }
}
function facets(f,hi){
  const n=Math.ceil(f.n/.149);
  for(let i=0;i<n;i++){
    const x=f.n*i/n,r=x+f.n/n;
    for(let j=0;j<5;j++){
      const h=hi+.141*j,o=(i+j)%3;
      const c=f.p((x+r)*.5,o?-.092:-.131,h+.073);
      const points=[f.p(x,-.04,h),f.p(r,-.04,h),f.p(r,-.04,h+.141),f.p(x,-.04,h+.141)];
      const lit=Math.abs(Math.cos((i+j*.327)*.704))>.981;
      const paints=[o===1?gold:sheen,lit?pink:cold,j%3?opal:cold,i%3?crystal:brassDark];
      for(let k=0;k<4;k++)tri(points[k],points[(k+1)%4],c,paints[(k+i+j)%4]);
    }
  }
}
function jewellery(){
  const a=[1538.729,b],k=[1526.689,b],j=[eastLine(eastStart),eastStart],u=[eastLine(-1312.751),-1312.751];
  const panes=[a,k,[1526.032,-1306.789],[1525.626,-1307.108],[1525.369,-1307.748],j,u];
  // The letter band bends around the west corner. Support the shop
  // behind the visible threshold, not with a blank wall at the corner.
  const R=ccw([...panes,[1538.729,u[1]]]);
  slab(R,z-.116,z+.039,wax,stone,wax);
  slab(R,3.812,4.552,stone,shell,ivory);
  B(1538.523,u[1],z+.014,1538.822,b,4.159,stone);
  B(u[0],u[1]-.041,z+.022,1538.719,u[1]+.146,4.29,linen);
  for(let n=1;n<panes.length;n++){
    const p=panes[n-1],q=panes[n],f=bay(p,q);
    facets(f,3.503);
    f.box(0,-.06,3.438,f.n,.117,3.505,brassDark);
    f.box(0,-.019,z+.016,f.n,.169,z+.078,coal);
    f.box(0,-.012,4.203,f.n,.151,4.529,silver);
    const count=Math.ceil(f.n/1.72);
    for(let i=0;i<count;i++){
      const l=f.n*i/count,t=f.n*(i+1)/count;
      if(!(n===1&&i===2||n===panes.length-1&&i===1))pane(f,l+.011,t-.008,.013,z+.064,3.473);
      f.box(l-.011,-.012,z+.049,l+.017,.028,3.489,silver);
      f.box(l-.023,-.018,z+.143,l+.023,.039,z+.231,brass);
    }
    if(count<2)continue;
    const left=n===1?5.662:f.n*.525;
    const w=n===1?4.994:3.215;
    f.box(left-w*.508,-.154,3.529,left+w*.511,-.101,4.19,indigo);
    word(p,q,'SWAROVSKI',left,-.192,3.878,w,n===1?.402:.356,ice,3,.061,indigo);
    track(f,.09,f.n-.14,.387,3.674,count*2,warm,.037);
  }
  const f=bay(a,k),g=bay(j,u);
  counter(f,.487,2.898,.668,1.179,2);
  counter(f,5.441,8.379,.928,1.273,1);
  counter(f,8.779,10.697,.93,1.204,4);
  counter(f,2.075,5.956,3.411,1.201,3);
  counter(f,6.401,9.029,3.421,1.342,1);
  counter(g,.073,1.317,.617,1.204,5);
  counter(g,2.982,4.039,.715,1.239,0);
  for(let i=0;i<10;i++){
    const l=.296+i*1.218;
    f.box(l,5.441,z+.043,l+1.099,5.991,3.575,i%4===1?crystal:peach);
    f.box(l+.043,5.374,z+.269,l+.101,5.477,3.484,warm);
    for(const h of [.861,1.449,2.018,2.601]){
      f.box(l+.118,5.195,h,l+1.094,5.48,h+.027,opal);
      f.box(l+.155,5.212,h+.027,l+1.027,5.369,h+.041,warm);
      if(i%2===0)mount(f,l+.549,5.299,h+.043,indigo,i+Math.round(h*2.741));
    }
  }
  for(let j=0;j<5;j++)track(f,.248,f.n-.506,.758+j*1.084,3.678,10,warm,.038);
  emitter(v(1528.244,-1309.311,3.584),6.146,5.891,0xffcfac,4);
}
export function southCorners(){
  group('Eaton Centre • alo return and cast letters at James');
  yoga();
  group('Eaton Centre • faceted Swarovski glass corner');
  jewellery();
}

