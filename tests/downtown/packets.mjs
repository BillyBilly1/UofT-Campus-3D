// Run after node tools/build.js. Check the original colour lookup and both
// complete light volumes, including unlit voxels and every border sample.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { compactLightGrid, checkLightGrid, probeBytes } from '../../src/engine/geometry/light-pages.js';
import { gridWords, samples, levels } from '../../src/engine/geometry/light-grid.js';
import { readLightField } from '../../src/engine/renderer/lanterns.js';
import { linear, packTint, pagePositions, supportsTint, indexedOutline, outlineBytes } from '../../src/engine/renderer/horizon-data.js';
function packet(path) {
  const g=gunzipSync(Buffer.from(readFileSync(path,'ascii').split('"')[1],'base64'));
  return g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength);
}
const synthetic=(n,kind)=>{
  const count=n*n-1, side=n*samples;
  const size=side*side*levels;
  const start=gridWords+n*n, raw=new Uint32Array(start+2*size);
  raw.set([-10,11,n,n,side,levels,n,count]);
  for(let j=0;j<size;j++){
    if(kind==='zero'||kind==='holes'&&j%29!==4&&j!==size-1&&j%32!==31)continue;
    raw[start+j]=j%2?0:((j*7919)&0xffffff);
    raw[start+size+j]=j%2?0x8a003301|(j<<8):0;
  }
  return new Uint8Array(raw.buffer);
};
function compare(old) {
  const header=checkLightGrid(old);
  const raw=probeBytes(old,header);
  const atlas=new Uint8Array(header.start*4 + raw.length);
  atlas.set(new Uint8Array(old,0,header.start*4));
  new Int32Array(atlas.buffer)[gridWords-1]=header.count;
  atlas.set(raw,header.start*4);
  const sparse=compactLightGrid(atlas);
  const unpacked=readLightField(sparse.buffer);
  const grid=checkLightGrid(sparse.buffer);
  const reconstructed=unpacked.bricks.image.data;
  assert.equal(grid.start,header.start);
  assert.equal(grid.count,header.count);
  assert.equal(Buffer.compare(raw,reconstructed),0);
  assert.equal(Buffer.compare(new Uint8Array(old,gridWords*4,(header.start-gridWords)*4),unpacked.index.image.data),0);
  assert.throws(()=>readLightField(sparse.buffer.slice(0,-1)));
  assert.throws(()=>readLightField(sparse.buffer.slice(0,-4)));
  if(grid.sparse){
    const data=new Uint32Array(sparse.buffer);
    data[grid.start]^=1;
    assert.throws(()=>readLightField(sparse.buffer));
    data[grid.start]^=1;
  }
  unpacked.dispose();
  return {raw:atlas.byteLength,packed:sparse.byteLength,side:header.side};
}
for (const n of [2,3,7])for(const state of ['zero','holes','solid'])compare(synthetic(n,state).buffer);
const c=new Uint8Array(4);
for(let j=0;j<65536;j++){
  c.set([linear[(j>>10)&31],linear[(j>>5)&31],linear[j&31],(j>>15)*255]);
  const word=packTint(c,0);
  const tint=Math.floor(Math.fround(Math.fround(Math.fround(word/65535)*65535)+.5));
  assert.equal(tint,word);
  assert.equal(c[0],linear[(tint>>10)&31]);assert.equal(c[1],linear[(tint>>5)&31]);
  assert.equal(c[2],linear[tint&31]);assert.equal(c[3],(tint>>15)*255);
}
const wide={min:{x:0,y:0,z:0},max:{x:1720,y:0,z:0}};
assert(!supportsTint({pages:[{box:wide}]}));
assert.equal(pagePositions(new Float32Array(),{base:0,limit:0,box:wide},c),null);
if (!process.argv.includes('--small')) {
  for(const name of ['Campus','Chinatown']) {
    const root=resolve(process.env.TEST_CITY||'.','data',name);
    const budget=compare(packet(root+'/lighting.js'));
    assert(budget.packed<=256*1024*1024);
    const mesh=indexedOutline(packet(root+'/outline.js'));
    const estimated=outlineBytes(mesh),verts=mesh.xyz.length/3;
    let real=0;
    for(const page of mesh.blocks.pages){
      const {array:v,origin:q}=pagePositions(mesh.xyz,page,mesh.colour);
      real+=v.byteLength+4*(page.limit-page.base)+4*Math.ceil((page.end-page.first)/2);
      for(let j=0;j<v.length;j+=4){
        const i=page.base+j/4;
        for(let k=0;k<3;k++)if(Math.fround(q[k]+v[j+k]/40)!==mesh.xyz[i*3+k])throw Error('position '+i);
        const a=v[j+3],p=4*i,c=mesh.colour;
        if(c[p]!==linear[(a>>10)&31]||c[p+1]!==linear[(a>>5)&31]||
          c[p+2]!==linear[a&31]||c[p+3]!==255*(a>>15))throw Error('tone '+i);
      }
    }
    assert.equal(estimated,real);
    assert(estimated<=105120000);
    console.log(name,JSON.stringify({illumination:budget,vertices:verts,bytes:estimated,rgbaBytes:estimated+4*verts}));
  }
}
console.log('Light-field round trips, all 65,536 tint words and overflow handling passed.');
