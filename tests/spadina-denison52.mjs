// HCD Vol.2 pp.92–94, 2025 City OIDs 140553/555/551, lane 14674100.
// The sightlines intersect real triangles, independent of controller height.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {scene} from '../src/engine/geometry/context.js';
import {collides} from '../src/simulation/barriers.js';
import {modelNames} from '../src/ui/model-names.js';
import {beverleyGround,beverleyTrees} from '../src/world/spadina/beverley-verge.js';
import {beverleyStrip} from '../src/world/campus/spadina-link/beverley-plan.js';
import {southernStreet} from '../src/simulation/spadina-corridor.js';
import {augustaGround,denisonTrees} from '../src/world/campus/spadina-link/augusta-ground.js';
import {augustaCorners} from '../src/world/campus/spadina-link/augusta-corners.js';
import {augustaOutline} from '../src/world/campus/spadina-link/augusta-survey.js';
for(const f of ['type.mesh','autos.mesh','Campus/context.txt','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(f,fs.readFileSync('assets/'+f));
beginDistrict();
const tris=[];
let glass=0;
function measure(fn,check=()=>true){
  const index=scene.v.length;
  fn();
  const seen=new Set();
  for(let i=index;i<scene.v.length;i+=3){
    const a=scene.v.at(i),p=a.p,q=scene.v.at(i+1).p,r=scene.v.at(i+2).p;
    if(!check(p,q,r))continue;
    const n=q.sub(p).cross(r.sub(p));
    assert.ok(Number.isFinite(n.len())&&n.len()>1e-10);
    assert.ok(n.x*a.n.x+n.y*a.n.y+n.z*a.n.z>0);
    const t=[p,q,r].map(v=>[v.x,v.y,v.z]),key=t.slice().sort().join(';');
    assert(!seen.has(key),'duplicate '+key);
    seen.add(key);tris.push(t);
    if(a.gloss< -5)glass++;
  }
}
for(const [id,label]of [[140553,'12–14'],[140555,'16–18'],[140551,'20']]){
  const name='Augusta · '+label+' Denison / '+id;
  const [zh,en]=modelNames(name);
  assert.match(zh,/丹尼森/);assert.equal(en,name);
  measure(()=>augustaCorners(id));
}
const houses=tris.slice();
measure(()=>augustaGround(()=>{}),(p,q,r)=>[p,q,r].some(u=>u.x< -148&&u.y< -689));
measure(beverleyGround,(p,q,r)=>[p,q,r].some(u=>u.x>540&&u.x<585&&u.y< -889));
function hits(axis,x,y,faces=tris){
  const i=(axis+1)%3,j=(axis+2)%3,values=[];
  for(const [p,q,r] of faces){
    if(Math.max(p[i],q[i],r[i])<x||Math.min(p[i],q[i],r[i])>x||
       Math.max(p[j],q[j],r[j])<y||Math.min(p[j],q[j],r[j])>y)continue;
    const a=q[i]-p[i],b=r[i]-p[i],c=q[j]-p[j],d=r[j]-p[j];
    const k=a*d-c*b;if(Math.abs(k)<1e-11)continue;
    const u=((x-p[i])*d-(y-p[j])*b)/k,w=((y-p[j])*a-(x-p[i])*c)/k;
    if(u>=-1e-7&&w>=-1e-7&&u+w<=1+1e-7)values.push(p[axis]+u*(q[axis]-p[axis])+w*(r[axis]-p[axis]));
  }
  return values;
}
function inside(r,x,y){
  let cross=false;
  for(let i=0;i<r.length;i++){
    const [a,b]=r[i],[c,d]=r[(i+1)%r.length];
    if((y>b)!==(y>d)&&x<a+(c-a)*(y-b)/(d-b))cross=!cross;
  }
  return cross;
}
const heights=[[-182.823,7.95],[-180.235,5.8],[-176.323,7.428],[-172.455,5.74],[-168.174,7.89],
  [-163.083,7.516],[-159.434,6.238],[-155.04,7.49]];
for(const [x,h]of heights){
  const back=Math.max(...hits(2,x,-770.149));
  assert(back>h,'missing roof '+[x,back,h]);
  for(const z of [1.624,4.553]){
    const values=hits(1,z,x,houses).filter(y=>y< -771.32&&y> -776.1);
    assert.ok(values.length,'missing frontage '+[x,z]);
  }
}
for(const [x,y,z]of [[-174,-740.778,.119],[-141,-743.239,.119],[-189,-723.812,.107],
  [-165,-783.41,.004],[551,-890,.131],[555.71,-896,.136],[579,-909,.134]]){
  assert(hits(2,x,y).some(h=>Math.abs(h-z)<.00001),'missing ground '+[x,y,z]);
}
const trees=[...denisonTrees,...beverleyTrees.filter(([x,y])=>x>540&&y< -889)];
assert.equal(trees.length,10);
for(const [x,y,s]of trees){
  assert(!beverleyStrip(x,y)&&!southernStreet(x,y),'newly opened area');
  for(const [oid,,ring]of augustaOutline)assert(!inside(ring,x,y),'inside '+oid);
  const top=Math.max(...hits(2,x,y));
  assert.ok(top>.13&&top<.161,'trunk not on soil '+[x,y,top]);
  const radius=.142*s*(x>500?.88:.91);
  for(let i=0;i<64;i++){
    const a=Math.cos(i*Math.PI/32),b=Math.sin(i*Math.PI/32);
    assert.ok(collides(x+a*(.239+radius),y+b*(.239+radius),scene.obstacles));
    assert.ok(!collides(x+a*.647,y+b*.647,scene.obstacles));
  }
}
assert.ok(!hits(2,-163.083,-770.149,houses.filter(t=>t.every(p=>p[2]<7))).some(z=>z>7.5));
assert.ok(!collides(trees[1][0],trees[1][1],[]));
assert.ok(!hits(2,555.71,-896,houses).length);
assert(glass>350);
console.log({houses:houses.length,total:tris.length,glass,roofProfiles:heights.length,
  frontProfiles:heights.length*2,gradeChecks:7,trees:trees.length,trunkChecks:trees.length*128,negative:3});
