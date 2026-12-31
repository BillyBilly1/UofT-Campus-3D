// An inlaid stripe is supported by the adjoining road. Checking the
// delivered ink against its survey alone cannot prove there is any road
// alongside it. Clip the outward parallel line against actual paving,
// preserving both XYZ planes through every grade transition.
function coveredRange(p, q, face, tolerance) {
  let lo=0,hi=1;
  function above(a,b){
    if(a<0&&b<0)return false;
    if(a<0)lo=Math.max(lo,a/(a-b));
    if(b<0)hi=Math.min(hi,a/(a-b));
    return lo<hi;
  }
  for(let n=0;n<3;n++) {
    const [x,y]=face.p[n],[u,v]=face.p[(n+1)%3];
    const side=([a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
    if(!above(side(p)+1e-10,side(q)+1e-10))return null;
  }
  const [x,y,z]=face.p[0];
  const gap=([a,b,h])=>h-z-face.dx*(a-x)-face.dy*(b-y);
  const r=gap(p),s=gap(q);
  return above(tolerance-r,tolerance-s)&&above(tolerance+r,tolerance+s)?[lo,hi]:null;
}
function openSpans(faces,p,q,tolerance) {
  const ranges=[];
  for(const g of faces){
    const r=coveredRange(p,q,g,tolerance);
    if(r)ranges.push(r);
  }
  const gaps=[];
  let through=0;
  for(const [a,b]of ranges.sort((a,b)=>a[0]-b[0])){
    if(a>through)gaps.push([through,a]);
    through=Math.max(through,b);
  }
  if(through<1)gaps.push([through,1]);
  return gaps;
}
// Follow contiguous exposed runs before assigning severity. An artist
// can split a stripe into many separate groups or tessellate one long
// edge to follow a grade. Neither should make a real opening disappear.
function* edgeRuns(gaps) {
  const starts=new Map(),parent=gaps.map((_,i)=>i),runs=new Map();
  const key=u=>Math.floor(u*1000);
  function root(k){while(k!==parent[k])k=parent[k]=parent[parent[k]];return k;}
  for(const [i,{a}]of gaps.entries()){
    const id=key(a[0])+key(a[1])*1e7;
    if(!starts.has(id))starts.set(id,[]);
    starts.get(id).push(i);
  }
  for(const [i,{a,b,length}]of gaps.entries()){
    const x=key(b[0]),y=key(b[1]);
    for(let r=x-1;r<=x+1;r++)for(let s=y-1;s<=y+1;s++)for(const j of starts.get(r+s*1e7)??[]){
      if(i===j)continue;
      const {a:p,b:q,length:d}=gaps[j];
      if(Math.hypot(b[0]-p[0],b[1]-p[1],b[2]-p[2])>.00035)continue;
      // Preserve distinct corners and opposite sides of a narrow bar.
      if((b[0]-a[0])*(q[0]-p[0])+(b[1]-a[1])*(q[1]-p[1])<.707*length*d)continue;
      parent[root(j)]=root(i);
    }
  }
  for(const [i,g]of gaps.entries()){
    const k=root(i);
    if(!runs.has(k))runs.set(k,{witness:g,owners:new Set(),parts:0,total:0});
    const r=runs.get(k);
    r.owners.add(g.f.id);
    r.total+=g.length;r.parts++;
    if(g.length>r.witness.length)r.witness=g;
  }
  yield* runs.values();
}
export function insetEdges(marks,query,visit,epsilon=.002,tolerance=.008){
  const summary={facets:0,edges:0,internal:0,tested:0,perimeter:0,uncovered:0,missing:0,maxGap:0};
  const pairs=new Map(),gaps=[];
  for(const f of marks){
    if(!f.inset)continue;
    summary.facets++;
    for(let j=0;j<3;j++){
      summary.edges++;
      const p=f.p[j],q=f.p[(j+1)%3];
      const start=p.join(','),end=q.join(',');
      // Only reversed endpoints cancel. Equal orientation is duplicate
      // geometry, which the pairwise paint audit checks independently.
      const key=start+'|'+end,reverse=end+'|'+start;
      if(pairs.has(reverse)){
        pairs.delete(reverse);
        summary.internal+=2;
      }else pairs.set(key,[f,p,q]);
    }
  }
  for(const [f,p,q]of pairs.values()){
    const dx=q[0]-p[0],dy=q[1]-p[1],length=Math.hypot(dx,dy);
    if(length<.00001)continue;
    summary.perimeter+=length;summary.tested++;
    // Triangles are CCW. Offset outwards by two millimetres, away
    // from the stripe, including around holes in the survey rings.
    const x=epsilon*dy/length,y=-epsilon*dx/length;
    const a=[p[0]+x,p[1]+y,p[2]],b=[q[0]+x,q[1]+y,q[2]];
    const left=Math.min(a[0],b[0]),bottom=Math.min(a[1],b[1]);
    const right=Math.max(a[0],b[0]),top=Math.max(a[1],b[1]);
    const faces=new Set();
    for(const g of query(left,bottom,right,top)){
      if(g===f||(g.mark&&!g.inset)||g.r<left||g.l>right||g.t<bottom||g.d>top||
         g.lo>f.hi+tolerance||g.hi<f.lo-tolerance)continue;
      faces.add(g);
    }
    for(const [u,v]of openSpans(faces,a,b,tolerance)){
      const run=(v-u)*length;
      if(run<.00001)continue;
      summary.uncovered+=run;
      const point=t=>[p[0]+dx*t,p[1]+dy*t,p[2]+(q[2]-p[2])*t];
      gaps.push({f,a:point(u),b:point(v),length:run});
    }
  }
  for(const {witness,owners,parts,total}of edgeRuns(gaps)){
    summary.maxGap=Math.max(summary.maxGap,total);
    if(total<.015)continue;
    summary.missing++;
    const {f,a,b,length}=witness;
    visit(f,a,b,total,{owners,parts,length});
  }
  return summary;
}
