// The grass, gravel and private driveway originally continued beneath
// the garages as four rectangular pads. Keep their elevations and finish
// and cut the surveyed lane out of the original solids in the local frame.
import {scene} from '../../../engine/geometry/context.js';
import {east,north} from '../../../simulation/spadina-origin.js';
import {courtPanels,packedTop} from '../../spadina/court-boundaries.js';
import {B,v,quad} from './kit.js';
export function yardCover(l,b,base,r,t,h,mat,mode=true) {
  const rect=[[l,b],[r,b],[r,t],[l,t]];
  const parts=courtPanels(rect,!!scene.currentCity?.joined,east,north,mode);
  if(parts.length===1 && parts[0][0]===rect)return B(l,b,base,r,t,h,mat);
  const floors=parts.filter(([,tone])=>!tone).map(([ring])=>ring);
  const inside=(x,y)=>floors.some(poly=>poly.every(([a,b],i)=>{
    const [u,t]=poly[(i+1)%poly.length];
    return (u-a)*(y-b)-(t-b)*(x-a)>=-1e-9;
  }));
  for (const poly of floors) {
    const points=poly.map(p=>v(...p,h));
    for(let i=2;i<points.length;++i){
      const a=points[0],c=points[i-1],d=points[i];
      if(!packedTop(a,c,d,east,north))continue;
      quad(a,c,d,d,mat);
      if(mode==='through'){
        const floor=p=>v(p.x,p.y,base);
        quad(floor(a),floor(d),floor(c),floor(c),mat);
      }
    }
    // Keep the exposed lip, including at a driveway cut. Skip the
    // internal cuts between adjacent fragments of one original pad.
    for(let i=0;i<points.length;i++) {
      const a=points[i],c=points[(i+1)%points.length];
      const dx=c.x-a.x,dy=c.y-a.y,length=Math.hypot(dx,dy);
      if(length<.0005)continue;
      if(inside((a.x+c.x)/2+dy*.0002/length,(a.y+c.y)/2-dx*.0002/length))continue;
      quad(v(a.x,a.y,base),v(c.x,c.y,base),c,a,mat);
    }
  }
}
