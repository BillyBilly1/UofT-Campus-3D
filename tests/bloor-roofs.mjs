// Run without the renderer. A mesh with valid vertices can still have
// one missing slope when back-face culling is enabled. Local +Y is indoors.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';
import {crossFront,frontage} from '../src/world/campus/buildings/bloor/cross-front.js';

const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
const refs=[-122198139,-1354449406,-122198137];
let checks=0;
scene.currentCity={lights:[]};
for(const id of refs){
  const [,h,p]=backs.find(r=>r[0]===id),{i,len}=frontage(p).primary;
  const o=new V(...p[i]),along=new V(...p[(i+1)%p.length]).sub(o).unit(),inside=new V(-along.y,along.x,0);
  const start=scene.v.length;
  crossFront(id,h,p);
  const local=[];
  for(let j=start;j<scene.v.length;j++){
    const {x,y,z}=scene.v[j].p;
    const u=new V(x,y,z).sub(o);
    local.push(new V(dot(u,along),dot(u,inside),z-h));
  }
  const tris=[];
  for(let j=0;j<local.length;j+=3){
    const a=local[j],b=local[j+1],c=local[j+2];
    if(Math.max(a.z,b.z,c.z)<-.21)continue;
    const e=b.sub(a),f=c.sub(a);
    tris.push([a,e,f]);
  }
  function hit(origin,d,max,feature){
    let near=Infinity;
    for(const [a,e,f]of tris){
      const p=d.cross(f),det=dot(e,p);
      if(det<=1e-9)continue; // no backfaces
      const s=origin.sub(a),u=dot(s,p)/det;
      if(u<0||u>1)continue;
      const q=s.cross(e),v=dot(d,q)/det;
      if(v<0||u+v>1)continue;
      const t=dot(f,q)/det;
      if(t>.0001&&t<near)near=t;
    }
    assert.ok(near<max,id+' '+feature+' '+JSON.stringify(origin)+' nearest '+near);
    checks++;
  }
  const house=id===refs[0];
  const mid=house?len-1.573:len*(id===refs[1]?.319:.68);
  for(const s of [-1,1]){
    for(const a of [.22,.42,.78,1.03]){
      hit(new V(mid+s*a,1.83,3.67),new V(0,0,-1),3.21,'roof');
    }
    if(!house)continue;
    // A target just above the round head, its two spandrels, brick below
    // and the fanlight itself, observed both head-on and obliquely.
    for(const [x,z]of [[.684,.43],[.565,.877],[.31,1.278],[.139,1.685],[.188,.911]]){
      for(const dx of [-.26,0,.26]){
        const d=new V(dx,1,.184);
        hit(new V(mid+s*x,-.824,z).sub(d.scale(3.118)),d,3.16,'gable');
      }
    }
  }
}
console.log(checks,'front-facing roof and attic rays checked on Madison');
