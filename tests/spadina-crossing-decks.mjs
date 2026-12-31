// Test both sources in their own geometry contexts. Intersect the baked
// triangles directly. Do not use the production masks to judge the result.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {east,north} from '../src/simulation/spadina-origin.js';
if(!process.argv[2]){
  for(const zone of ['Campus','Chinatown'])
    execFileSync(process.execPath,[...process.execArgv,fileURLToPath(import.meta.url),zone],{stdio:'inherit'});
  process.exit(0);
}
import {prepare} from '../tools/source.js';
import {scene,group} from '../src/engine/geometry/context.js';
import {beginDistrict as campus} from '../src/world/campus/core/district.js';
import {beginDistrict as town} from '../src/world/chinatown/core/district.js';
import {corridor} from '../src/world/spadina/corridor.js';
import {crossing} from '../src/world/spadina/furniture.js';
import {southRails} from '../src/world/spadina/rail.js';
import {southRoads} from '../src/simulation/spadina.js';
const zone=process.argv[2];
prepare(zone);
if(zone==='Campus'){
  campus();
  corridor();
}else{
  town();
  const road=southRoads[0];
  for(const j of road.cuts) if(j.w)crossing(road,j,false);
  southRails();
}
group('end');
const side=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
function area(p) {
  let sum=0;
  for(let i=2;i<p.length;i++) sum+=side(p[0],p[i-1],p[i]);
  return sum/2;
}
// Independent half-plane intersection, including zero-width shared edges.
function intersect(triangle,clip) {
  let points=triangle;
  for(let k=0;k<3&&points.length;k++){
    const a=clip[k],b=clip[(k+1)%3],out=[];
    for(let i=0;i<points.length;i++){
      const p=points[i],q=points[(i+1)%points.length],u=side(a,b,p),v=side(a,b,q);
      if(u>=0)out.push(p);
      if(u*v<0)out.push([p[0]+(q[0]-p[0])*u/(u-v),p[1]+(q[1]-p[1])*u/(u-v)]);
    }
    points=out;
  }
  return points;
}
const campusSide=zone==='Campus';
const targets=campusSide
  ? [['St Andrew St',66.65],['reservation',11.795],['Nassau St',65.446],['school-side',1.474]]
  : [['Queen St W',70.858],['Sullivan St',58.15],['Richmond St',96.296]];
const groupName=/510 \/ reservation|paired rails|St Andrew St crossing|Nassau St crossing|school-side walk|Queen St W crossing|Sullivan St crossing|Richmond St W crossing|501 track|TTC turnout|510 grooved|Sullivan northbound|510 rail bed/;
for(const [dx,dy] of (campusSide ? [[0,0]] : [[0,0],[east,north]])){
  const marks=[], decks=[];
  for(let i=0;i<scene.groups.length-1;i++){
    const [name,start]=scene.groups[i];
    if(!groupName.test(name))continue;
    for(let k=start;k<scene.groups[i+1][1];k+=3){
      const first=scene.v.at(k), points=[first.p,scene.v.at(k+1).p,scene.v.at(k+2).p];
      const z=Math.max(...points.map(p=>p.z)),floor=Math.min(...points.map(p=>p.z));
      if(z<.0079 || z>.256)continue;
      const aisle=name.includes('school-side');
      const marker=aisle ? first.rgb===0xe2b349 && Math.abs(z-.136)<1e-6
        : first.rgb===0xe4e0d9 && floor>=.0079 && z<.011;
      const p=points.map(p=>[Math.fround(p.x+dx),Math.fround(p.y+dy)]);
      const size=area(p);
      if(marker)assert.ok(size>1e-8,'collapsed or inverted crossing paint');
      if(size<=1e-8)continue;
      const x=p.map(q=>q[0]), y=p.map(q=>q[1]);
      const t={p,size,marker,name,z,floor,l:Math.min(...x),r:Math.max(...x),b:Math.min(...y),t:Math.max(...y)};
      if(marker)marks.push(t);
      decks.push(t);
    }
  }
  let overlap=0;
  for(const [name,expected] of targets){
    const pieces=marks.filter(t=>t.name.includes(name));
    const area=pieces.reduce((sum,t)=>sum+t.size,0);
    assert.ok(Math.abs(area-expected)<.025,name+' paint area '+area);
  }
  for(const a of marks)for(const b of decks){
    if(a===b||b.z+.00001<a.floor||a.l>=b.r||a.r<=b.l||a.b>=b.t||a.t<=b.b)continue;
    const patch=area(intersect(a.p,b.p));
    assert.ok(patch<.00002,a.name+' intersects '+b.name+' at '+a.p[0]+' by '+patch);
    overlap+=Math.max(0,patch);
  }
  assert.ok(overlap<.0002,'repeated mark, hidden paint or filled rail groove');
  console.log(zone,dx,dy,{marks:marks.length,decks:decks.length,overlap});
}
