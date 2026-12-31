// Probe the old court triangles after both local and translated packing.
// A material change splits the yard once; it must never add a second skin.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {courtGround,cecilExtension} from '../src/world/spadina/corridor-lots.js';
import {yards} from '../src/world/chinatown/spadina-south/yards.js';
import {east,north} from '../src/simulation/spadina-origin.js';
const city=cecilExtension?await import('../src/simulation/campus/downtown/surfaces.js'):null;
const probes=[
  [43577,260.322,-1249.41,0xa39b8f],
  [43560,254.955,-797.953,0xb7b0a6],
  [43565,254.615,-1147.746,0xc1bcb3],
  [43599,-8.553,-578.447,0xafa598],
  [32031,93.55,-487.853,0xb4aa99],
  [43599,93.774,-555.72,0xafa598],
  [31769,196.403,-575.816,0x7c7770],
  [43575,396.414,-1225.38,0xaba299],
  [31822,328.165,-1160.084,0x706f6e],
  [43599,81.537,-578.582,0xafa598],
  [43563,354.883,-1037.029,0xaaa197],
];
const handoff=[
  [316.75,-550.5,'lane'],[317.13,-651,'lane'],[332,-690.3,'lane'],
  [324,-601,'asphalt'],[323,-1147,'lane'],[331,-1091,'asphalt'],
  [322,-1052,'parking'],[317,-561,'parking'],
];
const marks=new Set(probes.map(p=>p[3]));
const triangles=[];
function read(start,dx,dy){
  for(let i=start;i<scene.v.length;i+=3){
    const rgb=scene.v[i].rgb;
    if(rgb!==0x978f83 && rgb!==0x79766e && !marks.has(rgb))continue;
    const tri=[0,1,2].map(j=>scene.v[i+j].p);
    if(tri.some(p=>p.z<.115))continue;
    for(const shift of [false, true]) {
      const [[x,y],[u,t],[a,b]]=tri.map(p=>shift?
        [Math.fround(p.x+dx),Math.fround(p.y+dy)]:[p.x,p.y]);
      const nz=(u-x)*(b-y)-(a-x)*(t-y);
      assert(nz>0,'inverted or collapsed yard '+[x,y,rgb.toString(16),nz]);
      if(shift)triangles.push({x,y,u,t,a,b,nz,rgb});
    }
  }
}
function hits(x,y){
  const qHits=triangles.filter(q=>{
    const u=((x-q.x)*(q.b-q.y)-(y-q.y)*(q.a-q.x))/q.nz;
    const v=((q.u-q.x)*(y-q.y)-(q.t-q.y)*(x-q.x))/q.nz;
    q.interior=u>1e-6&&v>1e-6&&u+v<.999999;
    return u>=-1e-7 && v>=-1e-7 && u+v<=1.0000001;
  });
  assert(qHits.filter(q=>q.interior).length<=1,'stacked court at '+[x,y]);
  return qHits;
}
scene.currentCity={joined:cecilExtension};
for(let y=-958;y< -394;y+=47){
  if(y>=-812&&y< -690) courtGround(335,y,352,y+47);
  for(let x=-70;x<333;x+=45)courtGround(x,y,x+45,y+47);
}
read(0,0,0);
const offset=scene.v.length;
yards();
read(offset,east,north);
let checks=0;
for(const [id,x,y,material] of probes) {
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
    const u=x+i*.049,t=y+j*.049,q=hits(u,t);
    const inherited=city?.fabric(u,t)==='lane';
    if(inherited)assert.equal(q.length,0,'court across joined lane '+[id,u,t]);
    else assert(q.length&&q.every(t=>t.rgb===material),'missing lane '+[id,u,t,q.length]);
    checks++;
  }
}
for(const [x,y,kind] of handoff) {
  if(city)assert.equal(city.fabric(x,y),kind,'transfer owner '+[x,y]);
  const q=hits(x,y);
  assert.equal(q.length,city?0:1,'wrong court at '+[x,y]);
  checks++;
}
if(city) {
  // A Chinatown preview in a joined source tree still owns its own floor.
  const before=scene.v.length;
  triangles.length=0;
  scene.currentCity.joined=false;
  yards();
  read(before,east,north);
  for(const [id,x,y,tone] of probes) if(y< -1000) {
    const q=hits(x,y);
    assert(q.length&&q.every(t=>t.rgb===tone),'standalone yard missing '+[id,x,y]);
    checks++;
  }
}
// Real garden builders. The service entrance is wider at the district
// edge and takes the last fence panel with its collision footprint.
import {M} from '../src/engine/geometry/context.js';
import {prepare} from '../tools/source.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {yardCover} from '../src/world/chinatown/spadina-south/yard-cover.js';
import {huronYard} from '../src/world/chinatown/spadina-south/huron-sullivan.js';
import {sohoGardens} from '../src/world/chinatown/spadina-south/soho-gardens.js';
prepare('Chinatown');
const mesh=beginDistrict();
mesh.joined=cecilExtension;
triangles.length=0;
const begin=scene.v.length;
yardCover(55.7,-331.9,.101,66,-323.32,.129,new M(0x75864d,.0217));
huronYard();
sohoGardens();
const layers=new Set([0x75864d,0x74874b,0x728453,0x6f5640,0x888579,0xbfb9ac]);
for(let i=begin;i<scene.v.length;i+=3){
  const rgb=scene.v[i].rgb;
  if(!layers.has(rgb))continue;
  const tri=[0,1,2].map(j=>scene.v[i+j].p);
  if(tri.some(p=>p.z<.118||p.z>.161))continue;
  const [[x,y],[u,t],[a,b]]=tri.map(p=>[Math.fround(p.x+east),Math.fround(p.y+north)]);
  const nz=(u-x)*(b-y)-(a-x)*(t-y);
  if(nz<=1e-8)continue;
  triangles.push({x,y,u,t,a,b,nz,rgb});
}
for(const [id,x,y]of [[43575,378.185,-1244.892],[43575,333.678,-1251.352],
  [43575,324.531,-1251.032],[31822,328.308,-1160.643],[43577,217.954,-1288.219]]) {
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
    const u=x+i*.018,t=y+j*.018;
    assert(!hits(u,t).length,'garden across lane '+[id,u,t]);
    checks++;
  }
}
for(const [x,y]of [[215.127,-1289.524],[344.532,-1176.41],[353.4,-1241.91]])
  assert(hits(x,y).length,'missing private garden '+[x,y]);
const x=314.57,y=-1161.95;
const fence=scene.obstacles.some(o=>x-east>o.left&&x-east<o.right&&y-north>o.bottom&&y-north<o.top);
assert.equal(fence,!cecilExtension,'Huron drive fence');
// The private planter has soil over its grass foundation in standalone.
const beds=triangles.filter(q=>q.rgb===0x6f5640);
triangles.splice(0,triangles.length,...beds);
assert.equal(!!hits(316.54,y).length,!cecilExtension,'Huron drive planter');
console.log({joined:cecilExtension,faces:scene.v.length/3,checks});
