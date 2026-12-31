// The builder and walker must agree on the normal at every bend.
// The first and last normals at a true dead end stay perpendicular.
import {V} from '../../engine/geometry/math.js';
const v=(x,y,z=0)=>new V(x,y,z);
export function branchSections(roads) {
  const arms = new Map();
  const entries = roads.map(([title, width, points]) => {
    const nodes = points.map(([x, y]) => {
      const key = [x, y].join();
      if (!arms.has(key)) arms.set(key, []);
      return { point: v(x, y), links: arms.get(key) };
    });
    for (let i = 1; i < nodes.length; ++i) {
      const a = nodes[i - 1], b = nodes[i];
      a.links.push({ to: b.point, width });
      b.links.push({ to: a.point, width });
    }
    return { title, width, nodes };
  });
  return entries.map(({ title, width, nodes }) => {
    function offset(node, neighbour) {
      const along = neighbour.point.sub(node.point).unit();
      // At a three-way junction (Simcoe / Michael Sweet), the two
      // through segments still need a single mitre. Only pair reciprocal
      // continuations. Ambiguous forks keep independent clipped edges.
      const links=node.links;
      const through = (to) => {
        const u=to.sub(node.point).unit();
        let match;
        for(const link of links){
          if(link.to===to)continue;
          const t=node.point.sub(link.to).unit();
          if (u.x*t.x+u.y*t.y<.95) continue;
          if (match) return;
          match=link;
        }
        return match;
      };
      let other=links.length===2 ? links.find(link=>link.to!==neighbour.point) : through(neighbour.point);
      if(links.length>2 && other && through(other.to)?.to!==neighbour.point)other=undefined;
      const prev = other ? node.point.sub(other.to).unit() : along;
      const sum = prev.add(along), dot = along.x * sum.x + along.y * sum.y;
      if (dot < 0.25) throw Error('Reversed branch at ' + title + ' ' + [node.point.x, node.point.y]);
      const scale = other ? (width + other.width) * 0.5 : width;
      return { normal: v(-sum.y / dot, sum.x / dot), scale };
    }
    const spans = [];
    for (let i = 1; i < nodes.length; ++i) {
      const a = nodes[i - 1], b = nodes[i];
      const start = offset(a, b), end = offset(b, a);
      const delta = b.point.sub(a.point), length = delta.len();
      const p = (s, k, z) => {
        const t = s / length;
        const d = w => Math.abs(k) <= width ? k * w / width : k + Math.sign(k) * (w - width);
        return a.point.add(delta.scale(t))
          .add(start.normal.scale((1 - t) * d(start.scale)))
          .sub(end.normal.scale(t * d(end.scale))).add(v(0, 0, z));
      };
      const outline=(extra=0)=>{
        const w=width+extra;
        return [p(0,-w,0),p(length,-w,0),p(length,w,0),p(0,w,0)];
      };
      spans.push({p,length,outline});
    }
    return { title, width, spans };
  });
}

// Compile the edge tests once. Tolerance is in cross-product units
// and covers only rounding at a shared edge, not a setback or gap.
export function branchIndex(roads){
  const paths=branchSections(roads);
  function contours(margin){
    const rows=[];
    for(const route of paths)for(const span of route.spans){
      const p=span.outline(margin);
      const X=p.map(q=>q.x),Y=p.map(q=>q.y);
      rows.push({l:Math.min(...X)-1e-9,r:Math.max(...X)+1e-9,
        b:Math.min(...Y)-1e-9,t:Math.max(...Y)+1e-9,
        edges:p.map((q,i)=>[q.x,q.y,p[(i+1)%4].x-q.x,p[(i+1)%4].y-q.y])});
    }
    return rows;
  }
  const lane=contours(0),access=contours(3.21);
  return (x,y,margin=0)=>{
    const rows=margin===0?lane:margin===3.21?access:contours(margin);
    outer:for(const row of rows){
      if(x<row.l||x>row.r||y<row.b||y>row.t)continue;
      for(const [u,v,dx,dy] of row.edges)
        if(dx*(y-v)-dy*(x-u)<-1e-8)continue outer;
      return true;
    }
    return false;
  };
}
