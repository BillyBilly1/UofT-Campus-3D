import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {load} from './access-audit.mjs';
import {diameter} from '../src/world/campus/landscape/tree-sites.js';
const {pass,height}=load('Campus');
const raw=gunzipSync(Buffer.from(readFileSync('data/Campus/sites.js','utf8').split('"')[1],'base64'));
const skip=raw.readUInt32LE(0)*16+4;
const n=raw.readUInt32LE(skip);
const h=new Float32Array(raw.buffer,raw.byteOffset+skip+4,n*9);
const hits=[],fail=[];
for(let i=0;i<n*9;i+=9){
 const [x,y,z,,scale,,dist,s]=h.subarray(i,i+9);
 if(x<1||x>222||y<690||y>1467||dist!==40||Math.abs(z-.173)>.0001||s>=diameter.length)continue;
 const r=diameter[s]*.005*scale;
 hits.push([x,y,z,scale,dist,s,r,height(x,y)]);
 if(pass(x,y))fail.push([x,y,z,s,r]);
}
// Read back the actor centres from the game packet. A tree rejected
// by the spacing filter is never included merely on the basis of its site.
assert(hits.length>=108,'missing Annex canopy instances');
assert.deepEqual(fail,[],'a tree centre admits the walker');
let perimeter=0,clear=0;
for(const [x,y,z,scale,dist,s,r,floor] of hits){
  // The analytical region should reject every approach through the trunk,
  // even where the old ground grid ends. Surrounding walls may block more.
  const radius=r+.24;
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24,u=Math.cos(a),v=Math.sin(a);
    assert(!pass(x+u*(radius-.003),y+v*(radius-.003)),[x,y,i].join(' '));
    if(pass(x+u*(radius+.194),y+v*(radius+.194)))clear++;
    perimeter++;
  }
}
assert(clear>perimeter*.85,'unexpected loss of open ground around trunks');
const sample=hits.find(([x,y])=>x===83&&y===765);
assert(sample);
const radius=sample[6]+.24;
for(const s of [-1,1]){
  for(const [a,b] of [[1,0],[0,1]]){
    assert(pass(83+s*a*(radius+.013),765+s*b*(radius+.013)));
    assert(!pass(83+s*a*(radius-.013),765+s*b*(radius-.013)));
  }
}
let crossing=0;
for(let i=0;i<=200;i++){
  for(const y of [763.592,766.525,767.59]){
    const x=80.82+i*.039;
    assert(pass(x,y),'tree grate interrupts paved approach '+[x,y]);
    crossing++;
  }
}
console.log({trees:hits.length,perimeter,clear,crossing});
