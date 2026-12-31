// Offline input to setbacks.py. Emit the real walk-facing edges after the
// longitudinal seams and turn masks have divided the authored pavements.
// This probe never loads the resulting frontage surfaces into its geometry.
import {gunzipSync} from 'node:zlib';
import {scene} from '../../src/engine/geometry/context.js';
import {inputs} from '../source.js';
import {supply} from '../../src/engine/geometry/input.js';
for (const [k,v] of inputs('Campus')) supply(k,k.endsWith('.gz')?gunzipSync(v):v);
const {beginDistrict}=await import('../../src/world/campus/core/district.js');
const {paving}=await import('../../src/world/campus/streets/axis/paving.js');
const {axisNorth}=await import('../../src/world/campus/buildings/axis-north/index.js');
const {museum}=await import('../../src/world/campus/buildings/charles/museum.js');
const {minkMile}=await import('../../src/world/campus/buildings/yorkville/towers.js');
const {rings}=await import('../../src/world/campus/buildings/axis-north/plan.js');
const {stations,junctions,profile,crossY}=await import('../../src/simulation/campus/axis-profile.js');
beginDistrict();
museum();
minkMile();
paving();
axisNorth();
const paths=[],cells=new Set();
const f=x=>Math.round(Math.fround(x)*1e4)/1e4;
for(let i=0;i<scene.v.length;i+=3){
  const a=scene.v[i].p;
  if(a.y<650||a.y>1500||a.z<.03||a.z>.32)continue;
  const b=scene.v[i+1].p,c=scene.v[i+2].p;
  if(Math.min(a.y,b.y,c.y)>1418||Math.max(a.y,b.y,c.y)<703.56||
    Math.min(a.x,b.x,c.x)>1060||Math.max(a.x,b.x,c.x)<810)continue;
  const dx=b.x-a.x,dy=b.y-a.y,ex=c.x-a.x,ey=c.y-a.y;
  if(dx*ey-dy*ex<.00002||Math.max(b.z,c.z)>.32)continue;
  const p=[f(a.x),f(a.y),f(b.x),f(b.y),f(c.x),f(c.y)];
  const id=p.join(',');
  if(!cells.has(id)){cells.add(id);paths.push(p);}
}
const reserves=[];
for(const j of junctions) {
  if(j[0]<0)continue;
  const [y,name,w,e,half]=j, [x]=profile(y);
  for (const s of [-1,1]) {
    const end=s*(s>0?e:w);
    if(!end)continue;
    const z=d=>crossY(j,d), radius=half+7.7;
    reserves.push([[x,y-radius],[x+end,z(end)-radius],[x+end,z(end)+radius],[x,y+radius]]);
  }
}
process.stdout.write(JSON.stringify({paths,rings,stations:stations.filter(q=>q[0]>0),reserves}));
