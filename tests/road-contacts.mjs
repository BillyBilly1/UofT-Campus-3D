// Independent geometry fixtures. Mutate support, ownership and grade, not
// just a count from a single baked version of Campus.
import assert from 'node:assert/strict';
import { roadFace, contact, contacts, paint, asphalt, pedestrianDeck } from '../tools/roads/contacts.js';
const g=[{id:'A007',name:'SSE'},{id:'H033',name:'WSW'}];
const face=(z=0,mark=false,id=0,x=0,ink=mark?0xe4e1d8:0x565658)=>
  roadFace(id,mark?1180:213,ink,[x,0,z],[x+2,0,z],[x,2,z],mark);
const run=(faces,top=()=>null)=>{
  const rows=[],detector=contacts(g,(type,x,y,id,data,severity)=>rows.push({type,x,y,id,...data,severity}));
  for(const f of faces)detector.add(f);
  return {rows,detector,stats:detector.finish(top)};
};
assert(pedestrianDeck(214,0xb9b5ab,'Bloor / roadbed, cycle tracks and raised footways'));
assert(pedestrianDeck(214,0x514f50,'Bloor / Dalton Rd'));
assert(!pedestrianDeck(214,0x514f50,'Bloor / roadbed, cycle tracks and raised footways'));
assert(!pedestrianDeck(214,0xb9b5ab,'Bloor / Dalton Rd'));
assert(paint(1180,0xe4e1d8)&&!paint(213,0x565658));
assert(asphalt(213,0x565658)&&!asphalt(213,0x437f54));
assert.equal(contact(face(),face(0,false,0,2)),undefined);
assert.equal(contact(face(),face(.001)),undefined);
assert.equal(contact(face(),face(.0003)).type,'near');
assert.equal(contact(face(),face()).area,2);
assert.equal(contact(face(),roadFace(1,213,0,[0,0,-.01],[2,0,.01],[0,2,.01])).type,'crossing');
assert.equal(roadFace(0,213,0,[0,0,0],[1,1,0],[2,2,0]),undefined);
for(const id of [0,1]){
  const {rows,stats}=run([face(),face(0,false,id,.4)]);
  assert.equal(stats.positive,1);
  assert.equal(rows[0].type,'road-coplanar');
  assert.equal(rows[0].severity,'error');
  assert.equal(rows[0].id,g[0].id);
  assert.equal(rows[0].other,g[id].id);
  assert.equal(rows[0].area,1.28);
  assert(Number.isFinite(rows[0].x+rows[0].y+rows[0].z));
}
const plate=roadFace(0,213,0x565658,[-40,-5,0],[49,-5,0],[-40,42,0]);
assert.equal(run([plate,plate]).stats.positive,1);
assert.equal(run([face(),face(.005,true)]).rows.length,0);
for(const [z,type] of [[0,'z-fighting'],[.031,'floating'],[-.003,'buried']]){
  const {rows,stats}=run([face(.1),face(z+.1,true,1)]);
  assert.equal(stats.paintSamples,4);
  assert.equal(rows[0].type,'mark-'+type);
  assert.equal(rows[0].id,'H033');
  assert.equal(rows[0].color,'e4e1d8');
  assert.equal(rows[0].dz,z);
}
assert.equal(run([face(.1,true)]).rows[0].type,'mark-missing-support');
assert.equal(run([face(.1,true)],()=>({kind:2,top:.13})).rows[0].type,'mark-green');
assert.equal(run([face(),face(.005,true),face(.005,true)]).rows[0].type,'paint-coplanar');
const z=run([face(),face(.1)]).detector.support(.2,.2,.2);
assert.equal(z.z,.1);
console.log('Street triangle intersection, ownership and paint mutations passed.');
import {transferPair} from '../tools/roads/transfers.js';
const tri=(...p)=>({points:p.map(([x,y])=>[x,y,.118]),tag:213,col:0x79766e});
const src=[tri([0,0],[3,0],[0,3])],moved=[tri([0,0],[1.5,0],[0,1.5]),tri([1.5,0],[3,0],[0,1.5])];
const cut=()=>[[[[0,0],[3,0],[0,1.5]],0]];
const result=transferPair(src,moved,cut);
assert.equal(result.missing.length+result.extra.length,0);
assert.equal(result.retired,2.25);
assert(transferPair(src,moved.slice(1),cut).missing.length);
assert(transferPair(src,src,cut).extra.length);
assert(transferPair(src,[{...moved[0],col:0},moved[1]],cut).extra.length);
assert(transferPair(src,[...moved,moved[0]],cut).missing.length);

