// Daniels Architecture Commons. Film 163 at 1577.22 and 1639.1
// records two small air conditioners on the southern splay. White
// matched boards separate tall hanging sashes from four-by-two lights.
import {B,V,M,X,Y,Z,line,quad,face,turn,stroke} from '../../robarts/sussex-detail.js';
import {cut,zinc,downlight} from '../../robarts/huron-detail.js';
import {roofSlate} from '../../../../../engine/materials/masonry.js';
import {houseWall as wall,segment,drip,triangle,directions} from './fabric.js';
import {boxCooler} from './sussex-leads.js';
import {north,south,ledge,pale,ash,white,sash,base,black} from './daniels-arches.js';
const field=new M(0xd5d1c5,0.163),cover=new M(0xe2ded2,0.0218),lineJoint=new M(0xb8ae9d,0.184);
const dark=new M(0x343339,0.269),pitch=new M(0x454447,roofSlate),flashing=new M(0x5a595b,0.347);
const blind=new M(0xd7c9aa,0.151),screen=new M(0x96989c,0.209);
const eave=8.68,low=5.674,high=7.648,edge=9.793;
export function muntins(f,n,rows,y=0){
  const a=f.x-f.r+0.054,b=f.x+f.r-0.054,h=f.z-0.061,t=f.split||f.low+0.054;
  const v=y+(f.depth??0.159)-0.068;
  for(let i=1;i<n;i++){
    const q=a+(b-a)*i/n;
    B(q-0.014,v,t,q+0.014,v+0.046,h,white);
  }
  for(let j=1;j<rows;++j){
    const z=t+(h-t)*j/rows;
    B(a,v,z-0.014,b,v+0.051,z+0.014,white);
  }
  if(f.split)B(a-0.038,v-0.021,f.split-0.031,b+0.036,v+0.082,f.split+0.034,sash);
  for(const x of [a,b])B(x-0.026,v-0.007,f.low+0.026,x+0.025,v+0.079,f.z-0.029,sash);
}
function sashParts(f){
  const a=f.x-f.r,b=f.x+f.r;
  for(const u of [a,b]){
    B(u-0.052,-0.027,f.low-0.061,u+0.046,0.151,f.z+0.094,white);
    B(u-0.08,-0.054,f.low-0.045,u+0.082,0.009,f.z+0.036,field);
    B(u-0.027,-0.066,f.low-0.021,u+0.021,0.137,f.z+0.041,white);
  }
  B(a-0.066,-0.056,f.z-0.009,b+0.064,0.226,f.z+0.064,white);
  B(a-0.075,-0.069,f.low-0.07,b+0.076,0.195,f.low+0.009,sash);
}
function facet(w,southFace,main,air){
  const large=cut(w/2,w-(main?0.312:0.227),low,high,{trim:sash,depth:0.164,split:6.628,
    room:main?1.051:0.641,sill:false,drape:southFace?'reed':'parted',use:'study'});
  const small=cut(w/2,w-(main?0.289:0.203),8.791,9.578,{trim:sash,depth:0.159,split:0,
    room:main?0.986:0.629,sill:false,drape:air?'slat':'parted',use:'study'});
  wall(0,w,4.688,edge,field,[large,small],southFace?6675:6653);
  for(const f of [large,small])sashParts(f);
  muntins(large,main?4:3,3);
  muntins(small,main?4:2,2);
  for(const z of [4.664,5.512,7.728,8.643]){
    drip(0,w,0,z,0.063,0.067,sash);
    drip(0,w,-0.034,z+0.049,0.041,0.032,white);
  }
  const n=Math.max(3,Math.round(w/0.213));
  for(let i=0;i<n;++i) {
    const x=i*w/n;
    B(x+0.008,-0.037,7.838,x+w/n-0.008,0.077,8.629,white);
    B(x-0.019,-0.061,7.817,x+0.019,0.007,8.641,field);
  }
  if(air){
    boxCooler(w/2,5.733,Math.min(0.617,w-0.173),0.409);
    boxCooler(w/2,8.823,Math.min(0.628,w-0.159),0.419);
  }
}
function crossGable(x,y,w,e,z,back,centre){
  // Clipped ridge where the side faces meet the main roof. The
  // triangular sheets and the collar boards leave the space under
  // the pitch open behind the lunettes.
  const r=w/2;
  turn(x,y,0,()=>{
    triangle(0,0.044,e-0.109,r,z-e+0.068,field);
    for(let i=1;i<(centre?6:8);i++){
      const f=i/(centre?6:8),u=(1-f)*r;
      B(-u,-0.013,e-0.073+f*(z-e),u,0.053,e-0.051+f*(z-e),lineJoint);
    }
    const reach=back-y,depth=reach*(centre?0.447:0.598);
    for(const k of directions){
      const a=new V(k*r,-0.184,e),b=new V(k*r,depth,e),c=new V(0,reach,z),d=new V(0,-0.184,z);
      if(k>0)quad(a,b,c,d,pitch);else quad(b,a,d,c,pitch);
      const dz=Z.scale(-0.123);
      if(k>0)quad(a.add(dz),d.add(dz),c.add(dz),b.add(dz),white);
      else quad(d.add(dz),a.add(dz),b.add(dz),c.add(dz),white);
      for(let j=1;j<8;++j){
        const s=j/8,p=a.add(d.sub(a).scale(s)).add(Z.scale(0.008)),q=b.add(c.sub(b).scale(s)).add(Z.scale(0.008));
        line(p.x,p.y,p.z,q.x,q.y,q.z,0.012,flashing,4);
      }
      stroke(k*r,-0.217,e-0.053,0,z-0.053,0.193,sash,0.264);
      stroke(k*r,-0.256,e+0.047,0,z+0.047,0.052,white,0.149);
      stroke(k*(r+0.031),-0.283,e+0.112,0,z+0.119,0.057,flashing,0.199);
      B(k*r-0.048,-0.211,e-0.139,k*r+0.051,depth,e+0.009,white);
      // Closed gable returns behind the projecting white bargeboard.
      const u=k*(r-0.14);
      B(u-0.046,0.027,e-0.344,u+0.051,depth,e-0.051,field);
    }
    line(0,-0.296,z+0.098,0,reach,z+0.101,0.058,flashing,7);
    B(-r+0.032,0.018,e-0.139,r-0.032,depth,e-0.081,white);
  });
}
function oriel(a,b,southern){
  const len=b-a,u=a+0.849,v=b-0.852,y=southern?-0.652:-0.627;
  segment(a,0.027,u,y,w=>facet(w,southern,false,false));
  segment(u,y,v,y,w=>facet(w,southern,true,false));
  segment(v,y,b,0.027,w=>facet(w,southern,false,southern));
  const points=[[a,0.027],[u,y],[v,y],[b,0.027]];
  for(const [x,p] of points){
    B(x-0.073,p-0.049,4.708,x+0.077,p+0.127,9.709,sash);
    for(const h of [5.556,7.742,8.654])B(x-0.106,p-0.069,h-0.017,x+0.116,p+0.123,h+0.073,white);
  }
  const dx=X.scale(v-u),o=new V(u,y,4.681);
  face(o,dx,Y.scale(0.706),field);
  const p=points.map(q=>new V(q[0],q[1],4.672));
  quad(p[0],p[3],p[2],p[1],field);
  // The 2017 facade shows a warmer opaque skirt beneath the sill.
  for(const [c,q] of [[a,0.034],[b,0.032]])B(c-0.07,q,4.679,c+0.054,0.217,9.732,field);
  crossGable((a+b)/2,y-0.179,len+0.731,9.893,southern?11.431:11.397,3.696,false);
}
function dormer(){
  const x=13.435,w=3.054,y=0.34;
  turn(x,y,0,()=>{
    const q=[-0.652,0.656].map(c=>cut(c,0.744,9.078,9.735,{trim:sash,depth:0.123,
      split:0,room:1.154,use:'study',drape:'parted',sill:false}));
    wall(-w/2,w/2,8.777,9.994,cover,q,6659);
    for(const f of q){sashParts(f);muntins(f,2,2);}
    for(const k of directions){
      const a=k*(w/2-0.051);
      B(a-0.047,0.007,8.708,a+0.048,2.143,9.959,cover);
      for(let j=1;j<6;j++){
        const p=a+0.049*k;
        B(p-0.013,0.076,8.777+j*0.193,p+0.012,2.138,8.796+j*0.193,lineJoint);
      }
    }
    drip(-w/2,w/2,0,8.914,0.173,0.106,white);
    B(-w/2,-0.163,8.724,w/2,0.827,8.918,dark);
  });
  crossGable(x,0.164,3.726,9.988,11.145,3.871,true);
}
export function upperStoreys(){
  const a=10.486,b=16.404;
  oriel(north,a,false);oriel(b,south,true);
  const middle=[12.069,14.837].map((x,i)=>cut(x,1.029,5.665,7.616,{
    trim:sash,split:6.57,room:1.874,drape:i?'reed':'parted',depth:0.194,sill:ash,use:'study'}));
  wall(a,b,ledge,eave,pale,middle,6656);
  for(const f of middle){
    muntins(f,4,3);
    B(f.x-0.54,-0.04,7.642,f.x+0.541,0.111,7.704,ash);
    drip(f.x-0.592,f.x+0.596,0,f.low-0.134,0.158,0.081,sash);
  }
  B(a-0.055,-0.219,8.409,b+0.053,0.615,8.631,sash);
  B(a-0.071,-0.263,8.613,b+0.078,0.444,8.677,white);
  B(a-0.041,-0.227,8.657,b+0.031,0.48,8.699,flashing);
  for(const x of [10.746,16.127])downlight(x,-0.126,8.395,3.414,1.138);
  dormer();
}
