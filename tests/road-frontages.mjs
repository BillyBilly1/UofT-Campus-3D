import assert from 'node:assert/strict';
import {frontageSeeds,traceFrontages,buildSpacing} from '../tools/roads/frontages.js';
class Spawn{
  constructor(x,y,yaw){Object.assign(this,{x,y,yaw});}
}
function simulatedWall(normal,origin,limit){
  const player={jump(spawn){this.p={...spawn};}};
  const stop=({x,y})=>(x-origin[0])*normal[0]+(y-origin[1])*normal[1]>limit;
  return {player,sim:{boxes:null},step(dt){
    const p=player.p,q={x:p.x+dt*1.68*Math.cos(p.yaw*Math.PI/180),y:p.y+dt*1.68*Math.sin(p.yaw*Math.PI/180)};
    if(!stop(q))Object.assign(p,q);
  }};
}
let runs=0;
for(const [x,y]of [[6,6],[-1002,-1026],[1710,-1458],[486.5,-454.29]])for(const elevation of [-5.937,.11,9.8]){
  for(let i=0;i<16;i++){
    const u=Math.cos(i*Math.PI/8),v=Math.sin(i*Math.PI/8);
    const controller=simulatedWall([-v,u],[x,y],1.37);
    const points=Float32Array.of(x,y,elevation,x+.21*u,y+.21*v,elevation);
    const spans=[{id:'R',name:'Access',kind:'service',start:0,end:2}],records=[];
    const args={controller,Spawn,points,spans,blocked:()=>false,distance:4.25,append:(q,p)=>records.push([q,p.slice()])};
    const stats=traceFrontages(args);
    assert.equal(stats.walks,2);assert.equal(records.length,2);
    assert.equal(stats.stopped,1);assert.equal(stats.diverged,0);
    let longest=0;
    for(const [info,p]of records){
      assert.equal(info.kind,'frontage');assert.equal(info.id,'R');assert.equal(info.step,0);
      for(let j=0;j<p.length;j+=3){
        assert((p[j]-x)*-v+(p[j+1]-y)*u<1.373);
        assert.equal(p[j+2],points[2]);
        if(j)assert(Math.hypot(p[j]-p[j-3],p[j+1]-p[j-2])<.211);
      }
      longest=Math.max(longest,Math.hypot(p.at(-3)-x,p.at(-2)-y));
    }
    assert(Math.abs(longest-4.25)<.001);
    assert.equal(traceFrontages({...args,blocked:()=>true}).walks,0);
    assert.equal(traceFrontages({...args,spans:spans.map(q=>({...q,kind:'control'}))}).seeds,0);
    runs++;
  }
}
// A deck, an underpass and a transverse arm all have witnesses. Opposed
// passes sharing the same arm must not introduce duplicate probes.
const points=[3,3,0,3.2,3,0, 3.2,3,0,3,3,0, 3,3,0,3,3.2,0, 3,3,4,3.2,3,4];
const spans=Array.from({length:4},(_,i)=>({id:'R'+i,kind:'road',start:2*i,end:2*i+2}));
assert.equal(frontageSeeds(points,spans).length,3);
{
  const road=Float32Array.from(Array.from({length:211},(_,i)=>[.17*i-16,-2.14,.20]).flat());
  const route=[{id:'service-1',kind:'service',start:0,end:road.length/3}];
  const ids=s=>frontageSeeds(road,route,s).map(r=>r.step);
  const joined=ids(buildSpacing);
  assert.deepEqual(joined,[...new Set([12,6,4,3].flatMap(ids))]);
  assert(joined.length>ids(3).length);
  assert.deepEqual(ids([12,12]),ids(12));
  for(const m of [[],[3,undefined],[0,3]])assert.throws(()=>ids(m),/spacing/);
}
assert.throws(()=>frontageSeeds([3,3,0,4,3,0],spans.slice(0,1)),/Discontinuous/);
assert.throws(()=>frontageSeeds(points,[{start:-1,end:0}]),/Invalid/);
assert.throws(()=>frontageSeeds(points,spans,0),/spacing/);
console.log('Frontage controller cases',runs,'plus opposed arms, deck and trace integrity');
const {frontageCSV}=await import('../tools/roads/frontages.js');
const one={walk:'side-1-L',name:'"Bank", east',step:7,start:[0,0,.15],object:'A100',related:['A101','A102'],
  severity:'error',points:[{level:0,x:1,y:2,z:.56,ordinal:388},{level:1,x:1,y:2,z:1.19,ordinal:398}]};
const source={walk:one.walk,source:'road',step:1,start:7,end:9};
const csv=frontageCSV([one],[source]);
assert.equal(csv.trim().split('\n').length,3);
assert(csv.includes('"""Bank"", east"')&&csv.includes('"A101|A102"')&&csv.includes('"0.41"')&&csv.includes('"1.04"'));
assert.throws(()=>frontageCSV([one],[]),/Unmatched/);
assert.throws(()=>frontageCSV([one],[{...source,end:8}]),/Unmatched/);
assert.throws(()=>frontageSeeds(points,[spans[0],spans[0]]),/span/);
for(const kind of ['control','poi','tread','frontage'])assert.equal(frontageSeeds(points,[{...spans[0],kind}]).length,0);
console.log('Frontage evidence retains every hit and rejects joined teleports');
