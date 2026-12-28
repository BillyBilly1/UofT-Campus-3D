// Campus winter study, winter-27_182. The camera looks east to the
// St Thomas gable. The slide roof is set at an angle to Washington Avenue.
import { B, M, V, X, Y, Z, group, place, line, quad, face, turn } from '../../robarts/sussex-detail.js';
import { iron, zinc, ivory } from '../../robarts/huron-detail.js';
import { directions, segment } from './fabric.js';
import { playRail } from '../../../../../simulation/campus/quad-west.js';

const carmine=new M(0x972f37,0.311), blue=new M(0x284d9e,0.216);
const step=new M(0x183069,0.197), sun=new M(0xd1aa39,0.287);
const ground=new M(0xc09f79,0.0216), boot=new M(0x282728,0.141);

// Bent pipe swing supports have a continuous rounded top, not a triangular
// peak. Paired chains are connected by empty flexible rubber seats.
function swings(x,y,a,n) {
  place(new V(x,y),new V(Math.cos(a),Math.sin(a)),()=>{
    const w=n*1.518+0.32;
    for(const t of [-w/2,w/2]) {
      for(const k of directions) {
        line(0.743*k,t,0.089,0.591*k,t,2.304,0.069,carmine,8);
        const arc=t0=>new V(0.591*k*Math.cos(t0),t,2.304+0.436*Math.sin(t0));
        for(let i=0;i<5;i++){
          const p=arc(i*Math.PI/10),q=arc((i+1)*Math.PI/10);
          line(p.x,t,p.z,q.x,t,q.z,0.067,carmine,8);
        }
      }
      line(0,t-0.104,2.741,0,t+0.104,2.741,0.103,carmine,8);
    }
    line(0,-w/2,2.74,0,w/2,2.74,0.081,carmine,9);
    for(let i=0;i<n;i++){
      const v=(i-(n-1)/2)*1.518;
      for(const k of directions) {
        const b=v+0.342*k;
        line(0,b-0.058,2.741,0,b+0.058,2.741,0.088,zinc,6);
        line(0,b,2.695,0,v+0.253*k,0.772,0.013,zinc,5);
        line(0,v+0.253*k,0.774,0,v+0.271*k,0.679,0.021,iron,5);
      }
      for(let j=-3;j<3;j++) {
        const p=(u)=>new V(-0.134,v+0.092*u,0.541+0.017*u*u);
        const u=p(j),q=p(j+1);
        const axis=X.scale(0.269),drop=Z.scale(-0.026);
        quad(u,u.add(axis),q.add(axis),q,boot);
        quad(q.add(drop),q.add(axis).add(drop),u.add(axis).add(drop),u.add(drop),boot);
        quad(u,q,q.add(drop),u.add(drop),boot);
        quad(u.add(axis),u.add(axis).add(drop),q.add(axis).add(drop),q.add(axis),boot);
      }
    }
  });
}

