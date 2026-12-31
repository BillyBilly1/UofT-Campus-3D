// Clip real faces to the requested occupied volume, including glazing.
function clip(ring,k,value,sign){
  const next=[];
  let p=ring.at(-1);
  for(const q of ring){
    const inside=sign*(p[k]-value)>=0,incoming=sign*(q[k]-value)>=0;
    if(inside!==incoming){
      const t=(value-p[k])/(q[k]-p[k]);
      next.push(p.map((v,i)=>v+(q[i]-v)*t));
    }
    if(incoming)next.push(q);
    p=q;
  }
  return next;
}
export function swept(mesh,start,[x0,y0,z0,x1,y1,z1]){
  let count=0,examples=[];
  const lo=[x0,y0,z0],hi=[x1,y1,z1];
  for(let i=start;i<mesh.length;i+=3){
    const a=mesh.at(i).p,b=mesh.at(i+1).p,c=mesh.at(i+2).p;
    if(Math.max(a.x,b.x,c.x)<x0||Math.min(a.x,b.x,c.x)>x1||
       Math.max(a.y,b.y,c.y)<y0||Math.min(a.y,b.y,c.y)>y1||
       Math.max(a.z,b.z,c.z)<z0||Math.min(a.z,b.z,c.z)>z1)continue;
    let r=[a,b,c].map(p=>[p.x,p.y,p.z]);
    for(let k=0;k<3&&r.length;k++){
      r=clip(r,k,lo[k],1);
      if(r.length)r=clip(r,k,hi[k],-1);
    }
    if(r.length){
      if(examples.length<6)examples.push([i,...r[0].map(v=>+v.toFixed(3))]);
      count++;
    }
  }
  return {count,examples};
}
