// The city packet has flat colour per triangle and integer coordinates.
// Join two adjoining rectangular panels only if all four edges, both
// diagonals, winding, page origin and packed materials agree. No tolerance.
// Work in small batches so a boundary can only miss an optimisation.
export function joinPanels(a) {
  let saved=0;
  const stride=11, pair=22;
  for(let start=2; start<a.length;){
    const prev=new Map();
    const stop=Math.min(start+stride*32768,a.length);
    let i=start;
    for(;i+pair<=stop;i+=stride){
      if(a[i+9]!==a[i+20]||a[i+10]!==a[i+21])continue;
      // A quad from the model writer is (A,B,C) (A,C,D).
      if(a[i]!==a[i+11]||a[i+1]!==a[i+12]||a[i+2]!==a[i+13]||
        a[i+6]!==a[i+14]||a[i+7]!==a[i+15]||a[i+8]!==a[i+16])continue;
      let u=a[i]!==a[i+3]?0:a[i+1]!==a[i+4]?1:2;
      let v=a[i+3]!==a[i+6]?0:a[i+4]!==a[i+7]?1:2;
      if(u===v)continue;
      const w=3-u-v;
      if(a[i+w]!==a[i+3+w]||a[i+w]!==a[i+6+w]||a[i+w]!==a[i+17+w]||
        a[i+v]!==a[i+3+v]||a[i+u]!==a[i+17+u]||
        a[i+3+u]!==a[i+6+u]||a[i+6+v]!==a[i+17+v])continue;
      // A horizontal strip can meet a vertical strip whose first
      // edge runs the other way. Canonicalise the two axes only after
      // validating the four corners, and preserve the oriented normal.
      const sign = u < v ? 1 : -1;
      if (sign < 0) [u,v] = [v,u];
      const left=Math.min(a[i+u],a[i+6+u]),right=Math.max(a[i+u],a[i+6+u]);
      const bottom=Math.min(a[i+v],a[i+6+v]),top=Math.max(a[i+v],a[i+6+v]);
      if(left===right||bottom===top)continue;
      const key=[a[i+10],a[i+9],u,v,a[i+w],sign*Math.sign((a[i+6+u]-a[i+u])*(a[i+6+v]-a[i+v]))].join('/');
      const x=key+'/'+bottom+'/'+top+'/x',y=key+'/'+left+'/'+right+'/y';
      const q=prev.get(x+left)||prev.get(x+right)||prev.get(y+bottom)||prev.get(y+top);
      if(q){
        const horiz=q.b===bottom&&q.t===top;
        const edge=horiz?(q.l===right?right:left):(q.b===top?top:bottom);
        const other=horiz?(edge===right?left:right):(edge===top?bottom:top);
        // Bound the joined span for flight broad-phase binning.
        if((horiz?Math.max(q.r,right)-Math.min(q.l,left):Math.max(q.t,top)-Math.min(q.b,bottom))<=1280 &&
            (horiz?q.r===left||q.l===right:q.t===bottom||q.b===top)){
          for(const k of q.keys)if(prev.get(k)===q)prev.delete(k);
          const p=q.index+(horiz?u:v);
          for(const k of [0,3,6,11,14,17])if(a[p+k]===edge)a[p+k]=other;
          a[i+9]=a[i+20]=-1;
          saved+=2;
          i+=stride;
          continue;
        }
      }
      const value={index:i,l:left,r:right,b:bottom,t:top,keys:[x+left,x+right,y+bottom,y+top]};
      for(const k of value.keys)prev.set(k,value);
      i+=stride;
    }
    start=Math.max(i,start+stride);
  }
  let write=2;
  for(let i=2;i<a.length;i+=stride){
    if(a[i+9]===-1)continue;
    if(write!==i)for(let j=0;j<stride;j++)a[write+j]=a[i+j];
    write+=stride;
  }
  a.length=write;
  return saved;
}
