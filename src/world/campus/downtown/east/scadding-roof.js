// Two pitches over the projecting cornice. Framing is cut where each
// dormer goes through the slate, before the front sash and returns go in.
import { M,B,v,quad,tri,span,group,rod,tube,slab,strip,TAU } from './construction.js';
import {
  hood,archBrick,sash,windowAC,panel,bed,end,cladding,washed,char,soot,faded,
  brick,reveal,dressed,label,darken,lead,putty,wood,shadow,shut,trim,cream,
  slate,sky,glass,ink,
} from './house-craft.js';

const cap=new M(0x8c8883,.421),sheet=new M(0x514e4c,.0228),
  graphite=new M(0x393e44,.0228),coal=new M(0x3f3b39,.0214);
const top=16.237,edge=12.113,bend=14.634;
const corners=(l,b,r,t)=>[[l,b],[r,b],[r,t],[l,t]];
const lower=corners(-.169,.081,7.627,9.152),upper=corners(1.273,1.566,6.12,7.599);
const crown=corners(3.188,3.518,4.318,5.491);
const dormers=[
  [[4.047,1.616,14.37,false]],
  [[6.897,1.772,14.506,false]],
  [[3.936,1.358,14.399,false],[5.822,1.238,14.436,false]],
  [[4.527,1.267,14.021,true]],
];
function dormer(x,y,w,h,fan) {
  const l=x-.5*w,r=x+.5*w,s=edge+.116,H=h-.214;
  // The dormer at the west has a metal sleeve below the glazing.
  span([0,y],[1,y],()=>{
    for(const q of [l,r]) {
      end(q,q===l?1.48:0,q===l?0:1.48,s-.083,H,wood);
      B(q-.063,-.071,s-.04,q+.061,.078,H+.021,cream);
      for(let i=1;i<6;i++){
        const b=i*.225+.019;
        B(q-.025,b,s+.333*i,q+.019,b+.017,H,putty);
      }
    }
    const z=fan?s+.24:s+.092;
    B(l-.068,-.133,s-.109,r+.062,.162,z,lead);
    B(l-.072,-.146,z-.048,r+.069,.09,z+.026,wood);
    B(l-.054,-.049,H-.153,r+.059,.053,H+.029,putty);
    sash([l+.046,z,r-.046,H-.125],{cols:2,rows:2,split:w>1.49,frame:cream,
      shadowLevel:fan?2:6,glassTint:sky,depth:.694,sashDepth:.127});
    if(fan)windowAC(l+.217,-.019,s+.021,.579,.372,.337);
    tri(v(l,-.016,H),v(r,-.016,H),v(x,-.016,h-.028),putty);
    if(w>1.29){
      rod(v(x,-.014,H+.079),v(x,-.046,H+.079),.083,lead,14);
      rod(v(x,-.044,H+.079),v(x,-.048,H+.079),.061,ink,14);
    }
    for(const [u,k]of [[l,-1],[r,1]]){
      const p=v(u+k*.116,-.128,H-.015),q=v(x,-.128,h+.01);
      const t=v(0,1.587,.026);
      if(k<0)quad(p,q,q.add(t),p.add(t),slate);
      else quad(q,p,p.add(t),q.add(t),slate);
      tube(p,q,.043,cream,6);
      tube(p,p.add(t),.047,lead,6);
      tube(p.add(v(0,-.016,-.035)),q.add(v(0,-.016,-.035)),.02,putty,6);
    }
    tube(v(x,-.133,h+.023),v(x,1.548,h+.044),.032,cap,7);
  });
}
function face(length,i,lo,hi,lowerEnd,upperEnd){
  // Work on one directed cornice at a time. Inclined trapezoids continue
  // above each cheek and below the sill so that the roof stays watertight.
  const l=lo[0],r=lowerEnd[0],a=hi[0],b=upperEnd[0],n=hi[1]-lo[1],o=lo[1];
  const p=(x,f)=>v(x,o+n*f,edge+f*(bend-edge));
  const point=(f,left)=>left?l+(a-l)*f:r+(b-r)*f;
  const rakes=dormers[i];
  const g=.029,u=.752;
  const patch=(f,t,L=point(f,true),R=point(f,false),A=point(t,true),C=point(t,false))=>{
    quad(p(L,f),p(R,f),p(C,t),p(A,t),i===1?sheet:slate);
  };
  patch(0,g);patch(u,1);
  let L=point(g,true),A=point(u,true);
  for(const [x,w,h,fan]of rakes){
    const s=x-w*.5+.043,t=x+w*.5-.043;
    patch(g,u,L,s,A,s);
    L=A=t;
    dormer(x,o-.042,w,h,fan);
  }
  patch(g,u,L,point(g,false),A,point(u,false));
  tube(p(l,0),p(a,1),.035,lead,6);
  tube(p(a,1),p(b,1),.031,lead,6);
  B(-.123,-.108,11.924,length+.123,.033,11.984,soot);
  B(-.163,-.173,11.982,length+.169,.064,12.061,wood);
  B(-.191,-.219,12.059,length+.197,.145,12.114,lead);
  const count=Math.round(length/.247);
  for(let j=0;j<count;j++){
    const x=(j+.5)*length/count;
    B(x-.049,-.102,11.833,x+.049,.024,11.947,wood);
  }
}
function stack(){
  const x=4.539,y=5.1;
  const p=(l,d)=>corners(x-l,y-d,x+l,y+d);
  slab(p(.342,.467),15.317,17.37,brick,soot);
  slab(p(.412,.536),15.786,16.234,lead,lead);
  slab(p(.389,.516),17.168,17.238,brick,char);
  slab(p(.447,.547),17.303,17.398,char,brick);
  const vents=[-1,1].map(t=>corners(x-.24,y+t*.246-.149,x+.24,y+t*.246+.149));
  slab(p(.443,.534),17.376,17.516,cap,dressed,lead,vents);
  for(const q of vents)slab(q,17.391,17.413,coal,coal,null);
}
export function scadRoof(w,d){
  group('6 Trinity Square • two-pitch hip, five attic windows and chimney');
  const length=[w,d,w,d],cornersLocal=corners(0,0,w,d);
  for(let i=0;i<4;i++){
    const j=(i+1)%4,a=cornersLocal[i],b=cornersLocal[j];
    const local=([x,y])=>{
      const e=(b[0]-a[0])/length[i],f=(b[1]-a[1])/length[i];
      return [(x-a[0])*e+(y-a[1])*f,(y-a[1])*e-(x-a[0])*f];
    };
    span(a,b,n=>face(n,i,local(lower[i]),local(upper[i]),local(lower[j]),local(upper[j])));
    const A=v(...upper[i],bend),C=v(...upper[j],bend),P=v(...crown[i],top),Q=v(...crown[j],top);
    quad(A,C,Q,P,slate);
    tube(A,P,.033,lead,6);
    tube(P,Q,.038,cap,6);
  }
  slab(crown,top-.064,top,graphite,lead);
  stack();
}
