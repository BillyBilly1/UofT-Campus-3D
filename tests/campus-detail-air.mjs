// Check survey stations against the same 72 m limit and architectural
// silhouette as the controllable drone. This checks the camera position,
// separate from the flight test that exercises motion and launch.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { Vector3 } from 'three/webgpu';
import { silhouette } from '../src/engine/renderer/distance.js';
import { Airspace } from '../src/simulation/flight.js';
import { campusDetail, detailLens } from './campus-detail-views.mjs';

const root = process.argv[2] || '.';
const data = readFileSync(join(root,'data/Campus/outline.js'),'ascii');
const outline = gunzipSync(Buffer.from(data.split('"')[1], 'base64'));
const shape = silhouette(Uint8Array.from(outline).buffer);
const space = new Airspace({campus:true,w:{sim:{boxes:[]}}},shape.attributes.position.array);
const blocked=[];
let highest=0, count=0;
for(const [group,shots] of Object.entries(campusDetail)) {
  for(const [i,q] of shots.entries()) {
    const label=group+'-'+String(i+1).padStart(2,'0');
    const station=typeof q==='number'?shots[q]:q;
    assert(station?.length===6 && station.every(Number.isFinite),label);
    const [x,y,z,a,b,c]=station;
    if(detailLens(z)!=='drone')continue;
    count++;highest=Math.max(highest,z);
    const p=new Vector3(x,y,z);
    const reason=space.obstruction(p);
    const pitch=Math.atan2(c-z,Math.hypot(a-x,b-y))*180/Math.PI;
    if(reason||pitch<-88||pitch>86)blocked.push([label,reason??'pitch',x,y,z,pitch.toFixed(2)].join(' '));
  }
}
console.log(count,'flight views. Maximum height',highest,'m');
assert.equal(blocked.length,0,blocked.join('\n'));
