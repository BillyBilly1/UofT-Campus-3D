// 663 and 661 Spadina. Film 163 (1639.4–1643.12 s) shows four different
// depths at the west front. The brick arcade stands behind the oriels,
// the wood gallery bridges them and the attic has a second pair of loggias.
import { B,V,M,group,turn,stroke,quad,arch,red,skin } from '../../robarts/sussex-detail.js';
import { cut,entry,brass,sign,guard,downlight,bed } from '../../robarts/huron-detail.js';
import { directions,segment,treads,drip,houseWall as wall } from './fabric.js';
import { white,cream,shade,stone,grey } from './washington-parts.js';
import { archRing } from './sussex-leads.js';
import { drive } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
import { spadinaBacks,spadinaGables } from './spadina-loggias.js';

const f=westPorches.spadinaPair;
const redWall=red(0x813f33), deep=red(0x67352e), warm=red(0x914631), joint=new M(0x9a7d69,0.0212);
const walnut=new M(0x54372f,0.0218), plum=new M(0x4b3030,0.0218), ash=new M(0xbcb7a9,0.0218);
const elm=new M(0x7e6e58,0.0218), dark=new M(0x403632,0.0218);
const deck=4.581, attic=8.083, width=12.48, mid=6.24;
const arches=[4.866,7.614];
function ground(){
  // The short spring of the twin porch arches is lower than the heads of
  // the semicircular parlour windows. Leave both loggias entirely open.
  const ports=arches.map(x=>cut(x,2.338,f.top,3.32,{rise:0.819}));
  skin(3.418,9.062,0.049,deck-0.174,redWall,ports);
  turn(width,0.349,2,()=>skin(3.418,9.062,0.049,deck-0.174,deep,ports));
  for(const p of ports){
    arch(p.x,0,p.z,p.r,p.rise,0.062,0.363,deep,false,16,warm);
    archRing(p.x,p.r,p.z,p.rise,0.154,warm,joint,false);
    for(const k of directions){
      const x=p.x+k*p.r;
      B(x-(k<0?0.152:0),-0.017,0.083,x+(k>0?0.152:0),0.367,p.z,redWall);
      B(x-0.167,-0.061,p.z-0.224,x+0.165,0.375,p.z-0.115,deep);
    }
    downlight(p.x,0.854,deck-0.184,2.425,2.734);
  }
  for(const [a,b,c] of [[0,3.418,1.739],[9.062,width,10.741]]){
    const pane=cut(c,1.794,1.704,3.046,{trim:white,depth:0.201,split:0,rise:0.831,
      drape:c<mid?'parted':'closed',arch:warm,room:2.404});
    wall(a,b,0.056,deck-0.157,redWall,[pane],6611+c);
    archRing(c,pane.r,pane.z,pane.rise,0.16,warm,joint,false);
    B(a,-0.06,0.08,b,0.083,0.731,stone);
    drip(a,b,0,0.728,0.092,0.085,deep);
    for(const [l,r] of [[a,c-pane.r],[c+pane.r,b]]){
      drip(l,r,0,2.908,0.035,0.091,deep);
      drip(l,r,0,3.059,0.061,0.066,warm);
    }
    drip(c-1.043,c+1.043,0,1.507,0.159,0.115,deep);
    bed(a+0.176,-1.627,b-0.119,-0.297,0.319,0.842,657+c);
    B(a+0.086,-1.718,0.079,b-0.077,-1.589,0.32,stone);
  }
  B(3.386,-0.235,deck-0.187,9.088,f.rear+0.065,deck,walnut);
  drip(3.364,9.115,-0.231,deck-0.187,0.067,0.052,white);
  B(3.356,-0.189,attic-0.389,9.127,f.rear+0.017,attic-0.054,redWall);
  for(const [x,k] of [[3.418,1],[9.062,3]])
    turn(x,k===1?0:f.rear,k,()=>wall(0,f.rear,0.073,attic,deep,[],6617+k));
  treads(f,white,shade);
  B(f.a,f.front,0.109,f.b,f.rear,f.top-0.122,deep);
  for(const [a,b] of [[3.728,4.699],[7.781,8.752]]){
    guard(a,b,-0.153,f.top,0.83,white,0.108);
    for(const x of [a,b]){
      B(x-0.063,-0.218,f.top,x+0.063,-0.089,f.top+0.947,white);
      B(x-0.082,-0.238,f.top+0.923,x+0.082,-0.071,f.top+0.973,cream);
    }
  }
  drive(3.946,-3.462,8.544,-1.335,0.152,1);
}
function oculus(x){
  // Full-height oval light in the painted door. Four strips of painted
  // wood reach from the rectangular corners to the elliptical moulding.
  const z=f.top+1.137, a=0.463, b=1.028, m=x<mid?walnut:plum;
  for(let i=0;i<32;i++){
    const point=(j,r,d)=>{
      const t=j*Math.PI/16, c=Math.cos(t),s=Math.sin(t);
      if(!r)r=1/Math.max(Math.abs(c),Math.abs(s));
      return new V(x+a*c*r,d,z+b*s*r);
    };
    quad(point(i,0,0.104),point(i+1,0,0.104),point(i+1,0.628,0.104),point(i,0.628,0.104),m);
    quad(point(i,0.657,0.078),point(i+1,0.657,0.078),point(i+1,0.576,0.078),point(i,0.576,0.078),cream);
    quad(point(i,0.577,0.078),point(i+1,0.577,0.078),point(i+1,0.571,0.219),point(i,0.571,0.219),ash);
  }
  const hinge=x+(x<mid?0.365:-0.365);
  B(hinge-0.039,0.046,z-0.162,hinge+0.039,0.107,z+0.019,brass);
  B(x-0.389,0.084,f.top+0.262,x+0.392,0.12,f.top+0.321,elm);
  sign(x<mid?'663':'661',x,0.102,f.top+2.296,0.358,0.136,white);
}
function recessed(){
  turn(0,f.rear,0,()=>{
    for(const [a,b,x,s] of [[3.41,mid,5.216,4.108],[mid,9.07,7.264,8.372]]){
      const door=entry(x,1.07,f.top,f.top+2.569,{depth:0.204,trim:white,split:f.top+2.188});
      const fan=cut(s,0.598,1.614,3.296,{trim:white,split:2.712,drape:x<mid?'slat':'reed'});
      const terrace=entry(x,1.029,deck,6.926,{trim:cream,depth:0.171,split:6.624,wood:true});
      wall(a,b,0.052,attic,x<mid?redWall:warm,[door,fan,terrace,
        cut(s,0.671,5.209,6.941,{trim:cream,split:6.189,drape:'parted'})],x<mid?6634:6614);
      oculus(x);
      for(const u of [x-0.578,x+0.578])B(u-0.061,-0.066,f.top,u+0.061,0.091,f.top+2.683,cream);
      B(x-0.647,-0.069,f.top+2.569,x+0.647,0.096,f.top+2.688,white);
    }
  });
  B(mid-0.119,-0.232,deck,mid+0.119,f.rear,attic-0.354,deep);
  // Four shuttered posts per gallery, short pierced side arches, and a
  // longer central arch. The fret is open, including the little drops.
  for(const [l,r] of [[3.421,6.119],[6.361,9.059]]){
    const y=-0.217, t=7.314;
    guard(l,r,y,deck,1.048,white,0.122);
    const posts=[l+0.071,l+0.584,r-0.584,r-0.071];
    for(const u of posts){
      B(u-0.042,y-0.054,deck,u+0.042,y+0.053,t+0.363,white);
      for(const [z,w,h] of [[deck,0.069,0.211],[deck+1.04,0.059,0.084],[t-0.528,0.061,0.069],[t-0.452,0.054,0.117],[t-0.33,0.068,0.06]])
        B(u-w,y-w,z,u+w,y+w,z+h,cream);
    }
    for(let j=1;j<4;j++){
      const a=posts[j-1],b=posts[j],c=(a+b)/2;
      arch(c,y-0.038,t-0.389,(b-a)/2-0.047,0.338,0.057,0.068,cream,false,16,white);
      B(c-0.021,y-0.039,t-0.121,c+0.021,y+0.024,t+0.028,white);
      B(c-0.039,y-0.039,t-0.12,c+0.039,y+0.039,t-0.083,white);
      for(const u of [a+0.069,b-0.069])B(u-0.033,y-0.041,t-0.304,u+0.033,y+0.039,t+0.019,white);
    }
    for(let j=0;j<21;j++){
      const u=l+(j+0.5)*(r-l)/21;
      B(u-0.022,y-0.019,t,u+0.022,y+0.018,t+0.26,cream);
      B(u-0.031,y-0.031,t+0.11,u+0.031,y+0.034,t+0.164,white);
    }
    B(l,y-0.062,t-0.05,r,y+0.069,t+0.007,white);
    B(l,y-0.09,t+0.234,r,y+0.134,t+0.381,white);
  }
}
function oriel(c){
  const p=[[c-1.662,0],[c-1.662,-0.581],[c-0.74,-1.031],[c+0.74,-1.031],[c+1.662,-0.581],[c+1.662,0]];
  for(let j=1;j<p.length;j++)segment(...p[j-1],...p[j],w=>{
    const sash=j===1||j===5?[]:[cut(w/2,w-0.192,5.128,7.313,{trim:white,split:6.22,
      depth:0.087,room:1.379,drape:j===3?(c>mid?'parted':'slat'):null})];
    wall(0,w,4.909,7.934,cream,sash,6636+j);
    for(let i=0;i<4;i++){
      const y=-0.076+i*0.017;
      B(-0.024,y,4.374+i*0.143,w+0.027,0.079,4.518+i*0.143,i===3?shade:grey);
      drip(-0.031,w+0.033,y,4.377+i*0.143,0.021,0.014,dark);
    }
    for(const z of [4.384,4.958,5.063,7.336,7.411,7.789])drip(-0.022,w+0.024,0,z,0.072,0.058,white);
    for(const x of [0,w])B(x-0.045,-0.058,5.01,x+0.046,0.057,7.702,white);
  });
  B(c-1.679,-0.626,4.326,c+1.679,0.146,4.382,dark);
  for(const x of [c-1.703,c+1.703])B(x-0.053,0.016,4.26,x+0.053,0.106,attic,deep);
  B(c-1.71,-0.061,7.967,c+1.707,0.056,attic,walnut);
  B(c-1.679,-0.648,7.843,c+1.679,0.109,attic,walnut);
  for(const z of [4.343,7.892]){
    const points=p.slice(1,5).map(([x,y])=>new V(x,y,z));
    const lip=points.map(p=>new V(p.x,p.y,z+(z<5?0.059:0.187)));
    for(let j=1;j<4;j++)quad(points[j-1],points[j],lip[j],lip[j-1],dark);
    quad(...lip,dark);
    quad(...points.reverse(),cream);
  }
  for(const k of directions){
    const x=c+k*1.479;
    B(x-0.072,-0.683,4.262,x+0.072,0.051,4.382,white);
    turn(x,0,1,()=>stroke(-0.497,0,4.267,0,3.782,0.088,cream,0.104));
  }
}
export function spadinaVerandas(){
  group('史巴丹拿道双拱木廊 · 661 and 663 Spadina galleries');
  turn(f.x,f.y,3,()=>{ground();recessed();oriel(1.739);oriel(10.741);});
  group('史巴丹拿道双山墙与后翼 · 661 and 663 Spadina attic loggias and court');
  turn(f.x,f.y,3,()=>{spadinaBacks();spadinaGables();});
}
