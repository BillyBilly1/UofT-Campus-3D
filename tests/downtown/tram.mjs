// Physical rail heads, conductor heights, pedestrian lane openings and
// common trolley poles. The captured mesh includes all turnouts, not just a
// polyline fit. A full scene is still required to detect foreign overdraw.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {scene} from '../../src/engine/geometry/context.js';
import {supply} from '../../src/engine/geometry/input.js';
import {beginDistrict} from '../../src/world/campus/core/district.js';
import {rails} from '../../src/world/campus/downtown/streets/rail.js';
import {tracks} from '../../src/world/campus/downtown/streets/rails.js';
import {streetBlocked} from '../../src/simulation/campus/downtown/street-objects.js';
import {tramMasts} from '../../src/world/campus/downtown/streets/track-masts.js';
import {axisHeight,junctions,queenCar,returnSection} from '../../src/simulation/campus/axis-profile.js';

for(const key of ['type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(key,readFileSync(new URL('../../assets/'+key,import.meta.url)));
beginDistrict();
const spans=rails();
assert.equal(spans.length,64);
for(const [a,b,n]of spans)assert(n>=2,'unconnected wire '+[a,b,n]);
assert.equal(new Set(tramMasts.map(p=>p[0])).size,83);
for(const [id,x,y,role,sign,arm,median]of tramMasts){
  const z=median?.228:.192;
  assert(streetBlocked(x,y,z),'mast '+id);
  for(let i=0;i<32;i++){
    const r=role&2?.135:.194;
    const g=axisHeight(x+r*Math.cos(i*Math.PI/16),y+r*Math.sin(i*Math.PI/16));
    assert(g>.16,'shaft over roadway '+[id,x,y,g]);
  }
}
for(const [x,y] of [[795.198,-982.648],[795.187,-968.478],[883.82,-971.749],[883.93,-985.975],
        [1060.877,-997.862],[1060.878,-983.723]]){
  assert(!streetBlocked(x,y,.11),'old trolley post '+x);
  assert(axisHeight(x,y)<.131,'undropped curb '+x);
}
for(const j of junctions.filter(k=>k[8])){
  for(const x of [788,841,915,1004,1025,1069,1101]){
    const {lo,hi,south,north,divider}=returnSection(j,x);
    assert(lo-south>=1.17&&north-hi>=1.17&&divider-lo>4.2&&hi-divider>4.2,'paving '+x);
  }
}
const cells=new Map();
for(let i=0;i<scene.v.length;i+=3){
  const a=scene.v.at(i).p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
  if(a.x<690||a.x>1163||a.y> -939||a.y< -1465)continue;
  if(a.z>.24&&a.z<5.52||a.z>6.48)continue;
  const u=b.sub(a),v=c.sub(a),det=u.x*v.y-u.y*v.x;
  if(Math.abs(det)<1e-10)continue;
  const lo=Math.floor(Math.min(a.x,b.x,c.x)),hi=Math.floor(Math.max(a.x,b.x,c.x));
  for(let k=lo;k<=hi;k++){
    let rows=cells.get(k);if(!rows)cells.set(k,rows=[]);
    rows.push([a,u,v,det]);
  }
}
function hit(x,y,max){
  let z=-Infinity;
  for(const [a,u,v,det] of cells.get(Math.floor(x))||[]){
    const s=((x-a.x)*v.y-(y-a.y)*v.x)/det;
    const t=((y-a.y)*u.x-(x-a.x)*u.y)/det;
    if(s<-.000001||t<-.000001||s+t>1.000001)continue;
    const q=a.z+u.z*s+v.z*t;
    if(q<=max)z=Math.max(z,q);
  }
  return z;
}
let probes=0,cables=0,maxHead=0,maxWire=0,car=0;
for(const [id,kind,p] of tracks){
  if(kind==='siding')continue;
  const queen=kind!=='Dundas';
  for(let i=1;i<p.length;i++){
    const [a,b,z,h]=p[i-1],[c,d]=p[i];
    const x=(a+c)/2,y=(b+d)/2;
    if(x<(queen?730:701)||x>(queen?1144:1150))continue;
    if(id==='3914'&&x>=queenCar.x-30.186&&x<=queenCar.x){
      const error=Math.abs(y-queenCar.y-(x-queenCar.x)*queenCar.slope);
      assert(error<.002,'501 centre '+[x,error]);car++;
    }
    const len=Math.hypot(c-a,d-b),nx=(b-d)/len,ny=(c-a)/len;
    for(const t of [-.7475,.7475]){
      const top=hit(x+t*nx,y+t*ny,z+.0025);
      assert(Math.abs(top-z)<.0033,'rail top '+[id,x,t,top,z]);
      maxHead=Math.max(maxHead,Math.abs(top-z));probes++;
    }
    if(kind!=='closed'){
      const cable=hit(x,y,h+.018);
      assert(Math.abs(cable-h)<.019,'contact '+[id,x,cable,h]);
      maxWire=Math.max(maxWire,Math.abs(cable-h));cables++;
    }
  }
}
assert(probes>=980&&cables>=460&&car>=8);
console.log({spans:spans.length,droppers:spans.reduce((s,q)=>s+q[2],0),probes,cables,car,maxHead,maxWire});
