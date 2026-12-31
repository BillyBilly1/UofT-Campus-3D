// A survey fan sometimes splits the base of one triangle into collinear
// edges. Fuse two neighbours only on their complete, oppositely oriented
// shared edge. For (A,B,C) and (B,A,D), C,A,D or C,B,D must lie exactly
// on one ordered segment. No epsilon, no change in the exterior boundary.
// Per-page quantised coordinates have differences smaller than 65536.
export function joinFans(a) {
  const stride=11, batch=8192, mask=65535;
  const table=new Int32Array(mask+1);
  const hash=i => Math.imul(a[i],73856093)^Math.imul(a[i+1],19349663)^Math.imul(a[i+2],83492791);
  const edge=(v,w)=> (Math.imul(hash(v),31)+hash(w))&mask;
  const next=(i,k)=>k===i+6?i:k+3;
  const same=(v,w)=>a[v]===a[w]&&a[v+1]===a[w+1]&&a[v+2]===a[w+2];
  function middle(x,y,z){
    const dx=a[x]-a[y],dy=a[x+1]-a[y+1],dz=a[x+2]-a[y+2];
    const ux=a[z]-a[y],uy=a[z+1]-a[y+1],uz=a[z+2]-a[y+2];
    return dx*ux+dy*uy+dz*uz<0 && dx*uy===dy*ux && dx*uz===dz*ux && dy*uz===dz*uy;
  }
  let w=2;
  for(let start=2;start<a.length;start+=batch*stride){
    const end=Math.min(a.length,start+batch*stride);
    table.fill(0);
    for(let i=start;i<end;i+=stride){
      for(let u=i;u<=i+6;u+=3){
        const v=next(i,u),key=edge(v,u),b=table[key];
        if(!b)continue;
        const j=b-((b-2)%stride),p=next(j,b);
        if(a[j+9]!==a[i+9] || a[j+10]!==a[i+10] || !same(u,p) || !same(v,b))continue;
        const c=next(j,p),d=next(i,v);
        if(Math.abs(a[c]-a[d])>1280 || Math.abs(a[c+1]-a[d+1])>1280 ||
           Math.abs(a[c+2]-a[d+2])>1280)continue;
        const m=middle(c,b,d)?b:middle(c,p,d)?p:0;
        if(!m)continue;
        a[m]=a[d];a[m+1]=a[d+1];a[m+2]=a[d+2];
        a[i+9]=-1;
        break;
      }
      if(a[i+9]!==-1)for(let u=i;u<=i+6;u+=3)table[edge(u,next(i,u))]=u;
    }
    for(let i=start;i<end;i+=stride)if(a[i+9]!==-1){
      if(w!==i)for(let k=0;k<stride;k++)a[w+k]=a[i+k];
      w+=stride;
    }
  }
  const saved=(a.length-w)/stride;
  a.length=w;
  return saved;
}
