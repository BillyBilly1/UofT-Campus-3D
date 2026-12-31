// Physical channel letters on any face. Positive rotation reads downwards.
// Geometry rather than a billboard keeps the sidewall at grazing angles.
import { carved,cut } from './tracery.js';

// At a few centimetres cap height an outline point every tenth of a
// millimetre would collapse in tile storage. Keep all counters and corners.
function simplify(path) {
  const points=path.slice();
  const tolerance=.00059;
  for(let i=points.length-1;i>=0&&points.length>3;i--){
    const k=points.length,a=points[(i+k-1)%k],p=points[i],b=points[(i+1)%k];
    const dx=b[0]-a[0],dy=b[1]-a[1],u=p[0]-a[0],v=p[1]-a[1];
    const len=Math.hypot(dx,dy);
    if(len>0&&Math.abs(u*dy-v*dx)<len*tolerance&&u*dx+v*dy>=0&&u*dx+v*dy<=len*len)
      points.splice(i,1);
  }
  return points;
}
import { letters,runs } from './fixed-words.js';
export function raised(f,text,x,d,z,w,h,m,style='bold',depth=.038,slant=0,vertical=false,angle=0) {
  const [[l,b],[r,t],parts]=runs[style+'/'+text];
  const dx=w/(r-l),dy=h/(t-b);
  for(const [ch,advance] of parts)for(const contours of letters[style][ch]){
    const [body,...holes]=contours.map(p=>p.map(([a,y])=>{
      const u=(advance+a-l)*dx-w*.5+(y-b)*dy*slant,v=(y-b)*dy;
      if(angle){
        const c=Math.cos(angle),s=Math.sin(angle);
        return [x+u*c-(v-h*.5)*s,z+h*.5+u*s+(v-h*.5)*c];
      }
      return vertical?[x+v-h*.5,z-u]:[x+u,z+v];
    })).map(simplify);
    if(depth<=.008)cut(f,body,d,m,holes);
    else carved(f,body,d,d+depth,m,holes);
  }
}
