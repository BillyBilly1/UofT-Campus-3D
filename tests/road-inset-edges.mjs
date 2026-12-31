import assert from 'node:assert/strict';
import {insetEdges} from '../tools/roads/inset-edges.js';
import {roadFace} from '../tools/roads/contacts.js';
let tests=0;
for(const angle of [0,.034,1.449,2.21,3.935])for(const elevation of [-1.25,.135,4.12])for(const skew of [0,.061,-.045])for(const gap of [0,.001,.05,.32,2.17]){
  const map=(x,y,z)=>[1331+x*Math.cos(angle)-y*Math.sin(angle),-344+x*Math.sin(angle)+y*Math.cos(angle),elevation+skew*x+z].map(Math.fround);
  const tiles=[];
  const add=(x,y,u,v,mark=false,z=0)=>{
    if(u<=x||v<=y)return;
    for(const p of [[[x,y],[u,y],[u,v]],[[x,y],[u,v],[x,v]]]){
      const f=roadFace(1,mark?1300:213,0,...p.map(([a,b])=>map(a,b,z)),mark);
      f.inset=mark;tiles.push(f);
    }
  };
  add(0,0,6,.14,true);
  add(-1,-1,0,1);add(6,-1,7,1);add(0,-1,6,0);
  add(0,.14,2,1);add(2+gap,.14,6,1);
  // A lower slab is not a substitute for the missing joint.
  add(0,-1,6,1,false,-.046);
  const hits=[];
  const stats=insetEdges(tiles,()=>tiles,(f,a,b,q)=>hits.push(q));
  assert.equal(stats.facets,2);assert.equal(stats.internal,2);
  assert.equal(stats.missing,gap>.015?1:0);
  if(gap>.015)assert(Math.abs(stats.maxGap-gap)<.0005);
  tests++;
}
console.log('Inset boundary variants',tests);
// Run the actual contacts grid, across bin boundaries in both axes.
// An adjacent inlay is support. An ordinary second stripe cannot hide
// missing asphalt. An old slab below either mark must not mask the gap.
import {contacts} from '../tools/roads/contacts.js';
let batches=0;
for(const source of ['asphalt','inlay','paint','old','absent'])for(const width of [.01,.075,.49,7.2]){
  const groups=[{id:'A192',name:'Existing road'},{id:'A193',name:'Crossing'}],found=[];
  const scan=contacts(groups,(...row)=>found.push(row));
  function tile(x,y,u,v,kind='asphalt',offset=0){
    if(kind==='absent')return;
    const mark=kind==='inlay'||kind==='paint';
    for(const p of [[[x,y],[u,y],[u,v]],[[x,y],[u,v],[x,v]]]){
      const f=roadFace(+mark,mark?1300:213,mark?0xe0b260:0x454545,...p.map(([a,b])=>[a,b,.135+offset].map(Math.fround)),mark);
      f.inset=kind==='inlay';
      scan.add(f);
    }
  }
  tile(-3,7.875,11,8,'inlay');
  tile(-4,7,-3,9);tile(11,7,12,9);tile(-3,7,11,7.875);
  tile(-3,8,-1,9);tile(-1+width,8,11,9);
  tile(-1,8,-1+width,8.5,source,source==='old'?-.046:0);
  tile(-1,8.5,-1+width,9);
  const stats=scan.finish(()=>null).insetEdges;
  const bad=width>.015&&!['asphalt','inlay'].includes(source);
  assert.equal(stats.missing,+bad);
  const hits=found.filter(([kind])=>kind==='inset-open-edge');
  assert.equal(hits.length,+bad);
  if(bad){
    const [,x,y,id,detail,severity]=hits[0];
    assert.equal(id,'A193');
    assert.equal(detail.name,'Crossing');
    assert.equal(severity,width>.25?'error':'review');
    assert.equal(y,8);
    assert(Math.abs(x+1-width*.5)<.0005);
    assert(Math.abs(detail.length-width)<.0005);
    assert.deepEqual(detail.from[1],8);
    assert.deepEqual(detail.to[1],8);
  }
  batches++;
}
console.log('Inset contact batches',batches);
import {insetRecord} from '../tools/roads/inset-audit.js';
for(const size of [.001,.003,.005,.01,.1])for(const deleted of [false,true]){
  const reg=insetRecord(),ink=0xe5e1d5;
  const ring=[[1337.375,409],[1337.475,409],[1337.375,409+size]];
  reg.register('Bay test',ink,[ring],()=>.134);
  const p=ring.map(([x,y])=>[x,y,.134]);
  assert(!reg.take(ink+1,p));
  assert(!reg.take(ink,p.map(([x,y,z])=>[x,y,z+.001])));
  if(!deleted){
    assert(reg.take(ink,p));
    assert(!reg.take(ink,p));
  }
  const absent=[];
  const stats=reg.finish((...row)=>absent.push(row));
  const tally=stats.expected?stats:stats.small;
  assert.equal(tally.expected,1);
  assert.equal(tally.matched,+!deleted);
  assert.equal(tally.duplicate,+!deleted);
  assert.equal(tally.missing,+deleted);
  assert.equal(absent.length,+deleted);
  if(deleted)assert.equal(absent[0][5],'error');
}
console.log('Inset inventory variants',10);
// A single missing edge cannot be hidden by drawing the mark with
// shorter triangles or handing adjacent pieces to different groups.
function fragmentationTests(contacts,roadFace){
  const results=[];
  for(const n of [1,2,4,12,24,30,60,100])for(const yaw of [0,.38,1.22])for(const scenario of ['clear','gap','split','overpass']){
    const groups=[{id:'A190',name:'Bed'},{id:'A191',name:'South end'},{id:'A192',name:'North end'}],hits=[];
    const scan=contacts(groups,(...q)=>{if(q[0]==='inset-open-edge')hits.push(q);});
    const at=(a,b,z)=>[1331.888+a*Math.cos(yaw)-b*Math.sin(yaw),-344.111+a*Math.sin(yaw)+b*Math.cos(yaw),.134+z].map(Math.fround);
    function tile(a,b,x,y,id,z=0){
      for(const ring of [[[a,b],[x,b],[x,y]],[[a,b],[x,y],[a,y]]]){
        const q=roadFace(id,id?1300:213,id?0xe0b260:0x414141,...ring.map(([u,v])=>at(u,v,z)),!!id);
        q.inset=!!id;scan.add(q);
      }
    }
    const L=.36;
    for(let i=0;i<n;i++)tile(L*i/n,0,L*(i+1)/n,.14,1+(i%2));
    tile(-.1,-.1,0,.24,0);tile(L,-.1,L+.1,.24,0);tile(0,-.1,L,0,0);
    if(scenario==='clear')tile(0,.14,L,.25,0);
    if(scenario==='split')tile(.145,.14,.215,.25,0);
    if(scenario==='overpass')tile(0,.14,L,.25,0,2.6);
    const stats=scan.finish(()=>null).insetEdges;
    const errors=hits.filter(q=>q[5]==='error').length;
    const reviews=hits.filter(q=>q[5]==='review').length;
    const expected=['gap','overpass'].includes(scenario)?[1,0]:scenario==='split'?[0,2]:[0,0];
    const ok=expected[0]===errors&&expected[1]===reviews;
    results.push({n,yaw,scenario,errors,reviews,expected,ok,stats});
  }
  return results;
}

const fragments=fragmentationTests(contacts,roadFace);
assert.deepEqual(fragments.filter(q=>!q.ok),[]);
console.log('Inset small edge variants',fragments.length);
