import assert from 'node:assert/strict';
import {depressions} from '../tools/roads/depressions.js';
const groups=[null,{id:'A004',name:'campus ground'},{id:'A009',name:'stone walk'},
  {id:'H211',name:'lane'},{id:'A038',name:'bridge'}];
function check(x,y,angle,{gap=.35,colour=0x807d66,floor=.145,deck=false,back=false,kind='road',slope=.02,step=.1125}={}){
  const u=Math.cos(angle),v=Math.sin(angle);
  const point=(a,b,h)=>[x+u*a-v*b,y+v*a+u*b,h];
  const sites=Array.from({length:25},(_,i)=>point((i-12)*step,0,floor+(i-12)*step*slope));
  const points=Float32Array.from(sites.flat());
  const feed=add=>{
    let k=0;
    function deckAt(l,r,z,id,ink,mat,reverse=false){
      const p=(a,b)=>point(a,b,z+(id===1?0:slope*a));
      const corners=[p(l,-7),p(r,-7),p(r,7),p(l,7)];
      if(reverse)corners.reverse();
      for(const [a,b,c]of [[0,1,2],[2,3,0]])
        add(...corners[a],...corners[b],...corners[c],id,k++,ink,mat);
    }
    deckAt(-7,7,-.179,1,colour,.0217);
    deckAt(-7,-gap,floor,2,0xa9a9a9,.0214);
    deckAt(gap,7,floor,3,0x555555,.0213);
    deckAt(-7,7,floor+4,4,0x545455,.0213);
    if(deck||back)deckAt(-7,7,floor,4,0x545455,.0213,back);
  };
  const spans=[{kind,id:'R',name:'Lane',walk:'lane-'+x,start:0,end:sites.length}];
  return depressions(points,spans,feed,groups);
}
let cases=0;
for(const [x,y]of [[0,0],[1295.43,150.05],[-350.25,-384.72],[608,712]])for(let a=0;a<12;a++){
  const p=[x,y,a*Math.PI/12],r=check(...p);
  assert.equal(r.stats.errors,1);
  const hit=r.issues[0];
  assert.equal(hit.object,'A004');
  assert(hit.type==='ground-exposed-base'&&hit.drop>.32&&hit.metres>.4);
  assert.deepEqual(new Set([hit.section.a.object,hit.section.b.object]),new Set(['A009','H211']));
  assert(hit.section.width>=.65&&hit.section.width<=.9);
  assert.equal(check(...p,{deck:true}).issues.length,0);
  assert.equal(check(...p,{floor:-5.937}).stats.errors,0);
  assert.equal(check(...p,{back:true}).stats.errors,0);
  assert.equal(check(...p,{kind:'control'}).issues.length,0);
  assert.equal(check(...p,{colour:0x667742}).stats.errors,0);
  assert.equal(check(...p,{floor:1.7}).issues[0].type,'ground-unsupported');
  assert.equal(check(...p,{gap:4}).stats.errors,0);
  assert.equal(check(...p,{gap:.015}).stats.errors,0);
  assert.equal(check(...p,{floor:0}).issues.length,0);
  assert.equal(check(...p,{floor:.041,slope:0}).issues.length,0);
  assert.equal(check(...p,{floor:.0411,slope:0}).issues.length,1);
  cases+=12;
}
assert.throws(()=>check(0,0,0,{step:1}),/Discontinuous/);
assert.throws(()=>depressions([0,0,0,3,4,5],[],()=>{},groups),/No walk/);
assert.throws(()=>depressions([0,0,NaN],[{start:0,end:1}],()=>{},groups),/Nonfinite/);
console.log('Ground exposure, bridge, deck, slope, park and opposing-edge cases',cases);
