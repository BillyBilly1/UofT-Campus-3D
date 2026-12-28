// The two dark cap membranes have different widths and a short
// pinched transition. The roof gives way on four sides to attic lights,
// two front bays, paired return stacks and a rear clerestory.
import {B,V,M,X,Y,Z,line,face,quad,turn,stroke,red} from '../../robarts/sussex-detail.js';
import {cut,zinc,iron} from '../../robarts/huron-detail.js';
import {roofSlate} from '../../../../../engine/materials/masonry.js';
import {houseWall as wall,triangle,gableRoof,sheet,vent,tar,drip,directions} from './fabric.js';
import {stack,glassCap} from './washington-roof.js';
import {north,south,pale,base,white,black} from './daniels-arches.js';

const slate=new M(0x424146,roofSlate),older=new M(0x514d4b,roofSlate),sheeting=new M(0x3c3b40,0.233);
const roll=new M(0x5b595c,0.324),copper=new M(0x6c645d,0.361),slip=new M(0x39383a,0.164);
const dark=red(0x663a30),fired=red(0x864832);
const front=1.468,l=10.434,r=16.504,h=11.591,z=8.692;
const edgeNorth=north-0.151,edgeSouth=south+0.154;
const back=21.774;
function slope(a,b,c,d,m){
  quad(a,b,c,d,m);
  const n=Math.max(3,Math.round((c.z-a.z)/0.237));
  const inset=Z.scale(0.009);
  const lerp=(u,v,t)=>u.add(v.sub(u).scale(t)).add(inset);
  for(let i=1;i<n;i++){
    const p=i/n,q=p+0.008;
    quad(lerp(a,d,p),lerp(b,c,p),lerp(b,c,q),lerp(a,d,q),slip);
  }
}
function leadRoll(a,b,r=0.047){
  line(a.x,a.y,a.z,b.x,b.y,b.z,r,roll,6);
}
function westField(){
  // Broad gables run into this pitch. Leave three low openings, with
  // short exposed fields between them and behind the paired lights.
  const a=new V(edgeNorth,front,9.691),b=new V(edgeSouth,front,9.691);
  const c=new V(r,4.248,h),d=new V(l,4.248,h);
  slope(a,b,c,d,slate);
  leadRoll(a,d);leadRoll(b,c);
  const p=new V(10.412,-0.108,z),q=new V(16.458,-0.108,z);
  const s=new V(16.458,front,9.691),t=new V(10.412,front,9.691);
  const u=new V(11.973,front,9.691),v=new V(14.925,front,9.691);
  const e=new V(11.973,-0.108,z),f=new V(14.925,-0.108,z);
  slope(p,e,u,t,slate);slope(f,q,s,v,slate);
  quad(e,f,f.add(new V(0,0.408,0.251)),e.add(new V(0,0.408,0.251)),sheeting);
  for(const [a,b] of [[p,t],[q,s]]){
    leadRoll(a,b);
    const o=a.add(new V(0,0.137,0));
    const w=o.add(Y.scale(front+0.101));
    quad(o,b,w,w,slate);quad(w,b,o,o,slate);
  }
  for(const [a,b] of [[edgeNorth,10.488],[16.401,edgeSouth]]){
    B(a,0.073,8.672,b,front,8.749,pale);
    const u=a<11?a+0.127:b-0.116;
    B(u-0.067,0.085,z-0.044,u+0.071,front+0.126,9.774,pale);
    B(a,0.154,9.617,b,front+0.131,9.753,white);
    for(const v of [0.301,0.617,0.929,1.254])B(u-0.076,v-0.015,z,u+0.084,v+0.024,9.663,base);
  }
}
function dormer(x,width,z,seed){
  const a=x-width/2,b=x+width/2;
  const m=cut(x,width-0.428,z+0.191,z+1.011,{trim:white,depth:0.175,split:z+0.623,
    room:1.341,count:2,drape:seed===3?'parted':'slat',sill:false});
  wall(a,b,z-0.105,z+1.189,pale,[m],6661+seed,0.274);
  for(const u of [a,b]){
    B(u-0.044,0.235,z-0.066,u+0.046,1.941,z+1.107,pale);
    B(u-0.056,0.191,z-0.037,u+0.064,0.291,z+1.107,white);
  }
  B(a-0.076,0.047,z-0.146,b+0.076,0.726,z+0.031,roll);
  drip(a-0.038,b+0.039,0.273,z+0.071,0.154,0.137,white);
  triangle(x,0.198,z+1.106,width/2,0.673,pale);
  gableRoof(x,0.071,2.091,z+1.183,z+1.881,width+0.33,slate,roll);
}
function flank(northern){
  const h0=northern?0:1;
  const span=back-front,depth=northern?l-edgeNorth:edgeSouth-r;
  const centres=northern?[back-10.034,back-6.971]:[6.754-front,10.038-front];
  const t=northern?back-19.083:4.248-front,u=northern?back-4.248:19.083-front;
  const face=northern?edgeNorth:edgeSouth;
  turn(face,northern?back:front,northern?3:1,()=>{
    const p=new V(0,0,z),q=new V(span,0,z),c=new V(u,depth,h),d=new V(t,depth,h);
    // The centre of each window is below the original roof plane.
    // Subdivide the strip along the jambs to keep the spaces behind open.
    let a=0;
    for(let i=0;i<2;i++){
      const centre=centres[i],width=(i===0?1.585:1.471);
      const b=centre-width/2,upper=b+width;
      slope(a?new V(a,0,z):p,new V(b,0,z),new V(b,depth,h),a?new V(a,depth,h):d,slate);
      const distance=depth*0.48,z2=z+(h-z)*0.48;
      slope(new V(b,distance,z2),new V(upper,distance,z2),new V(upper,depth,h),new V(b,depth,h),slate);
      dormer(centre,width,z+0.069,h0*2+i);
      a=upper;
    }
    slope(new V(a,0,z),q,c,new V(a,depth,h),slate);
    leadRoll(p,d);leadRoll(q,c);
    for(const k of [0,span]){
      if((northern&&k===span)||(!northern&&k===0)){
        // Small vertical return below the transverse roof edge.
        const u=k===span?-1:1;
        const p=new V(k,0,z),q=new V(k,0,9.691),r=new V(k+u*2.756,depth,h);
        if(u===1)quad(p,r,q,q,slate);else quad(p,q,r,r,slate);
        quad(q,new V(k+u*0.037,0.003,z),r,r,slate);
      }
    }
    B(0,-0.036,z-0.083,span,0.217,z+0.028,roll);
    for(let i=0;i<7;++i)B(i*span/7-0.041,-0.066,z-0.127,i*span/7+0.036,0.261,z+0.051,copper);
  });
}
function crowns(){
  const a=new V(l,4.248,h),b=new V(r,4.248,h),v=new V(l,19.083,h),u=new V(r,19.083,h);
  const p=new V(l,10.826,h),q=new V(r,10.826,h);
  const t=new V(l+0.634,11.813,h-0.324),s=new V(r-0.538,11.813,h-0.324);
  const k=new V(l,12.719,h-0.042),j=new V(r,12.719,h-0.042);
  quad(a,b,q,p,sheeting);quad(p,q,s,t,tar);quad(t,s,j,k,older);quad(k,j,u,v,sheeting);
  for(const [pt,qt] of [[p,t],[q,s],[t,k],[s,j],[a,b],[b,u],[u,v],[v,a],[t,s]])leadRoll(pt,qt);
  for(const [x,y] of [[l,t],[r,s]]){
    const q=new V(x,11.813,h);
    const a=new V(x,10.826,h),b=new V(x,12.719,h-0.042);
    if(x===l)quad(a,y,b,q,slate);else quad(a,q,b,y,slate);
    leadRoll(q,y,0.032);
  }
  for(const x of [11.843,13.173,14.483,15.834]){
    face(new V(x,4.251,h+0.009),X.scale(0.017),Y.scale(6.503),roll);
    face(new V(x,12.814,h-0.027),X.scale(0.018),new V(0,6.151,0.043),roll);
  }
  glassCap(13.546,13.674,1.495,0.777,h-0.014);
  for(const x of [13.424,13.662])B(x-0.016,13.262,h+0.199,x+0.015,14.107,h+0.318,slip);
  for(const p of [[10.967,4.614,0.077],[11.193,4.561,0.059],[11.568,4.596,0.084]])
    vent(p[0],p[1],h,0.138,p[2],zinc);
}
function rear(){
  const p=new V(edgeSouth,back,z),q=new V(edgeNorth,back,z);
  const t=new V(r,19.083,h),s=new V(l,19.083,h);
  slope(p,q,s,t,slate);
  B(edgeNorth,back-0.217,z-0.14,edgeSouth,back+0.056,z+0.018,copper);
  // Broad almost flat return at the eastern end with the lower
  // rectangular curb, two small rising ducts and its flashing.
  const a=9.747,b=17.208,x=(a+b)/2,w=b-a;
  turn(x,back-0.205,2,()=>{
    const openings=[];
    for(const c of [-2.683,-1.65,-0.611,0.55,1.67,2.697])
      openings.push(cut(c,0.797,8.866,9.609,{trim:black,count:1,split:0,depth:0.201,
        drape:'reed',use:'study',sill:false}));
    wall(-w/2,w/2,8.621,9.761,base,openings,6671);
    for(const u of [-w/2,w/2])B(u-0.082,0,8.663,u+0.089,1.018,9.754,base);
  });
  sheet(a-0.106,b+0.091,20.52,back-0.111,9.834,older,0.959,roll);
  B(a,20.477,9.763,b,20.598,9.931,roll);
  for(const y of [19.162,19.347])vent(13.911,y,h-0.198,0.443,0.094,copper);
}
export function danielsCrown(){
  B(north-0.095,0.057,z-0.193,south+0.135,back-0.052,z-0.012,slip);
  westField();flank(true);flank(false);crowns();rear();
  stack(7.649,2.986,8.267,11.367,fired,0.568,0.876,base);
  stack(19.267,3.042,8.356,11.418,dark,0.614,0.897,base);
  stack(7.697,11.683,8.225,10.514,dark,0.542,0.764,base);
  stack(19.231,11.698,8.317,10.776,fired,0.563,0.769,base);
}
