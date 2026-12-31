// Trace the east Dundas bed against the actual Kensington triangles.
// The negative backing and vertical lips do not count as a second road.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {east,north} from '../../src/simulation/spadina-origin.js';
import {eastDundasInfill} from '../../src/world/chinatown/downtown/beverley-relief.js';
import {campusTriangles,addRanges} from '../../tools/campus-triangles.js';
import {contact,roadFace} from '../../tools/roads/contacts.js';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
const meta=JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0,-1)).Campus;
const spans=new Map();
for(const k of ['Campus','Campus-market']){
  for(const g of JSON.parse(read('.cache/'+k+'-groups.json'))){
    const id=g.name.startsWith('Kensington / Beverley St road & walk')?'avenue':
      g.name==='01 Paving / asphalt and track bed'?'dundas':null;
    if(id&&g.bounds[1]<north+85&&g.bounds[4]>-921.11)addRanges(spans,g,id);
  }
}
const bed=[],avenue=[];
for(const {p,indices,runs,material,rgb} of campusTriangles(read,meta,spans)){
 for(const [id,a,b] of runs)for(let i=a;i<b;i+=3){
   const j=indices[i],m=Math.round(material[j]*10000);
   if(m!==213)continue;
   const coords=[0,1,2].map(t=>{const q=3*indices[i+t];return [p[q],p[q+1],p[q+2]]});
   const f=roadFace(id,m,rgb[j]&0xffffff,...coords);
   if(!f||f.lo<-.0005||f.hi>.005)continue;
   if(id==='avenue'){
     if(f.t>-921.10&&f.d<north+85)avenue.push(f);
   }else if(f.l>=east+280-.0001&&f.r<=east+600+.0001&&f.t>=north-95-.0001&&f.d<=north+85+.0001&&f.col===0x6e6c70)bed.push(f);
 }
}
const proposed=[];
eastDundasInfill((...corners)=>{
 const [a,b,c,d]=corners.map(([x,y])=>[Math.fround(Math.fround(x)+east),Math.fround(Math.fround(y)+north),0]);
 proposed.push(roadFace('dundas',213,0x6e6c70,a,b,c),roadFace('dundas',213,0x6e6c70,a,c,d));
});
const pairs=arr=>arr.flatMap(p=>avenue.map(q=>contact(p,q)).filter(Boolean));
const area=f=>f.reduce((n,v)=>n+v.area,0);
const actual=pairs(bed),expected=pairs(proposed);
console.log({bed:bed.length,avenue:avenue.length,oldOverlap:area(actual),newOverlap:area(expected),
  sameLevel:area(actual.filter(q=>q.type==='coplanar')),withheld:320*180-area(proposed)});
assert.ok(avenue.length>38 && bed.length>=2,'empty road sample');
assert.ok(area(expected)<.0001);
assert.ok(area(proposed)>56700&&area(proposed)<57000);
if(process.argv.includes('--before')){
 assert.ok(area(actual.filter(q=>q.type==='coplanar'))>18.8);
 assert.equal(bed.length,2);
}else{
 assert.equal(bed.length,proposed.length);
 assert.ok(Math.abs(area(bed)-area(proposed))<.045);
 assert.ok(area(actual)<.0001);
}