// Re-tessellate the same stripes across a former reporting grid corner.
// The void is 30cm long, in the middle of a 3.6m stripe. None of these
// outcomes may depend on the position of the reporting bins or diagonal.
let overlays=0;
for(const shift of [0,3])for(const n of [1,2,7,12])for(const flip of [true,false]){
  for(const kind of ['overlap','edge','missing-support','buried','floating','level']){
    const faces=[];
    const pt=(x,y,z)=>[564+x+shift,312+y+shift,z].map(Math.fround);
    const rect=(id,l,b,r,t,h,count=1,mark=false)=>{
      for(let i=0;i<count;i++){
        const x=l+(r-l)*i/count,y=l+(r-l)*(i+1)/count;
        const a=pt(x,b,h),u=pt(y,b,h),v=pt(y,t,h),d=pt(x,t,h);
        for(const tri of flip?[[a,u,d],[u,v,d]]:[[a,u,v],[a,v,d]])
          faces.push(roadFace(id,mark?1150:213,mark?0xeae4d4:0x565658,...tri,mark));
      }
    };
    if(kind==='edge'||kind==='overlap'){
      rect(0,-4,-4,4,4,.12);
      const l=kind==='edge'?4:-.36;
      rect(1,l,-.24,l+.72,.24,.12,n);
    }else{
      rect(0,-4,-4,-.15,4,.12);
      rect(0,.15,-4,4,4,.12);
      if(kind!=='missing-support')rect(0,-.15,-4,.15,4,kind==='level'?.12:kind==='buried'?.18:.045);
      rect(1,-1.8,-.18,1.8,.18,.125,n,true);
    }
    const {rows,stats}=run(faces);
    const overlap=kind==='overlap';
    if(kind==='edge'||kind==='level')assert.deepEqual(rows,[]);
    else {
      assert.equal(rows.length,1,JSON.stringify(rows));
      assert.equal(rows[0].type,overlap?'road-coplanar':'mark-'+kind);
      assert.equal(rows[0].severity,overlap?'error':'review');
      assert(Math.abs(rows[0].area-(overlap?.3456:.108))<.0001);
    }
    assert(stats.maxAreaDrift<1e-8);
    overlays++;
  }
}
console.log('Street deck partition and seam cases',overlays);

// Repartition the same sloping joint between multiple authored groups.
// Independent heights and disjoint components must stay independent.
let multiOwner=0;
for(const kind of ['road','ink','gap','adjacent','distinct','stacked']){
 for(const owners of [false,true])for(const parts of [1,2,3,8])for(const rotated of [false,true]){
  const groups=[null,...Array.from({length:24},(_,n)=>({id:'A'+n,name:'group '+n}))],issues=[];
  const engine=contacts(groups,(type,x,y,id,detail,severity)=>issues.push({type,id,x,y,severity,...detail}));
  const X=896,Y=640;
  function plane(owner,l,b,r,t,z,ink=false){
   const v=(a,b)=>[X+(rotated?.8*a-.6*b:a),Y+(rotated?.6*a+.8*b:b),z].map(Math.fround);
   const A=v(l,b),B=v(r,b),C=v(r,t),D=v(l,t);
   for(const [a,b,c]of [[A,B,C],[A,C,D]])engine.add(roadFace(owner,ink?1150:213,ink?0xeae4d4:0x555557,a,b,c,ink));
  }
  if(kind==='gap'){
   plane(1,-4,-3,-.14,3,.12);plane(1,.14,-3,4,3,.12);
  }else if(kind!=='stacked'){
   plane(1,-4,-3,4,3,.12);
   if(kind==='ink')plane(2,-1,-.2,1,.2,.125,true);
  }
  for(let i=0;i<parts;i++){
   const k=owners?i+3:3;
   if(kind==='road')plane(k,-.4+.8*i/parts,-.2,-.4+.8*(i+1)/parts,.2,.12);
   if(kind==='ink')plane(k,-.4+.8*i/parts,-.12,-.4+.8*(i+1)/parts,.12,.125,true);
   if(kind==='gap')plane(k,-.14+.28*i/parts,-.12,-.14+.28*(i+1)/parts,.12,.125,true);
   if(kind==='adjacent')plane(k,4,-.2+.4*i/parts,4.8,-.2+.4*(i+1)/parts,.12);
   if(kind==='distinct')plane(k,-3+.8*i,-.2,-2.65+.8*i,.2,.12);
   if(kind==='stacked'){
    plane(1,-4,-3,4,3,.12+2.3*i);plane(k,-.175,-.2,.175,.2,.12+2.3*i);
   }
  }
  const target=kind==='gap'?'mark-missing-support':kind==='ink'?'paint-coplanar':'road-coplanar';
  const expected=['road','ink'].includes(kind)?'error':kind==='adjacent'?'clear':'review';
  const stats=engine.finish(()=>({kind:1,top:.12,surface:'base'}));
  const found=issues.filter(t=>t.type===target),actual=found.some(t=>t.severity==='error')?'error':found.length?'review':'clear';
  assert.equal(actual,expected,JSON.stringify({kind,owners,parts,rotated,issues}));
  if(owners&&['gap','road','ink'].includes(kind)) {
    assert.equal(found.length,1);
    for(let i=0;i<parts;i++)assert(found[0].owners.includes(groups[i+3].id));
  }
  if(kind==='stacked'||kind==='distinct')assert.equal(found.length,parts);
  multiOwner++;
 }
}
console.log('Cross-group street ownership checks',multiOwner);
