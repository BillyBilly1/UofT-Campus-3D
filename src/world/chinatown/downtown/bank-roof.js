// 2023 CanElevation cross sections and 2025 orthophotography have two
// very different roofs. The rear leaf and both sloping bulkheads are
// absent from the single-height planning solid. Equipment internals,
// service hardware and the obstructed alley doors remain provisional.
import {M,v,B,quad,pole,rod,section,roofPanel,iron,zinc,tin,cream,panel,windowGlass,daylight} from '../spadina-south/kit.js';
import {brick,concrete} from '../buildings/china-blocks.js';
import {width as W,mainDepth as D,annexDepth as R} from './bank-plan.js';
const earth=brick(0x8b4d3c),sun=brick(0x9e5943),paint=new M(0xc4c1ae,.34),
      felt=new M(0x494747,.27),roll=new M(0x514f50,.278),tape=new M(0x706b68,.32),
      curve=new M(0x635353,.26),supply=new M(0xd9d5cc,.362),seam=new M(0x85807b,.277),
      returnAir=new M(0xd4cdc2,.41),shadow=new M(0x302e2b,.274),dark=new M(0x493934,.286),
      casing=new M(0x8b8a7d,.327),yellow=new M(0xd8b348,.36),con=concrete(0x83796f);
const Z=10.795,H=7.985;
// Two attached service stair heads. Measured at d=7.4, 9.45 and 10.73;
// the raised edge faces the lane, with a dark folded apron at the foot.
function head(l,r,start,end,h){
  const f=(x,d,z=0)=>v(x,d,Z+.083+(h-Z-.083)*(d-start)/(end-start)+z);
  const foot=(x,d)=>v(x,d,Z);
  quad(f(l,start),f(r,start),f(r,end),f(l,end),curve);
  for(const [a,b] of [[l,r],[r,l]]){
    const y=a===l?start:end,d=a===l?end:start;
    quad(foot(a,d),foot(a,y),f(a,y),f(a,d),earth);
    quad(foot(a,y),foot(b,y),f(b,y),f(a,y),a===l?dark:sun);
    rod(f(a,start,.029),f(a,end,.029),.037,seam,6);
    rod(f(a,y,.023),f(b,y,.023),.034,zinc,6);
  }
  for(let i=1;i<7;i++){
    const x=l+(r-l)*i/7;
    rod(f(x,start,.012),f(x,end,.012),.014,tape,5);
  }
  const a=(l+r)*.5;
  B(a-.461,end,Z+.176,a+.461,end+.097,h-.189,iron);
  B(a-.422,end+.094,Z+.211,a+.407,end+.113,h-.228,casing);
  B(a-.373,end+.09,Z+1.003,a-.242,end+.18,Z+1.051,zinc);
  B(a-.635,end-.367,Z+.016,a+.665,end+.342,Z+.171,con);
}
function duct(x,y,u,t,b,w,rise){
  const len=Math.hypot(u-x,t-y);
  section(v(x,y),v(u,t),()=>{
    const q=w/2;
    B(-.012,-q,b,len+.012,q,b+rise,supply);
    for(let i=0;i<=len+.013;i+=.777){
      B(i-.012,-q-.018,b-.008,i+.012,q+.018,b+rise+.018,seam);
      if(i+.12>=len)continue;
      B(i-.072,-q-.071,Z+.012,i+.066,q+.083,b-.005,iron);
      for(const d of [-q,q])B(i-.053,d-.052,Z-.01,i+.049,d+.041,b+.053,tin);
    }
  });
}
function chiller(x,y,w,d,b,top,fans){
  B(x+.047,y+.046,Z,x+w-.054,y+d-.036,b-.016,shadow);
  B(x,y,b-.035,x+w,y+d,b+.056,seam);
  B(x+.018,y+.024,b+.054,x+w-.019,y+d-.019,top-.064,returnAir);
  B(x-.026,y-.027,top-.068,x+w+.028,y+d+.03,top,paint);
  for(const side of [-1,1]){
    const a=x+(side>0?w:0);
    B(a-.023,y+.111,b+.12,a+.023,y+d-.112,top-.126,iron);
    for(let z=b+.16;z<top-.135;z+=.063)
      B(a-.041,y+.106,z,a+.041,y+d-.107,z+.021,casing);
  }
  for(let i=0;i<fans;i++){
    const a=x+.5*w,k=y+d*(i+.5)/fans,r=Math.min(w,d/fans)*.388;
    pole(a,k,top-.001,top+.047,r+.032,seam,22);
    pole(a,k,top+.046,top+.052,r,iron,22);
    for(let j=0;j<7;j++){
      const t=2*j*Math.PI/7;
      const p=(s,q,h)=>v(a+s*r*Math.cos(t)-q*r*Math.sin(t),k+s*r*Math.sin(t)+q*r*Math.cos(t),top+h);
      quad(p(.136,-.053,.082),p(.841,-.086,.064),p(.916,.16,.095),p(.193,.092,.088),casing);
    }
    pole(a,k,top+.057,top+.105,.082,zinc,9);
    for(let j=-4;j<=4;j++){
      const u=r*j*.186,s=Math.sqrt(r*r-u*u)+.004;
      rod(v(a+u,k-s,top+.119),v(a+u,k+s,top+.119),.009,tin,5);
    }
    rod(v(a-r-.017,k,top+.121),v(a+r+.017,k,top+.121),.014,zinc,5);
  }
}
function air(){
  head(.012,2.852,6.199,10.892,13.243);
  head(23.187,W-.011,6.307,10.948,13.296);
  chiller(2.183,5.219,1.732,2.121,11.149,12.338,1);
  chiller(2.429,9.137,1.226,1.895,11.108,12.405,1);
  chiller(19.079,6.036,2.302,2.859,11.211,13.044,2);
  chiller(19.364,9.372,1.915,1.878,11.153,12.127,1);
  chiller(19.219,13.101,2.28,1.516,11.143,12.086,2);
  duct(3.878,6.174,5.771,6.211,11.244,1.177,.738);
  duct(5.406,6.794,5.377,11.937,11.251,1.17,.751);
  duct(3.656,10.091,4.811,10.092,11.201,.716,.634);
  duct(21.593,6.593,21.6,9.888,11.506,.981,.627);
  duct(20.46,11.247,20.488,13.149,11.347,1.079,.699);
  duct(21.097,14.7,21.117,16.335,11.044,.876,.755);
  duct(20.699,16.138,17.098,16.159,11.029,.673,.654);
  duct(17.109,16.158,15.924,15.52,11.024,.659,.634);
  B(15.247,14.939,Z-.016,15.957,16.092,11.769,tin);
  // Gas riser spine bounded by a squared U around the open field.
  const gas=[[2.862,5.316],[3.162,12.314],[6.69,12.314],[6.69,5.263],[19.02,5.263],[19.02,16.763],[21.922,16.763]];
  for(let i=1;i<gas.length;i++){
    const [x,y]=gas[i-1],[u,t]=gas[i],n=Math.ceil(Math.hypot(u-x,t-y)/1.637);
    rod(v(x,y,11.069),v(u,t,11.069),.037,yellow,7);
    pole(u,t,11.014,11.151,.061,tape,8);
    for(let j=0;j<n;j++){
      const a=x+(u-x)*(j+.52)/n,d=y+(t-y)*(j+.52)/n;
      B(a-.113,d-.087,Z+.009,a+.109,d+.087,10.941,iron);
      pole(a,d,10.933,11.071,.036,zinc,6);
    }
  }
  for(const [x,y,h] of [[8.861,7.37,.17],[12.447,3.781,.28],[15.73,8.166,.34],[17.227,6.72,.19],[14.119,10.446,.26]]){
    pole(x,y,Z,Z+h,.12,tin,9);
    pole(x,y,Z+h-.034,Z+h+.012,.174,zinc,10);
    pole(x,y,Z+h+.011,Z+h+.022,.108,iron,9);
  }
}
// Camera coverage of the lane is incomplete. Keep the measured set-down,
// corner breaks, brick joints and access hardware distinct from the front.
function rear(){
  section(v(W,R),v(0,R),w=>{
    const l=1.019,r=2.331;
    B(0,.013,-.15,l,.271,2.661,sun);
    B(r,.013,-.15,12.38,.271,2.661,earth);
    B(13.77,.013,-.15,23.027,.271,2.661,earth);
    B(24.501,.013,-.15,w,.271,2.661,sun);
    B(0,.012,2.661,w,.274,4.21,earth);
    for(const [a,b] of [[l,r],[12.38,13.77],[23.027,24.501]]){
      B(a-.02,.048,.024,b+.02,.201,2.666,iron);
      B(a+.063,.031,.16,b-.062,.05,2.535,dark);
      for(const x of [a+.167,b-.167])B(x-.018,-.029,.345,x+.018,.03,2.391,tape);
      B(a+.076,-.011,.152,b-.074,.03,.362,zinc);
      B(a+.119,-.081,1.033,a+.297,.035,1.085,tin);
      B(a-.11,-.214,2.672,b+.11,.085,2.744,seam);
      B(a+.24,-.103,2.794,a+.648,.026,2.991,iron);
      B(a+.29,-.119,2.819,a+.586,-.107,2.974,daylight);
    }
    B(0,.012,4.21,w,.305,4.887,sun);
    B(0,.012,6.385,w,.305,H+.262,earth);
    let prev=0;
    for(const [a,b,n] of [[1.127,3.836,3],[5.332,7.677,2],[11.052,14.172,3],[18.967,20.429,2],[22.387,25.466,3]]){
      B(prev,.012,4.887,a,.305,6.385,earth);
      B(a,.747,4.881,b,.882,6.396,shadow);
      for(let i=0;i<=n;i++){
        const x=a+(b-a)*i/n;
        B(x-.032,.066,4.886,x+.031,.221,6.386,iron);
        if(i)panel(x-(b-a)/n+.025,x-.024,.126,4.912,6.38,windowGlass);
      }
      B(a,-.067,4.812,b,.169,4.927,con);
      B(a,.057,5.98,b,.16,6.018,seam);
      prev=b;
    }
    B(prev,.012,4.887,w,.305,6.385,earth);
    for(const x of [.576,9.765,17.351,25.988]){
      pole(x,-.061,.142,H+.177,.056,tape,9);
      for(let t=.489;t<H;t+=1.743)pole(x,-.061,t,t+.037,.074,tin,9);
      rod(v(x,-.061,.239),v(x,-.194,.109),.061,iron,8);
    }
  });
}
export function bankEnvelope(){
  // Solid service volume between the working showrooms and lower annex.
  B(.227,7.719,-.106,W-.236,D-.231,Z-.084,dark);
  B(.209,D-.232,-.082,W-.198,R-.90,H-.035,earth);
  B(0,D-.223,-.027,W,D,Z+.241,earth);
  for(const x of [0,W-.234]){
    B(x,3.251,-.099,x+.234,D-.218,Z+.198,sun);
    B(x,D,-.098,x+.234,R,H+.257,earth);
  }
  for(const [y,t,h] of [[.148,D-.191,Z],[D,R-.102,H]]){
    B(.157,y,h-.144,W-.166,t,h,felt);
    const n=Math.ceil((t-y)/.974);
    for(let i=0;i<n;i++){
      const a=y+(t-y)*i/n,b=y+(t-y)*(i+1)/n;
      roofPanel(.166,W-.165,a,b-.019,h+.009,i%3?felt:roll);
      roofPanel(.161,W-.16,b-.019,b,h+.011,tape);
    }
    for(const x of [-.029,W-.271])B(x,y-.008,h+.157,x+.302,t+.036,h+.268,tape);
    B(-.046,t-.022,h+.216,W+.04,t+.219,h+.308,seam);
  }
  B(-.054,-.109,Z+.213,W+.043,.243,Z+.306,iron);
  B(0,.128,Z-.015,W,.289,Z+.232,sun);
  B(0,0,Z+.102,W,.179,Z+.216,earth);
  rear();
  air();
}
