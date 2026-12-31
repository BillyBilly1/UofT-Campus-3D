// Standalone build-time smoke test. Run with node, without a WebGL context.
import assert from 'node:assert/strict';
import { scene } from '../../../engine/geometry/context.js';
import { northRoads, asphalt } from '../../../simulation/spadina.js';
import { annexEdges, edgeTrees } from './edges.js';
import { edgeLots, edgeRings, madison47Garage } from './edge-plan.js';
import { parcels, audley, lowther175Ring, northRings } from './plan.js';
import { doorPaths } from './walks.js';

// The original Annex envelope ends at x 290. The seven measured Huron
// parcels straddle that limit. Their plot checks are *local* to the
// parcel, including the path from the front door to the west sidewalk.
// Coordinate limits in metres. Data: City of Toronto 3D Massing OIDs
// below and public trail centrelines 30128903/904/906/907/909.
const huron = new Map([
  [357305, [287,1103.28,314.6,1113.71]],
  [357002, [270.77,1114.6,314.6,1133.54]],
  [357041, [285.34,1134.51,314.6,1148.39]],
  [357157, [278, 808, 313, 825.25]],
  [356978, [278, 821.5, 313, 844.1]],
  [357233, [277.5, 844, 313, 857.65]],
  [357031, [284.7, 857.65, 313, 890]],
]);
const park=[323.1,837,390.5,890.5];
function inside([l,b,r,t],x,y){
  return x>=l && x<=r && y>=b && y<=t;
}
// Keep the original park and its four negative probes. The contiguous
// grass extension ends before St George. Evaluate the final path and
// street separately from both Huron's carriageway and the play equipment.
function extension(id,x,y,z){
  // Narrow gravel widening shared with 97 Kendal. Keep all other
  // geometry south of 1460 and the raised edge out of the 97 footprint.
  if(id===357788&&x>=-64.508&&x<=-56.274&&y>=1460&&y<=1460.943&&z<=.1671)return 'Annex';
  if(id!==357031)return '';
  if(x>390.5&&x<=396.5&&y>=837&&y<=890.5&&z<=.176)return 'Huron park';
  const centre=x<383.7916?894.0594+(383.7916-x)*.6311/64.9652:894.0594-(x-383.7916)*.0742/74.6182;
  if(z<=.2511&&x>=324.975&&x<=453.12001&&Math.abs(y-centre)<5.404)return 'Huron park';
  if(z<=.1161&&x>=324.975&&x<=453.12001&&y>centre+5.358&&y<=926.24002)return 'Huron park';
  if(z<=.1181&&x>=396.36&&x<=453.12001&&y>=850.17998&&y<=890.5)return 'Huron park';
  return '';
}
function district(id,x,y){
  const plot=huron.get(id);
  if(!plot)return x>=-120&&x<=290&&y>768&&y<1460?'Annex':'';
  if(inside(plot,x,y))return 'Huron west';
  // Only 131 Lowther owns the park mesh, beyond the opposite curb.
  return id===357031&&inside(park,x,y)?'Huron park':'';
}
const delta=.0001;
let negative=0;
for(const [id,extent] of [...huron,[357031,park],[357534,[-120,768,290,1460]]]){
  const [l,b,r,t]=extent,x=(l+r)/2,y=(b+t)/2;
  assert(district(id,x,y));
  for(const [u,v] of [[l-delta,y],[r+delta,y],[x,b-delta],[x,t+delta]]){
    assert(!district(id,u,v),'out-of-parcel control accepted '+[id,u,v]);
    negative++;
  }
}
assert(!district(357031,318.494,854.622)); // roadway
assert(!district(357233,326.846,846.623)); // park belongs to another parcel
assert(!district(357534,304.521,828.175)); // ordinary Annex cannot spill into Huron
negative+=3;
assert(!extension(357788,-56.271,1460.6,.167));
assert(!extension(357788,-60,1460.6,.168));
assert(!extension(357788,-60,1460.944,.167));
assert(!extension(357763,-60,1460.6,.167));
let parkVertices=0;
const west=new Set();

