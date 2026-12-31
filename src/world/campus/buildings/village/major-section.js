// Roof sections in world metres. Breaks come from the 2024 orthophoto
// and the continuous strips of 2023 LiDAR returns. Flat on either end.
// The full measured ring is used, including all fingers and lane jogs.
import {V,M,quad,line} from '../robarts/sussex-detail.js';
import {zinc} from '../robarts/huron-detail.js';
import {grey,tar} from '../quad/west/fabric.js';

export const tile=new M(0x664e48,grey.g), pale=new M(0x8f8b84,grey.g),
  blue=new M(0x41434b,grey.g), slate=new M(0x34353a,grey.g),
  rubber=new M(0x504d4c,.231), white=new M(0xdcdcd7,.223);
export function section(paint,...xy){
  const cuts=[];
  for(let i=0;i<xy.length;i+=2)cuts.push({d:xy[i],z:xy[i+1]});
  cuts.sort((a,b)=>a.d-b.d);
  return {cuts,paint,axis:'x'};
}
export function transverse(...args){
  return {...section(...args),axis:'y'};
}
function at(s,t){
  const a=s.cuts;
  if(t<=a[0].d)return a[0].z;
  for(let i=1;i<a.length;i++)if(t<=a[i].d){
    const p=a[i-1],q=a[i];
    return p.z+(q.z-p.z)*(t-p.d)/(q.d-p.d);
  }
  return a[a.length-1].z;
}
export const level=(s,x,y)=>at(s,s.axis==='x'?x:y);

// Split a non-convex ring into vertical slabs at every vertex and roof
// break. A scan line can encounter several separate wings of one address.
// Fill each odd interval only. The lateral bands never span an open court.
export function roofSkin(p,s){
  const a=s.axis, b=a==='x'?'y':'x', dimensions=p.p.map(q=>q[a]);
  const breaks=[...new Set(dimensions.concat(s.cuts.map(c=>c.d)))].sort((x,y)=>x-y);
  const point=(d,t,z)=>a==='x'?new V(d,t,z):new V(t,d,z);
  const edges=[];
  for(let i=0;i<p.p.length;i++){
    const x=p.p[i],y=p.p[(i+1)%p.p.length];
    if(Math.abs(y[a]-x[a])<1e-6)continue;
    const u=(y[b]-x[b])/(y[a]-x[a]);
    edges.push({l:Math.min(x[a],y[a]),r:Math.max(x[a],y[a]),v:d=>x[b]+(d-x[a])*u});
  }
  for(let i=1;i<breaks.length;i++){
    const l=breaks[i-1],r=breaks[i],c=(l+r)/2;
    if(r-l<.00001)continue;
    const v=edges.filter(e=>e.l<c&&c<e.r).sort((a,b)=>a.v(c)-b.v(c));
    const h=at(s,l),k=at(s,r),flat=Math.abs(h-k)<.0001;
    const m=flat&&s.deck?s.deck:s.paint;
    for(let j=1;j<v.length;j+=2){
      const u=v[j-1],w=v[j];
      const face=(x,y,z,t,m)=>{
        const A=point(x,u.v(x),z),B=point(y,u.v(y),t),C=point(y,w.v(y),t),D=point(x,w.v(x),z);
        if(a==='x')quad(A,B,C,D,m);else quad(D,C,B,A,m);
      };
      face(l,r,h,k,m);
      // Flash only measured ridge lines. Sloped fields get thin slate
      // courses parallel to the ridge, continuous over all the slab cuts.
      if(s.cuts.some(t=>t.d===l)&&w.v(l)-u.v(l)>.04&&Math.abs(h-k)>.001)
        line(...coords(point(l,u.v(l),h+.014)),...coords(point(l,w.v(l),h+.014)),.034,zinc,5);
      if(!flat&&Math.abs(k-h)<(r-l)*1.4&&m!==white){
        const slope=(k-h)/(r-l);
        for(let z=Math.ceil(Math.min(h,k)/.254)*.254;z<Math.max(h,k);z+=.254){
          const x=l+(z-h)/slope,y=Math.min(x+.024,r);
          if(y-x>.003)face(x,y,z+.013,z+(y-x)*slope+.013,tar);
        }
      }
    }
  }
}
const coords=v=>[v.x,v.y,v.z];

// Continue the masonry head precisely to the pitched roof, including
// vertical steps in the rear and the intersections with adjacent walls.
export function wallHead(f,s,z,m){
  const a=s.axis,d=f.o[a],k=f.u[a],w=f.width;
  const cuts=[0,w];
  if(Math.abs(k)>1e-6)for(const q of s.cuts){
    const u=(q.d-d)/k;
    if(u>.0001&&u<w-.0001)cuts.push(u);
  }
  cuts.sort((x,y)=>x-y);
  const height=u=>at(s,d+u*k);
  const low=Math.max(z,Math.min(...cuts.map(height)));
  for(let j=1;j<cuts.length;j++){
    let l=cuts[j-1],r=cuts[j],h=height(l),t=height(r);
    if(h<=z&&t<=z)continue;
    if(h<z){l+=(r-l)*(z-h)/(t-h);h=z;}
    if(t<z){r-=(r-l)*(z-t)/(h-t);t=z;}
    if(h>low+.00001||t>low+.00001)quad(f.at(r,low),f.at(l,low),f.at(l,h),f.at(r,t),m);
    quad(f.at(r,t-.137,.064),f.at(l,h-.137,.064),f.at(l,h,.064),f.at(r,t,.064),zinc);
    quad(f.at(l,h),f.at(r,t),f.at(r,t,.064),f.at(l,h,.064),zinc);
    quad(f.at(l,h-.137,.064),f.at(r,t-.137,.064),f.at(r,t-.137),f.at(l,h-.137),zinc);
  }
  return low;
}
