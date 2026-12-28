// Plant at the northeast corner of Sussex and Spadina. The pale southern
// deck has two large straight rotors. Four smaller swept rotors sit on
// two distinct silver towers north of the access bridge. True-colour
// orthos from 2015 and 2024/25 agree on their diameter and direction.
import { B,V,M,Z,quad,line } from '../../robarts/sussex-detail.js';
import { Tree } from '../../../landscape/grove.js';
import { prototype } from '../../botany.js';

export const plantX=181.801,plantY=403.871,plantW=22.938,plantD=38.456;
export const radius=0.615,top=14.835,spring=9.443,steps=33;
export const shallow=new M(0x8d7453,0.307),gold=new M(0x806a4b,0.306),edge=new M(0xad8d64,0.327);
export const shade=new M(0x453b31,0.273),frame=new M(0x514e49,0.331);
const rotor=new M(0xc2c9c8,0.346),reed=new M(0x8b9290,0.32),cut=new M(0x626765,0.346);
const spine=new M(0x697476,0.398),aluminum=new M(0xb9c5c5,0.376);
const graphite=new M(0x3e484c,0.313),tip=new M(0xd6d5c7,0.28);

// The return of each folded blade shades the throat of the next. High and
// low LOD both have open slots, upright backing rails and a dark plenum.
function metalScreen(fine){
  const span=4.42,half=span/2,h=top-spring;
  const n=steps,s=h/n;
  for(const x of [-half+0.038,0,half-0.038]){
    B(x-0.026,0.122,0,x+0.027,0.246,h,frame);
    if(fine)for(let j=1;j<6;j++)B(x-0.044,0.111,h*j/6-0.029,x+0.049,0.284,h*j/6+0.034,shade);
  }
  for(let i=0;i<n;++i){
    const z=i*s,at=(x,y,v)=>new V(x,y,z+v*s);
    const a=at(-half,0.002,0.187),b=at(half,0.002,0.187);
    const c=at(half,0.156,0.931),d=at(-half,0.156,0.931);
    const lower=Z.scale(-0.026);
    quad(a,b,c,d,fine?shallow:gold);
    quad(a.add(lower),b.add(lower),b,a,edge);
    if(fine)quad(d.add(lower),c.add(lower),b.add(lower),a.add(lower),shade);
    // A second downward fold screens the motors at sidewalk angles.
    // Looking along the blades still shows clear air between the lips.
    const g=at(-half,0.156,0.372),h=at(half,0.156,0.372);
    quad(g,h,c,d,shade);
    quad(d,c,h,g,frame);
    if(fine) {
      const e=at(-half,0.213,0.922),f=at(half,0.213,0.922);
      quad(d,c,f,e,gold);
      quad(c.add(lower),d.add(lower),e.add(lower),f.add(lower),frame);
    }
  }
  B(-half,0.071,h-0.058,half,0.267,h+0.012,edge);
  B(-half,0.068,0,half,0.268,0.066,frame);
}
function blade(profile,angle){
  const c=Math.cos(angle),s=Math.sin(angle);
  const p=(x,y,z)=>new V(c*x-s*y,s*x+c*y,z);
  let prev;
  for(const [x,a,b,low,high] of profile){
    const l=p(x,a,low),r=p(x,b,high),q=Z.scale(0.048);
    const A=l.add(q),B=r.add(q);
    if(prev){
      const [u,v,k,t]=prev;
      quad(k,A,B,t,rotor);quad(v,r,l,u,cut);
      quad(u,l,A,k,reed);quad(r,v,t,B,aluminum);
    } else quad(l,A,B,r,reed);
    prev=[l,r,A,B];
  }
  const [a,b,u,v]=prev;quad(a,b,v,u,tip);
}
const straight=[
  [0.22,-0.121,0.092,-0.034,0.004],[0.873,-0.175,0.151,-0.07,0.049],
  [1.527,-0.217,0.175,-0.102,0.032],[2.037,-0.261,0.162,-0.101,0.013],
  [2.393,-0.259,0.122,-0.097,0.007],
];
// A stepped planform and a different twist from the six-blade bank.
const curved=[
  [0.165,-0.11,0.105,-0.009,0.002],[0.356,-0.119,0.167,-0.039,0.069],
  [0.637,-0.168,0.26,-0.075,0.129],[0.934,-0.311,0.272,-0.117,0.177],
  [1.169,-0.542,0.17,-0.116,0.181],[1.353,-0.76,-0.061,-0.127,0.154],
  [1.462,-0.814,-0.306,-0.113,0.117],[1.558,-0.651,-0.46,-0.071,0.059],
];
function propeller(fine,large){
  const count=large?6:3,n=fine?22:10,r=large?0.493:0.281;
  line(0,0,-0.621,0,0,-0.072,r*0.539,graphite,n);
  line(0,0,-0.087,0,0,0.092,r,spine,n);
  line(0,0,0.089,0,0,0.178,r*0.947,aluminum,n,r*0.829);
  line(0,0,0.173,0,0,0.214,r*0.643,cut,n);
  if(fine)line(0,0,0.198,0,0,0.228,r*0.458,tip,n);
  const shape=large?straight:curved;
  const profile=fine?shape:large?[shape[0],shape[2],shape[4]]:[shape[0],shape[3],shape[5],shape[7]];
  for(let i=0;i<count;i++){
    const a=i*Math.PI*2/count;
    blade(profile,a);
    if(fine){
      const x=Math.cos(a)*r*0.757,y=Math.sin(a)*r*0.757;
      line(x,y,0.154,x,y,0.213,large?0.038:0.024,graphite,6);
      line(x,y,0.207,x,y,0.229,large?0.024:0.017,aluminum,6);
    }
  }
}
export const largeFans=[[192.526,408.113,0.078],[192.526,415.503,0.031]];
export const northFans=[[192.551,424.303,0.283],[192.551,428.119,0.681],
  [192.551,434.351,0.196],[192.551,438.177,0.432]];
export function condenserInstances(grove){
  const screen=prototype(grove,fine=>metalScreen(fine));
  const large=prototype(grove,fine=>propeller(fine,true));
  const small=prototype(grove,fine=>propeller(fine,false));
  for(const [x,y,theta] of largeFans)grove.placements.push(new Tree(large,new V(x,y,17.226),theta,1,1,55));
  for(const [x,y,theta] of northFans)grove.placements.push(new Tree(small,new V(x,y,16.682),theta,1,1,51));
  for(const [x,y,u,v,n] of [
    [plantX+radius,plantY,plantX+plantW-radius,plantY,5],
    [plantX+plantW,plantY+radius,plantX+plantW,plantY+plantD-radius,8],
    [plantX+plantW-radius,plantY+plantD,plantX+radius,plantY+plantD,5],
    [plantX,plantY+plantD-radius,plantX,plantY+radius,8],
  ]){
    const dx=(u-x)/n,dy=(v-y)/n;
    for(let i=0;i<n;++i){
      const centre=new V(x+dx*(0.5+i),y+dy*(0.5+i),spring);
      grove.placements.push(new Tree(screen,centre,Math.atan2(dy,dx),Math.hypot(dx,dy)/4.42,1,64));
    }
  }
}
