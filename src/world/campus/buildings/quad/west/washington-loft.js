// 18 Washington, University Family Housing photo series. Tie-backs,
// cup light, wood floor registers, the old chimney and exposed collars
// are visible in the bedroom and loft. The east, angled and central
// bedroom lights open on to one room, not three shallow window boxes.
import { B, V, M, X, Y, Z, face, quad, turn, line, red, skin, pane } from '../../robarts/sussex-detail.js';
import { iron, zinc, brass, warm } from '../../robarts/huron-detail.js';
import { emitter } from '../../design.js';
import { directions, oak } from './fabric.js';
import { white, shade, cream } from './washington-parts.js';

const cloth=new M(0xf0ebda,0.0218), fold=new M(0xc7bfb1,0.0218);
const plaster=new M(0xe0dcd1,0.0214), maple=new M(0xc59e78,0.0218);
const brick=red(0x944e36), board=new M(0x92643e,0.0218);
const darkWood=new M(0x674c34,0.0218);
const screw=new M(0x605857,0.28);

export function voile(f, y=0) {
  const {x,r,z,low}=f;
  const h=z-low;
  const b=y+0.306;
  line(x-r-0.062,b,z+0.018,x+r+0.062,b,z+0.018,0.019,screw,6);
  const edge=(k,j,d,w,t,n)=>new V(x+k*(r-w*(j/n)),b+0.067*d+(j%2)*0.051,low+h*t);
  // A folded strip meets another at the brass tie-back. The two
  // halves of the textile are gathered at different heights.
  for(const k of directions) {
    const c=k===1?0.376:0.433;
    const points=[[0.009,r*0.31,0.12],[c,r*0.132,0.962],[c+0.263,r*0.45,0.715],[0.997,r*0.812,0.061]];
    for(let i=0;i<3;i++) {
      const [a,u,s]=points[i], [e,v,t]=points[i+1];
      for(let j=0;j<6;j++) {
        const p=edge(k,j,s,u,a,6), q=edge(k,j+1,s,u,a,6);
        const l=edge(k,j,t,v,e,6), m=edge(k,j+1,t,v,e,6);
        quad(q,p,l,m,j%2?cloth:fold);
        quad(p,q,m,l,j%2?cloth:fold);
      }
    }
    for(let j=0;j<4;j++) {
      const p=x+k*(r-0.247*r*j);
      line(p,b-0.024,z-0.031,p,b-0.024,z+0.038,0.017,brass,5);
    }
    line(x+k*(r+0.041),b+0.037,low+c*h+0.033,x+k*(r-0.116),b+0.055,low+c*h-0.026,0.014,brass,5);
  }
}
const inner=new M(0xa8b2ba,-7);
function lining(a,b,y,z,h,windows) {
  turn(0,y+0.213,2,()=>{
    const holes=windows.map(f=>({...f,x:-f.x}));
    skin(-b,-a,z,h,plaster,holes);
    for(const f of holes) {
      pane(f,0.024,inner);
      const l=f.x-f.r+0.027,r=f.x+f.r-0.027;
      B(l-0.044,-0.072,f.low-0.091,r+0.046,0.017,f.low+0.021,white);
      B(l-0.056,-0.052,f.z-0.067,r+0.052,0.015,f.z+0.059,white);
      for(const u of [l,r])B(u-0.037,-0.054,f.low,u+0.036,0.021,f.z,white);
    }
    B(-b,-0.047,z,-a,0.017,z+0.155,cream);
  });
}
export function bedroomWall(key,b,y,lights) {
  const bounds={
    1831:[5.93,7.649],1818:[-0.119,b-0.103],1821:[8.442,10.355],
    1825:[0.103,b+0.121],1827:[11.088,11.461],
  }[key];
  if(bounds)lining(...bounds,y,4.103,7.281,lights.filter(f=>f.backed===false));
}
export function roomGable(a,x,b,y,z,t,f) {
  const l=f.x-f.r-0.009,r=f.x+f.r+0.009;
  const peak=new V(x,y+0.213,t),d=new V(l,y+0.213,f.z+0.081),e=new V(r,y+0.213,f.z+0.081);
  const h=new V(l,y+0.213,z),k=new V(r,y+0.213,z);
  const u=new V(a,y+0.213,z),v=new V(b,y+0.213,z);
  lining(l,r,y,z,f.z+0.081,[f]);
  quad(h,u,d,d,plaster);
  quad(d,u,peak,peak,plaster);
  quad(e,d,peak,peak,plaster);
  quad(v,e,peak,peak,plaster);
  quad(v,k,e,e,plaster);
}
function woodDeck(a,b,l,r,z) {
  B(a,l,z-0.118,b,r,z,maple);
  for(let y=l+0.089;y<r;y+=0.118)face(new V(a,y,z+0.004),X.scale(b-a),Y.scale(0.005),oak);
}
function register(x,y,z,w,h) {
  B(x-w/2,y-h/2,z+0.004,x+w/2,y+h/2,z+0.016,iron);
  for(let j=1;j<10;j++) {
    const u=x-w/2+w*j*0.1;
    B(u-0.006,y-h/2+0.009,z+0.016,u+0.006,y+h/2-0.009,z+0.021,zinc);
  }
  for(const k of directions) {
    const v=y+k*h/6;
    B(x-w/2+0.004,v-0.006,z+0.019,x+w/2-0.004,v+0.006,z+0.024,screw);
  }
}
export function bedroom18() {
  const a=5.901,b=11.437,z=4.107,t=7.271;
  woodDeck(a,b,0.109,4.723,z);
  // The bay floor follows the three facets out to the actual glazing.
  const v=new V(7.537,0.159,z),u=new V(8.391,-0.978,z);
  const l=new V(10.401,-0.978,z),r=new V(11.196,0.159,z);
  quad(v,u,l,r,maple);
  quad(r.add(Z.scale(t-z)),l.add(Z.scale(t-z)),u.add(Z.scale(t-z)),v.add(Z.scale(t-z)),plaster);
  B(a,0.14,t,b,4.698,t+0.126,plaster);
  B(a,0.158,z,a+0.113,4.612,t,plaster);
  B(a,4.583,z,b,4.717,t,plaster);
  B(b-0.04,0.129,z,b+0.053,4.684,t,plaster);
  B(6.968,3.918,z,7.323,4.668,t,plaster);
  // White back wall with a hollow doorway to the stair hall.
  B(5.951,4.392,z,6.113,4.512,t,white);
  B(7.114,4.391,z,11.409,4.513,t,white);
  B(6.048,4.422,z,7.112,4.572,z+2.203,shade);
  B(6.194,4.385,z,7.088,4.445,z+2.117,cream);
  for(const u of [4.221,5.142,5.992])B(6.301,4.331,u,6.996,4.393,u+0.091,white);
  for(const x of [6.244,6.629,7.037])B(x-0.031,4.341,z,x+0.035,4.386,z+2.043,white);
  B(6.939,4.289,5.086,6.991,4.395,5.152,brass);
  B(5.953,0.187,z,6.084,4.435,z+0.163,white);
  B(7.107,4.262,z,11.419,4.431,z+0.168,white);
  B(11.315,0.177,z,11.471,4.421,z+0.156,white);
  register(7.373,0.744,z,0.416,0.238);
  register(8.703,1.621,z,0.531,0.297);
  const x=8.391,y=2.022;
  line(x,y,t-0.072,x,y,t-0.024,0.156,screw,12,0.102);
  line(x,y,t-0.143,x,y,t-0.057,0.041,brass,8);
  line(x,y,t-0.164,x,y,t-0.124,0.239,screw,14,0.197);
  line(x,y,t-0.222,x,y,t-0.163,0.192,warm,14,0.231);
  line(x,y,t-0.286,x,y,t-0.223,0.041,warm,14,0.19);
  line(x,y,t-0.303,x,y,t-0.283,0.026,screw,6);
  emitter(new V(x,y,t-0.421),3.243,3.217,0xffdfae);
}
export function loft18() {
  const z=7.419,a=5.886,b=11.44;
  woodDeck(a,b,0.048,9.106,z);
  woodDeck(7.654,11.226,-0.963,0.055,z-0.004);
  const heel=new V(a+0.116,0.132,z),point=new V(a+0.116,4.412,10.482);
  quad(heel,new V(a+0.116,9.063,z),point,point,plaster);
  B(a,8.961,z,b,9.092,7.716,plaster);
  B(11.196,4.053,z,11.468,4.786,10.337,brick);
  B(11.131,4.247,8.737,11.215,4.628,9.126,plaster);
  // Purlins run east to west. The exposed collars are directly below
  // the ridge and the exposed stack is alongside the single east sash.
  const lo=new V(a+0.007,8.964,7.694), hi=new V(a+0.007,4.452,10.598);
  const span=X.scale(b-a-0.025);
  quad(lo,lo.add(span),hi.add(span),hi,plaster);
  const r=new V(11.226,0.157,7.493),l=new V(7.654,0.157,7.493);
  const m=new V(9.405,4.452,10.598),n=new V(9.405,-0.959,10.44);
  quad(l,hi,m,m,plaster);
  quad(r,m,hi.add(span),hi.add(span),plaster);
  quad(new V(a,0.151,7.493),hi,l,l,plaster);
  quad(new V(b,0.151,7.493),r,hi.add(span),hi.add(span),plaster);
  quad(new V(l.x,-0.96,l.z),l,m,n,plaster);
  quad(n,m,r,new V(r.x,-0.96,r.z),plaster);
  for(const p of [l,r]) B(p.x-0.021,-0.963,z,p.x+0.023,0.166,p.z+0.014,plaster);
  B(11.31,0.169,z,11.414,8.972,7.546,cream);
  for(const x of [6.271,7.472,8.619,9.868,11.047]) {
    B(x-0.077,2.713,9.573,x+0.072,6.173,9.736,board);
    B(x-0.071,2.757,9.557,x+0.067,6.169,9.579,darkWood);
    for(const v of [3.017,5.813])B(x-0.082,v,9.589,x-0.069,v+0.042,9.643,screw);
  }
  line(9.859,4.221,9.591,9.859,4.221,9,0.012,iron,5);
  line(9.859,4.221,8.811,9.859,4.221,9.045,0.211,cream,12,0.05);
  line(9.859,4.221,8.802,9.859,4.221,8.818,0.194,warm,12);
  emitter(new V(9.859,4.221,8.751),2.691,1.873,0xffdfa7);
}
