// 1 Spadina. Work in the coordinate system of the north curtain wall.
// +X is west, +Y south. The folded studio, equipment wells and the
// research roof are offset relative to the older college's centreline.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X,Y,Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, pole, rod } from '../core/geometry.js';
import { Dice } from './design.js';
import { upperPane } from './interiors.js';
import { sedum } from './robarts/sedum.js';

const v=(x,y,z)=>new V(x,y,z);
const graphite=new M(0x33373e,0.39), steel=new M(0x848989,0.44), cap=new M(0x9b9990,0.413);
const rib=new M(0x757a7e,0.45), zinc=new M(0x51575f,0.393), concrete=new M(0xa8a497,0.0214);
const flashing=new M(0xdedfdc,0.42), plaster=new M(0xcfcbbf,0.179);
const membrane=[0xe0dfdc,0xe9e8e4,0xced1d2,0xd9dcdd].map(c=>new M(c,0.151));
const glass=new M(0xa6cad1,upperPane), blue=new M(0x6f9b9f,upperPane);
const floor=new M(0x9b9586,0.132);
const glow=new M(0xffdd94,1.729), reflector=new M(0xc6b798,0.37961);
const wood=new M(0xb28d68,0.0218);
const mid=-1.851,inner=5.553,outer=18.51;
const a=mid-outer,b=mid+outer,top=17.448;
const ring=(x,y,u,w)=>[[x,y],[x,w],[u,w],[u,y]];
const lerp=(a,b,t)=>a.add(b.sub(a).scale(t));
function roof(p,q,r,s,m){
 if(q.sub(p).cross(r.sub(p)).z<0)quad(r,q,p,r===s?p:s,m);
 else quad(p,q,r,s,m);
}
function fold(p,q,r,i){
  const normal=q.sub(p).cross(r.sub(p));
  if(normal.z<0) [q,r]=[r,q];
  // The exterior and soffit meet at a thin fascia at the lights.
  const off=Z.scale(-0.139), u=p.add(off),w=q.add(off),t=r.add(off);
  quad(p,q,r,r,membrane[i]);quad(u,t,w,w,plaster);
  quad(p,u,w,q,flashing);quad(q,w,t,r,flashing);quad(r,t,u,p,flashing);
  // Narrow standing joints on the membrane end at the diagonal crease.
  for(let j=1;j<10;j++){
    const l=lerp(p,q,j/10), k=lerp(r,q,j/10);
    const d=Z.scale(0.009);
    quad(l,k,k.add(d),l.add(d),cap);
  }
}
export function studioBack(x) {
  const t=Math.abs(x-mid);
  return v(x,7.452,top+Math.max(0,1-t/13.574)*3.559);
}
export function northFold(p,q){
  const u=studioBack(p.x),w=studioBack(q.x);
  const m=p.x<mid ? zinc : new M(0x575e63,0.401);
  roof(p,q,w,u,m);
  const down=Z.scale(-0.069);
  quad(p.add(down),u.add(down),w.add(down),q.add(down),plaster);
  for(const t of [0,0.5]){
    const l=lerp(p,q,t), r=lerp(u,w,t);
    rod(l,r,0.021,rib,4);
  }
  rod(u,w,0.058,graphite,4);
  // Metal cheek below the arris where the studio lantern meets the
  // smaller zinc pyramid. Only the lit strips stand above this apron.
  quad(w,u,v(u.x,u.y,top-0.154),v(w.x,w.y,top-0.154),zinc);
  return [u,w];
}

