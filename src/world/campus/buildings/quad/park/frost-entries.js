// Frost Building North. The entrance on Grosvenor sits behind a deep
// carved portal. On Surrey a simpler metal double door sits below the
// shield. Both have distinct approaches, stair heights and sight-lines.
import { M,B,v,Z,quad,rod,segment,letters,metal,zinc,aluminium,bronze,ash,light,emitter } from '../../park-east/common.js';
import { parkStairs,stair } from './entries.js';
import { block } from '../../../../../engine/geometry/context.js';

export const facing=new M(0xbdb0a3,.0216),ashlar=new M(0xc3b6a8,.0216),
  sill=new M(0xaa9a8b,.0216),stone=new M(0x968679,.0216),
  copper=new M(0x66503b,.39),seam=new M(0x948676,.34),
  plinth=new M(0x99938f,.0214),pane=new M(0x75838a,-6),
  linen=new M(0xadada3,.36),ink=new M(0x383534,.32),milk=new M(0xf4dfbb,1.55),
  grey=new M(0x918f8e,.0214),wall=new M(0x554e47,.37938);
const silver=new M(0xd4d4ce,.431),wood=new M(0x8a5d3f,.0218),
  pale=new M(0xe5e1d9,.25),seal=new M(0xbfa583,.4),
  darkBronze=new M(0x3d312b,.448),red=new M(0x872626,.33);
