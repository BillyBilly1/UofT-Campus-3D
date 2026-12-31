// The joined city removes parts of individual Chinatown courts. A vertex
// comparison alone either rejects every retriangulation or misses a hole.
// Compare the surviving footprints on both sides, including their colour
// and elevation. All coordinates are already in the Campus Float32 frame.
import {clipToTriangle} from './contacts.js';

function area(r) {
  let s=0;
  for(let i=2;i<r.length;++i)
    s+=(r[i-1][0]-r[0][0])*(r[i][1]-r[0][1])-(r[i-1][1]-r[0][1])*(r[i][0]-r[0][0]);
  return Math.max(0,s*.5);
}
function pad(cell) {
  const p=cell.points;
  // Float32 metres lose at most 1/8192 m at the ends of the model.
  return .0002*p.reduce((n,[x,y],i)=>{
    const [u,v]=p[(i+1)%p.length];
    return n+Math.hypot(x-u,y-v);
  },0)+.000001;
}
function bins(p,visit) {
  const x=p.map(q=>Math.floor(q[0]/12)), y=p.map(q=>Math.floor(q[1]/12));
  for(let i=Math.min(...x);i<=Math.max(...x);i++)for(let j=Math.min(...y);j<=Math.max(...y);j++)
    visit(i+j*4096);
}
export function transferPair(source,delivered,panels) {
  const grid=new Map(),missing=[],extra=[];
  let retired=0,kept=0;
  const shown=delivered.map(item=>({...item,covered:0}));
  for(const q of shown)bins(q.points,id=>{
    if(!grid.has(id))grid.set(id,[]);
    grid.get(id).push(q);
  });
  for(const item of source) {
    const candidates=new Set();
    bins(item.points,id=>{for(const q of grid.get(id)??[])candidates.add(q);});
    const prev=area(item.points);
    let expected=0,covered=0;
    // Ask the actual transfer manifest for the ownership cut, then
    // independently intersect the surviving pieces with delivered faces.
    for (const [part] of panels(item.points.map(([x,y])=>[x,y]),true)) {
      expected+=area(part);
      for(const q of candidates){
        if(q.tag!==item.tag || q.col!==item.col ||
          q.points.some(p=>Math.abs(p[2]-item.points[0][2])>.00025))continue;
        const cross=clipToTriangle(part,q.points);
        if(!cross)continue;
        const a=area(cross);
        covered+=a;
        q.covered+=a;
      }
    }
    const residual=Math.abs(expected-covered);
    if(residual>pad(item) || expected-prev>pad(item)) missing.push({...item,residual});
    retired+=prev-expected;
    kept+=covered;
  }
  for(const q of shown) {
    const residual=Math.abs(area(q.points)-q.covered);
    if(residual>pad(q))extra.push({...q,residual});
  }
  return {missing,extra,retired,kept};
}
