// Horizontal sections, only from physically intersected structural faces.
// The same position can be clear on another floor or below a lintel.
import {bodyRadius} from '../barriers.js';
const cell=x=>Math.floor(x/8),stride=2048;
export function sectionIndex(){
  const bins=new Map();
  function add(a,b,u,v,z){
    const dx=u-a,dy=v-b,dd=dx*dx+dy*dy;
    if(!Number.isFinite(a+b+u+v+z+dd)||dd<1e-9||dd>1e6)throw Error('Invalid facade segment');
    const r={a,b,dx,dy,dd,z};
    for(let i=cell(Math.min(a,u)-bodyRadius);i<=cell(Math.max(a,u)+bodyRadius);i++)
      for(let j=cell(Math.min(b,v)-bodyRadius);j<=cell(Math.max(b,v)+bodyRadius);j++){
        const key=i+j*stride;
        if(!bins.has(key))bins.set(key,[]);
        bins.get(key).push(r);
      }
  }
  function hit(x,y,feet,defaultFloor){
    const rows=bins.get(cell(x)+cell(y)*stride);
    if(!rows)return false;
    for(const {a,b,dx,dy,dd,z}of rows){
      if(Number.isFinite(feet)&&(z<feet+.335||z>feet+1.725))continue;
      const r=x-a,s=y-b,t=Math.min(1,Math.max(0,(dx*r+dy*s)/dd));
      if((r-t*dx)**2+(s-t*dy)**2>=bodyRadius*bodyRadius)continue;
      // Guide probes can lack a previous floor. Resolve the default only
      // for an actual horizontal contact, so a deck clears the wall below.
      if(!Number.isFinite(feet)&&defaultFloor){
        feet=defaultFloor(x,y);
        if(Number.isFinite(feet)&&(z<feet+.335||z>feet+1.725))continue;
      }
      return true;
    }
    return false;
  }
  return {hit,add,clear:()=>bins.clear()};
}
export const facades=sectionIndex();
