import assert from 'node:assert/strict';
import {courtTrees,trunkBounds} from '../src/world/chinatown/spadina-south/court-trees.js';
import {edgeTrees} from '../src/world/chinatown/spadina-south/edge-plan.js';
import {grounds} from '../src/world/chinatown/spadina-south/forecourts.js';
import {scene} from '../src/engine/geometry/context.js';
import {collides} from '../src/simulation/barriers.js';
import {southRoads,asphalt} from '../src/simulation/spadina.js';
import {lots} from '../src/world/chinatown/spadina-south/plan.js';
scene.currentCity={lights:[]};
grounds();
for(const tree of courtTrees){
  const [x,y,z,f]=tree;
  assert(edgeTrees.includes(tree));
  assert(!asphalt(southRoads,x,y),'tree on street '+tree);
  const boxes=trunkBounds(tree).map(([left,bottom,right,top])=>({left,bottom,right,top}));
  assert(boxes.every(b=>scene.obstacles.some(t=>['left','bottom','right','top'].every(k=>b[k]===t[k]))));
  for(let i=0;i<64;i++){
    const u=Math.cos(i*Math.PI/32),v=Math.sin(i*Math.PI/32);
    assert(collides(x+u*(.24+.169*f),y+v*(.24+.169*f),boxes),'pass into trunk');
    assert(!collides(x+u*.67,y+v*.67,boxes),'premature stop');
  }
}
let checks=0;
const route=(x,y,r,t,tag)=>{
  const count=Math.ceil(Math.hypot(r-x,t-y)/.017);
  for(let j=0;j<=count;j++){
    const u=x+(r-x)*j/count,v=y+(t-y)*j/count;
    assert(!collides(u,v,scene.obstacles),'blocked '+[tag,u,v]);
    checks++;
  }
};
for(const [id,k,code,run] of [[141079,2,'RcLpRc',9],[140162,0,'pLcRLppRcLpR',6],
 [141447,37,'cRLcL',4.24],[141447,39,'cLRc',6.799],[141447,41,'Rpc',8.261],
 [141447,43,'Lp',7.163],[141447,45,'pcRLc',8.306]]){
 const ring=lots.find(a=>a[0]===id)[3],[a,b]=ring[k],[x,y]=ring[(k+1)%ring.length],len=Math.hypot(x-a,y-b);
 const u=(x-a)/len,v=(y-b)/len;
 for(let j=0;j<code.length;j++)if(/[LR]/.test(code[j]))for(const t of [-.27,0,.27]){
   const s=(j+.5)*len/code.length+t;
   route(a+s*u,b+s*v,a+s*u+run*v,b+s*v-run*u,id);
 }
}
for(const x of [192.88,193.37,202.13,202.42])route(x,61.3,x,69.25,141295);
for(const y of [-136.26,-135.78])route(63.4,y,125.96,y,'Grange');
for(const x of [-88.97,-88.76])route(x,-322.43,x,-293.89,'Cameron');
// 53–83 Sullivan. Follow the individual surveyed setbacks and avoid
// mistaking the angled street walls for one straight row.
const terrace=lots.find(a=>a[0]===140871)[3];
for(const [k,run,axes]of [[6,7.744,[3.406]],[8,7.344,[1.198,10.936]],
  [10,7.201,[.909,7.864,9.814]],[12,6.46,[4.184,6.108,14.742,16.611]],
  [14,7.696,[4.327,6.371]],[16,6.97,[3.905,5.716,13.209,15.141]]]){
  const [a,b]=terrace[k],[x,y]=terrace[k+1],d=Math.hypot(x-a,y-b);
  const u=(x-a)/d,v=(y-b)/d;
  for(const p of axes)for(const dx of [-.38,0,.38]){
    const t=p+dx;
    route(a+t*u,b+t*v,a+t*u+run*v,b+t*v-run*u,'Sullivan '+k);
  }
}
for(const y of [-248.981,-248.131])route(65.49,y,146.31,y,'Sullivan footway');
for(const x of [-131.31,-130.758,-128.981,-127.984])route(x,-138.927,x,-128.35,'Grange Court');
console.log({trees:courtTrees.length,checks});
