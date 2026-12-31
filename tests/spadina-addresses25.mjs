// City OAR structure entrance coordinates in the Campus frame. OAR points
// are often metres inside a parcel. Only compare their along-wall station.
// The 71/73 Land pair is deliberately excluded from metric assertions.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {sites} from '../src/world/campus/spadina-link/survey.js';
import {backWall} from '../src/world/campus/spadina-link/blocks.js';
import {linkEntries} from '../src/world/campus/spadina-link/plan.js';
import {load} from './access-audit.mjs';

for(const page of ['Campus/materials.txt','Campus/pbr/layers.tsv'])supply(page,readFileSync('assets/'+page));
beginDistrict();
const {pass}=load('Campus');
const samples=[
  [140110,1,'Kensington Ave',[['77',9.4489,-724.1724],['75',8.7311,-732.6912]]],
  [140110,3,'Kensington Ave',[['73'],['71']]],
  [140515,1,'Baldwin St',[['146',102.7044,-702.6778],['144',106.8152,-702.7673],['138',111.2271,-702.8279]]],
  [140653,0,'Kensington Ave',[['69',5.4678,-755.789],['67',5.3857,-759.8274],['65',5.3638,-764.1958],
    ['63',5.2807,-768.234],['61',7.5555,-770.0399],['61 1/2',5.3244,-771.8403]]]
];
let worst=0, tested=0, anchors=0;
for(const [id,i,street,points] of samples){
  const [h,r]=sites[id], [x,y]=r[i], [u,v]=r[i+1], w=Math.hypot(u-x,v-y);
  const a=(u-x)/w,b=(v-y)/w, station=(X,Y)=>(X-x)*a+(Y-y)*b;
  const start=scene.v.length;
  backWall(id,r,i,w,h);
  const end=scene.v.length;
  const plates=[];
  for(let k=start;k<end;k+=3){
    const [p,q,t]=[0,1,2].map(n=>scene.v.at(k+n).p);
    const normal=q.sub(p).cross(t.sub(p));
    assert(normal.len()>1e-9,'Invalid face at '+id+'/'+i+' #'+(k-start)/3);
    for(const e of [p,q,t])if(Math.abs(e.y-.204)<.0001 && Math.abs(e.z-2.675)<.001)plates.push(e.x);
  }
  let last=-1;
  for(const [no,X,Y] of points){
    const label=no+' '+street;
    const entries=linkEntries.filter(e=>e.id===id&&e.no===no&&e.store===label);
    assert.equal(entries.length,1,label);
    const e=entries[0], d=station(e.x,e.y);
    assert(d>last+1&&d<w,label+' in sequence');
    last=d;
    if(X!==undefined){
      const diff=Math.abs(d-station(X,Y));
      assert(diff<.02,label+' longitudinal error '+diff);
      worst=Math.max(worst,diff);
      tested++;
    }
    for(const s of [-1,1])assert(plates.some(p=>Math.abs(p-d-s*.263)<.001),label+' plate '+s);
    assert(pass(e.x,e.y),label+' approach blocked');
    assert(!pass(e.x-b*1.25,e.y+a*1.25),label+' missing wall');
    anchors++;
  }
  console.log(id,i,(end-start)/3,'triangles');
}
console.log(anchors,'entries, plates and walls,',tested,'structure entrance projections, max error',worst.toFixed(4),'m');
