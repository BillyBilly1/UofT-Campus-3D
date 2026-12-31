import {insetEdges} from './inset-edges.js';
// Offline XY intersections of the *delivered* Float32 triangles. A
// sample grid cannot see a 4 cm line or two triangulations of a narrow
// kerb. Keep the two height planes throughout the clipping operation.
const inks = new Map([
  [1140,[0xe8e2d7,0xe8e2d8]], [1090,[0xe5b54b,0xdfac48]],
  [1150,[0xeae4d4,0xe2b349]], [1300,[0xe0b260,0xe4e0d9]],
  [219,[0x4e8b76,0x388267,0xc6a35c]], [213,[0x437f54,0x40836d]],
  [1100,[0xc79940,0xd6d3bf]], [1180,[0xdedacf,0xe4e1d8,0xd4cfc3]],
  [1230,[0xe0ac4e]], [1700,[0xd9d6c9]],
  [1200,[0xeaa830,0xb58836,0xd3c9ae,0xf1eeea,0xdfd9cb]],
  // Atkinson's .116 / f3eddf is a basketball court, not a road.
  [214,[0x65945d]], [1210,[0xe8e5d9]],
]);
export const paint=(m,c)=>inks.get(m)?.includes(c)??false;
// The walk at Gould carries markings on brick. Keep this distinct
// from the motor-vehicle inventory and lane-width calculation.
// Bloor crossings also run over the granite separator, and the
// outlined Dalton parking pocket has a separate inlay. Neither surface
// belongs in the through-lane or width inventory.
export const pedestrianDeck=(m,c,group)=>m===222&&c===0x988779 ||
  m===214 && (c===0xb9b5ab && group==='Bloor / roadbed, cycle tracks and raised footways' ||
              c===0x514f50 && group==='Bloor / Dalton Rd');
export function asphalt(m,c,x,y) {
  if (m===219) return c===0x464649;
  // These finishes are also used on the west parking court and
  // hospital drive. Distinguish the two contiguous through-road panels.
  if (m===222) return c===0x656466 || c===0x606164 ||
    c===0x5e5b5b && x>1152 && x<1175 && y>=-321 && y<-274 ||
    c===0x666567 && x>1174 && x<1300 && y>=-321 && y<-310;
  if (m!==213 && m!==-6910 && m!==-6920 && m!==-6950)return false;
  const r=c>>16,g=c>>8&255,b=c&255;
  return r<=137 && Math.max(r,g,b)-Math.min(r,g,b)<20;
}

