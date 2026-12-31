// Depth intervals are sorted in local window coordinates. Each far edge
// stops just inside the surveyed return. A concave corner may have separate
// depths on each side. Leave a screen transparent if it has no room behind.
export function openingPlan(f,limits){
  if(!limits?.length)return f;
  f.available=(l,r,z)=>{
    if(z>2.61)return Infinity;
    let reach=Infinity;
    for(const [a,b,h,t] of limits){
      if(b<=l+.00001||a>=r-.00001)continue;
      const at=x=>h+(t-h)*(x-a)/(b-a);
      reach=Math.min(reach,at(Math.max(l,a)),at(Math.min(r,b)));
    }
    return reach===Infinity?0:reach;
  };
  f.sections=(l,r,front,back)=>{
    const pieces=[];
    for(const [a,b,h,t] of limits){
      let u=Math.max(l,a),v=Math.min(r,b);
      if(v-u<.0001)continue;
      const at=x=>h+(t-h)*(x-a)/(b-a);
      const stops=[u,v];
      if(Math.abs(t-h)>.00001){
        for(const depth of [front+.021,back]){
          const x=a+(b-a)*(depth-h)/(t-h);
          if(x>u+.0001&&x<v-.0001)stops.push(x);
        }
      }
      stops.sort((a,b)=>a-b);
      for(let i=1;i<stops.length;i++){
        const x=stops[i-1],y=stops[i];
        if(y-x<.0001||at((x+y)/2)<front+.021)continue;
        const d=Math.min(back,Math.max(front+.02,at(x)));
        const e=Math.min(back,Math.max(front+.02,at(y)));
        const old=pieces.at(-1);
        if(old&&Math.abs(old[1]-x)<.0001&&Math.abs(old[3]-d)<.0001&&
           Math.abs(d-e)<.0001&&Math.abs(old[2]-d)<.0001){
          old[1]=y;old[3]=e;
        }else pieces.push([x,y,d,e]);
      }
    }
    return pieces;
  };
  return f;
}

// The order and survey face both identify the physical segment. A single
// municipal face can occur more than once where a party wall ends.
export function localWall(frame,limits,n,[j,x,y,u,v]){
  const note=limits?.get(n);
  if(!note)return frame([x,y],[u,v]);
  const [source,reverse,profile]=note;
  if(source!==j)throw Error('Refresh the surveyed opening at '+j+' / '+n);
  const f=reverse?frame([u,v],[x,y]):frame([x,y],[u,v]);
  return openingPlan(f,profile);
}
