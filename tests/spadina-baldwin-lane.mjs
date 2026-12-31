// Toronto TCL 14674559, City Edge of Road 43559. The two projects
// deliberately use different decks along this shared garage lane.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene,group} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {beverleyGround} from '../src/world/spadina/beverley-verge.js';
import {cecilExtension} from '../src/world/spadina/corridor-lots.js';
import {joinedBeverley} from '../src/simulation/spadina-beverley.js';
import {southernStreet,linkFloor} from '../src/simulation/spadina-corridor.js';
import {baldwinSouth,baldwinSouthHeight} from '../src/simulation/spadina-baldwin-lane.js';

prepare('Campus');
beginDistrict();
beverleyGround();
group('end');
assert.equal(cecilExtension,joinedBeverley);
const side=(a,b,x,y)=>(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x);
const bins=new Map();
let area=0,edges=0;
for(let i=scene.groups[0][1];i<scene.groups.at(-1)[1];i+=3){
  const {p:a,rgb}=scene.v.at(i);
  if(rgb!==0xaa9f91&&(a.z>.19||a.z<.095))continue;
  const b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
  if(Math.max(b.z,c.z)>.19)continue;
  const d=side(a,b,c.x,c.y),l=Math.floor(Math.min(a.x,b.x,c.x)),r=Math.floor(Math.max(a.x,b.x,c.x));
  if(rgb===0xaa9f91&&Math.abs(d)<1e-9)edges++;
  if(d<=1e-8||l>403||r<326||Math.min(a.y,b.y,c.y)>-792||Math.max(a.y,b.y,c.y)<-802)continue;
  if(rgb===0xaa9f91)area+=d/2;
  for(let x=Math.max(326,l);x<=Math.min(403,r);x++){
    if(!bins.has(x))bins.set(x,[]);
    bins.get(x).push([a,b,c,d,rgb]);
  }
}
if(joinedBeverley)assert.equal(area,0,'the downtown deck owns the lane');
else{
  assert.equal(edges,4*(baldwinSouth.length-1),'unclosed lane side');
  assert.ok(Math.abs(area-357.79079)<.002,'lane extent changed');
  assert.equal(baldwinSouthHeight(331,-801.5),undefined);
  assert.equal(baldwinSouthHeight(331,-795.5),undefined);
  assert.ok(!southernStreet(331,-801.5)&&!southernStreet(331,-795.5),'adjacent sites became public');
  const first=baldwinSouth[0],last=baldwinSouth.at(-1);
  assert.equal(baldwinSouthHeight(first[0],-798.5),.137);
  assert.equal(baldwinSouthHeight(last[0],-795),.127);
  let samples=0;
  for(let x=326.027;x<403.69;x+=.087)for(let y=-801.295;y< -792.39;y+=.073){
    const h=baldwinSouthHeight(x,y);
    if(h==null)continue;
    if(baldwinSouthHeight(x,y-.001)==null||baldwinSouthHeight(x,y+.001)==null)continue;
    assert.ok(southernStreet(x,y),'blocked within the city edge');
    assert.ok(Math.abs(linkFloor(x,y)-h)<1e-6);
    let covers=0;
    for(const [a,b,c,d,rgb]of bins.get(Math.floor(x))??[]){
      const p=side(b,c,x,y),q=side(c,a,x,y),r=side(a,b,x,y);
      if(Math.min(p,q,r)<0)continue;
      assert.equal(rgb,0xaa9f91,'foreign yard surface on service road');
      assert.ok(Math.abs((p*a.z+q*b.z+r*c.z)/d-h)<.0001);
      covers++;
    }
    assert.equal(covers,1,'gap or doubled lane');
    samples++;
  }
  assert.ok(samples>55000);
  console.log('Huron school lane',samples,'samples');
}