// Six north lights. The lower lip follows a different slope from the
// top rail and the steel end post is set in from the side of the hood.
function monitor(sign,y,h,low,high,k){
  const pt=(x,z,d=0)=>v(mid+sign*x,y+d,z);
  const z=x=>low+(high-low)*(x-inner)/(outer-inner);
  const roof=x=>low+(h-low)*(x-inner)/(outer-inner);
  const cut=(l,r,u,t,f,m,d=0)=>{
    const p=pt(l,u(l),d),q=pt(r,u(r),d),e=pt(r,t(r),d),w=pt(l,t(l),d);
    if(sign>0)quad(p,q,e,w,m);
    else quad(q,p,w,e,m);
    if(f)rod(w,e,0.057,graphite,4);
  };
  const l=inner+1.646, r=outer-0.513;
  const sill=x=>z(x)+0.048,head=x=>roof(x)-0.177;
  const jamb=k?graphite:zinc;
  cut(inner,l,z,roof,true,jamb);
  cut(l,r,z,sill,false,jamb);
  cut(l,r,head,roof,true,jamb);
  cut(r,outer,z,roof,true,jamb);
  // Plaster light shelf is recessed from the glazing. Looking down
  // through the opening one sees its underside, the studio and lights.
  for(let j=0;j<4;j++){
    const h0=j*0.25,h1=h0+0.25;
    const p=(x,t)=>pt(x,z(x)-t*t*0.911,0.119+1.074*t);
    const u=p(l,h0),q=p(r,h0),e=p(r,h1),w=p(l,h1);
    if(sign>0)quad(u,q,e,w,reflector);
    else quad(q,u,w,e,reflector);
    if(j===2)rod(u,q,0.038,glow,5);
  }
  cut(l,r,sill,head,false,glass,0.108);
  // Slung cove at the top of each daylight scoop. The inclined
  // diffuser stops short of the reflective lip, leaving a view out.
  const board=new M(0xffdd95,k===0 ? 1.833:1.471);
  const corner=(x,t)=>pt(x,head(x)-0.161-t*(head(x)-sill(x)+0.439),0.161+t*0.438);
  for(let j=0;j<5;j++){
    const f=j/5,t=(j+1)/5;
    const p=corner(l,f),q=corner(r,f),u=corner(r,t),w=corner(l,t);
    if(sign>0)quad(w,u,q,p,board);
    else quad(p,q,u,w,board);
    if (j===3)rod(p,q,0.052,glow,5);
  }
  for(const h of [sill,head])rod(pt(l,h(l)),pt(r,h(r)),0.076,graphite,4);
  for(let m=0;m<=8;m++){
    const x=l+(r-l)*m/8;
    rod(pt(x,sill(x),0.078),pt(x,head(x),0.078),m%4?0.031:0.066,graphite,4);
  }
  rod(pt(outer,z(outer)),pt(outer,roof(outer)),0.112,graphite,4);
}
function skylights(){
  const ys=[7.452,13.024,18.516,21.668];
  const middle=[21.007,18.928,20.311,18.055];
  const edge=[studioBack(mid-inner).z,18.392,19.126,17.493];
  const frame=new M(0x5e6467,0.4);
  for(const s of [-1,1]){
    const outerX=mid+s*outer;
    for(let k=0;k<3;k++){
      const y=ys[k],end=ys[k+1],apex=[21.889,21.263,20.631][k];
      const u=v(mid+s*inner,y,edge[k]),w=v(outerX,y,apex);
      const r=v(outerX,end,top),t=v(mid+s*inner,end,edge[k+1]);
      monitor(s,y,apex,u.z,top,k);
      // Change the direction of the folds at the last, narrower bay.
      if(k===2) {
        fold(u,w,t,3);fold(w,r,t,1);rod(w,t,0.027,cap,4);
      }else {
        fold(u,w,r,0);fold(u,r,t,k===0?2:1);rod(u,r,0.038,cap,4);
      }
      rod(w,r,0.081,flashing,4);
      rod(u,t,0.092,flashing,4);
      rod(t,r,0.065,steel,4);
      // Zinc fascia on the long return down to the gutter.
      const o=v(outerX,y,top);
      if(s>0)quad(o,r,w,w,zinc);
      else quad(o,w,r,r,zinc);
      for(let j=1;j<9;j++){
        const l=lerp(o,r,j/9);
        rod(l,lerp(w,r,j/9),0.022,graphite,4);
      }
      const l=v(mid,y,middle[k]),h=v(mid,end,middle[k+1]);
      // A continuous diamond of glass spans the high central spine.
      // Two triangles per half preserve its re-entrant corners.
      const first=k===1?u:l, second=k===1?l:u;
      const next=k===1?t:h, far=k===1?h:t;
      roof(first,second,far,far,blue);
      roof(far,next,first,first,glass);
      rod(first,far,0.084,frame,5);
      rod(u,l,0.052,rib,4);
      if(s>0)rod(l,h,0.073,steel,5);
      for(let j=1;j<=4;j++){
        const f=j/5, m=lerp(first,far,f);
        rod(lerp(second,far,f),m,0.026,frame,4);
        rod(m,lerp(first,next,f),0.026,frame,4);
      }
    }
    const line=[v(mid,ys[3],middle[3]),v(mid+s*inner,ys[3],edge[3]),v(outerX,ys[3],top)];
    for(let i=1;i<3;i++){
      const p=line[i-1],q=line[i];
      const low=v(p.x,p.y,14.647),high=v(q.x,q.y,14.647);
      if(s>0)quad(high,low,p,q,glazingSouth);
      else quad(low,high,q,p,glazingSouth);
      rod(p,q,0.102,graphite,4);
      const n=Math.ceil(q.sub(p).len()/1.198);
      for(let j=0;j<n;j++)rod(lerp(low,high,j/n),lerp(p,q,j/n),0.058,frame,4);
    }
  }
}
const glazingSouth = new M(0x7c929e,upperPane);

