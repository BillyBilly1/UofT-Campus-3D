// Bounds are [west,south,east,north] in Campus metres. The market mesh
// uses the same origin shift for the visible slab and its collision boxes.
import {johnRamp} from '../west/190-cut.js';
import {mc22Cut} from '../west/mc22-cut.js';
import {poolCut,galleryOfficeCut} from '../west/beverley-cut.js';
export const galleryRamp=[518,-1272.72,534,-1266.4];

// Only cut the foundation for the joined Campus district. A standalone
// Chinatown build has no Gallery Towers in the corresponding position.
export function aroundGallery(joined,dx,dy,draw){
  if(!joined)return draw;
  return [galleryRamp,poolCut,galleryOfficeCut,johnRamp,mc22Cut].reduce((emit,rect)=>outsidePit(rect,dx,dy,emit),draw);
}
function outsidePit([a,b,c,d],dx,dy,draw){
  const L=a-dx,R=c-dx,B=b-dy,T=d-dy;
  return (l,s,r,t)=>{
    if(l>=R||s>=T||r<=L||t<=B)return draw(l,s,r,t);
    const left=Math.max(l,L),right=Math.min(r,R);
    if(l<left)draw(l,s,left,t);
    if(r>right)draw(right,s,r,t);
    if(s<B)draw(left,s,right,B);
    if(t>T)draw(left,T,right,t);
  };
}

// Partition a rectilinear, fully rebuilt site into horizontal slabs.
// Each interval has constant west and east extents. No bounding-box shortcut
// across Trinity Square or the alley southeast of the Bell south tower.
export function bands(ring){
  const ys=Array.from(new Set(ring.map(p=>p[1]))).sort((a,b)=>a-b),out=[];
  for(let j=1;j<ys.length;j++){
    const lo=ys[j-1],hi=ys[j],mid=(lo+hi)/2,xs=[];
    for(let k=0;k<ring.length;k++){
      const [x,y]=ring[k],[u,v]=ring[(k+1)%ring.length];
      if(x!==u&&y!==v)throw Error('Non-rectilinear property boundary');
      if((y>mid)!==(v>mid))xs.push(x);
    }
    if(xs.length%2)throw Error('Unclosed property boundary');
    xs.sort((a,b)=>a-b);
    for(let k=0;k<xs.length;k+=2)out.push([xs[k],lo,xs[k+1],hi]);
  }
  return out;
}
function remainder(ring,[l,b,r,t],pieces){
  const cuts=[l,r,b,t];
  for(let k=0;k<4&&ring.length;k++){
    const key=k<2?'x':'y',s=k%2?-1:1,x=cuts[k],a=[],c=[];
    for(let j=0;j<ring.length;j++){
      const p=ring[j],q=ring[(j+1)%ring.length],u=s*(p[key]-x),v=s*(q[key]-x);
      if(u>=0)a.push(p);
      if(u<=0)c.push(p);
      if(u*v<0){
        const cross=p.add(q.sub(p).scale(u/(u-v)));
        cross[key]=x;
        a.push(cross);c.push(cross);
      }
    }
    if(c.length>2)pieces.push(c);
    ring=a;
  }
}
// Cut each of the original triangles, preserving its heights at the
// boundary even where a west-walk panel twists along the Yonge curve.
export function cutBed(cuts,p,q,r,t,material,emit){
  const left=Math.min(p.x,q.x,r.x,t.x),bottom=Math.min(p.y,q.y,r.y,t.y),
        right=Math.max(p.x,q.x,r.x,t.x),top=Math.max(p.y,q.y,r.y,t.y);
  let pieces;
  for(const cut of cuts){
    if(right<=cut[0]||top<=cut[1]||left>=cut[2]||bottom>=cut[3])continue;
    const old=pieces??[[p,q,r],[p,r,t]];
    pieces=[];
    for(const poly of old)remainder(poly,cut,pieces);
  }
  if(!pieces)return false;
  for(const poly of pieces)for(let j=2;j<poly.length;j++){
    const a=poly[0],b=poly[j-1],c=poly[j],area=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    if(area>1e-7)emit(a,b,c,material);
    else if(area< -1e-7)emit(a,c,b,material);
  }
  return true;
}

