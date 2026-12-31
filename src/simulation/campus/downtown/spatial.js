// XY windings in metres. Holes stay open, including trees, atria and light
// courts. The same clipped rings drive the visible surface and the walker.
const empty = [];
const bin = (x, y) => Math.floor(x / 12) + Math.floor(y / 12) * 512;
export class DistrictIndex {
  constructor() {
    this.cells = new Map();
  }
  put(l, b, r, t, record) {
    for (let i = Math.floor(l / 12); i <= Math.floor(r / 12); ++i) {
      for (let j = Math.floor(b / 12); j <= Math.floor(t / 12); ++j) {
        const k = i + j * 512;
        let cell = this.cells.get(k);
        if (!cell) this.cells.set(k, cell = []);
        cell.push(record);
      }
    }
  }
  polygon(path, value, margin = 0) {
    let l = Infinity, b = Infinity, r = -Infinity, t = -Infinity;
    for (const [x,y] of path[0]) {
      l = Math.min(l,x);
      b = Math.min(b,y);
      r = Math.max(r,x);
      t = Math.max(t,y);
    }
    l -= margin;
    b -= margin;
    r += margin;
    t += margin;
    this.put(l,b,r,t,{ l,b,r,t,path,value });
  }
  near(x, y) {
    return this.cells.get(bin(x,y)) || empty;
  }
  at(x, y) {
    const cell = this.cells.get(bin(x,y));
    if (!cell) return;
    for (let i=0;i<cell.length;i++) {
      const q = cell[i];
      if (x>=q.l && y>=q.b && x<=q.r && y<=q.t && within(x,y,q.path)) return q.value;
    }
  }
  intersects(x,y,radius,feet) {
    const cell = this.cells.get(bin(x,y));
    if (!cell) return false;
    for (let i=0;i<cell.length;i++) {
      const p=cell[i];
      if(x<p.l || y<p.b || x>p.r || y>p.t)continue;
      if(feet!==undefined && (feet>p.value.top || feet+1.8<p.value.base))continue;
      if(within(x,y,p.path))return true;
      if(radius>0) for (const ring of p.path) if (edge(x,y,ring,radius)) return true;
    }
    return false;
  }
}

export function inside(x,y,p) {
  let inRing=false;
  for(let i=0,j=p.length-1;i<p.length;j=i++){
    const a=p[i],b=p[j];
    if((a[1]>y)!==(b[1]>y) && x<a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))inRing=!inRing;
  }
  return inRing;
}
export function within(x,y,path) {
  if(!inside(x,y,path[0]))return false;
  for(let j=1;j<path.length;j++)if(inside(x,y,path[j]))return false;
  return true;
}
export function edge(x,y,p,radius) {
  for(let i=0,j=p.length-1;i<p.length;j=i++){
    const a=p[j],b=p[i], u=b[0]-a[0],v=b[1]-a[1],dx=x-a[0],dy=y-a[1];
    const d=u*u+v*v;
    const f=d?Math.max(0, Math.min(1,(u*dx+v*dy)/d)):0;
    if((dx-u*f)**2+(dy-v*f)**2<radius*radius)return true;
  }
  return false;
}
