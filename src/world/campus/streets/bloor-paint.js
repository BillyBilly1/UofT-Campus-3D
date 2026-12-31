// Offline construction. Carry the actual triangle heights through
// the polygon clip, including on the bike-lane ramps and flared bays.
import {v,quad} from '../buildings/bloor/detail.js';
import {mask,outside} from './axis/joins.js';

export function deckPaint(){
  const cells=new Map(),reserved=new Map();
  // Reserve the actual iron casting before queueing lane arrows,
  // crossings and stop bars. Use a circumscribed outline for the
  // sloped 18-sided cylinder and its 4 mm-thick upper face.
  function cover(center,radius,sides){
    const reach=(radius+.001)/Math.cos(Math.PI/sides);
    reserve(Array.from({length:sides},(_,i)=>{
      const a=i*2*Math.PI/sides;
      return v(center.x+reach*Math.cos(a),center.y+reach*Math.sin(a));
    }));
  }
  function reserve(points){
    const hole=mask(points);
    for(let k=Math.floor(hole.left/4);k<=Math.floor(hole.right/4);k++){
      if(!reserved.has(k))reserved.set(k,[]);
      reserved.get(k).push(hole);
    }
  }
  function record([a,b,c,d]){
    // A face straddling two index cells must retain the same identity.
    const triangles=[[a,b,c],[a,c,d]];
    const l=Math.min(a.x,b.x,c.x,d.x),r=Math.max(a.x,b.x,c.x,d.x);
    for(let k=Math.floor(l/4);k<=Math.floor(r/4);k++){
      if(!cells.has(k))cells.set(k,[]);
      cells.get(k).push(...triangles);
    }
  }
  function paint(line,material,offset=.005,omit=[]){
    const clip=mask(line);
    const seen=new Set(),holes=new Set(omit);
    for(let k=Math.floor(clip.left/4);k<=Math.floor(clip.right/4);k++)
      for(const hole of reserved.get(k)??[])
        if(hole.left<clip.right&&hole.right>clip.left&&hole.bottom<clip.top&&hole.top>clip.bottom)
          holes.add(hole);
    for(let k=Math.floor(clip.left/4);k<=Math.floor(clip.right/4);k++){
      for(const tri of cells.get(k)??[]){
        if(seen.has(tri))continue;
        seen.add(tri);
        let pts=tri;
        for(const side of clip.sides){
          const next=[];
          for(let i=0;i<pts.length;i++){
            const a=pts[i],b=pts[(i+1)%pts.length],u=side(a),w=side(b);
            if(u>=-1e-9)next.push(a);
            if(u>1e-9&&w< -1e-9||u< -1e-9&&w>1e-9)
              next.push(a.add(b.sub(a).scale(u/(u-w))));
          }
          pts=next;
          if(pts.length<3)break;
        }
        const p=pts.map(q=>v(Math.fround(q.x),Math.fround(q.y),q.z+offset));
        for(let i=2;i<p.length;i++){
          const a=p[0],b=p[i-1],c=p[i];
          if(b.sub(a).cross(c.sub(a)).z<1e-8)continue;
          if(holes.size)outside([a,b,c,c],material,holes);
          else quad(a,b,c,c,material);
        }
      }
    }
  }
  return {record,paint,cover,reserve};
}