export function joints(f,a,b,z,h,xs,ys,d=.009) {
  if(b<=a||h<=z)return;
  const n=Math.max(1,Math.round((h-z)/ys));
  for(let j=0;j<n;j++){
    const y=z+(h-z)*j/n,t=z+(h-z)*(j+1)/n;
    if(j)f.panel(a,b,y-.009,y+.009,d,seam);
    for(let x=a+xs*(j%2?.974:.494);x<b-.166;x+=xs)f.panel(x-.008,x+.008,y,t,d+.002,seam);
  }
}
function emblem(f,x,z,d) {
  // The small bronze rosettes are on the axes of the two slit lights.
  const centre=(r,a,y)=>f.at(x+r*Math.cos(a),z+r*Math.sin(a),y);
  rod(f.at(x,z,d-.066),f.at(x,z,d+.047),.278,bronze,14);
  rod(f.at(x,z,d+.041),f.at(x,z,d+.095),.225,seal,13);
  for(let j=0;j<10;j++) {
    const t=j*Math.PI/5;
    rod(centre(.09,t-.067,d+.105),centre(.191,t+.197,d+.129),.033,copper,4,.048);
    rod(centre(.191,t+.197,d+.129),centre(.245,t+.124,d+.159),.05,ashlar,4,.022);
  }
  rod(f.at(x,z,d+.103),f.at(x,z,d+.168),.087,seal,7,.062);
}
function plaque(f,x,z,d) {
  // Raised outline of the stone crest over the side door.
  const shape=[[-.526,.478],[-.327,.47],[-.199,.556],[0,.441],[.215,.551],[.343,.47],[.527,.477],
    [.509,.088],[.446,-.147],[.316,-.363],[0,-.553],[-.32,-.367],[-.453,-.148],[-.508,.094],[-.526,.478]];
  for(let i=1;i<shape.length;i++) {
    const point=(s,r,h)=>f.at(x+r*s[0],z+r*s[1],d+h);
    rod(point(shape[i-1],1,.086),point(shape[i],1,.086),.044,stone,5);
    rod(point(shape[i-1],.887,.089),point(shape[i],.887,.089),.022,ashlar,5);
  }
  for(const [a,b,r] of [[-.254,-.083,-.6],[.251,-.103,.6],[0,-.206,0]]) {
    const point=(u,v)=>f.at(x+a+u*Math.cos(r)+v*Math.sin(r),z+b-u*Math.sin(r)+v*Math.cos(r),d+.126);
    const leaf=[[0,-.1],[.007,.038],[-.167,.114],[-.11,.137],[-.145,.212],[-.038,.157],[.002,.306],[.051,.162],[.128,.203],[.103,.14],[.161,.112],[.016,.031]];
    for(let j=1;j<leaf.length;j++)rod(point(...leaf[j-1]),point(...leaf[j]),.025,sill,5);
  }
  f.ledge(x-.439,x+.439,z+.166,z+.232,d+.014,d+.125,stone);
  f.ledge(x-.031,x+.031,z+.093,z+.428,d+.014,d+.131,sill);
}
function inside(f,c,w,z,d,t) {
  f.ledge(c-w,c+w,z-.104,z+.019,d-6.334,d-.037,grey);
  f.ledge(c-w,c+w,t,t+.187,d-6.522,d-.042,ashlar);
  f.panel(c-w,c+w,z,t,d-6.261,wall);
  for(const s of [-1,1]) {
    const u=c+s*(w-.059);
    f.ledge(u-.056,u+.046,z,t,d-6.426,d-.011,wood);
  }
  const desk=c+w*.536;
  f.ledge(desk-.93,desk+.943,z,z+.974,d-5.264,d-4.462,wood);
  f.ledge(desk-.983,desk+.987,z+.954,z+1.053,d-5.367,d-4.363,light);
  f.ledge(desk-.311,desk+.323,z+1.039,z+1.461,d-4.928,d-4.833,ink);
  f.panel(c-w+.116,c+w-.115,z,t,d-2.772,pane);
  for(const x of [c-w*.619,c,c+w*.618])
    f.ledge(x-.039,x+.039,z,t,d-2.839,d-2.711,aluminium);
  for(const u of [c-.71,c+.71])
    f.ledge(u-.176,u+.176,t-.089,t+.03,d-4.454,d-1.017,milk);
  emitter(f.at(c,t-.227,d-1.637),5.486,18,0xffcf9d);
}
function notice(f,c,z,d) {
  f.ledge(c-.161,c+.166,z,z+.388,d-.03,d+.014,pale);
  f.panel(c-.143,c+.142,z+.289,z+.347,d+.034,red);
  for(let j=0;j<4;j++)f.panel(c-.11,c+.121,z+.044+.057*j,z+.061+.057*j,d+.03,ink);
}
export function front(f,c) {
  const h=parkStairs.frostNorth,z=h.base+h.count*h.rise;
  // Front datum follows the municipal 0.31 m difference across Grosvenor.
  stair(h,plinth,light);
  const a=c-3.182,b=c+3.182,r=1.815,d=-.752;
  f.ledge(a,b,4.525,5.432,-.246,.064,facing);
  f.ledge(a-.237,b+.237,5.16,5.399,-.171,.391,sill);
  f.ledge(a-.314,b+.324,5.338,5.499,-.203,.487,light);
  f.ledge(a-.387,b+.395,5.461,5.62,-.274,.592,grey);
  for(let i=0;i<33;i++){
    const x=a-.234+.211*i;
    f.ledge(x,x+.126,5.302,5.433,.327,.532,ashlar);
  }
  f.ledge(a+.517,b-.517,4.478,4.739,d-.188,.178,plinth);
  for(const sign of [-1,1]) {
    const u=c+2.89*sign;
    f.ledge(u-.301,u+.302,.128,5.389,-.421,.269,facing);
    f.ledge(u-.338,u+.337,.146,.827,-.391,.337,grey);
    f.ledge(u-.344,u+.338,4.926,5.239,-.291,.368,ashlar);
    f.ledge(u-.21,u+.197,.818,4.951,.226,.341,sill);
    const m=c+sign*2.17;
    f.ledge(m-.439,m+.443,z,4.64,d-.092,-.341,plinth);
    f.ledge(m-.371,m+.366,z,4.523,-.368,-.272,grey);
    f.ledge(u-.152,u+.146,.792,4.936,.307,.38,ashlar);
    for(let i=1;i<8;i++)f.panel(u-.141,u+.14,z+i*.51,z+i*.51+.018,.393,seam);
  }
  f.ledge(c-r,c+r,4.528,4.661,d-.094,.275,stone);
  inside(f,c,r,z,d,4.499);
  f.panel(c-r,c+r,z,4.52,d,pane);
  for(const q of [-r,-.896,0,.896,r]) {
    const high=q===0?2.971:4.532;
    f.ledge(c+q-.057,c+q+.057,z,high,d-.086,d+.082,darkBronze);
  }
  for(const y of [z+.018,1.86,2.925,3.052,4.423])
    f.ledge(c-r,c+r,y,y+.077,d-.099,d+.056,copper);
  for(const s of [-1,1]){
    const x=c+s*.116;
    rod(f.at(x,z+.863,d+.144),f.at(x,z+1.433,d+.144),.023,brassColour,7);
    for(const v0 of [.899,1.393])
      rod(f.at(x,z+v0,d+.043),f.at(x,z+v0,d+.143),.021,brassColour,6);
    notice(f,c+s*.481,z+1.253,d+.047);
  }
  notice(f,c+.433,z+.387,d+.062);
  letters(f,'95',c,3.24,.432,.216,d+.043,pale);
  for(const s of [-1,1])emblem(f,c+s*4.956,4.189,.088);
  f.ledge(c-2.513,c+2.512,z-.017,z+.012,d-.036,.278,ink);
  f.ledge(c-1.831,c+1.841,4.401,4.508,d-.088,-.214,metal);
  for(const u of [c-.846,c+.848])f.ledge(u-.24,u+.232,4.383,4.424,-.647,-.343,milk);
  emitter(f.at(c,4.211,.277),5.438,14,0xffe4ad);
}
const brassColour=new M(0xa68458,.392);
export function side(f,c) {
  const h=parkStairs.frostSurrey,z=h.base+h.count*h.rise;
  stair(h,plinth,light);
  const d=-.373,r=1.084;
  inside(f,c,r,z,d,3.366);
  f.panel(c-r,c+r,z,3.396,d,pane);
  for(const x of [c-r,c,c+r])f.ledge(x-.041,x+.042,z,3.383,d-.069,d+.073,silver);
  for(const y of [z+.012,2.785,3.371])f.ledge(c-r,c+r,y,y+.111,d-.086,d+.072,aluminium);
  for(const s of [-1,1]) {
    const x=c+s*.213;
    rod(f.at(x,1.53,d+.069),f.at(x,1.53,d+.189),.019,silver,6);
    rod(f.at(x,1.527,d+.187),f.at(x,1.822,d+.187),.019,silver,6);
    notice(f,c+s*.512,2.06,d+.021);
  }
  f.ledge(c-1.251,c-1.124,1.336,1.652,-.074,.034,metal);
  f.ledge(c-r,c+r,3.462,7.053,-.453,.009,facing);
  f.ledge(c-1.657,c-r,.137,7.049,-.481,.012,facing);
  f.ledge(c+r,c+1.658,.136,7.045,-.48,.013,facing);
  joints(f,c-1.65,c+1.651,3.481,7.029,1.341,.657,.025);
  plaque(f,c,4.886,.052);
}
export function sidewalkRamp(){
  const h=parkStairs.frostNorth,top=.798,x=1114.947,t=1122.353,a=-227.386,b=-225.708;
  B(1113.473,-230.036,.119,x,b,top,plinth);
  B(1113.462,-230.087,.15,1114.011,-228.727,top,plinth);
  const at=(u,y,q)=>v(x+(t-x)*u,y,q+top-u*(top-h.base));
  quad(at(0,a,0),at(1,a,0),at(1,b,0),at(0,b,0),plinth);
  for(const y of [a,b]) {
    quad(at(0,y,0),v(x,y,.167),v(t,y,.167),at(1,y,0),grey);
    for(let i=0;i<=6;i++)
      rod(at(i/6,y,.013),at(i/6,y,1.024),.028,aluminium,7);
    for(const z of [.413,.714,1.039]) {
      rod(at(0,y,z),at(1,y,z),.03,silver,7);
      rod(at(1,y,z),at(1,y,z-.109),.03,silver,7);
      rod(at(0,y,z),v(y===a?x-.106:1113.569,y,z+top),.03,silver,7);
    }
  }
  for(const [u,y,t] of [[1113.558,-228.802,b],[1114.918,-229.948,a]]){
    for(const v0 of [y,(y+t)/2,t])rod(v(u,v0,top),v(u,v0,top+1.051),.031,aluminium,7);
    for(const z of [.423,.718,1.042])rod(v(u,y,top+z),v(u,t,top+z),.03,silver,7);
  }
}
