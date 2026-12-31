// Run from a freshly built tree. The CSV is optional and contains parts,
// not counts of buildings. Coordinates are in Campus metres.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { filterBuried } from '../tools/region-buried.js';
import { Airspace } from '../src/simulation/flight.js';
import { silhouette } from '../src/engine/renderer/distance.js';
import { buildingMesh, buildings, retireHorizon } from '../src/engine/renderer/horizon-cells.js';
import { SunCache } from '../src/engine/renderer/cascades.js';
import { DirectionalLight, Vector3, Group } from 'three/webgpu';
import { heightMap, outlinePacket, resolveSkyline, ringKey } from '../tools/skyline-ownership.js';
import { blocksFor, makeSkyData, outlineData, indexedOutline, outlineBytes, localIndices, pagePositions, linear, supportsTint } from '../src/engine/renderer/horizon-data.js';
import { readPacket } from '../tools/read-packet.js';
import { Reader } from '../src/engine/streaming/packet.js';
import { selectProject } from '../src/world/campus/buildings/survey/buildings.js';
import { stewartSurface, doorAxis, landing, flightEdge, tread } from '../src/simulation/campus/college-south.js';

const read = f => readFileSync(f, 'utf8');
const city = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
assert.equal(city.npcEnabled, false);
const packet = outlinePacket(), audit = [], src = JSON.parse(read('assets/skyline.json'));
const original = src.Campus.rows.length;
const sky = resolveSkyline(structuredClone(src), packet, r => audit.push(r));
const byId = new Map(audit.map(r=>[r.id,r]));
assert.equal(audit.length, original);
assert.equal(byId.size, original);
assert.equal(sky.Campus.rows.length, audit.filter(r=>r.owner==='regional').length);
assert.equal(ringKey([1,0,0,0,0,1,0,1,1]),ringKey([2,0,0,1,0,0,0,1,1,1,0]));
for(const {rows} of [sky.Campus,sky.Chinatown])assert.equal(new Set(rows.map(ringKey)).size,rows.length);
for(const [a,b] of [[106686,106698],[101124,101128],[171520,171521]]){
  const pair=[byId.get(a),byId.get(b)].sort((x,y)=>x.z-y.z);
  assert.equal(pair.filter(r=>r.owner==='regional').length,1);
  assert.equal(pair.find(r=>r.owner==='regional').z,pair[1].z);
}
const gallery=byId.get(141372);
assert(gallery.owner==='reserved'&&gallery.peak>55&&gallery.peak<74&&gallery.covered>0);
assert(!sky.Campus.rows.some(r=>r[0]===141372),'50 Stephanie doorway covered by regional block');
const csv = process.env.UTSG_CSV;
if (csv) {
  const keys=Object.keys(audit[0]);
  writeFileSync(csv, [keys.join(','), ...audit.map(r=>keys.map(k=>typeof r[k]==='number' ? +r[k].toFixed(3) : r[k]).join(','))].join('\n')+'\n');
}
// Check the full outline of every remaining regional solid, including
// the north approaches, west side streets and College Street returns.
// Looking at the centroid alone would allow projecting wings to escape.
for (const [id,,, ...ring] of sky.Campus.rows) {
  let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity;
  for(let j=0;j<ring.length;j+=2){
    l=Math.min(l,ring[j]); r=Math.max(r,ring[j]);
    b=Math.min(b,ring[j+1]); t=Math.max(t,ring[j+1]);
  }
  assert(l>14100||r< -1600||b>6730||t< -4600,'regional footprint in campus bounds '+id);
}
for (const [id,low,high] of [[138586,15,25],[138922,10,25],[138639,19,31],[138700,18,25],[138779,48,72]]) {
  const r = byId.get(id);
  assert(r && r.owner!=='regional' && r.peak>=low && r.peak<=high, JSON.stringify(r));
}
// 95 Walton is now local. Its entire real roof and the separate mechanical
// wing must be present, including the unusually high steam-plant chimney.
for (const [id,min,max] of [[141790,132,135],[141928,18,22]]) {
  const p=byId.get(id);
  assert(p && p.owner==='roof' && p.covered===p.total && p.total>0 && p.peak>min && p.peak<max,
         'Walton Street '+JSON.stringify(p));
}
// Control south of the Queen St frontages. A blanket OID filter loses it.
assert.equal(byId.get(354380).owner,'regional');
assert.equal(byId.get(354380).z,115.1);
for(const [inner,outer] of [[360716,360715],[359348,359351]]) {
  assert.equal(byId.get(inner).owner,'duplicate');
  assert.equal(byId.get(outer).owner,'regional');
  assert.equal(byId.get(inner).z,byId.get(outer).z);
}
assert.equal(byId.get(354698).owner,'buried');
assert.equal(byId.get(354700).owner,'regional');
// Four low shells are inset except for a rounding seam on a shared wall.
// Test both sides of the fingerprint and a roof-height reversal.
for(const [lower,upper] of [[362279,362285],[362275,362276],[354693,354700],[170600,170601]]){
  assert.equal(byId.get(lower).owner,'seam');
  assert.equal(byId.get(upper).owner,'regional');
  const chosen=[lower,upper].map(id=>src.Campus.rows.find(row=>row[0]===id));
  assert.equal(filterBuried(chosen,[{id:lower},{id:upper}]).length,1);
  for(const [which,field,change] of [[0,3,1],[1,3,1],[0,1,1000]]){
    const rows=chosen.map(row=>row.slice());
    rows[which][field]+=change;
    const audit=rows.map(([id])=>({id,owner:'regional'}));
    assert.equal(filterBuried(rows,audit).length,2);
    assert.equal(audit[0].owner,'regional');
  }
}
// Previously independent spires, balconies, garage strips and inset
// plant rooms should all have a local roof, including at an oblique edge.
for (const id of [141814,141816,141817,141818,141819,141820,141821,141822,141823,
  141825,141826,141827,141828,141830,141831,142044,142045,142046,142047,142048,
  142079,142080,142081,142082,142083,142084,142085,142086,142087,142088,142089,
  142090,142091,142092,142093,142094,142322,142323,142324,142325,142326,142328,142330,142389]){
  const r=byId.get(id);
  assert(r && r.owner!=='regional' && r.covered>0, JSON.stringify(r));
}
for (const id of [141797,141800,141810,141848,141865,142403,142404,142406,142407]) {
  const r=byId.get(id);
  assert(r && r.owner!=='regional' && r.covered/r.total>.8, JSON.stringify(r));
}
for (const [i,cap] of sky.Campus.caps.entries()) {
  const row=sky.Campus.rows[i];
  assert(cap.length && cap.length%3===0 && cap.every(j=>j>=0 && j*2+4<row.length), 'city cap '+row[0]);
}
const model=makeSkyData('Campus',sky);
assert(model.ids.every(j=>3*j<model.positions.length));
// Check what the renderer submitted, not just the ownership table.
const assigned = new Set();
for (let k = 0; k < model.ids.length; k += 3) {
  const a = model.ids[k] * 3, b = model.ids[k + 1] * 3, c = model.ids[k + 2] * 3;
  const p = model.positions;
  if (p[a+2] !== p[b+2] || p[a+2] !== p[c+2]) continue;
  assigned.add([p[a],p[a+1],p[a+2],p[b],p[b+1],p[c],p[c+1]].join(','));
}
for (const [i,row] of sky.Campus.rows.entries()) {
  const cap = sky.Campus.caps[i];
  const z = (row[1]+row[2]-sky.Campus.ground)*.1;
  for (let k = 0; k < cap.length; k += 3) {
    const a = 3+cap[k]*2, b = 3+cap[k+1]*2, c = 3+cap[k+2]*2;
    const coords = [row[a]/10,row[a+1]/10,z,row[b]/10,row[b+1]/10,row[c]/10,row[c+1]/10];
    assert(assigned.delete(coords.map(Math.fround).join(',')), 'cap missing from render mesh '+row[0]);
  }
}
assert.equal(model.courses.length,model.paint.length);
assert.equal(model.paint.length,4*model.positions.length/3);

