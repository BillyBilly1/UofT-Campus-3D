// Trunks and their guards are instances. A clear static-mesh ray or
// a successful centre-line walk cannot detect a tree in a side panel.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Reader } from '../src/engine/streaming/packet.js';
import { castleFlight, castleToe } from '../src/simulation/campus/quad-conservatory.js';
const data = gunzipSync(Buffer.from(readFileSync('data/Campus/sites.js','ascii').split('"')[1],'base64'));
const reader = new Reader(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength));
const boxes = reader.array(Float32Array,reader.number()*4);
const sites = reader.array(Float32Array,reader.number()*9);
reader.check();
const tests = [
  ['TELUS entrance',726.13,602.13,728.14,606.74],
  ['Castle Memorial steps',castleToe,castleFlight.centre-castleFlight.half,
    castleFlight.face,castleFlight.centre+castleFlight.half],
];
for (const [label,l,b,r,t] of tests) {
  for(let i=0;i<sites.length;i+=9){
    const [x,y,z]=sites.subarray(i,i+3);
    if(z>.29 || z<-.06)continue;
    assert(x<l-.1||x>r+.1||y<b-.1||y>t+.1,label+' ground instance '+[x,y,z,sites[i+7]]);
  }
  for(let i=0;i<boxes.length;i+=4){
    const [x,y,u,v]=boxes.subarray(i,i+4);
    if(u-x>.51||v-y>.51)continue;
    assert(x>r||u<l||y>t||v<b,label+' collider '+[x,y,u,v]);
  }
}
console.log(tests.length,'entry zones clear of ground instances and isolated post colliders');
