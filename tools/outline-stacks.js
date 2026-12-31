// Neighbouring storeys of a skewed curtain wall can have the exact same
// horizontal edge after quantisation. A vertical join preserves the two
// original edge lines even where a horizontal merge would straighten a
// corner. Positions are page-local integers. Match their *ordered* ends.
export function joinStacks(a){
  let saved=0;
  for(let start=2;start<a.length;){
    const prior=new Map(),end=Math.min(start+32768*11,a.length);
    let i=start;
    for(;i+22<=end;i+=11){
      if(a[i+9]!==a[i+20]||a[i+10]!==a[i+21])continue;
      if(a[i]!==a[i+11]||a[i+1]!==a[i+12]||a[i+2]!==a[i+13]||
         a[i+6]!==a[i+14]||a[i+7]!==a[i+15]||a[i+8]!==a[i+16])continue;
      const x=a[i],y=a[i+1],z=a[i+2],u=a[i+6],v=a[i+7],t=a[i+8];
      if(z===t||x===u||y===v)continue;
      const flip=a[i+5]===t;
      if(flip ? a[i+3]!==x||a[i+4]!==y||a[i+17]!==u||a[i+18]!==v||a[i+19]!==z :
        a[i+5]!==z||a[i+3]!==u||a[i+4]!==v||a[i+17]!==x||a[i+18]!==y||a[i+19]!==t)continue;
      const key=[x,y,u,v,a[i+9],a[i+10],flip?1:0,z<t?1:0].join('/')+'/';
      const q=prior.get(key+z)??prior.get(key+t);
      if(q && (q.t===z || q.z===t) && Math.max(q.t,q.z,t,z)-Math.min(q.t,q.z,t,z)<=1280){
        if(prior.get(key+q.z)===q)prior.delete(key+q.z);
        if(prior.get(key+q.t)===q)prior.delete(key+q.t);
        const edge=q.t===z?z:t, fresh=edge===z?t:z;
        for(const off of [2,5,8,13,16,19])if(a[q.i+off]===edge)a[q.i+off]=fresh;
        if(q.t===z)q.t=t;else q.z=z;
        prior.set(key+q.z,q); prior.set(key+q.t,q);
        a[i+9]=a[i+20]=-1;
        saved+=2;
      }else{
        const row={i,z,t};
        prior.set(key+z,row);prior.set(key+t,row);
      }
      i+=11;
    }
    start=end;
  }
  if(saved){
    let n=2;
    for(let i=2;i<a.length;i+=11)if(a[i+9]!==-1){
      if(n!==i)for(let k=0;k<11;k++)a[n+k]=a[i+k];
      n+=11;
    }
    a.length=n;
  }
  return saved;
}