// A setback or light court cannot rely on a background solid. The
// compiled roof must still exist after removing the old survey instance.
for (const id of [141657,141764,141845,141852,141853,141811,141812,141813,
  142026,142027,142028,142029,142030,142032,142033,142034,142036,142038,142039,142041]) {
  const r=byId.get(id);
  assert(r && r.owner!=='regional' && r.covered/r.total>.98, JSON.stringify(r));
}
const height=heightMap(packet);
for(const [x,y,z0,z1] of [[861,-569,64.8,66],[1431,-470,27,40],[1443,-481,15,27],[-263,60,9,11]]) {
  const z=height(x,y);
  assert(z>=z0&&z<=z1,'missing or spurious roof '+[x,y,z]);
}
const raw=packet.buffer.slice(packet.byteOffset,packet.byteOffset+packet.length);
const {xyz,colour,normals}=outlineData(raw);
const compact=indexedOutline(raw);
const face=new Int16Array(raw);
for(let k=2;k<face.length;k+=11){
  const x=face[k+3]-face[k],y=face[k+4]-face[k+1],z=face[k+5]-face[k+2];
  const u=face[k+6]-face[k],v=face[k+7]-face[k+1],w=face[k+8]-face[k+2];
  if(x*v===y*u && x*w===z*u && y*w===z*v)throw Error('collapsed outline triangle '+k);
}
// Probe the middle storeys, without the ground barriers or regional
// backdrop. Previously the hood panels alone survived the export.
{
  const air=new Airspace({campus:true,w:{sim:{boxes:[]}},outline:compact},compact.xyz);
  const q=new Vector3();
  for(const [x,y,z,dx,dy] of [
    [1253,182,6.1,0,1],[1253,182,9.3,0,1],[742.153,-353.31,13.4,0,1],
    [1150.636,555.79,14.4,0,1],[1129.464,-44.528,20.4,0,1],[187.333,548.867,10.4,1,0]
  ]) {
    let hit=false;
    for(let j=-20;j<=20&&!hit;j++)hit=air.obstruction(q.set(x+dx*j/10,y+dy*j/10,z))==='obstacle';
    assert(hit,'uncovered wall '+[x,y,z]);
  }
  for(const [x,y,z] of [[763.25,-105.75,12.21],[761.25,-110.75,12.76],[748.75,-296.25,22.02],
    [541.75,-11.75,11.36],[552.25,323.25,9.74],[430.25,285.75,61.79]]){
    assert.equal(air.obstruction(q.set(x,y,z)), 'obstacle', 'roof '+[x,y,z]);
  }
  for(const [y,dy] of [[77,1],[143,-1]]) for(const z of [9.3,10.1]) {
    for(let x=1154;x<1200;x+=.5){
      let hit=false;
      for(let j=0;j<=70&&!hit;j++)
        hit=air.obstruction(q.set(x,y+dy*j*.2,z))==='obstacle';
      assert(hit,'Kelly elevation '+[x,y,z]);
    }
  }
}
// Count the actual GPU pages used for both display and cascaded shadows.
// Ensure the 16-bit subarrays start at the right vertex in every attribute.
// The full CPU shape must never be rebound to local normalized positions.
const group=new Group(),source=silhouette(compact);
assert(supportsTint(compact.blocks));
assert.equal(source.attributes.position.array,compact.xyz);
assert.equal(source.attributes.position.itemSize,3);
assert.equal(pagePositions(new Float32Array(),{base:0,limit:0,box:{
  min:{x:0,y:0,z:0},max:{x:1638.4,y:0,z:0}
}}),null);
buildings(group,source,null,compact.blocks);
assert.equal(group.children.length,compact.blocks.pages.length);
group.updateMatrixWorld(true);
// Exercise first entry with both references undefined, a quality change
// and two district swaps. Real terrain and moving objects use other layers.
{
  const view={sun:new DirectionalLight(),sunVector:{value:new Vector3(1,-.5,1).normalize()},
    renderer:{backend:{device:{limits:{maxTextureDimension2D:4096}}}},
    gpu:true,scene:new Group(),city:{outline:compact},frame:0,quality:1};
  const cache=new SunCache(view);
  const district={zone:'Campus',background:{blocks:group.children.map(t=>t.geometry)}};
  cache.update(view,district,459,-266,2);
  const caster=district.background.caster;
  assert(caster && caster.parent===view.scene,'first district must cast distant shadows');
  caster.updateMatrixWorld(true);
  assert.equal(caster.children.length,group.children.length);
  for(const [i,tile] of caster.children.entries()){
    assert(tile.castShadow && tile.layers.isEnabled(4));
    assert.equal(tile.geometry,group.children[i].geometry);
    assert(tile.matrixWorld.equals(group.children[i].matrixWorld));
  }
  view.frame++;view.quality=2;
  cache.update(view,district,458,-267,28);
  assert.equal(cache.proxy,caster);
  assert.equal(view.scene.children.length,1);
  const other={zone:'Chinatown',background:{blocks:district.background.blocks.slice(0,2)}};
  view.frame++;
  cache.update(view,other,400,200,1.72);
  assert.equal(caster.parent,null);
  assert.equal(view.scene.children.length,1);
  assert.equal(cache.proxy.children.length,2);
  view.frame++;
  cache.update(view,district,457,-268,2);
  assert.equal(view.scene.children.length,1);
  assert.equal(view.scene.children[0],caster);
  // Replace the district under a live view without changing its name.
  // A shadow-only stand-in borrows the same pages and owns no geometry.
  const reloaded={zone:'Campus',background:{blocks:district.background.blocks.slice(0,4)}};
  view.frame++;
  assert(cache.update(view,reloaded,457,-268,2));
  const previous=reloaded.background.caster;
  assert.equal(previous.children.length,4);
  assert.equal(caster.parent,null);
  reloaded.background.group=new Group();
  retireHorizon(reloaded.background);
  assert.equal(previous.parent,null);
  assert.equal(previous.children.length,0);
  assert.equal(view.scene.children.length,0);
  view.frame++;
  assert(cache.update(view,district,457,-268,2));
  assert.equal(view.scene.children[0],caster);
  view.city.outline=null;
  view.frame++;
  cache.update(view,district,457,-268,2);
  assert.equal(caster.parent,null);
  assert.equal(view.scene.children.length,0);
}
const point=new Vector3(), reference=new Vector3();
let end=0,limit=0,bytes=0,draw=0;
for(const page of compact.blocks.pages){
  assert.equal(page.first,end);
  assert.equal(page.base,limit);
  const tile=group.children[draw++],geo=tile.geometry;
  const caster=buildingMesh(geo,null);
  caster.updateMatrixWorld(true);
  assert.equal(caster.geometry,geo);
  assert(caster.matrixWorld.equals(tile.matrixWorld));
  assert(tile.scale.x===tile.scale.y&&tile.scale.z===tile.scale.x&&tile.scale.x>0);
  const position=geo.attributes.position;
  assert(position.array instanceof Uint16Array&&position.itemSize===4&&position.normalized);
  const worldBox=geo.boundingBox.clone().applyMatrix4(tile.matrixWorld);
  const sphere=geo.boundingSphere.clone().applyMatrix4(caster.matrixWorld);
  for(let j=0;j<position.count;j++){
    point.fromBufferAttribute(position,j).applyMatrix4(tile.matrixWorld);
    reference.fromArray(compact.xyz,3*(page.base+j));
    if(!sphere.containsPoint(reference)||!worldBox.containsPoint(reference))
      throw Error('page or shadow culling misses vertex '+(page.base+j));
    const tint=Math.round(Math.fround(position.getW(j))*65535);
    const c=compact.colour, k=4*(page.base+j);
    if(linear[(tint>>10)&31]!==c[k]||linear[(tint>>5)&31]!==c[k+1]||
       linear[tint&31]!==c[k+2]||(tint>>15)*255!==c[k+3])throw Error('packed tint '+(page.base+j));
    // Preserve every 25 mm tick. Exact float32 round-trip also catches
    // transforms that restore the right lattice with a small constant bias.
    for(let axis=0;axis<3;axis++){
      const world=point.getComponent(axis),cpu=reference.getComponent(axis);
      if(Math.fround(Math.round(world*40)/40)!==cpu||Math.abs(world-cpu)>.00025)
        throw Error('packed position '+(page.base+j)+' axis '+axis);
    }
  }
  const ids=geo.index.array;
  assert.deepEqual(ids,localIndices(compact.blocks,page));
  assert.equal(geo.drawRange.start,0);
  assert.equal(geo.drawRange.count,Infinity);
  for(const [name,a] of Object.entries(source.attributes)){
    const attr=geo.getAttribute(name);
    if(name==='tone'){assert.equal(attr,undefined,'tone must not be uploaded twice');continue;}
    assert.equal(attr.count,page.limit-page.base);
    if(name!=='position'){
      assert.equal(attr.array.buffer,a.array.buffer);
      assert.equal(attr.array.byteOffset,a.array.byteOffset+page.base*a.itemSize*a.array.BYTES_PER_ELEMENT);
      assert.equal(attr.itemSize,a.itemSize);
      assert.equal(attr.normalized,a.normalized);
    }
    bytes+=attr.array.byteLength;
  }
  assert(ids instanceof Uint16Array);
  for(let i=0;i<ids.length;i++){
    if(ids[i]===65535||ids[i]+page.base!==compact.blocks.indices[end+i])throw Error('display page '+(end+i));
  }
  end=page.end;
  limit=page.limit;
  bytes+=4*Math.ceil(ids.byteLength/4);
}
assert.equal(end,compact.blocks.indices.length);
assert.equal(limit,compact.xyz.length/3);
const gpuBytes=outlineBytes(compact);
assert.equal(gpuBytes,bytes);
retireHorizon({group,outline:{geometry:source}});
assert.equal(group.children.length,0);
assert(gpuBytes<=1_460_000*3*24, 'exceeds previous display and shadow buffer budget');
const equal4=(a,i,b,j)=>a[4*i]===b[4*j]&&a[4*i+1]===b[4*j+1]&&a[4*i+2]===b[4*j+2]&&a[4*i+3]===b[4*j+3];
const {indices,bins}=blocksFor(xyz);
assert.deepEqual(compact.blocks.bins,bins);
for(let k=0;k<indices.length;k++){
  const i=indices[k],j=compact.blocks.indices[k];
  if(xyz[3*i]!==compact.xyz[3*j]||xyz[3*i+1]!==compact.xyz[3*j+1]||xyz[3*i+2]!==compact.xyz[3*j+2]||
    !equal4(colour,i,compact.colour,j)||!equal4(normals,i,compact.normals,j))throw Error('remapped corner '+k);
}
const seen=new Uint8Array(xyz.length/9);
for (const {box:{min,max},start,count} of bins) {
  for(let i=start;i<start+count;i+=3) {
    const j=indices[i];
    if(j%3 || seen[j/3]++ || indices[i+1]!==j+1 || indices[i+2]!==j+2)throw Error('double or broken outline face '+j);
    for(let k=j*3;k<j*3+9;k+=3) {
      if(xyz[k]<min.x||xyz[k]>max.x||xyz[k+1]<min.y||xyz[k+1]>max.y||xyz[k+2]<min.z||xyz[k+2]>max.z)
        throw Error('outline culling box misses vertex '+k);
    }
  }
}
assert(seen.every(v=>v===1));
const rows=JSON.parse(read('assets/Campus/survey/facades.json'));
for(const [id,match] of [[138639,/Galbraith/],[138645,/Pratt/],[138700,/Medical/],[141207,/McCaul/]]) {
  assert(rows.some(r=>r[8]===id&&match.test(selectProject(r)?.[0])),'survey '+id);
}
for(const sign of [-1,1]){
  let z=.16;
  for(let j=13;j>=0;j--) {
    const h=stewartSurface(doorAxis+sign*(flightEdge+(j-.5)*tread),-412.3);
    assert(h>=z-.001 && h-z<.18); z=h;
  }
  assert.equal(z,landing);
}
assert.equal(stewartSurface(doorAxis,-411.25),-1);