function draftingHall(drafting) {
  // Full depth of the drawing studio. Transom, beams, suspended strips
  // and work benches read through both the gable lights and skylights.
  const rng=new Dice(951133);
  const level=12.137;
  B(a,9.673,11.757,b,21.672,level,floor);
  B(a,21.391,level,b,21.665,14.687,plaster);
  for(const x of [a,b]){
    B(x-0.094,7.35,level,x+0.095,21.65,top,plaster);
    B(x-0.124,7.356,top-0.084,x+0.12,21.701,top+0.054,graphite);
  }
  for(let j=0;j<12;j++){
    const x=a+(j+0.5)*3.085;
    for (const y of [9.568,13.229,16.606,19.739]) {
      if((j===5||j===6) && (y===16.606||y===13.229))continue;
      drafting(x,y,level,1.267,2,rng);
      if(j%2===0){
        B(x-1.412,y+0.551,level,x+1.417,y+0.613,level+1.41,wood);
        B(x-1.376,y+0.527,level+0.938,x+1.271,y+0.552,level+1.352,plaster);
      }
    }
    for(let y of [8.672,11.438,14.882,18.231,20.873]){
      B(x-1.321,y-0.037,16.33,x+1.323,y+0.037,16.403,glow);
      for(let side of [-1,1])pole(x+side*1.131,y,16.403,16.922,0.011,graphite,4);
      B(x-1.544,y-0.057,16.913,x+1.541,y+0.067,17.083,steel);
    }
  }
  for(let x of [a+3.085,a+9.255,b-9.255,b-3.085]){
    B(x-0.071,7.363,16.872,x+0.071,21.586,17.143,steel);
    for(let y of [10.831,17.627]){
      pole(x,y,level,17.01,0.134,concrete,9);
      for(let s of [-1,1])
        rod(v(x,y,15.013),v(x+1.431*s,y,16.981),0.096,plaster,5);
    }
  }
}

function condenser(x,y,z){
  const ink=new M(0x1e272d,0.281);
  B(x-1.521,y-1.644,z,x+1.527,y+1.653,z+1.585,steel);
  for(const s of [-1,1]){
    for(let k=0;k<11;k++){
      const h=z+0.171+0.119*k;
      B(x-1.491,y+s*1.628,h,x+1.491,y+s*1.711,h+0.063,zinc);
    }
  }
  const h=z+1.585;
  pole(x,y,h,h+0.158,1.327,zinc,28);
  pole(x,y,h+0.15,h+0.179,1.198,ink,28);
  const p=(i,r,d)=>v(x+r*Math.cos(i),y+r*Math.sin(i),h+d);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    quad(p(a,0.139,0.201),p(a+0.233,1.118,0.203),p(a+0.509,1.045,0.233),p(a+0.495,0.131,0.253),rib);
    rod(p(a,0.125,0.291),p(a,1.267,0.264),0.021,steel,5);
  }
  for(const r of [0.624,1.173]){
    for(let j=0;j<24;j++)rod(p(j*Math.PI/12,r,0.28),p((j+1)*Math.PI/12,r,0.28),0.018,steel,4);
  }
  pole(x,y,h+0.158,h+0.306,0.204,steel,14);
}