scene.currentCity = { lights: [] };
annexEdges();
const grove = { placements: [] };
edgeTrees(grove);
const occupied = new Set(parcels.map((row) => row[0]));
// 47 Madison's garage is an accessory on the same parcel. One labelled
// mesh owns both independently colliding rings.
assert.equal(scene.groups.length, edgeLots.length);
assert.equal(edgeRings.length, edgeLots.length+1);
assert.equal(edgeRings.at(-1),madison47Garage);
const {annexWall}=await import('../../../simulation/campus/annex.js');
assert(annexWall(239,931));assert(!annexWall(235,931));
assert.equal(scene.groups.filter(([name])=>name.includes('359853')).length,1);
for (const [i, [id, h, name, , p]] of edgeLots.entries()) {
  assert(!occupied.has(id), name + ' repeated');
  occupied.add(id);
  assert(p.length >= 3 && p === edgeRings[i]);
  const [label, start] = scene.groups[i],
    end = scene.groups[i + 1]?.[1] ?? scene.v.length;
  assert(label.includes(name) && end - start >= 60);
  let roof = 0,
    audleyRoof = 0;
  for (let j = start; j < end; j++) {
    const { p, n, u, v } = scene.v.at(j);
    assert(Number.isFinite(p.x + p.y + p.z + n.x + n.y + n.z + u + v), label);
    const zone=district(id,p.x,p.y)||extension(id,p.x,p.y,p.z);
    assert(p.z>=-.03 && zone,label+' outside parcel bounds '+[p.x,p.y,p.z]);
    if(zone==='Huron west')west.add(id);
    if(zone==='Huron park')parkVertices++;
    if(huron.has(id)&&(j-start)%3){
      const first=scene.v.at(j-(j-start)%3).p;
      assert.equal(zone,district(id,first.x,first.y)||extension(id,first.x,first.y,first.z),label+' spans the Huron roadway');
    }
    if (p.z < 2.22) assert(!asphalt(northRoads, p.x, p.y), label + ' enters road at ' + [p.x, p.y]);
    if (id === 357506 && p.x < -83) audleyRoof = Math.max(audleyRoof, p.z);
    else roof = Math.max(roof, p.z);
  }
  assert(roof >= h - 1.12, label + ' missing upper storey');
  if (id === 359953) {
    assert(northRings.includes(lowther175Ring));
    assert.equal(doorPaths.filter(({ id }) => id === 357880).length, 1);
    assert(!occupied.has(357880));
    occupied.add(357880);
  }
  if (id === 357506) {
    assert(audleyRoof >= 10.05 && northRings.includes(audley), '68 Kendal missing');
    assert.equal(doorPaths.filter(({ id }) => id === 357501).length, 1);
    assert(!occupied.has(357501));
    occupied.add(357501);
  }
}
assert.equal(west.size,huron.size);
assert(parkVertices>0,'missing Huron playground');
for (const { origin: p } of grove.placements) assert(!asphalt(northRoads, p.x, p.y));
console.log({
  parcels: edgeLots.length + 2,
  huronPlots:west.size,parkVertices,negative,
  triangles: scene.v.length / 3,
  steps: scene.obstacles.length,
  trees: grove.placements.length,
});

// D47 placed the last four playground trees and two path ends east
// of the last x=378 terrain tile. Check the actual upward surfaces,
// including the strip seen behind the web at focus47-M182-6.
const {playgroundTrees,huronPlayground}=await import('./huron-playground.js');
const {paving}=await import('../../spadina/paving.js');
const at=scene.v.length;
huronPlayground();
const floor=scene.v.length;
paving([],true);
const turf=[],web=new Set();
let pathSites=0,rootSites=0,lowerSites=0;
for(let i=at;i<scene.v.length;i+=3){
  const {p,n,rgb,gloss}=scene.v.at(i);
  const q=scene.v.at(i+1).p,r=scene.v.at(i+2).p;
  if(n.z>.999 && Math.abs(gloss-.0217)<1e-5 && (i<floor || Math.max(p.x,q.x,r.x)>=378))
    turf.push([p,q,r]);
  if(i<floor){
    assert(Math.abs(gloss-.0215)>1e-5,'brick courses on playground equipment');
    if(rgb===0xb94e35||rgb===0xce5a38)web.add(rgb);
  }
}
function supported(x,y,height){
  return turf.some(t=>Math.abs(t[0].z-height)<1e-5&&t.every((p,j)=>{
    const q=t[(j+1)%3];
    return (q.x-p.x)*(y-p.y)-(q.y-p.y)*(x-p.x)>=-1e-6;
  }));
}
assert.equal(web.size,2);
for(const [x,y] of playgroundTrees){
  for(const a of [-.343,.343])for(const b of [-.314,.313]){
    assert(supported(x+a,y+b,.142),'floating tree well '+[x,y]);rootSites++;
  }
}
for(let i=at;i<floor;i++){
  const {p}=scene.v.at(i);
  if(p.x>376&&p.z>.168&&p.z<.179){
    assert(supported(p.x,p.y,.142),'floating east path '+[p.x,p.y]);pathSites++;
  }
}
for(let x=377.8;x<463;x+=.37)for(let y=850.02;y<994;y+=.61){
  assert(supported(x,y,-.009),'eastern base missing beneath '+[x,y]);lowerSites++;
}
assert(pathSites>20);
assert(supported(391,870,.142));
assert(!supported(396.361,870,.142));
assert(!supported(391,870,.143));
for (const [x,y,h] of [[453.1201,894,.154],[396.5001,838,.142],[405,850.179,.118],[405,926.241,.116],[391,870,.177],[396,894,.252]])
  assert(!extension(357031,x,y,h));
assert(!extension(357233,395,870,.142));
assert(!supported(371,846,.16));
console.log({rootSites,pathSites,lowerSites,cableFinishes:web.size});
