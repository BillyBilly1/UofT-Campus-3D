import {bodyRadius,collides} from '../../src/simulation/barriers.js';
// Solve once per district against the detailed prototypes. A sapling can
// fit between adjacent walk-grid samples, especially on a sloping street.
// Use only rigid trunk rings at both shin and chest height. No canopy,
// planter, roof tree or existing bollard is sized as a trunk here.
import {streetTreeMask, treeMask} from './tree-signature.js';
import {modelCount,Birch} from '../../src/world/campus/landscape/tree-sites.js';

function sections(buffer) {
  const edges=[];
  const {length,size,pages}=buffer.raw;
  const point=i=>{
    const a=pages[Math.floor(i/size)],k=(i%size)*12;
    return [a[k],a[k+1],a[k+2]];
  };
  for(let i=0;i<length;i+=3) {
    const page=pages[Math.floor(i/size)],k=(i%size)*12;
    if(Math.round(page[k+10]*1e4)!==-7500)continue;
    const p=point(i),q=point(i+1),r=point(i+2);
    if(Math.min(p[2],q[2],r[2])>4.5)continue;
    for(const [a,b] of [[p,q],[q,r],[r,p]]) {
      if(Math.abs(a[2]-b[2])<1e-7)continue;
      edges.push(a[2]<b[2]?[a,b]:[b,a]);
    }
  }
  return edges.sort(([a],[b])=>a[2]-b[2]);
}

function extent(edges,z,s,c,reach=.62) {
  let l=1,r=-1,b=1,t=-1,n=0;
  for(const [u,v] of edges) {
    if(u[2]>z)break;
    if(v[2]<=z)continue;
    const f=(z-u[2])/(v[2]-u[2]);
    const a=u[0]+f*(v[0]-u[0]),d=u[1]+f*(v[1]-u[1]);
    const x=a*c-d*s,y=a*s+d*c;
    if(x*x+y*y>reach**2)continue;
    l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);t=Math.max(t,y);n++;
  }
  if(n>=4&&r-l>.018&&t-b>.018)return {l,r,b,t};
}

// A Birch consists of four disconnected, outward-leaning trunks. Keep the
// components separate when slicing. Taking one envelope at eye height
// would also obstruct the spaces *between* the four curved stems.
function stemRings(edges) {
  const links=new Map(),seen=new Set(),parts=[];
  const key=p=>p.map(v=>Math.round(v*1e5)).join(',');
  for(const edge of edges)for(const p of edge){
    const k=key(p);
    if(!links.has(k))links.set(k,[]);
    links.get(k).push(edge);
  }
  for(const edge of edges){
    if(seen.has(edge))continue;
    const part=[],queue=[edge];
    while(queue.length){
      const next=queue.pop();
      if(seen.has(next))continue;
      seen.add(next);part.push(next);
      for(const point of next)for(const e of links.get(key(point)))if(!seen.has(e))queue.push(e);
    }
    parts.push(part.sort(([a],[b])=>a[2]-b[2]));
  }
  return parts;
}

function highStem(edges,[x,y,z,yaw,width,height],floor,core=false) {
  const c=Math.cos(yaw)*width,s=Math.sin(yaw)*width;
  const slice=h=>extent(edges,(floor+h-z)/height,s,c,1.25);
  const shin=slice(.41),chest=slice(1.04),eye=slice(1.61);
  if(!shin||!chest||!eye)return;
  if(Math.min(chest.r-chest.l,chest.t-chest.b,eye.r-eye.l,eye.t-eye.b)<(core ? .09 : .16))return;
  // A rigid stem must continue to the base and intersect on both upper
  // rings. Work only within the common footprint, even on a steep lean.
  const l=Math.max(chest.l,eye.l),r=Math.min(chest.r,eye.r);
  const b=Math.max(chest.b,eye.b),t=Math.min(chest.t,eye.t);
  const radius=.42*Math.min(r-l,t-b);
  if(radius<(core ? .001 : .008))return;
  const dx=(l+r-shin.l-shin.r)/2,dy=(b+t-shin.b-shin.t)/2;
  if(Math.hypot(dx,dy)>.32)return;
  const a=x+(l+r)/2,d=y+(b+t)/2;
  if(core){
    // This is a centreline guard for a standing adult. barriers.js
    // accounts for the body radius. Do not apply that clearance here.
    const k=Math.min(.009,radius);
    return {l:x+l,r:x+r,b:y+b,t:y+t,
      box:{left:a-k,right:a+k,bottom:d-k,top:d+k}};
  }
  return {left:a-radius,right:a+radius,bottom:d-radius,top:d+radius};
}

