// Exercise the actual court builders in an isolated scene. Keep the St
// Andrew vertices in the Campus frame. The south parcels are inspected
// both locally and after translation through the packed city origin.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {east,north} from '../src/simulation/spadina-origin.js';
import {southRoads,sectionAt} from '../src/simulation/spadina.js';
import {andrewParking} from '../src/world/spadina/st-andrew-yard.js';
import {paving} from '../src/world/spadina/paving.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {dundasApron} from '../src/world/chinatown/streets/dundas-apron.js';
import {cameron} from '../src/world/chinatown/spadina-south/cameron.js';
import {grounds} from '../src/world/chinatown/spadina-south/forecourts.js';
import {westCourtyards} from '../src/world/chinatown/spadina-south/vanauley-walk.js';
import {edgeLots} from '../src/world/chinatown/spadina-south/edge-plan.js';
import {huronReturn} from '../src/world/chinatown/spadina-south/huron-sullivan.js';
import {sullivanEast} from '../src/world/chinatown/spadina-south/sullivan-east.js';
import {section,v} from '../src/world/chinatown/spadina-south/kit.js';

prepare('Chinatown');
beginDistrict();
const huron = southRoads.find(r => r.name === 'Huron St');
const rows = [];
const side = (a,b,p) => (b[0]-a[0])*(p[1]-a[1]) - (b[1]-a[1])*(p[0]-a[0]);
function collect(label,build) {
  const first = scene.v.length;
  build();
  for (let i = first; i < scene.v.length; i += 3) {
    const a = scene.v.at(i);
    if (a.p.z < .12 || a.p.z > .15) continue;
    const q = [a.p,scene.v.at(i+1).p,scene.v.at(i+2).p];
    if (q.some(p => Math.abs(p.z-a.p.z) > .00001)) continue;
    const points = q.map(p => [p.x,p.y]);
    if (side(...points) > 1e-7) rows.push({label,points,z:Math.round(a.p.z*1000)});
  }
}
collect('17 St Andrew',andrewParking);
collect('Huron',() => paving([huron],false,true));
collect('Dundas',dundasApron);
collect('Sullivan',grounds);
collect('Vanauley',cameron);
collect('SQ2',westCourtyards);
for (const [id,edges] of [[141449,[3,5,7,9]],[141450,[5]],[141434,[0]],[141443,[0]]]) {
  const [,h,r] = edgeLots.find(lot => lot[0] === id);
  for (const k of edges) collect(id,() => section(v(...r[k]),v(...r[k+1]),w => {
    assert.ok((id >= 141449 ? sullivanEast : huronReturn)(id,k,w,h));
  }));
}

let count = 0;
function check(label,box,levels,probes) {
  const [l,b,r,t] = box;
  const near = rows.filter(({points:q,z}) => levels.includes(z) && q.some(p=>p[0]>=l) &&
    q.some(p=>p[0]<=r) && q.some(p=>p[1]>=b) && q.some(p=>p[1]<=t));
  assert.ok(near.length,label);
  for (const packed of label === 'St Andrew' ? [false] : [false,true]) {
    const x0 = packed ? east : 0, y0 = packed ? north : 0;
    const frames = near.map(({label,points})=>({label,points:points.map(([x,y]) =>
      [Math.fround(x+x0),Math.fround(y+y0)])}));
    for (const [x,y] of probes) {
      const p = [x+x0,y+y0];
      const cover = frames.filter(({points:q}) => q.every((a,i)=>side(a,q[(i+1)%3],p)>=-1e-10));
      if (cover.length !== 1) assert.fail(JSON.stringify({label,packed,x:p[0],y:p[1],owners:cover.map(r=>r.label)}));
      count++;
    }
  }
}
function grid(l,b,r,t,dx=.017,dy=.013) {
  const samples=[];
  for(let x=l+.00171;x<r;x+=dx)for(let y=b+.00153;y<t;y+=dy)samples.push([x,y]);
  return samples;
}
check('St Andrew',[36,-807,39,-803],[142],grid(37,-806.28,38.8,-803.12));
check('571 Dundas',[-239,-19,-223,-18],[130,143,145],grid(-238,-18.97,-224.11,-18.54));
check('Paul Lane',[-217,-299,-207,-297],[139],grid(-216.73,-298.03,-207,-297.20));
check('SQ2 entrance',[-215,-310,-210,-298],[139,141],
  grid(-214.57,-309.79,-210.83,-298.49,.039,.047));
for (const x of [124.93,131.01,136.59,138.35,145.84]) {
  check('44–52 Sullivan',[x-.8,-237,x+.8,-236],[126,138],grid(x-.61,-236.78,x+.61,-236.21,.013,.007));
}
for (const y of [-274.28,-203.86,-205.01]) {
  const samples = [];
  for(let q=y-.46;q<y+.46;q+=.0071) {
    const [x,w,walk] = sectionAt(huron,q);
    for (const d of [.001,.005,.08,.31,.77]) samples.push([x+w+walk+d,q]);
  }
  check('23, 29–31 Huron',[161,y-1,165,y+1],[145],samples);
}
console.log('Court and sidewalk coverage OK', {count});
