// Queen's Park. The rebuilt west hall contains a long two-pitch
// lantern. The east hall has a four-sided clerestory around a solid cap.
// Heights are sampled at the roof intersections, not the eaves' shadows.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B,quad,pole,rod } from '../../core/geometry.js';
import { sides,stone,brown,lead,iron,cut,trim,shadow,copper,slate,
  bay,elevation,cornice,shaft,gable,mould,panel } from './stone.js';
const zinc=new M(0x747f81,.43),rib=new M(0x98a29e,.48),rail=new M(0x394347,.43),
  shingle=new M(0x515962,.21),hint=new M(0x89867f,.0214),
  light=new M(0x738b94,-7),soffit=new M(0x4a4e54,.27),
  bronze=new M(0x4d5e5b,.43),smoke=new M(0x26373d,.31);

export function plane(a,b,c,d,n,base=slate,lap=shingle){
  const p=t=>a.add(d.sub(a).scale(t)),q=t=>b.add(c.sub(b).scale(t));
  const normal=b.sub(a).cross(d.sub(a)).unit().scale(.022);
  for(let j=0;j<n;j++){
    const u=j/n,t=(j+1)/n,A=p(u),B=q(u);
    const v=A.add(normal),w=B.add(normal);
    quad(v,w,q(t),p(t),j%2===0?base:lap);
    quad(A,B,w,v,rail);
  }
  rod(a,b,.058,lead,6);
  rod(d,c,.046,zinc,6);
}
function westDormer(x){
  elevation(x,20.508,0,()=>{
    const r=1.771;
    panel(-r,r,0,20.375,21.049,brown);
    for(const s of sides){
      const u=s*.578;
      bay(u-.577,u+.579,0,21.049,25.038,.871,21.512,24.922,false,stone);
      B(u-.496,-.047,23.561,u+.492,.358,23.761,trim);
      B(s*1.133-.108,-.124,21.269,s*1.133+.102,.019,24.942,trim);
      B(s*1.418-.288,-.186,20.994,s*1.418+.301,1.868,25.223,stone);
      B(s*1.687-.117,.142,23.091,s*1.687+.12,5.676,26.249,stone);
      shaft(s*1.677,-.183,22.954,26.559,.119,true);
      rod(new V(s*1.672,-.183,26.541),new V(s*1.672,-.183,26.98),.157,cut,8,.053);
    }
    B(-.114,-.139,21.157,.118,1.831,25.111,trim);
    B(-r,-.117,24.929,r,5.893,26.399,stone);
    B(-r-.167,-.286,20.769,r+.162,1.824,21.196,cut);
    mould(0,-.119,24.916,1.144,.148,.118,false,14,[trim]);
    mould(0,-.123,24.916,1.301,.299,.154,false,16,[cut,trim]);
    for(let j=-6;j<=6;j++){
      const x=j*.176;
      B(x-.013,-.144,24.957,x+.013,-.121,24.959+Math.sqrt(1.122**2-x**2),shadow);
    }
    gable(0,-.174,26.391,1.796,28.631,5.991);
    pole(0,-.161,28.539,28.998,.089,trim,6);
    rod(new V(0,-.159,28.979),new V(0,-.159,29.286),.119,lead,7,.022);
  });
}
function westLantern(){
  const l=-43.102,r=-18.479,m=34.878,z=31.384,t=33.721;
  B(l-.127,m-4.626,z-.528,r+.149,m+4.626,z-.25,lead);
  B(l-.053,m-4.444,z-.263,r+.048,m+4.449,z-.173,smoke);
  for(const s of sides){
    const point=(x,u)=>new V(x,m+s*u*4.342,t-u*(t-z));
    B(l-.047,m+s*4.37-.067,z-.196,r+.045,m+s*4.37+.064,z+.153,zinc);
    for(let j=0;j<31;j++){
      const a=l+(r-l)*j/31,b=l+(r-l)*(j+1)/31;
      for(let k=0;k<4;k++){
        const lo=k/4,hi=(k+1)/4;
        const pane=[point(a,hi),point(b,hi),point(b,lo),point(a,lo)];
        quad(...(s<0?pane:pane.reverse()),light);
      }
      rod(point(a,1),point(a,0),.064,rib,5);
      if(j%3===1){
        const v=new V(0,0,-.219);
        rod(point(a,1).add(v),point(a,0).add(v),.067,iron,6);
      }
    }
    for(let j=0;j<=4;j++)rod(point(l,j/4),point(r,j/4),.057,zinc,6);
    for(const x of [l,r])rod(point(x,1),point(x,0),.108,lead,6);
  }
  B(l-.177,m-.128,t-.103,r+.184,m+.127,t+.128,rib);
  for(const x of [l,r]){
    const a=new V(x,m-4.412,z-.029),b=new V(x,m+4.412,z-.029),c=new V(x,m,t);
    quad(x===l?b:a,x===l?a:b,c,c,lead);
  }
}
export function westRoof(){
  for(const x of [-40.32,-34.279,-28.184,-21.918])westDormer(x);
  const l=-44.041,r=-16.698,y=20.964,z=24.421;
  B(l,y+1.516,z-.294,r,48.754,z,lead);
  plane(new V(l,y,z),new V(r,y,z),new V(r,28.862,31.078),new V(l,28.862,31.078),27);
  plane(new V(r,48.754,z),new V(l,48.754,z),new V(l,40.381,31.071),new V(r,40.381,31.071),28);
  B(l-.192,28.771,30.941,r,40.426,31.103,soffit);
  for(const x of [l,r]){
    const lo=new V(x,y,z),a=new V(x,28.931,31.064),b=new V(x,40.418,31.072),end=new V(x,48.741,z);
    quad(...(x===l?[lo,a,b,end]:[end,b,a,lo]),brown);
    rod(lo,a,.063,zinc,6);rod(b,end,.064,zinc,6);
  }
  for(const p of [28.97,40.286]){
    B(l-.111,p-.086,31.062,r+.013,p+.079,31.237,lead);
    for(let i=0;i<25;i++){
      const t=l+.936*i;
      B(t-.019,p-.118,31.166,t+.02,p+.117,31.26,zinc);
    }
  }
  westLantern();
  // Small flue on the rear pitch with a rectangular sandstone cap.
  B(-25.961,43.527,27.931,-24.987,45.088,31.131,brown);
  B(-26.092,43.392,30.909,-24.841,45.246,31.376,cut);
  for(const y of [43.935,44.639])B(-25.637,y-.218,31.361,-25.276,y+.222,31.433,iron);
  elevation(-27.827,48.527,2,()=>{
    bay(-1.601,1.601,0,23.827,26.174,1.563,24.512,25.931,false,stone,2);
    gable(0,0,26.155,1.596,27.813,4.071);
  });
}
function eastCupola(){
  const ring=(x,y,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>new V(31.563+u*x,35.656+v*y,z));
  const eave=ring(14.623,13.879,20.979),lower=ring(8.112,7.914,26.117),
    upper=ring(4.902,4.716,28.649),rim=ring(4.307,4.146,28.898),top=ring(.428,.412,32.077);
  for(let j=0;j<4;j++){
    const n=(j+1)%4;
    plane(eave[j],eave[n],lower[n],lower[j],22);
    const a=lower[j],b=lower[n],c=upper[n],d=upper[j];
    const p=u=>a.add(b.sub(a).scale(u)),q=u=>d.add(c.sub(d).scale(u));
    const norm=b.sub(a).cross(d.sub(a)).unit();
    const v=norm.scale(-.518);
    quad(a.add(v),b.add(v),c.add(v),d.add(v),smoke);
    quad(a,b,c,d,light);
    for(let i=0;i<=24;i++){
      rod(p(i/24),q(i/24),i%3===0?.073:.048,bronze,6);
      if(i%3===0)rod(p(i/24).add(v),q(i/24).add(v),.083,iron,6);
    }
    for(const h of [0,.468,1]){
      rod(a.add(d.sub(a).scale(h)),b.add(c.sub(b).scale(h)),.079,rib,6);
    }
    quad(d,c,rim[n],rim[j],copper);
    plane(rim[j],rim[n],top[n],top[j],14);
    rod(eave[j],a,.106,lead,7);rod(a,d,.094,zinc,6);rod(rim[j],top[j],.087,lead,7);
  }
  quad(...top,copper);
  pole(31.563,35.656,32.057,32.357,.239,lead,8);
  rod(new V(31.563,35.656,32.286),new V(31.563,35.656,33.609),.171,zinc,8,.021);
  for(const h of [32.683,32.947])pole(31.563,35.656,h,h+.072,.138,lead,8);
}
export function eastRoof(){
  B(16.732,21.831,20.624,45.786,49.543,20.983,lead);
  eastCupola();
  // Oxidised copper valley between the pavilion and the four-sided
  // skylight. The rake runs across a series of high dormer windows.
  const west=new V(40.485,35.632,26.34),east=new V(50.703,35.632,26.319);
  plane(new V(41.476,22.728,21.034),new V(50.716,22.728,21.034),east,west,14,copper,bronze);
  plane(new V(50.695,51.278,21.038),new V(37.97,51.278,21.038),west,east,15,copper,bronze);
  rod(west,east,.126,zinc,8);
  for(const x of [42.212,45.421,48.571]){
    for(const d of [-1,1]){
      const y=35.636+d*8.283;
      B(x-.338,y-.87,22.276,x+.341,y+.868,24.091,lead);
      B(x-.399,y-.891,23.997,x+.408,y+.899,24.138,hint);
      B(x-.257,y-.704,24.124,x+.256,y+.698,24.177,rail);
    }
  }
}
