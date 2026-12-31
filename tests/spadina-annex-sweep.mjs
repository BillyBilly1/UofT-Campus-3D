import assert from 'node:assert/strict';
import {load} from './access-audit.mjs';
import {V} from '../src/engine/geometry/math.js';
import {bodyRadius,collides,sweep} from '../src/simulation/barriers.js';
import {list} from '../src/simulation/campus/locations.js';
const {sim:w}=load('Campus'),guide=w.guide;
const a=new V(112.5,1281),b=new V(113.5,1284.5),d=b.sub(a),len=d.len();
const normal=new V(d.y/len,-d.x/len);
const box=guide.outside.find(r=>Math.abs(r.right-113.135)<.001&&Math.abs(r.bottom-1284.091)<.001);
assert(box,'porch return');
const separation=(a.x-box.right)*normal.x+(a.y-box.bottom)*normal.y;
assert(separation>bodyRadius-.003&&separation<bodyRadius);
const m=Math.ceil(len/.058);
for(let i=0;i<=m;i++){
  const p=a.add(d.scale(i/m));
  assert(!collides(p.x,p.y,[box]),'previous sample hits porch');
}
let checks=0;
for(const sign of [-1,1]){
  for(const err of [-.001,-.0001,.0001,.001]){
    const offset=normal.scale(bodyRadius-separation+err);
    const u=(sign===1?a:b).add(offset),v=(sign===1?b:a).add(offset);
    assert.equal(sweep(u,v,[box]),err<0);
    assert.equal(guide.visible(u,v),err>0);
    checks++;
  }
}
assert.equal(guide.visible(a,b),false);
assert.equal(guide.visible(b,a),false);
const step=(dt=0,k=0)=>w.step(dt,k,0);
for(const [from,to]of [[456,539],[539,456]]){
  assert.equal(w.jump(from-1),1);step();
  const {x,y}=list[to-1].pose;
  assert(w.plan(x,y)>1);
  const points=w.preview.points;
  for(let j=1;j<points.length;j++){
    const a=points[j-1],b=points[j];
    if(Math.min(a.y,b.y)>745.76)assert.equal(sweep(a,b,guide.outside),false,'unwalkable route segment '+j);
  }
  w.follow();
  for(let i=0;i<23000&&step()[7];i++)step(.057,256);
  const end=step();
  assert(Math.hypot(end[0]-x,end[1]-y)<.66,'stopped on route '+[from,to]);
}
console.log({separation,checks,samples:m+1,bothDirections:true});
