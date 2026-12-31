import assert from 'node:assert/strict';
import {finishIndex,roadFace,contacts} from '../tools/roads/contacts.js';

const EPS=.000015;
function verify(a,b){
  assert.ok(Math.abs(a-b)<EPS,[a,b]);
}
function triangle(x,y,h,tag=1180,ink=0xdedacf){
  const p=[[x,y,h],[x+1,y,h],[x,y+1,h]];
  return roadFace(1,tag,ink,...p,true);
}
function run(mark,others,initial=0){
  const idx=finishIndex(),issues=[];
  const add=(p,m=214,col=0xbebcb7,id=2)=>idx.scan(id,m,col,Float32Array.from(p.flat()),0,3,6);
  for(let i=0;i<initial;i++)add([[2000,2000,0],[2001,2000,0],[2000,2001,0]]);
  for(const q of others)add(...q);
  const stats=idx.audit([mark],(type,a,b,h)=>issues.push({type,a,b,h}));
  assert.equal(stats.faces,others.length+initial);
  assert.equal(stats.covered+stats.coplanar,issues.length);
  assert.equal(idx.audit([mark],()=>assert.fail('stale batch')).faces,0);
  return {stats,issues,total:issues.reduce((a,b)=>a+b.h.area,0)};
}
let checks=0;
for(const x of [-1024,-64.25,-.375,0,1.875,64,1534.75])for(const h of [-1.75,0,.125,4.5,16]){
  const y=x/2, stripe=triangle(x,y,h);
  const slab=(d,s=0)=>[[x,y,h+d],[x+1,y,h+d+s],[x,y+1,h+d]];
  const left=[[x,y,h],[x+.5,y,h],[x,y+1,h]];
  const right=[[x+.5,y,h],[x+1,y,h],[x,y+1,h]];
  for(const parts of [[[slab(0),3580,0x414143]],[[left],[right,214,0xa59c90,3]]]){
    const r=run(stripe,parts);verify(r.total,.5);assert.equal(r.stats.coplanar,parts.length);checks++;
  }
  for(const parts of [[[slab(.02)],[slab(.10)]],[[slab(.10)],[slab(.02)]],[[slab(0)],[slab(.01)],[slab(.10)]]]){
    const r=run(stripe,parts);
    verify(r.total,.5);assert.equal(r.stats.coplanar,0);
    for(const q of r.issues)verify(q.h.min,-.10);
    checks++;
  }
  // Include thin TTC finishes at St Andrew, Queen and Dundas
  // weathering, across a range of coordinate and height offsets.
  for(const dz of [.00015,.00025,.0015,.0017,.002,.00295]){
    const r=run(stripe,[[slab(dz)]]);
    verify(r.total,.5);assert.equal(r.stats.covered,1);
    assert.equal(r.stats.coplanar,0);verify(r.issues[0].h.min,-dz);checks++;
  }
  // Part of a sloping ramp covers the stripe, part leaves it untouched.
  const r=run(stripe,[[slab(-.0999,.20)]]);
  verify(r.total,.125);assert.equal(r.stats.covered,1);checks++;
  for(const parts of [
    [[slab(-.001)]],[[slab(-.0002)]],[[slab(.25)]],[[slab(.13),3580]],
    [[slab(0),1180,0xdedacf]],[[[[x+1,y,h],[x+2,y,h],[x+1,y+1,h]]]]
  ]){assert.equal(run(stripe,parts).issues.length,0);checks++;}
}
const stripe=triangle(0,0,.125);
verify(run(stripe,[[stripe.p]],65536).total,.5);
// Reports must preserve both owners, whether the base is split across
// groups or the crossing covers two different surface finishes.
const reports=[],f=contacts([null,{id:'paint',name:'mark'},{id:'slab',name:'metal'},{id:'road',name:'road'}],(...v)=>reports.push(v));
f.add(stripe);
f.add(roadFace(3,213,0x666565,[0,0,.118],[1,0,.118],[0,1,.118]));
f.scanFinish(2,3580,0x414143,Float32Array.from(stripe.p.flat()),0,3,6);
const results=f.finish(()=>({kind:1}));assert.equal(results.finishes.coplanar,1);
const row=reports.find(([type])=>type==='mark-finish-coplanar');
assert.equal(row[3],'paint');assert.equal(row[4].other,'slab');assert.equal(row[5],'error');
console.log('Road finish cases',checks,'plus batch rollover and cross-owner report');
