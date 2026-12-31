// Offline only. Share precise surveyed throats between the many independent
// sets of gardens, pavement returns, gates and road markings. Querying a
// small spatial index keeps unrelated authored yards out of each operation.
import { ShapeUtils, Vector2 } from 'three';
import { v, quad, B } from '../buildings/bloor/detail.js';
import { entries } from './surveyed-entries.js';
import { mask, outside } from './axis/joins.js';

const index = new Map();
function visit(l,b,r,t,callback) {
  for (let i = Math.floor(l/32); i <= Math.floor(r/32); i++)
    for (let j = Math.floor(b/32); j <= Math.floor(t/32); j++) callback(i+4096*j);
}
for (const [role, shapes] of Object.entries(entries)) for (const rings of shapes) {
  const vectors = rings.map(path => path.map(p=>new Vector2(...p)));
  const points = vectors.flat();
  for (const indices of ShapeUtils.triangulateShape(vectors[0],vectors.slice(1))) {
    const p = indices.map(i=>v(points[i].x,points[i].y));
    const cut = mask(p);
    cut.role = role;
    visit(cut.left,cut.bottom,cut.right,cut.top,key=>{
      if (!index.has(key)) index.set(key,[]);
      index.get(key).push(cut);
    });
  }
}
export function surveyCuts(x,y,u,t,aprons = false) {
  const l=Math.min(x,u), r=Math.max(x,u), b=Math.min(y,t), h=Math.max(y,t);
  const result=new Set();
  visit(l,b,r,h,key=>{
    for(const m of index.get(key)??[]) {
      if (!aprons && m.role==='aprons') continue;
      if (m.left<r && m.right>l && m.bottom<h && m.top>b) result.add(m);
    }
  });
  return [...result];
}
export function offLane(points,material,aprons=false) {
  const x=points.map(p=>p.x),y=points.map(p=>p.y);
  const cuts=surveyCuts(Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y),aprons);
  if (cuts.length) outside(points,material,cuts);
  else quad(...points,material);
}
// Clip the whole shallow pavement slab, including the upright face. The
// opening stops at the true road edge. Leave railings and doors untouched.
export function cutSlab(x,y,z,u,t,h,m,extra=[]) {
  const l=Math.min(x,u), r=Math.max(x,u), b=Math.min(y,t), a=Math.max(y,t);
  const cuts=surveyCuts(l,b,r,a);
  for(const c of extra) if(c.left<r&&c.right>l&&c.bottom<a&&c.top>b) cuts.push(c);
  if (!cuts.length) return B(x,y,z,u,t,h,m);
  const bottom=[v(l,b,z),v(r,b,z),v(r,a,z),v(l,a,z)];
  const top=bottom.map(p=>v(p.x,p.y,h));
  for (let i=0;i<4;i++){
    const j=(i+1)%4;
    outside([bottom[i],bottom[j],top[j],top[i]],m,cuts);
  }
  outside(top,m,cuts);
  outside(bottom.reverse(),m,cuts);
}