function slide() {
  place(new V(295.592,473.207),new V(0.9481,-0.31796),()=>{
    const x=1.221,y=1.313;
    B(-x,-y,1.301,x,y,1.419,step);
    for(const a of directions)for(const b of directions) {
      const u=x*a,v=y*b;
      line(u,v,0.086,u,v,3.476,0.064,carmine,7);
      line(u,v,1.114,u,v,1.431,0.09,sun,8);
      line(u,v,2.693,u,v,2.777,0.095,blue,7);
    }
    for(const k of directions) {
      const a=new V(-1.436,k*1.541,3.237),b=new V(1.436,k*1.541,3.237);
      const c=new V(1.436,0,4.102),d=new V(-1.436,0,4.102);
      if(k<0)quad(a,b,c,d,blue);else quad(b,a,d,c,blue);
      const rise=Z.scale(-0.078);
      if (k<0) {
        quad(b.add(rise),a.add(rise),d.add(rise),c.add(rise),step);
        quad(a,a.add(rise),b.add(rise),b,step);
      } else {
        quad(a.add(rise),b.add(rise),c.add(rise),d.add(rise),step);
        quad(b,b.add(rise),a.add(rise),a,step);
      }
      for(const r of [a,b])line(r.x,r.y,r.z,r.x,0,c.z,0.039,blue,6);
      for(let j=1;j<7;j++)line(-1.434+j*0.409,k*1.541,3.233,-1.434+j*0.409,0,4.112,0.014,step,4);
      line(-1.17,k*y,2.508,1.172,k*y,2.508,0.039,sun,7);
      for(let i=-5;i<=5;i++)line(i*0.209,k*y,1.412,i*0.209,k*y,2.508,0.022,sun,5);
      line(-1.191,k*0.685,1.411,-1.191,k*0.685,2.448,0.043,sun,7);
      line(-1.191,k*0.685,2.447,-1.191,k*y,2.447,0.043,sun,7);
      for(let j=1;j<4;j++) {
        line(-1.191,k*(0.69+j*0.159),1.421,-1.191,k*(0.69+j*0.159),2.449,0.021,sun,6);
        line(1.191,k*(0.69+j*0.159),1.421,1.191,k*(0.69+j*0.159),2.449,0.021,sun,6);
      }
      line(1.191,k*0.685,1.411,1.191,k*0.685,2.448,0.043,sun,7);
      line(1.191,k*0.685,2.447,1.191,k*y,2.447,0.043,sun,7);
      line(1.132,k*0.679,2.167,2.951,k*0.679,1.046,0.044,sun,7);
      line(2.951,k*0.679,1.046,2.951,k*0.679,0.142,0.039,sun,6);
    }
    for(let j=0;j<7;j++) {
      const x=1.211+j*0.243,z=1.264-j*0.157;
      B(x,-0.672,z-0.087,x+0.252,0.672,z,blue);
      for(const k of directions)B(x,k*0.617-0.032,z-0.18,x+0.247,k*0.617+0.032,z+0.051,step);
    }
    // Twin troughs share the centre rib. Profile uses a horizontal seat
    // behind each crest and a short rising lip above the sand.
    const p=(i,j)=>new V(-1.198-2.773*i/12,j,0.899+0.518*Math.cos(i*Math.PI/12));
    for(let i=0;i<12;i++) {
      const a=p(i,-0.717),b=p(i+1,-0.717),u=Y.scale(1.434),t=Z.scale(-0.072);
      quad(b,a,a.add(u),b.add(u),blue);
      quad(a.add(t),b.add(t),b.add(u).add(t),a.add(u).add(t),step);
      for(const j of [-0.708,0,0.708]) {
        const a=p(i,j),b=p(i+1,j),z=j===0?0.073:0.172;
        const h=Z.scale(z);
        quad(a.add(t),b.add(t),b.add(h),a.add(h),blue);
        line(a.x,j,a.z+z,b.x,j,b.z+z,0.049,blue,6);
      }
    }
    for (const k of directions)line(-3.672,0.477*k,0.137,-3.672,0.477*k,0.394,0.048,carmine,6);
  });
}
export function washingtonPlay() {
  group('华盛顿大道东口围栏与游乐场 · Washington Avenue east play yard');
  for(const [x,y,u,v] of playRail)segment(x,y,u,v,w=>{
    const n=Math.ceil(w/2.137);
    for (let i=0;i<=n;i++)line(w*i/n,0,0.089,w*i/n,0,1.396,0.042,iron,6);
    for(const h of [0.218,1.311]) B(0,-0.026,h,w,0.029,h+0.047,iron);
    const t=Math.ceil(w/0.174);
    for(let i=0;i<t;i++)B(w*(i+0.5)/t-0.009,-0.013,0.239,w*(i+0.5)/t+0.009,0.012,1.337,iron);
  });
  const p=new V(274.133,468.578,0.115), q=new V(274.133,472.081,0.115);
  const t=new V(280.082,477.243,0.115);
  quad(p,new V(t.x,p.y,p.z),t,q,ground);
  B(t.x,p.y,0.071,308.927,t.y,p.z,ground);
  B(297.081,t.y,0.066,308.926,481.571,0.116,ground);
  swings(283.561,473.196,-0.017,2);
  swings(305.228,475.499,Math.PI/2+0.018,2);
  slide();
}
