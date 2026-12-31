// Verify the equal-height merges and the courtyard seams without rebuilding a district.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ShapeUtils, Vector2 } from 'three';
import { alignRoofs } from '../tools/sky-datum.js';
import { cutRegional } from '../tools/region-cut.js';
import { filterEqual } from '../tools/region-equal.js';

const sky=JSON.parse(readFileSync('assets/skyline.json'));
alignRoofs(sky);
const raw=sky.Campus.rows, input=cutRegional(raw), snapshot=structuredClone(input);
const records=rows=>rows.map(([id])=>({id,owner:'regional'})).reverse();
const audit=records(input), result=filterEqual(input,audit);
const byId=new Map(result.map(row=>[row[0],row]));
const removed=[136644,137522,170073,170561,170563,170731,171219,171225,171236,173432,
  173512,173758,173762,354620,355074,355075,359348,360524,360716,361952];
assert.deepEqual(input,snapshot);
assert.deepEqual(audit.filter(r=>r.owner==='duplicate').map(r=>r.id).sort((a,b)=>a-b),removed);
assert.deepEqual(result.map(row=>row[0]),input.map(row=>row[0]).filter(id=>!removed.includes(id)));
assert.deepEqual(filterEqual(result,records(result)),result);
for(const [id,area] of [
  [360715,2050.345],[359351,120.9181955],[137401,49.7914455152],[137407,60.875],
  [137525,93.7],[137529,77.030841625],[170078,527.8283469388],[171218,546.6529017857],
  [171224,562.2542341107],[355076,754.2077167461],[360523,313.325],
  [354892,859.095],[354912,967.175],[355141,126.6331208054],
]) {
  const row=byId.get(id), ring=[];
  for(let j=3;j<row.length;j+=2)ring.push(new Vector2(row[j],row[j+1]));
  const faces=ShapeUtils.triangulateShape(ring,[]);
  const sum=faces.reduce((n,t)=>n+Math.abs(ShapeUtils.area(t.map(i=>ring[i]))),0);
  assert(Math.abs(sum/100-area)<1e-7,'roof area '+id);
  assert(Math.abs(ShapeUtils.area(ring)/100+area)<1e-7,'clockwise ring '+id);
}
const pair=(a,b,rows=input)=>rows.filter(row=>row[0]===a||row[0]===b);
const checkUnchanged=(rows,owners=records(rows))=>{
  const before=structuredClone(owners);
  assert.deepEqual(filterEqual(rows,owners),rows);
  assert.deepEqual(owners,before);
};
// A complete pair and the verified adjacent cut are required. Keep a
// revised footprint, a changed height or one with another local owner.
checkUnchanged(pair(359348,359351,raw));
for(const [a,b] of [[360715,360716],[359348,359351],[171218,171219],[137401,137407]]){
  const rows=pair(a,b);
  for(let i=0;i<2;i++){
    checkUnchanged([rows[i]]);
    for(const k of [1,2,3]){
      const changed=structuredClone(rows);
      changed[i][k]++;
      checkUnchanged(changed);
    }
    const owners=records(rows);
    owners[i].owner='roof';
    checkUnchanged(rows,owners);
  }
}
checkUnchanged(pair(355074,355076));
console.log('Regional equal roofs: 20 absorbed, 14 checked caps, source and order retained');

// A narrow projecting lip is not a fully buried roof. Keep it under
// the measured pair and restore the full ring if the carrier changes.
{
  const lower=raw.find(r=>r[0]===361907), upper=raw.find(r=>r[0]===361908);
  const [lip, carrier]=cutRegional([lower,upper]);
  const points=[];
  for(let i=3;i<lip.length;i+=2)points.push(new Vector2(lip[i],lip[i+1]));
  assert(Math.abs(Math.abs(ShapeUtils.area(points))/100-.095125)<1e-7);
  assert.equal(carrier,upper);
  assert.equal(cutRegional([lower])[0],lower);
  for(const k of [1,2,3,4]){
    const moved=upper.slice();
    moved[k]++;
    assert.equal(cutRegional([lower,moved])[0],lower);
  }
}
