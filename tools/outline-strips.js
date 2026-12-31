// Pair oriented parallelograms in a quantised facade or sloping roof.
// Keep all three components, the oriented common edge, the original tile
// and material. Collinearity is tested before extending either endpoint.
// Opposite windings, partial overlaps and folds cannot pass these checks.
export function joinStrips(a){
  const N=11,limit=1280;
  let removed=0;
  const point=i=>[a[i],a[i+1],a[i+2]];
  const equal=(x,y)=>a[x]===a[y]&&a[x+1]===a[y+1]&&a[x+2]===a[y+2];
  const sub=(x,y)=>[x[0]-y[0],x[1]-y[1],x[2]-y[2]];
  const flat=(x,y)=>x[0]*y[1]===x[1]*y[0]&&x[0]*y[2]===x[2]*y[0]&&x[1]*y[2]===x[2]*y[1];
  const key=(l,r,tag)=>String.fromCharCode(...l,...r,tag[0],tag[1]);
  for(let start=2;start<a.length;){
    const end=Math.min(start+N*32768,a.length),edge=new Map();
    let i=start;
    for(;i+2*N<=end;i+=N){
      if(a[i+9]!==a[i+20]||a[i+10]!==a[i+21]||!equal(i,i+11)||!equal(i+6,i+14))continue;
      const p=[point(i),point(i+3),point(i+6),point(i+17)];
      if(!p[0].every((x,k)=>x+p[2][k]===p[1][k]+p[3][k]))continue;
      const u=sub(p[1],p[0]),v=sub(p[3],p[0]);
      if(flat(u,v))continue;
      const tag=[a[i+9],a[i+10]];
      let ok=false;
      for(let j=0;j<4;j++){
        const l=p[j],r=p[(j+1)%4],other=edge.get(key(r,l,tag));
        if(!other)continue;
        const {q,k,base}=other;
        // q[k] = r, q[k+1] = l. The far sides must be on opposite
        // sides of the common edge on the very same pair of lines.
        const left=p[(j+3)%4],right=p[(j+2)%4];
        const b=q[(k+2)%4],c=q[(k+3)%4];
        const m=sub(l,b),n=sub(left,l);
        if(!flat(m,n)||m[0]*n[0]+m[1]*n[1]+m[2]*n[2]<=0)continue;
        if([0,1,2].some(t=>Math.max(left[t],right[t],b[t],c[t])-Math.min(left[t],right[t],b[t],c[t])>limit))continue;
        for(let s=0;s<4;s++){
          const id=key(q[s],q[(s+1)%4],tag);
          if(edge.get(id)?.base===base)edge.delete(id);
        }
        q[k]=right;q[(k+1)%4]=left;
        for(const [offset,t] of [[0,0],[3,1],[6,2],[11,0],[14,2],[17,3]])
          for(let n=0;n<3;n++)a[base+offset+n]=q[t][n];
        a[i+9]=a[i+20]=-1;
        removed+=2;ok=true;break;
      }
      if(!ok)for(let j=0;j<4;j++)edge.set(key(p[j],p[(j+1)%4],tag),{q:p,k:j,base:i});
      i+=N;
    }
    start=i<end?i+N:end;
  }
  if(removed){
    let w=2;
    for(let i=2;i<a.length;i+=N)if(a[i+9]!==-1){
      if(i!==w)for(let j=0;j<N;j++)a[w+j]=a[i+j];
      w+=N;
    }
    a.length=w;
  }
  return removed;
}
