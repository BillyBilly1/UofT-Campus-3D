// Offline subdivision of level and sloped road surfaces. Each inset uses
// the grade of the receiving face. A gutter, repair or paint mask outside
// the road creates no new geometry. A previous inset owns a shared edge.
import {V} from '../../../engine/geometry/math.js';

const side=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
const bounds=q=>({
  l:Math.min(...q.map(p=>p.x)), r:Math.max(...q.map(p=>p.x)),
  b:Math.min(...q.map(p=>p.y)), t:Math.max(...q.map(p=>p.y))
});
const touches=(q,p)=>q.r>p.l&&q.l<p.r&&q.t>p.b&&q.b<p.t;
const outside=(p,clip)=>clip.some((a,i)=>{
  const b=clip[(i+1)%clip.length];
  // The intersection of two coincident corners may keep the same
  // point twice. A zero-length edge cannot define a separating axis.
  if (Math.abs(b.x-a.x)+Math.abs(b.y-a.y)<1e-10) return false;
  return p.every(q=>side(a,b,q)<=1e-12);
});
function split(poly,clip,rest,paint) {
  // A separating axis check avoids fragmenting a long triangle for every
  // nearby gasket, even when no part of the gasket is actually on it.
  if(outside(poly,clip)||outside(clip,poly)){rest.push(poly);return;}
  for(let i=0;i<clip.length;i++){
    const a=clip[i],b=clip[(i+1)%clip.length],inside=[],free=[];
    for(let j=0;j<poly.length;j++){
      const p=poly[j],q=poly[(j+1)%poly.length];
      const u=side(a,b,p),v=side(a,b,q);
      if(u>=0)inside.push(p);
      if(u<=0)free.push(p);
      if(u*v<0){
        const t=u/(u-v),r=new V(p.x+t*(q.x-p.x),p.y+t*(q.y-p.y),p.z+t*(q.z-p.z));
        inside.push(r);free.push(r);
      }
    }
    if(free.length>2)rest.push(free);
    if(inside.length<3)return;
    poly=inside;
  }
  paint(poly);
}
const cells=(box,visit)=>{
  for(let x=Math.floor(box.l/8);x<=Math.floor(box.r/8);x++)
    for(let y=Math.floor(box.b/8);y<=Math.floor(box.t/8);y++)visit(8192*y+x);
};
export function inlays(){
  const grid=new Map();
  let index=0;
  function add(q,material,priority=0) {
    const box=bounds(q),ring=side(q[0],q[1],q[2])<0?q.toReversed():q;
    const row={box,ring,material,priority,index:index++};
    cells(box,k=>{
      if(!grid.has(k))grid.set(k,[]);
      grid.get(k).push(row);
    });
  }
  function strip(a,b,width,material,priority=0) {
    const x=b.x-a.x,y=b.y-a.y,d=width/(2*Math.hypot(x,y));
    const n=new V(-y*d,x*d);
    add([a.sub(n),b.sub(n),b.add(n),a.add(n)],material,priority);
  }
  function tile(abc,base,emit) {
    const box=bounds(abc),local=new Set();
    cells(box,k=>{
      for(const row of grid.get(k)??[])if(touches(box,row.box))local.add(row);
    });
    if(!local.size)return emit(...abc,base);
    function draw(q,m){
      if(!m)return;
      const p=q.map(v=>new V(Math.fround(v.x),Math.fround(v.y),Math.fround(v.z)));
      for(let i=2;i<p.length;i++)if(side(p[0],p[i-1],p[i])>1e-6)emit(p[0],p[i-1],p[i],m);
    }
    let open=[abc];
    for(const {ring,material} of [...local].sort((a,b)=>a.priority-b.priority||a.index-b.index)){
      const rest=[];
      for(const p of open)split(p,ring,rest,q=>draw(q,material));
      open=rest;
      if(!open.length)return;
    }
    for(const p of open)draw(p,base);
  }
  return {add,strip,tile};
}
