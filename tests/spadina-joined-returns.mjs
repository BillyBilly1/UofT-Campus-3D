// Four approaches meet strips from the city survey. Compare the rendered
// road and player profile, including both sides of each asymmetric return.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {paving} from '../src/world/spadina/paving.js';
import {sectionAt,pavementHeight} from '../src/simulation/spadina.js';
import {linkRoads} from '../src/simulation/spadina-corridor.js';
import {joinedBeverley,walkWidth} from '../src/simulation/spadina-beverley.js';
for(const name of ['type.mesh','autos.mesh','Campus/context.txt','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(name,fs.readFileSync('assets/'+name));
beginDistrict();
paving(linkRoads,true,true);
const roads=linkRoads.filter(r=>r.name==='Beverley St'||r.name==="D'Arcy St"||
  r.name==='Baldwin St'&&r.start===352);
assert.equal(roads.length,3);
const areas=[];
for(let i=0;i<scene.v.length;i+=3){
  const a=scene.v.at(i);
  if(![0x565658,0x535456,0x555356,0x525253].includes(a.rgb))continue;
  const p=a.p,q=scene.v.at(i+1).p,r=scene.v.at(i+2).p;
  if(Math.max(p.x,q.x,r.x)<470||Math.min(p.y,q.y,r.y)>-680)continue;
  areas.push([p,q,r]);
}
let samples=0,gates=0;
function roadLevel(x,y){
  for(const [a,b,c] of areas){
    const u=b.x-a.x,v=b.y-a.y,r=c.x-a.x,s=c.y-a.y;
    const d=u*s-v*r;
    if(d<1e-8)continue;
    const i=((x-a.x)*s-(y-a.y)*r)/d,j=((y-a.y)*u-(x-a.x)*v)/d;
    if(i>=-1e-6&&j>=-1e-6&&i+j<=1.000001)return a.z+(b.z-a.z)*i+(c.z-a.z)*j;
  }
}
for(const [name,start,base,t,left,right,low,high] of [
  ['Beverley St',true,-921.1,-921.099,493.386,505.680,491.811,507.846],
  ['Beverley St',false,-704,-704.001,491.427,503.628,489.300,505.416],
  ['Baldwin St',false,548.529,548.529,-745.170,-737.646,-746.400,-736.059],
  ["D'Arcy St",false,589.21,589.209,-857.730,-850.383,-858.759,-848.739]
]){
  const road=roads.find(r=>r.name===name),end=start?road.start:road.end;
  assert.equal(end,joinedBeverley?t:base,name+' station');
  for(let i=1;i<road.points.length;i++)assert(road.points[i][0]>road.points[i-1][0],name+' order');
  if(joinedBeverley){
    const [x,w,k]=sectionAt(road,t);
    for(const err of [x-w-left,x+w-right,x-w-k-low,x+w+walkWidth(road,t,1,k)-high])
      assert(Math.abs(err)<1e-6,name+' kerb / footway error '+err);
    for(const [side,,a,b] of road.driveways??[]){
      const p=(a+b)/2,[c,r,d]=sectionAt(road,p);
      for(const f of [.05,.45,.95]){
        const z=pavementHeight(linkRoads,p,c+side*(r+f*walkWidth(road,p,side,d)));
        assert(Math.abs(z-(.007+.004*f))<1e-5,name+' drive at '+p);
        gates++;
      }
    }
  }
  for(let i=0;i<320;i++){
    const q=end+(start?1:-1)*(.002+i*.05);
    const [centre,width]=sectionAt(road,q);
    for(const f of [-.93,-.49,0,.49,.93]){
      const p=centre+f*width,[x,y]=road.north?[p,q]:[q,p];
      const h=roadLevel(x,y),player=pavementHeight(linkRoads,x,y);
      assert(Math.abs(h-player)<1e-5,`${name} ${x},${y} road ${h} player ${player}`);
      samples++;
    }
  }
}
assert.equal(gates,joinedBeverley?9:0);
console.log('Beverley, Baldwin, D’Arcy returns',{joinedBeverley,samples,gates});
