// Shared construction tools. A face frame is right-handed: x goes along
// a facade, positive y is inside the room and z is always world vertical.
import { ShapeUtils, Vector2 } from 'three';
import { M, group } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { B, face, rod, quad, pole, tile, ring } from '../core/geometry.js';
import { X,Y,Z } from '../../../simulation/campus/coordinates.js';
import { glazing, shopPane, railPane, upperPane } from '../buildings/interiors.js';
import { emitter } from '../buildings/design.js';
export { X,Y,Z,V,M,group,face,rod,quad,pole,tile,ring,B,glazing,shopPane,railPane,upperPane,emitter };
export const v=(x,y,z=0)=>new V(x,y,z);
export const tri=(a,b,c,m)=>quad(a,b,c,c,m);
export const two=[-1,1];
export const ink=new M(0x292e2e,.31),steel=new M(0x868783,.41),
  zinc=new M(0xa1a39d,.48),soot=new M(0x48474a,.35),pine=new M(0x424f46,.33),
  copper=new M(0x786753,.39),edge=new M(0x8d867e,.0214),paper=new M(0xe8e6db,.127),
  iron=new M(0x3b3938,.352),black=new M(0x252729,.348),dark=new M(0x3e4245,.32),
  white=new M(0xf0eadb,.14),amber=new M(0xe4a72e,.14);
export function frame(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1],width=Math.hypot(dx,dy);
  if(width<1e-6)throw Error('Zero-length downtown face at '+a.join(','));
  return basis(a[0],a[1],dx/width,dy/width,width);
}
export function basis(x,y,dx,dy,width=0) {
  const along=v(dx,dy),back=v(-dy,dx);
  const p=(u,d,z)=>v(x+u*dx-d*dy,y+u*dy+d*dx,z);
  const wall=(a,b,d,z,t,m)=>{
    if(Math.abs((b-a)*(t-z))<1e-8)return;
    face(p(a,d,z),along.scale(b-a),Z.scale(t-z),m);
  };
  const cap=(a,b,d,e,z,m)=>face(p(a,d,z),along.scale(b-a),back.scale(e-d),m);
  function box(l,d,z,r,e,t,m){
    if(Math.abs((r-l)*(e-d)*(t-z))<1e-10)return;
    const P=p(l,d,z),u=along.scale(r-l),w=back.scale(e-d),h=Z.scale(t-z);
    face(P,u,h,m);
    face(P.add(u),w,h,m);
    face(P.add(u).add(w),u.scale(-1),h,m);
    face(P.add(w),w.scale(-1),h,m);
    face(P.add(h),u,w,m);
    face(P,w,u,m);
  }
  // A folded extrusion, retaining both reveals and the top/bottom returns.
  function rail(a,b,y0,y1,z0,z1,m){
    wall(a,b,y0,z0,z1,m);
    cap(a,b,y0,y1,z1,m);
    cap(b,a,y0,y1,z0,m);
    face(p(a,y1,z0),back.scale(y0-y1),Z.scale(z1-z0),m);
    face(p(b,y0,z0),back.scale(y1-y0),Z.scale(z1-z0),m);
  }
  return {p,along,back,width,wall,box,cap,rail};
}
export function plate(g,z,m,down=false,minCross=.00000012,packedXY=false) {
  const paths=g.map(r=>r.map(([x,y])=>new Vector2(x,y)));
  const triangles=ShapeUtils.triangulateShape(paths[0],paths.slice(1));
  const vertices=paths.flat().map(({x,y})=>v(x,y,typeof z==='number'?z:z(x,y)));
  for(const [i,j,k] of triangles){
    let a=vertices[i],b=vertices[j],c=vertices[k];
    let area=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    if(Math.abs(area)<minCross)continue;
    // A reprojected survey node can be micrometres from the grid line.
    // Test the winding of street faces in the same precision as the
    // vertex buffer. Do not emit a vertical sliver if all three XYs align.
    if(packedXY){
      const f=Math.fround;
      area=(f(b.x)-f(a.x))*(f(c.y)-f(a.y))-(f(b.y)-f(a.y))*(f(c.x)-f(a.x));
      if(area===0)continue;
    }
    if((area<0)!==down)[b,c]=[c,b];
    tri(a,b,c,m);
  }
}
export function sides(g,z,t,m) {
  for(const path of g)for(let i=0;i<path.length;i++){
    const [x,y]=path[i], [u,w]=path[(i+1)%path.length];
    quad(v(x,y,z),v(u,w,z),v(u,w,t),v(x,y,t),m);
  }
}
export function bend(path,width,z,m) {
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i];
    if(Math.hypot(b[0]-a[0],b[1]-a[1])<.003)continue;
    const f=frame(a,b);
    f.cap(0,f.width,-width/2,width/2,z,m);
  }
}
