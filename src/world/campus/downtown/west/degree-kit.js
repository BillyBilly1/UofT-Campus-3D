// 12 Degrees. Surface palette sampled by eye from the architect's west
// and southwest views. The black finish is anodized metal, not concrete.
import {B,M,v,span,div,rod,rodZ,beam,plate,quad,panel,frame,place,group,pi,alloy} from './craft.js';
import {degreeOrigin,degreeAxis} from './degree-plan.js';
export const graphite=new M(0x383339,.48), jamb=new M(0x464047,.51), bevel=new M(0x69646a,.54);
export const shadow=new M(0x27242a,.37), boot=new M(0x1f1e20,.32), oxide=new M(0x544d4d,.53);
export const fill=new M(0x4d4747,.0212), capStone=new M(0x807777,.0216), course=new M(0x4c4b49,.0214);
export const doorSkin=new M(0x95522f,.0218), plinth=new M(0x58534c,.0213);
export const point=new M(0xffe7b5,1.67), dimmer=new M(0xd6ac80,1.57);
export const foil=new M(0x6d6161,.49), room=new M(0x443b39,.37921), roomLit=new M(0xc1ad96,.37922);
export const privateGlass=new M(0x95baba,-7.37), railGlass=new M(0xbecfd4,-8.38), transom=new M(0x76969b,-7.35);
export const glass=[0xa3babe,0x81a6aa,0x738e96,0x92b0ac,0x77979d,0x8fa2ac,0xa9b7b6].map(c=>new M(c,-7.414));
export const white=new M(0xe2dfd3,.34), grey=new M(0x888c8e,.29), tint=new M(0xc3bbb2,.31);
export const wood=[0xb76434,0x984f27,0xa75725,0x87421b,0xbf6b33,0x9f5027,0xb3642f,0xb45e2b,0x9d552e].map(c=>new M(c,.0218));
const stone=[0x696161,0x6d6663,0x675e5e,0x746b66,0x635c5c,0x6c6665,0x7b726d,0x5f585a,0x554e50,0x79706e,0x867c76,0x706866,0x635e5f].map(c=>new M(c,.0212));
export function degreeGroup(name,draw){
  group('12 Degrees · Beverley / '+name);
  place(v(...degreeOrigin),v(...degreeAxis),draw);
}
export function shale(a,b,y,z,h,seed=0){
  // Raked shale. Each bed has an independent, slightly pitched split face.
  // At the head joints the mortar shows through the slots. Join a single
  // exposed upper arris to the course above, and close both visible ends.
  // No internal back walls, no hidden interlocking boxes.
  panel(a,b,y+.001,z,h,fill);
  const dy=[.077,.091,.053,.082,.108,.068,.13,.086,.071,.092,.129,.061,.066,.078];
  const len=[.41,.59,.77,.63,.94,.39,.57,.83,.61,.86,.66,.89,.48,.47,.52,.29,.55];
  let t=z,j=seed;
  while(h-t>.016){
    let k=(j*149+seed)%73,x=a,top=Math.min(h,t+dy[j%14]);
    if(h-top<.047)top=h;
    const low=t+.002,high=top-.003;
    const d=y-.006-.0026*((j*13+seed)%4),f=y-.016-.0028*((j*3+seed)%5);
    const A=v(a,d,low),D=v(a,f,high),C=v(b,f,high),G=v(b,d,low);
    const B0=v(a,y+.001,t),B1=v(b,y+.001,t),T0=v(a,y+.001,top),T1=v(b,y+.001,top);
    quad(A,D,T0,B0,stone[(j+2)%13]);quad(G,B1,T1,C,stone[(j+5)%13]);
    quad(D,C,T1,T0,stone[(j+3)%13]);quad(B0,B1,G,A,fill);
    while(x<b-.01){
      const code=(j*335+k*577+seed)%149;
      let r=x+len[code%17]*(x===a?.43+(code%7)*.093:1);
      if(b-r<.16)r=b;
      quad(v(x+.001,d,low),v(r-.001,d,low),v(r-.001,f,high),v(x+.001,f,high),stone[code%13]);
      if(code%7===0&&r-x>.342&&low<2.699)panel(x+.022,r-.018,f-.002,top-.021,top-.016,stone[(code+1)%13]);
      x=r;k++;
    }
    t=top;j++;
  }
}
export function shaleWall(l,r,y,d,z,h,s,side=3){
  B(l,y+.003,z,r,y+d,h,fill);
  shale(l,r,y,z,h,s);
  if(side&1)span([l,y+d],[l,y],w=>shale(0,w,0,z,h,s+5));
  if(side&2)span([r,y],[r,y+d],w=>shale(0,w,0,z,h,s+1));
  if(side&4)span([r,y+d],[l,y+d],w=>shale(0,w,0,z,h,s+3));
}
export function planks(l,r,y,z,h,n,offset=0){
  B(l,y+.005,z,r,y+.054,h,doorSkin);
  for(let i=0;i<n;i++){
    const a=div(i,n,l,r),b=div(i+1,n,l,r);
    B(a+.0018,y+((offset+i)%3)*.0015,z+.002,b-.0018,y+.013,h-.002,wood[(offset+3*i+Math.floor(i/3))%9]);
  }
}
export function crossBar(a,b,y,z,m=jamb) {
  B(a,y-.023,z-.025,b,y+.085,z+.025,m);
  panel(a+.012,b-.012,y-.025,z+.012,z+.02,bevel);
}
export function mullion(x,y,z,h,r=.026){
  B(x-r,y-.025,z,x+r,y+.093,h,jamb);
  panel(x-r+.003,x-r+.012,y-.028,z+.01,h-.01,bevel);
}
export function rail(a,b,z,h=1.092,n=0,frost=false){
  span(a,b,w=>{
    const k=n||Math.max(1,Math.ceil(w/1.413));
    B(-.019,-.027,z,w+.019,.036,z+.083,graphite);
    B(-.028,-.032,z+h-.055,w+.028,.041,z+h,jamb);
    for(let i=0;i<=k;i++){
      const x=w*i/k;
      B(x-.019,-.024,z+.038,x+.019,.028,z+h-.025,graphite);
      if(i===k)break;
      panel(x+.013,x+w/k-.013,.004,z+.07,z+h-.035,frost?privateGlass:railGlass);
    }
  });
}
export function downlight(x,y,z,r=.081){
  rodZ(x,y,z-.024,z+.007,r,alloy,12);
  rodZ(x,y,z-.028,z-.022,r*.75,point,12);
}
export function chair(u,t,z,angle=0,m=white,slotted=false){
  place(v(u,t,z),v(Math.cos(angle),Math.sin(angle)),()=>{
    for(const x of [-.209,.209]){
      beam(v(x,-.211,.015),v(x,.182,.427),.033,.031,alloy);
      beam(v(x,.211,.015),v(x,-.189,.441),.03,.029,alloy);
      B(x-.018,-.232,0,x+.018,-.193,.034,boot);
      B(x-.018,.192,0,x+.018,.232,.034,boot);
      beam(v(x,.186,.429),v(x,.262,.864),.032,.029,alloy);
    }
    B(-.249,-.229,.41,.249,.221,.467,m);
    if(slotted){
      for(let j=0;j<4;j++){
        const h=.617+.071*j,b=.186+.174*(h-.429);
        beam(v(-.239,b,h),v(.239,b,h),.058,.034,m,v(0,.173,.985));
      }
    }else beam(v(-.247,.241,.729),v(.247,.241,.729),.285,.038,m,v(0,.173,.985));
  });
}
export function table(u,t,z,r=.413){
  rodZ(u,t,z,z+.032,.231,graphite,12);
  rodZ(u,t,z+.03,z+.711,.029,alloy);
  rodZ(u,t,z+.704,z+.738,r,tint,16);
}
export function blind(a,b,y,h,rise,m=white){
  panel(a+.013,b-.013,y+.174,h-rise,h,m);
  B(a+.012,y+.163,h-rise-.02,b-.012,y+.182,h-rise+.012,grey);
}
export function gardenBox(u,t,z,r,d,n){
  B(u,t,z,r,d,z+.387,oxide);
  B(u-.023,t-.021,z+.341,r+.023,d+.021,z+.391,grey);
  B(u+.017,t+.014,z+.384,r-.017,d-.014,z+.404,fill);
  for(let i=0;i<n;i++){
    const x=div(i+.5,n,u,r),y=t+(d-t)*(.25+.084*((i*3)%7)),h=.24+.042*((i*7)%11);
    const root=v(x,y,z+.39);
    for(let k=0;k<7;k++){
      const q=2*pi*(k/7+i*.315),p=v(Math.cos(q),Math.sin(q)),w=v(-p.y,p.x).scale(.036);
      const stem=root.add(p.scale(.113)).add(v(0,0,h*.65)),tip=root.add(p.scale(.13+.027*(k%4))).add(v(0,0,h));
      const m=new M([0x76733c,0x4a602d,0x585e35,0x728147][(k+i)%4],.0217);
      quad(root,stem.add(w),tip,stem.sub(w),m);
    }
  }
}