const result={
  owners:Object.fromEntries(Object.entries(Object.groupBy(audit,r=>r.owner)).map(([k,v])=>[k,v.length])),
  original, gpuBytes, drawPages:draw, displayVertices:compact.xyz.length/3, farTriangles:seen.length, bins:bins.length, cells:city.cells.length,
  vertices:0, crossBoundary:0, overhang:0
};
assert.equal(city.cells.length,city.cellBounds.length);
assert.equal(new Set(city.cells.map(x=>x.join('_'))).size,city.cells.length);
for(const [i,[a,b]] of city.cells.entries()){
  const key=a+'_'+b;
  const bytes=readPacket(Buffer.from(read('data/Campus/'+key+'.js').split('"')[1],'base64'));
  const input=new Reader(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
  const [l,d,r,t]=city.cellBounds[i];
  let overhang=0;
  for(let j=0,n=input.number();j<n;j++){
    const tag=input.number();
    input.number();
    const count=input.number(),len=input.number(),p=input.array(Float32Array,count*3);
    result.vertices+=count;
    for(let m=0;m<p.length;m+=3) {
      const x=p[m],y=p[m+1];
      if(!(x>=l-.001&&x<=r+.001&&y>=d-.001&&y<=t+.001))throw Error('cell extent '+key+' vertex '+m+' '+x+','+y);
      overhang=Math.max(overhang,a*city.width-x,x-(a+1)*city.width,b*city.width-y,y-(b+1)*city.width);
    }
    input.array(Uint32Array,count*(tag===city.firstWalker?4:3)+len);
  }
  input.check();
  result.crossBoundary+=Number(overhang>.01);
  result.overhang=Math.max(overhang,result.overhang);
}
assert(result.overhang>26);
console.log(JSON.stringify(result,null,2));
