// HPS 2024, figures 12–25. Details surviving from the same 1879 masons.
// Local front plane y=0. The entrance towers are NOT the same height
// or section. Each house supplies its own wing, slope cuts, and returns.
import { B,V,M,X,Y,Z,face,turn,quad,line,stroke,red } from '../../robarts/sussex-detail.js';
import { cut,iron,zinc,sill } from '../../robarts/huron-detail.js';
import { houseWall as wall,drip,directions } from './fabric.js';
import { roofSlate } from '../../../../../engine/materials/masonry.js';

export const buff=red(0xcba979),creamBrick=red(0xd1b68e),wash=red(0x975441),black=new M(0x241f22,0.326);
export const timber=new M(0x282427,0.0218),weathered=new M(0x4a4647,roofSlate);
const joint=new M(0x877264,0.0214),mould=new M(0x3d3430,0.21);
const voidFill=new M(0x393436,0.18),drain=new M(0x302e32,0.338);
export function chaine(x,y,lo,hi,k,m,width=0.327) {
  // Three courses then one recessed course, wrapping both sides.
  let u=x+k*width;
  const a=Math.min(x,u),b=Math.max(x,u);
  for(let t=lo;t<hi-0.09;t+=0.334) {
    const e=Math.min(t+0.247,hi);
    B(a-(k>0?0.051:0),y-0.054,t,b+(k<0?0.051:0),y+0.031,e,m);
    B(x-0.049,y+0.026,t,x+0.047,y+width,e,m);
  }
}
export function carvedHead(f,y,m,paint=f.trim) {
  // The buff voussoirs follow a low segment, without a central stone.
  // Two stepped impost courses reach down the ends of the pierced lintel.
  const {x,r,z,rise=0.106}=f;
  const at=(u,h,d)=>new V(x+(r+h*0.229)*u,y+d,z+rise*(1-u*u)+h);
  const n=(Math.round(r*21)|1);
  for(let i=0;i<n;i++) {
    const a=-1+2*i/n,b=-1+2*(i+1)/n,c=b-0.014;
    quad(at(a,0,-0.049),at(b,0,-0.049),at(b,0.218,-0.049),at(a,0.218,-0.049),joint);
    quad(at(a,0,-0.058),at(c,0,-0.058),at(c,0.208,-0.058),at(a,0.208,-0.058),m);
    quad(at(a,0.22,-0.083),at(b,0.22,-0.083),at(b,0.272,-0.083),at(a,0.272,-0.083),m);
    quad(at(a,0.272,-0.083),at(b,0.272,-0.083),at(b,0.272,0.018),at(a,0.272,0.018),m);
    quad(at(a,0.0,-0.058),at(a,0.0,0.014),at(b,0.0,0.014),at(b,0.0,-0.058),m);
  }
  for(const k of directions){
    const p=x+k*r;
    B(p-0.164*(k<0)-0.007,y-0.052,z-0.027,p+0.167*(k>0)+0.006,y+0.041,z+0.185,m);
    B(p-0.124*(k<0)-0.002,y-0.061,z-0.121,p+0.124*(k>0)+0.002,y+0.049,z-0.021,m);
    B(p-0.076*(k<0)-0.003,y-0.065,z-0.207,p+0.076*(k>0)+0.003,y+0.05,z-0.116,m);
    const d=y+(f.depth??0.159)-0.049;
    // Shallow pierced S and hook under the arched segment.
    const points=[[0.046,-0.083],[0.092,-0.064],[0.082,-0.032],[0.041,-0.026],
      [0.023,-0.056],[0.048,-0.101],[0.118,-0.116],[0.257,-0.082],[0.33,-0.103],[0.312,-0.136]];
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      stroke(x+k*a[0],d-0.013,z+a[1],x+k*b[0],z+b[1],0.013,mould);
    }
    if(k>0&&paint)B(x-r+0.034,d-0.004,z-0.161,x+r-0.034,d+0.023,z,paint);
  }
}
export function cornice(a,b,y,h,m,posts) {
  // Carved pendant brackets are fixed in pairs below the projecting eave.
  B(a-0.104,y-0.186,h-0.216,b+0.108,y+0.059,h-0.112,m);
  B(a-0.167,y-0.301,h-0.139,b+0.174,y+0.043,h-0.057,m);
  B(a-0.246,y-0.364,h-0.089,b+0.244,y+0.29,h+0.041,m);
  B(a-0.273,y-0.388,h+0.022,b+0.271,y+0.304,h+0.075,drain);
  for(const c of posts)for(const k of directions){
    const x=c+k*0.122;
    B(x-0.047,y-0.142,h-0.559,x+0.045,y+0.01,h-0.132,m);
    B(x-0.062,y-0.317,h-0.232,x+0.061,y-0.084,h-0.122,m);
    B(x-0.055,y-0.175,h-0.532,x+0.056,y-0.133,h-0.485,m);
    B(x-0.066,y-0.208,h-0.428,x+0.066,y-0.111,h-0.363,m);
    line(x,y-0.168,h-0.414,x,y-0.278,h-0.207,0.066,m,5);
    line(x-0.057,y-0.237,h-0.286,x+0.058,y-0.237,h-0.286,0.049,m,8);
    B(x-0.039,y-0.139,h-0.614,x+0.038,y-0.061,h-0.553,m);
  }
}
export function glazing(f,rows,cols,first,last,m=f.trim,y=0) {
  const a=f.x-f.r+0.039,b=f.x+f.r-0.041,d=y+(f.depth??0.159)-0.03;
  for(let i=1;i<rows;i++){
    const z=first+(last-first)*i/rows;
    B(a,d,z-0.012,b,d+0.023,z+0.012,m);
  }
  for(let i=1;i<cols;i++){
    const x=a+(b-a)*i/cols;
    B(x-0.012,d-0.003,first,x+0.012,d+0.028,last,m);
  }
}
const profile=[[-0.227,0],[0.053,0.197],[0.214,0.387],[0.389,0.685],[0.519,1]];
// Three broken pitches, flared at the foot, with a continuous hip at
// each marked end. Make physical cuts through the slate at each dormer.
export function mansard(l,r,low,high,paint,mitreA,mitreB,cuts=[],edge=black) {
  const h=high-low;
  const at=(x,j,offset=0)=> {
    const [d,t]=profile[j];
    return new V(x+(x===l&&mitreA?d:x===r&&mitreB?-d:0),d+offset,low+t*h);
  };
  const strips=[];
  let a=l;
  for(const [u,v] of cuts){if(u>a+0.004)strips.push([a,u]);a=v;}
  if(a<r-0.004)strips.push([a,r]);
  for(const [u,v] of strips){
    for(let i=0;i<profile.length-1;i++) {
      const p=at(u,i),q=at(v,i),s=at(u,i+1),t=at(v,i+1);
      quad(p,q,t,s,paint);
      const n=Math.round((s.z-p.z)/0.209);
      for(let j=0;j<n;j++) {
        const a=p.add(s.sub(p).scale(j/n)).sub(Y.scale(0.012));
        const b=q.add(t.sub(q).scale(j/n)).sub(Y.scale(0.012));
        face(a,b.sub(a),new V(0,0.007,0.014),drain);
      }
      if(u===l)line(p.x,p.y,p.z,s.x,s.y,s.z,0.041,edge,5);
      if(v===r)line(q.x,q.y,q.z,t.x,t.y,t.z,0.041,edge,5);
    }
    const j=profile.length-1;
    const p=at(u,j),q=at(v,j);
    B(p.x,0.399,high-0.121,q.x,0.578,high+0.031,edge);
    B(p.x,0.339,high-0.031,q.x,0.621,high+0.083,edge);
    B(at(u,0).x,-0.237,low-0.137,at(v,0).x,0.053,low,edge);
  }
}
// A flush brick window with stepped flashing where the slate turns
// around the thick cheek. The glazing remains clear into the room.
export function cheek(a,b,y,low,high,m,f,seed,edge=black) {
  turn(0,y,0,()=>{
    wall(a,b,low-0.021,high,m,[f],seed);
    B(a-0.037,0,low-0.081,b+0.036,0.366,low+0.015,m);
    B(a-0.051,-0.074,high-0.107,b+0.049,0.727,high+0.024,edge);
    B(a-0.088,-0.116,high+0.021,b+0.091,0.756,high+0.072,edge);
    for(const x of [a,b]){
      B(x-0.043,0.011,low,x+0.045,0.731,high,m);
      for(let j=0;j<4;j++){
        const [s,v]=profile[j],[t,w]=profile[j+1];
        line(x,s-y,v*(high-low)+low,x,t-y,w*(high-low)+low,0.036,zinc,4);
      }
    }
    if(f.rise)carvedHead(f,0,creamBrick,f.trim);
  });
}
