// One offline world, one atlas, one light field and one mesh cell catalogue.
// Keep the authoring scene and its deterministic material/random state isolated.
import { Worker, parentPort, workerData } from 'node:worker_threads';
import { east, north } from '../src/simulation/spadina-origin.js';

if (workerData?.citySource) {
  const { prepare } = await import('./source.js');
  prepare('Chinatown');
  // This source worker is the only place where the Campus street meshes
  // accompany Chinatown. Standalone Chinatown retains its own skyline.
  const { scene } = await import('../src/engine/geometry/context.js');
  const { axisSkyline } = await import('../src/engine/renderer/axis-skyline.js');
  scene.campusContext = axisSkyline;
  const { generateCity } = await import('../src/world/chinatown/core/district.js');
  const { list } = await import('../src/simulation/chinatown/locations.js');
  const { streetAccess } = await import('./walkable.js');
  const mesh = generateCity(undefined,true);
  streetAccess(mesh, list);
  const { marketWallSlices } = await import('./roads/wall-slices.js');
  const marketWalls = marketWallSlices(mesh);
  const buffers = [];
  function pages({size,length,pages}) {
    for(const a of pages) buffers.push(a.buffer);
    return {size,length,pages};
  }
  const {boxes,lights,groups,placements,tiles,propModels}=mesh;
  parentPort.postMessage({marketWalls,boxes,lights,groups,placements,tiles,propModels,core:pages(mesh.core),
    prototypes:mesh.prototypes.map(pages)},buffers);
}
export function southSource() {
  return new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:{citySource:true},execArgv:[]});
    worker.once('message',resolve);
    worker.once('error',reject);
    worker.once('exit',code=>{if(code)reject(Error('Spadina geometry worker '+code))});
  });
}
export function joinCity(mesh, south, firstMarket) {
  const layers=south.tiles.map((name,i)=>{
    if(!i)return 0;
    if(!mesh.tiles.includes(name)) mesh.tiles.push(name);
    return mesh.tiles.indexOf(name);
  });
  function register(batch,world) {
    const {size,length,pages}=batch;
    const words=batch.words=pages.map(p=>new Uint32Array(p.buffer,p.byteOffset,p.length));
    for(let j=0;j<pages.length;j++){
      const a=pages[j], w=words[j];
      const end=Math.min(size,length-j*size)*12;
      for(let k=0;k<end;k+=12){
        a[k+9]=layers[a[k+9]];
        if(!world)continue;
        // Vehicles retain their body-local axes. Only their matrices move.
        if(w[k+11])w[k+11]+=firstMarket-1;
        else {a[k]+=east;a[k+1]+=north;}
      }
    }
    return {raw:batch,length};
  }
  const raw=mesh.core.raw, first=raw.length;
  register(south.core,true);
  for (const [name,start] of south.groups) mesh.groups.push([name,start+first]);
  // Repack only the incoming pages, keeping all old pages in place. Copy
  // as words so NaN payloads in the packed colour slot remain intact.
  for (let j=0;j<south.core.pages.length;j++){
    const input=south.core.words[j];
    let offset=0;
    const end=Math.min(south.core.size,south.core.length-j*south.core.size);
    while(offset<end){
      const p=Math.floor(raw.length/raw.size), i=raw.length%raw.size, count=Math.min(raw.size-i,end-offset);
      if(!raw.pages[p]){
        raw.pages[p]=new Float32Array(raw.size*12);
        raw.words[p]=new Uint32Array(raw.pages[p].buffer);
      }
      raw.words[p].set(input.subarray(offset*12,(offset+count)*12),i*12);
      raw.length+=count;offset+=count;
    }
    south.core.pages[j]=south.core.words[j]=null;
  }
  const a=mesh.prototypes, b=south.prototypes.map(p=>register(p,false));
  const m=mesh.grove.high.length,n=south.propModels;
  mesh.cityModels=m+n;
  mesh.streetFar=b.length-2*n;
  mesh.prototypes=[...a.slice(0,m),...b.slice(0,n),...a.slice(m,2*m),...b.slice(n,2*n),...a.slice(2*m),...b.slice(2*n)];
  for(const row of south.placements) {
    row[0]+=east; row[1]+=north; row[7]+=m;
    mesh.placements.push(row);
  }
  for(const {left,right,bottom,top} of south.boxes)
    mesh.boxes.push({left:left+east,right:right+east,bottom:bottom+north,top:top+north});
  for(const l of south.lights){
    l.bulb.x+=east; l.bulb.y+=north;
    mesh.lights.push(l);
  }
}
