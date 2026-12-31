import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {alignSurveySites} from '../tools/sky-sites.js';
import {resolveSkyline} from '../tools/skyline-ownership.js';
import {makeSkyData} from '../src/engine/renderer/horizon-data.js';
const raw=JSON.parse(readFileSync('assets/skyline.json'));
const copy=structuredClone(raw);
assert.equal(alignSurveySites(copy),48);
const find=(s,z,id)=>s[z].rows.find(r=>r[0]===id);
for(const zone in raw)for(const id of [361219,354892,170021,137199,137131]){
  assert.deepEqual(find(copy,zone,id),find(raw,zone,id));
}
for(const key of [1,2,3,'missing']){
  const altered=structuredClone(raw);
  const group=[140451,140452,140453,140454,140455,140456,140457,140458,140459];
  const target=find(altered,'Campus',140451);
  if(key==='missing')altered.Campus.rows.splice(altered.Campus.rows.indexOf(target),1);
  else target[key]++;
  assert.equal(alignSurveySites(altered),47);
  for(const z in altered)for(const id of group){
    const row=find(altered,z,id);
    if(row)assert.equal(row[2],row===target&&key===2?1302:1301);
  }
}
const built=resolveSkyline(structuredClone(raw));
const local=[[140451,216],[140459,573],[140677,315],[140678,195],[140757,183],[140758,519],
             [170119,1806],[170410,628],[170413,660],[170414,720],[141802,856],[141806,955]];
for(const zone in built){
  let changed=0;
  const {ground,rows}=built[zone];
  const expected=zone==='Campus'?[[106686,200,1042]]:local;
  for(const [id,h,s=ground]of expected){
    const row=find(built,zone,id);
    assert.deepEqual(row.slice(0,3),[id,h,s]);
    assert.deepEqual(row.slice(3),find(raw,zone,id).slice(3));
    const z=(h+s-ground)/10;
    const walls=makeSkyData(zone,{[zone]:{...built[zone],rows:[row],caps:null}});
    assert(walls.positions.length>0);
    assert(Math.abs(walls.positions[11]-z)<.0001,zone+' '+id+' roof '+z+' got '+walls.positions[11]);
  }
  for(const row of rows){
    const src=find(raw,zone,row[0]),corrected=find(copy,zone,row[0]);
    if(src[2]===corrected[2])continue;
    assert.equal(src[2],1301);
    assert.equal(row[1],src[1]);
    assert.equal(row[2],corrected[2]);
    assert(row[1]+row[2]-ground>50);
    changed++;
  }
  assert.equal(changed,zone==='Campus'?97:94);
  console.log(zone,changed,'corrected skyline parts with unchanged measured heights');
}
// The nearby models use local metres. The municipal file quantizes
// heights to 0.1 m. A separate roof plant remains above the main roof.
const localTops=z=>new Map(readFileSync('assets/'+z+'/context.txt','utf8').trim().split('\n')
  .map(line=>line.split(/\s+/,2).map(Number)));
for(const [zone,ids]of [
  ['Campus',[140451,140452,140453,140454,140455,140456,140457,140458,140459,141802,141806]],
  ['Chinatown',[140672,140673,140675,140677,140678,140715]]
]){
  const tops=localTops(zone);
  for(const id of ids){
    const row=find(copy,'Chinatown',id);
    assert(row&&tops.has(id));
    const h=(row[1]+row[2]-copy.Chinatown.ground)/10;
    assert(Math.abs(h-tops.get(id))<=.050001,[id,h,tops.get(id)].join());
  }
}
for(const [a,b,d]of [[140459,140458,45],[140677,140678,120],[140675,140673,55],[170414,170413,60]]){
  const roof=id=>{const [,h,s]=find(copy,'Chinatown',id);return h+s};
  assert.equal(roof(a)-roof(b),d);
}
console.log('Local context and roof steps checked');