const area2=(p,u,v)=>(u[0]-p[0])*(v[1]-p[1])-(u[1]-p[1])*(v[0]-p[0]);
const xy=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
export function clipToTriangle(a,b) {
  // Both convex polygons are CCW. Reject shared edges and isolated points.
  let poly=a;
  for(let i=0;i<b.length;i++){
    const p=b[i],q=b[(i+1)%b.length];
    let old=poly.at(-1),d=area2(p,q,old);
    const result=[];
    for(const next of poly) {
      const t=area2(p,q,next);
      if((d>0)!==(t>0))result.push(xy(old,next,d/(d-t)));
      if(t>0)result.push(next);
      old=next;d=t;
    }
    if(result.length<3)return;
    poly=result;
  }
  return poly;
}
export function roadFace(id,mat,col,a,b,c,mark=false) {
  const twice=area2(a,b,c);
  if(twice<=0)return;
  const dx=((b[2]-a[2])*(c[1]-a[1])-(c[2]-a[2])*(b[1]-a[1]))/twice;
  const dy=((c[2]-a[2])*(b[0]-a[0])-(b[2]-a[2])*(c[0]-a[0]))/twice;
  const bounds=k=>[Math.min(a[k],b[k],c[k]),Math.max(a[k],b[k],c[k])];
  const [l,r]=bounds(0),[d,t]=bounds(1),[lo,hi]=bounds(2);
  return {p:[a,b,c],id,mat,col,mark,dx,dy,l,r,d,t,lo,hi,area:twice/2};
}
const zAt=(f,x,y)=>f.p[0][2]+f.dx*(x-f.p[0][0])+f.dy*(y-f.p[0][1]);
const contains=(f,x,y)=>{
  if (x<f.l||x>f.r||y<f.d||y>f.t)return false;
  const pt=[x,y], [a,b,c]=f.p;
  return area2(a,b,pt)>=-1e-8 && area2(b,c,pt)>=-1e-8 && area2(c,a,pt)>=-1e-8;
};
const rounding=(x,k=1e5)=>Math.round(x*k)/k;
export function contact(a,b) {
  if (a.r<=b.l||b.r<=a.l||a.t<=b.d||b.t<=a.d||a.hi<b.lo-.00075||b.hi<a.lo-.00075)return;
  const p=clipToTriangle(a.p,b.p);
  if(!p)return;
  let area=0;
  for(let i=2;i<p.length;i++)area+=area2(p[0],p[i-1],p[i])/2;
  if(area<.000004)return;
  let min=Infinity,max=-Infinity,x=0,y=0;
  for(const [u,v]of p) {
    const dz=zAt(a,u,v)-zAt(b,u,v);
    min=Math.min(min,dz);max=Math.max(max,dz);x+=u;y+=v;
  }
  if(min>.00075||max<-.00075)return;
  x/=p.length;y/=p.length;
  const type=min>=-.0001&&max<=.0001?'coplanar':min<-.001&&max>.001?'crossing':'near';
  return {x,y,z:zAt(a,x,y),min,max,area,type,poly:p};
}
const bin=u=>Math.floor(u/8);
const cell=(x,y)=>bin(x)+8192*bin(y);
// Half-plane split in double precision. Every test below operates on
// an actual piece of the mark, including gaps smaller than a road pixel.
function area(p) {
  let sum=0;
  for(let i=2;i<p.length;i++)sum+=area2(p[0],p[i-1],p[i]);
  return sum/2;
}
function split(p,test,rest) {
  const keep=[],free=[];
  let last=p.at(-1),d=test(...last);
  for (const next of p) {
    const h=test(...next);
    if(d*h<0) {
      const cut=xy(last,next,d/(d-h));
      keep.push(cut); free.push(cut);
    }
    if(h>=0)keep.push(next);
    if(h<=0)free.push(next);
    last=next; d=h;
  }
  if(keep.length===p.length&&free.length===p.length&&keep.every((v,i)=>v===p[i]))return p;
  if(rest && area(free)>1e-10)rest.push(free);
  return area(keep)>1e-10?keep:null;
}
// Keep the upper envelope of the supporting surfaces, not the sum
// of their areas. Split where the order changes across a sloped ramp.
function cover(ink,regions,deck) {
  const out=[];
  for(const region of regions) {
    const {poly,base}=region;
    if(base&&poly.every(p=>zAt(base,...p)>=zAt(deck,...p))) {
      out.push(region);continue;
    }
    const waste=[];
    let q=poly;
    for(let i=0;i<3&&q;i++){
      const a=deck.p[i],b=deck.p[(i+1)%3];
      q=split(q,(x,y)=>(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]),waste);
    }
    if(q)q=split(q,(x,y)=>zAt(ink,x,y)+.8-zAt(deck,x,y),waste);
    if(q&&base)q=split(q,(x,y)=>zAt(deck,x,y)-zAt(base,x,y),waste);
    if(!q)out.push(region);
    else {
      for(const p of waste)out.push({poly:p,base});
      out.push({poly:q,base:deck});
    }
  }
  return out;
}
// Broad-phase buckets only find neighbours. Report connected components
// on the true clipped outlines so moving a defect across a bucket boundary
// cannot change its severity. Never merge through a different deck.
const joinTolerance=.00035;
function separated(p,q) {
  for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length];
    const eps=joinTolerance*Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(eps>1e-14&&q.every(v=>area2(a,b,v)<-eps))return true;
  }
  return false;
}
// Test both directions at shared points, including a vertex lying
// halfway along the edge of a much larger triangle across a chunk seam.
function sharedLevel(a,b) {
  const p=a.detail.poly,q=b.detail.poly;
  for(const [x,y] of p) {
    if(!q.every((t,i)=>{
      const u=q[(i+1)%q.length];
      return area2(t,u,[x,y])>=-joinTolerance*Math.hypot(u[0]-t[0],u[1]-t[1]);
    }))continue;
    if(Math.abs(zAt(a.first,x,y)-zAt(b.first,x,y))<.003)return true;
  }
  return false;
}
function* components(parts) {
  const index=new Map(),parent=[],sets=new Map();
  function root(i){while(parent[i]!==i)i=parent[i]=parent[parent[i]];return i;}
  for(let i=0;i<parts.length;i++) {
    const {detail:d,first}=parts[i];
    parent.push(i);
    const xs=d.poly.map(p=>p[0]),ys=d.poly.map(p=>p[1]);
    const lo=bin(Math.min(...xs)-joinTolerance),hi=bin(Math.max(...xs)+joinTolerance);
    const b=bin(Math.min(...ys)-joinTolerance),t=bin(Math.max(...ys)+joinTolerance);
    for(let y=b;y<=t;y++)for(let x=lo;x<=hi;x++) {
      const k=x+y*8192;
      let list=index.get(k);
      if(!list){list=[];index.set(k,list);}
      for(const j of list) {
        const q=parts[j].detail;
        if(root(i)===root(j)||separated(d.poly,q.poly)||separated(q.poly,d.poly))continue;
        if(!sharedLevel(parts[i],parts[j])&&!sharedLevel(parts[j],parts[i])) {
          // Two crossing strips can overlap without an interior vertex.
          const common=clipToTriangle(d.poly,q.poly);
          if(!common?.some(([x,y])=>Math.abs(zAt(first,x,y)-zAt(parts[j].first,x,y))<.003))continue;
        }
        parent[root(i)]=root(j);
      }
      list.push(i);
    }
  }
  for(let i=0;i<parts.length;i++){
    const key=root(i),{type,first,second,detail}=parts[i];
    let entry=sets.get(key);
    if(!entry){
      entry={type,first,second,parts:0,area:0,witness:detail,owners:new Set()};
      sets.set(key,entry);
    }
    entry.owners.add(first.id);
    if(second)entry.owners.add(second.id);
    entry.parts++;entry.area+=detail.area;
    if(detail.area>entry.witness.area)Object.assign(entry,{first,second,witness:detail});
  }
  yield*sets.values();
}
// Inspect metal or concrete faces that are not road supports. An opaque
// manhole cover can coincide with a stripe even when asphalt is correctly
// below both surfaces. Index only paint. Keep other triangles as packed
// Float32 batches and release each batch once the final marks are known.
export function finishIndex(){
  const chunks=[],batch=65536,stride=12;
  let faces=0,buf;
  function scan(id,mat,col,p,a,b,c){
    let t=(faces++%batch)*stride;
    if(!t){buf=new Float32Array(batch*stride);chunks.push(buf);}
    buf[t++]=id;buf[t++]=mat;buf[t++]=col;
    buf[t++]=p[a];buf[t++]=p[a+1];buf[t++]=p[a+2];
    buf[t++]=p[b];buf[t++]=p[b+1];buf[t++]=p[b+2];
    buf[t++]=p[c];buf[t++]=p[c+1];buf[t++]=p[c+2];
  }
  function audit(marks,issue){
    const stats={faces,candidates:0,coplanar:0,covered:0};
    const key=x=>Math.floor(x*.5),grid=new Map(),hits=new Map();
    for(const f of marks){
      for(let i=key(f.l);i<=key(f.r);i++)for(let j=key(f.d);j<=key(f.t);j++){
        const k=i+8192*j;
        let list=grid.get(k);
        if(!list){list=[];grid.set(k,list);}
        list.push(f);
      }
    }
    for(let index=0;index<chunks.length;index++){
      const p=chunks[index],end=stride*Math.min(batch,faces-index*batch);
      for(let a=0;a<end;a+=stride){
        const id=p[a],mat=p[a+1],col=p[a+2];
        const l=Math.min(p[a+3],p[a+6],p[a+9]),r=Math.max(p[a+3],p[a+6],p[a+9]);
        const d=Math.min(p[a+4],p[a+7],p[a+10]),t=Math.max(p[a+4],p[a+7],p[a+10]);
        const lo=Math.min(p[a+5],p[a+8],p[a+11]),hi=Math.max(p[a+5],p[a+8],p[a+11]);
        const L=key(l),R=key(r),D=key(d),T=key(t);
        const slab=(mat>=213&&mat<=230)||(mat>=-6950&&mat<=-6910);
        let other;
        for(let i=L;i<=R;i++)for(let j=D;j<=T;j++){
          const list=grid.get(i+8192*j);if(!list)continue;
          for(const f of list){
            if(f.l>=r||f.r<=l||f.d>=t||f.t<=d||f.lo>hi+.0001||f.hi<lo-(slab?.24:.0001))continue;
            if(i!==Math.max(L,key(f.l))||j!==Math.max(D,key(f.d))||f.col===col&&f.mat===mat)continue;
            stats.candidates++;
            if(!other)other=roadFace(id,mat,col,[p[a+3],p[a+4],p[a+5]],[p[a+6],p[a+7],p[a+8]],[p[a+9],p[a+10],p[a+11]]);
            if(!other)continue;
            const poly=clipToTriangle(f.p,other.p);
            if(!poly||area(poly)<.000004)continue;
            const gap=(x,y)=>zAt(other,x,y)-zAt(f,x,y);
            const dz=poly.map(q=>gap(...q)),min=Math.min(...dz),max=Math.max(...dz);
            // TTC beds can hide a whole crossing under 1.5–1.7 mm of
            // concrete. Keep the coplanar tolerance and cover every
            // positive gap above it, even at a sloping kerb.
            if(min>=-.0001&&max<=.0001||slab&&max>.0001&&min<.24){
              if(!hits.has(f))hits.set(f,[]);
              hits.get(f).push(other);
            }
          }
        }
      }
      chunks[index]=null;
    }
    chunks.length=0;buf=null;faces=0;
    // Partition the upper finish once, even when a platform, slab and
    // curb overlap the same strip. Sloped surfaces may cross within it.
    for(const [f,list] of hits){
      let regions=[{poly:f.p,base:null}];
      for(const other of list)regions=cover(f,regions,other);
      let total=0;
      for(const {poly,base}of regions){
        total+=area(poly);
        if(!base)continue;
        const gap=(x,y)=>zAt(base,x,y)-zAt(f,x,y);
        const values=poly.map(p=>gap(...p));
        const min=Math.min(...values),max=Math.max(...values);
        const coplanar=min>=-.0001&&max<=.0001;
        let q=poly;
        if(!coplanar){
          q=split(q,(x,y)=>gap(x,y)-.0001);
          if(q)q=split(q,(x,y)=>.24-gap(x,y));
        }
        if(!q||area(q)<.000004)continue;
        const x=q.reduce((s,p)=>s+p[0],0)/q.length,y=q.reduce((s,p)=>s+p[1],0)/q.length;
        const dz=q.map(p=>-gap(...p)),type=coplanar?'coplanar':'covered';
        stats[type]++;
        issue('mark-finish-'+type,f,base,{x,y,z:zAt(f,x,y),poly:q,
          min:Math.min(...dz),max:Math.max(...dz),area:area(q)});
      }
      if(Math.abs(total-f.area)>1e-6)throw Error('Mark finish area drift '+[f.id,f.l,f.d,total-f.area]);
    }
    return stats;
  }
  return {scan,audit};
}