export function trunkBox(edges,[x,y,z,yaw,width,height],floor) {
  if(!Number.isFinite(floor)||Math.abs(floor-z)>.7||height<=0||width<=0)return;
  const c=Math.cos(yaw)*width,s=Math.sin(yaw)*width;
  const low=extent(edges,(floor+.41-z)/height,s,c);
  const high=extent(edges,(floor+1.04-z)/height,s,c);
  if(!low||!high)return;
  // Intersect two sections so that an outward bough cannot inflate the
  // box. Fit inside their widths, leaving the player radius to barriers.
  const l=Math.max(low.l,high.l),r=Math.min(low.r,high.r);
  const b=Math.max(low.b,high.b),t=Math.min(low.t,high.t);
  const a=(l+r)/2,d=(b+t)/2;
  // Small leaning saplings can have only a few millimetres in common
  // between the two sections. Reject split stems and offset branches.
  let radius=Math.min(.445,.42*Math.min(r-l,t-b));
  if(radius<=0 || Math.hypot(a,d)>radius+.09)return;
  if(radius<.009) {
    const x0=(low.l+low.r)/2,y0=(low.b+low.t)/2;
    if(Math.hypot(x0,y0)>.08 || Math.hypot(x0-(high.l+high.r)/2,y0-(high.b+high.t)/2)>.09)return;
    radius=.009;
  }
  return {left:x+a-radius,right:x+a+radius,bottom:y+d-radius,top:y+d+radius};
}

export function trunkBarriers(mesh,grade,fit) {
  const cache=new Map(),grid=new Map(),extra=new Map();
  const key=(x,y)=>Math.floor(x/8)+4096*Math.floor(y/8);
  function index(box){
    for(let i=Math.floor(box.left/8);i<=Math.floor(box.right/8);i++)
      for(let j=Math.floor(box.bottom/8);j<=Math.floor(box.top/8);j++){
        const k=i+4096*j;
        if(!grid.has(k))grid.set(k,[]);
        grid.get(k).push(box);
      }
  }
  const contains=(x,y)=>(grid.get(key(x,y))??[]).some(
    a=>a.left<=x&&x<=a.right&&a.bottom<=y&&y<=a.top);
  for(const box of mesh.boxes)index(box);
  const stats={trees:0,sections:0,existing:0,added:0};
  // Only add an offset stem if the player can actually reach its core.
  const covered=(x,y)=>{
    for(const u of [x-bodyRadius,x+bodyRadius])for(const v of [y-bodyRadius,y+bodyRadius]){
      const near=grid.get(key(u,v));
      if(near&&collides(x,y,near))return true;
    }
    return false;
  };
  let stems;
  for(const row of mesh.placements) {
    const [x,y,z,,,,,id]=row;
    // Chinatown computes its own barriers in local coordinates before
    // joinCity translates the prototype indices and their boxes together.
    if (!mesh.grove) {
      if (id!==1 && id!==2) continue;
    } else if (id>=modelCount) {
      if (!extra.has(id)) {
        const {length,size,pages}=mesh.prototypes[id].raw;
        extra.set(id,treeMask(length,i=>pages[Math.floor(i/size)][i%size*12+10])===streetTreeMask);
      }
      if (!extra.get(id)) continue;
    }
    stats.trees++;
    if(!cache.has(id))cache.set(id,sections(mesh.prototypes[id]));
    const level=grade(x,y,z);
    const b=trunkBox(cache.get(id),row,level);
    if(!b)continue;
    function add(box){
      stats.sections++;
      if(fit)fit(box,x,y);
      const u=(box.left+box.right)/2,v=(box.bottom+box.top)/2;
      // An existing root block cannot stand in for an offset Birch stem.
      // Check that stem's own centre. Repeated builds remain idempotent.
      if((box===b&&contains(x,y))||contains(u,v)){
        stats.existing++;
      }else {
        mesh.boxes.push(box);index(box);stats.added++;
      }
    }
    add(b);
    if(mesh.grove&&id===Birch){
      stems??=stemRings(cache.get(id));
      for(const ring of stems){
        const stem=highStem(ring,row,level);
        if(stem&&!covered((stem.left+stem.right)/2,(stem.bottom+stem.top)/2))add(stem);
      }
      // A planter can cover a stem centre yet leave its outside edge
      // reachable. Slice the actual wood from its planted base as well:
      // the grade at the exact centre can be the top of the planter.
      // Preserve the original boxes first, then cover only rigid stems
      // with a common chest/eye section that is still reachable.
      for(const ring of stems){
        const stem=highStem(ring,row,z,true);
        if(!stem)continue;
        const {l,r,b,t,box}=stem;
        if(!covered(l,b)||!covered(l,t)||!covered(r,b)||!covered(r,t)||
           !covered((l+r)/2,(b+t)/2))add(box);
      }
    }
  }
  return stats;
}
