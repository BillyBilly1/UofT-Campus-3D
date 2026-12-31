// This court is part of the Walton arm. The bounds used by the city,
// the grader and the historic lane cuts come from the same open ring.
import { ShapeUtils,Vector2 } from 'three';
import { waltonBed } from '../../../../simulation/campus/walton.js';
import { v,quad,tri } from '../../buildings/bloor/detail.js';
import { mask } from '../axis/joins.js';

const tessellate = p => ShapeUtils.triangulateShape(p.map(({x,y})=>new Vector2(x,y)),[]);
const ring=waltonBed.map(q=>v(...q));
export const waltonCuts=tessellate(ring).map(abc=>mask(abc.map(i=>ring[i])));

// The hotel bollards face an open apron. Stop the southern kerb at the
// loading aisle and lower it at the garage, without blocking the through
// access to the north. Every band shares its own exact rim vertices.
export function waltonCourt(z,asphalt,kerb,face) {
  const points=ring.map(({x,y})=>v(x,y,z));
  const bed=[...points], n=bed.length;
  const runs=[];
  const up=(p,h)=>v(p.x,p.y,p.z+h);
  for(let i=1;i<n;i++) {
    const p=points[i], a=points[i-1], b=points[(i+1)%n];
    if (p.y> -719.85 || p.x<1524.48) continue;
    const h=Math.max(0,Math.min(1,(p.x-1524.48)/1.1,(1534.13-p.x)/.95))+
            Math.max(0,Math.min(1,(p.x-1537.7)/1.2));
    if(h<=0)continue;
    const tangent=b.sub(a).unit();
    const u=p.add(v(-tangent.y,tangent.x,0).scale(.158*h));
    bed[i]=u;
    runs.push(i);
  }
  for(const [i,j,k] of tessellate(bed))tri(bed[i],bed[j],bed[k],asphalt);
  const rim=i=>up(bed[i],.121*Math.hypot(points[i].x-bed[i].x,points[i].y-bed[i].y)/.158);
  const lip=i=>up(points[i],rim(i).z-z);
  const active=new Set(runs.flatMap(i=>[i-1,i]));
  for(const i of active) {
    const j=(i+1)%n;
    if(points[i]===bed[i])tri(points[i],lip(j),rim(j),kerb);
    else if(points[j]===bed[j])tri(lip(i),points[j],rim(i),kerb);
    else quad(lip(i),lip(j),rim(j),rim(i),kerb);
    const wall=(a,b,c,d)=>{
      if(a.z===d.z)tri(a,b,c,face);
      else if(b.z===c.z)tri(a,b,d,face);
      else quad(a,b,c,d,face);
    };
    wall(bed[j],bed[i],rim(i),rim(j));
    wall(points[i],points[j],lip(j),lip(i));
  }
}
