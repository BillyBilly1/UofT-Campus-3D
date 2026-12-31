// Low projecting rooms on either north elevation, and the two inner
// courts. Striping follows the rows and access aisles in the leaf-off
// 2024 orthophoto. No individual permit numbers have been inferred.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,quad,pole,rod } from '../../core/geometry.js';
import { elevation,hip,rough,cornice,row,bay,brown,trim,cut,lead,iron,sides } from './stone.js';
const top=new M(0x797679,.0213),drive=new M(0x736f72,.0213),
  yellow=new M(0xcfb985,.0214),edge=new M(0xb4a799,.0214),
  gap=new M(0x626169,.0214),bronze=new M(0x625a54,.41),lamp=new M(0xe4d4aa,1.6);
export function bayRoom(west){
  const x=west?-59.146:59.743,y=west?86.937:87.588,
    r=west?2.947:2.697,d=west?3.254:3.048,t=7.427;
  elevation(x,y,2,()=>{
    row(-r,r,0,.051,2.596,2,1.123,.636,1.715,false,brown);
    row(-r,r,0,2.596,t,3,1.231,3.188,6.544);
    for(const h of [2.514,t-.141])cornice(-r-.048,r+.05,0,h,.284);
    for(const s of sides){
      const u=s*(r-.191);
      B(u-.194,-.136,.157,u+.195,.117,t-.461,trim);
      for(let j=0;j<11;j++)B(u-.205,-.159,.182+j*.571,u+.203,-.077,.263+j*.571,cut);
      elevation(s*r,0,s>0?1:3,()=>{
        const a=s>0?0:-d,b=s>0?d:0;
        bay(a,b,0,.063,2.601,1.16,.618,1.698,false,brown);
        bay(a,b,0,2.601,t,1.236,3.173,6.541);
        for(const h of [2.509,t-.141])cornice(a,b,0,h,.257);
      });
    }
    rough(-r,r,0,1.798,2.248);
    rough(-r,r,0,6.802,7.039);
    hip(-r-.367,r+.367,-.388,d+.29,t+.053,9.719,1.819,1.775);
    for(const u of [-1.117,1.148])B(u-.086,1.39,9.683,u+.086,1.939,9.811,lead);
  });
}
function patch(a,b,c,d,h,m){
  quad(new V(a,b,h),new V(c,b,h),new V(c,d,h),new V(a,d,h),m);
}
function strip(x,y,u,v,w,m,z=.146){
  const l=Math.hypot(u-x,v-y),a=(v-y)/l*w*.5,b=(x-u)/l*w*.5;
  quad(new V(x+a,y+b,z),new V(u+a,v+b,z),new V(u-a,v-b,z),new V(x-a,y-b,z),m);
}
function stalls(x,y,n,dx,dy,span,width,skip=[]){
  const p=(i,u)=>[x+i*width*dx-u*dy,y+i*width*dy+u*dx];
  strip(...p(0,0),...p(n,0),.078,yellow);
  for(let j=0;j<=n;j++){
    if(!skip.includes(j))strip(...p(j,0),...p(j,span),.081,yellow);
    if(j===n||skip.includes(j)||skip.includes(j+1))continue;
    const [u,v]=p(j+.5,span-Math.sign(span)*.537);
    patch(u-.419,v-.359,u+.417,v+.359,.144,gap);
    for(const o of [-.117,.118])strip(u+o-.119*dx,v-.147*dy,u+o+.118*dx+.01,v+.148*dy,.065,yellow,.151);
  }
}
function access(a,b,c,d){
  const w=c-a,h=d-b;
  for(let j=-h+.721;j<w;j+=1.17){
    const p=Math.max(j,.052),q=Math.min(j+h,w-.061);
    if(q>p)strip(a+p,b+p-j,a+q,b+q-j,.114,yellow,.149);
  }
  for(const x of [a,c])strip(x,b,x,d,.106,yellow);
  for(const y of [b,d])strip(a,y,c,y,.101,yellow);
}
function curb(x,y,u,v){
  const l=Math.hypot(u-x,v-y),a=(v-y)/l,b=(x-u)/l;
  strip(x,y,u,v,.233,edge,.185);
  for(const s of sides){
    const X=s*.117*a,Y=s*.117*b;
    const side=[new V(x+X,y+Y,.107),new V(u+X,v+Y,.107),new V(u+X,v+Y,.185),new V(x+X,y+Y,.185)];
    quad(...(s>0?side:side.reverse()),gap);
  }
  const n=Math.ceil(l/2.583);
  for(let j=1;j<n;j++){
    const t=x+(u-x)*j/n,z=y+(v-y)*j/n;
    strip(t-.113*a,z-.113*b,t+.113*a,z+.113*b,.022,gap,.187);
  }
}
function backLight(x,y){
  pole(x,y,.128,.927,.178,bronze,8,.149);
  pole(x,y,.924,4.148,.074,iron,8,.055);
  for(const z of [.531,.869,3.889,3.99])pole(x,y,z,z+.072,z<1?.179:.121,iron,7);
  rod(new V(x,y-.711,4.018),new V(x,y+.711,4.018),.049,iron,6);
  for(const s of sides){
    const u=y+s*.691;
    pole(x,u,4.003,4.176,.118,bronze,8,.157);
    pole(x,u,4.15,4.637,.157,lamp,8,.231);
    pole(x,u,4.634,4.767,.259,bronze,8,.083);
    pole(x,u,4.722,4.896,.063,iron,7);
    for(let j=0;j<4;j++){
      const t=j*Math.PI/2;
      const P=(r,z)=>new V(x+r*Math.sin(t),u+r*Math.cos(t),z);
      rod(P(.162,4.159),P(.231,4.643),.019,bronze,5);
    }
  }
}
function rearWest(){
  patch(-43.779,47.939,-3.521,83.681,.133,drive);
  patch(-65.138,83.681,-3.521,88.163,.133,drive);
  patch(-38.964,88.163,-14.541,117.391,.133,top);
  patch(-32.236,117.391,-24.419,126.217,.133,top);
  for(const [x,y,n,width,span] of [[-38.619,78.561,2,2.959,5.549],[-38.617,86.759,11,2.712,5.779],
    [-23.945,79.453,3,2.883,-5.698],[-20.861,88.157,2,2.735,-6.021],[-20.438,104.281,5,2.57,-6.153],
    [-41.647,52.436,6,2.791,5.369]]){
    stalls(x,y,n,0,1,-span,width);
  }
  stalls(-22.016,74.578,5,1,0,-5.132,2.815);
  access(-24.873,69.526,-22.029,74.567);
  access(-7.882,69.589,-4.944,74.617);
  access(-38.54,84.374,-33.32,86.729);
  curb(-38.964,88.081,-38.964,117.391);
  curb(-38.967,117.413,-32.478,117.41);
  curb(-32.246,117.708,-32.242,126.139);
  curb(-24.411,117.708,-24.414,126.138);
  curb(-24.348,117.411,-19.799,117.411);
  for(const x of [-37.91,-33.051])for(const y of [87.747,92.747,97.749,102.715,107.492,112.249]){
    B(x-.453,y-.113,.126,x+.407,y+.101,.173,gap);
  }
}
function rearEast(){
  patch(3.52,47.939,44.784,84.501,.133,drive);
  patch(3.52,84.501,73.413,91.437,.133,drive);
  patch(18.222,91.437,73.413,118.17,.133,top);
  patch(24.277,118.17,73.413,126.619,.133,top);
  patch(65.48,64.107,74.821,84.501,.133,drive);
  patch(71.335,44.417,74.767,64.107,.145,drive);
  patch(74.821,63.531,77.116,84.501,.133,drive);
  patch(73.413,84.501,77.116,93.431,.133,drive);
  patch(66.571,42.492,70.516,64.12,.136,top);
  for(const [x,y,n,width,span] of [[38.975,50.991,5,2.717,-5.728],
    [40.537,65.518,2,2.797,-5.514],[36.787,70.939,3,2.759,-5.709],
    [40.483,79.441,2,2.717,-5.272],[24.751,52.272,5,2.732,5.531],[24.171,71.319,7,2.663,5.445]]){
    stalls(x,y,n,0,1,-span,width);
  }
  stalls(33.021,89.019,13,1,0,5.768,2.91,[6,7,10]);
  stalls(32.916,108.283,12,1,0,-5.934,3.078);
  stalls(32.916,108.28,12,1,0,5.331,3.078);
  stalls(33.243,125.91,11,1,0,-5.621,2.947);
  access(15.014,66.364,24.001,68.921);
  access(32.814,86.196,38.602,88.471);
  access(49.706,89.346,55.157,94.609);
  access(61.328,89.213,64.641,94.572);
  curb(73.423,94.176,73.421,125.312);
  curb(24.288,126.386,24.282,118.309);
  curb(24.265,118.19,19.76,118.194);
  for(const x of [32.921,59.413])backLight(x,108.287);
  backLight(32.961,88.779);
}
export function rearGrounds(){
  rearWest();
  rearEast();
  for(const s of sides){
    const x=4.872*s;
    B(x-.48,54.317,.117,x+.48,69.182,.171,edge);
    for(let i=0;i<11;i++)B(x-.48,54.5+i*1.412,.166,x+.48,54.518+i*1.412,.175,gap);
    for(const j of [0,1,2]){
      const y=53.165+j*6.476;
      B(x-.18,y-.448,.132,x+.18,y+.449,.149,iron);
      for(let k=0;k<7;k++)B(x-.159,y-.384+k*.118,.148,x+.156,y-.351+k*.118,.157,bronze);
    }
  }
}