function gantry(x,y,u,w,z){
  const o=v(x,y,z),d=v(u-x,w-y,0), n=Math.ceil(d.len()/1.565);
  for(let j=0;j<=n;j++){
    const p=o.add(d.scale(j/n));
    rod(p,p.add(Z.scale(1.07)),0.024,steel,5);
  }
  for(const t of [0.094,0.562,1.055]){
    const p=o.add(Z.scale(t));
    rod(p,p.add(d),t===1.055?0.032:0.019,steel,5);
  }
}

function serviceWells(){
  for(const s of [-1,1]){
    const x=mid+s*outer, w=x+s*5.031;
    const z=16.827;
    B(x,7.433,11.954,w+0.314*s,21.678,z,graphite);
    for(const t of [x+0.588*s,w]){
      B(t-0.034,7.471,z,t+0.038,21.612,z+0.091,cap);
      B(t-0.066,7.464,z+0.088,t+0.059,21.625,z+0.166,rib);
    }
    // Low diagonal struts across the ends of both recessed courts.
    for(const p of [[x,7.48,w,13.166],[w,14.611,x,21.622],[x,12.225,w,17.879]]){
      const u=v(p[0],p[1],19.316),t=v(p[2],p[3],19.316);
      rod(u,t,0.135,rib,4);
      for(const b of [u,t])rod(v(b.x,b.y,z),b,0.092,graphite,4);
    }
    if(s<0){
      for(let j=0;j<3;j++)condenser(x-2.763,9.759+j*4.083,z+0.082);
      for(const d of [0.461,0.818])rod(v(w+d,8.642,z+0.971),v(w+d,20.013,z+0.971),0.129,cap,8);
    }else{
      for(let j=0;j<4;j++){
        const y=8.268+j*3.122;
        B(x+0.941,y,z,x+4.809,y+2.789,z+1.035,steel);
        B(x+0.897,y-0.022,z+1.031,x+4.879,y+2.81,z+1.148,concrete);
        for(let i=0;i<9;i++)B(x+1.261,y+0.475+i*0.224,z+1.132,x+4.501,y+0.584+i*0.224,z+1.185,rib);
      }
    }
    for(let j=0;j<12;j++) {
      const y=7.759+j*1.116;
      B(x+0.097*s,y,z+0.023,x+0.836*s,y+1.079,z+0.189,concrete);
    }
    gantry(w,7.644,w,21.571,z);
    gantry(x,21.602,w,21.602,z);
    const t=x+s*0.28;
    pole(t,21.398,14.505,17.39,0.137,steel,8);
    rod(v(t,21.346,17.367),v(x,21.617,17.391),0.117,steel,8);
  }
}

