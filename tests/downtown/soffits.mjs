// Read the indexed triangles shipped to the renderer. A light leak is
// possible even when the projected area and collision bounds look correct.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {campusTriangles,addRanges} from '../../tools/campus-triangles.js';
const read=path=>readFileSync(new URL('../../'+path,import.meta.url),'utf8');
const cat=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const ids=JSON.parse(read('docs/world.json'));
const groups=['Campus','Campus-market'].flatMap(k=>JSON.parse(read('.cache/'+k+'-groups.json')));
const probes=[
  // Exact failed near and distant R5 rays. Winding matters on the soffit.
  [2501,1270.9472,-700.582,5.311],
  [2501,1270.4171,-697.4828,5.311],
  [2444,1322.9424,-598.1619,4.342],
  [2696,723.082,-1281.7661,5.948],
  [261,674.4505,-702.55,8.2767],
  [2448,1182.8898,-826.8658,4.8441],
  [2913,550.9,-1549.31,1.9902],
  [2913,579.8516,-1557.7485,18.8306],
  // 72 Elm. First four sites were obscured by the old six-by-two bank.
  [2503,1263.8,-792.51,39.179],
  [2503,1263.8,-789.692,39.179],
  [2503,1263.8,-784.113,39.179],
  [2503,1266.21,-786.919,39.179],
  [2503,1266.45,-779.95,41.378],
  [2503,1266.45,-782.03,41.115],
  [2503,1266.45,-784,41.328],
  [2503,1266.51,-790.12,42.343],
  [2503,1266.4,-792.05,41.497],
  [2503,1263,-778.04,42.333],
  [2503,1269.97,-787.9,42.948]
];
const spans=new Map(),hits=probes.map(()=>[]);
for(const [i,g] of groups.entries()){
 const target=[];
 for(const [j,[mp,x,y]] of probes.entries()){
   if(!ids[i]?.name.includes('TO'+mp))continue;
   if(x<g.bounds[0]||y<g.bounds[1]||x>g.bounds[3]||y>g.bounds[4])continue;
   target.push(j);
 }
 if(target.length)addRanges(spans,g,target);
}
for(const {p,indices,runs} of campusTriangles(read,cat,spans)){
 for(const [target,a,b] of runs)for(let k=a;k<b;k+=3){
   const A=3*indices[k],B=3*indices[k+1],C=3*indices[k+2];
   const x=p[A],y=p[A+1],z=p[A+2],u=p[B]-x,v=p[B+1]-y,w=p[C]-x,t=p[C+1]-y;
   const d=u*t-v*w;
   if(Math.abs(d)<1e-8)continue;
   for(const j of target){
     const [mp,r,s]=probes[j];
     const l=((r-x)*t-(s-y)*w)/d,h=((s-y)*u-(r-x)*v)/d;
     if(l<0||h<0||l+h>1)continue;
     const H=z+l*(p[B+2]-z)+h*(p[C+2]-z);
     if(mp===2503?H>=38.2&&H<48.5:d<0&&H>1.82)hits[j].push(H);
   }
 }
}
const failures=[];
for(const [j,[mp,x,y,z]] of probes.entries()){
 const actual=(mp===2503?Math.max:Math.min)(...hits[j]);
 if(Math.abs(actual-z)>.012)failures.push({mp,x,y,z,actual});
}
console.log('packed vertical rays',probes.length,'mismatches',failures.length);
assert.deepEqual(failures,[]);