export function contacts(groups,report) {
  const finishes=finishIndex();
  const grid=new Map(),issues=new Map(),marks=[];
  const stats={roadFaces:0,markFaces:0,paintSamples:0,candidates:0,positive:0,clusters:0};
  // Keep distinct sites separate. The largest elementary overlap is a
  // reproducible witness, unlike the centroid of disconnected polygons.
  function issue(type,a,b,detail) {
    const mark=type.startsWith('mark-');
    const first=!b||mark||a.id<=b.id?a:b,second=first===a?b:a;
    // A parcel boundary is not a boundary of a mesh defect. Aggregate
    // before applying thresholds and keep all affected group IDs.
    const key=type;
    if(!issues.has(key))issues.set(key,[]);
    issues.get(key).push({type,first,second,detail});
  }
  function add(f){
    if(!f)return;
    if(f.mark){marks.push(f);stats.markFaces++;}
    else stats.roadFaces++;
    const L=bin(f.l),R=bin(f.r),D=bin(f.d),T=bin(f.t);
    if((R-L+1)*(T-D+1)>100000)throw Error('Street face spans a whole district at '+[f.id,f.l,f.d]);
    for(let i=L;i<=R;i++)for(let j=D;j<=T;j++){
      const k=i+j*8192;
      let list=grid.get(k);
      if(!list){list=[];grid.set(k,list);}
      for(const g of list) {
        if(g.mark!==f.mark || g.l>=f.r || g.r<=f.l || g.d>=f.t || g.t<=f.d)continue;
        // A long triangle may share many bins with its neighbour.
        if(i!==Math.max(L,bin(g.l))||j!==Math.max(D,bin(g.d)))continue;
        stats.candidates++;
        const h=contact(f,g);
        if(!h)continue;
        stats.positive++;
        issue((f.mark?'paint-':'road-')+h.type,f,g,h);
      }
      list.push(f);
    }
  }
  function support(x,y,z) {
    let deck=null,best=-Infinity;
    for(const g of grid.get(cell(x,y))??[]) {
      if(g.mark||!contains(g,x,y))continue;
      const h=zAt(g,x,y);
      if(h>best && h<z+.8){best=h;deck=g;}
    }
    return deck && {z:best,deck};
  }
  function finish(label) {
    stats.finishes=finishes.audit(marks,issue);
    // The vertical distance to an old slab does not diagnose a cut-in
    // mark. Audit its exposed sides against this same packed face index.
    function* neighbours(left,bottom,right,top){
      for(let i=bin(left);i<=bin(right);i++)for(let j=bin(bottom);j<=bin(top);j++)
        yield* (grid.get(i+j*8192)??[]);
    }
    stats.insetEdges=insetEdges(marks,neighbours,(f,a,b,length,witness)=>{
      const [x,y,z]=a.map((v,i)=>(v+b[i])*.5);
      report('inset-open-edge',x,y,groups[f.id].id,{name:groups[f.id].name,z:rounding(z),
        length:rounding(length),parts:witness.parts,owners:[...witness.owners].map(i=>groups[i].id).sort(),
        witnessLength:rounding(witness.length),from:a.map(v=>rounding(v)),to:b.map(v=>rounding(v)),color:f.col.toString(16)},
        length>.25?'error':'review');
    });
    stats.paintArea=0; stats.paintPieces=0; stats.maxAreaDrift=0; stats.minor={};
    for (const f of marks) {
      const [a,b,c]=f.p;
      let regions=[{poly:f.p,base:null}];
      for(let i=bin(f.l);i<=bin(f.r);i++)for(let j=bin(f.d);j<=bin(f.t);j++){
        for(const g of grid.get(i+j*8192)??[]){
          if(g.mark||g.l>=f.r||g.r<=f.l||g.d>=f.t||g.t<=f.d||g.lo>f.hi+.8)continue;
          if(i!==Math.max(bin(f.l),bin(g.l))||j!==Math.max(bin(f.d),bin(g.d)))continue;
          const patch=clipToTriangle(f.p,g.p);
          if(patch&&area(patch)>1e-10)regions=cover(f,regions,g);
        }
      }
      let accounted=0;
      for(const {poly,base} of regions) {
        stats.paintPieces++;
        accounted+=area(poly);
        const gap=(x,y)=>zAt(f,x,y)-zAt(base,x,y);
        const hit=(reason,q)=>{
          if(!q)return;
          const x=q.reduce((v,p)=>v+p[0],0)/q.length,y=q.reduce((v,p)=>v+p[1],0)/q.length;
          const z=zAt(f,x,y),surface=label(x,y);
          if(surface?.kind===2&&surface.top>=z-.005)reason='green';
          issue('mark-'+reason,f,base,{x,y,z,poly:q,area:area(q),delta:base?gap(x,y):null,owner:surface?.surface});
        };
        if(!base){if(!f.inset)hit('missing-support',poly);continue;}
        const values=poly.map(p=>gap(...p)),lo=Math.min(...values),hi=Math.max(...values);
        if(hi>.026&&!f.inset)hit('floating',split(poly,(x,y)=>gap(x,y)-.026));
        if(lo<-.002)hit('buried',split(poly,(x,y)=>-.002-gap(x,y)));
        if(lo<.00075&&hi>-.00075) {
          const q=split(poly,(x,y)=>gap(x,y)+.00075);
          if(q)hit('z-fighting',split(q,(x,y)=>.00075-gap(x,y)));
        }
      }
      stats.paintArea+=f.area;
      const delta=Math.abs(accounted-f.area);
      stats.maxAreaDrift=Math.max(stats.maxAreaDrift,delta);
      if(delta>1e-6)throw Error('Paint partition area drift '+[groups[f.id].id,a[0],a[1],delta]);
      // Independent point probes verify the upper envelope, never decide
      // the area or severity of a defect.
      for(const [u,v] of [[1/3,1/3],[.12,.12],[.76,.12],[.12,.76]]) {
        const x=a[0]*u+b[0]*v+c[0]*(1-u-v),y=a[1]*u+b[1]*v+c[1]*(1-u-v),z=zAt(f,x,y);
        const base=support(x,y,z);
        stats.paintSamples++;
        const agrees=regions.some(({poly,base:g})=>poly.every((p,i)=>area2(p,poly[(i+1)%poly.length],[x,y])>=-1e-7)
          && (g ? base&&Math.abs(zAt(g,x,y)-base.z)<.0001 : !base));
        if(!agrees)stats.probeDifferences=(stats.probeDifferences||0)+1;
      }
    }
    for(const pieces of issues.values())for(const {type,first:a,second:b,parts,area:amount,witness:h,owners} of components(pieces)) {
      const area=amount;
      if(area<(type==='mark-finish-coplanar'?.005:type==='mark-finish-covered'?.015:type.startsWith('mark')?.05:type.startsWith('paint')?.005:.015)){
        const note=stats.minor[type]??={count:0,area:0,largest:0};
        note.count++;note.area+=area;
        if(area>note.largest)Object.assign(note,{largest:area,x:h.x,y:h.y,id:groups[a.id].id});
        continue;
      }
      const {x,y,z}=h;
      const details={name:groups[a.id].name,other:b&&groups[b.id].id,otherName:b&&groups[b.id].name,
        z:rounding(z),color:a.col.toString(16),otherColor:b?.col.toString(16),
        area:rounding(area),parts,owners:[...owners].map(id=>groups[id].id).sort(),witnessArea:rounding(h.area),
        dz:h.min==null?(h.delta==null?null:rounding(h.delta)):[rounding(h.min,1e6),rounding(h.max,1e6)],surface:h.owner};
      // Suppress no intersections. Behind-the-scenes support slabs, line
      // intersections and public-realm special cases need separate review.
      const hard=(type==='mark-finish-coplanar'&&area>.02)||(type==='road-coplanar'&&area>.24)||(type==='paint-coplanar'&&area>.16);
      report(type,x,y,groups[a.id].id,details,hard?'error':'review');
      stats.clusters++;
    }
    return stats;
  }
  return {add,support,finish,scanFinish:finishes.scan};
}
