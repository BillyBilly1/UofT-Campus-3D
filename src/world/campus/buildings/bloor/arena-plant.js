// The street-level south addition covers the mains. Its three fans, raised
// condenser and the flagstone perimeter can be seen from the stands.
// The separate north plant has a raised spine, return and service tank.
import { B, M, v, rod, quad, tri, pair, span } from './detail.js';
import { plate } from '../park-east/common.js';
import { galv, iron, black, cast, porcelain } from './arena-brick.js';
import { flue } from '../flues.js';
import { fit } from '../quad/core/fittings.js';
import { wingSouth, wingNorth } from './arena-doors.js';

const gravel=new M(0x675f5a,.0214),seam=new M(0x77716a,.19),
  vent=new M(0x4e5052,.41), slip=new M(0xb7b2a5,.0214),metal=new M(0xc4c2bb,.45),
  intake=new M(0x43494d,.399), duct=new M(0x9d9998,.361), hood=new M(0xadaaa1,.44),
  inside=new M(0x21262a,.16), cool=new M(0xb7b6b3,.42);
function rim(p,h){
  for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length];
    span(a,b,w=>{
      B(0,.057,h-.038,w,.224,h+.235,seam);
      B(0,.061,h+.184,w,.239,h+.254,galv);
      for(let x=.883;x<w-.021;x+=1.181)B(x,.054,h+.201,x+.016,.255,h+.273,iron);
    });
  }
}
function pads(x,y,u,t,h,n=1){
  span([x,y],[u,t],w=>{
    B(0,-.279*n,h-.022,w,.279*n,h+.024,seam);
    for(let a=0;a<w-.016;a+=.587)for(let j=0;j<n;j++){
      const b=(j-n/2)*.558;
      B(a,b+.006,h+.021,Math.min(w,a+.578),b+.554,h+.064,slip);
    }
  });
}
// Real open fan throats with hub, blade pitch, ring and concentric guards.
function fan(fine){
  const a=(r,i,z)=>v(Math.cos(i)*r,Math.sin(i)*r,z);
  const n=fine?24:12;
  for(let j=0;j<n;j++){
    const s=Math.PI*2*j/n,t=Math.PI*2*(j+1)/n;
    tri(v(0,0,0),a(.488,s,0),a(.488,t,0),inside);
    quad(a(.485,s,.101),a(.462,s,.114),a(.462,t,.114),a(.485,t,.101),metal);
    quad(a(.461,s,.008),a(.461,s,.111),a(.461,t,.111),a(.461,t,.008),vent);
    quad(a(.484,s,.006),a(.484,t,.006),a(.484,t,.101),a(.484,s,.101),cool);
    if(fine)for(const r of [.193,.284,.373,.439])
      quad(a(r,s,.125),a(r+.009,s,.125),a(r+.009,t,.125),a(r,t,.125),porcelain);
  }
  rod(v(0,0,.011),v(0,0,.121),.123,cool,fine?14:7);
  for(let i=0;i<6;i++){
    const x=Math.PI*i/3;
    quad(a(.092,x,.063),a(.454,x+.081,.031),a(.397,x+.491,.089),a(.109,x+.707,.095),hood);
    if(fine)rod(a(.109,x,.135),a(.479,x,.135),.008,galv,4);
  }
}
function grille(x,y,z,a,b,vertical=false){
  B(x,y,z,x+a,y+b,z+.119,galv);
  B(x+.042,y+.034,z+.105,x+a-.036,y+b-.03,z+.134,black);
  const width=vertical?a:b;
  for(let d=.071;d<width-.04;d+=.083){
    if(vertical)B(x+d,y+.023,z+.129,x+d+.027,y+b-.022,z+.161,duct);
    else B(x+.02,y+d,z+.131,x+a-.024,y+d+.026,z+.169,duct);
  }
  B(x+a/2-.027,y,z+.132,x+a/2+.027,y+b,z+.194,metal);
}
function conduit(a,b,z,width,height){
  span(a,b,w=>{
    const r=width/2;
    B(-.043,-r,z,w+.043,r,z+height,duct);
    const count=Math.max(1,Math.round(w/1.231));
    for(let k=0;k<=count;k++){
      const x=k*w/count;
      B(x-.021,-r-.029,z-.024,x+.021,r+.029,z+height+.031,cool);
      if(k%3===0){
        for(const s of pair)B(x-.069,s*r-.039,6.101,x+.072,s*r+.031,z+.061,iron);
        B(x-.091,-r-.128,z-.068,x+.081,r+.143,z,galv);
      }
    }
    for(const s of pair)B(0,s*r-.022,z+height-.051,w,s*r+.026,z+height+.014,galv);
  });
}
function southPlant(){
  const z=7.911;
  plate(wingSouth,z,gravel);
  rim(wingSouth,z);
  pads(711.477,454.814,722.952,454.814,z);
  pads(722.692,451.059,722.692,454.56,z);
  pads(722.401,450.796,729.959,450.796,z);
  pads(729.675,451.076,729.675,455.037,z);
  pads(722.977,454.814,729.461,454.814,z);
  pads(725.914,451.073,725.914,454.527,z);
  pads(710.842,454.579,712.013,454.579,z,3);
  for(const x of [723.432,724.499]){
    B(x-.109,451.685,z-.046,x+.11,453.996,z+.222,seam);
    B(x-.131,451.676,z+.206,x+.131,454.034,z+.261,duct);
  }
  for(const x of [726.71,728.971]){
    B(x-.169,450.883,z-.048,x+.166,454.997,8.302,iron);
    B(x-.146,450.879,8.241,x+.15,455.097,8.347,galv);
  }
  B(726.624,451.025,8.331,729.063,455.013,9.059,hood);
  B(726.681,451.221,9.046,728.971,454.617,9.364,metal);
  B(726.802,451.398,9.338,728.782,453.881,10.068,porcelain);
  for(const y of [451.453,452.587,453.801,454.578]){
    B(726.669,y,8.344,729.078,y+.038,9.363,galv);
    B(726.787,y,9.355,728.797,y+.028,y<454?10.077:9.399,cool);
  }
  for(const s of pair){
    const x=727.793+s*.985;
    B(x-.029,451.456,9.389,x+.037,453.817,9.949,intake);
    for(let j=0;j<17;j++){
      const y=451.48+j*.143;
      B(x-.047,y,9.397,x+.059,y+.032,9.969,metal);
    }
  }
  for(const y of [451.916,452.661,453.405])fit(fan,v(727.785,y,10.069),0,.75,.75,62);
  grille(726.847,454.117,9.353,1.922,1.019,true);
  grille(727.046,455.144,8.681,1.749,.825);
  for(const [x,y,h] of [[714.74,447.877,.494],[715.519,447.79,.447],[711.521,455.011,.704],[730.018,453.019,.443]])
    flue(x,y,z-.061,h,.089,{metal:true,sides:8});
  const pipe=(a,b)=>rod(a,b,.046,galv,8);
  for(const x of [723.173,724.049]){
    pipe(v(x,451.497,8.11),v(x,454.328,8.11));
    pipe(v(x,454.328,8.11),v(726.824,454.328,8.11));
  }
}
function northPlant(){
  const z=6.033;
  plate(wingNorth,z,gravel);rim(wingNorth,z);
  const padsN=[[712.383,540.604,719.355,540.647],[719.134,537.181,719.131,540.465],
    [723.619,540.487,741.073,540.681],[741.507,537.211,741.507,541.028],
    [743.829,541.178,753.838,541.272],[744.116,537.521,753.877,537.536]];
  for(const row of padsN)pads(...row,z,2);
  // Concrete curb, dark gridded cooler and access walk at the eastern end.
  B(744.131,537.526,z-.041,753.557,541.328,6.731,cast);
  B(744.481,537.772,6.663,753.148,541.089,7.142,iron);
  B(744.357,537.706,7.124,753.27,541.141,7.239,duct);
  B(745.391,538.112,7.223,751.881,540.827,9.075,vent);
  for(let i=0;i<5;i++){
    grille(745.414+i*1.274,538.131,9.072,1.269,2.634,true);
    for(let j=0;j<12;j++){
      const t=7.232+j*.143;
      B(745.478+i*1.271,538.033,t,746.672+i*1.271,538.126,t+.065,duct);
    }
  }
  for(const x of [744.498,752.261]){
    B(x,537.981,7.221,x+.615,540.913,7.317,metal);
    for(const y of [538.024,539.598,540.836])rod(v(x+.315,y,7.278),v(x+.315,y,8.296),.029,galv,6);
    for(const h of [7.739,8.282])rod(v(x+.315,537.988,h),v(x+.315,540.849,h),.025,galv,6);
  }
  // The tall central unit has a pair of offset returns behind the east
  // exhaust. The lower broad silver box terminates at the two south elbows.
  for(const [a,b,z0,h] of [[716.348,723.614,6.801,9.637],[725.768,731.427,6.489,9.242],
    [731.578,734.006,6.511,8.806],[734.196,741.133,6.574,8.629]]){
    B(a+.191,538.441,z,b-.192,540.861,z0,iron);
    B(a,538.076,z0,b,540.849,h,hood);
    B(a-.049,538.023,h-.104,b+.052,540.905,h+.055,cool);
    const count=Math.round((b-a)/.873);
    for(let j=0;j<=count;j++){
      const x=a+j*(b-a)/count;
      B(x-.024,538.049,z0-.024,x+.032,540.876,h+.082,metal);
    }
    for(let j=0;j<18;j++){
      const t=z0+(h-z0)*(.11+.04*j);
      B(a+.084,540.844,t,b-.063,540.908,t+.049,galv);
    }
  }
  for(const [x,y,s] of [[716.822,538.665,1.252],[722.448,538.889,1.439],[726.982,538.724,1.112],
    [731.317,539.228,1.31],[741.873,538.687,1.018]]){
    conduit([x,536.278],[x,y],7.141,s,1.168);
  }
  conduit([710.894,536.871],[717.712,536.871],7.362,1.002,1.014);
  conduit([723.254,536.823],[733.158,536.823],7.222,.926,.812);
  conduit([733.028,537.119],[742.994,537.119],7.471,1.414,1.252);
  for(let j=0;j<4;j++)fit(fan,v(726.641+j*1.299,539.478,9.304),0,1.051,1.051,67);
  grille(716.797,538.498,9.696,4.797,1.857,true);
  grille(722.219,538.498,9.696,.957,1.933);
  // Keep the small north vent between the equipment and parapet.
  // At y=540.186 its entire open liner was buried in the cooler.
  for(const [x,y] of [[713.629,539.947],[714.617,540.068],[739.834,541.326],[743.067,541.16]])
    flue(x,y,z-.112,1.251,.151,{metal:true,sides:10});
  for(const x of [712.455,712.816,713.193]){
    rod(v(x,537.127,7.313),v(x,540.841,7.313),.067,galv,8);
    rod(v(x,540.792,7.313),v(x,540.792,6.053),.066,galv,8);
  }
}
export function plant(){
  southPlant();
  northPlant();
}
