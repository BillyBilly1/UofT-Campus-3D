import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {yards} from '../src/world/chinatown/spadina-south/yards.js';
import {cecilExtension} from '../src/world/spadina/corridor-lots.js';
import {courtPanels} from '../src/world/spadina/court-boundaries.js';
import {surface} from '../src/simulation/chinatown/scene.js';
import {linkFloor} from '../src/simulation/spadina-corridor.js';
import {east,north} from '../src/simulation/spadina-origin.js';

prepare('Chinatown');
const mesh=beginDistrict();
mesh.joined=cecilExtension;
const first=scene.v.length;
yards();
const side=(a,b,p)=>(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x);
const faces=[];
for(let i=first;i<scene.v.length;i+=3){
  const q=[0,1,2].map(k=>scene.v.at(i+k).p);
  if(!q.some(p=>p.x>254.01 || p.x< -222.01 && p.x>=-224.01 && p.y>=-448)) continue;
  if(!q.every(p=>Math.abs(p.z-.118)<.00001))continue;
  assert(side(...q)>0,'inverted court face');
  faces.push(q);
}
function inside(x,y) {
  const p={x,y};
  return faces.some(([a,b,c])=>side(a,b,p)>=-1e-7&&side(b,c,p)>=-1e-7&&side(c,a,p)>=-1e-7);
}
let probes=0,cut=0;
for(const [l,b,r,t] of [
  [254,-679,259,-594.5],[254,-574,259,-535],
  [254,-478,259,-430.5],[254,-354.9,259,-75.1],
  [-224,-448,-222,-373.1],[-224,-225,-222,-92],
])for(let y=b+.132;y<t;y+=.34)for(let x=l+.086;x<r;x+=.32){
  const tri=[[x,y],[x+.005,y],[x,y+.005]];
  const open=courtPanels(tri,mesh.joined,east,north).length>0;
  assert.equal(inside(x,y),open,'bare or double-owned court '+[x,y]);
  if(!open){cut++;continue;}
  assert(Math.abs(surface(x,y)-.118)<.0001,'Chinatown grade '+[x,y,surface(x,y)]);
  assert(Math.abs(linkFloor(x+east,y+north)-.118)<.0001,'Campus grade '+[x,y]);
  probes++;
}
for(const [x,y] of [[255,-490],[255,-585],[256,-531],[258,-378],[-223,-290],[-223,-85]])
  assert(!inside(x,y),'overwrote another street or entrance '+[x,y]);
for(const [x,y] of [[3,-924],[7,-894],[7,-920]])
  assert(linkFloor(x,y)<.03,'east Kensington asphalt hidden under a virtual curb');
assert(probes>10000);
console.log('Spadina end parcels',{probes,cut,triangles:faces.length});