// Green Roof Innovation Testing Laboratory. A white central walk is
// connected to the two perimeter walks by service piers between plots.
// Survey and summer aerial show beds in different stages of growth.
function greenRoof(){
  const grade=14.333, stone=new M(0xc7c8c0,0.0212), t=grade+0.164;
  const d=new Dice(945114);
  const soil=new M(0x544735,0.0217);
  const greens=[0x626b3c,0x8f903d,0x485a32,0x565e32,0x753f32,0x7a782f,0x4e5235,0x728537];
  const heads=[0x8c9444,0xb2a154,0x89a05d,0x9d7b43,0xb48a51,0x7c8e4d].map(c=>new M(c,0.182));
  const path=(x,y,u,w,n)=>{
    B(x,y,grade+0.019,u,w,t-0.041,zinc);
    for(let j=0;j<n;j++){
      if(u-x>w-y)B(x+(u-x)*j/n+0.008,y,t-0.052,x+(u-x)*(j+1)/n-0.008,w,t+0.013,stone);
      else B(x,y+(w-y)*j/n+0.008,t-0.052,u,y+(w-y)*(j+1)/n-0.008,t+0.013,stone);
    }
  };
  // Each bed has a raised galvanized surround, a gravel margin,
  // an independent canopy, short test probe and a buried service run.
  const bed=(x,y,u,w,outer)=>{
    const cover=new M(d.pick(greens),0.0217);
    const h=t+d.sample(0.075,0.173);
    B(x,y,grade+0.04,u,w,t+0.051,steel);
    B(x+0.034,y+0.034,t+0.037,u-0.034,w-0.034,t+0.074,soil);
    B(x+0.091,y+0.091,t+0.071,u-0.091,w-0.091,h,cover);
    if(!outer){
      pole(x+0.157,y+0.136,t+0.052,t+0.418,0.017,steel,5);
      B(x+0.117,y+0.115,t+0.37,x+0.197,y+0.165,t+0.429,stone);
    }
    const count=(u-x)*(w-y)*(outer?4:5);
    for(let i=0;i<count;i++){
      const a=d.sample(x+0.211,u-0.211),b=d.sample(y+0.215,w-0.211);
      const r=d.sample(0.131,0.307),q=v(a,b,h+d.sample(0.035,0.189));
      const col=d.sample()<0.463?d.pick(heads):cover;
      const p=j=>v(a+r*Math.cos(j*1.571),b+r*Math.sin(j*1.571),h-0.019);
      for(let j=0;j<4;j++)quad(q,p(j),p(j+1),p(j+1),col);
    }
  };
  B(-15.652,21.641,grade,15.536,37.391,grade+0.078,graphite);
  const x0=-13.853, x1=12.633;
  for(const [low,high] of [[24.087,24.914],[29.127,30.368],[34.581,35.408]]){
    path(x0,low,x1,high,34);
  }
  for(const x of [x0-0.883,x1])path(x,23.537,x+0.883,35.958,17);
  for(let j=0;j<13;j++){
    const x=x0+j*(x1-x0)/13, u=x+(x1-x0)/13;
    for(const [low,high] of [[24.939,29.102],[30.393,34.556]])bed(x+0.023,low,u-0.019,high,false);
    for(const y of [22.014,35.438]){
      bed(x+0.185,y,u-0.189,y+1.743,true);
      B(x-0.181,y,t-0.019,x+0.16,y+1.749,t+0.014,concrete);
    }
  }
  for(const x of [x0-0.901,x1+0.889]){
    for(let j=0;j<11;j++){
      const y=22.063+j*1.372;
      B(x-0.179,y,t-0.096,x+0.183,y+1.352,t+0.036,concrete);
    }
  }
  for(const s of [-1,1]){
    const x=s>0?15.659:-15.744;
    gantry(x,21.811,x,37.431,grade+0.292);
    // The lower planted returns turn the corner behind the two
    // historic wings. Preserve the break at the east stair tower.
    const u=s>0?19.64:-20.91;
    const l=Math.min(x,u),r=Math.max(x,u);
    B(l,21.557,11.703,r,37.491,13.768,zinc);
    sedum(ring(l,21.678,r,37.76),13.769,0.398);
    B(l,21.652,13.768,r,21.818,14.114,steel);
    B(u-0.068,21.659,13.744,u+0.068,37.613,14.039,cap);
    for(let j=0;j<13;j++){
      const y=21.771+j*1.191;
      B(u-0.106,y,9.637,u+0.095,y+0.068,13.791,rib);
    }
  }
  gantry(-15.738,37.349,15.629,37.349,t);
  B(13.877,21.691,grade,15.276,22.025,16.591,graphite);
  B(13.944,21.673,t,15.197,22.074,16.455,steel);
  B(14.068,22.063,15.389,15.054,22.091,16.261,blue);
  path(13.759,22.071,15.304,23.583,2);
}

export function danielsRoof(drafting){
  skylights();
  draftingHall(drafting);
  serviceWells();
  greenRoof();
}
