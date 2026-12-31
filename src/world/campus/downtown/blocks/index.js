import { frame,group,v,tri,M,ink,zinc,steel,iron } from '../geometry.js';
import { undersides,inclinedSkin } from './undersides.js';
import { surveys } from './envelopes.js';
import { recesses } from './recesses.js';
import { localWall } from './interior-plan.js';
import { finishes } from './finishes.js';
import { elevations,detailedPanels } from './windows.js';
import { patientSupport } from './patient.js';
import { steamPlant } from './enwave.js';
import { sheraton } from './sheraton.js';
import { henry } from './henry.js';
import { rogers } from './rogers.js';
import { gilgan } from './gilgan.js';

const pale=new M(0xcbcbc3,.0214),slate=new M(0x494951,.31);
export function blocks(only){
  const colours=finishes();
  if(!only||only.has(2562))rogers();
  for(const [id,title,walls,faces] of surveys){
    if(only&&!only.has(id))continue;
    if(id===2499){
      patientSupport();
      continue;
    }
    group(title);
    if(id===2649){sheraton();continue;}
    if(id===267){henry();continue;}
    if(id===2503){
      gilgan();
      continue;
    }
    if(id===2502){
      steamPlant();
      continue;
    }
    const p=colours[id];
    if(!p)throw Error('Unassigned site '+id);
    undersides(id,p);
    for(const [j,x,y,z,u,t,h,a,b,c] of faces){
      const q=v(x,y,z),r=v(u,t,h),s=v(a,b,c);
      const n=r.sub(q).cross(s.sub(q));
      if(n.len()<.000001)continue;
      if(inclinedSkin(id,j,q,r,s,p))continue;
      const nz=n.z/n.len();
      const m=nz>.71?p.roof:nz<-.72?p.stone:(id===2502 && z>18?slate:id===267&&z>15?p.roof:p.wall);
      tri(q,r,s,m);
    }
    const limits=recesses.get(id);
    for(const [n,row] of walls.entries()){
      const [j,x,y,u,v,z,t]=row;
      if(t<=z||Math.hypot(u-x,v-y)<.002)continue;
      const f=localWall(frame,limits,n,row);
      if(detailedPanels(id,p,f,z,t,j))continue;
      elevations(id,p,f,z,t,j);
    }
  }
}

