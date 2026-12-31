// Run without the renderer. A mesh with valid vertices can still have
// one missing slope when back-face culling is enabled. Local +Y is indoors.
import assert from 'node:assert/strict';
import {V} from '../src/engine/geometry/math.js';
import {scene} from '../src/engine/geometry/context.js';
import {backs} from '../src/world/campus/buildings/bloor/backs.js';
import {crossFront,frontage} from '../src/world/campus/buildings/bloor/cross-front.js';

import {coyoteUpper} from '../src/world/campus/buildings/bloor-annex/coyote.js';
import {south} from '../src/world/campus/buildings/bloor-annex/fronts.js';
import {ash} from '../src/world/campus/buildings/bloor/detail.js';

const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
const refs=[357604,357854,357978,137826,511,513,515];
let checks=0;
scene.currentCity={lights:[]};
for(const id of refs){
  const pub=id<1000;
  const unit=pub?south.find(u=>u[0]===id):null;
  const [,h,p]=pub?[id,unit[5],[[0,0],[unit[2]-unit[1]-.012,0]]]:backs.find(r=>r[0]===id);
  const {i,len}=pub?{i:0,len:p[1][0]}:frontage(p).primary;
  const o=new V(...p[i]),along=new V(...p[(i+1)%p.length]).sub(o).unit(),inside=new V(-along.y,along.x,0);
  const start=scene.v.length;
  if(pub)coyoteUpper(id,len,3.864,h,ash);
  else crossFront(id,h,p);
  const local=[];
  for(let j=start;j<scene.v.length;j++){
    const {x,y,z}=scene.v[j].p;
    const u=new V(x,y,z).sub(o);
    local.push(new V(dot(u,along),dot(u,inside),z));
  }
  const tris=[];
  for(let j=0;j<local.length;j+=3){
    const a=local[j],b=local[j+1],c=local[j+2];

    const e=b.sub(a),f=c.sub(a);
    tris.push([a,e,f]);
  }
  function hit(origin,d,max,feature,min=0){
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
    assert.ok(near<max&&near>min,id+' '+feature+' '+JSON.stringify(origin)+' nearest '+near);
    checks++;
  }
  // Require a visible surface at the right depth, including underneath
  // the porch or within a reveal. A flat overlaid wall would fail.
  function face(x,z,lo,hi,key){
    for(const dx of [-.181,0,.181]){
      const aim=new V(dx,1,0);
      hit(new V(x,0,z).sub(aim.scale(5)),aim,5+hi,key,5+lo);
    }
  }
  // At the overhang, before the gable face, hit the skin from above
  // and the recessed soffit from below with backface culling enabled.
  function rake(x,y,z,gauge){
    hit(new V(x,y,z+.31),new V(0,0,-1),.321,'slate',.299);
    hit(new V(x,y,z-.31-gauge),new V(0,0,1),.321,'soffit',.299);
  }
  if(pub){
    if(id===511){
      for(const s of [-1,1])for(const t of [.16,.38,.59,.81]){
        rake(4.0125+s*1.1385*t,-.211,h+2.865-t*1.174,.134);
      }
      hit(new V(.984,3.178,12),new V(0,0,-1),3.54,'return mansard',3.42);
    }else for(const t of [.11,.29,.51,.68,.85]){
      const left=id===513;
      rake((left?len+.006:-.006)+(left?-1:1)*2.742*t,
           left?-.754:-.704,h+2.558-t*2.187,.113);
    }
  }else if(id===357604){
    face(len/2,4.636,-.906,-.531,'wood gable');
    face(len/2-.781,1.574,-.129,.104,'mail');
    for(const s of [-1,1]){
      for(const side of [-1,1])for(const t of [.17,.41,.64]){
        rake(len/2+s*2.409+side*1.259*t,1.484,h+2.948-t*.729,.088);
      }
      face(len/2+s*2.409,8.415,1.279,1.797,'dormer');
      hit(new V(len/2+s*4.928,4.383,12),new V(0,0,-1),4.1,'hip');
    }
  }else if(id===357854){
    face(1.43,2.061,1.393,2.313,'lower balcony');
    face(1.43,6.384,1.311,2.313,'open gallery');
    face(5.179,6.196,-.434,-.171,'canted bay');
    face(3.611,10.437,-.419,-.256,'vent');
    for(const s of [-1,1])hit(new V(len/2+s*1.811,3.288,13),new V(0,0,-1),3.638,'roof');
  }else if(id===357978){
    face(1.23,1.217,-.089,.166,'garage');
    face(1.722,5.943,-.095,.304,'upper');
  }else{
    face(len-8.862,2.626,.695,.905,'club sign');
    face(len-7.718,1.131,.791,1.142,'doors');
  }
}
console.log(checks,'front-facing rays at Albany, Walmer, Brunswick and Borden');
