// Sample the architectural surfaces of the entire district. Each ray stores the
// original upward-facing triangle, never a replacement plane or prism.
// Retain it when the normal per-face LOD selector leaves the roof open.
// Build only. The grid and source offsets never ship to the browser.
import { readFileSync } from 'node:fs';

export function roofCoverage(offset=.5){
  const cells = new Map(), key = (x,y)=>((x>>6)&65535)+65536*(y>>6);
  function tile(x,y){
    const k=key(x,y);
    if(!cells.has(k))cells.set(k,{
      mask:new Uint8Array(4096), high:new Float32Array(4096),
      kept:new Float32Array(4096), face:new Uint32Array(4096)
    });
    return cells.get(k);
  }
  const slot=(x,y)=>(x&63)+((y&63)<<6);
  for(const line of readFileSync('assets/Campus/context.txt','utf8').trim().split('\n')){
    const [,,n,...p]=line.trim().split(/\s+/).map(Number);
    let lo=Infinity,hi=-Infinity;
    for(let i=1;i<n*2;i+=2){lo=Math.min(lo,p[i]);hi=Math.max(hi,p[i]);}
    for(let y=Math.ceil(lo*2-offset); y<hi*2-offset;y++){
      const z=(y+offset)*.5, stops=[];
      for(let j=n*2-2,i=0;i<n*2;j=i,i+=2){
        const a=p[i+1],b=p[j+1];
        if((a>z)!==(b>z))stops.push(2*(p[i]+(z-a)/(b-a)*(p[j]-p[i]))-offset);
      }
      stops.sort((a,b)=>a-b);
      for(let j=1;j<stops.length;j+=2)for(let x=Math.ceil(stops[j-1]);x<stops[j];x++)
        tile(x,y).mask[slot(x,y)]=1;
    }
  }
  function cover(i,x,y,z,u,v,w,l,m,n,det,kept){
    const left=Math.ceil(2*(x+Math.min(0,u,l))-offset);
    const right=2*(x+Math.max(0,u,l))-offset;
    const bottom=Math.ceil(2*(y+Math.min(0,v,m))-offset);
    const top=2*(y+Math.max(0,v,m))-offset;
    for(let b=bottom;b<=top;b++)for(let a=left;a<=right;a++){

      const dx=(a+offset)*.5-x, dy=(b+offset)*.5-y;
      const r=dx*m-dy*l, s=dy*u-dx*v;
      if(r<0||s<0||r+s>det)continue;
      const h=z+(r*w+s*n)/det;
      if(h<3.1)continue;
      const t=tile(a,b),k=slot(a,b);
      if(kept)t.kept[k]=Math.max(t.kept[k],h);
      else if(h>t.high[k]){
        t.high[k]=h;
        t.face[k]=i;
      }
    }
  }
  function missing(){
    const faces=new Set();
    // Beyond the parcel mask there are individual carved roofs (e.g.
    // the UC rotunda and Convocation Hall), skylights, and open air
    // between railings. A continuous sheet has neighbours at roof level.
    // Avoid bringing isolated furniture and wires into the skyline.
    for(const [id,t] of cells){
      const X=((id<<16)>>16)*64, Y=(id>>16)*64;
      for(let k=0;k<4096;k++){
        const h=t.high[k];
        if(h<=4 || t.kept[k]>=Math.max(h*.72,h-2.5))continue;
        if(!t.mask[k]){
          const x=X+(k&63), y=Y+(k>>6);
          let adjacent=0, directions=0;
          for(let j=-2;j<=2;j+=2)for(let i=-2;i<=2;i+=2){
            if(!i&&!j)continue;
            const a=x+i, b=y+j, cell=cells.get(key(a,b));
            if(!cell)continue;
            const l=slot(a,b);
            if(Math.abs(h-Math.max(cell.high[l],cell.kept[l]))<1.7){
              adjacent++;
              if(!j)directions|=i<0?1:2;
              if(!i)directions|=j<0?4:8;
            }
          }
          if(adjacent<3){
            // A long narrow ledge can have exactly two neighbours.
            // Require continuity for another metre in both directions.
            if(directions!==3&&directions!==12)continue;
            let aligned=0;
            for(const d of [-4,4]){
              const a=x+(directions===3?d:0), b=y+(directions===12?d:0);
              const cell=cells.get(key(a,b)),l=slot(a,b);
              if(cell&&Math.abs(h-Math.max(cell.high[l],cell.kept[l]))<.32)aligned++;
            }
            if(aligned!==2)continue;
          }
        }
        faces.add(t.face[k]);
      }
    }
    return [...faces].sort((a,b)=>a-b);
  }
  return {cover,missing};
}
