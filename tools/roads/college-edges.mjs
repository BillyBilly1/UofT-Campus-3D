// Extract only the older street and the skew sidewalk returns. The new
// courts are emitted later by trailsBuild, so this is independent of them.
import fs from 'node:fs';
import {scene} from '../../src/engine/geometry/context.js';
import {supply} from '../../src/engine/geometry/input.js';
import {college} from '../geo.js';
const previous=console.log;
console.log=(...args)=>console.error(...args);
college();
for(const key of ['type.mesh','autos.mesh','Campus/materials.txt','Campus/context.txt','Campus/pbr/layers.tsv']){
  supply(key,fs.readFileSync('assets/'+key));
}
supply('Campus/ground.dat',fs.readFileSync('.cache/survey/ground.dat'));
const {beginDistrict}=await import('../../src/world/campus/core/district.js');
const {southPavement}=await import('../../src/world/campus/streets/college.js');
beginDistrict();
southPavement();
const last=[];
const t=n=>Math.round(Math.fround(n)*1e4)/1e4;
for(let i=0;i<scene.v.length;i+=3){
 const a=scene.v[i].p,b=scene.v[i+1].p,c=scene.v[i+2].p;
 if(Math.max(a.x,b.x,c.x)<326||Math.min(a.x,b.x,c.x)>660||
    Math.max(a.y,b.y,c.y)<-456.1||Math.min(a.y,b.y,c.y)>-401||
    Math.min(a.z,b.z,c.z)<.005||Math.max(a.z,b.z,c.z)>.215)continue;
 if((b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y)<.000001)continue;
 last.push([a,b,c].map(p=>[t(p.x),t(p.y),t(p.z)]));
}
if(last.length<500)throw Error('Incomplete College sidewalk mesh');
previous(JSON.stringify(last));
